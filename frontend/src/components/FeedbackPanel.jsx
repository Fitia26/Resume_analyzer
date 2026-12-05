// // const FeedbackPanel = ({feedback}) => {
// //     const strength = feedback.filter(item => item.type === 'strength')
// //     const improvements = feedback.filter(item => item.type === 'improvement')
// //     const critics = feedback.filter(item => item.type === 'critical')

// //   return (
// //     <div className="card">
// //       <h3 className="card-label">AI feedback</h3>
// //       <div className="feedback-section">
// //         <div className="feedback-section-head">
// //           <div className="feedback-section-ico strength">✓</div>
// //           <span className="feedback-section-title strength">What's working</span>
// //         </div>        
// //             {
// //                 strength.map(
// //                     (item) => (
// //                         <span className="feedback-text" key={item.text}>{item.text}</span>
// //                     )
// //                 )
// //             }       
// //       </div>

// //       <div className="feedback-section"> 
// //         <div className="feedback-section-head">
// //           <div className="feedback-section-ico improvement">⚠</div>
// //           <span className="feedback-section-title improvement">Improvements</span>
// //         </div>
// //             {
// //                 improvements.map(
// //                     (item) => (
// //                         <span className="feedback-text" key={item.text}>{item.text}</span>
// //                     )
// //                 )
// //             }
// //       </div>

// //       <div className="feedback-section">
// //         <div className="feedback-section-head">
// //           <div className="feedback-section-ico critical">✕</div>
// //           <span className="feedback-section-title critical">Critical</span>
// //         </div>
// //             {
// //                 critics.map(
// //                     (item) => (
// //                         <span className="feedback-text" key={item.text}>{item.text}</span>
// //                     )
// //                 )
// //             }
// //       </div>
// //     </div>
// //   )
// // }

// // export default FeedbackPanel



// // Config for the 3 sections: one object per feedback type
// const SECTIONS = [
//   { type: 'strength', title: "What's working", icon: '✓' },
//   { type: 'improvement', title: 'Improvements', icon: '!' },
//   { type: 'critical', title: 'Fix first', icon: '✕' },
// ]

// const FeedbackPanel = ({ feedback }) => {
//   return (
//     <div className="card">
//       <div className="card-label">AI feedback</div>

//       {SECTIONS.map(({ type, title, icon }) => {
//         const items = feedback.filter(item => item.type === type)

//         // Hide the section if the AI returned nothing for this type
//         if (items.length === 0) return null

//         return (
//           <div key={type} className="feedback-section">
//             <div className="feedback-section-head">
//               <div className={`feedback-section-ico ${type}`}>{icon}</div>
//               <span className={`feedback-section-title ${type}`}>{title}</span>
//             </div>

//             {items.map(item => (
//               <div key={item.text} className={`feedback-item ${type}`}>
//                 <div className={`feedback-dot ${type}`} />
//                 <span className="feedback-text">{item.text}</span>
//               </div>
//             ))}
//           </div>
//         )
//       })}
//     </div>
//   )
// }

// export default FeedbackPanel

const SECTIONS = [
  { type: 'strength', title: "What's working" },
  { type: 'improvement', title: 'Worth improving' },
  { type: 'critical', title: 'Fix first' },
]

const FeedbackPanel = ({ feedback }) => {
  return (
    <div className="card">
      <h2 className="card-label">Feedback</h2>

      {SECTIONS.map(({ type, title }) => {
        const items = feedback.filter(item => item.type === type)
        if (items.length === 0) return null

        return (
          <section key={type} className="fb-section">
            <h3 className={`fb-title ${type}`}>{title}</h3>
            <ul className="fb-list">
              {items.map(item => (
                <li key={item.text}>{item.text}</li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}

export default FeedbackPanel
