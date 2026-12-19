/**
 * PayU payment links for Fit2Run - the ONE place to add or change them.
 *
 * Each key is "<serviceId>:<months>" (service ids and prices live in
 * lib/fit2run-plans.ts). A plan with no link here has no online payment:
 * its "Pay now" button turns into "Call to book" and the payment page asks
 * the visitor to call the admin team.
 *
 * Each PayU link charges a FIXED amount that was set when the link was created
 * in PayU, so keep it equal to the price in lib/fit2run-plans.ts.
 */
export const PAYU_LINKS: Record<string, string> = {
  /* Running plan - Rs 4,200 */
  "running:3": "https://u.payu.in/PAYUMN/YJyAbDSkRF0Z",

  /* Running plan - Rs 8,600 */
  "running:6": "https://u.payu.in/PAYUMN/vJlx4yXRICTo",

  /* Running plan - Rs 16,800 */
  "running:12": "https://u.payu.in/PAYUMN/QJnAiDfkTrwO",
};

/** The PayU link for a Fit2Run plan + duration, or null if it has none. */
export const payuLink = (serviceId: string, months: number): string | null =>
  PAYU_LINKS[`${serviceId}:${months}`] ?? null;
