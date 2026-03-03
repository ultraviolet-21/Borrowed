import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: true, // enables modern color system
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: '#6750A4', // M3 default purple
        },
        secondary: {
          main: '#625B71',
        },
      },
    },
  },
  shape: {
    borderRadius: 16, // M3 uses larger rounded corners
  },
});

export default theme;