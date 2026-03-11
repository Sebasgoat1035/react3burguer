import React, { useState } from "react";
import { Card, CardContent, Typography, Button } from "@mui/material";

export const UseContextExample = () => {

    const [estado, setEstado] = useState("En línea");

    return (
        <Card>
            <CardContent>

                <Typography variant="h6">useContext - Tiempo Real</Typography>

                <Typography>Usuario: Adrian</Typography>
                <Typography>Estado: {estado}</Typography>

                <Button
                    variant="contained"
                    sx={{ mt: 2 }}
                    onClick={() =>
                        setEstado(estado === "En línea" ? "Desconectado" : "En línea")
                    }
                >
                    Cambiar estado
                </Button>

            </CardContent>
        </Card>
    );
};