import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import GitHubIcon from "@mui/icons-material/GitHub";

export const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: "#0f0f0f",
        color: "white",
        textAlign: "center",
        padding: "50px 20px 20px 20px",
        marginTop: "60px",
      }}
    >

      <Typography variant="h4" fontWeight="bold" gutterBottom>
        TuuBurguer
      </Typography>

      <Typography
        variant="body1"
        sx={{ maxWidth: "500px", margin: "auto", opacity: 0.7 }}
      >
        Las mejores hamburguesas con el mejor sabor. proyecto desarrollado con
        React y material UI.
      </Typography>

      <Box sx={{ marginTop: "20px" }}>
        <IconButton color="warning">
          <FacebookIcon />
        </IconButton>

        <IconButton color="warning">
          <InstagramIcon />
        </IconButton>

        <IconButton
          color="warning"
          href="https://github.com/Sebasgoat1035"
          target="_blank"
        >
          <GitHubIcon />
        </IconButton>
      </Box>
      <Box
        sx={{
          borderTop: "1px solid #333",
          marginTop: "30px",
          paddingTop: "15px",
        }}
      >
        <Typography variant="body2" sx={{ opacity: 0.6 }}>
          © 2026 TuuBurguer — Proyecto React
        </Typography>
      </Box>
    </Box>
  );
};