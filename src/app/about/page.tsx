export default function AboutPage() {
  return (
    <article className="prose prose-neutral dark:prose-invert max-w-none space-y-6">
      <h1 className="text-3xl font-bold">About Plant Doctor 🌱</h1>
      <p className="text-[var(--muted)]">
        Plant Doctor is a photo-based plant pest &amp; disease diagnostic app.
        Upload a leaf or fruit photo and the app identifies likely problems and
        suggests organic and chemical treatments.
      </p>

      <section className="card p-5 space-y-2">
        <h2 className="font-semibold">🤖 Real AI vs. demo mode</h2>
        <p className="text-sm">
          The app supports two real-AI vision providers and tries them in
          order:
        </p>
        <ol className="list-decimal pl-5 text-sm space-y-1">
          <li>
            <strong>Google Gemini 1.5 Flash</strong> — when{" "}
            <code>GEMINI_API_KEY</code> is set. Free tier (15 RPM, 1500
            requests/day), no credit card required.
          </li>
          <li>
            <strong>OpenAI GPT-4o-mini</strong> — when{" "}
            <code>OPENAI_API_KEY</code> is set. Paid but very cheap
            (~$0.0002 per image).
          </li>
          <li>
            <strong>Demo mode</strong> — used when no API key is set, or as a
            fallback when a real-AI call fails. Deterministic simulation that
            picks a disease based on a hash of the image bytes.
          </li>
        </ol>
        <p className="text-sm">
          The model is asked to pick an ID from the curated disease catalogue,
          so you always see the validated treatment plan — not whatever the
          model might hallucinate.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-semibold">Features</h2>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li>Click or drag-and-drop photo upload</li>
          <li>
            Curated catalogue of common pests and diseases (anthracnose,
            mealybug, powdery mildew, phytophthora root rot, thrips, fall
            armyworm, cercospora leaf spot, nitrogen deficiency, …)
          </li>
          <li>Organic and chemical treatment suggestions</li>
          <li>Prevention tips</li>
          <li>Care log saved in browser localStorage</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="font-semibold">Disclaimer</h2>
        <p className="text-sm text-[var(--muted)]">
          Diagnosis results are <strong>indicative only</strong> and do not
          replace consultation with a qualified agronomist or extension officer.
          For commercial crops, always confirm with a local plant pathologist
          before applying pesticides.
        </p>
      </section>
    </article>
  );
}
