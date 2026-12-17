import { useState } from 'react'
import { quizQuestions, quizResults } from '../../data/quiz.js'
import './Quiz.css'

function pickWinner(scores) {
  const maximum = Math.max(...Object.values(scores))
  const leaders = Object.entries(scores)
    .filter(([, value]) => value === maximum)
    .map(([key]) => key)
  return leaders[Math.floor(Math.random() * leaders.length)]
}

function QuizResult({ resultKey, onRestart }) {
  const [broken, setBroken] = useState(false)
  const result = quizResults[resultKey]

  return (
    <div className="quiz-result" key={resultKey}>
      <p className="quiz-result-title">{result.emoji} Ты {result.title}</p>
      <div className="quiz-result-media">
        {broken ? (
          <span className="quiz-result-fallback" aria-hidden="true">{result.emoji}</span>
        ) : (
          <img src={result.img} alt="" onError={() => setBroken(true)} />
        )}
      </div>
      <button className="neon-button" type="button" onClick={onRestart}>Пройти ещё раз</button>
    </div>
  )
}

export default function Quiz() {
  const [step, setStep] = useState(0)
  const [scores, setScores] = useState({})
  const [winner, setWinner] = useState(null)

  function answer(keys) {
    const next = { ...scores }
    keys.forEach((key) => {
      next[key] = (next[key] ?? 0) + 1
    })
    setScores(next)

    if (step + 1 === quizQuestions.length) {
      setWinner(pickWinner(next))
      return
    }
    setStep(step + 1)
  }

  function restart() {
    setStep(0)
    setScores({})
    setWinner(null)
  }

  const question = quizQuestions[step]

  return (
    <div className="quiz glass-card">
      {winner ? (
        <QuizResult resultKey={winner} onRestart={restart} />
      ) : (
        <>
          <div className="quiz-progress" aria-hidden="true">
            <div className="quiz-progress-fill" style={{ width: `${(step / quizQuestions.length) * 100}%` }} />
          </div>
          <div className="quiz-question" key={step}>
            <p className="quiz-counter">Вопрос {step + 1} из {quizQuestions.length}</p>
            <h3 className="quiz-question-text">{question.question}</h3>
            <div className="quiz-options">
              {question.answers.map((option, index) => (
                <button
                  className="neon-button quiz-option"
                  type="button"
                  key={index}
                  onClick={() => answer(option.keys)}
                >
                  {option.text}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
