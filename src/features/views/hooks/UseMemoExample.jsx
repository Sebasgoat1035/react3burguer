import React, { useState, useMemo } from "react";
import { Card, CardContent, Typography, Button } from "@mui/material";

export const UseMemoExample = () => {

    const [numero, setNumero] = useState(2);

    const cuadrado = useMemo(() => {
        return numero * numero;
    }, [numero]);

    return (
        <Card>
            <CardContent>

                <Typography variant="h6">useMemo</Typography>

                <Typography>Número: {numero}</Typography>
                <Typography>Cuadrado: {cuadrado}</Typography>

                <Button
                    variant="contained"
                    sx={{ mt: 2 }}
                    onClick={() => setNumero(numero + 1)}
                >
                    Cambiar número
                </Button>

            </CardContent>
        </Card>
    );
};