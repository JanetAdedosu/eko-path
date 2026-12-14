import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'
import LearningWorkspace from './component/LearningWorkspace'
import NotebookCover from './component/NotebookCover'


function App() {
  const [topic, setTopic] = useState('')
  const [activeTopic, setActiveTopic] = useState<string | null>(null)

  const [isNotebookOpen, setIsNotebookOpen] = useState(false)
  // What does this mean?
  // isNotebookOpen tells React whether the notebook is open.
  // setIsNotebookOpen allows us to change its status.
  // false means the notebook is initially closed.
  // Think of it like a light switch. false is off, and true is on.

  function handleStartLearning() {
    const selectedTopic = topic.trim()
    if (!selectedTopic) return

  setActiveTopic(selectedTopic)
}
// if (!isNotebookOpen) {
//   return (
//     <NotebookCover
//       onOpen={() => setIsNotebookOpen(true)}
//     />
//   )
// }
/*When the application starts, isNotebookOpen is false.

React displays NotebookCover.

When the student clicks Open Notebook, setIsNotebookOpen(true) runs. React renders the application again, skips the closed notebook condition and displays our existing homepage.*/
//     if (activeTopic !== null) {
//   return (
//     <div className="app">
//       <LearningWorkspace
//         topic={activeTopic}
//         onBack={() => setActiveTopic(null)}
//       />
//     </div>
//   )
// }
    

  //   if (!selectedTopic) return

  //   setActiveTopic(selectedTopic)

  //   // // Temporary action until we build the learning workspace.
  //   // alert(`Olùkọ́ will help you understand ${selectedTopic}.`)
  // }

  return (
  <NotebookCover
    isOpen={isNotebookOpen}
    onOpen={() => setIsNotebookOpen(true)}
    onClose={() => setIsNotebookOpen(false)}
  >
    <div className="opened-notebook">
      <button
  type="button"
  className="mobile-close-notebook"
  onClick={() => setIsNotebookOpen(false)}
>
  ← Close notebook
</button>
      <div className="notebook-rings" aria-hidden="true">
          {Array.from({ length: 14 }, (_, index) => (
          <span className="binding-ring" key={index} />
          ))}
      </div>

      <div className="notebook-bookmark" aria-hidden="true" />


      <header className="header">
        <div className="brand">
          <img
            src="/images/eko path.PNG"
            alt="Ẹ̀kọ́ Path logo"
            className="brand-logo"
          />
          <span className="brand-name"> eko path</span>
        </div>

        <span className="header-caption">
          Learning that adapts to you
        </span>
      </header>

      {activeTopic !== null ? (

          <LearningWorkspace
            topic={activeTopic}
            onBack={() => setActiveTopic(null)}
          />

        ) : (

      


      <main className="hero">
        <p className="eyebrow">YOUR SPACE TO UNDERSTAND</p>

        <h1>
          What would you like to
          <span> understand today?</span>
        </h1>

        <p className="description">
          No perfect prompts.Just begin.
        </p>

        <form
          className="topic-form"
          onSubmit={(event) => {
            event.preventDefault()
            handleStartLearning()
          }}
        >
          <label htmlFor="topic" className="sr-only">
            Topic you want to learn
          </label>

          <input
            id="topic"
            type="text"
            placeholder="e.g. Taylor series, Newton's laws, Python basics..."
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
          />

          <button type="submit" disabled={!topic.trim()}>
            Start learning <span aria-hidden="true">→</span>
          </button>
        </form>

        <p className="helper-text">
          Your learning journey begins with one topic.
        </p>
      </main>
        )}
    </div>
    </NotebookCover>
  )
}

export default App