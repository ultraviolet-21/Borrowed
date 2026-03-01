'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import DoneIcon from '@mui/icons-material/Done';

const categories = ['Spices', 'Baking', 'Medicine', 'Beverages', 'Snacks'];

const mockItems = [
  { id: 1, item: '1 teaspoon of Nutmeg', time: '25m ago', user: 'Elianna', note: null },
  { id: 2, item: '2 cups of milk', time: '45m ago', user: 'Jason', note: '"Forgot I ran out last night!"' },
  { id: 3, item: 'Advil', time: '1 hr ago', user: 'Rubie', note: '"Preferably the Liqui-gel kind!"' },
  { id: 4, item: '3 cans of pineapple juice', time: '1 hr ago', user: 'Li', note: null },
  { id: 5, item: '1 cup of flour', time: '1 hr ago', user: 'Janice', note: '"Making beef stew"' },
  { id: 6, item: '1 garlic clover', time: '1 hr ago', user: 'Deryk', note: null },
  { id: 7, item: '1 stick of butter', time: '2 hr ago', user: 'Leah', note: null },
];

export default function FeedPage() {
  const [selected, setSelected] = useState<string[]>(['Spices']);

  return (
    <Box sx={{ p: 2, pb: 10 }}>
      {/* Category chips */}
      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3, pb: 1, justifyContent: 'center' }}>
        {categories.map((cat) => (
          <Chip
          key={cat}
          label={cat}
          onClick={() => setSelected(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat])}
          icon={selected.includes(cat) ? <DoneIcon sx={{ color: 'white !important' }} /> : undefined}
          sx={selected.includes(cat) ? {
            backgroundColor: '#000000',
            color: 'white',
          } : {
            border: 'none',
            backgroundColor: '#f5f5f5',
            color: '#000000',
          }}
          />
        ))}
      </Box>

      {/* Item list */}
      <List sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, overflowY: 'auto', maxHeight: 'calc(100vh - 160px)' }}>
        {mockItems.map((item) => (
          <Paper key={item.id} elevation={0} sx={{ border: '1px solid #7DCDD3', borderRadius: 2 }}>
            <ListItem sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="body1" fontWeight={500}>
                  {item.item} • {item.time}
                </Typography>
                {item.note && (
                  <Typography variant="body2" color="text.secondary">
                    {item.note}
                  </Typography>
                )}
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" color="text.secondary">{item.user}</Typography>
                <Avatar sx={{ width: 48, height: 48 }} />
              </Box>
            </ListItem>
          </Paper>
        ))}
      </List>
    </Box>
  );
}