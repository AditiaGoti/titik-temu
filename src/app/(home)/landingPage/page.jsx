"use client";
import React, { useState } from "react";
import Grid from "@mui/material/Grid";
import Image from "next/image";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import FooterComponent from "../../../component/footer/page";
import Carousel from "react-slick";
import { useMediaQuery, useTheme } from "@mui/material";
import EastIcon from "@mui/icons-material/East";
import WestIcon from "@mui/icons-material/West";

const images = [
  { src: "/img/home-s1-1.jpg", text: "SCBD", desc: "Jakarta" },
  { src: "/img/home-s1-2.jpg", text: "SCBD", desc: "Jakarta" },
  { src: "/img/home-s1-3.jpg", text: "SCBD", desc: "Jakarta" },
  { src: "/img/home-s1-4.jpg", text: "SCBD", desc: "Jakarta" },
  { src: "/img/home-s1-5.jpg", text: "SCBD", desc: "Jakarta" },
  { src: "/img/home-s1-6.jpg", text: "SCBD", desc: "Jakarta" },
];
const imagesMobile = [
  { src: "/img/home-s1-1-mobile.jpg", text: "SCBD", desc: "Jakarta" },
  { src: "/img/home-s1-1-mobile.jpg", text: "SCBD", desc: "Jakarta" },
  { src: "/img/home-s1-1-mobile.jpg", text: "SCBD", desc: "Jakarta" },
];
const CustomArrow = ({ className, style, onClick, icon }) => (
  <div
    className={className}
    style={{ ...style, display: "block", color: "black" }}
    onClick={onClick}
  >
    {icon}
  </div>
);
export default function Page() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

  const handleAfterChange = (current) => {
    setCurrentSlide(current);
  };

  const customPaging = (i) => (
    <div
      style={{
        width: "30px",
        color: "black",
        border: "1px black",
        margin: "0px 5px",
        display: "inline-block",
        fontSize: "20px",
        fontWeight: "bold",
        lineHeight: "10px",
      }}
    >
      {currentSlide === i ? "-" : "•"}
    </div>
  );

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 1500,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplaySpeed: 3000,
    fade: true,

    appendDots: (dots) => (
      <div
        style={{
          backgroundColor: "transparent",
          borderRadius: "10px",
          padding: "10px",
          display: "flex",
          justifyContent: "left",
          gap: 10,
        }}
      >
        <ul style={{ display: "flex", justifyContent: "left", marginTop: 4 }}>
          {dots}
        </ul>
        <CustomArrow
          className="prev-arrow"
          onClick={() => carousel.slickPrev()}
          icon={<WestIcon />}
        />
        <CustomArrow
          className="next-arrow"
          onClick={() => carousel.slickNext()}
          icon={<EastIcon />}
        />
      </div>
    ),
    customPaging,
    afterChange: handleAfterChange,
  };
  let carousel;

  return (
    <Box sx={{ px: { xs: 2, sm: 3, md: 2 }, py: { xs: 2, sm: 3, md: 4 } }}>
      {isMobile ? (
        <Carousel {...settings}>
          {imagesMobile.map((image, index) => (
            <div key={index}>
              <Box
                sx={{
                  position: "relative",
                  marginTop: 4,
                  marginBottom: 2,
                }}
              >
                <Image
                  src={image.src}
                  alt={`Image ${index + 1}`}
                  width={0}
                  height={0}
                  sizes="100vw"
                  style={{ width: "100%", height: "auto" }}
                  objectFit="cover"
                />
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundColor: "rgba(0, 0, 0, 0.5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    opacity: 0,
                    transition: "opacity 0.3s",
                    flexDirection: "column",
                    "&:hover": {
                      opacity: 1,
                    },
                  }}
                >
                  <Typography variant="h6">{image.text}</Typography>
                  <Typography variant="body2">{image.desc}</Typography>
                </Box>
              </Box>
            </div>
          ))}
        </Carousel>
      ) : (
        <Grid container spacing={2} sx={{ mt: 4, ml: 2 }}>
          {images.map((image, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  height: 0,
                  paddingBottom: "100%",
                  overflow: "hidden",
                  "&:hover .hoverText": {
                    opacity: 1,
                  },
                }}
              >
                <Image
                  src={image.src}
                  alt={`Image ${index + 1}`}
                  width={0}
                  height={0}
                  sizes="100vw"
                  style={{ width: "90%", height: "auto" }}
                  // layout="fill"
                  // objectFit="cover"
                />
                <Box
                  className="hoverText"
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "90%",
                    height: "90%",
                    backgroundColor: "rgba(0, 0, 0, 0.5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    opacity: 0,
                    transition: "opacity 0.3s",
                    flexDirection: "column",
                  }}
                >
                  <Typography variant="h6">{image.text}</Typography>
                  <Typography variant="body2">{image.desc}</Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      )}
      <Box sx={{ mt: 10, ml: { md: 5, sm: 0 } }}>
        <FooterComponent />
      </Box>
    </Box>
  );
}
