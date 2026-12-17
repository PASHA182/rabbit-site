import { useEffect, useRef, useState } from 'react'
import { addRabbit } from '../../api/rabbits.js'
import './AddRabbitForm.css'

const ALLOWED_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'gif']
const MAX_SIZE = 3 * 1024 * 1024

export default function AddRabbitForm({ clientId, onAdded }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [photo, setPhoto] = useState(null)
  const [preview, setPreview] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState({ text: '', error: false })
  const formRef = useRef(null)
  const fileRef = useRef(null)

  useEffect(() => {
    if (!photo) {
      setPreview('')
      return undefined
    }
    const url = URL.createObjectURL(photo)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [photo])

  function validate() {
    const cleanName = name.trim()
    if (!cleanName || cleanName.length > 30) return 'Имя: от 1 до 30 символов'
    if (description.trim().length > 200) return 'Описание: до 200 символов'
    if (photo) {
      const extension = photo.name.split('.').pop()?.toLowerCase()
      if (!ALLOWED_EXTENSIONS.includes(extension)) return 'Фото: только jpg, jpeg, png, webp или gif'
      if (photo.size > MAX_SIZE) return 'Фото больше 3 МБ'
    }
    return ''
  }

  async function submit(event) {
    event.preventDefault()
    const problem = validate()
    if (problem) {
      setMessage({ text: problem, error: true })
      return
    }

    const formData = new FormData()
    formData.append('name', name.trim())
    formData.append('description', description.trim())
    if (photo) formData.append('photo', photo)

    setSubmitting(true)
    setMessage({ text: '', error: false })
    try {
      await addRabbit(clientId, formData)
      setMessage({ text: 'Кролик добавлен 🎉', error: false })
      setName('')
      setDescription('')
      setPhoto(null)
      if (fileRef.current) fileRef.current.value = ''
      formRef.current?.reset()
      onAdded()
    } catch (error) {
      setMessage({ text: `Не получилось добавить: ${error.message}`, error: true })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="add-rabbit glass-card" ref={formRef} onSubmit={submit} noValidate>
      <h3 className="add-rabbit-title">Добавь своего кролика</h3>

      <label className="add-rabbit-field">
        <span>Имя</span>
        <input
          className="field"
          type="text"
          maxLength={30}
          value={name}
          placeholder="Например, Пушок"
          onChange={(event) => setName(event.target.value)}
        />
      </label>

      <label className="add-rabbit-field">
        <span>Пара слов о нём</span>
        <input
          className="field"
          type="text"
          maxLength={200}
          value={description}
          placeholder="Любит сено и подушки"
          onChange={(event) => setDescription(event.target.value)}
        />
      </label>

      <label className="add-rabbit-field">
        <span>Фото (необязательно)</span>
        <input
          className="field add-rabbit-file"
          ref={fileRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp,.gif"
          onChange={(event) => setPhoto(event.target.files?.[0] ?? null)}
        />
      </label>

      {preview && (
        <div className="add-rabbit-preview">
          <img src={preview} alt="Предпросмотр выбранного фото" />
        </div>
      )}

      <button className="neon-button add-rabbit-submit" type="submit" disabled={submitting}>
        {submitting ? 'Отправляем…' : 'Добавить кролика'}
      </button>

      {message.text && (
        <p className={`add-rabbit-message${message.error ? ' is-error' : ''}`} role="status">
          {message.text}
        </p>
      )}
    </form>
  )
}
