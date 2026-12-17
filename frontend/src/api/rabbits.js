async function readError(response) {
  try {
    const body = await response.json()
    if (typeof body.detail === 'string') return body.detail
    if (Array.isArray(body.detail)) {
      return body.detail.map((item) => item.msg ?? 'Неверные данные').join('; ')
    }
  } catch {
    // Ответ не JSON — покажем общее сообщение.
  }
  return 'Не удалось связаться с сервером. Попробуйте ещё раз.'
}

async function request(path, clientId, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: {
      'X-Client-Id': clientId,
      ...options.headers,
    },
  })
  if (!response.ok) throw new Error(await readError(response))
  return response.json()
}

export function fetchRabbits(clientId) {
  return request('/api/rabbits', clientId)
}

export function toggleLike(clientId, rabbitId) {
  return request(`/api/rabbits/${rabbitId}/like`, clientId, { method: 'POST' })
}

export function addRabbit(clientId, formData) {
  return request('/api/rabbits', clientId, { method: 'POST', body: formData })
}
