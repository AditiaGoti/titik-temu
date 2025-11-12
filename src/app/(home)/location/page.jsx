"use client";
import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import FooterComponent from "../../../component/footer/page";
import Carousel from "react-slick";
import { useMediaQuery } from "@mui/material";
import EastIcon from "@mui/icons-material/East";
import WestIcon from "@mui/icons-material/West";
import HorizontalRuleIcon from "@mui/icons-material/HorizontalRule";
import { Plus_Jakarta_Sans } from "next/font/google";

const images = [
  {
    src: "/img/location-s1-1.jpg",
    city: "Uma Seminyak",
    province: "Seminyak, Bali",
    address: "Jalan Kayu Cendana no. 1",
    mobileSrc: "/img/location-s1-1-mobile.jpg",
    desc: [
      "In the olden days, the local warung kopi (coffee stalls) in Indonesia would have long communal tables as a gathering point for workers to sit on the ground talking about daily matters while eating pisang goreng (banana fritters) and sipping coffee in a relaxed and informal atmosphere.",
      ".TEMU Seminyak was created to bring back that old local experience into a modern coffee shop and introduce it to the international customers at the heart of Bali.",
      "The stairs that is our main feature at Seminyak experience was made to create the atmosphere of traditional Indonesian communal habits, giving people the freedom to mingle and converse without restrictions and gaps that exists between proper tables and seats. While the second floor emphasizing Indonesian’s habit of lesehan (sitting on the ground).",
    ],
  },
  {
    src: "/img/location-s1-1.jpg",
    mobileSrc: "/img/location-s1-1-mobile.jpg",
    city: "Uma Seminyak",
    province: "Seminyak, Bali",
    address: "Jalan Kayu Cendana no. 2",
    desc: [
      "In the olden days, the local warung kopi (coffee stalls) in Indonesia would have long communal tables as a gathering point for workers to sit on the ground talking about daily matters while eating pisang goreng (banana fritters) and sipping coffee in a relaxed and informal atmosphere.",
      ".TEMU Seminyak was created to bring back that old local experience into a modern coffee shop and introduce it to the international customers at the heart of Bali.",
      "The stairs that is our main feature at Seminyak experience was made to create the atmosphere of traditional Indonesian communal habits, giving people the freedom to mingle and converse without restrictions and gaps that exists between proper tables and seats. While the second floor emphasizing Indonesian’s habit of lesehan (sitting on the ground).",
    ],
  },
  {
    src: "/img/location-s1-1.jpg",
    mobileSrc: "/img/location-s1-1-mobile.jpg",
    city: "Uma Seminyak",
    province: "Seminyak, Bali",
    address: "Jalan Kayu Cendana no. 3",
    desc: [
      "In the olden days, the local warung kopi (coffee stalls) in Indonesia would have long communal tables as a gathering point for workers to sit on the ground talking about daily matters while eating pisang goreng (banana fritters) and sipping coffee in a relaxed and informal atmosphere.",
      ".TEMU Seminyak was created to bring back that old local experience into a modern coffee shop and introduce it to the international customers at the heart of Bali.",
      "The stairs that is our main feature at Seminyak experience was made to create the atmosphere of traditional Indonesian communal habits, giving people the freedom to mingle and converse without restrictions and gaps that exists between proper tables and seats. While the second floor emphasizing Indonesian’s habit of lesehan (sitting on the ground).",
    ],
  },
  {
    src: "/img/location-s1-1.jpg",
    mobileSrc: "/img/location-s1-1-mobile.jpg",
    city: "Uma Seminyak",
    province: "Seminyak, Bali",
    address: "Jalan Kayu Cendana no. 3",
    desc: [
      "In the olden days, the local warung kopi (coffee stalls) in Indonesia would have long communal tables as a gathering point for workers to sit on the ground talking about daily matters while eating pisang goreng (banana fritters) and sipping coffee in a relaxed and informal atmosphere.",
      ".TEMU Seminyak was created to bring back that old local experience into a modern coffee shop and introduce it to the international customers at the heart of Bali.",
      "The stairs that is our main feature at Seminyak experience was made to create the atmosphere of traditional Indonesian communal habits, giving people the freedom to mingle and converse without restrictions and gaps that exists between proper tables and seats. While the second floor emphasizing Indonesian’s habit of lesehan (sitting on the ground).",
    ],
  },
  {
    src: "/img/location-s1-1.jpg",
    mobileSrc: "/img/location-s1-1-mobile.jpg",
    city: "Uma Seminyak",
    province: "Seminyak, Bali",
    address: "Jalan Kayu Cendana no. 3",
    desc: [
      "In the olden days, the local warung kopi (coffee stalls) in Indonesia would have long communal tables as a gathering point for workers to sit on the ground talking about daily matters while eating pisang goreng (banana fritters) and sipping coffee in a relaxed and informal atmosphere.",
      ".TEMU Seminyak was created to bring back that old local experience into a modern coffee shop and introduce it to the international customers at the heart of Bali.",
      "The stairs that is our main feature at Seminyak experience was made to create the atmosphere of traditional Indonesian communal habits, giving people the freedom to mingle and converse without restrictions and gaps that exists between proper tables and seats. While the second floor emphasizing Indonesian’s habit of lesehan (sitting on the ground).",
    ],
  },
  {
    src: "/img/location-s1-1.jpg",
    mobileSrc: "/img/location-s1-1-mobile.jpg",
    city: "Uma Seminyak",
    province: "Seminyak, Bali",
    address: "Jalan Kayu Cendana no. 3",
    desc: [
      "In the olden days, the local warung kopi (coffee stalls) in Indonesia would have long communal tables as a gathering point for workers to sit on the ground talking about daily matters while eating pisang goreng (banana fritters) and sipping coffee in a relaxed and informal atmosphere.",
      ".TEMU Seminyak was created to bring back that old local experience into a modern coffee shop and introduce it to the international customers at the heart of Bali.",
      "The stairs that is our main feature at Seminyak experience was made to create the atmosphere of traditional Indonesian communal habits, giving people the freedom to mingle and converse without restrictions and gaps that exists between proper tables and seats. While the second floor emphasizing Indonesian’s habit of lesehan (sitting on the ground).",
    ],
  },
  {
    src: "/img/location-s1-1.jpg",
    mobileSrc: "/img/location-s1-1-mobile.jpg",
    city: "Uma Seminyak",
    province: "Seminyak, Bali",
    address: "Jalan Kayu Cendana no. 3",
    desc: [
      "In the olden days, the local warung kopi (coffee stalls) in Indonesia would have long communal tables as a gathering point for workers to sit on the ground talking about daily matters while eating pisang goreng (banana fritters) and sipping coffee in a relaxed and informal atmosphere.",
      ".TEMU Seminyak was created to bring back that old local experience into a modern coffee shop and introduce it to the international customers at the heart of Bali.",
      "The stairs that is our main feature at Seminyak experience was made to create the atmosphere of traditional Indonesian communal habits, giving people the freedom to mingle and converse without restrictions and gaps that exists between proper tables and seats. While the second floor emphasizing Indonesian’s habit of lesehan (sitting on the ground).",
    ],
  },
  {
    src: "/img/location-s1-1.jpg",
    mobileSrc: "/img/location-s1-1-mobile.jpg",
    city: "Uma Seminyak",
    province: "Seminyak, Bali",
    address: "Jalan Kayu Cendana no. 3",
    desc: [
      "In the olden days, the local warung kopi (coffee stalls) in Indonesia would have long communal tables as a gathering point for workers to sit on the ground talking about daily matters while eating pisang goreng (banana fritters) and sipping coffee in a relaxed and informal atmosphere.",
      ".TEMU Seminyak was created to bring back that old local experience into a modern coffee shop and introduce it to the international customers at the heart of Bali.",
      "The stairs that is our main feature at Seminyak experience was made to create the atmosphere of traditional Indonesian communal habits, giving people the freedom to mingle and converse without restrictions and gaps that exists between proper tables and seats. While the second floor emphasizing Indonesian’s habit of lesehan (sitting on the ground).",
    ],
  },
];

