import httpx

OSRM_BASE = "http://router.project-osrm.org/route/v1/driving"

async def get_directions(origin_lat, origin_lon, dest_lat, dest_lon) -> dict:
    url = f"{OSRM_BASE}/{origin_lon},{origin_lat};{dest_lon},{dest_lat}"
    params = {"overview": "false", "steps": "true"}
    async with httpx.AsyncClient() as client:
        r = await client.get(url, params=params)
        data = r.json()
    if data.get("code") != "Ok":
        return {"error": "Could not find route"}
    leg = data["routes"][0]["legs"][0]
    steps = [s["maneuver"]["instruction"] for s in leg["steps"] if "instruction" in s["maneuver"]]
    return {
        "duration_min": round(leg["duration"] / 60),
        "distance_km": round(leg["distance"] / 1000, 1),
        "steps": steps[:5],  # first 5 turn-by-turn steps
    }