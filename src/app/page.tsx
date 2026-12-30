import { DATA } from "@/data/resume";

export default function Page() {
  return (
    <div className="pf">
      <div className="pf-wrap">
        <header className="pf-top">
          <div className="pf-name">{DATA.name}</div>
          <nav className="pf-nav" aria-label="Sections">
            <a href="#work">Work</a>
            <a href="#research">Research</a>
            <a href="#stack">Stack</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <main>
          <section className="pf-hero">
            <h1 className="pf-h1">{DATA.headline}</h1>
            <p className="pf-lede">
              <strong>{DATA.role}, {DATA.location}.</strong> {DATA.summary}
            </p>
          </section>

          <table className="pf-ledger">
            <caption>Systems I have shipped</caption>
            <thead>
              <tr>
                <th scope="col">System</th>
                <th scope="col">Where it runs</th>
                <th scope="col">Since</th>
                <th scope="col">Measured result</th>
              </tr>
            </thead>
            <tbody>
              {DATA.shipped.map((row) => (
                <tr key={row.system}>
                  <td className="sys">{row.system}</td>
                  <td className="where">{row.where}</td>
                  <td className="since">{row.since}</td>
                  <td className="result">{row.result}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <section className="pf-section">
            <p className="pf-prose">{DATA.adaptability}</p>
          </section>

          <section className="pf-section" id="work">
            <h2 className="pf-h2">Work</h2>
            {DATA.timeline.map((job) => (
              <div className="pf-row" key={job.company}>
                <div className="pf-when">{job.dates}</div>
                <div>
                  <div className="pf-role">{job.title}</div>
                  <div className="pf-co">
                    <a href={job.href} target="_blank" rel="noopener noreferrer">
                      {job.company}
                    </a>
                  </div>
                  {job.engagements.map((eng, i) => (
                    <div className={eng.name ? "pf-eng" : undefined} key={i}>
                      {eng.name && (
                        <div className="pf-eng-name">
                          {eng.name}
                          <span className="pf-eng-dates">{eng.dates}</span>
                        </div>
                      )}
                      <ul className="pf-points">
                        {eng.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>

          <section className="pf-section" id="research">
            <h2 className="pf-h2">Research</h2>
            {DATA.research.map((paper) => (
              <div className="pf-row" key={paper.title}>
                <div className="pf-when">{paper.venue}</div>
                <div>
                  <div className="pf-paper-title">
                    <a href={paper.href} target="_blank" rel="noopener noreferrer">
                      {paper.title}
                    </a>
                  </div>
                  {paper.note && (
                    <p className="pf-note">
                      {paper.note}{" "}
                      {paper.codeHref && (
                        <a href={paper.codeHref} target="_blank" rel="noopener noreferrer">
                          Code and dataset
                        </a>
                      )}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </section>

          <section className="pf-section" id="stack">
            <h2 className="pf-h2">Stack and education</h2>
            {DATA.stack.map((group) => (
              <div className="pf-row" key={group.group}>
                <div className="pf-when">{group.group}</div>
                <div className="pf-stack-items">{group.items}</div>
              </div>
            ))}
            {DATA.education.map((ed) => (
              <div className="pf-row" key={ed.school}>
                <div className="pf-when">
                  {ed.start} to {ed.end}
                </div>
                <div className="pf-stack-items">
                  {ed.degree}, {ed.school}
                </div>
              </div>
            ))}
          </section>

          <section className="pf-contact" id="contact">
            <h2 className="pf-h2">Contact</h2>
            <div className="pf-contact-line">
              <a href={`mailto:${DATA.contact.email}`}>{DATA.contact.email}</a>
            </div>
            <div className="pf-links">
              <a href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
