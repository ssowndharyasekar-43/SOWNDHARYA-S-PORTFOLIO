import { AiFillGithub, AiFillLinkedin, AiFillInstagram, AiOutlineMail } from 'react-icons/ai';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/90 py-8">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-6 text-center text-slate-400 sm:flex-row sm:text-left sm:px-8 lg:px-12">
        <p>© 2026 S. Sowndharya. All Rights Reserved.</p>
        <p className="text-sm text-slate-500">Designed with premium glassmorphism and modern UX inspiration.</p>
      </div>
    </footer>
  );
}
