'use client';
import { useState } from 'react';
import Paper from '@mui/material/Paper';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import FilterListIcon from '@mui/icons-material/FilterList';
import SortIcon from '@mui/icons-material/Sort';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import NotificationDrawer from '../components/NotificationDrawer';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Fab from '@mui/material/Fab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import ImageIcon from '@mui/icons-material/Image';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';

export default function BottomNav() {
  const [value, setValue] = useState('search');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sortAnchor, setSortAnchor] = useState(null);
  const [postOpen, setPostOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Feed state
  const [feedModalOpen, setFeedModalOpen] = useState(false);
  const [postTitle, setPostTitle] = useState('');
  const [postBody, setPostBody] = useState('');
  const [category, setCategory] = useState('General');
  const [tags, setTags] = useState(['Tag 1']);

  // Sell state
  const [sellModalOpen, setSellModalOpen] = useState(false);
  const [itemName, setItemName] = useState('');
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [itemCategory, setItemCategory] = useState('Clothes');

  // Borrow state
  const [borrowModalOpen, setBorrowModalOpen] = useState(false);
  const [borrowTitle, setBorrowTitle] = useState('');
  const [borrowCategory, setBorrowCategory] = useState('Snacks');
  const [borrowComment, setBorrowComment] = useState('');

  const handleNavChange = (event, newValue) => {
    if (newValue === 'notifications') setDrawerOpen(true);
    if (newValue === 'sort') setSortAnchor(event.currentTarget);
    if (newValue === 'post') { setPostOpen(prev => !prev); setSearchOpen(false); }
    if (newValue === 'search') { setSearchOpen(prev => !prev); setPostOpen(false); }
    setValue(newValue);
  };

  const handleDrawerClose = () => { setDrawerOpen(false); setValue(''); };
  const handleSortClose = () => { setSortAnchor(null); setValue(''); };

  const postOptions = ['Borrow', 'Sell', 'Feed'];

  return (
    <>
      {/* Post popup buttons */}
      {postOpen && (
        <Box sx={{ position: 'fixed', bottom: 100, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 2, zIndex: 1200 }}>
          {postOptions.map((option) => (
            <Fab
              key={option}
              size="medium"
              variant="extended"
              sx={{ bgcolor: '#AEE4E8', '&:hover': { bgcolor: '#7DCDD3' }, px: 2 }}
              onClick={() => {
                setPostOpen(false);
                if (option === 'Feed') setFeedModalOpen(true);
                if (option === 'Sell') setSellModalOpen(true);
                if (option === 'Borrow') setBorrowModalOpen(true);
              }}
            >
              <Typography variant="caption" fontWeight="bold">{option}</Typography>
            </Fab>
          ))}
        </Box>
      )}

      {/* Floating search bar */}
      {searchOpen && (
        <Box sx={{ position: 'fixed', bottom: 100, left: '50%', transform: 'translateX(-50%)', width: 'calc(100% - 64px)', maxWidth: 440, zIndex: 1200 }}>
          <Paper elevation={4} sx={{ borderRadius: '999px', px: 2, py: 0.5 }}>
            <TextField
              fullWidth
              autoFocus
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              variant="standard"
              InputProps={{
                disableUnderline: true,
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />
          </Paper>
        </Box>
      )}

      {/* Feed post modal */}
      <Modal open={feedModalOpen} onClose={() => setFeedModalOpen(false)}>
        <Box sx={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 500, bgcolor: 'background.paper',
          borderRadius: 3, boxShadow: 24, p: 3, outline: 'none',
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <IconButton size="small" onClick={() => setFeedModalOpen(false)}><CloseIcon /></IconButton>
            <Typography fontWeight="bold">Create Post</Typography>
            <Box sx={{ width: 32 }} />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Typography variant="body2">Topic:</Typography>
            <Select size="small" value={category} onChange={(e) => setCategory(e.target.value)}>
              <MenuItem value="General">General</MenuItem>
              <MenuItem value="Food">Food</MenuItem>
              <MenuItem value="Tools">Tools</MenuItem>
              <MenuItem value="Clothes">Clothes</MenuItem>
              <MenuItem value="Electronics">Electronics</MenuItem>
            </Select>
          </Box>
          <TextField fullWidth placeholder="Title" value={postTitle} onChange={(e) => setPostTitle(e.target.value)} variant="outlined" size="small" sx={{ mb: 1 }} />
          <TextField fullWidth multiline rows={4} placeholder="Write your post..." value={postBody} onChange={(e) => setPostBody(e.target.value)} variant="outlined" sx={{ mb: 2 }} />
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
            {tags.map((tag) => (
              <Chip key={tag} label={tag} size="small" onDelete={() => setTags(tags.filter(t => t !== tag))} />
            ))}
          </Box>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <PersonAddIcon fontSize="small" />
              <Typography variant="body2">Tag Members</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <ImageIcon fontSize="small" />
              <Typography variant="body2">Attach Media</Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
            <Button variant="outlined" onClick={() => setFeedModalOpen(false)}>Cancel</Button>
            <Button variant="contained" sx={{ bgcolor: 'black' }} onClick={() => setFeedModalOpen(false)}>Post</Button>
          </Box>
        </Box>
      </Modal>

      {/* Sell post modal */}
      <Modal open={sellModalOpen} onClose={() => setSellModalOpen(false)}>
        <Box sx={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 500, bgcolor: 'background.paper',
          borderRadius: 3, boxShadow: 24, p: 3, outline: 'none',
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <IconButton size="small" onClick={() => setSellModalOpen(false)}><CloseIcon /></IconButton>
            <Typography fontWeight="bold">List an Item</Typography>
            <Box sx={{ width: 32 }} />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Typography variant="body2">Category:</Typography>
            <Select size="small" value={itemCategory} onChange={(e) => setItemCategory(e.target.value)}>
              <MenuItem value="Clothes">Clothes</MenuItem>
              <MenuItem value="Electronics">Electronics</MenuItem>
              <MenuItem value="Toys">Toys</MenuItem>
              <MenuItem value="Furniture">Furniture</MenuItem>
              <MenuItem value="Jewelry">Jewelry</MenuItem>
              <MenuItem value="Services">Services</MenuItem>
            </Select>
          </Box>
          <TextField fullWidth placeholder="Item Name" value={itemName} onChange={(e) => setItemName(e.target.value)} variant="outlined" size="small" sx={{ mb: 1.5 }} />
          <TextField fullWidth placeholder="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} variant="outlined" size="small" sx={{ mb: 1.5 }} />
          <TextField
            fullWidth
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            variant="outlined"
            size="small"
            sx={{ mb: 1.5 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <AttachMoneyIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
          />
          <TextField fullWidth multiline rows={3} placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} variant="outlined" sx={{ mb: 2 }} />
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3, cursor: 'pointer' }}>
            <ImageIcon fontSize="small" />
            <Typography variant="body2">Add Photos (up to 5)</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
            <Button variant="outlined" onClick={() => setSellModalOpen(false)}>Cancel</Button>
            <Button variant="contained" sx={{ bgcolor: 'black' }} onClick={async () => {
              await fetch('http://localhost:5000/sell', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ item_name: itemName, brand, price, description, category: itemCategory }),
              });
              setSellModalOpen(false);
              setItemName(''); setBrand(''); setPrice(''); setDescription(''); setItemCategory('Clothes');
              window.location.href = '/sell';
            }}>Post</Button>
          </Box>
        </Box>
      </Modal>

      {/* Borrow post modal */}
      <Modal open={borrowModalOpen} onClose={() => setBorrowModalOpen(false)}>
        <Box sx={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 500, bgcolor: 'background.paper',
          borderRadius: 3, boxShadow: 24, p: 3, outline: 'none',
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <IconButton size="small" onClick={() => setBorrowModalOpen(false)}><CloseIcon /></IconButton>
            <Typography fontWeight="bold">Request to Borrow</Typography>
            <Box sx={{ width: 32 }} />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Typography variant="body2">Category:</Typography>
            <Select size="small" value={borrowCategory} onChange={(e) => setBorrowCategory(e.target.value)}>
              <MenuItem value="Snacks">Snacks</MenuItem>
              <MenuItem value="Food">Food</MenuItem>
              <MenuItem value="Baking">Baking</MenuItem>
              <MenuItem value="Furniture">Furniture</MenuItem>
              <MenuItem value="Outdoors">Outdoors</MenuItem>
              <MenuItem value="Services">Services</MenuItem>
              <MenuItem value="Clothing">Clothing</MenuItem>
              <MenuItem value="Tools">Tools</MenuItem>
              <MenuItem value="Misc">Misc</MenuItem>
            </Select>
          </Box>
          <TextField fullWidth placeholder="What do you need?" value={borrowTitle} onChange={(e) => setBorrowTitle(e.target.value)} variant="outlined" size="small" sx={{ mb: 1.5 }} />
          <TextField fullWidth multiline rows={3} placeholder="Optional comment..." value={borrowComment} onChange={(e) => setBorrowComment(e.target.value)} variant="outlined" sx={{ mb: 2 }} />
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
            <Button variant="outlined" onClick={() => setBorrowModalOpen(false)}>Cancel</Button>
            <Button variant="contained" sx={{ bgcolor: 'black' }} onClick={async () => {
              await fetch('http://localhost:5000/borrow', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ title: borrowTitle, category: borrowCategory, comment: borrowComment }),
              });
              setBorrowModalOpen(false);
              setBorrowTitle(''); setBorrowCategory('Snacks'); setBorrowComment('');
              window.location.href = '/borrow';
            }}>Post</Button>
          </Box>
        </Box>
      </Modal>

      <Paper
        sx={{
          position: 'fixed', bottom: 24, left: '50%',
          transform: 'translateX(-50%)',
          width: 'calc(100% - 32px)', maxWidth: 480,
          borderRadius: '999px',
          bgcolor: 'rgba(174, 228, 232, 0.7)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          overflow: 'hidden',
          boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
          border: '1px solid rgba(255,255,255,0.3)',
        }}
        elevation={0}
      >
        <BottomNavigation
          value={value}
          onChange={handleNavChange}
          sx={{
            bgcolor: 'transparent',
            borderRadius: '999px',
            height: 64,
          }}
        >
          <BottomNavigationAction label="Search" value="search" icon={<SearchIcon />} />
          <BottomNavigationAction label="Post" value="post" icon={<AddCircleIcon />} />
          <BottomNavigationAction label="Notifications" value="notifications" icon={<NotificationsIcon />} />
        </BottomNavigation>
        <NotificationDrawer open={drawerOpen} onClose={handleDrawerClose} />
      </Paper>

      <Menu
        anchorEl={sortAnchor}
        open={Boolean(sortAnchor)}
        onClose={handleSortClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        transformOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <MenuItem onClick={handleSortClose}>Date (most recent)</MenuItem>
        <MenuItem onClick={handleSortClose}>Category</MenuItem>
        <MenuItem onClick={handleSortClose}>User</MenuItem>
      </Menu>
    </>
  );
}