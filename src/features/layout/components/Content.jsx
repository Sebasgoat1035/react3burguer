import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export const Content = () => {
  const navigate = useNavigate();

  return (
    <Box>
      <Box
        sx={{
          height: "350px",
          width: "100%",
          backgroundImage:
            "url(https://static.vecteezy.com/system/resources/thumbnails/073/830/442/small/hand-drawn-burger-seamless-pattern-with-stars-on-a-light-yellow-background-perfect-for-wallpaper-wrapping-paper-textiles-and-various-design-projects-vector.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          position: "relative",
          textAlign: "center",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.6)",
          }}
        />

        <Typography
          variant="h3"
          sx={{
            position: "relative",
            color: "white",
            fontWeight: "bold",
          }}
        >
          ¡Bienvenidos a TuuBurguer!
        </Typography>

        <Typography
          variant="h6"
          sx={{
            position: "relative",
            color: "white",
            mt: 2,
            maxWidth: "600px",
          }}
        >
          Somos tu Burguer favorita. Aquí encontrarás los mejores sabores de
          calidad al mejor precio y con entrega rápida.
        </Typography>

        <Button
          variant="contained"
          color="warning"
          sx={{ mt: 3, position: "relative" }}
          onClick={() => navigate("/articles")}
        >
          Explorar ahora
        </Button>
      </Box>

      <Box
        sx={{
          padding: "60px 20px",
          textAlign: "center",
        }}
      >
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Conoce nuestros productos
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          maxWidth="700px"
          mx="auto"
        >
          Tenemos una gran variedad de hamburguesas para ofrecerte calidad,
          sabor y los mejores precios del mercado.
        </Typography>
      </Box>

      <Box
        sx={{
          textAlign: "center",
          padding: "40px",
          backgroundColor: "#f5f5f5",
        }}
      >
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Repositorio del proyecto
        </Typography>

        <Button
          variant="contained"
          color="primary"
          href="https://github.com/Sebasgoat1035"
          target="_blank"
        >
          Ver repositorio en GitHub
        </Button>
      </Box>
    </Box>
  );
};