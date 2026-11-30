import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    startNewChat,
    selectConversation,
    deleteConversation,
} from "../../store/chatThunk";
import {
    Button,
    IconButton,
    InputAdornment,
    List,
    ListItemButton,
    ListItemText,
    ListItem,
    TextField,
} from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from "@mui/icons-material/Add";
import LogoutIcon from "@mui/icons-material/Logout";
import DeleteIcon from "@mui/icons-material/Delete";
import { toggleTheme } from "../../store/settingsReducer";
import { logout } from "../../store/authThunks";
import { fetchConversations } from "../../store/conversationsThunks";
import "./Sidebar.css";

const SideBar = () => {
    const dispatch = useDispatch();
    const mode = useSelector((state) => state.settings.mode);
    const [query, setQuery] = useState("");
    const username = useSelector((state) => state.auth.username);
    const { items, activeId } = useSelector((state) => state.conversations);
    const isStreaming = useSelector((state) => state.chat.isStreaming);

    const search = query.trim().toLowerCase();
    const filtered = search
        ? items.filter((chat) => chat.title.toLowerCase().includes(search))
        : items;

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
            <TextField
                className="sidebar-search"
                size="small"
                placeholder="Search chats"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                slotProps={{
                    input: {
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon fontSize="small" />
                            </InputAdornment>
                        ),
                    },
                }}
            />
            <List className="sidebar-list">
                {filtered.length === 0 && (
                    <div className="sidebar-empty">
                        {search ? "No chats found" : "No chats yet"}
                    </div>
                )}
                {filtered.map((conversation) => (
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
                            onClick={() => dispatch(selectConversation(conversation.id))}
                        >
                            <ListItemText
                                className="sidebar-chat-title"
                                primary={conversation.title}
                            />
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
        </div>
    );
};

export default SideBar;
