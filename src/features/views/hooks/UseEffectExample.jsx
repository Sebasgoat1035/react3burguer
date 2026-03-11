import React, { useState, useEffect } from "react";
import { Card, CardContent, Typography } from "@mui/material";

export const UseEffectExample = () => {

    const [time, setTime] = useState(new Date().toLocaleTimeString());

    useEffect(() => {

        const interval = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);

        return () => clearInterval(interval);

    }, []);

    return (
        <Card>
            <CardContent>

                <Typography variant="h6">useEffect</Typography>
                <Typography variant="h5">{time}</Typography>

            </CardContent>
        </Card>
    );
};