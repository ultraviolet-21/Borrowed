'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemButton from '@mui/material/ListItemButton';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Avatar from '@mui/material/Avatar';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import InputAdornment from '@mui/material/InputAdornment';
import SendIcon from '@mui/icons-material/Send';
import SearchIcon from '@mui/icons-material/Search';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import MenuIcon from '@mui/icons-material/Menu';
import ImageIcon from '@mui/icons-material/Image';
import CodeIcon from '@mui/icons-material/Code';
import MicIcon from '@mui/icons-material/Mic';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import MailIcon from '@mui/icons-material/Mail';

const contacts = ['Elianna', 'Deryk', 'Janice', 'Rubie', 'Li'];

const mockMessages: Record<string, { id: number; text: string; sender: string }[]> = {
  Elianna: [
    { id: 1, text: 'Hey, is the nutmeg still available?', sender: 'them' },
    { id: 2, text: 'Yes! Come grab it anytime.', sender: 'me' },
  ],
  Deryk: [
    { id: 1, text: 'Do you have garlic?', sender: 'them' },
  ],
  Janice: [],
  Rubie: [],
  Li: [],
};

export default function MessagesPage() {
  const [selected, setSelected] = useState('Elianna');
  const [messages, setMessages] = useState(mockMessages);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages((prev) => ({
      ...prev,
      [selected]: [...prev[selected], { id: Date.now(), text: input, sender: 'me' }],
    }));
    setInput('');
  };

  return (
      <Box sx={{ display: 'flex', height: 'calc(100vh - 230px)', overflow: 'hidden' }}>
      {/* Sidebar */}
      <Box sx={{ width: 260, borderRight: '1px solid #e0e0e0', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <MailIcon fontSize='medium' sx={{ p: 0.5, color: '#AEE4E8'}}/>
            <Typography variant="h6" fontWeight="bold">Messages</Typography>
          </Box>
          <IconButton><AddCircleOutlineIcon /></IconButton>
        </Box>

        <Box sx={{ px: 2, pb: 1 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Search"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
            sx={{ bgcolor: '#f5f5f5', borderRadius: 2 }}
          />
        </Box>

        <Typography variant="caption" sx={{ px: 2, py: 1, color: 'text.secondary' }}>Chats</Typography>

        <List>
          {contacts.map((contact) => (
            <ListItemButton
              key={contact}
              selected={selected === contact}
              onClick={() => setSelected(contact)}
            >
              <ListItemText primary={contact} />
            </ListItemButton>
          ))}
        </List>
      </Box>

      {/* Chat area */}
      
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', px: 2, minHeight: 0 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>{selected}</Typography>
        <Divider sx={{ mb: 2 }} />

        <List sx={{ flexGrow: 1, overflowY: 'auto', mb: 2 }}>
          {messages[selected].map((msg) => (
            <ListItem
              key={msg.id}
              sx={{ justifyContent: msg.sender === 'me' ? 'flex-end' : 'flex-start' }}
            >
              {msg.sender === 'them' && <Avatar sx={{ mr: 1, width: 32, height: 32 }} />}
              <Paper
                sx={{
                  p: 1.5,
                  maxWidth: '70%',
                  bgcolor: msg.sender === 'me' ? 'primary.main' : 'grey.200',
                  color: msg.sender === 'me' ? 'white' : 'black',
                  borderRadius: 2,
                }}
              >
                <Typography variant="body2">{msg.text}</Typography>
              </Paper>
            </ListItem>
          ))}
        </List>

        {/* Message input */}
        <Paper elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 3, p: 1.5 }}>
          <TextField
            fullWidth
            multiline
            placeholder="Send a message"
            value={input}
            minRows={4}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
            variant="standard"
            InputProps={{ disableUnderline: true }}
          />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton size="small"><ImageIcon /></IconButton>
              <IconButton size="small"><CodeIcon /></IconButton>
              <IconButton size="small"><MicIcon /></IconButton>
            </Box>
            <IconButton
              onClick={sendMessage}
              sx={{ bgcolor: 'grey.800', color: 'white', '&:hover': { bgcolor: 'grey.900' } }}
              size="small"
            >
              <ArrowUpwardIcon />
            </IconButton>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}