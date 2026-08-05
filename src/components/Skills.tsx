import { motion } from 'framer-motion';
import { skills } from '../data';

export default function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mb-12 max-w-3xl text-center">
        <p className="text-sm uppercase tracking-[0.5em] text-cyan-300/80">Skills</p>
        <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Modern tools for powerful interfaces.</h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
            className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/75 p-8 shadow-[0_20px_80px_rgba(15,23,42,0.35)] transition hover:-translate-y-1 hover:border-cyan-300/30"
          >
            <div className="absolute inset-x-6 top-0 h-1 bg-gradient-to-r from-violet-500 to-cyan-400 opacity-0 transition group-hover:opacity-100" />
            <div className="relative">
              <p className="text-2xl font-semibold text-white">{skill.name}</p>
              <p className="mt-4 text-slate-300 leading-7">{skill.description}</p>
              <div className="mt-8 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-violet-400 to-cyan-400" style={{ width: `${skill.level}%` }} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
