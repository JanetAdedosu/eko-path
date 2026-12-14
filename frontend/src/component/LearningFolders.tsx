import { useState, useEffect } from 'react'
import './LearningFolders.css'
import FolderWorkspace from './FolderWorkspace'
import { deleteFolderFiles } from '../services/fileStorage'

type Folder = {
  id: string
  name: string
  createdAt: string
}

function LearningFolders() {

  // Retrieve saved folders.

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
  const [menuFolder, setMenuFolder] = useState<string | null>(null)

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

  // Rename an existing folder.

  function renameFolder(id: string) {
    const folder = folders.find(folder => folder.id === id)

    if (!folder) return

    const newName = window.prompt(
      'Rename folder',
      folder.name
    )

    if (!newName?.trim()) return

    setFolders(previous =>
      previous.map(folder =>
        folder.id === id
          ? { ...folder, name: newName.trim() }
          : folder
      )
    )

    setMenuFolder(null)
  }

  // Delete a folder and its learning materials.

  async function deleteFolder(id: string) {
    const folder = folders.find(folder => folder.id === id)

    if (!folder) return

    const confirmed = window.confirm(
      `Delete "${folder.name}" and all its learning materials?`
    )

    if (!confirmed) return

    try {
      await deleteFolderFiles(id)

      setFolders(previous =>
        previous.filter(folder => folder.id !== id)
      )

      if (activeFolder === id) {
        setActiveFolder(null)
      }

      setMenuFolder(null)

    } catch {
      window.alert('Could not delete the folder.')
    }
  }

  // Find and open the selected folder.

  const selectedFolder = folders.find(
    folder => folder.id === activeFolder
  )

  if (selectedFolder) {
    return (
      <FolderWorkspace
        key={selectedFolder.id}
        folderId={selectedFolder.id}
        folderName={selectedFolder.name}
        onBack={() => setActiveFolder(null)}
      />
    )
  }

  // Display the folder collection.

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

      {/* Create folder form */}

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

          <button
            type="submit"
            disabled={!folderName.trim()}
          >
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

      {/* Empty folder collection */}

      {folders.length === 0 && !isCreating && (
        <div className="empty-folders">

          <p>
            Your learning space is waiting for you.
          </p>

          <button
            type="button"
            onClick={() => setIsCreating(true)}
          >
            + Create your first folder
          </button>

        </div>
      )}

      {/* Folder grid */}

      <div className="folders-list">

        {folders.map(folder => (
          <div
            className="folder-item"
            key={folder.id}
          >

            {/* Folder options */}

            <div className="folder-options">

              <button
                type="button"
                className="folder-menu-button"
                aria-label={`Options for ${folder.name}`}
                aria-expanded={menuFolder === folder.id}
                onClick={() =>
                  setMenuFolder(
                    menuFolder === folder.id
                      ? null
                      : folder.id
                  )
                }
              >
                ⋯
              </button>

              {menuFolder === folder.id && (
                <div className="folder-menu">

                  <button
                    type="button"
                    onClick={() => renameFolder(folder.id)}
                  >
                    Rename
                  </button>

                  <button
                    type="button"
                    className="delete-folder-button"
                    onClick={() => deleteFolder(folder.id)}
                  >
                    Delete
                  </button>

                </div>
              )}

            </div>

            {/* White computer-style folder */}

            <button
              type="button"
              className="folder-card"
              aria-label={`Open ${folder.name}`}
              onClick={() => {
                setMenuFolder(null)
                setActiveFolder(folder.id)
              }}
            >

              <svg
                viewBox="0 0 110 90"
                className="folder-icon"
                aria-hidden="true"
              >

                <path
                  d="M8 20 Q8 12 16 12 H39 L49 23 H94 Q102 23 102 31 V74 Q102 81 94 81 H16 Q8 81 8 74Z"
                  fill="#dedede"
                  stroke="#c9c9c9"
                />

                <rect
                  x="17"
                  y="23"
                  width="76"
                  height="42"
                  rx="3"
                  fill="#fffdf9"
                  stroke="#d8d8d8"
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

              <span>{folder.name}</span>

            </button>

          </div>
        ))}

      </div>

    </section>
  )
}

export default LearningFolders