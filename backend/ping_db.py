import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv

load_dotenv()
async def main():
    client = AsyncIOMotorClient(os.environ["MONGODB_URI"], serverSelectionTimeoutMS=5000)
    res = await client.admin.command("ping")
    print("ok:", res.get("ok", 0))

if __name__ == "__main__":
    asyncio.run(main())
