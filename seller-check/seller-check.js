// This module has no transport. Scope comes from the order, never a search hit.
const result = (action, message) => ({
  action,
  tool: action === "describe" ? "POST /api/base-payment-status" : null,
  message,
  lookupPerformed: false,
});

export function checkSeller(order = {}) {
  const fields = ["seller", "product", "channel", "require"];
  if (!order || typeof order !== "object" || Array.isArray(order) ||
      Object.keys(order).some(k => !fields.includes(k) ||
        (order[k] != null && (typeof order[k] !== "string" || order[k].length > 120)))) {
    return { ...result("stop", "Use only seller, product, channel and optional require. Leave out transaction details."), error: "invalid_scope" };
  }
  const norm = value => (value ?? "").trim().toLowerCase();
  const seller = norm(order.seller);
  const product = norm(order.product);
  const channel = norm(order.channel);
  const need = norm(order.require);
  if (!seller || ["unknown", "unspecified", "unnamed", "not sure"].includes(seller)) {
    return result("ask", "Which seller is named on the order? A name is enough. Please leave out payment details.");
  }
  if (seller !== "agent commerce guard") {
    return result("stop", "Guard can’t confirm another seller’s payment. Check the payment record from that seller or its payment provider.");
  }
  if (need && need !== "transfer") {
    return result("stop", "The transfer check cannot establish settlement, delivery or seller identity.");
  }
  if ((product && product !== "toolkit") || (channel && channel !== "direct base usdc")) {
    return result("stop", "This lookup covers only direct Base USDC transfers for the Guard toolkit. For x402, check the original response. Do not pay again.");
  }
  if (!product || !channel) {
    return result("ask", "Was this a direct Base USDC transfer for the Agent Commerce Guard toolkit?");
  }
  return result("describe", "Use /verify with your private order receipt for the exact 1 USDC order. No transaction IDs in links. No lookup ran. Payment and delivery remain unconfirmed.");
}
