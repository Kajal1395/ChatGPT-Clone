export const ADD_MESSAGE = "chat/ADD_MESSAGE";
export const APPEND_TOKEN = "chat/APPEND_TOKEN";
export const SET_STREAMING = "chat/SET_STREAMING";
export const SET_MESSAGES = 'chat/SET_MESSAGES';
export const SET_CHAT_ERROR = 'chat/SET_CHAT_ERROR';
export const CLEAR_CHAT = 'chat/CLEAR_CHAT';


export const addMessage = (msg) => ({ type: ADD_MESSAGE, payload: msg });
export const appendToken = (token) => ({ type: APPEND_TOKEN, payload: token });
export const setStreaming = (value) => ({
  type: SET_STREAMING,
  payload: value,
});
export const setMessages = (messages) => ({ type: SET_MESSAGES, payload: messages })
export const setChatError = (error) => ({ type: SET_CHAT_ERROR, payload: error })
export const clearChat=()=>({type:CLEAR_CHAT})
