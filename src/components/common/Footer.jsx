import React from 'react';
import { Grid, Typography, Link, Box, Divider } from '@mui/material';

function Footer() {
    return (
        <Box sx={{ py: 8, bgcolor: 'grey.50', mt: 'auto', width: '100%' }}>
            <Box sx={{ px: { xs: 3, sm: 6, md: 8 }, maxWidth: '100%' }}>
                <Grid container spacing={4}>
                    {/* References Section */}
                    <Grid item xs={12} md={6}>
                        <Typography
                            variant="caption"
                            sx={{
                                fontWeight: 600,
                                letterSpacing: 1.5,
                                textTransform: 'uppercase',
                                color: 'grey.500'
                            }}
                        >
                            References
                        </Typography>
                        <Box sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                            <Typography variant="body2" color="text.secondary">
                                Gamma, E., Helm, R., Johnson, R., & Vlissides, J. (1994).
                                Design Patterns: Elements of Reusable Object-Oriented Software.
                                Addison-Wesley.
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Marshall, L., & Pieterse, V. (n.d.).
                                COS214 Course Materials.
                                University of Pretoria.
                            </Typography>
                        </Box>
                    </Grid>

                    {/* Instructor Contact */}
                    <Grid item xs={12} md={6}>
                        <Typography
                            variant="caption"
                            sx={{
                                fontWeight: 600,
                                letterSpacing: 1.5,
                                textTransform: 'uppercase',
                                color: 'grey.500'
                            }}
                        >
                            Contact
                        </Typography>
                        <Box sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                            <Typography variant="body2" color="text.secondary">
                                <strong>Course:</strong> COS214
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                <strong>Instructors:</strong> L. Marshall & V. Pieterse
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                <strong>Institution:</strong> University of Pretoria
                            </Typography>
                            <Link
                                underline="hover"
                                color="primary"
                                sx={{ fontSize: '0.875rem' }}
                            >
                                cos214@up.ac.za
                            </Link>
                        </Box>
                    </Grid>
                </Grid>
                <Divider sx={{ my: 4 }} />
                <Typography variant="body2" align="center" color="text.secondary">
                    © {new Date().getFullYear()} COS214 Observer Pattern Tutorial. All Rights Reserved.
                </Typography>
            </Box>
        </Box>
    );
}

export default Footer;