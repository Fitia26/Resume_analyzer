// import { useState } from "react"
// import { useNavigate } from 'react-router-dom'
// import UploadZone from '../components/UploadZone'
// import useResumeStore from "../store/resumeStore"
// import { uploadResume, analyzeResume, matchJob } from "../services/api"

// function UploadPage() {
//   const [file, setFile] = useState(null)
//   const [jobDescription, setJobDescription] = useState("")
//   const { setResult, setLoading, setError, isLoading } = useResumeStore()

//   const navigate = useNavigate()

//   const handleAnalyze = async () => {
//     // Do nothing if no file
//     if (!file) return
//     // Navigate to results — we will call the API here
//     setLoading(true)
//     setError(null)
//     try {
//       // Step 1 — upload the file
//       const uploadData = await uploadResume(file)

//       // Step 2 — analyze the text
//       const analysisData = await analyzeResume(uploadData.text)

//       // Step 3 — match if job description is present
//       let matchData = null
//       if (jobDescription.trim()) {
//         matchData = await matchJob(uploadData.text, jobDescription)
//       }
//        // Step 4 — store the results
//       setResult({
//         ...analysisData,
//         match: matchData
//       })

//       // Step 5 — navigate to results
//       navigate('/results')

//     } catch (err) {
//         setError(err.response?.data?.detail || 'An error occurred')
//       } finally {
//         setLoading(false)
//       }
//   }
//   return (
//    <div className="upload-page">
//       <div className="upload-center">

//         {/* Hero */}
//         <div className="upload-hero">
//           <div className="upload-badge">✨ AI-powered · Instant results</div>
//           <h1 className="upload-title">
//             Analyze your resume<br />
//             with <span className="upload-title-accent">AI</span>
//           </h1>
//           <p className="upload-subtitle">
//             Score, skills, recruiter feedback and job match — in 10 seconds.
//           </p>
//         </div>

//         {/* Dropzone — passe file et setFile */}
//         <UploadZone file={file} setFile={setFile} />

//         {/* Separator */}
//         <div className="upload-sep">
//           optional — paste a job description
//         </div>

//         {/* Job description */}
//         <div className="jd-panel">
//           <label className="jd-label">📋 Job description</label>
//           <textarea
//             className="jd-textarea"
//             rows={3}
//             placeholder="We're looking for a Full Stack Developer..."
//             value={jobDescription}
//             onChange={(e) => setJobDescription(e.target.value)}
//           />
//         </div>

//         {/* Analyze button */}
//         <button
//           className="analyze-btn"
//           onClick={handleAnalyze}
//           disabled={!file || isLoading}
//         >
//           {isLoading ? "Analyzing..." : "✨ Analyze resume now"}
//         </button>

//       </div>
//     </div>
//   )
// }

// export default UploadPage

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import UploadZone from '../components/UploadZone'
import useResumeStore from '../store/resumeStore'
import { uploadResume, analyzeResume, matchJob } from '../services/api'

function UploadPage() {
  const [file, setFile] = useState(null)
  const [jobDescription, setJobDescription] = useState('')
  const { setResult, setLoading, setError, isLoading, error } = useResumeStore()
  const navigate = useNavigate()

  const handleAnalyze = async () => {
    if (!file || isLoading) return

    setLoading(true)
    setError(null)

    try {
      const uploadData = await uploadResume(file)
      const analysisData = await analyzeResume(uploadData.text)

      let matchData = null
      if (jobDescription.trim()) {
        matchData = await matchJob(uploadData.text, jobDescription)
      }

      setResult({ ...analysisData, match: matchData, fileName: file.name })
      navigate('/results')
    } catch (err) {
      console.error('Analyze failed:', err)
      setError(err.response?.data?.detail || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="upload-page">
      <div className="upload-layout">

        <section>
          <p className="intro-eyebrow">Resume review</p>
          <h1 className="intro-title">
            See your resume the way a recruiter does.
          </h1>
          <p className="intro-text">
            Upload your CV and get a score, the skills we found, and specific
            things to fix. Paste a job posting if you want to know how well
            you match it.
          </p>

          <ul className="intro-list">
            <li>A score out of 100, broken down by clarity, skills, experience and impact</li>
            <li>Feedback on what to keep and what to change</li>
            <li>A match percentage against a job posting, if you add one</li>
          </ul>

          <p className="intro-note">
            Your file is read in memory and never saved on our server. The text
            is sent to Google Gemini for the analysis.
          </p>
        </section>

        <section className="panel">
          <UploadZone file={file} setFile={setFile} />

          <div>
            <label className="field-label" htmlFor="job">
              Job posting <span>optional</span>
            </label>
            <textarea
              id="job"
              className="jd-textarea"
              rows={5}
              placeholder="Paste the job posting here"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <button
            className="analyze-btn"
            onClick={handleAnalyze}
            disabled={!file || isLoading}
          >
            {isLoading && <Loader2 size={16} className="spin" />}
            {isLoading ? 'Reading your resume…' : 'Analyze my resume'}
          </button>
        </section>

      </div>
    </div>
  )
}

export default UploadPage
