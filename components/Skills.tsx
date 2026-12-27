import { data } from "@/app/data/resume";

export function Skills() {
  return (
    <section id="skills" aria-label="Skills" className="mt-14 scroll-mt-8">
      <h2 className="mb-3 text-[16px] font-medium tracking-[-0.01em] text-muted-foreground">
        Skills
      </h2>
      <p className="text-[15px] leading-[1.7] text-secondary">{data.skills.join(" · ")}</p>
    </section>
  );
}
