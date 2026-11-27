const AUTH_LOADING = "auth/LOADING";
const AUTH_SUCCESS = "auth/SUCCESS";
const AUTH_ERROR = "auth/ERROR";
const AUTH_CLEAR_ERROR = "auth/CLEAR_ERROR";
const AUTH_LOGOUT = "auth/LOGOUT";

export const authLoading = () => ({ type: AUTH_LOADING });
export const authSuccess = (payload) => ({ type: AUTH_SUCCESS, payload });
export const authError = (message) => ({
  type: AUTH_ERROR,
  payload: message,
});
export const clearAuthError = () => ({ type: AUTH_CLEAR_ERROR });
export const authLogout = () => ({ type: AUTH_LOGOUT });

const initialState = {
  token: localStorage.getItem("access"),
  username: localStorage.getItem("username"),
  loading: false,
  error: null,
};

export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case AUTH_LOADING:
      return { ...state, loading: true, error: null };
    case AUTH_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        token: action.payload.token,
        username: action.payload.username,
      };
    case AUTH_ERROR:
      return { ...state, loading: false, error: action.payload };
    case AUTH_CLEAR_ERROR:
      return { ...state, error: null };
    case AUTH_LOGOUT:
      return {
        ...state,
        token: null,
        username: null,
        loading: false,
        error: null,
      };
    default:
      return state;
  }
}
