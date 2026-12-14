import { api } from "./client";

export const createRoom = async (title) => {
  return await api.post("create-room", {
    json: { 'title':title },
  }).json();
};

export const getRoom = async (roomSlug) => {
  return await api.get(`room/${roomSlug}`).json();
};

export const saveRoom = async (roomSlug, content) => {
  return await api.post(`room/${roomSlug}/save-content`, {
    json: {'content':content},
  }).json();
}

export const contentRoom = async (roomSlug) => {
  return await api.get(`room/${roomSlug}/content/text`).json();
}