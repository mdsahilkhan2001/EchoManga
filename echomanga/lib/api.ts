const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function fetchAudio(lang: string) {
  // Check API base URL
  if (!API_BASE_URL) {
    console.error("❌ NEXT_PUBLIC_API_BASE_URL is undefined! Check your .env.local");
    throw new Error("API base URL is not set.");
  }

  // Check language
  if (!lang) {
    console.error("❌ Language parameter is undefined!");
    throw new Error("Language parameter is required.");
  }

  const url = `${API_BASE_URL}/audio?lang=${lang}`;
  console.log("🔹 Fetching audio from:", url);

  try {
    const res = await fetch(url);

    if (!res.ok) {
      console.error(`❌ Failed to fetch audio. Status: ${res.status}`);
      throw new Error(`Failed to fetch audio for lang=${lang}`);
    }

    const data = await res.json();
    return data;
  } catch (err) {
    console.error("❌ Error fetching audio:", err);
    throw err;
  }
}
