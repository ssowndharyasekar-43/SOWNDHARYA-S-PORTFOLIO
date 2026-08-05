import { motion } from 'framer-motion';
import { projects } from '../data';

export default function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="mb-12 max-w-3xl text-center">
        <p className="text-sm uppercase tracking-[0.5em] text-cyan-300/80">Projects</p>
        <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Design-led web experiences.</h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: index * 0.08 }}
            className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/70 shadow-[0_20px_80px_rgba(15,23,42,0.35)]"
          >
            <div className="relative overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent" />
            </div>
            <div className="p-8">
              <span className="inline-flex rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-slate-950">
                {project.title}
              </span>
              <h3 className="mt-5 text-2xl font-semibold text-white">{project.title}</h3>
              <p className="mt-4 text-slate-300 leading-7">{project.description}</p>
              <p className="mt-4 text-sm uppercase tracking-[0.35em] text-cyan-300/80">{project.stack}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-cyan-400/10"
                >
                  View Project
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
