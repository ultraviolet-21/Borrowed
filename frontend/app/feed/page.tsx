'use client';

import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import DoneIcon from '@mui/icons-material/Done';
import CircularProgress from '@mui/material/CircularProgress';

const categories = [
  'Snacks',
  'Food',
  'Baking',
  'Furniture',
  'Outdoors',
  'Services',
  'Clothing',
  'Misc'
];

export default function FeedPage() {
  // Initialize with an empty array so "All" are shown by default, 
  // or keep ['Snacks'] if you want one pre-selected.
  const [selected, setSelected] = useState<string[]>([]);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // 1. Fetch all posts on mount
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        // We fetch all posts and handle filtering on the frontend 
        // to support multiple categories easily.
        const res = await fetch(`http://localhost:5000/posts`);
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        console.error('Error fetching posts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // 2. Filter logic (Matches your SellPage logic)
  const filteredPosts = selected.length > 0
    ? posts.filter(post => 
        selected.some(s => s.toLowerCase() === post.category.toLowerCase())
      )
    : posts;

  return (
    <Box sx={{ p: 2, pb: 10 }}>
      
      {/* Category Chips */}
      <Box
        sx={{
          display: 'flex',
          gap: 1,
          flexWrap: 'wrap',
          mb: 3,
          justifyContent: 'center'
        }}
      >
        {categories.map((cat) => (
          <Chip
            key={cat}
            label={cat}
            onClick={() =>
              setSelected((prev) =>
                prev.includes(cat)
                  ? prev.filter((c) => c !== cat) // Remove if already there
                  : [...prev, cat]                // Add to array if not there
              )
            }
            icon={
              selected.includes(cat) ? (
                <DoneIcon sx={{ color: 'white !important' }} />
              ) : undefined
            }
            sx={
              selected.includes(cat)
                ? {
                    backgroundColor: '#000',
                    color: 'white',
                    '&:hover': { backgroundColor: '#333' }
                  }
                : {
                    backgroundColor: '#f5f5f5',
                    color: '#000'
                  }
            }
          />
        ))}
      </Box>

      {/* Loading */}
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
          <CircularProgress color="inherit" />
        </Box>
      )}

      {/* Posts List */}
      <List
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 1.5,
          overflowY: 'auto',
          maxHeight: 'calc(100vh - 160px)'
        }}
      >
        {filteredPosts.map((post) => (
          <Paper
            key={post.id}
            elevation={0}
            sx={{
              border: '1px solid #e0e0e0',
              borderRadius: 2,
              '&:hover': { boxShadow: 1 }
            }}
          >
            <ListItem
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 2
              }}
            >
              {/* LEFT SIDE (Post Content) */}
              <Box>
                <Typography variant="body1" fontWeight={600}>
                  {post.post_text}
                </Typography>
                
                <Chip 
                  label={post.category} 
                  size="small" 
                  sx={{ height: 20, fontSize: '0.7rem', mt: 0.5, mb: 1 }} 
                />

                {post.post_desc && (
                  <Typography variant="body2" color="text.secondary">
                    {post.post_desc}
                  </Typography>
                )}
              </Box>

              {/* RIGHT SIDE (Name + Avatar) */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1
                }}
              >
                <Typography variant="body2" fontWeight={500}>
                  {post.user_name}
                </Typography>

                <Avatar sx={{ width: 40, height: 40, bgcolor: '#eee', color: '#000', fontSize: 16 }}>
                  {post.user_name?.[0]}
                </Avatar>
              </Box>
            </ListItem>
          </Paper>
        ))}
      </List>

      {!loading && filteredPosts.length === 0 && (
        <Typography align="center" sx={{ mt: 5, color: 'text.secondary' }}>
          No posts found for the selected categories.
        </Typography>
      )}
    </Box>
  );
}