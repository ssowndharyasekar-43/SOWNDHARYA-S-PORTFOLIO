import { motion } from 'framer-motion';

const cards = [
  {
    title: 'Who I am',
    subtitle: 'Building premium digital experiences.',
    accent: 'from-violet-500 to-cyan-400',
  },
  {
    title: 'Experience',
    subtitle: 'Focused on modern web ecosystems.',
    accent: 'from-cyan-300 to-sky-300',
  },
  {
    title: 'Education',
    subtitle: 'Adithya Institute of Technology / BE Computer Science and Engineering',
    accent: 'from-violet-500 to-fuchsia-500',
  },
  {
    title: 'Focus',
    subtitle: 'Full Stack Development / UI/UX Design',
    accent: 'from-cyan-500 to-teal-300',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mb-12 max-w-3xl text-center">
        <p className="text-sm uppercase tracking-[0.5em] text-cyan-300/80">About</p>
        <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Premium insights, crafted with care.</h2>
        <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
          I am currently pursuing BE Computer Science and Engineering at Adithya Institute of Technology. I am passionate about Full Stack Development and UI/UX Design and enjoy creating modern, user-friendly applications.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {cards.map((card) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="glass-card rounded-[2rem] border border-white/10 bg-slate-950/75 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.35)]"
          >
            <div className={`mb-6 inline-flex rounded-full bg-gradient-to-r ${card.accent} px-4 py-2 text-sm font-semibold text-slate-950`}>
              {card.title}
            </div>
            <p className="text-lg leading-8 text-slate-300">{card.subtitle}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
