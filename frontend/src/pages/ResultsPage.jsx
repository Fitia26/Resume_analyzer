import { Link } from 'react-router-dom'
import FeedbackPanel from '../components/FeedbackPanel'
import SkillsPanel from '../components/SkillsPanel'
import ScoreRing from '../components/ScoreRing'
import useResumeStore from '../store/resumeStore'

function ResultsPage() {
  const { result, reset } = useResumeStore()

  // No result yet (page refreshed or opened directly)
  if (!result) {
    return (
      <div className="results-page">
        <div className="results-container">
          <div className="card empty-state">
            <h1 className="results-title">Nothing to show yet</h1>
            <p>Upload a resume first and your review will appear here.</p>
            <Link to="/" className="btn-dark">Upload a resume</Link>
          </div>
        </div>
      </div>
    )
  }

  const axes = [
    ['Clarity', result.axes.clarity],
    ['Skills', result.axes.skills],
    ['Experience', result.axes.experience],
    ['Impact', result.axes.impact],
  ]

  const atsClass = { High: 'good', Medium: 'mid', Low: 'bad' }[result.stats.ats_score] || ''

  const today = new Date().toLocaleDateString('en-US', {
    day: 'numeric', month: 'long', year: 'numeric'
  })

  return (
    <div className="results-page">
      <div className="results-container">

        <header className="results-head">
          <h1 className="results-title">Your resume review</h1>
          <p className="results-sub">
            {result.fileName ? `${result.fileName} · ` : ''}{today}
          </p>
        </header>

        <div className="results-grid">

          {/* LEFT COLUMN */}
          <div className="results-col">

            <div className="card">
              <h2 className="card-label">Overall score</h2>
              <ScoreRing score={result.overall_score} label={result.score_label} />

              <div className="axes">
                {axes.map(([name, value]) => (
                  <div key={name} className="axis">
                    <span className="axis-name">{name}</span>
                    <div className="axis-track">
                      <div
                        className={`axis-fill ${value < 65 ? 'low' : ''}`}
                        style={{ width: `${value}%` }}
                      />
                    </div>
                    <span className="axis-value">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {result.match && (
              <div className="card">
                <h2 className="card-label">Match with the job posting</h2>
                <p className="match-number">{result.match.match_score}%</p>
                <p className="match-job">{result.match.job_title}</p>

                <div className="match-track">
                  <div className="match-fill"
                       style={{ width: `${result.match.match_score}%` }} />
                </div>

                {result.match.missing_skills.length > 0 && (
                  <>
                    <p className="match-sub">Not found in your resume</p>
                    <div className="rs-chips">
                      {result.match.missing_skills.map(skill => (
                        <span key={skill} className="rs-chip missing">{skill}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            <div className="card">
              <h2 className="card-label">Details</h2>
              <dl className="stats">
                <div><dt>ATS readability</dt><dd className={atsClass}>{result.stats.ats_score}</dd></div>
                <div><dt>Pages</dt><dd>{result.stats.pages}</dd></div>
                <div><dt>Words</dt><dd>{result.stats.word_count}</dd></div>
                <div><dt>Reading time</dt><dd>{result.stats.reading_time}</dd></div>
                <div><dt>Skills found</dt><dd>{result.stats.skills_count}</dd></div>
              </dl>
            </div>

          </div>

          {/* RIGHT COLUMN */}
          <div className="results-col">
            <SkillsPanel skills={result.skills} />
            <FeedbackPanel feedback={result.feedback} />

            <div className="results-actions">
              <Link to="/" className="btn-dark" onClick={reset}>
                Analyze another resume
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default ResultsPage
