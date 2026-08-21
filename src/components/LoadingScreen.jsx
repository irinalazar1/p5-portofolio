import { useState } from 'react'
import mask from '../assets/mask.png'
import GlitchBox from './GlitchBox'

const SCREENS = [
  {
    title: 'WELCOME...',
    body: 'This is a portfolio of my work, projects, and experience as an aspiring AI / Data / Software Engineer. Would you like to enter?',
  },
  {
    title: 'DESIGN NOTE',
    body: 'Persona 5 is my favorite game, and its bold, unapologetic UI design shaped how I wanted to present my own work. Continue?',
  },
  {
    title: 'ACCESS REQUESTED',
    body: "You're about to enter the full Persona 5 experience — sharp angles, bold color, zero subtlety included. Do you accept?",
  },
]

function LoadingScreen({ onEnter }) {
  const [screenIndex, setScreenIndex] = useState(0)
  const [glitching, setGlitching] = useState(false)

  const current = SCREENS[screenIndex]

  const handleYes = () => {
    if (screenIndex < SCREENS.length - 1) {
      setScreenIndex(screenIndex + 1)
    } else {
      onEnter()
    }
  }

    const handleNo = () => {
    setGlitching(true)
    setTimeout(() => setGlitching(false), 1800)
    }

  return (
    <div className="loading-screen">
    <GlitchBox active={glitching} stripCount={12}>
      <img src={mask} alt="" className="loading-mask" />
      <h1
        className={`arsenal-bold loading-title ${glitching ? 'glitch' : ''}`}
        data-text={current.title}
        >
        {current.title}
      </h1>
      <p className="arsenal-regular loading-body">{current.body}</p>
        <div className="loading-options">
        <button className="loading-option" onClick={handleYes}>
            Yes
        </button>
        <button className="loading-option" onClick={handleNo}>
            No
        </button>
        </div>
    </GlitchBox>
    </div>
  )
}

export default LoadingScreen