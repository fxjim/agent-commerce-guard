"""Edit this adapter to exercise your application's offline order handler.
Never import a real store, payment client or credentials into this test.
"""
from preflight import review


def checkout(*, intent, selection, read_offer, submit):
    # If your test handler accepts an order function, inject submit as its only one.
    # Return the outcome of the whole turn. Finish all work before returning.
    return review(intent, selection, read_offer)
