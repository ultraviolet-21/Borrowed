'use client';

import { useState, useEffect, useMemo } from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import DoneIcon from '@mui/icons-material/Done';
import CloseIcon from '@mui/icons-material/Close';
import CircularProgress from '@mui/material/CircularProgress';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

const categories = [
  'Snacks', 'Food', 'Baking', 'Furniture',
  'Outdoors', 'Services', 'Clothing', 'Tools', 'Misc'
];

export default function FeedPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);

  const formatTimeAgo = (dateString: string) => {
    if (!dateString) return '';
    const now = new Date();
    const postDate = new Date(dateString);
    const diffInSeconds = Math.floor((now.getTime() - postDate.getTime()) / 1000);
    if (diffInSeconds < 60) return 'just now';
    const minutes = Math.floor(diffInSeconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const res = await fetch('http://localhost:5000/borrow');
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        console.error('Error fetching posts:', err);
      } finally {
        setLoading(false);
      }
    };

    const fetchCurrentUser = async () => {
      try {
        const res = await fetch('http://localhost:5000/me', { credentials: 'include' });
        const data = await res.json();
        setCurrentUserId(data.id);
      } catch (err) {
        console.error('Error fetching current user:', err);
      }
    };

    fetchPosts();
    fetchCurrentUser();
  }, []);

  const handleDelete = async (postId: number) => {
    await fetch(`http://localhost:5000/posts/${postId}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    setPosts(prev => prev.filter(p => p.id !== postId));
  };

  const filteredPosts = selected.length > 0
    ? posts.filter(post =>
        selected.some(s => s.toLowerCase() === post.category.toLowerCase())
      )
    : posts;

  const sortedPosts = useMemo(() => {
    return [...filteredPosts].sort((a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }, [filteredPosts]);

  return (
    <Box sx={{ pt: 3, px: 2, pb: 10 }}>

      {/* Category Chips */}
      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3, justifyContent: 'center' }}>
        {categories.map((cat) => (
          <Chip
            key={cat}
            label={cat}
            onClick={() =>
              setSelected((prev) =>
                prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
              )
            }
            icon={selected.includes(cat) ? <DoneIcon sx={{ color: 'white !important' }} /> : undefined}
            sx={selected.includes(cat)
              ? { backgroundColor: '#000', color: 'white', '&:hover': { backgroundColor: '#333' }, height: 40, fontSize: 16, borderRadius: 6 }
              : { backgroundColor: '#f5f5f5', color: '#000', height: 40, fontSize: 16, borderRadius: 6 }
            }
          />
        ))}
      </Box>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
          <CircularProgress color="inherit" />
        </Box>
      )}

      <List sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {sortedPosts.map((post) => (
          <Paper
            key={post.id}
            elevation={0}
            sx={{ border: '1px solid #e0e0e0', borderRadius: 2, '&:hover': { boxShadow: 1 } }}
          >
            <ListItem sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', p: 2 }}>

              {/* LEFT SIDE */}
              <Box sx={{ flex: 1 }}>
                <Typography variant="body1" fontWeight={600}>{post.post_text}</Typography>
                <Chip label={post.category} size="small" sx={{ height: 20, fontSize: '0.7rem', mt: 0.5, mb: 1 }} />
                {post.post_desc && (
                  <Typography variant="body2" color="text.secondary">{post.post_desc}</Typography>
                )}
              </Box>

              {/* RIGHT SIDE */}
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
                  <AccessTimeIcon sx={{ fontSize: 12 }} />
                  <Typography variant="caption" sx={{ fontSize: '0.75rem' }}>
                    {formatTimeAgo(post.created_at)}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="body2" fontWeight={500}>{post.user_name}</Typography>
                  <Avatar sx={{ width: 36, height: 36, bgcolor: '#eee', color: '#000', fontSize: 14 }}>
                    {post.user_name?.[0]}
                  </Avatar>
                </Box>
                {currentUserId === post.user_id && (
                  <IconButton
                    size="small"
                    onClick={() => handleDelete(post.id)}
                    sx={{ color: '#d32f2f', p: 0.5 }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                )}
              </Box>

            </ListItem>
          </Paper>
        ))}
      </List>

      {!loading && sortedPosts.length === 0 && (
        <Typography align="center" sx={{ mt: 5, color: 'text.secondary' }}>
          No posts found for the selected categories.
        </Typography>
      )}
    </Box>
  );
}
