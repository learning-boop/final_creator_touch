<?php
/**
 * Contact form -> Sanity (Creators Touch Global)
 *
 * Ships with the static site: out/api/contact.php -> public_html/api/contact.php
 * Keeps the Sanity write token on the server so it never reaches the browser.
 *
 * Configure the token in ONE of these ways (never inside public_html):
 *   1. A file one level ABOVE public_html, e.g. /home/<cpanel-user>/sanity-secrets.php:
 *          <?php return ['token' => 'sk...your-editor-token...'];
 *   2. An environment variable named SANITY_WRITE_TOKEN.
 *
 * Create the token at sanity.io/manage -> project 15ibs2d7 -> API -> Tokens (Editor).
 */

declare(strict_types=1);

const SANITY_PROJECT_ID  = '15ibs2d7';
const SANITY_DATASET     = 'production';
const SANITY_API_VERSION = 'v2024-01-01';

const ALLOWED_ORIGINS = [
    'https://creatorstouchglobal.com',
    'https://www.creatorstouchglobal.com',
];
const ALLOWED_NEEDS = ['Website', 'Marketing', 'SEO', 'Branding', 'E-commerce', 'Automation', 'AI', 'Video'];

const RATE_LIMIT_MAX    = 5;   // submissions...
const RATE_LIMIT_WINDOW = 600; // ...per IP address per 10 minutes

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

function clean_text($value, int $max): string
{
    if (!is_string($value)) {
        return '';
    }
    $value = trim((string) preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value));
    return function_exists('mb_substr') ? mb_substr($value, 0, $max) : substr($value, 0, $max);
}

// --- Method and origin -------------------------------------------------------
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Method not allowed']);
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !in_array($origin, ALLOWED_ORIGINS, true)) {
    respond(403, ['ok' => false, 'error' => 'Origin not allowed']);
}

// --- Basic per-IP rate limit ------------------------------------------------
$now    = time();
$bucket = sys_get_temp_dir() . '/ct_contact_' . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown');
$hits   = [];
if (is_file($bucket)) {
    foreach (explode(',', (string) @file_get_contents($bucket)) as $t) {
        if ((int) $t > $now - RATE_LIMIT_WINDOW) {
            $hits[] = (int) $t;
        }
    }
}
if (count($hits) >= RATE_LIMIT_MAX) {
    respond(429, ['ok' => false, 'error' => 'Too many submissions. Please try again later.']);
}
$hits[] = $now;
@file_put_contents($bucket, implode(',', $hits), LOCK_EX);

// --- Validate input ----------------------------------------------------------
$data = json_decode((string) file_get_contents('php://input', false, null, 0, 20000), true);
if (!is_array($data)) {
    respond(400, ['ok' => false, 'error' => 'Invalid JSON body']);
}

$name    = clean_text($data['name'] ?? '', 200);
$email   = strtolower(clean_text($data['email'] ?? '', 254));
$phone   = clean_text($data['phone'] ?? '', 40);
$message = clean_text($data['message'] ?? '', 5000);
$needsIn = is_array($data['needs'] ?? null) ? array_filter($data['needs'], 'is_string') : [];
$needs   = array_values(array_intersect(ALLOWED_NEEDS, $needsIn));

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'error' => 'Name and a valid email are required']);
}

// --- Token (server-side only) -----------------------------------------------
$token = (string) (getenv('SANITY_WRITE_TOKEN') ?: '');
if ($token === '') {
    $secretsFile = dirname(__DIR__, 2) . '/sanity-secrets.php';
    if (is_file($secretsFile)) {
        $secrets = require $secretsFile;
        $token   = is_array($secrets) ? (string) ($secrets['token'] ?? '') : '';
    }
}
if ($token === '') {
    error_log('contact.php: Sanity write token is not configured');
    respond(500, ['ok' => false, 'error' => 'Not configured']);
}

// --- Create the contactSubmission document ----------------------------------
$doc = [
    '_type'       => 'contactSubmission',
    'name'        => $name,
    'email'       => $email,
    'needs'       => $needs,
    'submittedAt' => gmdate('Y-m-d\TH:i:s\Z'),
];
if ($phone !== '') {
    $doc['phone'] = $phone;
}
if ($message !== '') {
    $doc['message'] = $message;
}

$url = sprintf(
    'https://%s.api.sanity.io/%s/data/mutate/%s?returnIds=true',
    SANITY_PROJECT_ID,
    SANITY_API_VERSION,
    SANITY_DATASET
);
$payload = (string) json_encode(['mutations' => [['create' => $doc]]]);
$headers = ['Content-Type: application/json', 'Authorization: Bearer ' . $token];

$status = 0;
$body   = '';
if (function_exists('curl_init')) {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => $payload,
        CURLOPT_HTTPHEADER     => $headers,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 15,
    ]);
    $body   = (string) curl_exec($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
} else {
    $context = stream_context_create(['http' => [
        'method'        => 'POST',
        'header'        => implode("\r\n", $headers) . "\r\n",
        'content'       => $payload,
        'timeout'       => 15,
        'ignore_errors' => true,
    ]]);
    $body = (string) @file_get_contents($url, false, $context);
    if (isset($http_response_header[0]) && preg_match('#^HTTP/\S+\s+(\d{3})#', $http_response_header[0], $m)) {
        $status = (int) $m[1];
    }
}

if ($status < 200 || $status >= 300) {
    error_log('contact.php: Sanity responded ' . $status . ': ' . substr($body, 0, 500));
    respond(502, ['ok' => false, 'error' => 'Could not save submission']);
}

respond(201, ['ok' => true]);
