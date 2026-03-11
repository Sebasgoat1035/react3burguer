import React, { useReducer } from "react";
import { Card, CardContent, Typography, Button } from "@mui/material";

const reducer = (state, action) => {

    switch (action.type) {

        case "toggle":
            return state === "Claro" ? "Oscuro" : "Claro";

        default:
            return state;
    }
};

export const UseReducerExample = () => {

    const [modo, dispatch] = useReducer(reducer, "Claro");

    return (
        <Card>
            <CardContent>

                <Typography variant="h6">useReducer</Typography>
                <Typography>Modo {modo}</Typography>

                <Button
                    variant="contained"
                    sx={{ mt: 2 }}
                    onClick={() => dispatch({ type: "toggle" })}
                >
                    Cambiar modo
                </Button>

            </CardContent>
        </Card>
    );
};