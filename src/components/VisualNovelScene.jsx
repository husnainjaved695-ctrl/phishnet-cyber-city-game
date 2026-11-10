// Visual Novel Scene Component
// Summertime Saga point-and-click presentation with expressive character busts,
// thematic nameplate, typewriter text, and interactive dialogue choices.

import { useState, useEffect } from 'react'
import CharacterPortrait from './CharacterPortrait.jsx'
import { CHARACTERS } from '../data/characters.js'
import { audio } from '../game/audio.js'

export default function VisualNovelScene({
  speaker = 'echo',
  speakerName,
  speakerRole,
  expression = 'neutral',
  text = '',
  eyebrow = '',
  leftChar = 'echo',
  leftExpression = 'neutral',
  rightChar = null,
  rightExpression = 'neutral',
  choices = null,
  onChoice,
  onContinue,
  continueLabel = 'Continue ▶',
  sound
}) {
  const [displayedText, setDisplayedText] = useState('')
  const [isDone, setIsDone] = useState(false)

  const charDef = CHARACTERS[speaker] || {
    name: speakerName || speaker,
    role: speakerRole || 'CCDU',
    themeColor: '#3df6ff'
  }

  // Typewriter effect
  useEffect(() => {
    setDisplayedText('')
    setIsDone(false)
    let i = 0
    const speed = 14
    const interval = setInterval(() => {
      i++
      setDisplayedText(text.slice(0, i))
      if (i >= text.length) {
        clearInterval(interval)
        setIsDone(true)
      }
    }, speed)
    return () => clearInterval(interval)
  }, [text])

  function handleSkipOrContinue() {
    audio.click()
    if (!isDone) {
      setDisplayedText(text)
      setIsDone(true)
    } else if (onContinue && !choices) {
      onContinue()
    }
  }

  return (
    <div className="vn-scene-overlay">
      {/* Character Busts Layer (Summertime Saga visual novel stage) */}
      <div className="vn-characters-stage">
        {/* Left Character */}
        {leftChar && (
          <div className={`vn-stage-slot stage-left ${speaker === leftChar ? 'speaking' : 'idle'}`}>
            <CharacterPortrait
              character={leftChar}
              expression={speaker === leftChar ? expression : leftExpression}
              size={460}
              glow={speaker === leftChar}
            />
          </div>
        )}

        {/* Right Character */}
        {rightChar && (
          <div className={`vn-stage-slot stage-right ${speaker === rightChar ? 'speaking' : 'idle'}`}>
            <CharacterPortrait
              character={rightChar}
              expression={speaker === rightChar ? expression : rightExpression}
              size={460}
              flip={true}
              glow={speaker === rightChar}
            />
          </div>
        )}
      </div>

      {/* Summertime Saga Style Bottom Dialogue Interface */}
      <div className="vn-dialogue-chassis" onClick={handleSkipOrContinue}>
        {/* Character Nameplate & Badge */}
        <div className="vn-nameplate" style={{ borderLeftColor: charDef.themeColor }}>
          <span className="vn-name" style={{ color: charDef.themeColor }}>
            {charDef.name}
          </span>
          <span className="vn-role">{charDef.role}</span>
          {eyebrow && <span className="vn-eyebrow">{eyebrow}</span>}
        </div>

        {/* Dialogue Speech Box */}
        <div className="vn-speech-box">
          <p className="vn-speech-text">
            {displayedText}
            {!isDone && <span className="vn-cursor">▌</span>}
          </p>
        </div>

        {/* Interactive Choices (if provided) */}
        {choices && choices.length > 0 && isDone && (
          <div className="vn-choices-tray" onClick={(e) => e.stopPropagation()}>
            {choices.map((choice, idx) => (
              <button
                key={idx}
                className="btn btn-choice"
                onClick={() => {
                  audio.click()
                  if (onChoice) onChoice(choice)
                }}
              >
                <span className="choice-arrow">◈</span> {choice.text}
              </button>
            ))}
          </div>
        )}

        {/* Advance Indicator */}
        {!choices && (
          <div className="vn-advance-prompt">
            {isDone ? (
              <span className="pulse-prompt">{continueLabel}</span>
            ) : (
              <span className="skip-prompt">Click to skip ⏩</span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
