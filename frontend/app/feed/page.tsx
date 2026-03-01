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
  const [selected, setSelected] = useState<string[]>(['Snacks']);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);

        const category =
          selected.length === 1 ? selected[0] : null;

        const url = new URL('http://localhost:5000/posts');

        if (category) {
          url.searchParams.append('category', category);
        }

        const res = await fetch(url.toString());
        const data = await res.json();

        setPosts(data);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [selected]);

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
                  ? prev.filter((c) => c !== cat)
                  : [cat]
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
                    color: 'white'
                  }
                : {
                    backgroundColor: '#f5f5f5',
                    color: '#000'
                  }
            }
          />
        ))}
      </Box>

      {/* Loading Indicator */}
      {loading && (
        <Typography align="center">
          Loading posts...
        </Typography>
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
        {!loading &&
          posts.map((post) => (
            <Paper
              key={post.id}
              elevation={0}
              sx={{
                border: '1px solid #e0e0e0',
                borderRadius: 2
              }}
            >
              <ListItem
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                {/* LEFT SIDE (Post Content) */}
                <Box>
                  <Typography variant="body1" fontWeight={600}>
                    {post.post_text}
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    Category: {post.category}
                  </Typography>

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

                  <Avatar sx={{ width: 40, height: 40 }}>
                    {post.user_name?.[0]}
                  </Avatar>
                </Box>
              </ListItem>
            </Paper>
          ))}
      </List>

      {/* Empty State */}
      {!loading && posts.length === 0 && (
        <Typography align="center" sx={{ mt: 3 }}>
          No posts found in this category.
        </Typography>
      )}
    </Box>
  );
}