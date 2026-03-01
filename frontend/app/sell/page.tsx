'use client';
import { useState, useEffect } from 'react';
import {
  Box, Chip, Typography, Card, CardContent, CardMedia,
  Modal, IconButton, Button, CircularProgress, Fade
} from '@mui/material';
import DoneIcon from '@mui/icons-material/Done';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });
const CATEGORIES = ['Clothes', 'Electronics', 'Toys', 'Furniture', 'Jewelry', 'Services'];

interface Post {
  id: number;
  post_type: string;
  category: string;
  post_text: string;
  post_desc: string;
  brand: string;
  material: string;
  condition: string;
  user_name: string;
}

export default function SellPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<string[]>([]);
  const [openItem, setOpenItem] = useState<Post | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        // Ensure your Flask backend is running on port 5000
        const response = await fetch('http://127.0.0.1:5000/sell');
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const filteredPosts = selected.length > 0
    ? posts.filter(p => selected.some(s => s.toLowerCase() === p.category.toLowerCase()))
    : posts;

  return (
    <Box sx={{ p: 4, bgcolor: '#fff', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* 1. Category Selection Filter */}
      <Box sx={{ mb: 4, display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
        {CATEGORIES.map((cat) => {
          const isSelected = selected.includes(cat);
          return (
            <Chip
              key={cat}
              label={cat}
              onClick={() => setSelected(prev => 
                isSelected ? prev.filter(c => c !== cat) : [...prev, cat]
              )}
              icon={isSelected ? <DoneIcon sx={{ color: 'inherit !important' }} /> : undefined}
              sx={{
                transition: '0.2s',
                bgcolor: isSelected ? 'black' : '#f0f0f0',
                color: isSelected ? 'white' : 'black',
                '&:hover': { bgcolor: isSelected ? '#333' : '#e0e0e0' }
              }}
            />
          );
        })}
      </Box>

      {/* 2. Main Content Area */}
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress color="inherit" />
        </Box>
      ) : filteredPosts.length === 0 ? (
        <Box sx={{ textAlign: 'center', mt: 5 }}>
          <Typography color="text.secondary">No items found.</Typography>
        </Box>
      ) : (
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 3 }}>
          {filteredPosts.map((post) => (
            <Fade in key={post.id}>
              <Card 
                onClick={() => setOpenItem(post)}
                sx={{ 
                  cursor: 'pointer', 
                  borderRadius: 3, 
                  border: '1px solid #eee', 
                  boxShadow: 'none', 
                  transition: '0.2s',
                  '&:hover': { boxShadow: '0 8px 24px rgba(0,0,0,0.1)', transform: 'translateY(-2px)' } 
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={`https://placehold.co/400x400?text=${post.category}`}
                  alt={post.post_text}
                />
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1rem', fontFamily: inter.style.fontFamily }}>
                    {post.post_text}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {post.brand} • {post.condition}
                  </Typography>
                </CardContent>
              </Card>
            </Fade>
          ))}
        </Box>
      )}

      {/* 3. Detailed Item Modal */}
      <Modal open={!!openItem} onClose={() => setOpenItem(null)}>
        <Box sx={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          width: { xs: '90%', md: 700 }, bgcolor: 'white', borderRadius: 4, p: 4, outline: 'none',
          boxShadow: 24
        }}>
          {openItem && (
            <Box sx={{ display: 'flex', gap: 4, flexDirection: { xs: 'column', md: 'row' } }}>
              <Box sx={{ flex: 1 }}>
                 <img 
                    src={`https://placehold.co/400x400?text=${openItem.category}`} 
                    style={{ width: '100%', borderRadius: '16px', objectFit: 'cover' }} 
                    alt="Placeholder"
                 />
              </Box>
              <Box sx={{ flex: 1.2 }}>
                <Typography variant="overline" color="primary" sx={{ fontWeight: 700, letterSpacing: 1 }}>
                  {openItem.category}
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, fontFamily: inter.style.fontFamily }}>
                  {openItem.post_text}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                  {openItem.post_desc}
                </Typography>
                
                <Box sx={{ bgcolor: '#f9f9f9', p: 2, borderRadius: 2, mb: 4 }}>
                   <Typography variant="body2" sx={{ mb: 0.5 }}><strong>Brand:</strong> {openItem.brand || 'N/A'}</Typography>
                   <Typography variant="body2" sx={{ mb: 0.5 }}><strong>Material:</strong> {openItem.material || 'N/A'}</Typography>
                   <Typography variant="body2" sx={{ mb: 0.5 }}><strong>Condition:</strong> {openItem.condition || 'N/A'}</Typography>
                   <Typography variant="body2"><strong>Posted by:</strong> {openItem.user_name}</Typography>
                </Box>

                <Button 
                  fullWidth 
                  variant="contained" 
                  sx={{ bgcolor: 'black', color: 'white', py: 1.5, borderRadius: 2, fontWeight: 600, '&:hover': { bgcolor: '#333' } }}
                >
                  Message {openItem.user_name.split(' ')[0]}
                </Button>
              </Box>
            </Box>
          )}
        </Box>
      </Modal>
    </Box>
  );
}