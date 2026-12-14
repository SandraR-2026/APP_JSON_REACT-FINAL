import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Message from '../components/Message'
import { getUserById, getUserPosts } from '../services/api'
import '../styles/UserDetail.css'

function UserDetail() {
  const { id } = useParams()
  const [posts, setPosts] = useState([])
  const [userName, setUserName] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isCancelled = false

    async function fetchUserDetail() {
      try {
        setLoading(true)
        setError('')
        setUserName('')

        const [postsResult, userResult] = await Promise.allSettled([
          getUserPosts(id),
          getUserById(id),
        ])

        if (isCancelled) return

        if (userResult.status === 'fulfilled' && userResult.value?.name) {
          setUserName(userResult.value.name)
        }

        if (postsResult.status === 'rejected') {
          setError(
            postsResult.reason?.message || 'No se pudieron cargar las publicaciones del usuario.'
          )
          setPosts([])
        } else {
          setPosts(postsResult.value)
        }
      } finally {
        if (!isCancelled) {
          setLoading(false)
        }
      }
    }

    fetchUserDetail()

    return () => {
      isCancelled = true
    }
  }, [id])

  const title = userName ? `Publicaciones de ${userName}` : `Publicaciones del usuario #${id}`

  return (
    <section className="user-detail">
      <h1 className="user-detail__title">{title}</h1>

      {loading && <p className="user-detail__status">Cargando publicaciones del usuario...</p>}

      {!loading && error && (
        <Message type="error">No se pudieron cargar las publicaciones: {error}</Message>
      )}

      {!loading && !error && posts.length === 0 && (
        <Message type="info">Este usuario aún no tiene publicaciones disponibles.</Message>
      )}

      {!loading && !error && posts.length > 0 && (
        <ul className="user-detail__list">
          {posts.map((post) => (
            <li key={post.id} className="user-detail__card">
              <h2 className="user-detail__card-title">{post.title}</h2>
              <p className="user-detail__card-body">{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default UserDetail
