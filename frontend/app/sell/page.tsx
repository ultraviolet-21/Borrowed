'use client';
import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box, Chip, Typography, Card, CardContent, CardMedia,
  Modal, IconButton, Button, CircularProgress, Fade,
  Accordion, AccordionSummary, AccordionDetails
} from '@mui/material';
import DoneIcon from '@mui/icons-material/Done';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CloseIcon from '@mui/icons-material/Close';
import SortMenu from '../../components/SortMenu'; // Ensure this path is correct

const CATEGORIES = ['Clothes', 'Electronics', 'Toys', 'Furniture', 'Jewelry', 'Services'];

export default function SellPage() {
  const router = useRouter();
  
  // --- STATE ---
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [openItem, setOpenItem] = useState<any | null>(null);
  const [sort, setSort] = useState('newest');
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);

  // Helper: Only returns true if data exists and isn't "N/A"
  const hasValue = (val: string) => val && val.trim().toUpperCase() !== 'N/A' && val.trim() !== '';

  // Helper: Time Ago logic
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

  // --- 1. FETCH DATA ---
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:5000/sell');
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error("Error fetching data:", error);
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

  // --- 2. DELETE LOGIC ---
  const handleDelete = async (postId: number) => {
    await fetch(`http://localhost:5000/posts/${postId}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    setPosts(prev => prev.filter(p => p.id !== postId));
    setOpenItem(null);
  };

  // --- 3. MESSAGING LOGIC ---
  const handleMessageUser = async () => {
    if (!openItem) return;
    try {
      const response = await fetch('http://127.0.0.1:5000/conversations/get_or_create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          post_id: openItem.id,
          lender_id: openItem.user_id, 
        }),
      });
      const data = await response.json();
      if (data.conversation_id) {
        router.push(`/messages?convId=${data.conversation_id}`);
      }
    } catch (error) {
      console.error("Error starting conversation:", error);
    }
  };

  // --- 3. FILTER & SORT LOGIC ---
  const processedPosts = useMemo(() => {
    let filtered = selectedCategories.length > 0
      ? posts.filter(p => selectedCategories.some(cat => cat.toLowerCase() === p.category.toLowerCase()))
      : posts;

    return [...filtered].sort((a, b) => {
      if (sort === 'newest') return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      if (sort === 'oldest') return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      return 0;
    });
  }, [posts, selectedCategories, sort]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh', overflowY: 'auto', bgcolor: '#fff' }}>
      
      {/* Category Chips & Sort Menu */}
      <Box sx={{ pt: 3, px: 4, pb: 4 }}>
        <Box sx={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'center', maxWidth: '80%' }}>
            {CATEGORIES.map((cat) => (
              <Chip
                key={cat}
                label={cat}
                onClick={() => setSelectedCategories(prev =>
                  prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
                )}
                icon={selectedCategories.includes(cat) ? <DoneIcon sx={{ color: 'white !important' }} /> : undefined}
                sx={selectedCategories.includes(cat)
                  ? { backgroundColor: '#000000', color: 'white', height: 40, fontSize: 16, borderRadius: 6 }
                  : { backgroundColor: '#f5f5f5', color: '#000000', height: 40, fontSize: 16, borderRadius: 6 }
                }
              />
            ))}
          </Box>
          <Box sx={{ position: 'absolute', right: 0 }}>
            <SortMenu value={sort} onChange={setSort} />
          </Box>
        </Box>
      </Box>

      {/* Item Grid */}
      <Box sx={{ p: 3, pt: 2, pb: 10, flexGrow: 1 }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}><CircularProgress color="inherit" /></Box>
        ) : (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            {processedPosts.map((post) => (
              <Box key={post.id} sx={{ width: { xs: '100%', sm: 'calc(50% - 16px)', md: 'calc(33.33% - 16px)' } }}>
                <Fade in>
                  <Card
                    elevation={0}
                    onClick={() => setOpenItem(post)}
                    sx={{ border: '1px solid #e0e0e0', borderRadius: 2, cursor: 'pointer', '&:hover': { boxShadow: 3 } }}
                  >
                    <CardMedia
                      component="img"
                      height="240"
                      image={`https://placehold.co/600x400?text=${post.category}`}
                      sx={{ bgcolor: '#f0f0f0', objectFit: 'cover' }}
                    />
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
                          {post.item_name || post.post_text || "Untitled Item"}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {formatTimeAgo(post.created_at)}
                        </Typography>
                      </Box>
                      {hasValue(post.brand) && <Typography color="text.secondary" sx={{ fontSize: 14 }}>Brand: {post.brand}</Typography>}
                      {hasValue(post.condition) && <Typography color="text.secondary" sx={{ fontSize: 14 }}>Condition: {post.condition}</Typography>}
                    </CardContent>
                  </Card>
                </Fade>
              </Box>
            ))}
          </Box>
        )}
      </Box>

      {/* Modal Detail View */}
      <Modal open={!!openItem} onClose={() => setOpenItem(null)}>
        <Box sx={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          width: { xs: '90%', md: 700 }, bgcolor: 'background.paper', borderRadius: 3, p: 4, outline: 'none',
        }}>
          {openItem && (
            <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', md: 'row' } }}>
              <Box sx={{ position: 'relative', width: { xs: '100%', md: 280 }, height: 280, bgcolor: '#f0f0f0', borderRadius: 2 }}>
                <img src={`https://placehold.co/600x600?text=${openItem.category}`} alt="item" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }} />
                <IconButton sx={{ position: 'absolute', top: 8, left: 8, bgcolor: 'white' }}><FavoriteBorderIcon fontSize="small" /></IconButton>
              </Box>

              <Box sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Typography variant="h5" fontWeight="bold">{openItem.item_name || openItem.post_text}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
                    <AccessTimeIcon sx={{ fontSize: 14 }} />
                    <Typography variant="caption">{formatTimeAgo(openItem.created_at)}</Typography>
                  </Box>
                </Box>
                
                <Chip label={openItem.category} size="small" sx={{ bgcolor: '#2e7d32', color: 'white', my: 1 }} />
                <Typography variant="h4" fontWeight="bold" sx={{ mb: 1 }}>${openItem.price || 0}</Typography>
                
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {[
                    hasValue(openItem.brand) ? `Brand: ${openItem.brand}` : null,
                    hasValue(openItem.condition) ? `Condition: ${openItem.condition}` : null,
                    hasValue(openItem.material) ? `Material: ${openItem.material}` : null
                  ].filter(Boolean).join(' · ')}
                </Typography>

                <Button
                  fullWidth variant="contained"
                  onClick={handleMessageUser}
                  sx={{ bgcolor: 'black', color: 'white', borderRadius: 2, mb: 2, py: 1.5, '&:hover': { bgcolor: '#333' } }}
                >
                  Message {openItem.user_name?.split(' ')[0] || 'Seller'}
                </Button>

                {currentUserId === openItem.user_id && (
                  <Button
                    fullWidth variant="outlined"
                    onClick={() => handleDelete(openItem.id)}
                    startIcon={<CloseIcon />}
                    sx={{ borderColor: '#d32f2f', color: '#d32f2f', borderRadius: 2, mb: 2, '&:hover': { bgcolor: '#fdecea', borderColor: '#d32f2f' } }}
                  >
                    Delete Listing
                  </Button>
                )}

                <Accordion defaultExpanded elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 2 }}>
                  <AccordionSummary expandIcon={<ExpandLessIcon />}><Typography fontWeight="bold">Details</Typography></AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" sx={{ color: '#555' }}>
                      {openItem.post_desc || "No description provided."}
                    </Typography>
                    <Typography variant="caption" sx={{ mt: 1, display: 'block', color: '#999' }}>
                      Posted by: {openItem.user_name}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Box>
            </Box>
          )}
        </Box>
      </Modal>
    </Box>
  );
}