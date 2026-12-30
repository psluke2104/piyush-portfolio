/* eslint-disable @next/next/no-img-element */
import AgentRun from "@/components/home/agent-run";
import { Clock, CountUp, Spotlight } from "@/components/home/extras";
import Starlight from "@/components/home/starlight";
import { ThemeToggle } from "@/components/home/theme";
import { DATA } from "@/data/resume";

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>
      )}
    </>
  );
}

export default function Page() {
  const mail = `mailto:${DATA.contact.email}`;
  return (
    <div className="pf">
      <Starlight />
      <Spotlight />
      <header className="pf-top">
        <div className="pf-wrap pf-top-in">
          <a href="#top" className="pf-name">
            {DATA.name}
            <span>.</span>
          </a>
          <nav className="pf-nav" aria-label="Sections">
            <a href="#work">Work</a>
            <a href="#research">Research</a>
            <a href="#stack">Stack</a>
            <a href="#contact">Contact</a>
            <Clock />
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="pf-wrap" id="top">
        <section className="pf-hero">
          <div>
            <div className="pf-who">
              <img className="pf-avatar" src={DATA.avatarRemote} alt="Piyush Singh" />
              <div>
                <strong>{DATA.role}</strong>
                {DATA.location}
              </div>
            </div>
            <h1 className="pf-h1">{DATA.headline}</h1>
            <p className="pf-intro">{DATA.intro}</p>
            <div className="pf-cta">
              <a className="pf-btn main" href={mail}>
                Get in touch
              </a>
              <a className="pf-btn" href="/Piyush_Singh_Resume.pdf" target="_blank" rel="noopener noreferrer">
                Résumé
              </a>
              <a className="pf-btn" href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a className="pf-btn" href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
          </div>
          <AgentRun runs={DATA.runs} />
        </section>

        <div className="pf-stats">
          {DATA.stats.map((stat) => (
            <div className="pf-stat" key={stat.label}>
              <div className="pf-stat-n">
                <CountUp value={stat.value} />
                {stat.suffix && <small>{stat.suffix}</small>}
              </div>
              <div className="pf-stat-l">{stat.label}</div>
            </div>
          ))}
        </div>

        <section className="pf-section" id="work">
          <div className="pf-head">
            <h2 className="pf-h2">Work</h2>
            <div className="pf-aside">Select a role to see the detail</div>
          </div>
          {DATA.timeline.map((job) => (
            <div className="pf-job" key={job.company}>
              <div>
                <div className="pf-role">{job.title}</div>
                <div className="pf-meta">
                  <a href={job.href} target="_blank" rel="noopener noreferrer">
                    {job.company}
                  </a>
                  <br />
                  {job.dates}
                </div>
              </div>
              <div>
                {job.engagements.map((eng, i) => {
                  const open = job === DATA.timeline[0] && i === 0;
                  const label = eng.name || "What I did";
                  return (
                    <details className="pf-eng" key={i} open={open}>
                      <summary>
                        {open && <span className="pf-live" aria-hidden />}
                        <span className="pf-eng-name">{label}</span>
                        {eng.dates && <span className="pf-eng-dates">{eng.dates}</span>}
                        <span className="pf-toggle" aria-hidden />
                      </summary>
                      <ul className="pf-points">
                        {eng.points.map((point) => (
                          <li key={point}>
                            <Rich text={point} />
                          </li>
                        ))}
                      </ul>
                    </details>
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        <section className="pf-section" id="research">
          <div className="pf-head">
            <h2 className="pf-h2">Research</h2>
            <div className="pf-aside">Computer vision</div>
          </div>
          {DATA.research.map((paper) => (
            <article className="pf-card" key={paper.title}>
              <h3>{paper.title}</h3>
              <div className="pf-venue">{paper.venue}</div>
              <p>{paper.note}</p>
              <div className="pf-card-links">
                {paper.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </section>

        <section className="pf-section" id="stack">
          <div className="pf-head">
            <h2 className="pf-h2">Stack</h2>
            <div className="pf-aside">What I reach for</div>
          </div>
          {DATA.stack.map((group) => (
            <div className="pf-stack-row" key={group.group}>
              <div className="pf-stack-name">{group.group}</div>
              <div className="pf-chips">
                {group.items.map((item) => (
                  <span className="pf-chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
          <div className="pf-stack-row">
            <div className="pf-stack-name">Education</div>
            <div className="pf-edu">
              {DATA.education.map((ed) => (
                <div key={ed.school}>
                  {ed.degree}, {ed.school}{" "}
                  <span>
                    {ed.start} to {ed.end}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pf-contact" id="contact">
          <p>Hiring for forward deployed or applied AI work? Write to me.</p>
          <a className="pf-mail" href={mail}>
            {DATA.contact.email}
          </a>
          <footer className="pf-foot">
            <span>
              {DATA.name}, {DATA.location}
            </span>
            <nav aria-label="Profiles">
              <a href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </nav>
          </footer>
        </section>
      </main>
    </div>
  );
}
