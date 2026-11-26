import { Box, Paper } from '@mui/material';
import Markdown from 'react-markdown';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm'

function MessageBubble({ role, content }) {
    const isUser = role === 'user';
    return (
        <Box sx={{ display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start', mb: 2 }}>
            <Paper
                elevation={0}
                sx={{
                    p: 1.5,
                    maxWidth: '70%',
                    bgcolor: isUser ? 'primary.main' : 'action.hover',
                    color: isUser ? 'primary.contrastText' : 'text.primary',
                    borderRadius: 3,
                    '& p': { m: 0 },
                    '& table': { borderCollapse: 'collapse', my: 1 },
                    '& th, & td': { border: '1px solid', borderColor: 'divider', px: 1, py: 0.5 },
                    '& pre': { overflowX: 'auto', p: 1, borderRadius: 1, bgcolor: 'action.selected' },
                    '& code': { fontFamily: 'monospace' },
                }}>
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
            </Paper>
        </Box >
    )
}

export default MessageBubble