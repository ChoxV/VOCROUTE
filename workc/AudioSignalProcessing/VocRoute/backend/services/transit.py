import httpx, os

TRANSIT_API = os.getenv("TRANSIT_API_URL", "")

async def get_next_bus(stop_id: str) -> dict:
    # Real implementation: call your GTFS real-time feed
    return {"route": "Bus 47", "eta_minutes": 6, "stop": "MG Road"}

async def get_fare(origin: str, destination: str) -> dict:
    return {"fare": 25, "currency": "INR", "type": "single"}

async def get_nearby_stops(lat: float, lon: float) -> list:
    return [
        {"name": "MG Road Bus Stand", "distance_m": 180},
        {"name": "Civil Lines Metro", "distance_m": 420},
    ]