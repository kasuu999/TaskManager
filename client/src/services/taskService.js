const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

export const getTasks = async () => {
  const res = await fetch(`${BASE_URL}/tasks`);
  const data = await res.json();
  return data.data;
};

export const createTask = async (title) => {
  const res = await fetch(`${BASE_URL}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  const data = await res.json();
  return data.data;
};

export const deleteTask = async (id) => {
  await fetch(`${BASE_URL}/tasks/${id}`, { method: 'DELETE' });
};

export const toggleTask = async (id) => {
  const res = await fetch(`${BASE_URL}/tasks/${id}/toggle`, { method: 'PATCH' });
  const data = await res.json();
  return data.data;
};