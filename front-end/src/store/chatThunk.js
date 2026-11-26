import { addMessage, appendToken, setStreaming } from "./chatActions";
const FAKE_REPLY = `Here is a **markdown** reply:

- Item one
- Item two

| Name | Role |
|------|------|
| Redux | State |
| MUI | UI |

\`\`\`js
console.log('hello');
\`\`\`
`;
export const sendMessage = (text) => async (dispatch) => {
  dispatch(addMessage({ id: Date.now(), role: "user", content: text }));
  dispatch(addMessage({ id: Date.now() + 1, role: "assistant", content: "" }));
  dispatch(setStreaming(true));

  for (const word of FAKE_REPLY.split(" ")) {
    await new Promise((resolve) => setTimeout(resolve, 80));
    dispatch(appendToken(word + " "));
  }

  dispatch(setStreaming(false));
};
