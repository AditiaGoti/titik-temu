import React from 'react';
import Slider from 'react-slick';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Image from 'next/image';

const images = [
  { src: '/img/home-s1-1.jpg', text: 'Text 1', desc: 'Description 1' },
  { src: '/img/home-s1-2.jpg', text: 'Text 2', desc: 'Description 2' },
  { src: '/img/home-s1-3.jpg', text: 'Text 3', desc: 'Description 3' },
  { src: '/img/home-s1-4.jpg', text: 'Text 4', desc: 'Description 4' },
  { src: '/img/home-s1-5.jpg', text: 'Text 5', desc: 'Description 5' },
  { src: '/img/home-s1-6.jpg', text: 'Text 6', desc: 'Description 6' },
];

function ImageSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <Slider {...settings}>
      {images.map((image, index) => (
        <Box key={index} sx={{ position: 'relative', padding: 2 }}>
          <Box
            sx={{
              position: 'relative',
              width: '100%',
              height: '400px',
              overflow: 'hidden',
              '&:hover .hoverText': {
                opacity: 1,
              },
            }}
          >
            <Image
              src={image.src}
              alt={`Image ${index + 1}`}
              layout='fill'
              objectFit='cover'
            />
            <Box
              className='hoverText'
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                opacity: 0,
                transition: 'opacity 0.3s',
                flexDirection: 'column',
              }}
            >
              <Typography variant='h3'>{image.text}</Typography>
              <Typography variant='h6'>{image.desc}</Typography>
            </Box>
          </Box>
        </Box>
      ))}
    </Slider>
  );
}

export default ImageSlider;
