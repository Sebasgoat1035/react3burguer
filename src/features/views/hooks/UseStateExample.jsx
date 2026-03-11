import React, { useState } from "react";
import { Card, CardContent, Typography, Button } from "@mui/material";

export const UseStateExample = () => {

    const [color, setColor] = useState("white");

    return (
        <Card sx={{ backgroundColor: color }}>
            <CardContent>

                <Typography variant="h6">useState</Typography>
                <Typography>Cambia el color de la tarjeta</Typography>

                <Button
                    variant="contained"
                    sx={{ mt: 2 }}
                    onClick={() =>
                        setColor(color === "white" ? "lightblue" : "white")
                    }
                >
                    Cambiar color
                </Button>

            </CardContent>
        </Card>
    );
};