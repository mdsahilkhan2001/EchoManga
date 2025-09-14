"use client";
import { useState } from "react";

interface EditorProps {
  onTextChange: (text: string) => void;
}

export default function Editor({ onTextChange }: EditorProps) {
  const [text, setText] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    onTextChange(e.target.value);
  };

  return (
    <div className="mb-4">
      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Type your text here..."
        className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        rows={5}
      />
    </div>
  );
}
