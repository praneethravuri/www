import { data } from "@/app/data/resume";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AvatarCircles } from "@/components/ui/avatar-circles";

export default function Hero() {
  return (
    <section className="pt-16 sm:pt-24" id="top" aria-label="Introduction">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="flex items-center gap-3">
          <AvatarCircles names={[data.avatarName]} />
          <div>
            <h1 className="text-[18px] leading-6 font-semibold tracking-[-0.015em] text-ink">
              {data.firstName} {data.lastName}
            </h1>
            <p className="text-[15px] leading-6 text-muted-foreground">
              {data.title} · {data.location}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-x-3 pt-1 sm:justify-end">
          {Object.values(data.contact.social).map((item) => (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-muted-foreground transition-colors duration-150 hover:text-ink"
            >
              {item.name}
            </a>
          ))}
          <ThemeToggle />
        </div>
      </div>
      <h2 className="mt-8 text-[16px] leading-[1.6] font-medium text-ink">{data.heroHeadline}</h2>
      <p className="mt-3 text-[16px] leading-[1.6] text-secondary">{data.summary}</p>
      <p className="mt-4">
        <a
          href={`mailto:${data.contact.email}`}
          className="text-[15px] text-muted-foreground underline decoration-[color-mix(in_srgb,var(--ink)_18%,transparent)] underline-offset-4 transition-colors duration-150 hover:text-ink hover:decoration-ink"
        >
          Get in touch
        </a>
      </p>
    </section>
  );
}
