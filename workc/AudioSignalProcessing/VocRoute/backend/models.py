from pydantic import BaseModel
class QueryRequest(BaseModel):
    text:str
    lat:float | None = None
    lon:float  | None = None

class QueryResponse(BaseModel):
    reply:str
    intent:str
    data:dict | None = None

