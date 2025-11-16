import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../util/AuthContext';
import Headline from '../components/LandingPage/Headline';
import CallToAction from '../components/LandingPage/CallToAction';
import {Box} from "@mui/material";
import Features from "../components/LandingPage/Features";
import interactive from "../assets/interactive.svg";
import progressive from "../assets/progressive.svg";
import realworld from "../assets/realworld.svg";
import leaderboard from "../assets/leaderboard.svg";
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

function LandingPage() {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

    return (
        <Box>
            <CallToAction
                primaryText={isAuthenticated ? "Continue Your Learning Journey" : "Start Learning the Observer Pattern Today"}
                onPrimaryClick={() => {
                    navigate('/learn');
                }}
                secondaryText={isAuthenticated ? "View Assessments" : "Sign Up for Free"}
                onSecondaryClick={() => {
                    if (isAuthenticated) {
                        navigate('/assessments');
                    } else {
                        navigate('/auth');
                    }
                }}
            />
            <Headline
                text="Boost Your Learning With Engaging Features"
            />
            <Stack
                direction="row"
                spacing={1}
                sx={{
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                    gap: 1,
                    mb: 4
                }}
            >
                <Chip label="Interactive Learning" color="primary" />
                <Chip label="Self-Paced" variant="outlined" />
                <Chip label="Real-World Examples" color="primary" />
                <Chip label="Track Progress" variant="outlined" />
                <Chip label="Compete & Learn" color="primary" />
                <Chip label="Free to Start" variant="outlined" />
            </Stack>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4, py: 8, p:2, m:0}}>
                <Features
                    title="Interactive Demo"
                    description="See the Observer pattern in action with live, interactive demonstrations that help you understand the concepts visually."
                    image={interactive}
                    alt="Interactive Demo"
                    onClick={() => {
                        if (isAuthenticated) {
                            navigate('/interactive');
                        } else {
                            navigate('/');
                        }
                    }}
                />
                <Features
                    title="Progressive Quizzes"
                    description="Test your understanding with carefully designed quizzes that build on each concept progressively."
                    image={progressive}
                    onClick={() => {
                        if (isAuthenticated) {
                            navigate('/assessments');
                        } else {
                            navigate('/');
                        }
                    }}
                />
                <Features
                    title="Real-World Examples"
                    description="Apply the Observer pattern to practical scenarios and see how it's used in modern software development."
                    image={realworld}
                    alt="Real-World Examples"
                    onClick={() => {
                        if (isAuthenticated) {
                            navigate('/learn');
                        } else {
                            navigate('/');
                        }
                    }}
                />
                <Features
                    title="Leaderboard"
                    description="Compete with peers and climb the leaderboards."
                    image={leaderboard}
                    alt="Leaderboards and Challenges"
                    onClick={() => {
                        if (isAuthenticated) {
                            navigate('/leaderboard');
                        } else {
                            navigate('/');
                        }
                    }}
                />
            </Box>
        </Box>
    );
}

export default LandingPage;
