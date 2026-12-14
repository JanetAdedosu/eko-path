import './FolderWorkspace.css'

type FolderWorkspaceProps = {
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
  folderName,
  onBack,
}: FolderWorkspaceProps) {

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

            <p>0 items</p>
          </div>
        ))}

      </div>

      <div className="folder-upload-area">

        <span className="upload-icon">↑</span>

        <h4>Upload learning materials</h4>

        <p>PDFs, documents and images</p>

        <button type="button" disabled>
          Upload files
        </button>

      </div>

    </section>
  )
}

export default FolderWorkspace