import {
  Award,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { PrintResumeButton, ThemeSwitcher } from './components/ThemeSwitcher';
import {
  analyticsStack,
  aptitudes,
  awards,
  education,
  enterprisePlatforms,
  experience,
  featuredInitiatives,
  highlights,
  licenses,
  primaryPlatforms,
  profile,
  technicalStack,
} from './data/resume';

const primaryPlatformSet = new Set<string>(primaryPlatforms);

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-canvas text-fg">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 print:max-w-none print:px-0">
        {/* Site Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 py-5 border-b border-line">
          <a
            href="#top"
            className="font-serif text-[1.25rem] font-bold tracking-[-0.02em] text-fg hover:text-brand transition-colors rounded-[2px] focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
          >
            {profile.shortName}
          </a>

          <div className="flex flex-wrap items-center gap-5">
            <nav
              aria-label="Primary Navigation"
              className="no-print flex flex-wrap items-center gap-4 text-[14px] font-medium"
            >
              <a
                href="#capabilities"
                className="text-muted-fg hover:text-brand transition-colors py-1 rounded-[2px] focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
              >
                Capabilities
              </a>
              <a
                href="#initiatives"
                className="text-muted-fg hover:text-brand transition-colors py-1 rounded-[2px] focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
              >
                Initiatives
              </a>
              <a
                href="#experience"
                className="text-muted-fg hover:text-brand transition-colors py-1 rounded-[2px] focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
              >
                Experience
              </a>
              <a
                href="#credentials"
                className="text-muted-fg hover:text-brand transition-colors py-1 rounded-[2px] focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
              >
                Credentials
              </a>
            </nav>

            <ThemeSwitcher />
          </div>
        </header>

        <main>
          {/* Editorial Hero */}
          <section className="py-10 sm:py-12 border-b border-line print:py-6">
            <div className="me-eyebrow mb-3">{profile.badge}</div>
            <h1 className="me-heading text-[2.25rem] sm:text-[2.75rem] leading-[1.12] tracking-[-0.025em] mb-2">
              {profile.shortName}
            </h1>
            <p className="text-[1.0625rem] font-semibold text-brand mb-4">
              {profile.roleLine}
            </p>
            <p className="me-prose text-[1.0625rem] leading-[1.6] text-muted-fg mb-6">
              {profile.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} className="me-btn-primary gap-2">
                <Mail className="w-4 h-4" />
                Email Lloyd
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="me-btn-secondary gap-2"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="me-btn-secondary gap-2"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <PrintResumeButton />
            </div>
          </section>

          {/* Career Highlights */}
          <section
            aria-label="Career Highlights"
            className="py-8 border-b border-line print:py-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {highlights.map((item) => (
                <article key={item.label} className="me-card">
                  <div className="font-serif text-[2rem] font-bold leading-[1.15] tracking-[-0.02em] text-brand me-tabular mb-2">
                    {item.value}
                  </div>
                  <div className="me-eyebrow mb-1">{item.label}</div>
                  <p className="text-[14px] text-muted-fg leading-[1.5] m-0">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Capabilities and Platforms */}
          <section
            id="capabilities"
            className="py-8 border-b border-line scroll-mt-4 print:py-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
              <h2 className="font-serif text-[1.5rem] font-bold tracking-[-0.015em] leading-[1.25] text-brand m-0">
                Capabilities and Platforms
              </h2>
              <span className="font-mono text-[12px] text-muted-fg me-tabular">
                Enterprise, Analytics, and Web Toolchains
              </span>
            </div>

            <div className="space-y-6">
              {/* Enterprise, AEC, and Capital Platforms */}
              <div className="me-card">
                <h3 className="font-serif text-[1.125rem] font-semibold text-fg mb-3">
                  Enterprise, AEC, and Capital Platforms
                </h3>
                <div className="flex flex-wrap gap-2">
                  {enterprisePlatforms.map((platform) => (
                    <span
                      key={platform}
                      className={
                        primaryPlatformSet.has(platform)
                          ? 'me-badge me-badge-primary'
                          : 'me-badge'
                      }
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </div>

              {/* Analytics Stack */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="me-card">
                  <h3 className="font-serif text-[1.125rem] font-semibold text-fg mb-1">
                    Analytics Stack
                  </h3>
                  <div className="me-eyebrow mb-3">
                    Extract, Transform, and Load
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {analyticsStack.etl.map((skill) => (
                      <span key={skill} className="me-badge">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="me-card">
                  <h3 className="font-serif text-[1.125rem] font-semibold text-fg mb-1">
                    Business Intelligence
                  </h3>
                  <div className="me-eyebrow mb-3">
                    Analysis, Reporting, and Dashboards
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {analyticsStack.analysis.map((skill) => (
                      <span key={skill} className="me-badge">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Technical Stack */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="me-card">
                  <h3 className="font-serif text-[1.125rem] font-semibold text-fg mb-1">
                    Technical Stack
                  </h3>
                  <div className="me-eyebrow mb-3">Frontend Development</div>
                  <div className="flex flex-wrap gap-2">
                    {technicalStack.frontend.map((skill) => (
                      <span key={skill} className="me-badge">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="me-card">
                  <h3 className="font-serif text-[1.125rem] font-semibold text-fg mb-1">
                    Backend and AI Tooling
                  </h3>
                  <div className="me-eyebrow mb-3">
                    Infrastructure and Agentic Workflows
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {technicalStack.backend.map((skill) => (
                      <span key={skill} className="me-badge">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Core Competencies */}
              <div className="me-card">
                <h3 className="font-serif text-[1.125rem] font-semibold text-fg mb-3">
                  Core Competencies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {aptitudes.map((aptitude) => (
                    <span key={aptitude} className="me-badge">
                      {aptitude}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Featured Initiatives */}
          <section
            id="initiatives"
            className="py-8 border-b border-line scroll-mt-4 print:py-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
              <h2 className="font-serif text-[1.5rem] font-bold tracking-[-0.015em] leading-[1.25] text-brand m-0">
                Featured Initiatives
              </h2>
              <span className="font-mono text-[12px] text-muted-fg me-tabular">
                Four Selected Programs
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {featuredInitiatives.map((initiative) => (
                <article
                  key={initiative.title}
                  className="me-card flex flex-col gap-3 break-inside-avoid"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="me-eyebrow">{initiative.eyebrow}</span>
                    <span className="me-badge me-badge-accent me-tabular">
                      {initiative.metric}
                    </span>
                  </div>

                  <h3 className="font-serif text-[1.25rem] font-semibold leading-[1.3] tracking-[-0.01em] text-fg m-0">
                    {initiative.title}
                  </h3>

                  <p className="text-[14px] text-muted-fg leading-[1.55] flex-grow m-0">
                    {initiative.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2 mt-auto">
                    {initiative.tech.map((t) => (
                      <span key={t} className="me-badge">
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Career Timeline */}
          <section
            id="experience"
            className="py-8 border-b border-line scroll-mt-4 print:py-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
              <h2 className="font-serif text-[1.5rem] font-bold tracking-[-0.015em] leading-[1.25] text-brand m-0">
                Career Timeline
              </h2>
              <span className="font-mono text-[12px] text-muted-fg me-tabular">
                Jun 2015 - Present
              </span>
            </div>

            <div className="relative border-l border-line pl-6 sm:pl-8 space-y-6 ml-1.5">
              {experience.map((job) => (
                <article
                  key={job.company}
                  className="me-card relative break-inside-avoid"
                >
                  {/* Hairline Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[30px] sm:-left-[38px] top-6 w-[11px] h-[11px] rounded-full bg-brand ring-4 ring-canvas"
                  />

                  {/* Role Title and Date Row */}
                  <div className="mb-2">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                      <h3 className="font-serif text-[1.25rem] font-bold leading-[1.3] tracking-[-0.01em] text-fg m-0">
                        {job.role}
                      </h3>
                      <time className="shrink-0 font-mono text-[12px] text-muted-fg me-tabular">
                        {job.period}
                      </time>
                    </div>
                    {job.subtitle && (
                      <p className="font-mono text-[12px] text-muted-fg mt-1 mb-0">
                        {job.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Organization, Sector Badge, and Location */}
                  <div className="text-[14px] font-semibold text-fg mb-2">
                    {job.company}
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-4">
                    {job.sector && (
                      <span
                        className={`me-badge me-tabular whitespace-nowrap gap-1.5 ${
                          job.sector === 'Federal'
                            ? 'me-badge-primary'
                            : 'me-badge-accent'
                        }`}
                      >
                        <span>{job.sector}</span>
                        {job.grade && (
                          <>
                            <span className="text-muted-fg font-normal">|</span>
                            <span className="font-mono font-medium">
                              {job.grade}
                            </span>
                          </>
                        )}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-mono text-muted-fg">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      {job.location}
                    </span>
                  </div>

                  {/* Impact Callout */}
                  <div className="me-callout text-[14px] leading-[1.5] mb-4 max-w-[65ch]">
                    {job.impact}
                  </div>

                  {/* Accomplishments */}
                  <ul className="space-y-2 pl-5 m-0 list-disc marker:text-brand max-w-[65ch]">
                    {job.details.map((detail) => (
                      <li
                        key={detail}
                        className="text-[14px] text-fg leading-[1.55]"
                      >
                        {detail}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* Education, Licenses, and Awards */}
          <section
            id="credentials"
            className="py-8 scroll-mt-4 print:py-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
              <h2 className="font-serif text-[1.5rem] font-bold tracking-[-0.015em] leading-[1.25] text-brand m-0">
                Education, Licenses, and Awards
              </h2>
              <span className="font-mono text-[12px] text-muted-fg me-tabular">
                Credentials and Recognition
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Education */}
              <article className="me-card space-y-5 break-inside-avoid">
                <div className="flex items-center gap-2 text-brand">
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  <h3 className="me-eyebrow text-brand m-0">Education</h3>
                </div>

                <div className="space-y-4">
                  {education.map((edu) => (
                    <div key={edu.school} className="space-y-1">
                      <div className="font-serif text-[1.0625rem] font-bold text-fg leading-[1.3]">
                        {edu.school}
                      </div>
                      <div className="font-mono text-[12px] text-muted-fg me-tabular">
                        {edu.period} | {edu.location}
                      </div>
                      {edu.degrees.map((degree) => (
                        <div key={degree} className="text-[14px] text-fg">
                          {degree}
                        </div>
                      ))}
                      {edu.note && (
                        <div className="text-[12px] text-muted-fg">
                          {edu.note}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </article>

              {/* Licenses and Certifications */}
              <article className="me-card space-y-5 break-inside-avoid">
                <div className="flex items-center gap-2 text-brand">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <h3 className="me-eyebrow text-brand m-0">
                    Licenses and Certifications
                  </h3>
                </div>

                <ul className="space-y-3.5 list-none p-0 m-0">
                  {licenses.map((license) => (
                    <li key={license.name} className="space-y-0.5">
                      <div className="text-[14px] font-semibold text-fg leading-[1.4]">
                        {license.name}
                      </div>
                      <div className="text-[12px] text-muted-fg">
                        {license.detail}
                      </div>
                    </li>
                  ))}
                </ul>
              </article>

              {/* Awards and Recognition */}
              <article className="me-card space-y-5 break-inside-avoid">
                <div className="flex items-center gap-2 text-brand">
                  <Award className="w-4 h-4 shrink-0" />
                  <h3 className="me-eyebrow text-brand m-0">
                    Awards and Recognition
                  </h3>
                </div>

                <ul className="space-y-3.5 list-none p-0 m-0">
                  {awards.map((award) => (
                    <li key={award.title} className="space-y-0.5">
                      <div className="text-[14px] font-semibold text-fg leading-[1.4]">
                        {award.title}
                      </div>
                      <div className="text-[12px] text-muted-fg me-tabular">
                        {award.detail}
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </section>
        </main>

        {/* Editorial Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-3 py-6 pb-10 border-t border-line font-mono text-[12px] text-muted-fg me-tabular print:pb-0">
          <span>
            {profile.name} | {profile.location} | Updated {profile.updated}
          </span>
          <span className="flex items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-brand hover:underline underline-offset-2 transition-colors"
            >
              Email
            </a>
            <span aria-hidden="true">|</span>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand hover:underline underline-offset-2 transition-colors"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">|</span>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand hover:underline underline-offset-2 transition-colors"
            >
              GitHub
            </a>
          </span>
        </footer>
      </div>
    </div>
  );
}
