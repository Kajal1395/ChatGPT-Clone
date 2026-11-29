import {
  ADD_MESSAGE,
  APPEND_TOKEN,
  SET_STREAMING,
  SET_MESSAGES,
  SET_CHAT_ERROR,
  CLEAR_CHAT,
} from "./chatActions";
const intialState = {
  messages: [],
  isStreaming: false,
  error: null,
};
export default function chatReducer(state = intialState, action) {
  switch (action.type) {
    case ADD_MESSAGE:
      return { ...state, messages: [...state.messages, action.payload] };

    case APPEND_TOKEN: {
      const messages = [...state.messages];
      const last = messages[messages.length - 1];
      messages[messages.length - 1] = {
        ...last,
        content: last.content + action.payload,
      };
      return { ...state, messages };
    }
    case SET_STREAMING:
      return { ...state, isStreaming: action.payload };
    case SET_MESSAGES:
      return { ...state, messages: action.payload, error: null };
    case SET_CHAT_ERROR:
      return { ...state, error: action.payload };
    case CLEAR_CHAT:
      return intialState;
    default:
      return state;
  }
}
