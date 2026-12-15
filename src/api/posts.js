import axios from 'axios'

const client = axios.create({ baseURL: import.meta.env.BASE_URL, timeout: 6000 })

export async function fetchPosts({ simulateFailure = false } = {}) {
  await new Promise(resolve => setTimeout(resolve, 750))

  if (simulateFailure) throw new Error('Simulated request failure')
  const { data } = await client.get('posts.json')
  if (!Array.isArray(data)) throw new Error('Invalid post list')
  return data
}
