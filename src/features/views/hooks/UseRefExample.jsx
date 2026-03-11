import React, { useRef } from "react";
import { Card, CardContent, Typography, Button, TextField } from "@mui/material";

export const UseRefExample = () => {

    const inputRef = useRef();

    const enfocar = () => {
        inputRef.current.focus();
    };

    return (
        <Card>
            <CardContent>

                <Typography variant="h6">useRef</Typography>

                <TextField
                    label="Nombre"
                    inputRef={inputRef}
                    fullWidth
                    sx={{ mt: 2 }}
                />

                <Button
                    variant="contained"
                    sx={{ mt: 2 }}
                    onClick={enfocar}
                >
                    Enfocar input
                </Button>

            </CardContent>
        </Card>
    );
};