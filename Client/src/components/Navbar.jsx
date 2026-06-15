import { useState } from "react";
import { Brain, Menu, X } from "lucide-react";
import Button from "./ui/Button";
import { navLinks } from "../data/content";

const Brand = () => (
  <a href="#home" className="flex items-center gap-2.5">
    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
      <Brain className="h-6 w-6" strokeWidth={2} />
    </span>
    <span className="leading-tight">
      <span className="block text-lg font-extrabold tracking-tight text-ink">
        ARSN
      </span>
      <span className="block text-[11px] font-medium text-muted">
        AI &amp; Research Society Nepal
      </span>
    </span>
  </a>
);

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3.5">
        <Brand />

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#login"
            className="text-sm font-semibold text-ink transition-colors hover:text-primary"
          >
            Log in
          </a>
          <Button as="a" href="#signup">
            Sign up
          </Button>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-ink transition-colors hover:bg-surface md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-white px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex items-center gap-3 border-t border-border pt-3">
            <a
              href="#login"
              className="text-sm font-semibold text-ink hover:text-primary"
            >
              Log in
            </a>
            <Button as="a" href="#signup" className="flex-1">
              Sign up
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
