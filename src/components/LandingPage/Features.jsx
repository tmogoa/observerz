import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

function Features({ title, description, image, alt, onClick }) {
    console.log("Passed in image", image);
    return (
        <Card sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            width: '100%',
            height: '100%',
            border: '1px solid',
            borderColor: 'divider',
            boxSizing: 'border-box',
        }}>
            <CardActionArea onClick={onClick}>
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        {description}
                    </Typography>
                </CardContent>
                <CardMedia
                    component="img"
                    image={image}
                    alt={alt}
                    sx={{ width: '100%', height: 140, objectFit: 'contain' }}
                />
            </CardActionArea>
        </Card>
    );
}

export default Features;
