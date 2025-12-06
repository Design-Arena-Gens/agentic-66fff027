export function Footer() {
  return (
    <footer className="mt-12 border-t border-white/5 pt-8 text-sm text-zinc-500">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 pb-8 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} ChatPT Atlas. Navigating the generative frontier.</p>
        <div className="flex flex-wrap gap-4">
          <a
            href="https://platform.openai.com/docs"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-brand-light"
          >
            Platform Docs
          </a>
          <a
            href="https://vercel.com/templates"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-brand-light"
          >
            Deploy Templates
          </a>
        </div>
      </div>
    </footer>
  );
}
