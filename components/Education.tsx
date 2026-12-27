import { data } from "@/app/data/resume";
import { OrgLogo } from "@/components/OrgLogo";

export function Education() {
  return (
    <section id="education" aria-label="Education" className="mt-14 scroll-mt-8">
      <h2 className="mb-3 text-[16px] font-medium tracking-[-0.01em] text-muted-foreground">
        Education
      </h2>
      <div className="flex flex-col gap-0.5">
        {data.education.map((edu) => (
          <article key={edu.institution} className="list-row">
            <div className="flex items-start gap-3">
              {"logo" in edu && edu.logo ? (
                <OrgLogo
                  src={edu.logo}
                  name={edu.institution}
                  surface={"logoSurface" in edu && edu.logoSurface === "dark" ? "dark" : "light"}
                  wide={"logoWide" in edu && edu.logoWide === true}
                />
              ) : null}
              <div className="min-w-0">
                <p className="text-[16px] font-medium text-ink">{edu.degree}</p>
                <p className="text-[15px] text-secondary">
                  {"shortInstitution" in edu ? (
                    <>
                      <span className="sm:hidden">{edu.shortInstitution}</span>
                      <span className="hidden sm:inline">{edu.institution}</span>
                    </>
                  ) : (
                    edu.institution
                  )}
                </p>
                <p className="text-[13px] text-muted-foreground">{edu.location}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
