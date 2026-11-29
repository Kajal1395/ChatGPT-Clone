const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

function extractMessage(data) {
  if (!data) return null;
  if (data.detail) return data.detail;
  return Object.entries(data)
    .map(([field, messages]) => `${field}:${[].concat(messages).join(" ")}`)
    .join("\n");
}

async function buildError(response) {
  let data = null;
  try {
    const text = await response.text();
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }
  const error = new Error(extractMessage(data) || "Something went wrong");
  error.status = response.status;
  return error;
}

function buildHeaders(token) {
  return {
    "Content-type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}

export async function apiRequest(path, { method = "GET", body, token } = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: buildHeaders(token),
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    throw await buildError(response);
  }
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    throw new Error('The server sent an unexpected response. Check the API URL.');
  }
}

export async function streamRequest(path, { body, token, onToken,signal }) {
    const response = await fetch(`${API_URL}${path}`, {
        method: 'POST',
        headers: buildHeaders(token),
        body: JSON.stringify(body),
        signal,
    });
    if (!response.ok) throw await buildError(response);
    const reader = response.body.getReader()
    const decoder = new TextDecoder();
    let buffer = '';
    while (true) {
        const { done, value } = await reader.read()
        if (done) break
        
        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n')
        buffer = events.pop()
        for (const event of events) {
            const line = event.trim()
            if (!line.startsWith('data:')) continue;
            const data = line.slice(5).trim();
            if (data === '[DONE]') return;
            const parsed = JSON.parse(data);
            if (parsed.error) throw new Error(parsed.error)
            if(parsed.token) onToken(parsed.token)
        }
    }
    
}
