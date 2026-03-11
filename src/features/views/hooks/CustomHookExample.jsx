import React, { useState, useEffect } from "react";
import { Card, CardContent, Typography } from "@mui/material";

export const CustomHookExample = () => {

    const [online, setOnline] = useState(navigator.onLine);

    useEffect(() => {

        const onlineStatus = () => setOnline(true);
        const offlineStatus = () => setOnline(false);

        window.addEventListener("online", onlineStatus);
        window.addEventListener("offline", offlineStatus);

        return () => {
            window.removeEventListener("online", onlineStatus);
            window.removeEventListener("offline", offlineStatus);
        };

    }, []);

    return (
        <Card>
            <CardContent>

                <Typography variant="h6">Custom Hook</Typography>

                <Typography>
                    Estado de internet: {online ? "Conectado 🌐" : "Sin conexión ❌"}
                </Typography>

            </CardContent>
        </Card>
    );
};