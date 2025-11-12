"use client";

import { Box, Grid, Typography } from "@mui/material";
import Image from "next/image";
import FooterComponent from "../../../component/footer/page";
import { Plus_Jakarta_Sans } from "next/font/google";
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"] });

export default function Page() {
  return (
    <Box sx={{ padding: { xs: 2, sm: 2, md: 0 } }}>
      <Grid
        container
        sx={{ marginTop: { xs: 2, md: 20 }, marginLeft: { xs: 3, md: 2 }, marginBottom:15 }}
      >
        <Grid item xs={10} md={8}>
          <Box
            sx={{
              gap: 2,
              display: "flex",
              flexDirection: "column",
              width: { xs: "100%", md: "80%" },
            }}
          >
            <Typography
              sx={{
                color: "black",
                textAlign: "justify",
                fontSize: { xs: "h4.fontSize", md: "h3.fontSize" },
              }}
              className={plusJakartaSans.className}
            >
              Wholesale Partnership
            </Typography>
            <Typography
              sx={{
                color: "black",
                textAlign: "justify",
                fontSize: { xs: "13px", sm: "15px", md: "15px" },
              }}
              className={plusJakartaSans.className}
            >
              With the spirit of collaboration, we would like to invite you to
              join our partnership program and grow your business. As our
              partner, we would love to share our knowledge and our expertise
              that we’ve acquired throughout our journey. Because we believe
              your success is our success. For more information about our
              wholesale partnerships program, please do not hesitate to contact
              us by clicking the button below.
            </Typography>
            <Box
              sx={{
                color: "black",
                textAlign: "justify",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: "13px", sm: "12px", md: "14px" },
                }}
                className={plusJakartaSans.className}
              >
                temu.roastery@gmail.com
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: "13px", sm: "12px", md: "14px" },
                }}
                className={plusJakartaSans.className}
              >
                +62 882-9764-5918
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: "13px", sm: "12px", md: "14px" },
                }}
                className={plusJakartaSans.className}
              >
                Jalan Kelapa Gading Selatan BJ8 no. 23
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: "13px", sm: "12px", md: "14px" },
                }}
                className={plusJakartaSans.className}
              >
                Gading Serpong
              </Typography>
            </Box>
          </Box>
        </Grid>
        <Grid
          item
          xs={12}
          md={0.5}
          sx={{ display: { xs: "none", md: "block" } }}
        >
          <Box>
            <Image
              src={"/img/logo.svg"}
              alt="logo"
              width={300}
              height={0}
              style={{ height: "auto", opacity: 0.2 }}
            />
          </Box>
        </Grid>
      </Grid>
      <Box
        sx={{
          marginTop: { xs: 4, sm: 20, md: 10 },
          marginLeft: { xs: 1, sm: 2, md: 2 },
          marginRight: { xs: 4, md: 7 },
        }}
      >
        <FooterComponent />
      </Box>
    </Box>
  );
}
