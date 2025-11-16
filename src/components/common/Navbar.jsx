import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Avatar, Menu, MenuItem, IconButton } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import VisibilityIcon from '@mui/icons-material/Visibility';
import MenuIcon from '@mui/icons-material/Menu';
import { useAuth } from '../../util/AuthContext';

function Navbar() {
  const navigate = useNavigate();
  const { user, profile, signOut, isAuthenticated, isAdmin } = useAuth();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [mobileMenuAnchor, setMobileMenuAnchor] = React.useState(null);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMobileMenuOpen = (event) => {
    setMobileMenuAnchor(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMenuAnchor(null);
  };

  const handleSignOut = async () => {
    await signOut();
    handleClose();
    handleMobileMenuClose();
    navigate('/');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <VisibilityIcon sx={{ mr: 2 }} />
        <Typography 
          variant="h6" 
          component="div" 
          sx={{ flexGrow: 1, cursor: 'pointer' }}
          onClick={() => navigate('/')}
        >
          EduSoft
        </Typography>

        {/* Desktop Navigation */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
          {isAuthenticated ? (
            <>
              <Button color="inherit" onClick={() => navigate('/learn')}>
                Learn
              </Button>
              <Button color="inherit" onClick={() => navigate('/interactive')}>
                Demo
              </Button>
              <Button color="inherit" onClick={() => navigate('/assessments')}>
                Assessments
              </Button>
              <Button color="inherit" onClick={() => navigate('/leaderboard')}>
                Leaderboard
              </Button>
              {isAdmin && (
                <Button 
                  color="inherit" 
                  onClick={() => navigate('/admin/analytics')}
                  sx={{ 
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                    '&:hover': {
                      bgcolor: 'rgba(255, 255, 255, 0.2)',
                    }
                  }}
                >
                  Analytics
                </Button>
              )}
              <Avatar
                onClick={handleMenu}
                sx={{
                  bgcolor: 'secondary.main',
                  cursor: 'pointer',
                  ml: 2,
                  width: 36,
                  height: 36,
                }}
              >
                {profile?.email?.[0]?.toUpperCase() || 'U'}
              </Avatar>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                <MenuItem disabled>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    {profile?.email}
                  </Typography>
                </MenuItem>
                {isAdmin && (
                  <MenuItem onClick={() => { handleClose(); navigate('/admin/analytics'); }}>
                    Analytics
                  </MenuItem>
                )}
                <MenuItem onClick={handleSignOut}>Sign Out</MenuItem>
              </Menu>
            </>
          ) : (
            <>
            </>
          )}
        </Box>

        {/* Mobile Menu Icon */}
        <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
          {isAuthenticated ? (
            <>
              <IconButton
                size="large"
                color="inherit"
                onClick={handleMobileMenuOpen}
              >
                <MenuIcon />
              </IconButton>
              <Menu
                anchorEl={mobileMenuAnchor}
                open={Boolean(mobileMenuAnchor)}
                onClose={handleMobileMenuClose}
              >
                <MenuItem onClick={() => { handleMobileMenuClose(); navigate('/learn'); }}>
                  Learn
                </MenuItem>
                <MenuItem onClick={() => { handleMobileMenuClose(); navigate('/interactive'); }}>
                  Demo
                </MenuItem>
                <MenuItem onClick={() => { handleMobileMenuClose(); navigate('/assessments'); }}>
                  Assessments
                </MenuItem>
                <MenuItem onClick={() => { handleMobileMenuClose(); navigate('/leaderboard'); }}>
                  Leaderboard
                </MenuItem>
                {isAdmin && (
                  <MenuItem onClick={() => { handleMobileMenuClose(); navigate('/admin/analytics'); }}>
                    Analytics
                  </MenuItem>
                )}
                <MenuItem disabled>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    {profile?.email}
                  </Typography>
                </MenuItem>
                <MenuItem onClick={() => { 
                  handleMobileMenuClose(); 
                  signOut().then(() => navigate('/'));
                }}>
                  Sign Out
                </MenuItem>
              </Menu>
            </>
          ) : (
            <>
              <Button color="inherit" onClick={() => navigate('/login')} size="small">
                Login
              </Button>
              <Button
                variant="contained"
                color="secondary"
                onClick={() => navigate('/signup')}
                size="small"
                sx={{ ml: 1 }}
              >
                Sign Up
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
