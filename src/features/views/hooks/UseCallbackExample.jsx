import React, { useState, useCallback } from "react";
import { Card, CardContent, Typography, Button } from "@mui/material";

export const UseCallbackExample = () => {

    const [count, setCount] = useState(0);

    const sumar = useCallback(() => {
        setCount(c => c + 1);
    }, []);

    return (
        <Card>
            <CardContent>

                <Typography variant="h6">useCallback</Typography>

                <Typography>
                    Veces presionado: {count}
                </Typography>

                <Button
                    variant="contained"
                    sx={{ mt: 2 }}
                    onClick={sumar}
                >
                    Presionar
                </Button>

            </CardContent>
        </Card>
    );
};