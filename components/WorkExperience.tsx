import { data } from "@/app/data/resume";
import { OrgLogo } from "@/components/OrgLogo";

export function WorkExperience() {
  return (
    <section id="experience" aria-label="Experience" className="mt-14 scroll-mt-8">
      <h2 className="mb-3 text-[16px] font-medium tracking-[-0.01em] text-muted-foreground">
        Experience
      </h2>
      <div className="flex flex-col gap-0.5">
        {data.work.map((job) => (
          <article key={job.company} className="list-row">
            <div className="flex items-start gap-3">
              {"logo" in job && job.logo ? (
                <OrgLogo
                  src={job.logo}
                  name={job.company}
                  wide={"logoWide" in job && job.logoWide === true}
                />
              ) : null}
              <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h3 className="text-[16px] font-medium text-ink">
                    {job.company}
                    <span className="font-normal text-muted-foreground">, {job.title}</span>
                  </h3>
                  <p className="shrink-0 text-[14px] text-muted-foreground sm:text-right">
                    {job.startDate} – {job.endDate}
                  </p>
                </div>
                <p className="mt-1 text-[15px] leading-[1.55] text-secondary">{job.description}</p>
                <p className="mt-1 text-[13px] text-muted-foreground">
                  {job.technologies.join(" · ")}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
