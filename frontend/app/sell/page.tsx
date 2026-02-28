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

const categories = ['Clothes', 'Electronics', 'Toys', 'Furniture', 'Jewelry', 'Services'];


export default function SellPage() {
  const [selected, setSelected] = useState<string[]>(['Spices']);
  return (
    <main>
      <h1>Sell</h1>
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
      </Box>
      
    </main>
  );
}