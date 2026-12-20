import BlurFade from "@/components/magicui/blur-fade";
import { Icons } from "@/components/icons";
import { ProjectGallery } from "@/components/project-gallery";
import { Badge } from "@/components/ui/badge";
import {
  type FeatureIconKey,
  getAllProjectSlugs,
  getProjectBySlug,
} from "@/data/projects";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowUpRight,
  Award,
  BarChart3,
  BookOpen,
  Brain,
  Calculator,
  CreditCard,
  Info,
  Layers,
  LayoutDashboard,
  Lock,
  PlayCircle,
  ScanText,
  Search,
  ShieldCheck,
  Sparkles,
  Split,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const BLUR_FADE_DELAY = 0.04;

const FEATURE_ICONS: Record<FeatureIconKey, LucideIcon> = {
  layers: Layers,
  "book-open": BookOpen,
  scan: ScanText,
  brain: Brain,
  "shield-check": ShieldCheck,
  sparkles: Sparkles,
  lock: Lock,
  users: Users,
  split: Split,
  calculator: Calculator,
  "arrow-left-right": ArrowLeftRight,
  "bar-chart": BarChart3,
  "play-circle": PlayCircle,
  award: Award,
  "credit-card": CreditCard,
  "layout-dashboard": LayoutDashboard,
  search: Search,
};

