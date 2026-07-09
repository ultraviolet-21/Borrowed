'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Switch from '@mui/material/Switch';
import Alert from '@mui/material/Alert';

const API_BASE = 'http://localhost:5000';

const sidebarOptions = [
  'Edit Profile',
  'Change Password',
  'Notifications',
  'My Pantry',
];

export default function ProfilePage() {
  const [selected, setSelected] = useState('Edit Profile');
  const [name, setName] = useState('Jane Doe');
  const [username, setUsername] = useState('janedoe');
  const [bio, setBio] = useState('');
  const [email, setEmail] = useState('jane@example.com');
  const [phone, setPhone] = useState('');
  const [addy, setAdress] = useState('');
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [updatingPassword, setUpdatingPassword] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState('');
  const [smsNotifications, setSmsNotifications] = useState('');
  const [pushNotifications, setPushNotifications] = useState('');
  const [mentions, setMentions] = useState(true);
  const [thread, setThread] = useState(true);
  const [messages, setMessages] = useState(true);
  const [matches, setMatches] = useState(false);
  const [pantryItems, setPantryItems] = useState(['']);

  const handlePantryChange = (index: number, value: string) => {
    const updated = [...pantryItems];
    updated[index] = value;
    setPantryItems(updated);
  };

  const handleAddAnother = () => {
    setPantryItems([...pantryItems, '']);
  };

  const handleUpdatePassword = async () => {
    setPasswordError('');
    setPasswordSuccess('');

    if (!oldPassword || !newPassword || !confirmPassword) {
      setPasswordError('Please fill out all password fields.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match.');
      return;
    }

    setUpdatingPassword(true);
    try {
      const res = await fetch(`${API_BASE}/update_password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ old_password: oldPassword, new_password: newPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        setPasswordSuccess('Password updated successfully.');
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setPasswordError(data.error || 'Failed to update password.');
      }
    } catch {
      setPasswordError('Could not reach the server. Is the backend running?');
    } finally {
      setUpdatingPassword(false);
    }
  };

  return (
    <Box sx={{ display: 'flex', height: 'calc(100vh - 64px)' }}>
      {/* Sidebar */}
      <Box sx={{ width: 220, borderRight: '1px solid #e0e0e0', pt: 2 }}>
        <List>
          {sidebarOptions.map((option) => (
            <ListItemButton
              key={option}
              selected={selected === option}
              onClick={() => setSelected(option)}
              sx={{ borderRadius: 1 }}
            >
              <ListItemText primary={option} primaryTypographyProps={{ fontSize: 14 }} />
            </ListItemButton>
          ))}
        </List>
        <Divider sx={{ my: 1 }} />
        <Button color="error" size="small" sx={{ ml: 2 }}>
          Report an Issue
        </Button>
      </Box>

      {/* Main content */}
      <Box sx={{ flexGrow: 1, p: 4, overflowY: 'auto', display: 'flex', justifyContent: 'center' }}>
        <Box sx={{ maxWidth: 500, width: '100%' }}>
        {selected === 'Change Password' ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, maxWidth: 400 }}>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>Change Password</Typography>
            <Box>
              <Typography variant="caption" color="text.secondary">Old Password</Typography>
              <TextField fullWidth size="small" type="password" placeholder="Enter old password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} />
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">New Password</Typography>
              <TextField fullWidth size="small" type="password" placeholder="Enter new password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Re-enter New Password</Typography>
              <TextField fullWidth size="small" type="password" placeholder="Confirm new password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            </Box>
            {passwordError && <Alert severity="error">{passwordError}</Alert>}
            {passwordSuccess && <Alert severity="success">{passwordSuccess}</Alert>}
            <Button variant="contained" sx={{ borderRadius: 2, mt: 1 }} onClick={handleUpdatePassword} disabled={updatingPassword}>
              {updatingPassword ? 'Updating...' : 'Update Password'}
            </Button>
          </Box>
        ) : selected === 'Notifications' ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, maxWidth: 400 }}>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>Notifications</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" fontWeight="bold">Mentions</Typography>
                <Typography variant="caption" color="text.secondary">Be notified when mentioned in a post</Typography>
              </Box>
              <Switch checked={mentions} onChange={() => setMentions(!mentions)} />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" fontWeight="bold">Thread</Typography>
                <Typography variant="caption" color="text.secondary">Get notified when a thread you are following has a new update</Typography>
              </Box>
              <Switch checked={thread} onChange={() => setThread(!thread)} />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" fontWeight="bold">Messages</Typography>
                <Typography variant="caption" color="text.secondary">Be notified when you receive a new message</Typography>
              </Box>
              <Switch checked={messages} onChange={() => setMessages(!messages)} />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" fontWeight="bold">Matches</Typography>
                <Typography variant="caption" color="text.secondary">Be notified when an item in your pantry matches a borrow request</Typography>
              </Box>
              <Switch checked={matches} onChange={() => setMatches(!matches)} />
            </Box>
            <Button variant="contained" sx={{ borderRadius: 2, mt: 1 }}>
              Save
            </Button>
          </Box>
        ) : selected === 'My Pantry' ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, maxWidth: 400 }}>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>My Pantry</Typography>
            <Typography variant="body2" color="text.secondary">What do you currently have?</Typography>
            {pantryItems.map((item, index) => (
              <Box key={index}>
                <Typography variant="caption" color="text.secondary">Item {index + 1}</Typography>
                <TextField fullWidth size="small" placeholder="e.g. Sugar, Eggs, Drill..." value={item} onChange={(e) => handlePantryChange(index, e.target.value)} />
              </Box>
            ))}
            <Button variant="text" onClick={handleAddAnother} sx={{ alignSelf: 'flex-start', textTransform: 'none' }}>
              + Add another
            </Button>
            <Button variant="contained" sx={{ borderRadius: 2, mt: 1 }}>
              Save
            </Button>
          </Box>
        ) : (
          <>
            {/* Avatar */}
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 3 }}>
              <Box sx={{ position: 'relative' }}>
                <Avatar sx={{ width: 70, height: 70 }} />
                <IconButton size="small" sx={{ position: 'absolute', bottom: 0, right: -4, bgcolor: 'white', border: '1px solid #e0e0e0' }}>
                  <EditIcon fontSize="small" />
                </IconButton>
              </Box>
              <Box>
                <Typography fontWeight="bold">{username}</Typography>
                <Typography variant="body2" color="primary">Change Profile Photo</Typography>
              </Box>
            </Box>

            {/* Form fields */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <Box>
                <Typography variant="caption" color="text.secondary">Name</Typography>
                <TextField fullWidth size="small" value={name} onChange={(e) => setName(e.target.value)} />
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">Username</Typography>
                <TextField fullWidth size="small" value={username} onChange={(e) => setUsername(e.target.value)} />
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">Address</Typography>
                <TextField fullWidth size="small" placeholder="Add address" value={addy} onChange={(e) => setAdress(e.target.value)} />
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">Bio</Typography>
                <TextField fullWidth size="small" multiline rows={3} placeholder="Write a short bio..." value={bio} onChange={(e) => setBio(e.target.value)} />
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">Email</Typography>
                <TextField fullWidth size="small" value={email} onChange={(e) => setEmail(e.target.value)} />
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">Phone Number</Typography>
                <TextField fullWidth size="small" placeholder="Add a phone number" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </Box>
              <Button variant="contained" sx={{ borderRadius: 2, mt: 1 }}>
                Save
              </Button>
            </Box>
          </>
        )}
        </Box>
      </Box>
      <Box sx={{ flexGrow: 1, p: 4, overflowY: 'auto' }}>
        {selected === "Push Notifications" && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, maxWidth: 400 }}>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>Push Notification Preferences</Typography>
            <Box>
              <Typography variant="caption" color="text.secondary">Allow Push Notifications</Typography>
              <TextField fullWidth size="small" placeholder="Yes or No" value={pushNotifications} onChange={(e) => setPushNotifications(e.target.value)} />
            </Box>
            <Button variant="contained" sx={{ borderRadius: 2, mt: 1 }}>
              Update Preferences
            </Button>
          </Box>
        )}
      </Box>

    </Box>
  );
}