import {
  addMessage,
  appendToken,
  clearChat,
  setChatError,
  setMessages,
  setStreaming,
} from "./chatActions";
import { apiRequest, streamRequest } from "../api/client";
import {
  addConversations,
  setActiveConversation,
  removeConversation,
} from "./conversationsReducer";
import { fetchConversations } from "./conversationsThunks";
import { logout } from "./authThunks";

let controller = null;

const handleError = (err, dispatch) => {
  if (err.status === 401) {
    dispatch(logout());
  } else {
    dispatch(setChatError(err.message));
  }
};

export const startNewChat = () => (dispatch) => {
  dispatch(setActiveConversation(null));
  dispatch(clearChat());
};

export const selectConversation = (id) => async (dispatch, getState) => {
  dispatch(setActiveConversation(id));
  dispatch(clearChat());
  try {
    const data = await apiRequest(`/conversations/${id}/`, {
      token: getState().auth.token,
    });
    if (getState().conversations.activeId === id) {
      dispatch(setMessages(data.messages));
    }
  } catch (err) {
    handleError(err, dispatch);
  }
};

export const deleteConversation = (id) => async (dispatch, getState) => {
  try {
    await apiRequest(`/conversations/${id}/`, {
      method: "DELETE",
      token: getState().auth.token,
    });
    dispatch(removeConversation(id));
    if (getState().conversations.activeId === id) {
      dispatch(startNewChat());
    }
  } catch (err) {
    handleError(err, dispatch);
  }
};

export const stopStreaming = () => () => {
  if (controller) controller.abort();
};

export const sendMessage = (text) => async (dispatch, getState) => {
  dispatch(setChatError(null));
  const current = new AbortController();
  controller = current;
  try {
    let { activeId } = getState().conversations;
    if (!activeId) {
      const created = await apiRequest("/conversations/", {
        method: "POST",
        body: { title: "New chat" },
        token: getState().auth.token,
      });
      dispatch(addConversations(created));
      dispatch(setActiveConversation(created.id));
      activeId = created.id;
    }
    const makeId = (prefix) =>
      `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    dispatch(addMessage({ id: makeId("u"), role: "user", content: text }));
    dispatch(addMessage({ id: makeId("a"), role: "assistant", content: "" }));
    dispatch(setStreaming(true));
    await streamRequest(`/conversations/${activeId}/stream/`, {
      body: { content: text },
      token: getState().auth.token,
      signal: controller.signal,
      onToken: (token) => dispatch(appendToken(token)),
    });
    dispatch(fetchConversations());
  } catch (err) {
    if (current.signal.aborted) {
      dispatch(fetchConversations());
    }
    handleError(err, dispatch);
  } finally {
    controller = null;
    dispatch(setStreaming(false));
  }
};
