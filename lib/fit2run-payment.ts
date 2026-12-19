/**
 * Payment hook for the Fit2Run checkout page.
 *
 * The payment page (/fit2run/payment) calls startPayment() when the visitor presses Pay.
 * Payment is done through PayU payment links, one fixed-amount link per plan
 * (see lib/payu-links.ts). startPayment() sends the visitor to the link for
 * their plan + duration.
 *
 * A plan with no link throws PAYMENT_NOT_CONFIGURED, and the page then tells the
 * visitor to call the admin team.
 *
 * Note: a PayU link can't carry the details the visitor typed on /fit2run/register
 * (payload.answers). PayU asks the payer for their own name, email and phone on its page.
 */

import { payuLink } from "./payu-links";

export type CheckoutPayload = {
  serviceId: string;
  serviceName: string;
  term: number;
  /** Rupees. For display only. The PayU link charges its own fixed amount. */
  amount: number;
  /** Everything the visitor typed into the form, keyed by field name. */
  answers: Record<string, string>;
};

export async function startPayment(payload: CheckoutPayload): Promise<void> {
  const url = payuLink(payload.serviceId, payload.term);
  if (!url) throw new Error("PAYMENT_NOT_CONFIGURED");
  window.location.assign(url);
}
