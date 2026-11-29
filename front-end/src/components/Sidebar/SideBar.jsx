import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    startNewChat,
    selectConversation,
    deleteConversation,
} from "../../store/chatThunk";
import {
    Button,
    Icon,
    IconButton,
    List,
    ListItemButton,
    ListItemText,
    ListItem,
} from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import AddIcon from "@mui/icons-material/Add";
import LogoutIcon from "@mui/icons-material/Logout";
import DeleteIcon from '@mui/icons-material/Delete';
import { toggleTheme } from "../../store/settingsReducer";
import { logout } from "../../store/authThunks";
import { fetchConversations } from "../../store/conversationsThunks";
import "./Sidebar.css";

const SideBar = () => {
    const dispatch = useDispatch();
    const mode = useSelector((state) => state.settings.mode);
    const username = useSelector((state) => state.auth.username);
    const { items, activeId } = useSelector((state) => state.conversations);
    const isStreaming = useSelector((state) => state.chat.isStreaming);

    useEffect(() => {
        dispatch(fetchConversations());
    }, [dispatch]);

    const handleDelete = (id) => {
        if (window.confirm("Delete this chat?")) {
            dispatch(deleteConversation(id));
        }
    };
    return (
        <div className="sidebar">
            <Button
                fullWidth
                variant="outlined"
                startIcon={<AddIcon />}
                disabled={isStreaming}
                onClick={() => dispatch(startNewChat())}
            >
                New Chat
            </Button>
            <List className="sidebar-list">
                {items.map((conversation) => (
                    <ListItem
                        key={conversation.id}
                        disablePadding
                        secondaryAction={
                            <IconButton
                                edge="end"
                                size="small"
                                disabled={isStreaming}
                                onClick={() => handleDelete(conversation.id)}
                            >
                                <DeleteIcon fontSize="small" />
                            </IconButton>
                        }
                    >
                        <ListItemButton
                            selected={conversation.id === activeId}
                            disabled={isStreaming}
                            onClick={() => dispatch(selectConversation(conversation.id))}>
                            <ListItemText className="sidebar-chat-title" primary={conversation.title} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>

            <div className="sidebar-footer">
                <span className="sidebar-user">{username}</span>
                <div>
                    <IconButton onClick={() => dispatch(toggleTheme())}>
                        {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
                    </IconButton>
                    <IconButton onClick={() => dispatch(logout())}>
                        <LogoutIcon />
                    </IconButton>
                </div>
            </div>
        </div >
    );
};

export default SideBar;