const CustomArrow = ({ className, style, onClick, icon }) => (
  <div
    className={className}
    style={{ ...style, display: "block", color: "black", marginTop: 10 }}
    onClick={onClick}
  >
    {icon}
  </div>
);

const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"] });
const plusJakartaSansItalic = Plus_Jakarta_Sans({ subsets: ["latin"], style:['italic'] });

export default function Page() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const isMobile = useMediaQuery("(max-width:600px)");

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
      {currentSlide === i ? "____" : "_"}
    </div>
  );

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    appendDots: (dots) => (
      <div
        style={{
          backgroundColor: "transparent",
          borderRadius: "10px",
          display: "flex",
          alignItems: "left",
          justifyContent: "left",
          gap: isMobile ? 6 : 10,
          marginLeft: isMobile ? 10 : 0,
        }}
      >
        <ul
          style={{
            margin: isMobile ? "0px 10px" : 1,
            // padding: "0px",
            display: "flex",
            justifyContent: "center",
            marginRight: 20,
          }}
        >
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
    <Box sx={{ margin: {xs:0, sm: 6, md: 0 }, }}>
      <Carousel ref={(node) => (carousel = node)} {...settings}>
        {images.map((item, index) => (
          <div className="w-full" key={index}>
            <Image
              src={isMobile ? item.mobileSrc : item.src}
              width={0}
              height={0}
              sizes="100vw"
              style={{
                width: "100%",
                height: "100%",
                marginTop: isMobile ? 30 : 25,
                paddingLeft: isMobile ? 25 : 0,
                paddingRight: isMobile ? 25 : 0,
              }}
            />
          </div>
        ))}
      </Carousel>
      <Box sx={{ marginTop: 3 }}>
        <Box
          className={plusJakartaSansItalic.className}
          sx={{
            color: "black",
            textAlign: "justify",
            display: "flex",
            justifyContent: "flex-end",
            // fontStyle: "italic",
            flexDirection: isMobile ? "column" : "row",
            margin: isMobile ? 4 : 0,
            marginBottom:3
          }}
        >
          <Typography fontWeight={600}>{images[currentSlide].city}</Typography>
          <Typography>
            {images[currentSlide].address} • {images[currentSlide].province}
          </Typography>
        </Box>
        {images[currentSlide].desc.map((descPart, descIndex) => (
          <Box key={descIndex}>
            <Typography
              className={plusJakartaSans.className}
              sx={{
                display: "flex",
                flexDirection: "column",
                color: "black",
                textAlign: "justify",
                marginLeft: 0,
                marginRight: 0,
                lineHeight: isMobile ? 1.5 : 2,
                margin: isMobile ? 4 : 0,
                fontFamily: '"Plus Jakarta Sans", sans-serif',
              }}
            >
              {descPart}
            </Typography>
          </Box>
        ))}
      </Box>
      <Box
        sx={{
          marginTop: { sm: 0, md: 5 },
          marginLeft: { md: 1, sm: 0, xs: 1 },
        }}
      >
        <FooterComponent />
      </Box>
    </Box>
  );
}
