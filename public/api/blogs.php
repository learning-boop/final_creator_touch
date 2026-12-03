<?php
/**
 * Live blog feed (Creators Touch Global)
 *
 * Ships with the static site: out/api/blogs.php -> public_html/api/blogs.php
 * Queries Sanity on EVERY request, so posts published in the Studio show up
 * on the website immediately, without a rebuild.
 *
 *   GET /api/blogs.php              -> {"posts":[...]}   all published posts, newest first
 *   GET /api/blogs.php?limit=6      -> {"posts":[...]}   latest 6
 *   GET /api/blogs.php?slug=my-post -> {"post":{...}|null,"nav":[{"slug","title"},...]}
 *
 * A token is only needed if the dataset is private. It is read from the same
 * sanity-secrets.php used by contact.php (one level ABOVE public_html):
 *     <?php return ['token' => '...editor token...', 'read_token' => '...optional viewer token...'];
 * or from an environment variable SANITY_READ_TOKEN.
 *
 * Keep the GROQ below in sync with lib/sanity-queries.ts.
 */

declare(strict_types=1);

const SANITY_PROJECT_ID  = '15ibs2d7';
const SANITY_DATASET     = 'production';
const SANITY_API_VERSION = 'v2024-01-01';
// false = always the very latest content (uncached API).
// Set to true if traffic grows: Sanity's CDN is cheaper and updates within seconds of publishing.
const SANITY_USE_CDN = false;

const CARD_FIELDS = '_id, title, "slug": slug.current, excerpt, category, '
    . '"coverImage": coverImage.asset->url, "coverColor": coalesce(coverColor, "#FF3D8F"), readTime, '
    . '"publishedAt": coalesce(publishedAt, _createdAt)';
const PUBLISHED = '_type == "blogPost" && published == true && defined(slug.current)';
const NEWEST    = 'order(coalesce(publishedAt, _createdAt) desc)';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function read_token(): string
{
    $token = (string) (getenv('SANITY_READ_TOKEN') ?: '');
    if ($token !== '') {
        return $token;
    }
    $secretsFile = dirname(__DIR__, 2) . '/sanity-secrets.php';
    if (is_file($secretsFile)) {
        $secrets = require $secretsFile;
        if (is_array($secrets)) {
            return (string) ($secrets['read_token'] ?? $secrets['token'] ?? '');
        }
    }
    return '';
}

/** Runs a GROQ query against Sanity and returns its "result", or null on failure. */
function sanity_query(string $groq, array $params)
{
    $query = ['query' => $groq, 'perspective' => 'published'];
    foreach ($params as $name => $value) {
        $query['$' . $name] = json_encode($value);
    }
    $url = sprintf(
        'https://%s.%s.sanity.io/%s/data/query/%s?%s',
        SANITY_PROJECT_ID,
        SANITY_USE_CDN ? 'apicdn' : 'api',
        SANITY_API_VERSION,
        SANITY_DATASET,
        http_build_query($query, '', '&', PHP_QUERY_RFC3986)
    );

    $headers = ['Accept: application/json'];
    $token   = read_token();
    if ($token !== '') {
        $headers[] = 'Authorization: Bearer ' . $token;
    }

    $status = 0;
    $body   = '';
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_HTTPHEADER     => $headers,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT        => 10,
        ]);
        $body   = (string) curl_exec($ch);
        $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    } else {
        $context = stream_context_create(['http' => [
            'method'        => 'GET',
            'header'        => implode("\r\n", $headers) . "\r\n",
            'timeout'       => 10,
            'ignore_errors' => true,
        ]]);
        $body = (string) @file_get_contents($url, false, $context);
        if (isset($http_response_header[0]) && preg_match('#^HTTP/\S+\s+(\d{3})#', $http_response_header[0], $m)) {
            $status = (int) $m[1];
        }
    }

    if ($status < 200 || $status >= 300) {
        error_log('blogs.php: Sanity responded ' . $status . ': ' . substr($body, 0, 500));
        return null;
    }
    $decoded = json_decode($body, true);
    return is_array($decoded) && array_key_exists('result', $decoded) ? $decoded['result'] : null;
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    header('Allow: GET');
    respond(405, ['error' => 'Method not allowed']);
}

// --- One post (+ list for previous/next links) ------------------------------
if (isset($_GET['slug'])) {
    $slug = is_string($_GET['slug']) ? trim($_GET['slug']) : '';
    if (!preg_match('/^[A-Za-z0-9][A-Za-z0-9_-]{0,199}$/', $slug)) {
        respond(400, ['error' => 'Invalid slug']);
    }
    $result = sanity_query(
        '{"post": *[' . PUBLISHED . ' && slug.current == $slug][0]{' . CARD_FIELDS . ', "body": pt::text(body), published},'
        . ' "nav": *[' . PUBLISHED . '] | ' . NEWEST . ' { title, "slug": slug.current }}',
        ['slug' => $slug]
    );
    if (!is_array($result)) {
        respond(502, ['error' => 'Could not load the article']);
    }
    respond(200, ['post' => $result['post'] ?? null, 'nav' => $result['nav'] ?? []]);
}

// --- List ------------------------------------------------------------------
$limit  = isset($_GET['limit']) ? max(1, min(500, (int) $_GET['limit'])) : 500;
$result = sanity_query(
    '*[' . PUBLISHED . '] | ' . NEWEST . ' [0...$limit] {' . CARD_FIELDS . '}',
    ['limit' => $limit]
);
if (!is_array($result)) {
    respond(502, ['error' => 'Could not load articles']);
}
respond(200, ['posts' => $result]);
