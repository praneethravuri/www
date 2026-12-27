import { data } from "@/app/data/resume";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";

export function Projects() {
  return (
    <section id="projects" aria-label="Projects" className="mt-14 scroll-mt-8">
      <h2 className="mb-3 text-[16px] font-medium tracking-[-0.01em] text-muted-foreground">
        Projects
      </h2>
      <div className="flex flex-col gap-0.5">
        {data.projects.map((project) => (
          <article key={project.url} className="list-row group">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-[16px] font-medium text-ink">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} on GitHub`}
                    className="inline-flex items-center gap-1.5"
                  >
                    {project.name}
                    <ArrowUpRightIcon
                      size={14}
                      aria-hidden="true"
                      className="text-muted-foreground transition-colors duration-150 group-hover:text-ink"
                    />
                  </a>
                  <span className="font-normal text-muted-foreground">
                    , {project.tags.join(" · ")}
                  </span>
                </h3>
                <p className="mt-1 text-[15px] leading-[1.55] text-secondary">
                  {project.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
