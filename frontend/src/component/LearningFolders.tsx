import { useState, useEffect } from 'react'
import './LearningFolders.css'

type Folder = {
  id: string
  name: string
  createdAt: string
}

function LearningFolders() {

  const [folders, setFolders] = useState<Folder[]>(() => {
    try {
      const savedFolders = localStorage.getItem('ekoFolders')

      return savedFolders ? JSON.parse(savedFolders) : []
    } catch {
      return []
    }
  })

  const [folderName, setFolderName] = useState('')
  const [isCreating, setIsCreating] = useState(false)
  const [activeFolder, setActiveFolder] = useState<string | null>(null)

  // Save folders whenever they change.

  useEffect(() => {
    localStorage.setItem('ekoFolders', JSON.stringify(folders))
  }, [folders])

  // Create a new folder.

  function createFolder() {
    const name = folderName.trim()

    if (!name) return

    const newFolder: Folder = {
      id: crypto.randomUUID(),
      name,
      createdAt: new Date().toISOString(),
    }

    setFolders(previous => [...previous, newFolder])
    setFolderName('')
    setIsCreating(false)
  }

  return (
    <section className="learning-folders">

      <div className="folders-header">
        <h3>My folders</h3>

        <button
          type="button"
          className="add-folder-button"
          aria-label="Create new folder"
          onClick={() => setIsCreating(!isCreating)}
        >
          +
        </button>
      </div>

      <p className="folders-description">
        A little space for everything you learn.
      </p>

      {isCreating && (
        <form
          className="create-folder-form"
          onSubmit={event => {
            event.preventDefault()
            createFolder()
          }}
        >
          <input
            type="text"
            placeholder="Name your folder"
            aria-label="Folder name"
            value={folderName}
            onChange={event => setFolderName(event.target.value)}
            autoFocus
          />

          <button type="submit" disabled={!folderName.trim()}>
            Create
          </button>

          <button
            type="button"
            onClick={() => {
              setIsCreating(false)
              setFolderName('')
            }}
          >
            Cancel
          </button>
        </form>
      )}

      {folders.length === 0 && !isCreating && (
        <div className="empty-folders">
          <p>Your learning space is waiting for you.</p>

          <button
            type="button"
            onClick={() => setIsCreating(true)}
          >
            + Create your first folder
          </button>
        </div>
      )}

      <div className="folders-list">

        {folders.map(folder => (
          <div className="folder-item" key={folder.id}>

            <button
              type="button"
              className="folder-card"
              aria-expanded={activeFolder === folder.id}
              onClick={() =>
                setActiveFolder(
                  activeFolder === folder.id ? null : folder.id
                )
              }
            >

              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M3 7V5a2 2 0 0 1 2-2h4l3 3h7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
              </svg>

              <span>{folder.name}</span>

              <span className="folder-arrow">
                {activeFolder === folder.id ? '⌄' : '›'}
              </span>

            </button>

            {activeFolder === folder.id && (
              <div className="folder-content">
                <p>No learning materials yet.</p>
              </div>
            )}

          </div>
        ))}

      </div>

    </section>
  )
}

export default LearningFolders