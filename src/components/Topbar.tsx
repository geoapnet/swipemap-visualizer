import React from 'react';

import { AppBar, Toolbar, Typography } from '@mui/material';

const Topbar = () => {
  return (
    <>
      <AppBar
        position="fixed"
        color="inherit"
        >
        <Toolbar variant="dense">
          <Typography
            variant="h6"
            noWrap
            sx={{ flexGrow: 1 }}
          >
            Building Damage Visualizer
          </Typography>
        </Toolbar>
      </AppBar>
    </>
  )
}

export default Topbar;