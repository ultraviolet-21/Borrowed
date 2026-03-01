'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import DoneIcon from '@mui/icons-material/Done';
import Modal from '@mui/material/Modal';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';

import { Inria_Serif, Inter } from 'next/font/google';

const inriaSerif = Inria_Serif({ subsets: ['latin'], weight: ['400', '700'] });
const inter = Inter({ subsets: ['latin']});

const categories = ['Clothes', 'Electronics', 'Toys', 'Furniture', 'Jewelry', 'Services'];

const mockItems = [
  { id: 1, title: 'Black Leggings [S]', brand: 'Nike', material: 'Polyester', price: 20, tag: 'Clothes' },
  { id: 2, title: 'White bucket hat', brand: 'H&M', material: 'Cotton', price: 10, tag: 'Clothes' },
  { id: 3, title: 'White button down sweater [L]', brand: 'Zara', material: 'Wool blend', price: 35, tag: 'Clothes' },
  { id: 4, title: 'Blue Denim Jacket [M]', brand: "Levi's", material: 'Denim', price: 50, tag: 'Clothes' },
  { id: 5, title: 'Running Shoes [8]', brand: 'Adidas', material: 'Mesh', price: 40, tag: 'Clothes' },
  { id: 6, title: 'Floral Dress [XS]', brand: 'Urban Outfitters', material: 'Chiffon', price: 25, tag: 'Clothes' },
];

export default function SellPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [openItem, setOpenItem] = useState<typeof mockItems[0] | null>(null);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 64px)' }}>
      {/* Category chips */}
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

      {/* Item grid */}
      <Box sx={{ overflowY: 'auto', p: 3, pt: 2, pb: 10, flexGrow: 1 }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          {mockItems.map((item) => (
            <Box key={item.id} sx={{ width: 'calc(33% - 16px)' }}>
              <Card
                elevation={0}
                onClick={() => setOpenItem(item)}
                sx={{ border: '1px solid #e0e0e0', borderRadius: 2, cursor: 'pointer', '&:hover': { boxShadow: 3 } }}
              >
                <CardMedia
                  component="img"
                  height="240"
                  image="https://placehold.co/600x400?text=Image+Placeholder"
                  alt={item.title}
                  sx={{ bgcolor: '#f0f0f0', objectFit: 'cover' }}
                />
                <CardContent>
                  <Typography variant="subtitle1" fontWeight="bold"  sx={{ fontFamily: inter.style.fontFamily, fontSize: 16, fontWeight: 600 }}>{item.title}</Typography>
                  <Typography variant="body2" color="text.secondary"  sx={{ fontFamily: inter.style.fontFamily, fontSize: 16, fontWeight: 600 }}>Brand: {item.brand}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontFamily: inter.style.fontFamily, fontSize: 16, fontWeight: 600 }}>Material: {item.material}</Typography>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Modal */}
      <Modal open={!!openItem} onClose={() => setOpenItem(null)}>
        <Box sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 700,
          bgcolor: 'background.paper',
          borderRadius: 3,
          boxShadow: 24,
          p: 4,
          outline: 'none',
        }}>
          {openItem && (
            <Box sx={{ display: 'flex', gap: 3 }}>
              {/* Image */}
              <Box sx={{ position: 'relative', width: 280, flexShrink: 0 }}>
                <Box sx={{ bgcolor: '#f0f0f0', width: 280, height: 280, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Typography color="text.secondary">No image</Typography>
                </Box>
                <IconButton sx={{ position: 'absolute', top: 8, left: 8, bgcolor: 'white' }}>
                  <FavoriteBorderIcon />
                </IconButton>
              </Box>

              {/* Details */}
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="h6" fontWeight="bold">{openItem.title}</Typography>
                <Chip label={openItem.tag} size="small" sx={{ bgcolor: 'green', color: 'white', mb: 1, mt: 0.5 }} />
                <Typography variant="h4" fontWeight="bold" sx={{ mb: 1 }}>${openItem.price}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Brand: {openItem.brand} · Material: {openItem.material}</Typography>

                <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                  <Select size="small" defaultValue="s" fullWidth>
                    <MenuItem value="s">Size</MenuItem>
                    <MenuItem value="s">S</MenuItem>
                    <MenuItem value="m">M</MenuItem>
                    <MenuItem value="l">L</MenuItem>
                  </Select>
                  <Select size="small" defaultValue="condition" fullWidth>
                    <MenuItem value="condition">Condition</MenuItem>
                    <MenuItem value="new">New</MenuItem>
                    <MenuItem value="used">Used</MenuItem>
                  </Select>
                </Box>

                <Button fullWidth variant="contained" sx={{ bgcolor: 'black', borderRadius: 2, mb: 2 }}>
                  Request to Borrow
                </Button>

                <Accordion elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 2 }}>
                  <AccordionSummary expandIcon={<ExpandLessIcon />}>
                    <Typography fontWeight="bold">Details</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2">
                      {openItem.brand} · {openItem.material} · Great condition, barely used.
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