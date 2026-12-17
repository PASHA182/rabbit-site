import { useState } from 'react'
import './FeedingCalculator.css'

export default function FeedingCalculator() {
  const [weight, setWeight] = useState('2')
  const [age, setAge] = useState('adult')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [animationKey, setAnimationKey] = useState(0)

  function calculate(event) {
    event.preventDefault()
    const kilograms = Number(weight.replace(',', '.'))

    if (!weight.trim() || !Number.isFinite(kilograms) || kilograms < 0.3 || kilograms > 12) {
      setError('Введите вес от 0,3 до 12 кг — и посчитаем.')
      setResult(null)
      return
    }

    const young = age === 'young'
    setError('')
    setResult({
      hay: 'без ограничений',
      pellets: Math.round(kilograms * (young ? 50 : 25)),
      vegetables: Math.round(kilograms * 100),
      young,
    })
    setAnimationKey((value) => value + 1)
  }

  return (
    <div className="calculator glass-card">
      <form className="calculator-form" onSubmit={calculate} noValidate>
        <label className="calculator-field">
          <span>Вес кролика, кг</span>
          <input
            className="field"
            type="number"
            min="0.3"
            max="12"
            step="0.1"
            value={weight}
            onChange={(event) => setWeight(event.target.value)}
          />
        </label>
        <label className="calculator-field">
          <span>Возраст</span>
          <select className="field" value={age} onChange={(event) => setAge(event.target.value)}>
            <option value="adult">взрослый</option>
            <option value="young">до 6 месяцев</option>
          </select>
        </label>
        <button className="neon-button calculator-button" type="submit">Посчитать</button>
      </form>

      {error && <p className="calculator-error" role="alert">{error}</p>}

      {result && (
        <div className="calculator-result" key={animationKey} aria-live="polite">
          <div className="calculator-result-item">
            <span aria-hidden="true">🌾</span>
            <div><strong>Сено</strong><small>{result.hay}, всегда в доступе</small></div>
          </div>
          <div className="calculator-result-item">
            <span aria-hidden="true">🟤</span>
            <div><strong>Гранулы</strong><small>≈ {result.pellets} г в день{result.young ? ' (молодой кролик)' : ''}</small></div>
          </div>
          <div className="calculator-result-item">
            <span aria-hidden="true">🥕</span>
            <div><strong>Овощи</strong><small>≈ {result.vegetables} г в день</small></div>
          </div>
        </div>
      )}

      <p className="calculator-note">Цифры ориентировочные. По вопросам здоровья обратитесь к ветеринару.</p>
    </div>
  )
}
