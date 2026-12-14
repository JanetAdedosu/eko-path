
import { useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import LearningFolders from './LearningFolders'

type NotebookCoverProps = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
  children: ReactNode
}

const notebookColors = [
  { name: 'Classic Cream', value: '#F3E9D2' },
  { name: 'Ocean Blue', value: '#C5DAF5' },
  { name: 'Sage Green', value: '#C8D9CA' },
  { name: 'Soft Lavender', value: '#DCD2F0' },
  { name: 'Rose Pink', value: '#F2D1DC' },
  { name: 'Sand Beige', value: '#DCC5AB' },
  { name: 'Sky Blue', value: '#B6E0F5' },
  { name: 'Pearl White', value: '#FAFAFA' },
  { name: 'Butter Yellow', value: '#F7E5A5' },
]

function NotebookCover({
  isOpen,
  onOpen,
  onClose,
  
  children,
}: NotebookCoverProps) {

  const [coverColor, setCoverColor] = useState(() => {
    const savedColor = localStorage.getItem('notebookColor')

    return notebookColors.some(color => color.value === savedColor)
      ? savedColor!
      : '#F3E9D2'
  })

  const [showColors, setShowColors] = useState(false)
//   // React will now remember which page the mobile student is viewing
// - cover means the left page.
// - learning means the right page.
  const [mobilePage, setMobilePage] = useState<'cover' | 'learning'>('learning')

  useEffect(() => {
    localStorage.setItem('notebookColor', coverColor)
  }, [coverColor])

  return (
    <div
  className="notebook-welcome"
  style={{ '--notebook-color': coverColor } as React.CSSProperties}
>
      <div
      // updating physical notebook
        className={`physical-notebook ${isOpen ? 'is-open' : ''} mobile-page-${mobilePage}`}
      >

        {/* Actual topic selection page */}

       {isOpen && (
  <button
    type="button"
    className="mobile-notebook-tab"
    aria-label={
      mobilePage === 'learning'
        ? 'Show inside cover'
        : 'Show learning page'
    }
    onClick={() =>
      setMobilePage(
        mobilePage === 'learning' ? 'cover' : 'learning'
      )
    }
  >
    {mobilePage === 'learning'
      ? '‹ Inside cover'
      : 'Learning page ›'}
  </button>
)}
{isOpen && (
  <button
    type="button"
    className="mobile-notebook-tab"
    aria-label={
      mobilePage === 'learning'
        ? 'Show inside cover'
        : 'Show learning page'
    }
    onClick={() =>
      setMobilePage(
        mobilePage === 'learning' ? 'cover' : 'learning'
      )
    }
  >
    {mobilePage === 'learning'
      ? '‹ Inside cover'
      : 'Learning page ›'}
  </button>
)}

{/* <div
  className="notebook-content"
  inert={!isOpen}
>
  {children}

  <button
    type="button"
    className="mobile-close-notebook"
    onClick={onClose}
  >
    ← Close notebook
  </button>
</div> */}
<div
  className="notebook-content"
  inert={!isOpen}
>
  {children}
</div>

{/* Rotating notebook cover */}

        <div className="rotating-cover">

          {/* Front side */}

          <div
            className="notebook-cover cover-front"
            style={{ backgroundColor: coverColor }}
            inert={isOpen}
          >

            <div
              className="notebook-strap"
              aria-hidden="true"
            />

            {/* Notebook personalisation */}

            <div className="notebook-personalisation">

              <button
                type="button"
                className="palette-button"
                aria-label="Personalise notebook colour"
                aria-expanded={showColors}
                onClick={() => setShowColors(!showColors)}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 1.5-3.3 2 2 0 0 1 1.5-3.2H18a3 3 0 0 0 3-3C21 6.8 17 3 12 3Z" />
                  <circle cx="7.5" cy="11" r="1" />
                  <circle cx="10" cy="7" r="1" />
                  <circle cx="15" cy="7" r="1" />
                  <circle cx="18" cy="11" r="1" />
                </svg>
              </button>

              {showColors && (
                <div className="notebook-color-picker">

                  <p>Make it yours</p>

                  <div className="notebook-color-grid">

                    {notebookColors.map((color) => (
                      <button
                        key={color.value}
                        type="button"
                        title={color.name}
                        aria-label={color.name}
                        aria-pressed={coverColor === color.value}
                        className={`notebook-color-option ${
                          coverColor === color.value
                            ? 'selected'
                            : ''
                        }`}
                        style={{ backgroundColor: color.value }}
                        onClick={() => setCoverColor(color.value)}
                      >
                        {coverColor === color.value && '✓'}
                      </button>
                    ))}

                  </div>

                  <button
                    type="button"
                    className="color-done-button"
                    onClick={() => setShowColors(false)}
                  >
                    Done
                  </button>

                </div>
              )}

            </div>

            <img
              src="/images/eko path.PNG"
              alt="Eko Path logo"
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
              onClick={() => {
                setShowColors(false)
                setMobilePage('learning')
                onOpen()
              }}
            >
              Open Notebook →
            </button>

          </div>

          {/* Inside of the cover */}

          {/* <div
            className="cover-back"
            aria-hidden="true"
          /> */}

<div
  className="cover-back"
  inert={!isOpen}
>
  <div className="inside-cover-content">

    <button
      type="button"
      className="close-notebook-button"
      onClick={onClose}
    >
      ← Close notebook
    </button>

    <div className="learning-philosophy">

      <h2>Your learning journey</h2>

      <p className="journey-tagline">
        Your pace. Your path.
      </p>

      <div className="learning-principle">
        <span>01</span>
        <div>
          <h3>Understand</h3>
          <p>Learn the why, not just the what.</p>
        </div>
      </div>

      <div className="learning-principle">
        <span>02</span>
        <div>
          <h3>Remember</h3>
          <p>Turn understanding into lasting knowledge.</p>
        </div>
      </div>

      <div className="learning-principle">
        <span>03</span>
        <div>
          <h3>Adapt</h3>
          <p>Learning that follows your needs, not a fixed path.</p>
        </div>
      </div>

      <LearningFolders />

      <p className="inside-cover-footer">
        Every mind learns differently.
      </p>

    </div>

  </div>
</div>


        </div>

      </div>

    </div>
  )
}

export default NotebookCover
