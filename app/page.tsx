import {
  Award,
  Building2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
  TrendingDown,
} from 'lucide-react';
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
  profile,
  technicalStack,
} from './data/resume';

const highlightConfig = {
  cyan: {
    icon: Building2,
    iconColor: 'text-cyan-400',
    borderHover: 'hover:border-cyan-500/50',
  },
  purple: {
    icon: TrendingDown,
    iconColor: 'text-purple-400',
    borderHover: 'hover:border-purple-500/50',
  },
  emerald: {
    icon: Award,
    iconColor: 'text-emerald-400',
    borderHover: 'hover:border-emerald-500/50',
  },
} as const;

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 selection:bg-cyan-500/30">
      {/* Background Glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute top-[60%] -right-[10%] w-[30%] h-[30%] rounded-full bg-purple-500/10 blur-[120px]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 py-20 lg:py-32">
        {/* Header Section */}
        <header className="mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            {profile.badge}
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            {profile.shortName} <span className="text-slate-500">/</span> Analytics
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-3xl leading-relaxed">
            {profile.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/70 border border-slate-800 text-sm text-slate-300 hover:border-cyan-500/50 hover:text-cyan-400 transition-colors"
            >
              <Mail className="w-4 h-4" />
              {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/70 border border-slate-800 text-sm text-slate-300 hover:border-cyan-500/50 hover:text-cyan-400 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/70 border border-slate-800 text-sm text-slate-300 hover:border-cyan-500/50 hover:text-cyan-400 transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
          </div>
        </header>

        {/* Impact Metrics Grid */}
        <section aria-label="Career Highlights" className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {highlights.map((item) => {
            const { icon: Icon, iconColor, borderHover } = highlightConfig[item.accent];
            return (
              <div
                key={item.label}
                className={`p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm transition-colors ${borderHover}`}
              >
                <Icon className={`w-8 h-8 mb-4 ${iconColor}`} />
                <div className="text-3xl font-bold mb-1">{item.value}</div>
                <div className="text-sm text-slate-300 uppercase tracking-wider font-semibold">
                  {item.label}
                </div>
                <p className="text-xs text-slate-400 mt-2">{item.detail}</p>
              </div>
            );
          })}
        </section>

        {/* Skills & Platforms Section */}
        <section className="mb-20 space-y-12">
          <div>
            <h2 className="text-2xl font-bold mb-6 text-slate-200 flex items-center gap-2">
              <div className="h-1 w-8 bg-cyan-500 rounded-full" />
              Analytics Stack
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                  Extract, Transform, Load
                </h3>
                <div className="flex flex-wrap gap-2">
                  {analyticsStack.etl.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-sm text-slate-300 hover:border-cyan-500/50 hover:text-cyan-400 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                  Analysis, Reporting, Dashboards
                </h3>
                <div className="flex flex-wrap gap-2">
                  {analyticsStack.analysis.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-sm text-slate-300 hover:border-purple-500/50 hover:text-purple-400 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6 text-slate-200 flex items-center gap-2">
              <div className="h-1 w-8 bg-emerald-500 rounded-full" />
              Enterprise, AEC &amp; Capital Platforms
            </h2>

            <div className="flex flex-wrap gap-2">
              {enterprisePlatforms.map((platform) => (
                <span
                  key={platform}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-sm text-slate-300 hover:border-emerald-500/50 hover:text-emerald-400 transition-all cursor-default"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6 text-slate-200 flex items-center gap-2">
              <div className="h-1 w-8 bg-purple-500 rounded-full" />
              Technical Stack
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                  Frontend
                </h3>
                <div className="flex flex-wrap gap-2">
                  {technicalStack.frontend.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-sm text-slate-300 hover:border-cyan-500/50 hover:text-cyan-400 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                  Backend &amp; Infrastructure
                </h3>
                <div className="flex flex-wrap gap-2">
                  {technicalStack.backend.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-sm text-slate-300 hover:border-purple-500/50 hover:text-purple-400 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6 text-slate-200 flex items-center gap-2">
              <div className="h-1 w-8 bg-blue-500 rounded-full" />
              Core Competencies
            </h2>

            <div className="flex flex-wrap gap-2">
              {aptitudes.map((aptitude) => (
                <span
                  key={aptitude}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-sm text-slate-300 hover:border-blue-500/50 hover:text-blue-400 transition-all cursor-default"
                >
                  {aptitude}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Initiatives Section */}
        <section className="mb-24">
          <h2 className="text-2xl font-bold mb-8 text-slate-200 flex items-center gap-2">
            <div className="h-1 w-8 bg-emerald-500 rounded-full" />
            Featured Initiatives
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredInitiatives.map((initiative) => (
              <div
                key={initiative.title}
                className="group relative p-8 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-emerald-500/30 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="relative flex flex-col h-full">
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                      {initiative.title}
                    </h3>
                    <span className="shrink-0 px-2 py-1 text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 rounded border border-emerald-500/20">
                      {initiative.metric}
                    </span>
                  </div>

                  <p className="text-slate-400 mb-6 text-sm leading-relaxed flex-grow">
                    {initiative.desc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {initiative.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] uppercase tracking-wider font-bold text-slate-400 bg-slate-800/70 px-2 py-1 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Career Timeline Section */}
        <section className="mb-24">
          <h2 className="text-2xl font-bold mb-10 text-slate-200 flex items-center gap-2">
            <div className="h-1 w-8 bg-blue-500 rounded-full" />
            Career Timeline
          </h2>

          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-800 before:to-transparent">
            {experience.map((job) => (
              <div
                key={job.company}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
              >
                {/* The Dot on the Timeline */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-700 bg-slate-900 text-slate-300 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  <div className="w-3 h-3 rounded-full bg-blue-500" />
                </div>

                {/* The Content Card */}
                <div className="w-[calc(100%-4rem)] md:w-[45%] p-6 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-blue-500/30 transition-all duration-300">
                  <div className="mb-3">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <h3 className="font-bold text-lg text-white">{job.role}</h3>
                      <time className="shrink-0 font-mono text-xs text-blue-400 font-bold bg-blue-500/10 px-2 py-1 rounded border border-blue-500/20">
                        {job.period}
                      </time>
                    </div>
                    {job.subtitle && (
                      <p className="text-xs font-mono text-slate-400 mt-1">
                        {job.subtitle}
                      </p>
                    )}
                  </div>

                  <div className="text-sm font-semibold text-slate-300 mb-2">
                    {job.company}
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-4">
                    {job.sector && (
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs whitespace-nowrap border ${
                          job.sector === 'Federal'
                            ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25'
                            : 'bg-purple-500/10 text-purple-300 border-purple-500/25'
                        }`}
                      >
                        <span className="font-semibold">{job.sector}</span>
                        {job.grade && (
                          <>
                            <span className="text-slate-500">·</span>
                            <span className="font-mono">{job.grade}</span>
                          </>
                        )}
                      </span>
                    )}
                    <div className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                      <MapPin className="w-3.5 h-3.5" />
                      {job.location}
                    </div>
                  </div>

                  <p className="text-sm text-cyan-400 font-medium mb-4 italic">
                    &ldquo;{job.impact}&rdquo;
                  </p>

                  <ul className="space-y-2">
                    {job.details.map((detail) => (
                      <li key={detail} className="text-sm text-slate-400 flex gap-2 leading-relaxed">
                        <span className="text-blue-500 shrink-0">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education, Licenses & Awards Section */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold mb-8 text-slate-200 flex items-center gap-2">
            <div className="h-1 w-8 bg-cyan-500 rounded-full" />
            Education, Licenses &amp; Awards
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Education */}
            <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-cyan-500/30 transition-colors space-y-5">
              <div className="flex items-center gap-2 text-cyan-400">
                <GraduationCap className="w-5 h-5" />
                <h3 className="text-sm font-semibold uppercase tracking-widest">
                  Education
                </h3>
              </div>

              <div className="space-y-5">
                {education.map((edu) => (
                  <div key={edu.school} className="space-y-1">
                    <div className="font-bold text-white">{edu.school}</div>
                    <div className="text-xs font-mono text-cyan-400/90">
                      {edu.period} · {edu.location}
                    </div>
                    {edu.degrees.map((degree) => (
                      <div key={degree} className="text-sm text-slate-300">
                        {degree}
                      </div>
                    ))}
                    {edu.note && (
                      <div className="text-xs text-slate-500">{edu.note}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Licenses & Certifications */}
            <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-purple-500/30 transition-colors space-y-5">
              <div className="flex items-center gap-2 text-purple-400">
                <ShieldCheck className="w-5 h-5" />
                <h3 className="text-sm font-semibold uppercase tracking-widest">
                  Licenses &amp; Certifications
                </h3>
              </div>

              <ul className="space-y-4">
                {licenses.map((license) => (
                  <li key={license.name} className="space-y-0.5">
                    <div className="text-sm font-semibold text-white">
                      {license.name}
                    </div>
                    <div className="text-xs text-slate-400">{license.detail}</div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Awards */}
            <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-emerald-500/30 transition-colors space-y-5">
              <div className="flex items-center gap-2 text-emerald-400">
                <Award className="w-5 h-5" />
                <h3 className="text-sm font-semibold uppercase tracking-widest">
                  Awards
                </h3>
              </div>

              <ul className="space-y-4">
                {awards.map((award) => (
                  <li key={award.title} className="space-y-0.5">
                    <div className="text-sm font-semibold text-white">
                      {award.title}
                    </div>
                    <div className="text-xs text-slate-400">{award.detail}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Footer / Socials */}
        <footer className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-slate-800/50">
          <div className="flex gap-6">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-500 hover:text-white transition-colors"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-500 hover:text-white transition-colors"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="text-slate-500 hover:text-white transition-colors"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
          <p className="text-slate-400 text-sm">
            {profile.name} · {profile.location}
          </p>
        </footer>
      </div>
    </main>
  );
}
