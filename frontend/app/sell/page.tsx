'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import DoneIcon from '@mui/icons-material/Done';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });
const categories = ['Clothes', 'Electronics', 'Toys', 'Furniture', 'Jewelry', 'Services'];

const mockItems = [
  { id: 1, title: 'Black Leggings [S]', brand: 'Nike', material: 'Polyester' },
  { id: 2, title: 'White bucket hat', brand: 'H&M', material: 'Cotton' },
  { id: 3, title: 'White button down sweater [L]', brand: 'Zara', material: 'Wool blend' },
  { id: 4, title: 'Blue Denim Jacket [M]', brand: "Levi's", material: 'Denim' },
  { id: 5, title: 'Running Shoes [8]', brand: 'Adidas', material: 'Mesh' },
  { id: 6, title: 'Floral Dress [XS]', brand: 'Urban Outfitters', material: 'Chiffon' },
];

export default function SellPage() {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 64px)' }}>
      <Box sx={{ p: 3, pb: 1 }}>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
          {categories.map((cat) => (
            <Chip
              key={cat}
              label={cat}
              onClick={() => setSelected(prev =>
                prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
              )}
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

      <Box sx={{ overflowY: 'auto', p: 3, pt: 2, pb: 10, flexGrow: 1 }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          {mockItems.map((item) => (
            <Box key={item.id} sx={{ width: 'calc(33% - 16px)' }}>
              <Card elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 2 }}>
                <CardMedia
                  component="img"
                  height="240"
                  image="https://placehold.co/600x400?text=Image+Placeholder"
                  alt={item.title}
                  sx={{ bgcolor: '#f0f0f0', objectFit: 'cover'}}
                />
                <CardContent>
                  <Typography variant="subtitle1" fontWeight="bold" sx={{ fontFamily: inter.style.fontFamily, fontSize: 16, fontWeight: 600 }}>{item.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontFamily: inter.style.fontFamily, fontSize: 14, fontWeight: 400 }}>Brand: {item.brand}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontFamily: inter.style.fontFamily, fontSize: 1, fontWeight: 400 }}>Material: {item.material}</Typography>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}