import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { startNewChat } from "../../store/chatThunk";
import {
    Button,
    Icon,
    IconButton,
    List,
    ListItemButton,
    ListItemText,
} from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import AddIcon from "@mui/icons-material/Add";
import LogoutIcon from "@mui/icons-material/Logout";
import { toggleTheme } from "../../store/settingsReducer";
import { logout } from "../../store/authThunks";
import {
    createConversation,
    fetchConversations,
} from "../../store/conversationsThunks";
import "./Sidebar.css";

const SideBar = () => {
    const dispatch = useDispatch();
    const mode = useSelector((state) => state.settings.mode);
    const username = useSelector((state) => state.auth.username);
    const conversations = useSelector((state) => state.conversations.items);

    useEffect(() => {
        dispatch(fetchConversations());
    }, [dispatch]);
    return (
        <div className="sidebar">
            <Button
                fullWidth
                variant="outlined"
                startIcon={<AddIcon />}
                onClick={() => dispatch(startNewChat())}
            >
                New Chat
            </Button>
            <List className="sidebar-list">
                {conversations.map((conversation) => (
                    <ListItemButton key={conversation.id}>
                        <ListItemText primary={conversation.title} />
                    </ListItemButton>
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
        </div>
    );
};

export default SideBar;
