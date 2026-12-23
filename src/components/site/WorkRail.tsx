import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { clientProjects } from "@/lib/client-work";
import { Reveal } from "@/components/site/Reveal";
import { WorkSlideshow } from "@/components/site/WorkSlideshow";

export function WorkRail() {
  const featured = clientProjects.slice(0, 2);

  return (
    <section className="border-b border-hairline bg-surface-alt py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mb-10 grid gap-6 border-b border-primary/15 pb-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
              Selected work
            </p>
            <h2 className="mt-4 max-w-[18ch] font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Built for <span className="text-primary">real clients.</span>
            </h2>
          </div>
          <Link
            to="/work"
            className="group inline-flex min-h-11 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground transition-colors hover:text-primary"
          >
            Explore more
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2">
          {featured.map((project, i) => (
            <Reveal key={project.name + i} delay={i * 80} className="h-full">
              <div className="group flex h-full flex-col overflow-hidden rounded-md border border-primary/15 bg-surface transition-[border-color,box-shadow] duration-300 hover:border-primary/35 hover:shadow-[0_20px_40px_-34px_rgb(126_87_194_/_30%)]">
                <WorkSlideshow images={project.images} name={project.name} compact />
                <div className="flex items-start justify-between gap-3 border-t border-hairline px-4 py-3.5">
                  <div>
                    <p className="font-display text-sm font-semibold tracking-tight text-foreground">
                      {project.name}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      {project.summary}
                    </p>
                  </div>
                  {project.href && (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex min-h-8 shrink-0 items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-primary transition-colors hover:text-primary-deep"
                    >
                      Visit
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
