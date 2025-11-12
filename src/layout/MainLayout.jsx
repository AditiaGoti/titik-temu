import React, { useState } from "react";
import Box from "@mui/material/Box";
import NavbarComponent from "../component/navbar/page";

export default function MainLayout({ children }) {
  return (
    <Box sx={{ flexGrow: 1, backgroundColor: "white" }}>
      <NavbarComponent />
      <Box
        sx={{
          flexGrow: 1,
          marginLeft: { xs: 0, md: 30 },
          marginRight: { xs: 0, md: 30 },
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
