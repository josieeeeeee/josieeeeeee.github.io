import { projects } from "../data/projects";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-bold">Josephen Magsalay</h1>
      <p className="mt-2 text-lg">Data Analyst & AI Automation Specialist</p>

      <h2 className="mt-12 text-2xl font-semibold">About</h2>
      <p className="mt-2">
        Computer Science graduate who cleans data, builds dashboards and automates
        repetitive work with Python.
      </p>

      <h2 className="mt-12 text-2xl font-semibold">Projects</h2>
      <div className="mt-4 grid gap-4">
        {projects.map((p) => (
          <article key={p.title} className="rounded-lg border p-5">
            <h3 className="font-semibold">{p.title}</h3>
            <p className="mt-1">{p.summary}</p>
            <p className="mt-2 text-sm opacity-70">{p.tools.join(" · ")}</p>
          </article>
        ))}
      </div>

      <h2 className="mt-12 text-2xl font-semibold">Contact</h2>
      <p className="mt-2">
        <a className="underline" href="mailto:josephenmagsalay8@gmail.com">Email me</a>
        {" · "}
        <a className="underline" href="https://github.com/josieeeeeee">GitHub</a>
      </p>
    </main>
  );
}