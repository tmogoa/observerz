import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Paper, Tabs, Tab, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../util/AuthContext';

function AuthPage() {
  const [tab, setTab] = useState(0);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  const handleTabChange = (e, v) => {
    setTab(v);
    setError('');
    setSuccess('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    if (tab === 1) {
      if (password !== confirmPassword) {
        setError('Passwords do not match');
        setLoading(false);
        return;
      }
    }

    if (tab === 0) {
      const { error } = await signIn(email, password);
      if (error) {
        setError(error.message);
        setLoading(false);
      } else {
        navigate('/learn');
      }
    } else {
      const { error } = await signUp(email, password);
      if (error) {
        setError(error.message);
        setLoading(false);
      } else {
        setSuccess('Account created! Please check your email to confirm your account, then sign in.');
        setTab(0);
        setEmail('');
        setPassword('');
        setConfirmPassword('');
        setLoading(false);
      }
    }
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      <Paper sx={{ p: 4, maxWidth: 400, width: '100%', boxShadow: 3 }}>
        <Typography variant="h4" mb={3} textAlign="center" fontWeight="600">
          Welcome to EduSoft
        </Typography>

        <Tabs value={tab} onChange={handleTabChange} centered sx={{ mb: 3 }}>
          <Tab label="Sign In" />
          <Tab label="Sign Up" />
        </Tabs>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            sx={{ mb: tab === 1 ? 2 : 3 }}
            helperText="At least 6 characters"
          />
          
          {tab === 1 && (
            <TextField
              fullWidth
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              sx={{ mb: 3 }}
              error={confirmPassword.length > 0 && password !== confirmPassword}
              helperText={confirmPassword.length > 0 && password !== confirmPassword ? "Passwords don't match" : ""}
            />
          )}

          <Button 
            type="submit" 
            fullWidth 
            variant="contained" 
            size="large"
            disabled={loading}
            sx={{ textTransform: 'none', py: 1.5 }}
          >
            {loading ? 'Loading...' : (tab === 0 ? 'Sign In' : 'Sign Up')}
          </Button>
        </form>

        {tab === 0 && (
          <Typography variant="body2" color="text.secondary" textAlign="center" mt={2}>
            Don't have an account? Switch to Sign Up
          </Typography>
        )}
      </Paper>
    </Box>
  );
}

export default AuthPage;
