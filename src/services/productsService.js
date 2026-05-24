const BASE_URL = 'https://fakestoreapi.com/products'

async function request(url, options = {}) {
  const response = await fetch(url, options)
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  return response.json()
}

export async function getProducts(signal) {
  return request(BASE_URL, { signal })
}

export async function getProductById(id, signal) {
  return request(`${BASE_URL}/${id}`, { signal })
}

export async function createProduct(payload) {
  return request(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

export async function removeProduct(id) {
  return request(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  })
}
