import {
  addMessage,
  appendToken,
  clearChat,
  setChatError,
  setStreaming,
} from "./chatActions";
import { apiRequest, streamRequest } from "../api/client";
import {
  addConversations,
  setActiveConversation,
} from "./conversationsReducer";
import { fetchConversations } from "./conversationsThunks";
import { logout } from "./authThunks";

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

export const sendMessage = (text) => async (dispatch, getState) => {
  dispatch(setChatError(null));
  try {
    let { activeId } = getState().conversations;
    console.log(activeId, "active");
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
      onToken: (token) => dispatch(appendToken(token)),
    });
    dispatch(fetchConversations());
  } catch (err) {
    handleError(err, dispatch);
  } finally {
    dispatch(setStreaming(false));
  }
};
