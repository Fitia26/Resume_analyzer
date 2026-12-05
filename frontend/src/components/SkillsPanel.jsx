// // import { useState } from 'react'

// // const SkillsPanel = ({skills}) => {
// //     const [activeTab, setActiveTab] = useState('hard')
// //     function handleChange(title){
// //         setActiveTab(title)
// //     }
// //   return (
// //     <div className='card'>
// //       <h3 className='card-label'>Detected skills</h3>
// //       <div className='skills-tab'>
// //         <button className={`skills-tab ${activeTab === 'hard' ? 'active' : ''}`} onClick={() =>handleChange('hard')}>
// //              Hard skills (<span> {skills.hard_skills.length} </span>) 
// //         </button>
// //         <button className={`skills-tab ${activeTab === 'soft' ? 'active' : ''}`} onClick={() =>handleChange('soft')}> 
// //             Soft skills (<span> {skills.soft_skills.length} </span>) 
// //         </button>
// //         <button className={`skills-tab ${activeTab === 'lang' ? 'active' : ''}`} onClick={() =>handleChange('lang')}>
// //              Languages (<span> {skills.languages.length} </span>) 
// //         </button>
// //       </div>

// //       <div className='skills-list'>
// //         {activeTab === 'hard' && skills.hard_skills.map(
// //             (skill) => (
// //                 <span key={skill} className="skill-chip"> {skill} </span>
// //             )
// //         )}

// //         {activeTab === 'soft' && skills.soft_skills.map(
// //             (skill) => (
// //                 <span key={skill} className="skill-chip soft"> {skill} </span>
// //             )
// //         )}

// //         {activeTab === 'lang' && skills.languages.map(
// //             (skill) => (
// //                 <span key={skill} className="skill-chip lang"> {skill} </span>
// //             )
// //         )}
// //       </div>
// //     </div>
// //   )
// // }

// // export default SkillsPanel


// import { useState } from 'react'

// const SkillsPanel = ({ skills }) => {
//   const [activeTab, setActiveTab] = useState('hard')

//   // One object per tab: avoids repeating the same button 3 times
//   const tabs = [
//     { id: 'hard', label: 'Hard skills', items: skills.hard_skills, chip: '' },
//     { id: 'soft', label: 'Soft skills', items: skills.soft_skills, chip: 'soft' },
//     { id: 'lang', label: 'Languages', items: skills.languages, chip: 'lang' },
//   ]

//   const current = tabs.find(tab => tab.id === activeTab)

//   return (
//     <div className="card">
//       <div className="card-label">Detected skills</div>

//       <div className="skills-tabs">
//         {tabs.map(tab => (
//           <button
//             key={tab.id}
//             className={`skills-tab ${activeTab === tab.id ? 'active' : ''}`}
//             onClick={() => setActiveTab(tab.id)}
//           >
//             {tab.label} ({tab.items.length})
//           </button>
//         ))}
//       </div>

//       <div className="skills-list">
//         {current.items.map(skill => (
//           <span key={skill} className={`skill-chip ${current.chip}`}>
//             {skill}
//           </span>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default SkillsPanel

import { useState } from 'react'

const SkillsPanel = ({ skills }) => {
  const [activeTab, setActiveTab] = useState('hard')

  const tabs = [
    { id: 'hard', label: 'Technical', items: skills.hard_skills },
    { id: 'soft', label: 'Soft skills', items: skills.soft_skills },
    { id: 'lang', label: 'Languages', items: skills.languages },
  ]

  const current = tabs.find(tab => tab.id === activeTab)

  return (
    <div className="card">
      <h2 className="card-label">Skills we found</h2>

      <div className="rs-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`rs-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label} <span>{tab.items.length}</span>
          </button>
        ))}
      </div>

      <div className="rs-chips">
        {current.items.map(skill => (
          <span key={skill} className="rs-chip">{skill}</span>
        ))}
      </div>
    </div>
  )
}

export default SkillsPanel
