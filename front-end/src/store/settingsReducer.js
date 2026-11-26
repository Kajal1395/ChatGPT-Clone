const TOGGLE_THEME = "settings/TOGGLE_THEME";

export const toggleTheme = () => ({ type: TOGGLE_THEME });

const intialState = { mode: "light" };
export default function settingsReducer(state = intialState, action) {
  switch (action.type) {
    case TOGGLE_THEME:
      return { ...state, mode: state.mode === "light" ? "dark" : "light" };
    default:
      return state;
  }
}
