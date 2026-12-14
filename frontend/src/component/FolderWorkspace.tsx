import { useState, useEffect, useRef } from 'react'

import {
  saveFile,
  getFiles,
  deleteFile,
} from '../services/fileStorage'

import type {
  LearningFile
} from '../services/fileStorage'


import './FolderWorkspace.css'

type FolderWorkspaceProps = {
  folderId: string
  folderName: string
  onBack: () => void
}

const sections = [
  {
    icon: '📄',
    name: 'Learning materials',
  },
  {
    icon: '📖',
    name: 'Learning sessions',
  },
  {
    icon: '📝',
    name: 'My notes',
  },
  {
    icon: '🧠',
    name: 'Revision exercises',
  },
]

function FolderWorkspace({
    folderId,
  folderName,
  onBack,
}: FolderWorkspaceProps) {
    const [files, setFiles] = useState<LearningFile[]>([])
const [uploading, setUploading] = useState(false)
const [error, setError] = useState('')

const fileInputRef = useRef<HTMLInputElement>(null)

useEffect(() => {
  let cancelled = false

  getFiles(folderId)
    .then(result => {
      if (!cancelled) setFiles(result)
    })
    .catch(() => {
      if (!cancelled) {
        setError('Could not load learning materials.')
      }
    })

  return () => {
    cancelled = true
  }
}, [folderId])

async function handleUpload(
  selectedFiles: FileList | null
) {
  if (!selectedFiles?.length) return

  setUploading(true)
  setError('')

  try {
    for (const file of Array.from(selectedFiles)) {

      // Maximum 25 MB per file.

      if (file.size > 25 * 1024 * 1024) {
        throw new Error(
          `${file.name} exceeds the 25 MB limit.`
        )
      }

      await saveFile(folderId, file)
    }

  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : 'File upload failed.'
    )
  } finally {
    try {
      setFiles(await getFiles(folderId))
    } catch {
      setError('Could not refresh learning materials.')
    }

    setUploading(false)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }
}

function openFile(file: LearningFile) {
  const url = URL.createObjectURL(file.file)

  const link = document.createElement('a')

  link.href = url

  if (
    file.type === 'application/pdf' ||
    ['image/png', 'image/jpeg', 'image/webp'].includes(file.type)
  ) {
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
  } else {
    link.download = file.name
  }

  link.click()

  setTimeout(() => {
    URL.revokeObjectURL(url)
  }, 60000)
}

async function handleDeleteFile(file: LearningFile) {
  const confirmed = window.confirm(
    `Delete "${file.name}"?`
  )

  if (!confirmed) return

  try {
    await deleteFile(file.id)

    setFiles(previous =>
      previous.filter(item => item.id !== file.id)
    )
  } catch {
    setError('Could not delete the file.')
  }
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) {
    return `${bytes} B`
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

  return (
    <section className="folder-workspace">

      <button
        type="button"
        className="back-to-folders"
        onClick={onBack}
      >
        ← My folders
      </button>

      <div className="folder-workspace-header">

        <svg
          viewBox="0 0 110 90"
          className="workspace-folder-icon"
          aria-hidden="true"
        >
          <path
            d="M8 20 Q8 12 16 12 H39 L49 23 H94 Q102 23 102 31 V74 Q102 81 94 81 H16 Q8 81 8 74Z"
            fill="#dedede"
            stroke="#c9c9c9"
          />

          <rect
            x="8"
            y="32"
            width="94"
            height="49"
            rx="7"
            fill="#ffffff"
            stroke="#d1d1d1"
          />
        </svg>

        <h3>{folderName}</h3>

      </div>

      <p className="folder-workspace-description">
        Everything you learn, in one place.
      </p>

      <div className="folder-sections">

        {sections.map(section => (
          <div
            className="folder-section"
            key={section.name}
          >
            <span className="section-icon">
              {section.icon}
            </span>

            <h4>{section.name}</h4>

            <p>
  {section.name === 'Learning materials'
    ? files.length
    : 0} items
</p>
          </div>
        ))}

      </div>

      <div className="uploaded-files">

  <h4>Learning materials</h4>

  {files.length === 0 && (
    <p className="no-files-message">
      No learning materials yet.
    </p>
  )}

  {files.map(file => (
    <div className="uploaded-file" key={file.id}>

      <button
        type="button"
        className="uploaded-file-main"
        onClick={() => openFile(file)}
      >

        <span className="uploaded-file-icon">
          📄
        </span>

        <span className="uploaded-file-info">
          <strong>{file.name}</strong>

          <small>
            {formatFileSize(file.size)}
          </small>
        </span>

      </button>

      <button
        type="button"
        className="remove-file-button"
        aria-label={`Delete ${file.name}`}
        onClick={() => handleDeleteFile(file)}
      >
        ×
      </button>

    </div>
  ))}

</div>

<div className="folder-upload-area">

  <span className="upload-icon">↑</span>

  <h4>Upload learning materials</h4>

  <p>PDFs, documents and images</p>

  <input
    ref={fileInputRef}
    type="file"
    multiple
    hidden
    accept=".pdf,.doc,.docx,.txt,.ppt,.pptx,.png,.jpg,.jpeg,.webp"
    onChange={event =>
      handleUpload(event.target.files)
    }
  />

  <button
    type="button"
    disabled={uploading}
    onClick={() => fileInputRef.current?.click()}
  >
    {uploading ? 'Saving files...' : 'Choose files'}
  </button>

  <p>Maximum 25 MB per file</p>

  {error && (
    <p className="upload-error" role="alert">
      {error}
    </p>
  )}

</div>

    </section>
  )
}

export default FolderWorkspace