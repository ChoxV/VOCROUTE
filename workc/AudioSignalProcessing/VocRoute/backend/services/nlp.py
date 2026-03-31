import re
INTENTS = {
     "route":   r"(route|how (do i|to) get|directions? to|going to|take me to)",
    "eta":     r"(when|eta|how long|arrive|next (bus|train|metro))",
    "fare":    r"(fare|cost|price|how much|ticket)",
    "nearby":  r"(nearest|nearby|closest|near me|bus stop|station near)",
}

def parse_intent(text: str) -> dict:
    t = text.lower()
    for intent, pattern in INTENTS.items():
        if re.search(pattern, t):
            # Crude destination extraction
            dest_match = re.search(r"to (.+?)(\?|$)", t)
            destination = dest_match.group(1).strip() if dest_match else None
            return {"type": intent, "raw": text, "destination": destination}
    return {"type": "unknown", "raw": text, "destination": None}