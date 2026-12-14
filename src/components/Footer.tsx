import { ArrowUpIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="site-footer border-t border-orbit py-7 text-sm text-lavender">
      <div className="mx-auto flex max-w-[1080px] flex-wrap items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <span>&copy; 2026 William Tu</span>
        <a href="#top" className="inline-flex items-center gap-1.5 text-wisteria no-underline hover:text-white hover:underline">
          <span>Back to top</span>
          <ArrowUpIcon />
        </a>
      </div>
    </footer>
  );
}
