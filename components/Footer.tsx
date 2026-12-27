import { data } from "@/app/data/resume";

export function Footer() {
  return (
    <footer className="mt-14 pb-4">
      <p className="text-[15px] text-secondary">{data.taglines.footerTagline.tagline}</p>
      <a
        href={`mailto:${data.contact.email}`}
        className="mt-1 inline-block text-[14px] text-muted-foreground transition-colors duration-150 hover:text-ink"
      >
        {data.contact.email}
      </a>
      <p className="mt-6 text-[13px] text-muted-foreground">
        {data.location} · © {new Date().getFullYear()} {data.firstName} {data.lastName}
      </p>
    </footer>
  );
}
