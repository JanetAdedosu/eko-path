import { useState } from 'react'
// we use useState to create a state variable that will hold the topic the student wants to learn about. We also use it to create a state variable that will track whether the notebook is open or closed.
type NotebookCoverProps = {
  onOpen: () => void
}

/*We are telling TypeScript that our notebook component receives a function called onOpen.
When the student clicks the button:
 onClick={onOpen}
 That function runs and tells our main application to open the notebook.*/

function NotebookCover({ onOpen }: NotebookCoverProps) {
  const [isOpening, setIsOpening] = useState(false)

function handleOpenNotebook() {
  setIsOpening(true)
}
  return (
    <main className="notebook-welcome">
  <div className="notebook-animation-stage">

    <div
      className="notebook-underpage"
      aria-hidden="true"
    />

    <div
      className={`notebook-cover ${isOpening ? 'is-opening' : ''}`}
      onAnimationEnd={(event) => {
        if (
          event.target === event.currentTarget &&
          event.animationName === 'openNotebook'
        ) {
          onOpen()
        }
      }}
    >

        <div className="notebook-strap" aria-hidden="true" />

        <img
          src="/images/eko-logo-blue.png"
          alt="Ẹ̀kọ́ Path logo"
          className="cover-logo"
        />

        <h1>ẹ̀kọ́ Path</h1>

        <p className="cover-tagline">
          Learning made intuitive.
        </p>

        <div className="cover-gold-line" />

        <button
          type="button"
          className="open-notebook-button"
          onClick={handleOpenNotebook}
          disabled={isOpening}
        >
          Open Notebook →
        </button>

      </div>
      </div>
    </main>
    
  )
}

export default NotebookCover