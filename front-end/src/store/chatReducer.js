import { ADD_MESSAGE, APPEND_TOKEN, SET_STREAMING } from "./chatActions";
const intialState = {
  messages: [
    { id: 1, role: "user", content: "What is Redux" },
    {
      id: 2,
      role: "assistant",
      content: "Redux is a store that holds shared state for your app.",
    },
  ],
  isStreaming: false,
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
    default:
      return state;
  }
}
