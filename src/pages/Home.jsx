import { Link } from 'react-router-dom'
import '../styles/Home.css'

function Home() {
  return (
    <section className="home">
      <h1 className="home__title">Gestión de Usuarios y Publicaciones</h1>
      <p className="home__description">
        Explora la lista de usuarios registrados, consulta sus publicaciones por perfil y administra
        publicaciones consumiendo la API pública de JSONPlaceholder.
      </p>
      <div className="home__actions">
        <Link to="/usuarios" className="home__button home__button--primary">
          Ver usuarios
        </Link>
        <Link to="/publicaciones" className="home__button home__button--secondary">
          Ver publicaciones
        </Link>
      </div>
    </section>
  )
}

export default Home
