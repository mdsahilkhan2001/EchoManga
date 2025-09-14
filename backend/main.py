from fastapi import FastAPI
from db import get_collection

app = FastAPI()

@app.get("/")
async def root():
    return {"message": "EchoManga backend is running 🚀"}

@app.get("/audios")
async def get_audios():
    try:
        collection = get_collection()
        audios = []
        async for doc in collection.find():
            doc["_id"] = str(doc["_id"])  # convert ObjectId to string
            audios.append(doc)
        return audios
    except Exception as e:
        print("❌ Error fetching audios:", e)
        return {"error": str(e)}
