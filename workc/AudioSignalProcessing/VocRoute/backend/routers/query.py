from fastapi import APIRouter
from models import QueryRequest, QueryResponse
from services.nlp import parse_intent
from services.transit import get_next_bus,get_nearby_stops,get_fare
from services.navigation import get_directions

router = APIRouter(prefix = "/api")

@router.post("/query", response_model=QueryResponse)
async def handle_query(req: QueryRequest):
    intent = parse_intent(req.text)
    t = intent["type"]
    dest = intent.get("destination")

    if t == "eta":
        data = await get_next_bus("default_stop")
        reply = f"The next {data['route']} arrives in {data['eta_minutes']} minutes at {data['stop']}."

    elif t == "fare":
        data = await get_fare("origin", dest or "destination")
        reply = f"The fare is {data['fare']} {data['currency']}."

    elif t == "nearby":
        if req.lat and req.lon:
            stops = await get_nearby_stops(req.lat, req.lon)
            nearest = stops[0]
            data = {"stops": stops}
            reply = f"The nearest stop is {nearest['name']}, about {nearest['distance_m']} metres away."
        else:
            reply = "Please enable location access so I can find nearby stops."
            data = {}

    elif t == "route" and dest:
        # For demo, stub coords — in production geocode `dest` first
        data = await get_directions(28.6, 77.2, 28.65, 77.25)
        mins = data.get("duration_min", "?")
        km = data.get("distance_km", "?")
        reply = f"Route to {dest}: approximately {mins} minutes and {km} kilometres. {data['steps'][0] if data.get('steps') else ''}"

    else:
        reply = "Sorry, I didn't catch that. Try asking about bus timings, fares, or directions."
        data = {}

    return QueryResponse(reply=reply, intent=t, data=data)