import { ArrowDown, ArrowUp, ArrowUpRight, Braces, CodeXml, Database, FileText, Github, Mail, PanelsTopLeft, Plus, Smartphone } from "lucide-react";
import Link from "next/link";
import Header from "@/components/header";
import HeroArt from "@/components/hero-art";
import PortfolioMotion from "@/components/motion";
import ProjectGallery from "@/components/project-gallery";
import ProjectMedia from "@/components/project-media";
import Wordmark from "@/components/wordmark";
import { featuredProjects } from "@/data/projects";

const specialties = [
  { title: "Frontend", icon: CodeXml, accent: "copper", text: "Responsive websites and dashboards built with JavaScript, React, and Next.js." },
  { title: "Backend", icon: Database, accent: "mint", text: "TypeScript APIs and data-backed workflows with NestJS and Supabase." },
  { title: "Offline apps", icon: Smartphone, accent: "lilac", text: "Android and web workflows that keep working when the connection drops." },
  { title: "UI/UX", icon: PanelsTopLeft, accent: "copper", text: "Interface mockups, visual identity, and pitch design.", caseStudy: "/projects/coopguard" },
];

const experience = [
  { title: "Keep rewards reliable without internet", project: "Yiyo’s Loyalty Card", slug: "yiyos-loyalty-card", body: "The Android cashier keeps the local ledger when the connection drops. It checks unique order numbers and the Philippine calendar day before awarding stamps, then syncs to a separate Supabase database. I verified the QR, offline workflow and recovery on a physical phone, and the store phone is configured and working." },
  { title: "Give each role a different starting point", project: "CoopGuard", slug: "coopguard", body: "The farmer’s overview puts alerts above readings. The technician’s view starts with device setup, and the administrator’s starts with farm registration. Each screen gives its main task the most space instead of giving all three roles the same dashboard." },
  { title: "Keep an unfinished order from changing stock", project: "Yiyo’s Corner POS", slug: "yiyos-corner-pos", body: "At the register, an order can be put on hold and picked up later. I kept ingredient deductions tied to a completed sale so an unfinished cart doesn’t change the inventory count." },
  { title: "Test a customer journey before releasing it", project: "Yiyo’s Corner Website", slug: "yiyos-corner-website", body: "The drink selector, menu search, prices and pickup flow were checked independently. The release preserved all 35 products, passed a Netlify preview, and was checked on the live site." },
  { title: "Clear the batch when the source changes", project: "MedSync", slug: "medsync", body: "A batch picked from one health center might not be available at another. I made the request form clear the old selection and reload availability whenever the source center changes." },
];

