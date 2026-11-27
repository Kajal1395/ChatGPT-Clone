import { createStore, combineReducers, applyMiddleware, compose } from "redux";
import { thunk } from "redux-thunk";
import chatReducer from "./chatReducer";
import settingsReducer from "./settingsReducer";
import authReducer from "./authReducer";
import conversationsReducer from "./conversationsReducer";

const devTools = window.__REDUX_DEVTOOLS_EXTENSION__
  ? window.__REDUX_DEVTOOLS_EXTENSION__()
  : (f) => f;

export const store = createStore(
  combineReducers({
    chat: chatReducer,
    settings: settingsReducer,
    auth: authReducer,
    conversations: conversationsReducer,
  }),
  compose(applyMiddleware(thunk), devTools),
);
