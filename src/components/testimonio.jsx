import { useState } from "react";
import { Card, CardActions, CardContent, CardMedia, IconButton, Typography } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";

export default function Testimonio({ nombre, texto, imagen, alt }) {
  const [liked, setLiked] = useState(false);

  return (
    <Card sx={{ maxWidth: 420 }}>
      <CardMedia component="img" height="200" image={imagen} alt={alt} />
      <CardContent>
        <Typography variant="overline" color="text.secondary">Opinión de usuario</Typography>
        <Typography variant="h6" component="h3">{nombre}</Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>{texto}</Typography>
      </CardContent>
      <CardActions>
        <IconButton aria-label="Marcar como me gusta" onClick={() => setLiked(!liked)}>
          {liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </IconButton>
        <Typography variant="caption" sx={{ ml: 1 }}>
          {liked ? "Te gusta este testimonio" : "Pulsa el corazón para indicar me gusta"}
        </Typography>
      </CardActions>
    </Card>
  );
}
