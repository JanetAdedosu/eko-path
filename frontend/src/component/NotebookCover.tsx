type NotebookCoverProps = {
  onOpen: () => void
}

/*We are telling TypeScript that our notebook component receives a function called onOpen.
When the student clicks the button:
 onClick={onOpen}
 That function runs and tells our main application to open the notebook.*/

function NotebookCover({ onOpen }: NotebookCoverProps) {
  return (
    <main className="notebook-welcome">
      <div className="notebook-cover">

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
          onClick={onOpen}
        >
          Open Notebook →
        </button>

      </div>
    </main>
  )
}

export default NotebookCover