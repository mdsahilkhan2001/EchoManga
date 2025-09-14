"use client";
import { useState } from "react";
import { fetchAudio } from "@/lib/api";

interface PlayerProps {
  lang: string;
}

export default function Player({ lang }: PlayerProps) {
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFetchAudio = async () => {
    if (!lang) {
      setError("Language is not selected!");
      return;
    }

    setLoading(true);
    setError(null);
    setAudioUrl(null);

    try {
      const data = await fetchAudio(lang);
      // Assuming backend returns { url: "http://..." }
      setAudioUrl(data.url);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to fetch audio");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 border rounded-md bg-gray-50">
      <button
        onClick={handleFetchAudio}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
        disabled={loading}
      >
        {loading ? "Loading..." : "Play Audio"}
      </button>

      {error && <p className="text-red-500 mt-2">{error}</p>}

      {audioUrl && (
        <audio controls autoPlay className="mt-2 w-full">
          <source src={audioUrl} type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
      )}
    </div>
  );
}
