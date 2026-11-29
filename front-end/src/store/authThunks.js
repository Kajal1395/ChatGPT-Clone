import { apiRequest } from "../api/client";
import { authLoading, authSuccess, authError, authLogout } from "./authReducer";
import { clearConversations } from "./conversationsReducer";
import { clearChat } from './chatActions';

export const login = (username, password) => async (dispatch) => {
  dispatch(authLoading());
  try {
    const data = await apiRequest("/auth/login/", {
      method: "POST",
      body: { username, password },
    });
    localStorage.setItem("access", data.access);
    localStorage.setItem("refresh", data.refresh);
    localStorage.setItem("username", username);
    dispatch(authSuccess({ token: data.access, username }));
  } catch (err) {
    console.log('login failed:', err.message, err.status);
    dispatch(authError(err.message));
  }
};

export const register = (username, password) => async (dispatch) => {
  dispatch(authLoading());
  try {
    await apiRequest("/auth/register/", {
      method: "POST",
      body: { username, password },
    });
    await dispatch(login(username, password));
  } catch (err) {
    dispatch(authError(err.message));
  }
};

export const logout =()=>(dispatch) => {
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
  localStorage.removeItem("username");
  dispatch(authLogout());
  dispatch(clearConversations());
  dispatch(clearChat())
};
