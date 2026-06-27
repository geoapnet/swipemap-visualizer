import React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import Topbar from './components/Topbar';
import MapSpace from './components/MapSpace'

const App = () => {
  const theme = createTheme({
    palette: {
      mode: useMediaQuery('(prefers-color-scheme: dark)') ? 'dark' : 'light',
      primary: {
        main: '#3d5afe',
      },
      secondary: {
        main: '#ff9100',
      },
    },
  });

  return (
    <>
      <CssBaseline />
      <ThemeProvider theme={theme}>
        <Box component="header"
          sx={{
            backgroundColor: 'background.default',
            flexGrow: 1
          }}>
          <Topbar />
        </Box>
        <Box sx={{ height: '75vh', mt: "5rem" }} component="main" >
          <MapSpace />
        </Box>
      </ThemeProvider>
    </>
  );
}

export default App;