import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
  InputAdornment
} from "@mui/material";

import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";

export const Myaccount = () => {

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [errorCorreo, setErrorCorreo] = useState(false);
  const [errorPass, setErrorPass] = useState(false);

  const validar = () => {

    const regex = /\S+@\S+\.\S+/;

    if (!regex.test(correo)) {
      setErrorCorreo(true);
      return;
    } else {
      setErrorCorreo(false);
    }

    if (password.length < 4) {
      setErrorPass(true);
      return;
    } else {
      setErrorPass(false);
    }

    alert("Inicio de sesión correcto");
  };

  return (

    <Box
      sx={{
        height: "80vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5"
      }}
    >

      <Card sx={{ width: 350, padding: 2 }}>

        <CardContent
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3
          }}
        >

          <Typography
            variant="h5"
            textAlign="center"
            fontWeight="bold"
          >
            Iniciar Sesión
          </Typography>

          <TextField
            label="Correo"
            variant="outlined"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            error={errorCorreo}
            helperText={errorCorreo ? "Correo no válido" : ""}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            label="Contraseña"
            type="password"
            variant="outlined"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errorPass}
            helperText={errorPass ? "Mínimo 4 caracteres" : ""}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon />
                </InputAdornment>
              ),
            }}
          />

          <Button
            variant="contained"
            size="large"
            onClick={validar}
            sx={{
              backgroundColor: "orange",
              fontWeight: "bold"
            }}
          >
            Iniciar sesión
          </Button>

          <Typography
            textAlign="center"
            variant="body2"
            sx={{ cursor: "pointer", color: "gray" }}
          >
            no tienes cuenta? regístrate
          </Typography>

        </CardContent>

      </Card>

    </Box>
  );
};

