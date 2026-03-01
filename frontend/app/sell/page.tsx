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
        // Change '127.0.0.1' to 'localhost' if your setup requires it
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
    <Box sx={{ p: 4, bgcolor: '#fff', minHeight: '100vh' }}>
      {/* Category Selection */}
      <Box sx={{ mb: 4, display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
        {CATEGORIES.map((cat) => (
          <Chip
            key={cat}
            label={cat}
            onClick={() => setSelected(prev => 
                prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
            )}
            icon={selected.includes(cat) ? <DoneIcon /> : undefined}
            sx={{
              bgcolor: selected.includes(cat) ? 'black' : '#f0f0f0',
              color: selected.includes(cat) ? 'white' : 'black',
              '&:hover': { bgcolor: selected.includes(cat) ? '#333' : '#e0e0e0' }
            }}
          />
        ))}
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}><CircularProgress /></Box>
      ) : (
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 3 }}>
          {filteredPosts.map((post) => (
            <Fade in key={post.id}>
              <Card 
                onClick={() => setOpenItem(post)}
                sx={{ cursor: 'pointer', borderRadius: 3, border: '1px solid #eee', boxShadow: 'none', '&:hover': { boxShadow: '0 8px 24px rgba(0,0,0,0.1)' } }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={`https://placehold.co/400x400?text=${post.category}`}
                  alt={post.post_text}
                />
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1rem' }}>{post.post_text}</Typography>
                  <Typography variant="body2" color="text.secondary">{post.brand} • {post.condition}</Typography>
                </CardContent>
              </Card>
            </Fade>
          ))}
        </Box>
      )}

      {/* Item Modal */}
      <Modal open={!!openItem} onClose={() => setOpenItem(null)}>
        <Box sx={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          width: { xs: '90%', md: 600 }, bgcolor: 'white', borderRadius: 4, p: 4, outline: 'none'
        }}>
          {openItem && (
            <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', md: 'row' } }}>
              <Box sx={{ flex: 1 }}>
                 <img 
                    src={`https://placehold.co/400x400?text=${openItem.category}`} 
                    style={{ width: '100%', borderRadius: '12px' }} 
                    alt="Placeholder"
                 />
              </Box>
              <Box sx={{ flex: 1.2 }}>
                <Typography variant="overline" color="primary" sx={{ fontWeight: 700 }}>{openItem.category}</Typography>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>{openItem.post_text}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{openItem.post_desc}</Typography>
                
                <Box sx={{ bgcolor: '#f9f9f9', p: 2, borderRadius: 2, mb: 3 }}>
                   <Typography variant="body2"><strong>Brand:</strong> {openItem.brand}</Typography>
                   <Typography variant="body2"><strong>Material:</strong> {openItem.material}</Typography>
                   <Typography variant="body2"><strong>Condition:</strong> {openItem.condition}</Typography>
                   <Typography variant="body2"><strong>Posted by:</strong> {openItem.user_name}</Typography>
                </Box>

                <Button fullWidth variant="contained" sx={{ bgcolor: 'black', color: 'white', py: 1.5, borderRadius: 2 }}>
                  Message Seller
                </Button>
              </Box>
            </Box>
          )}
        </Box>
      </Modal>
    </Box>
  );
}