import { data } from "@/app/data/resume";
import { Badge } from "@/components/ui/badge";

export function Skills() {
  return (
    <section id="skills" aria-label="Skills" className="mt-20 scroll-mt-8 max-[600px]:mt-16">
      <h2 className="mb-5 flex items-center gap-3.5 text-[13px] font-medium uppercase tracking-[0.18em] text-muted-foreground after:h-px after:flex-1 after:bg-line after:content-['']">
        Skills
      </h2>
      <div className="flex flex-wrap gap-1.5">
        {data.skills.map((skill) => (
          <Badge key={skill}>{skill}</Badge>
        ))}
      </div>
    </section>
  );
}
