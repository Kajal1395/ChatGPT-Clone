const SET_CONVERSATIONS = "conversations/SET";
const ADD_CONVERSATIONS = "conversations/ADD";
const SET_ACTIVE = "conversations/SET_ACTIVE";
const SET_ERROR = "conversations/ERROR";
const CLEAR_CONVERSATIONS = "conversations/CLEAR";
const REMOVE_CONVERSATION = "coversations/REMOVE";

export const removeConversation = (id) => ({
  type: REMOVE_CONVERSATION,
  payload: id,
});

export const setConversations = (items) => ({
  type: SET_CONVERSATIONS,
  payload: items,
});
export const addConversations = (item) => ({
  type: ADD_CONVERSATIONS,
  payload: item,
});
export const setActiveConversation = (id) => ({
  type: SET_ACTIVE,
  payload: id,
});
export const setConversationsError = (message) => ({
  type: SET_ERROR,
  payload: message,
});
export const clearConversations = () => ({ type: CLEAR_CONVERSATIONS });

const initialState = { items: [], activeId: null, error: null };

export default function conversationsReducer(state = initialState, action) {
  switch (action.type) {
    case SET_CONVERSATIONS:
      return { ...state, items: action.payload, error: null };
    case ADD_CONVERSATIONS:
      return { ...state, items: [action.payload, ...state.items] };
    case SET_ACTIVE:
      return { ...state, activeId: action.payload };
    case REMOVE_CONVERSATION:
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    case SET_ERROR:
      return { ...state, error: action.payload };
    case CLEAR_CONVERSATIONS:
      return initialState;
    default:
      return state;
  }
}
