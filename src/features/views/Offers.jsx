import React from "react";
import { Box, Typography } from "@mui/material";

import { UseStateExample } from "./hooks/UseStateExample";
import { UseEffectExample } from "./hooks/UseEffectExample";
import { UseContextExample } from "./hooks/UseContextExample";
import { UseRefExample } from "./hooks/UseRefExample";
import { UseReducerExample } from "./hooks/UseReducerExample";
import { UseCallbackExample } from "./hooks/UseCallbackExample";
import { UseMemoExample } from "./hooks/UseMemoExample";
import { CustomHookExample } from "./hooks/CustomHookExample";

export const Offers = () => {
  return (
    <Box sx={{ padding: "40px" }}>

      <Typography variant="h4" textAlign="center" mb={4}>
        React Hooks
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center"
        }}
      >

        <Box sx={{ width: "300px" }}>
          <UseStateExample />
        </Box>

        <Box sx={{ width: "300px" }}>
          <UseEffectExample />
        </Box>

        <Box sx={{ width: "300px" }}>
          <UseContextExample />
        </Box>

        <Box sx={{ width: "300px" }}>
          <UseRefExample />
        </Box>

        <Box sx={{ width: "300px" }}>
          <UseReducerExample />
        </Box>

        <Box sx={{ width: "300px" }}>
          <UseCallbackExample />
        </Box>

        <Box sx={{ width: "300px" }}>
          <UseMemoExample />
        </Box>

        <Box sx={{ width: "300px" }}>
          <CustomHookExample />
        </Box>

      </Box>

    </Box>
  );
};