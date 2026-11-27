const SET_CONVERSATIONS = 'conversations/SET';
const ADD_CONVERSATIONS = 'conversations/ADD';
const SET_ERROR = 'conversations/ERROR';
const CLEAR_CONVERSATIONS = 'conversations/CLEAR';

export const setConversations = (items) => ({ type: SET_CONVERSATIONS, payload: items });
export const addConversations = (item) => ({ type: ADD_CONVERSATIONS, payload: item });
export const setConversationsError = (message) => ({ type: SET_ERROR, payload: message });
export const clearConversations = () => ({ type: CLEAR_CONVERSATIONS });

const initialState = { items: [], error: null }

export default function conversationsReducer(state = initialState, action) {
    switch (action.type) {
        case SET_CONVERSATIONS:
            return { items: action.payload, error: null };
          case ADD_CONVERSATIONS:
            return { ...state, items: [action.payload, ...state.items] };
          case SET_ERROR:
            return { ...state, error: action.payload };
          case CLEAR_CONVERSATIONS:
            return initialState;
          default:
            return state;
    }
}