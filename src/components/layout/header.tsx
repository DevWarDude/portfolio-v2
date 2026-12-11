import { profile } from "@/data/profile";
import { BrandMark } from "@/components/ui/brand-mark";

const navigation = [
  {
    label: "Work",
    href: "#work",
  },
  {
    label: "About",
    href: "#about",
  },
  {
    label: "Expertise",
    href: "#expertise",
  },
];

export function Header() {
  return (
    <header id="site-header" className="page-container">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-5 border-b border-rule py-5 lg:min-h-24 lg:grid-cols-[auto_1fr_auto] lg:gap-8">
        {/* Brand */}

        <a
          href="#site-header"
          aria-label="WarDude homepage"
          className="group flex w-fit items-center gap-3"
        >
          <BrandMark />

          <div>
            <span className="block text-sm font-semibold tracking-tight">
              {profile.name}
            </span>

            <span className="block font-mono text-[10px] tracking-widest text-muted uppercase">
              {profile.brand}
            </span>
          </div>
        </a>

        {/* Main navigation */}

        <nav
          aria-label="Main navigation"
          className="col-span-2 row-start-2 border-t border-rule pt-4 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:justify-self-center lg:border-0 lg:pt-0"
        >
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-3 font-mono text-xs tracking-wider uppercase lg:gap-x-8">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition-colors hover:text-signal"
                >
                  {item.label}
                </a>
              </li>
            ))}

            <li>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-signal"
              >
                Resume ↗
              </a>
            </li>
          </ul>
        </nav>

        {/* Contact */}

        <a
          href="#contact"
          className="group col-start-2 row-start-1 inline-flex items-center gap-3 bg-ink px-4 py-3 text-xs font-medium text-paper transition-colors hover:bg-signal lg:col-start-3"
        >
          Get in touch
          <span
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            ↗
          </span>
        </a>
      </div>
    </header>
  );
}
