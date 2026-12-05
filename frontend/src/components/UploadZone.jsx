// import { useDropzone } from 'react-dropzone'

// const UploadZone = ({file, setFile}) => {
//   const { getRootProps, getInputProps, isDragActive } = useDropzone({
//     onDrop: (acceptedFiles) => {
//         // first file
//         setFile(acceptedFiles[0])
//     },
//     accept: {
//         'application/pdf': ['.pdf'],
//         'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
//     },
//     maxFiles: 1
//   })

//   if (file) {
//     return (
//         <div className="file-pill">
//         <div className="file-pill-ico">📄</div>
//         <div>
//           <div className="file-pill-name">{file.name}</div>
//           <div className="file-pill-meta">
//             {(file.size / 1024).toFixed(0) } KB · Ready to analyze
//           </div>
//         </div>
//         <button
//           className="file-pill-remove"
//           onClick={() => setFile(null)}
//         >
//           ✕
//         </button>
//       </div>
//     )
//   }

//   return (
//     <div
//       {...getRootProps()}
//       className={`dropzone ${ isDragActive ? 'dropzone-active' : ''}`}
//     >
//       <input {...getInputProps()} />
//       <div className="dropzone-icon">☁️</div>
//       <div className="dropzone-title">Drop your resume here</div>
//       <div className="dropzone-sub">
//         or click to browse · PDF, DOCX · max 10 MB
//       </div>
//       <div className="dropzone-formats">
//         <span className="format-badge">PDF</span>
//         <span className="format-badge">DOCX</span>
//       </div>
//     </div>
//   )
// }

// export default UploadZone


import { useDropzone } from 'react-dropzone'
import { Upload, FileText, X } from 'lucide-react'

const UploadZone = ({ file, setFile }) => {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) setFile(acceptedFiles[0])
    },
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxFiles: 1
  })

  if (file) {
    return (
      <div className="file-pill">
        <div className="file-pill-ico"><FileText size={20} /></div>
        <div>
          <div className="file-pill-name">{file.name}</div>
          <div className="file-pill-meta">{(file.size / 1024).toFixed(0)} KB</div>
        </div>
        <button
          className="file-pill-remove"
          onClick={() => setFile(null)}
          aria-label="Remove file"
        >
          <X size={14} />
        </button>
      </div>
    )
  }

  return (
    <div
      {...getRootProps()}
      className={`dropzone ${isDragActive ? 'dropzone-active' : ''}`}
    >
      <input {...getInputProps()} />
      <div className="dropzone-icon"><Upload size={26} strokeWidth={1.75} /></div>
      <div className="dropzone-title">Drop your CV here, or browse</div>
      <div className="dropzone-sub">PDF or DOCX, up to 10 MB</div>
    </div>
  )
}

export default UploadZone