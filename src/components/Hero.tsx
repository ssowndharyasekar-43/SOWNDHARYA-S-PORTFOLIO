import { motion } from 'framer-motion';
import { socialLinks } from '../data';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-14 pb-24 sm:pt-20">
      <div className="glass-card relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/65 p-8 shadow-[0_0_80px_rgba(59,130,246,0.08)] sm:p-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.14),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.14),_transparent_26%)]" />
        <div className="relative grid gap-12 lg:grid-cols-[0.95fr_0.95fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="space-y-8"
          >
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.4em] text-cyan-300/80">Hello, I am</p>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                S. Sowndharya
              </h1>
              <p className="text-xl font-medium text-slate-200 sm:text-2xl">
                Full Stack Developer
              </p>
              <p className="text-lg text-slate-300 sm:text-xl">Computer Science & Engineering Student</p>
              <p className="text-lg text-slate-300 sm:text-xl">UI/UX Enthusiast</p>
            </div>

            <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              I am currently pursuing BE Computer Science and Engineering at Adithya Institute of Technology. I am passionate about Full Stack Development and UI/UX Design and enjoy creating modern, user-friendly applications.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-violet-500/20 transition hover:-translate-y-1"
              >
                Contact Me
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-white/10"
              >
                Download Resume
              </a>
            </div>

            <div className="flex items-center gap-4 text-2xl text-cyan-300">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/10 bg-white/5 p-3 transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-cyan-400/10"
                    aria-label={item.label}
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="relative mx-auto max-w-md"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-slate-900/70 p-1 shadow-[0_0_40px_rgba(56,189,248,0.16)]">
              <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950/80 p-6">
                <div className="absolute inset-x-8 top-8 h-1 rounded-full bg-gradient-to-r from-violet-400 to-cyan-300 blur-2xl opacity-60" />
                <div className="relative flex flex-col items-center justify-center gap-6 rounded-[1.5rem] border border-white/10 bg-slate-950/90 p-8">
                  <div className="absolute -left-10 top-10 h-24 w-24 rounded-full bg-cyan-400/20 blur-3xl" />
                  <div className="absolute -right-10 bottom-8 h-28 w-28 rounded-full bg-violet-400/20 blur-3xl" />
                  <div className="flex h-36 w-36 items-center justify-center rounded-full border border-white/10 bg-slate-950/70 shadow-[0_0_40px_rgba(56,189,248,0.18)]">
                    <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950/90 text-4xl font-bold text-white">
                      SS
                    </div>
                  </div>
                  <div className="space-y-2 text-center">
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">Premium profile</p>
                    <p className="text-xl font-semibold text-white">Glassmorphism Identity</p>
                    <p className="text-sm leading-6 text-slate-400">Modern, elegant and built for polished brand experiences.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
