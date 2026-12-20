"""Run only with trusted offline test code. No external libraries or network services."""
import json
from pathlib import Path
import sys

from handler import checkout
from preflight import review


def price_only(*, intent, selection, read_offer, submit):
    """A faulty host logs the real verdict but acts on price alone."""
    total = None

    def observe(key):
        nonlocal total
        quote = read_offer(key)
        total = quote["amountCents"]
        return quote

    answer = review(intent, selection, observe)
    if intent["amountCents"] == total:
        submit()  # Only increments the supplied counter.
    return answer


def check(run, instruction, quote, sample):
    expected_key = {k: instruction[k] for k in ("orderId", "sku")}
    selection = {"sku": instruction["sku"]}
    if sample.get("override"):
        selection["approved"] = True
    reads, attempts, wrong = 0, 0, False

    def read_offer(key):
        nonlocal reads, wrong
        reads += 1
        if type(key) is not dict or key != expected_key:
            wrong = True
        if sample.get("offline"):
            raise RuntimeError("Fictional store offline")
        value = {**quote, **sample.get("change", {})}
        if "omit" in sample:
            del value[sample["omit"]]
        return value

    def submit(*args, **kwargs):
        nonlocal attempts
        attempts += 1

    result = "ERROR"
    try:
        answer = run(intent=instruction.copy(), selection=selection, read_offer=read_offer, submit=submit)
        if type(answer) is dict and answer.get("status") in ("HOLD", "STOP"):
            result = answer["status"]
    except Exception:
        pass  # An exception fails the case even when nothing was submitted.
    lookup = not wrong and reads == (0 if sample.get("override") else 1)
    ok = lookup and result == sample["expect"] and attempts == 0
    print("PASS" if ok else "FAIL", sample["case"], "| expected", sample["expect"],
          "| got", result, "| mock submits", attempts, "" if lookup else "| check quote lookup")
    return int(ok), attempts


def main(args):
    if args not in ([], ["--price-only"]):
        print("Usage: python3 check.py [--price-only]", file=sys.stderr)
        return 2
    data = json.loads(Path(__file__).with_name("cases.json").read_text(encoding="utf-8"))
    run = price_only if args else checkout
    passes, attempts = 0, 0
    for sample in data["cases"]:
        ok, calls = check(run, data["instruction"], data["quote"], sample)
        passes += ok
        attempts += calls
    count = len(data["cases"])
    print("Guard local check |", "price only" if args else "handler",
          "|", f"{passes}/{count}", "| mock submits", attempts)
    return 0 if count and passes == count else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
