import React from 'react';
import { Box, Typography, Button, Stack } from '@mui/material';

function CallToAction({ primaryText, highlightText, onPrimaryClick, secondaryText, onSecondaryClick }) {
    const baseStyles = {
        fontWeight: 800,
        fontSize: { xs: '2rem', md: '2.75rem' },
        lineHeight: 1.2,
        letterSpacing: '-0.02em',
    };

    const highlightStyles = {
        color: 'primary.main',
        fontWeight: 'inherit',
        fontSize: 'inherit',
        lineHeight: 'inherit',
        letterSpacing: 'inherit',
    };

    return (
        <Box sx={{ textAlign: 'center', py: { xs: 6, md: 10 }, px: 2 }}>
            {/* Headline-like CTA text */}
            <Typography variant="h4" component="h4" sx={baseStyles} gutterBottom>
                {primaryText.split(highlightText)[0]}
                {highlightText && (
                    <Box component="span" sx={highlightStyles}>
                        {highlightText}
                    </Box>
                )}
                {primaryText.split(highlightText)[1]}
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" mt={4}>
                <Button variant="contained" color="primary" size="large" onClick={onPrimaryClick}>
                    {primaryText.includes('Start') ? 'Start as Guest' : 'Primary Action'}
                </Button>
                <Button variant="outlined" color="primary" size="large" onClick={onSecondaryClick}>
                    {secondaryText || 'Sign Up'}
                </Button>
            </Stack>
        </Box>
    );
}

export default CallToAction;
