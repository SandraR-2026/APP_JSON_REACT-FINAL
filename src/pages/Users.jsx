import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Message from '../components/Message'
import { getUsers } from '../services/api'
import '../styles/Users.css'

function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isCancelled = false

    async function fetchUsers() {
      try {
        setLoading(true)
        setError('')
        const data = await getUsers()
        if (!isCancelled) {
          setUsers(data)
        }
      } catch (err) {
        if (!isCancelled) {
          setError(err.message || 'No se pudieron cargar los usuarios.')
        }
      } finally {
        if (!isCancelled) {
          setLoading(false)
        }
      }
    }

    fetchUsers()

    return () => {
      isCancelled = true
    }
  }, [])

  return (
    <section className="users">
      <h1 className="users__title">Usuarios</h1>

      {loading && <p className="users__status">Cargando usuarios...</p>}

      {!loading && error && (
        <Message type="error">No se pudieron cargar los usuarios: {error}</Message>
      )}

      {!loading && !error && users.length === 0 && (
        <Message type="info">No hay usuarios disponibles.</Message>
      )}

      {!loading && !error && users.length > 0 && (
        <ul className="users__grid">
          {users.map((user) => (
            <li key={user.id} className="users__card">
              <h2 className="users__name">{user.name}</h2>
              <p className="users__info">
                <strong>Correo:</strong> {user.email}
              </p>
              <p className="users__info">
                <strong>Empresa:</strong> {user.company?.name || 'Sin empresa'}
              </p>
              <Link to={`/usuarios/${user.id}`} className="users__button">
                Ver publicaciones
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Users
