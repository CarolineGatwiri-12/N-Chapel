/**
 * Form submissions. The site is a static export with no server, so every form
 * posts straight from the browser to a hosted form service (e.g. Formspree:
 * https://formspree.io/f/<id>). Set the endpoint at build time:
 *
 *   NEXT_PUBLIC_FORMS_ENDPOINT=https://formspree.io/f/xxxxxxx
 *
 * The body is JSON: { formId, ...values }, so each submission says which form
 * it came from. Prayer requests marked "prayer team only" should be routed by
 * a rule in the form service (filter on formId).
 */
const endpoint = process.env.NEXT_PUBLIC_FORMS_ENDPOINT ?? "";

export const formsConfigured = Boolean(endpoint);

export async function submitForm(formId: string, values: Record<string, unknown>): Promise<void> {
  if (!endpoint) {
    // In development, pretend it worked so forms can be tested without a service.
    if (process.env.NODE_ENV !== "production") {
      console.info(`[forms] ${formId} (no NEXT_PUBLIC_FORMS_ENDPOINT set, not sent)`, values);
      return;
    }
    throw new Error("Forms endpoint not configured");
  }
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ formId, ...values }),
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
}
