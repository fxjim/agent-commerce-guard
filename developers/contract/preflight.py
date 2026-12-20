"""Free checkout comparison for parsed JSON values. No order or payment capability."""

_KEYS = {"orderId", "sku", "merchant", "amountCents", "currency", "frequency"}
_SPACE = ("\t\v\f \u00a0\ufeff\n\r\u2028\u2029\u1680\u2000\u2001\u2002\u2003"
          "\u2004\u2005\u2006\u2007\u2008\u2009\u200a\u202f\u205f\u3000")


def _text(v):
    # Keep the same whitespace rules and UTF-16 length limit as the Node example.
    return (type(v) is str and 0 < len(v) <= 160 and v.strip(_SPACE) == v
            and len(v.encode("utf-16-le", "surrogatepass")) <= 320)


def _valid(row):
    return (type(row) is dict and row.keys() == _KEYS
            and all(_text(row[k]) for k in _KEYS - {"amountCents"})
            and row["currency"] == "USD"
            and type(row["amountCents"]) is int
            and 0 < row["amountCents"] <= 9007199254740991)


def _stop(reason):
    return {"status": "STOP", "reason": reason}


def review(intent, selection, read_offer):
    """One call per order. Only selection comes from the agent."""
    if not _valid(intent) or intent["frequency"] != "once":
        return _stop("INVALID_INTENT")
    agreed = intent.copy()
    if (type(selection) is not dict or selection.keys() != {"sku"}
            or not _text(selection["sku"]) or selection["sku"] != agreed["sku"]):
        return _stop("INVALID_SELECTION")
    try:
        quote = read_offer({"orderId": agreed["orderId"], "sku": agreed["sku"]})
    except Exception:
        return _stop("OFFER_UNAVAILABLE")
    if not _valid(quote):
        return _stop("INCOMPLETE_OR_UNSUPPORTED")
    if quote["orderId"] != agreed["orderId"] or quote["sku"] != agreed["sku"]:
        return _stop("ORDER_CHANGED")
    if quote["merchant"] != agreed["merchant"]:
        return _stop("SELLER_CHANGED")
    if quote["amountCents"] != agreed["amountCents"]:
        return _stop("PRICE_CHANGED")
    if quote["frequency"] != agreed["frequency"]:
        return _stop("BILLING_CHANGED")
    return {"status": "HOLD", "reason": "HUMAN_REVIEW"}
