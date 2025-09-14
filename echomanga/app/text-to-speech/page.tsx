import Editor from "./_components/Editor";
import Controls from "./_components/Controls";

export default function TextToSpeechPage() {
  return (
    <section className="card">
      <div className="p-4">
        <Editor />
      </div>
      <Controls />
    </section>
  );
}
