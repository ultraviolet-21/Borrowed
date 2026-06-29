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

const sidebarOptions = [
  'Edit Profile',
  'Change Password',
  'Email and SMS',
  'Push Notifications',
  'Manage Contacts',
  'Privacy and Security',
  'Login Activity',
  'Emails from App',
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
  const [emailNotifications, setEmailNotifications] = useState('');
  const [smsNotifications, setSmsNotifications] = useState('');
  const [pushNotifications, setPushNotifications] = useState('');
  const [buttonColor, setButtonColor] = useState('#7DCDD3');

  return (
    <Box sx={{ display: 'flex', height: 'calc(100vh - 64px)', maxWidth: 900, mx: 'auto' }}>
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
          Temporarily Disable Account
        </Button>
      </Box>

      {/* Main content */}
      <Box sx={{ flexGrow: 1, p: 4, overflowY: 'auto' }}>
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
            <Button variant="contained" sx={{ borderRadius: 2, mt: 1, backgroundColor: buttonColor }}>
              Update Password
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
              <Button variant="contained" sx={{ borderRadius: 2, mt: 1, backgroundColor: buttonColor }}>
                Save
              </Button>
            </Box>
          </>
        )}
      </Box>

      <Box sx={{ flexGrow: 1, p: 4, overflowY: 'auto' }}>
        {selected === "Email and SMS" && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, maxWidth: 400 }}>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>Email and SMS Preferences</Typography>
            <Box>
              <Typography variant="caption" color="text.secondary">Email Notifications</Typography>
              <TextField fullWidth size="small" placeholder="Enter email address" value={emailNotifications} onChange={(e) => setEmailNotifications(e.target.value)} />
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">SMS Notifications</Typography>
              <TextField fullWidth size="small" placeholder="Enter phone number" value={smsNotifications} onChange={(e) => setSmsNotifications(e.target.value)} />
            </Box>
            <Button variant="contained" sx={{ borderRadius: 2, mt: 1, backgroundColor: buttonColor }}>
              Update Preferences
            </Button>
          </Box>
        )}
      </Box>

      <Box sx={{ flexGrow: 1, p: 4, overflowY: 'auto' }}>
        {selected === "Push Notifications" && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, maxWidth: 400 }}>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>Push Notification Preferences</Typography>
            <Box>
              <Typography variant="caption" color="text.secondary">Allow Push Notifications</Typography>
              <TextField fullWidth size="small" placeholder="Yes or No" value={pushNotifications} onChange={(e) => setPushNotifications(e.target.value)} />
            </Box>
            <Button variant="contained" sx={{ borderRadius: 2, mt: 1, backgroundColor: buttonColor }}>
              Update Preferences
            </Button>
          </Box>
        )}
      </Box>

    </Box>
  );
}