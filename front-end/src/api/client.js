const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

function extractMessage(data) {
    if (!data) return null
    if (data.detail) return data.detail;
    return Object.entries(data)
        .map(([field, messages]) => `${field}:${[].concat(messages).join(' ')}`)
        .join('\n')
}

export async function apiRequest(path, { method = 'GET', body, token } = {}) {
    const response = await fetch(`${API_URL}${path}`, {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...(token &&{Authorization:`Bearer ${token}`})
        },
        body:body?JSON.stringify(body):undefined
    })

    let data = null
    try {
        const text = await response.text();
        data = text ? JSON.parse(text) : null;
    } catch {
        data=null
    }

    if (!response.ok) {
        const error = new Error(extractMessage(data) || 'something went wrong');
        error.status = response.status;
        throw error
    }
    return data
}