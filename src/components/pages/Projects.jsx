import { Hero } from "../Hero";

const projects = [
  {
    title: "AI Chat App",
    category: "Web Application",
    desc: "A responsive chatbot interface with natural language support, prompt memory, and conversational UI.",
    tags: ["React", "Tailwind", "API", "AI"],
  },
  {
    title: "Portfolio Website",
    category: "Personal Branding",
    desc: "A polished portfolio with animated sections, responsive layout, and project highlights.",
    tags: ["React", "Framer Motion", "CSS", "UX"],
  },
  {
    title: "E-Commerce UI",
    category: "Shopping Experience",
    desc: "A modern storefront design with product cards, filters, and checkout-ready styling.",
    tags: ["React", "Tailwind", "UI", "Responsive"],
  },
];

function Projects() {
  return (
    <div className="bg-black text-white px-6 py-16 min-h-screen">
      <div className="mx-auto max-w-6xl space-y-16">
        <section className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-indigo-400">Featured Work</p>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">Projects</h1>
          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            A selection of recent projects that showcase frontend development, user experience, and modern UI design.
          </p>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={index}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:border-indigo-400"
            >
              <p className="text-sm uppercase tracking-[0.3em] text-indigo-400">{project.category}</p>
              <h2 className="mt-4 text-2xl font-semibold">{project.title}</h2>
              <p className="mt-4 text-gray-300 leading-relaxed">{project.desc}</p>
              <div className="mt-6 flex flex-wrap gap-2 text-xs uppercase text-slate-400">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </section>

        <section>
          <h2 className="text-3xl font-bold">More from the portfolio</h2>
          <p className="mt-3 max-w-2xl text-gray-400">
            Explore additional work examples and design systems that demonstrate attention to detail, performance, and accessibility.
          </p>
        </section>

        <Hero />
      </div>
    </div>
  );
}

export default Projects;
