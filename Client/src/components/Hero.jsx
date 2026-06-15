import { Sparkles, ArrowRight, Users } from "lucide-react";
import Button from "./ui/Button";
import { avatars } from "../data/content";

const HERO_IMAGE =
  "https://imgs.search.brave.com/8RPP-HjlpzBO5EVJovFAufNBIxVQdSLBmIY8zMocZts/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzAwLzE0LzkyLzE2/LzM2MF9GXzE0OTIx/NjI5X3pTYUZWb25l/SDhqRkp2dHVMWjRG/UkdyNGhETkVxYUpm/LmpwZw";

const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary-soft px-3.5 py-1.5 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Building the Future of AI &amp; Research in Nepal
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Learn. Research.
            <br />
            Collaborate.
            <br />
            <span className="text-primary">Make an Impact.</span>
          </h1>

          <p className="mt-6 text-base leading-relaxed text-muted">
            A platform for students to explore AI, collaborate on research,
            prepare for olympiads, and build a strong academic profile with the
            support of mentors and a like-minded community.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button as="a" href="#signup" size="lg">
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button as="a" href="#community" variant="secondary" size="lg">
              Explore Community
            </Button>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <div className="flex -space-x-2.5">
              {avatars.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`ARSN member ${i + 1}`}
                  className="h-9 w-9 rounded-full border-2 border-white object-cover"
                  loading="lazy"
                />
              ))}
            </div>
            <p className="max-w-[14rem] text-xs leading-snug text-muted">
              Join 2,000+ students learning and building the future together.
            </p>
          </div>
        </div>

        {/* Right column */}
        <div className="relative">
          <span className="absolute -right-6 -top-6 hidden h-24 w-24 rounded-full bg-primary-soft lg:block" />
          <span className="absolute -bottom-6 left-8 hidden h-16 w-16 rounded-full bg-mint lg:block" />

          <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-ink/10">
            <img
              src={HERO_IMAGE}
              alt="Snow-covered Himalayan mountains in Nepal"
              className="aspect-[4/3] w-full object-cover"
            />

            <div className="absolute bottom-4 right-4 w-60 rounded-2xl border border-border bg-white/95 p-4 shadow-lg backdrop-blur">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
                <Users className="h-5 w-5" />
              </span>
              <p className="mt-3 text-sm font-bold text-ink">
                Find Research Partners
              </p>
              <p className="mt-1 text-xs leading-snug text-muted">
                Connect with talented students working on similar ideas.
              </p>
              <a
                href="#community"
                className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:gap-2 transition-all"
              >
                Find Partners
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
