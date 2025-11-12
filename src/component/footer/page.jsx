"use client";

import { Box, Grid, Typography } from "@mui/material";
import Image from "next/image";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"] });

export default function FooterComponent() {
  return (
    <Box
      sx={{
        padding: { xs: 2, md: 0 },
        textAlign: { xs: "left", md: "left" }, // Center text on small screens, left-align on larger screens
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "left", // Center the logo on small screens
          marginBottom: 2,
        }}
      >
        <Image
          src={"/img/logo.svg"}
          alt="logo"
          width={100}
          height={0}
          style={{ height: "auto" }}
        />
      </Box>
      <Grid
        container
        spacing={2}
        sx={{ flexDirection: { xs: "column", md: "row" } }}
      >
        <Grid item xs={12} md={8}>
          <Typography
            className={plusJakartaSans.className}
            sx={{
              color: "black",
              textAlign: "justify",
              marginBottom: 10,
              fontSize: { xs: "body2.fontSize", md: "body1.fontSize" }, // Adjust font size for mobile and desktop
            }}
          >
            .TEMU (read: Titik Temu), an Indonesian word which translates as
            “meeting point”, was introduced in hopes of bringing people together
            at our situated homes that manifested from local cultures by
            re-imagining local values and habits, digged from the past or more
            contemporary ones, into modern coffee shops.
          </Typography>
        </Grid>
        <Grid item xs={12} md={4}>
          <Box
            display="flex"
            flexDirection="row"
            gap={2}
            sx={{
              marginTop: { xs: 2, md: 0 },
              justifyContent: { xs: "center", md: "right" },
            }} // Add top margin on small screens
          >
            <Image
              src={"/img/ic-whatsapp.svg"}
              alt="logo"
              width={40}
              height={0}
              style={{ height: "auto" }}
            />
            <Image
              src={"/img/ic-instagram.svg"}
              alt="logo"
              width={40}
              height={0}
              style={{ height: "auto" }}
            />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
