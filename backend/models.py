from pydantic import BaseModel

class AudioOut(BaseModel):
    language: str
    url: str
