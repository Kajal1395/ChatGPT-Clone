import { useDispatch, useSelector } from 'react-redux';
import { Box, Button, IconButton, List, ListItemButton, ListItemText } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import AddIcon from '@mui/icons-material/Add';
import { toggleTheme } from '../store/settingsReducer';

const fakeConversations = ['Plan my trip to Japan', 'Help me write a poem', 'What is the meaning of life?'];

const SideBar = () => {
    const dispatch = useDispatch()
    const mode = useSelector((state) => state.settings.mode)
    return (
        <Box sx={{
            width: 260, p: 1, borderRight: '1px solid', borderColor: 'divider',
            display: 'flex', flexDirection: 'column', bgcolor: 'background.paper'
        }}>
            <Button fullWidth variant="outlined" startIcon={<AddIcon />}>
                New Chat
            </Button>
            <List sx={{ flex: 1 }}>
                {fakeConversations.map((conversation) => (
                    <ListItemButton key={conversation}>
                        <ListItemText primary={conversation} />
                    </ListItemButton>
                ))}
            </List>
            <Box>
                <IconButton onClick={() => dispatch(toggleTheme())}>
                    {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
                </IconButton>
            </Box>
        </Box >
    )
}

export default SideBar  