export default function Home() {
  return (
    <>
      <div id="top" tabIndex={-1}>
        <Header />
        <main id="main" tabIndex={-1}>
          <section className="hero shell" aria-labelledby="name">
            <div className="hero-grid">
              <div className="hero-copy">
                <h1 id="name"><span data-hero-enter>Justin</span><span data-hero-enter>Malate<span className="hero-period">.</span></span></h1>
                <p data-hero-enter className="hero-role mono"><Braces size={18} aria-hidden="true" /> Full-stack developer</p>
                <p data-hero-enter className="hero-intro">I build responsive interfaces and reliable full-stack applications. Seeking junior full-stack and frontend roles.</p>
                <div data-hero-enter className="hero-actions"><a className="action action-solid" href="#work">View my work <ArrowUpRight size={19} aria-hidden="true" /></a><a className="action action-outline" href="/justin-malate-resume.pdf"><FileText size={18} aria-hidden="true" /> View résumé</a></div>
              </div>
              <HeroArt />
            </div>
            <div className="hero-baseline">
              <a className="scroll-link mono" href="#about"><ArrowDown size={16} aria-hidden="true" /> Scroll to about</a>
            </div>
          </section>

          <section className="shell section portfolio-about" id="about" tabIndex={-1} aria-labelledby="about-title">
            <div className="section-head" data-reveal><h2 id="about-title">About<span>.</span></h2></div>
            <div className="about-copy" data-reveal>
              <p>I’m Justin, a full-stack developer who also works on UI/UX and visual design.</p>
              <p>For Yiyo’s Corner, I built a customer website, an offline register with ingredient inventory, and a paperless loyalty system that synchronizes customer rewards. On the CoopGuard team, I focused on the app’s interface, visual identity, and pitch materials. I like working on both sides of a project: what people see and what needs to happen behind the screen.</p>
              <p>After graduation, I’m interested in junior full-stack and frontend roles where I can build software and contribute to interface design.</p>
            </div>
          </section>

          <section className="shell section expertise" id="expertise" tabIndex={-1} aria-labelledby="expertise-title">
            <div className="section-head" data-reveal>
              <h2 id="expertise-title">Expertise<span>.</span></h2>
              <p>From the interface people use to the systems that keep it running.</p>
            </div>
            <ul className="expertise-grid" data-reveal>
              {specialties.map(({ title, icon: Icon, accent, text, caseStudy }) => (
                <li className="specialty" key={title} data-accent={accent}>
                  <Icon strokeWidth={1.5} size={28} aria-hidden="true" />
                  <h3>{title}</h3>
                  <div className="tagged-copy">
                    <span className="mono" aria-hidden="true">&lt;p&gt;</span>
                    <p>{text}</p>
                    <span className="mono" aria-hidden="true">&lt;/p&gt;</span>
                  </div>
                  {caseStudy && <Link className="text-link mono specialty-link" href={caseStudy}>CoopGuard case study <ArrowUpRight size={16} aria-hidden="true" /></Link>}
                </li>
              ))}
            </ul>
          </section>

          <section className="work section" id="work" tabIndex={-1} aria-labelledby="work-title">
            <div className="shell">
              <div className="section-head" data-reveal>
                <h2 id="work-title">Selected<br />work<span>.</span></h2>
                <a className="text-link mono" href="#project-index">Browse the index <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
              <div className="featured-list">
                {featuredProjects.map((project, index) => (
                  <article className="featured" data-variant={index % 2 === 0 ? "lead" : "alternate"} key={project.slug} data-reveal>
                    <Link href={`/projects/${project.slug}`} className="featured-picture" aria-label={`View ${project.name} project`}>
                      <ProjectMedia project={project} sizes="(max-width: 800px) 94vw, (max-width: 1320px) 58vw, 760px" />
                    </Link>
                    <div className="featured-copy">
                      <p className="mono featured-label">Featured / {project.category} <span className="project-status" data-status={project.status}>{project.status}</span></p>
                      <h3>{project.name}</h3>
                      <p>{project.role}</p>
                      {project.stack && <p className="mono featured-stack">{project.stack.slice(0, 4).join(" / ")}</p>}
                      <Link className="text-link mono" href={`/projects/${project.slug}`}>View project <ArrowUpRight size={17} aria-hidden="true" /></Link>
                    </div>
                  </article>
                ))}
              </div>
              <ProjectGallery />
            </div>
          </section>

          <section className="shell section experience" id="experience" tabIndex={-1} aria-labelledby="experience-title">
            <div className="experience-intro" data-reveal>
              <h2 id="experience-title">Project experience<span>.</span></h2>
              <p>Engineering decisions, quality checks, and the problems they address.</p>
            </div>
            <div className="experience-list" data-reveal>
              {experience.map((item) => (
                <details className="experience-item" key={item.slug}>
                  <summary>
                    <span><span className="experience-title">{item.title}</span><span className="mono experience-project">{item.project}</span></span>
                    <Plus size={23} strokeWidth={1.5} aria-hidden="true" />
                  </summary>
                  <div className="experience-body">
                    <p>{item.body}</p>
                    <Link className="text-link mono" href={`/projects/${item.slug}`}>View project <ArrowUpRight size={16} aria-hidden="true" /></Link>
                  </div>
                </details>
              ))}
            </div>
          </section>
        </main>
        <footer id="contact" className="contact" tabIndex={-1} aria-labelledby="contact-title">
          <div className="shell">
            <div className="contact-main" data-reveal>
              <h2 id="contact-title">Let’s talk<span>.</span></h2>
              <div className="contact-links">
                <a className="action action-solid" href="mailto:justinmalate999@gmail.com"><Mail size={18} aria-hidden="true" /> Email me</a>
                <a className="action action-outline" href="/justin-malate-resume.pdf"><FileText size={18} aria-hidden="true" /> View résumé</a>
                <a className="text-link mono" href="https://www.linkedin.com/in/justin-malate">LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
                <a className="text-link mono" href="https://github.com/t9-14"><Github size={17} aria-hidden="true" /> GitHub</a>
              </div>
            </div>
            <div className="footer-bottom"><Wordmark /><a className="text-link mono" href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a></div>
          </div>
        </footer>
      </div>
      <PortfolioMotion />
    </>
  );
}
