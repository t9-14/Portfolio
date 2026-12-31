import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectMedia from "@/components/project-media";
import Wordmark from "@/components/wordmark";
import CoopGuardWork from "@/components/coopguard-work";
import PosCheckoutFlow from "@/components/pos-checkout-flow";
import ProjectEvidence from "@/components/project-evidence";
import { projects } from "@/data/projects";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: project.name, description: project.description } : {};
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <header className="site-header detail-header">
        <div className="shell header-inner"><Wordmark href="/" /><Link className="text-link mono" href="/#project-index"><ArrowLeft size={16} aria-hidden="true" /> Project index</Link></div>
      </header>
      <main id="main" className="shell detail-main" tabIndex={-1}>
        <article>
          <header className="detail-intro">
            <h1>{project.name}<span>.</span></h1>
            <p className="mono detail-category">{project.category} <span className="project-status" data-status={project.status}>{project.status}</span></p>
            {project.headline && <p className="detail-headline">{project.headline}</p>}
          </header>
          <figure className="detail-figure">
            <ProjectMedia project={project} sizes="(max-width: 1360px) 94vw, 1240px" priority />
            <figcaption className="mono">{project.image.caption}</figcaption>
          </figure>
          <div className="detail-body">
              <div>
                <h2>Overview</h2>
                <p>{project.description}</p>
                {project.notes?.map((note) => <section className="project-note" key={note.title}><h3>{note.title}</h3><p>{note.body}</p></section>)}
              </div>
              <aside>
                {project.role && <><h2>My role</h2><p>{project.role}</p></>}
                {project.stack && <><h2>Technologies</h2><ul className="stack-list">{project.stack.map((item) => <li className="mono" key={item}>{item}</li>)}</ul></>}
                {project.links?.map((link) => <Link className="text-link mono" key={link.href} href={link.href}>{link.label} <ArrowUpRight size={16} aria-hidden="true" /></Link>)}
              </aside>
          </div>
          {project.slug === "yiyos-corner-pos" && <PosCheckoutFlow />}
          {project.slug === "coopguard" && <CoopGuardWork />}
          <ProjectEvidence slug={project.slug} />
          {project.verification && <section className="case-section project-verification" aria-labelledby="verification-title">
            <div className="case-section-heading"><h2 id="verification-title">Testing &amp; verification</h2><p>Checks performed on the project and its test builds.</p></div>
            <ul>{project.verification.map(({ label, result }) => <li key={label}><h3>{label}</h3><p>{result}</p></li>)}</ul>
          </section>}
          <Link className="text-link mono detail-back" href="/#project-index"><ArrowLeft size={16} aria-hidden="true" /> Back to project index</Link>
        </article>
      </main>
    </>
  );
}
