import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-title"
      className="bg-ink text-paper"
    >
      <div className="page-container py-8 md:py-12">
        {/* Section identification */}

        <div className="flex items-center justify-between gap-4 border-y border-paper/20 py-5 font-mono text-xs tracking-wider text-paper/70 uppercase">
          <span>05 / Correspondence</span>

          <span>WD.</span>
        </div>

        {/* Contact introduction */}

        <div className="py-16 md:py-24 lg:py-32">
          <div className="mb-8 flex items-center gap-3 font-mono text-xs tracking-widest text-paper/70 uppercase">
            <span className="size-2 bg-[#ed987d]" />
            Open to conversations
          </div>

          <h2
            id="contact-title"
            className="max-w-6xl font-display text-[clamp(3.5rem,9vw,9rem)] leading-[0.9] tracking-tight"
          >
            Good work starts
            <br className="hidden md:block" /> with{" "}
            <span className="text-[#ed987d] italic">a conversation.</span>
          </h2>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-paper/70 md:text-lg">
            Have something interesting to build, an opportunity to discuss, or
            simply want to connect? {`I'd`} like to hear about it.
          </p>

          {/* Primary contact link */}

          <a
            href={`mailto:${profile.email}`}
            className="group mt-12 flex items-center justify-between gap-4 border-b border-paper/30 pb-5 transition-colors hover:border-[#ed987d] hover:text-[#ed987d]"
          >
            <span className="min-w-0 font-mono text-[clamp(1rem,3.5vw,3.5rem)] tracking-tight wrap-anywhere">
              {profile.email}
            </span>

            <span
              aria-hidden="true"
              className="shrink-0 text-3xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 md:text-5xl"
            >
              ↗
            </span>
          </a>

          <p className="mt-4 font-mono text-[10px] tracking-widest text-paper/60 uppercase">
            Direct contact / Email
          </p>

          {/* Social profiles */}

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-5">
            {profile.socials.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-paper/25 pb-2 text-sm transition-colors hover:border-[#ed987d] hover:text-[#ed987d]"
              >
                {social.label} ↗
              </a>
            ))}

            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-paper/25 pb-2 text-sm transition-colors hover:border-[#ed987d] hover:text-[#ed987d]"
            >
              View resume ↗
            </a>
          </div>
        </div>

        {/* Closing information */}

        <div className="grid gap-8 border-t border-paper/20 pt-8 sm:grid-cols-2 sm:items-end">
          <div>
            <p className="font-display text-3xl">{profile.name}</p>

            <p className="mt-2 font-mono text-[10px] tracking-wider text-paper/60 uppercase">
              Developer / {profile.location}
            </p>
          </div>

          <div className="sm:text-right">
            <a
              href="#site-header"
              className="group inline-flex items-center gap-3 font-mono text-xs tracking-wider uppercase transition-colors hover:text-[#ed987d]"
            >
              Back to top
              <span
                aria-hidden="true"
                className="transition-transform group-hover:-translate-y-1"
              >
                ↑
              </span>
            </a>

            <p className="mt-4 font-mono text-[10px] tracking-wider text-paper/60 uppercase">
              Built with intention.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-paper/20 pt-5 font-mono text-[10px] tracking-wider text-paper/60 uppercase">
          <span>© 2026 {profile.brand}</span>

          <span>Next.js / TypeScript</span>
        </div>
      </div>
    </footer>
  );
}
