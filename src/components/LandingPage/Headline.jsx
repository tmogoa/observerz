import React from 'react';
import { Box, Typography } from '@mui/material';

function Headline({ text, highlight }) {
    if (highlight && text.includes(highlight)) {
        const [before, after] = text.split(highlight);
        return (
            <Box
                sx={{
                    textAlign: 'center',
                    py: { xs: 8, md: 12 },
                    px: 2,
                }}
            >
                <Typography
                    variant="h2"
                    component="h1"
                    sx={{
                        fontWeight: 800,
                        fontSize: { xs: '2.25rem', md: '3.5rem' },
                        lineHeight: 1.2,
                        letterSpacing: '-0.02em',
                    }}
                >
                    {before}
                    <Typography component="span" color="primary" fontWeight="inherit">
                        {highlight}
                    </Typography>
                    {after}
                </Typography>
            </Box>
        );
    }
    return (
        <Box
            sx={{
                textAlign: 'center',
                py: { xs: 8, md: 12 },
                px: 2,
            }}
        >
            <Typography
                variant="h2"
                component="h1"
                sx={{
                    fontWeight: 800,
                    fontSize: { xs: '2.25rem', md: '3.5rem' },
                    lineHeight: 1.2,
                    letterSpacing: '-0.02em',
                }}
            >
                {text}
            </Typography>
        </Box>
    );
}

export default Headline;
