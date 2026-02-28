'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Avatar from '@mui/material/Avatar';
import SendIcon from '@mui/icons-material/Send';

const mockMessages = [
  { id: 1, text: 'Hey, is the bike still available?', sender: 'them' },
  { id: 2, text: 'Yes it is! When do you need it?', sender: 'me' },
  { id: 3, text: 'This weekend if possible!', sender: 'them' },
];

export default function MessagesPage() {
  const [messages, setMessages] = useState(mockMessages);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), text: input, sender: 'me' }]);
    setInput('');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '90vh', p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>Messages</Typography>

      <List sx={{ flexGrow: 1, overflowY: 'auto', mb: 2 }}>
        {messages.map((msg) => (
          <ListItem
            key={msg.id}
            sx={{ justifyContent: msg.sender === 'me' ? 'flex-end' : 'flex-start' }}
          >
            {msg.sender === 'them' && <Avatar sx={{ mr: 1 }} />}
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

      <Box sx={{ display: 'flex', gap: 1 }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
        />
        <IconButton color="primary" onClick={sendMessage}>
          <SendIcon />
        </IconButton>
      </Box>
    </Box>
  );
}