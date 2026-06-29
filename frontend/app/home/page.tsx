'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';

const mockPosts = [
  {
    id: 1,
    user: 'Elianna',
    time: '25m ago',
    content: 'Watch out for the wasp nest in the community garden!',
    image: '/logoideas.png',
  },
  {
    id: 2,
    user: 'Jason',
    time: '45m ago',
    content: 'Does anyone know of a good taco place nearby?',
    image: null,
  },
  {
    id: 3,
    user: 'Rubie',
    time: '1 hr ago',
    content: 'Just threw a party and have so much leftover food (cake, cookies, veggie dumplings, iced tea, etc). Free for anyone who wants to come pick some up!',
    image: null,
  },
  {
    id: 4,
    user: 'Li',
    time: '1 hr ago',
    content: 'I think I dropped my lanyard in the laundry room. If anyone finds it, please let me know!',
    image: null,
  },
];

export default function HomePage() {
  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', p: 3, pb: 10 }}>
      <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>Feed</Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {mockPosts.map((post) => (
          <Paper key={post.id} elevation={0} sx={{ border: '1px solid #7DCDD3', borderRadius: 2, p: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Avatar sx={{ width: 36, height: 36 }} />
              <Box>
                <Typography variant="body2" fontWeight="bold">{post.user}</Typography>
                <Typography variant="caption" color="text.secondary">{post.time}</Typography>
              </Box>
            </Box>
            <Typography variant="body2" sx={{ mb: post.image ? 1.5 : 0 }}>{post.content}</Typography>
            {post.image && (
              <Box
                component="img"
                src={post.image}
                alt="post media"
                sx={{ width: '100%', borderRadius: 2, maxHeight: 300, objectFit: 'cover' }}
              />
            )}
            <Divider sx={{ mt: 1.5, mb: 1 }} />
            <Typography variant="caption" color="text.secondary">Reply</Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}