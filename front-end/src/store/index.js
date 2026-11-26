import { createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import chatReducer from "./chatReducer";
import settingsReducer from "./settingsReducer";

export const store = createStore(
  combineReducers({ chat: chatReducer, settings: settingsReducer }),
  applyMiddleware(thunk),
);
