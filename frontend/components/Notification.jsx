import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';

// Use anchor="right" or "left"
<Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
  {list}
</Drawer>
