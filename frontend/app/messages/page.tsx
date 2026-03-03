'use client';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Box, List, ListItem, ListItemText, ListItemButton,
  Typography, TextField, IconButton, Avatar, Paper,
  Divider
} from '@mui/material';
import ImageIcon from '@mui/icons-material/Image';
import MicIcon from '@mui/icons-material/Mic';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import MailIcon from '@mui/icons-material/Mail';

export default function MessagesPage() {
  const searchParams = useSearchParams();
  const urlConvId = searchParams.get('convId'); 

  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [conversations, setConversations] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');

  // 1. Load the sidebar (all conversations)
  useEffect(() => {
    const fetchConvs = async () => {
      try {
        const res = await fetch('http://127.0.0.1:5000/conversations');
        const data = await res.json();
        setConversations(data);
        
        if (urlConvId) {
          setSelectedId(parseInt(urlConvId));
        } else if (data.length > 0 && !selectedId) {
          setSelectedId(data[0].id);
        }
      } catch (err) {
        console.error("Failed to fetch conversations", err);
      }
    };
    fetchConvs();
  }, [urlConvId]);

  // 2. Load messages for the selected conversation
  useEffect(() => {
    if (selectedId) {
      const fetchMessages = async () => {
        try {
          const res = await fetch(`http://127.0.0.1:5000/messages/${selectedId}`);
          const data = await res.json();
          setMessages(data);
        } catch (err) {
          console.error("Failed to fetch messages", err);
        }
      };
      
      fetchMessages();
      const interval = setInterval(fetchMessages, 3000); // Polling for new messages
      return () => clearInterval(interval);
    }
  }, [selectedId]);

  // 3. Send message to Backend
  const sendMessage = async () => {
    if (!input.trim() || !selectedId) return;

    try {
      const res = await fetch(`http://127.0.0.1:5000/messages/${selectedId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input }),
      });

      if (res.ok) {
        setMessages((prev) => [...prev, { id: Date.now(), text: input, sender: 'me' }]);
        setInput('');
      }
    } catch (err) {
      console.error("Error sending message", err);
    }
  };

  const currentChat = conversations.find(c => c.id === selectedId);

  return (
    <Box sx={{ display: 'flex', height: 'calc(100vh - 64px)', bgcolor: '#fff', overflow: 'hidden' }}>
      
      {/* Sidebar */}
      <Box sx={{ width: 280, borderRight: '1px solid #e0e0e0', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <MailIcon fontSize='small' sx={{ color: '#AEE4E8' }}/>
            <Typography variant="h6" fontWeight="bold">Messages</Typography>
          </Box>
          <IconButton size="small"><AddCircleOutlineIcon /></IconButton>
        </Box>
        
        <List sx={{ flexGrow: 1, overflowY: 'auto' }}>
          {conversations.map((conv) => (
            <ListItemButton
              key={conv.id}
              selected={selectedId === conv.id}
              onClick={() => setSelectedId(conv.id)}
              sx={{ borderBottom: '1px solid #f5f5f5', py: 1.5 }}
            >
              <Avatar sx={{ mr: 2, width: 40, height: 40, bgcolor: '#f0f0f0', color: 'black', fontSize: 14 }}>
                {conv.other_user_name?.[0]}
              </Avatar>
              <ListItemText 
                primary={<Typography fontWeight={selectedId === conv.id ? 700 : 500}>{conv.other_user_name}</Typography>} 
                secondary={conv.post_title}
                secondaryTypographyProps={{ noWrap: true, fontSize: 12 }}
              />
            </ListItemButton>
          ))}
        </List>
      </Box>

      {/* Chat Area */}
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {selectedId ? (
          <>
            {/* Chat Header */}
            <Box sx={{ p: 2, borderBottom: '1px solid #e0e0e0' }}>
              <Typography variant="subtitle1" fontWeight="bold">
                {currentChat?.other_user_name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Inquiring about: {currentChat?.post_title}
              </Typography>
            </Box>

            {/* Message List */}
            <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 2, display: 'flex', flexDirection: 'column' }}>
              {messages.map((msg) => (
                <Box
                  key={msg.id}
                  sx={{
                    display: 'flex',
                    justifyContent: msg.sender === 'me' ? 'flex-end' : 'flex-start',
                    mb: 2
                  }}
                >
                  {msg.sender !== 'me' && <Avatar sx={{ mr: 1, width: 28, height: 28, mt: 0.5 }} />}
                  <Paper
                    elevation={0}
                    sx={{
                      p: 1.5,
                      maxWidth: '70%',
                      bgcolor: msg.sender === 'me' ? 'black' : '#f0f0f0',
                      color: msg.sender === 'me' ? 'white' : 'black',
                      borderRadius: 2,
                    }}
                  >
                    <Typography variant="body2">{msg.text}</Typography>
                  </Paper>
                </Box>
              ))}
            </Box>

            {/* Input Footer */}
            <Box sx={{ p: 2, borderTop: '1px solid #e0e0e0' }}>
              <Paper elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 3, p: 1.5 }}>
                <TextField
                  fullWidth
                  multiline
                  maxRows={4}
                  placeholder="Type a message..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage();
                    }
                  }}
                  variant="standard"
                  InputProps={{ disableUnderline: true, sx: { px: 1 } }}
                />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1, alignItems: 'center' }}>
                  <Box>
                    <IconButton size="small"><ImageIcon fontSize="small" /></IconButton>
                    <IconButton size="small"><MicIcon fontSize="small" /></IconButton>
                  </Box>
                  <IconButton 
                    onClick={sendMessage}
                    disabled={!input.trim()}
                    sx={{ 
                      bgcolor: 'black', 
                      color: 'white', 
                      '&:hover': { bgcolor: '#333' },
                      '&.Mui-disabled': { bgcolor: '#f5f5f5', color: '#ccc' }
                    }} 
                    size="small"
                  >
                    <ArrowUpwardIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Paper>
            </Box>
          </>
        ) : (
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexGrow: 1 }}>
            <Typography color="text.secondary">Select a chat to start messaging</Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}