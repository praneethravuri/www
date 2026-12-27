import { data } from "@/app/data/resume";
import { Badge } from "@/components/ui/badge";

export function WorkExperience() {
  return (
    <section id="experience" aria-label="Experience" className="mt-20 scroll-mt-8">
      <h2 className="mb-2.5 flex items-center gap-3.5 text-[13px] font-medium uppercase tracking-[0.18em] text-muted-foreground after:h-px after:flex-1 after:bg-line after:content-['']">
        Experience
      </h2>

      <div className="flex flex-col">
        {data.work.map((job, index) => (
          <div key={index} className={`py-7.5 ${index === 0 ? "pt-5" : ""}`}>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-ink">
                  {job.company}
                </h3>
                <span className="text-[15px] font-medium text-muted-foreground">{job.title}</span>
              </div>
              <p className="text-[13px] font-normal tabular-nums text-faint sm:text-right">
                {job.startDate} – {job.endDate} · {job.location}
              </p>
            </div>

            <p className="mt-3.5 text-[16px] font-normal text-pretty text-body">
              {job.description}
            </p>

            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {job.technologies.map((tech, techIndex) => (
                <Badge key={techIndex}>{tech}</Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
