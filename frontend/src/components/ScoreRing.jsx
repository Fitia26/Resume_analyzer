// import { useState, useEffect } from 'react'
// const ScoreRing = ({ score, label }) => {
//   const radius = 53
//   const circumference = 2 * Math.PI * radius

//   const [animated, setAnimated] = useState(0)
//   useEffect(() => {
//     const timer = setTimeout(() => setAnimated(score), 100)
//     return () => clearTimeout(timer)
//   }, [score])

//   const offset = circumference * (1 - animated / 100)
//   const color = score >= 80 ? '#16A34A' : score >= 60 ? '#6D28D9' : '#D97706'

//   return (
//     <div className="score-wrap">
//       <svg width="130" height="130" viewBox="0 0 130 130">

//         {/* Background circle */}
//         <circle
//           cx="65" cy="65" r={radius}
//           fill="none"
//           stroke={color}
//           style={{ transition: 'stroke-dashoffset 1s ease' }}
//           strokeWidth="10"
//         />

//         {/* Progress arc */}
//         <circle
//           cx="65" cy="65" r={radius}
//           fill="none"
//           stroke="#6D28D9"
//           strokeWidth="10"
//           strokeDasharray={circumference}
//           strokeDashoffset={offset}
//           strokeLinecap="round"
//           transform="rotate(-90 65 65)"
//         />

//         {/* Score number */}
//         <text
//           x="65" y="60"
//           textAnchor="middle"
//           fontSize="30"
//           fontWeight="800"
//           fill="#1E1B4B"
//           fontFamily="Inter, sans-serif"
//         >
//           {score}
//         </text>

//         {/* out of 100 */}
//         <text
//           x="65" y="78"
//           textAnchor="middle"
//           fontSize="12"
//           fontWeight="600"
//           fill="#7C3AED"
//           fontFamily="Inter, sans-serif"
//         >
//           out of 100
//         </text>

//       </svg>

//       {/* Label pill */}
//       <span className="score-label-pill">{label}</span>
//     </div>
//   )
// }

// export default ScoreRing


import { useState, useEffect } from 'react'

const ScoreRing = ({ score, label }) => {
  const radius = 54
  const circumference = 2 * Math.PI * radius

  // Start at 0, then move to the real score so the CSS transition plays
  const [animated, setAnimated] = useState(0)
  useEffect(() => {
    const timer = setTimeout(() => setAnimated(score), 100)
    return () => clearTimeout(timer)
  }, [score])

  const offset = circumference * (1 - animated / 100)

  // Violet by default, amber when the score is low
  const color = score >= 50 ? '#5B34D6' : '#C2710C'

  return (
    <div className="score-wrap">
      <svg width="140" height="140" viewBox="0 0 140 140" role="img"
           aria-label={`Score: ${score} out of 100`}>
        <circle cx="70" cy="70" r={radius} fill="none"
                stroke="#ECE7DE" strokeWidth="8" />
        <circle cx="70" cy="70" r={radius} fill="none"
                stroke={color} strokeWidth="8" strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                transform="rotate(-90 70 70)"
                style={{ transition: 'stroke-dashoffset 1s ease' }} />
        <text x="70" y="76" textAnchor="middle" fontSize="38"
              fontWeight="600" fill="#1F1B16"
              fontFamily="Instrument Serif, Georgia, serif">
          {score}
        </text>
      </svg>
      <p className="score-caption">{label}</p>
    </div>
  )
}

export default ScoreRing
