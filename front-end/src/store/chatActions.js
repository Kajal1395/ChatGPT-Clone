export const ADD_MESSAGE = "chat/ADD_MESSAGE";
export const APPEND_TOKEN = "chat/APPEND_TOKEN";
export const SET_STREAMING = "chat/SET_STREAMING";

export const addMessage = (msg) => ({ type: ADD_MESSAGE, payload: msg });
export const appendToken = (token) => ({ type: APPEND_TOKEN, payload: token });
export const setStreaming = (value) => ({
  type: SET_STREAMING,
  payload: value,
});
