import React from "react";
import { Box, Typography, Grid, Card, CardMedia, CardContent, Button } from "@mui/material";

export const Articles = ({ agregarCarrito, agregarFavorito }) => {
  return (
    <Box sx={{ padding: "40px" }}>

      <Typography variant="h4" textAlign="center" fontWeight="bold" mb={4}>
        Artículos
      </Typography>

      <Grid container spacing={4}>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Card>
            <CardMedia
              component="img"
              height="200"
              image="https://images.unsplash.com/photo-1550547660-d9450f859349"
            />
            <CardContent>
              <Typography variant="h6">Hamburguesa Clásica</Typography>
              <Typography>$20,000</Typography>

              <Button variant="contained" sx={{ mt: 2, mr: 1 }} onClick={agregarCarrito}>
                Agregar
              </Button>

              <Button variant="outlined" color="error" sx={{ mt: 2 }} onClick={agregarFavorito}>
                Favorito
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Card>
            <CardMedia
              component="img"
              height="200"
              image="https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
            />
            <CardContent>
              <Typography variant="h6">Hamburguesa Doble</Typography>
              <Typography>$28,000</Typography>

              <Button variant="contained" sx={{ mt: 2, mr: 1 }} onClick={agregarCarrito}>
                Agregar
              </Button>

              <Button variant="outlined" color="error" sx={{ mt: 2 }} onClick={agregarFavorito}>
                Favorito
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Card>
            <CardMedia
              component="img"
              height="200"
              image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwKArKcItS7Aj1YzerInyQF43uyN2kXYf6yQ&s"
            />
            <CardContent>
              <Typography variant="h6">Hamburguesa BBQ</Typography>
              <Typography>$25,000</Typography>

              <Button variant="contained" sx={{ mt: 2, mr: 1 }} onClick={agregarCarrito}>
                Agregar
              </Button>

              <Button variant="outlined" color="error" sx={{ mt: 2 }} onClick={agregarFavorito}>
                Favorito
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Card>
            <CardMedia
              component="img"
              height="200"
              image="https://images.unsplash.com/photo-1553979459-d2229ba7433b"
            />
            <CardContent>
              <Typography variant="h6">Combo Familiar</Typography>
              <Typography>$60,000</Typography>

              <Button variant="contained" sx={{ mt: 2, mr: 1 }} onClick={agregarCarrito}>
                Agregar
              </Button>

              <Button variant="outlined" color="error" sx={{ mt: 2 }} onClick={agregarFavorito}>
                Favorito
              </Button>
            </CardContent>
          </Card>
        </Grid>

      </Grid>
    </Box>
  );
};