function renderInlineCode(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded border border-border bg-muted/70 px-1.5 py-0.5 font-mono text-[12px] text-foreground"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.subtitle,
    openGraph: {
      title: `${project.title} — Case Study | ${DATA.name}`,
      description: project.subtitle,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Case Study | ${DATA.name}`,
      description: project.subtitle,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const liveButtonLabel = project.liveLabel ?? "Live Demo";

  return (
    <main className="min-h-dvh flex flex-col gap-12 relative">
      {/* Top navigation bar */}
      <BlurFade delay={BLUR_FADE_DELAY}>
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 group"
          >
            <ArrowLeft
              className="size-3.5 transition-transform group-hover:-translate-x-0.5"
              aria-hidden
            />
            Back to Portfolio
          </Link>
          <Badge variant="outline" className="text-xs font-medium px-2.5 py-1">
            {project.badge}
          </Badge>
        </div>
      </BlurFade>

      {/* Hero section */}
      <section className="flex flex-col gap-6">
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <div className="flex flex-col gap-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tighter">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed text-pretty">
              {project.subtitle}
            </p>
          </div>
        </BlurFade>

        {/* Primary CTAs */}
        {(project.liveUrl || project.repoUrl) && (
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <Icons.globe className="size-4" aria-hidden />
                  {liveButtonLabel}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </Link>
              )}
              {project.repoUrl && (
                <Link
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <Icons.github className="size-4" aria-hidden />
                  View Source on GitHub
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </Link>
              )}
            </div>
          </BlurFade>
        )}

        {/* Quick deep-link chips */}
        {project.quickLinks && project.quickLinks.length > 0 && (
          <BlurFade delay={BLUR_FADE_DELAY * 3.5}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-muted-foreground mr-1">
                Quick Links:
              </span>
              {project.quickLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {item.label}
                  <ArrowUpRight
                    className="size-3 text-muted-foreground"
                    aria-hidden
                  />
                </Link>
              ))}
            </div>
          </BlurFade>
        )}

        {/* Recruiter demo login or subtle info callout */}
        {project.callout && (
          <BlurFade delay={BLUR_FADE_DELAY * 3.8}>
            <div
              className={cn(
                "rounded-xl border p-4 sm:p-5 flex flex-col gap-3",
                project.callout.variant === "demo"
                  ? "border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-500/10"
                  : "border-amber-500/30 bg-amber-500/5 dark:bg-amber-500/10"
              )}
            >
              <div className="flex items-start gap-2.5">
                {project.callout.variant === "demo" ? (
                  <Sparkles
                    className="size-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400"
                    aria-hidden
                  />
                ) : (
                  <Info
                    className="size-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400"
                    aria-hidden
                  />
                )}
                <div className="flex flex-col gap-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground">
                    {project.callout.title}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {project.callout.body}
                  </p>
                </div>
              </div>
              {project.callout.credentials &&
                project.callout.credentials.length > 0 && (
                  <div className="flex flex-wrap gap-2 pl-6">
                    {project.callout.credentials.map((cred) => (
                      <div
                        key={cred.label}
                        className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/80 px-2.5 py-1 text-xs"
                      >
                        <span className="text-muted-foreground">
                          {cred.label}:
                        </span>
                        <code className="font-mono font-medium text-foreground">
                          {cred.value}
                        </code>
                      </div>
                    ))}
                  </div>
                )}
            </div>
          </BlurFade>
        )}

        {/* Tech stack badges */}
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="text-xs font-medium border border-border bg-card px-2.5 py-1"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </BlurFade>

        {/* Quick metric strip */}
        {project.architectureHighlights &&
          project.architectureHighlights.length > 0 && (
            <BlurFade delay={BLUR_FADE_DELAY * 5}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {project.architectureHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-border bg-card px-3.5 py-3 flex flex-col gap-0.5"
                  >
                    <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </span>
                    <span className="text-sm font-semibold text-foreground">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </BlurFade>
          )}
      </section>

      {/* Product Showcase Gallery */}
      {project.screenshots.length > 0 && (
        <section id="showcase" className="flex flex-col gap-4">
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <div className="flex flex-col gap-1">
              <h2 className="text-xl font-bold tracking-tight">
                Product Showcase
              </h2>
              <p className="text-sm text-muted-foreground">
                Click any preview to inspect full-size. Use thumbnails or arrow
                keys to switch views.
              </p>
            </div>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <ProjectGallery screenshots={project.screenshots} />
          </BlurFade>
        </section>
      )}

      {/* Overview callout */}
      <section id="overview" className="flex flex-col gap-4">
        <BlurFade delay={BLUR_FADE_DELAY * 8}>
          <h2 className="text-xl font-bold tracking-tight">Overview</h2>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <div className="rounded-xl border border-border bg-card p-6 flex flex-col gap-3.5">
            {project.overview.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </BlurFade>
      </section>

      {/* Key Features & Architecture */}
      <section id="features" className="flex flex-col gap-5">
        <BlurFade delay={BLUR_FADE_DELAY * 10}>
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-bold tracking-tight">
              Key Features &amp; Architecture
            </h2>
            {project.featuresSubtitle && (
              <p className="text-sm text-muted-foreground">
                {project.featuresSubtitle}
              </p>
            )}
          </div>
        </BlurFade>

        <div className="flex flex-col gap-4">
          {project.features.map((feature, index) => {
            const IconComponent = FEATURE_ICONS[feature.icon] ?? Layers;
            return (
              <BlurFade
                key={feature.title}
                delay={BLUR_FADE_DELAY * 11 + index * 0.04}
                inView
              >
                <article className="rounded-xl border border-border bg-card p-5 sm:p-6 flex flex-col gap-4 transition-colors hover:border-foreground/20">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-foreground">
                        <IconComponent className="size-4" aria-hidden />
                      </div>
                      <h3 className="text-base sm:text-[17px] font-semibold leading-snug text-foreground">
                        <span className="mr-2 font-mono text-xs text-muted-foreground">
                          0{index + 1}
                        </span>
                        {feature.title}
                      </h3>
                    </div>
                    {feature.tag && (
                      <Badge
                        variant="outline"
                        className="hidden sm:inline-flex shrink-0 text-[11px] font-mono text-muted-foreground"
                      >
                        {feature.tag}
                      </Badge>
                    )}
                  </div>

                  <ul className="flex flex-col gap-2.5 pl-1">
                    {feature.bullets.map((bullet, bulletIdx) => (
                      <li
                        key={bulletIdx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground/40"
                          aria-hidden
                        />
                        <span>{renderInlineCode(bullet)}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </BlurFade>
            );
          })}
        </div>
      </section>

      {/* Optional Engineering Deep-Dive Highlight Block */}
      {project.deepDive && (
        <section id="deep-dive" className="flex flex-col gap-5">
          <BlurFade delay={BLUR_FADE_DELAY * 3} inView>
            <div className="flex flex-col gap-1">
              <h2 className="text-xl font-bold tracking-tight">
                {project.deepDive.title}
              </h2>
              {project.deepDive.subtitle && (
                <p className="text-sm text-muted-foreground">
                  {project.deepDive.subtitle}
                </p>
              )}
            </div>
          </BlurFade>

          <BlurFade delay={BLUR_FADE_DELAY * 4} inView>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.deepDive.steps.map((step, idx) => (
                <div
                  key={step.title}
                  className="rounded-xl border border-border bg-card p-4 sm:p-5 flex flex-col gap-2"
                >
                  <span className="inline-flex size-7 items-center justify-center rounded-md border border-border bg-muted font-mono text-xs font-semibold text-foreground">
                    0{idx + 1}
                  </span>
                  <h3 className="text-sm font-semibold text-foreground leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {renderInlineCode(step.description)}
                  </p>
                </div>
              ))}
            </div>
          </BlurFade>

          {project.deepDive.architectureGroups &&
            project.deepDive.architectureGroups.length > 0 && (
              <BlurFade delay={BLUR_FADE_DELAY * 5} inView>
                <div className="rounded-xl border border-border bg-card p-5 sm:p-6 flex flex-col gap-4">
                  {project.deepDive.architectureTitle && (
                    <h3 className="text-sm font-semibold tracking-tight text-foreground">
                      {project.deepDive.architectureTitle}
                    </h3>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.deepDive.architectureGroups.map((group) => (
                      <div key={group.label} className="flex flex-col gap-2">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                          {group.label}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="rounded-md border border-border bg-muted/50 px-2 py-1 text-xs text-foreground"
                            >
                              {renderInlineCode(item)}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </BlurFade>
            )}
        </section>
      )}

      {/* Bottom footer CTA */}
      <BlurFade delay={BLUR_FADE_DELAY * 4} inView>
        <div className="rounded-xl border border-border bg-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold text-foreground">
              Explore {project.title}
            </p>
            <p className="text-xs text-muted-foreground">
              Try the live app or inspect the implementation on GitHub.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground hover:bg-accent"
            >
              <ArrowLeft className="size-3" aria-hidden />
              Portfolio
            </Link>
            {project.liveUrl && (
              <Link
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                {liveButtonLabel}
                <ArrowUpRight className="size-3" aria-hidden />
              </Link>
            )}
            {project.repoUrl && (
              <Link
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent"
              >
                GitHub
                <ArrowUpRight className="size-3" aria-hidden />
              </Link>
            )}
          </div>
        </div>
      </BlurFade>
    </main>
  );
}
