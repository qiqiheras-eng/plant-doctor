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
          When the <code>OPENAI_API_KEY</code> environment variable is set, the
          app uses <strong>OpenAI Vision (GPT-4o-mini)</strong> to identify the
          most likely entry from the built-in disease catalogue.
        </p>
        <p className="text-sm">
          Without an API key, the app runs in <strong>demo mode</strong> — a
          deterministic simulation that picks a disease based on a hash of the
          image bytes. This lets you explore the full app flow without any API
          cost.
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
