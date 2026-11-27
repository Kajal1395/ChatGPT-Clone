import { apiRequest } from "../api/client";
import { addConversations, setConversations, setConversationsError } from "./conversationsReducer";
import { logout } from "./authThunks";

const handleError = (err, dispatch) => {
    if (err.status === 401) {
        dispatch(logout());
    } else {
        dispatch(setConversationsError(err.message));
    }
}

export const fetchConversations = () => async (dispatch, getState) => {
    try {
        const data = await apiRequest('/conversations/', { token: getState().auth.token })
        dispatch(setConversations(data))
    } catch (err) {
        handleError(err,dispatch)
    }
}

export const createConversation = () => async (dispatch, getState) => {
    try {
        const data = await apiRequest('/conversations/', {
            method: 'POST',
            body: { title: 'New Chat' },
            token: getState().auth.token
        });
        dispatch(addConversations(data))
    } catch (err) {
        handleError(err,dispatch)
    }
    
}