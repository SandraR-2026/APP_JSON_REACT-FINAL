import { useEffect, useState } from 'react'
import Message from '../components/Message'
import PostForm from '../components/PostForm'
import { createPost, deletePost, getPosts, updatePost } from '../services/api'
import '../styles/Posts.css'

function Posts() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [editingPost, setEditingPost] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [feedback, setFeedback] = useState(null)

  useEffect(() => {
    let isCancelled = false

    async function fetchPosts() {
      try {
        setLoading(true)
        setError('')
        const data = await getPosts()
        if (!isCancelled) {
          setPosts(data)
        }
      } catch (err) {
        if (!isCancelled) {
          setError(err.message || 'No se pudieron cargar las publicaciones.')
        }
      } finally {
        if (!isCancelled) {
          setLoading(false)
        }
      }
    }

    fetchPosts()

    return () => {
      isCancelled = true
    }
  }, [])

  async function handleSubmitPost(postData) {
    try {
      setSubmitting(true)
      setFeedback(null)

      if (editingPost) {
        const updatedPost = editingPost.isLocal
          ? { ...editingPost, ...postData }
          : {
              ...editingPost,
              ...(await updatePost(editingPost.id, {
                id: editingPost.id,
                userId: editingPost.userId ?? 1,
                ...postData,
              })),
            }

        setPosts((prev) =>
          prev.map((post) => (post.id === editingPost.id ? updatedPost : post))
        )
        setEditingPost(null)
        setFeedback({
          type: 'success',
          text: 'Publicación actualizada correctamente.',
        })
        return true
      }

      const createdPost = await createPost(postData)
      setPosts((prev) => {
        const hasDuplicateId = prev.some((post) => post.id === createdPost.id)
        const postToAdd = {
          ...createdPost,
          id: hasDuplicateId ? Date.now() : createdPost.id,
          isLocal: true,
        }
        return [postToAdd, ...prev]
      })
      setFeedback({
        type: 'success',
        text: 'Publicación creada correctamente.',
      })
      return true
    } catch (err) {
      setFeedback({
        type: 'error',
        text:
          err.message ||
          (editingPost
            ? 'No se pudo actualizar la publicación.'
            : 'No se pudo crear la publicación.'),
      })
      return false
    } finally {
      setSubmitting(false)
    }
  }

  function handleEditClick(post) {
    setEditingPost(post)
    setFeedback(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleCancelEdit() {
    setEditingPost(null)
  }

  async function handleDeleteClick(post) {
    const confirmed = window.confirm(
      `¿Estás seguro de que deseas eliminar la publicación "${post.title}"?`
    )
    if (!confirmed) return

    try {
      setDeletingId(post.id)
      setFeedback(null)
      await deletePost(post.id)
      setPosts((prev) => prev.filter((item) => item.id !== post.id))
      if (editingPost?.id === post.id) {
        setEditingPost(null)
      }
      setFeedback({
        type: 'success',
        text: 'Publicación eliminada correctamente.',
      })
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'No se pudo eliminar la publicación.',
      })
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <section className="posts">
      <h1 className="posts__title">Publicaciones</h1>

      <PostForm
        key={editingPost ? editingPost.id : 'new'}
        onSubmit={handleSubmitPost}
        editingPost={editingPost}
        onCancelEdit={handleCancelEdit}
        isSubmitting={submitting}
      />

      {feedback && <Message type={feedback.type}>{feedback.text}</Message>}

      {loading && <p className="posts__status">Cargando publicaciones...</p>}

      {!loading && error && (
        <Message type="error">No se pudieron cargar las publicaciones: {error}</Message>
      )}

      {!loading && !error && posts.length === 0 && (
        <Message type="info">No hay publicaciones disponibles.</Message>
      )}

      {!loading && !error && posts.length > 0 && (
        <ul className="posts__list">
          {posts.map((post) => (
            <li key={post.id} className="posts__card">
              <h2 className="posts__card-title">{post.title}</h2>
              <p className="posts__card-body">{post.body}</p>
              <div className="posts__card-actions">
                <button
                  type="button"
                  className="posts__edit-button"
                  onClick={() => handleEditClick(post)}
                  disabled={deletingId === post.id}
                >
                  Editar
                </button>
                <button
                  type="button"
                  className="posts__delete-button"
                  onClick={() => handleDeleteClick(post)}
                  disabled={deletingId === post.id}
                >
                  {deletingId === post.id ? 'Eliminando...' : 'Eliminar'}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Posts
