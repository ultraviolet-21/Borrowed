'use client';
import { useState } from 'react';
import {
  Drawer,
  Box,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Typography,
  IconButton,
  Divider,
  Chip,
  Toolbar,
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ChatBubbleIcon from '@mui/icons-material/ChatBubble';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import CloseIcon from '@mui/icons-material/Close';
import DoneAllIcon from '@mui/icons-material/DoneAll';

const initialNotifications = [
  { id: 1, type: 'like',    user: 'Sarah K.', avatar: 'S', message: 'liked your listing "Vintage Denim Jacket"',        time: '2m ago',  read: false },
  { id: 2, type: 'comment', user: 'James R.', avatar: 'J', message: 'commented: "Is this still available?"',            time: '15m ago', read: false },
  { id: 3, type: 'follow',  user: 'Maya L.',  avatar: 'M', message: 'started following you',                           time: '1h ago',  read: false },
  { id: 4, type: 'tag',     user: 'Alex T.',  avatar: 'A', message: 'tagged you in a listing "Nike Air Max - Size 10"', time: '3h ago',  read: true  },
  { id: 5, type: 'like',    user: 'Chris B.', avatar: 'C', message: 'liked your listing "Leather Tote Bag"',            time: '5h ago',  read: true  },
  { id: 6, type: 'comment', user: 'Nina P.',  avatar: 'N', message: 'replied to your comment',                         time: '1d ago',  read: true  },
];

const typeConfig = {
  like:    { icon: <FavoriteIcon sx={{ fontSize: 14 }} />,   color: '#e91e63' },
  comment: { icon: <ChatBubbleIcon sx={{ fontSize: 14 }} />, color: '#1976d2' },
  follow:  { icon: <PersonAddIcon sx={{ fontSize: 14 }} />,  color: '#2e7d32' },
  tag:     { icon: <LocalOfferIcon sx={{ fontSize: 14 }} />, color: '#ed6c02' },
};

export default function NotificationDrawer({ open, onClose }) {
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  const dismiss = (id) =>
    setNotifications((prev) => prev.filter((n) => n.id !== id));

  const markRead = (id) =>
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { width: 380 } }}
    >
      {/* Header */}
      <Toolbar
        sx={{
          px: 2,
          justifyContent: 'space-between',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="h6" fontWeight={700}>
            Notifications
          </Typography>
          {unreadCount > 0 && (
            <Chip
              label={unreadCount}
              size="small"
              color="error"
              sx={{ height: 20, fontSize: 11 }}
            />
          )}
        </Box>
        <Box>
          {unreadCount > 0 && (
            <IconButton size="small" onClick={markAllRead} title="Mark all as read">
              <DoneAllIcon fontSize="small" />
            </IconButton>
          )}
          <IconButton size="small" onClick={onClose}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
      </Toolbar>

      {/* List */}
      {notifications.length === 0 ? (
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 1, color: 'text.secondary' }}>
          <NotificationsIcon sx={{ fontSize: 48 }} />
          <Typography variant="body2">You're all caught up!</Typography>
        </Box>
      ) : (
        <List disablePadding>
          {notifications.map((notif, index) => (
            <Box key={notif.id}>
              <ListItem
                onClick={() => markRead(notif.id)}
                alignItems="flex-start"
                sx={{
                  px: 2,
                  py: 1.5,
                  cursor: 'pointer',
                  bgcolor: notif.read ? 'transparent' : 'action.hover',
                  '&:hover': { bgcolor: 'action.selected' },
                  transition: 'background 0.15s',
                }}
                secondaryAction={
                  <IconButton
                    edge="end"
                    size="small"
                    onClick={(e) => { e.stopPropagation(); dismiss(notif.id); }}
                    sx={{ opacity: 0.4, '&:hover': { opacity: 1 } }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                }
              >
                <ListItemAvatar sx={{ mt: 0.5, minWidth: 48 }}>
                  <Box sx={{ position: 'relative', width: 40 }}>
                    <Avatar sx={{ width: 38, height: 38, fontSize: 15, bgcolor: 'primary.main' }}>
                      {notif.avatar}
                    </Avatar>
                    <Box
                      sx={{
                        position: 'absolute',
                        bottom: -2,
                        right: -2,
                        bgcolor: typeConfig[notif.type].color,
                        borderRadius: '50%',
                        width: 18,
                        height: 18,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        border: '2px solid white',
                      }}
                    >
                      {typeConfig[notif.type].icon}
                    </Box>
                  </Box>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Typography variant="body2" fontSize={13} lineHeight={1.4} pr={2}>
                      <strong>{notif.user}</strong> {notif.message}
                    </Typography>
                  }
                  secondary={
                    <Typography variant="caption" color="text.secondary" fontSize={11}>
                      {notif.time}
                    </Typography>
                  }
                />
              </ListItem>
              {index < notifications.length - 1 && <Divider component="li" />}
            </Box>
          ))}
        </List>
      )}
    </Drawer>
  );
}