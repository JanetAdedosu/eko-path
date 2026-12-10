import type { ReactNode } from 'react'

type NotebookCoverProps = {
  isOpen: boolean
  onOpen: () => void
  children: ReactNode
}

function NotebookCover({
  isOpen,
  onOpen,
  children,
}: NotebookCoverProps) {

  return (
    <div className="notebook-welcome">

      <div
        className={`physical-notebook ${isOpen ? 'is-open' : ''}`}
      >

        {/* Actual topic selection page */}

        <div
          className="notebook-content"
          inert={!isOpen}
        >
          {children}
        </div>

        {/* Rotating notebook cover */}

        <div
          className="rotating-cover"
          inert={isOpen}
        >

          {/* Front side */}

          <div className="notebook-cover cover-front">

            <div
              className="notebook-strap"
              aria-hidden="true"
            />

            <img
              src="/images/Bold Yoruba E with Grave Accent and Underdot.png"
              alt="Ẹ̀kọ́ Path logo"
              className="cover-logo"
            />

            <h1>eko path</h1>

            <p className="cover-tagline">
              Learning that adapts to you
            </p>

            <div className="cover-gold-line" />

            <button
              type="button"
              className="open-notebook-button"
              onClick={onOpen}
            >
              Open Notebook →
            </button>

          </div>

          {/* Inside of the cover */}

          <div
            className="cover-back"
            aria-hidden="true"
          />

        </div>

      </div>

    </div>
  )
}

export default NotebookCover