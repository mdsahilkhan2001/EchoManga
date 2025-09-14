"use client";
import { useState } from "react";

interface ControlsProps {
  onPlay: (lang: string) => void;
}

export default function Controls({ onPlay }: ControlsProps) {
  const [lang, setLang] = useState("en");

  return (
    <div className="flex items-center gap-4 mb-4">
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value)}
        className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <option value="en">English</option>
        <option value="ar">Arabic</option>
      </select>

      <button
        onClick={() => onPlay(lang)}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Play Audio
      </button>
    </div>
  );
}
