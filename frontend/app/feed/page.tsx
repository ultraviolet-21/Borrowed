'use client';
import { useState, useEffect, useMemo } from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import DoneIcon from '@mui/icons-material/Done';
import SortMenu from '../../components/SortMenu';

const categories = [
  'Snacks', 'Food', 'Baking', 'Furniture',
  'Outdoors', 'Services', 'Clothing', 'Misc'
];

export default function FeedPage() {
  const [selected, setSelected] = useState<string[]>(['Snacks']);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const category = selected.length === 1 ? selected[0] : null;
        const url = category
          ? `http://localhost:5000/posts?category=${category}`
          : `http://localhost:5000/posts`;
        const res = await fetch(url);
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        console.error('Error fetching posts:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, [selected]);

  const sortedPosts = useMemo(() => {
    return [...posts].sort((a, b) => {
      switch (sort) {
        case 'newest':   return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        case 'oldest':   return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
        case 'category': return (a.category || '').localeCompare(b.category || '');
        case 'user':     return (a.user_name || '').localeCompare(b.user_name || '');
        default:         return 0;
      }
    });
  }, [posts, sort]);

  return (
    <Box sx={{ p: 2, pb: 10 }}>

      {/* Chips + Sort row */}
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mb: 3, px: 6}}>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', flex: 1, justifyContent: 'center' }}>
          {categories.map((cat) => (
            <Chip
              key={cat}
              label={cat}
              onClick={() =>
                setSelected((prev) =>
                  prev.includes(cat) ? prev.filter((c) => c !== cat) : [cat]
                )
              }
              icon={selected.includes(cat) ? <DoneIcon sx={{ color: 'white !important' }} /> : undefined}
              sx={
                selected.includes(cat)
                  ? { backgroundColor: '#000', color: 'white' }
                  : { backgroundColor: '#f5f5f5', color: '#000' }
              }
            />
          ))}
        </Box>
        <SortMenu value={sort} onChange={setSort} />
      </Box>

      {/* Loading */}
      {loading && <Typography align="center">Loading posts...</Typography>}

      {/* Posts List */}
      <List sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, overflowY: 'auto', maxHeight: 'calc(100vh - 160px)' }}>
        {sortedPosts.map((post) => (
          <Paper key={post.id} elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 2 }}>
            <ListItem sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              {/* LEFT SIDE */}
              <Box>
                <Typography variant="body1" fontWeight={600}>{post.post_text}</Typography>
                {post.post_desc && (
                  <Typography variant="body2" color="text.secondary">{post.post_desc}</Typography>
                )}
              </Box>
              {/* RIGHT SIDE */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" fontWeight={500}>{post.user_name}</Typography>
                <Avatar sx={{ width: 40, height: 40 }}>{post.user_name?.[0]}</Avatar>
              </Box>
            </ListItem>
          </Paper>
        ))}
      </List>

      {!loading && posts.length === 0 && (
        <Typography align="center" sx={{ mt: 3 }}>No posts found in this category.</Typography>
      )}
    </Box>
  );
}