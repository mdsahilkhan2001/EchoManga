import os
import motor.motor_asyncio
import certifi
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGODB_URI")
DB_NAME = os.getenv("DB_NAME", "assignment")
COLLECTION = os.getenv("COLLECTION", "audios")

client = motor.motor_asyncio.AsyncIOMotorClient(
    MONGO_URI,
    tls=True,
    tlsCAFile=certifi.where()
)

db = client[DB_NAME]

def get_collection():
    return db[COLLECTION]
