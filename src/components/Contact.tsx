import { AiFillGithub, AiFillLinkedin, AiOutlineMail } from 'react-icons/ai';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="relative py-24">
      <div className="mb-12 max-w-3xl text-center">
        <p className="text-sm uppercase tracking-[0.5em] text-cyan-300/80">Contact</p>
        <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Let&apos;s connect and build together.</h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="glass-card rounded-[2.5rem] border border-white/10 bg-slate-950/70 p-8 shadow-[0_30px_100px_rgba(15,23,42,0.35)]"
      >
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/75 p-8 shadow-inner shadow-slate-950/10">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Email</p>
              <p className="mt-3 text-lg font-semibold text-white">ssowndharyasekar@gmail.com</p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/75 p-8 shadow-inner shadow-slate-950/10">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Phone</p>
              <p className="mt-3 text-lg font-semibold text-white">+91 81908 35027</p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/75 p-8 shadow-inner shadow-slate-950/10">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">LinkedIn</p>
              <a href="https://www.linkedin.com/in/sowndharya-sowndharya-a66055380" target="_blank" rel="noreferrer" className="mt-3 block text-lg font-semibold text-white hover:text-cyan-300">
                sowndharya-sowndharya-a66055380
              </a>
            </div>
          </div>

          <div className="flex h-full items-center justify-center rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-950/80 p-8 shadow-[0_20px_80px_rgba(15,23,42,0.35)]">
            <div className="w-full space-y-6">
              <div className="rounded-[1.75rem] bg-slate-950/80 p-7 shadow-[0_20px_80px_rgba(15,23,42,0.25)]">
                <h3 className="text-2xl font-semibold text-white">Ready to collaborate?</h3>
                <p className="mt-4 text-slate-300 leading-7">
                  I&apos;m always excited to work on modern web applications and premium digital experiences. Reach out and let&apos;s build something great.
                </p>
              </div>
              <div className="flex items-center gap-4 text-3xl text-cyan-300">
                <AiOutlineMail />
                <AiFillLinkedin />
                <AiFillGithub />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
