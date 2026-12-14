const BASE_URL = 'https://jsonplaceholder.typicode.com'

/**
 * Ejecuta una petición contra la API de JSONPlaceholder y devuelve el JSON parseado.
 */
async function request(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, options)
  if (!response.ok) {
    throw new Error(`Error en la petición (${response.status})`)
  }
  return response.json()
}

/**
 * Obtiene la lista de usuarios desde GET /users.
 */
export function getUsers() {
  return request('/users')
}

/**
 * Obtiene un usuario por su id desde GET /users/{userId}.
 */
export function getUserById(userId) {
  return request(`/users/${encodeURIComponent(userId)}`)
}

/**
 * Obtiene todas las publicaciones desde GET /posts.
 */
export function getPosts() {
  return request('/posts')
}

/**
 * Obtiene las publicaciones filtradas por usuario desde GET /posts?userId={userId}.
 */
export function getUserPosts(userId) {
  return request(`/posts?userId=${encodeURIComponent(userId)}`)
}

/**
 * Crea una nueva publicación mediante POST /posts.
 */
export function createPost(postData) {
  return request('/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
    },
    body: JSON.stringify({
      userId: 1,
      ...postData,
    }),
  })
}

/**
 * Actualiza una publicación existente mediante PUT /posts/{postId}.
 */
export function updatePost(postId, postData) {
  return request(`/posts/${encodeURIComponent(postId)}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
    },
    body: JSON.stringify(postData),
  })
}

/**
 * Elimina una publicación mediante DELETE /posts/{postId}.
 */
export function deletePost(postId) {
  return request(`/posts/${encodeURIComponent(postId)}`, {
    method: 'DELETE',
  })
}
