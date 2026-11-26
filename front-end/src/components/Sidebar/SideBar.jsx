import { useDispatch, useSelector } from 'react-redux';
import { Button, IconButton, List, ListItemButton, ListItemText } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import AddIcon from '@mui/icons-material/Add';
import { toggleTheme } from '../../store/settingsReducer';
import './Sidebar.css';

const fakeConversations = ['Plan my trip to Japan', 'Help me write a poem', 'What is the meaning of life?'];

const SideBar = () => {
    const dispatch = useDispatch()
    const mode = useSelector((state) => state.settings.mode)
    return (
        <div className="sidebar">
            <Button fullWidth variant="outlined" startIcon={<AddIcon />}>
                New Chat
            </Button>
            <List className="sidebar-list">
                {fakeConversations.map((conversation) => (
                    <ListItemButton key={conversation}>
                        <ListItemText primary={conversation} />
                    </ListItemButton>
                ))}
            </List>
            <div>
                <IconButton onClick={() => dispatch(toggleTheme())}>
                    {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
                </IconButton>
            </div>
        </div >
    )
}

export default SideBar  