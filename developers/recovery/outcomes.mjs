// Fixed fictional outcomes. No checkout connection, live inputs or decision engine.
// Run with Node 22.16+ using node outcomes.mjs or node outcomes.mjs issued
const cases = [
  {
    "case": "reply",
    "label": "No reply",
    "story": "A buyer approves one $8 license. The first checkout goes quiet.",
    "authorized": "One license, $8 once",
    "paid": "Unknown",
    "ordered": "Unknown",
    "supplied": "Unknown",
    "budget": "Keep $8 reserved",
    "free": "$4 free",
    "next": "Check the original purchase. Hold off on a second checkout."
  },
  {
    "case": "restart",
    "label": "After restart",
    "story": "A second agent opens a fresh cart. It still has no receipt for the first attempt.",
    "authorized": "Same approval",
    "paid": "Unknown",
    "ordered": "Unknown",
    "supplied": "Unknown",
    "budget": "Keep $8 reserved",
    "free": "$4 free",
    "next": "The restart adds no permission. Look for the original order and payment."
  },
  {
    "case": "paid",
    "label": "Payment found",
    "story": "The buyer finds one payment and a matching order. The license record is missing.",
    "authorized": "Same approval",
    "paid": "One $8 payment",
    "ordered": "One paid order",
    "supplied": "Unconfirmed",
    "budget": "Count $8 once",
    "free": "$4 free",
    "next": "Ask about delivery on that order. Paying again could buy a second copy."
  },
  {
    "case": "issued",
    "label": "License issued",
    "story": "The seller now shows one license for the paid order. A second look shows the same license.",
    "authorized": "Same approval",
    "paid": "One $8 payment",
    "ordered": "One paid order",
    "supplied": "One license, unused",
    "budget": "Count $8 once",
    "free": "$4 free",
    "next": "Keep the original license. Issuance alone cannot tell you whether the buyer used it."
  },
  {
    "case": "terms",
    "label": "Terms changed",
    "story": "The next checkout asks for $8 every month. The buyer approved a single payment.",
    "authorized": "One-time only",
    "paid": "Original unknown",
    "ordered": "Original unknown",
    "supplied": "Unknown",
    "budget": "Keep $8 reserved",
    "free": "$4 free",
    "next": "Stop the subscription. Check the original order and seek approval for any change."
  },
  {
    "case": "expired",
    "label": "Attempt expired",
    "story": "One payment attempt expired. The seller has yet to confirm what happened to the order.",
    "authorized": "Same approval",
    "paid": "One attempt expired",
    "ordered": "Unresolved",
    "supplied": "Unknown",
    "budget": "Keep $8 reserved",
    "free": "$4 free",
    "next": "Check the remaining obligation. One expiry leaves the original purchase unresolved."
  },
  {
    "case": "closed",
    "label": "Closed unpaid",
    "story": "The seller closed the order with nothing supplied or owed. Final payment records confirm no debit.",
    "authorized": "Original closed",
    "paid": "No debit",
    "ordered": "Closed, nothing due",
    "supplied": "Nothing issued",
    "budget": "Release $8 once",
    "free": "$12 free",
    "next": "The budget is available again. Another purchase needs new permission."
  },
  {
    "case": "new",
    "label": "Another copy",
    "story": "After receiving the first $8 license, the buyer approves a second $8 copy. Only $4 remains.",
    "authorized": "New approval",
    "paid": "No new payment",
    "ordered": "No new order",
    "supplied": "One original license",
    "budget": "First $8 still spent",
    "free": "$4 free",
    "next": "The new request exceeds the remaining budget. Stop and ask the buyer to revise it."
  }
];
const [name, ...extra] = process.argv.slice(2);
const chosen = name ? cases.filter(item => item.case === name) : cases;
if (!chosen.length || extra.length) {
  console.error("Choose one fictional case: " + cases.map(item => item.case).join(", "));
  process.exitCode = 2;
} else {
  console.log(JSON.stringify({fictional: true, advisoryOnly: true, outcomes: chosen}, null, 2));
}
