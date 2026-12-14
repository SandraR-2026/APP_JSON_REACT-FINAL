import { useState } from 'react'
import '../styles/PostForm.css'

function PostForm({ onSubmit, editingPost = null, onCancelEdit, isSubmitting = false }) {
  const [title, setTitle] = useState(editingPost?.title || '')
  const [body, setBody] = useState(editingPost?.body || '')
  const [errors, setErrors] = useState({ title: '', body: '' })

  function handleTitleChange(event) {
    setTitle(event.target.value)
    if (errors.title) {
      setErrors((prev) => ({ ...prev, title: '' }))
    }
  }

  function handleBodyChange(event) {
    setBody(event.target.value)
    if (errors.body) {
      setErrors((prev) => ({ ...prev, body: '' }))
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const trimmedTitle = title.trim()
    const trimmedBody = body.trim()
    const nextErrors = {
      title: trimmedTitle ? '' : 'El título es obligatorio.',
      body: trimmedBody ? '' : 'El contenido es obligatorio.',
    }

    if (nextErrors.title || nextErrors.body) {
      setErrors(nextErrors)
      return
    }

    setErrors({ title: '', body: '' })
    if (onSubmit) {
      const result = await onSubmit({ title: trimmedTitle, body: trimmedBody })
      if (result === false) return
    }
    if (!editingPost) {
      setTitle('')
      setBody('')
    }
  }

  const submitLabel = editingPost
    ? isSubmitting
      ? 'Guardando...'
      : 'Guardar cambios'
    : isSubmitting
      ? 'Publicando...'
      : 'Publicar'

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <h2 className="post-form__title">
        {editingPost ? 'Editar publicación' : 'Nueva publicación'}
      </h2>

      <div className="post-form__field">
        <label htmlFor="post-title" className="post-form__label">
          Título
        </label>
        <input
          id="post-title"
          type="text"
          className={`post-form__input ${errors.title ? 'post-form__input--error' : ''}`}
          value={title}
          onChange={handleTitleChange}
          placeholder="Escribe el título"
        />
        {errors.title && (
          <span className="post-form__error" role="alert">
            {errors.title}
          </span>
        )}
      </div>

      <div className="post-form__field">
        <label htmlFor="post-body" className="post-form__label">
          Contenido
        </label>
        <textarea
          id="post-body"
          rows={4}
          className={`post-form__textarea ${errors.body ? 'post-form__input--error' : ''}`}
          value={body}
          onChange={handleBodyChange}
          placeholder="Escribe el contenido"
        />
        {errors.body && (
          <span className="post-form__error" role="alert">
            {errors.body}
          </span>
        )}
      </div>

      <div className="post-form__actions">
        <button type="submit" className="post-form__submit" disabled={isSubmitting}>
          {submitLabel}
        </button>
        {editingPost && onCancelEdit && (
          <button
            type="button"
            className="post-form__cancel"
            onClick={onCancelEdit}
            disabled={isSubmitting}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}

export default PostForm
