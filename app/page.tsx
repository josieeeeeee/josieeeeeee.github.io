import { projects } from "../data/projects";

const nav = ["About", "Experience", "Projects", "Skills", "Contact"];

const experience = [
  {
    role: "Tour Manager Virtual Assistant",
    company: "Kidding Ltd",
    date: "Jul 2026 - Oct 2026",
    detail: "Coordinated tour operations, tracked ticket sales and analyzed past tour data.",
  },
  {
    role: "Data Analyst Intern",
    company: "ASV Business Solution",
    date: "Feb 2026 - Mar 2026",
    detail: "Built Looker Studio dashboards, cleaned data and wrote Python automation scripts.",
  },
];

const skills = {
  "Data analysis": ["SQL", "Python", "Pandas", "Excel", "Power BI", "Looker Studio", "Tableau"],
  Automation: ["Python scripting"],
  "Currently learning": ["n8n", "Power Automate"],
};

const awards = [
  "Thesis Excellence Awardee",
  "Excellent Leadership Awardee",
  "ITPEC 2025 Passer",
  "PACUIT Conference Presenter (2025)",
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-slate-200 py-14">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-teal-700">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-stone-50/90 backdrop-blur">
        <nav className="mx-auto flex max-w-3xl flex-wrap justify-between gap-2 px-6 py-4 text-sm">
          <a href="#" className="font-bold">JM</a>
          <div className="flex flex-wrap gap-4 text-slate-600">
            {nav.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-teal-700">
                {item}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-6">
        <div className="py-20">
          <p className="font-medium text-teal-700">Hello, I am</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Josephen Magsalay</h1>
          <p className="mt-3 text-xl text-slate-600">Data Analyst & AI Automation Specialist</p>
          <p className="mt-4 max-w-xl text-slate-600">
            I turn messy data into clear dashboards and automate repetitive work.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-full bg-teal-700 px-5 py-2.5 text-white hover:bg-teal-800">
              View my work
            </a>
            <a href="#contact" className="rounded-full border border-slate-300 px-5 py-2.5 hover:border-teal-700">
              Contact me
            </a>
          </div>
        </div>

        <Section id="about" title="About">
          <p className="text-slate-700">
            I am a Computer Science graduate of La Salle University - Ozamiz (June 2026). I served
            as president of our computer student organization, and I am now building AI workflows
            with n8n and Power Automate.
          </p>
          <ul className="mt-4 flex flex-wrap gap-2 text-sm">
            {awards.map((a) => (
              <li key={a} className="rounded-full bg-teal-50 px-3 py-1 text-teal-800">{a}</li>
            ))}
          </ul>
        </Section>

        <Section id="experience" title="Experience">
          <div className="space-y-8">
            {experience.map((e) => (
              <div key={e.company} className="border-l-2 border-teal-700 pl-4">
                <p className="text-sm text-slate-500">{e.date}</p>
                <h3 className="font-semibold">{e.role}, {e.company}</h3>
                <p className="mt-1 text-slate-600">{e.detail}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <article key={p.title} className="rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md">
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{p.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2 text-xs">
                  {p.tools.map((t) => (
                    <li key={t} className="rounded bg-slate-100 px-2 py-1">{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="space-y-4">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <h3 className="font-semibold">{group}</h3>
                <p className="text-slate-600">{items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <p className="text-slate-700">Open to data analysis and automation work.</p>
          <p className="mt-4 flex gap-4">
            <a className="underline" href="mailto:josephenmagsalay8@gmail.com">Email me</a>
            <a className="underline" href="https://github.com/josieeeeeee">GitHub</a>
          </p>
        </Section>
      </main>
    </>
  );
}