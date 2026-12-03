/**
 * Saves a contact-form submission to Sanity through the server-side endpoint
 * public/api/contact.php (served at /api/contact.php on cPanel).
 * The Sanity write token lives only on the server, never in this bundle.
 *
 * Never throws. EmailJS is the primary delivery channel, so if saving fails
 * we log it and the visitor still sees the success message.
 */
export type ContactSubmissionInput = {
  name: string;
  email: string;
  phone?: string | null;
  needs?: string[];
  message?: string | null;
};

export const CONTACT_ENDPOINT = "/api/contact.php";

export async function saveContactSubmission(input: ContactSubmissionInput): Promise<boolean> {
  try {
    const res = await fetch(CONTACT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(input),
    });
    if (!res.ok) {
      console.warn(`Contact submission was emailed but not saved to Sanity (HTTP ${res.status}).`);
      return false;
    }
    return true;
  } catch (err) {
    console.warn("Contact submission was emailed but not saved to Sanity:", err);
    return false;
  }
}
