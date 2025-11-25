import React from 'react'
// import Advertise from './Advertise'
import cricimg from '../../imges/image-cric.png'
import './Homebanner.css'
import BetslipPromo from '../../imges/Betslip-Promo.png'
import {Link } from "react-router-dom";
import bannericon from "../../imges/banner-icon-img-home.png"
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Carousel from '@brainhubeu/react-carousel';
import '@brainhubeu/react-carousel/lib/style.css';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import smallslide1 from '../../imges/side-img-1.png'
import smallslide2 from '../../imges/side-img-2.png'
import smallslide3 from '../../imges/side-img-3.png'

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

const Homebanner = () => {
  const settings = {
    dots: true,
    centerMode: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    loop: true,
    vertical: true,
    verticalSwiping: true,
    beforeChange: function(currentSlide, nextSlide) {
      console.log("before change", currentSlide, nextSlide);
    },
    afterChange: function(currentSlide) {
      console.log("after change", currentSlide);
    }
  };
  return (
    <div>
      <div className='cricimg'>
        {/* <video loop autoplay="" muted>
            <source src={require('../../videos/cricvideo.mp4')} type="video/mp4" />
        </video> */}
        <div className='cricimg'><img src={cricimg} /></div>


    <Box sx={{ flexGrow: 1 }} className='banner-content'>
    <Grid container spacing={0}>
    <Grid item xs={12} sm={12} md={12} lg={6} xl={6}>
    <Item className='banner-caption'>

            <h1>Predict <span>&</span> Win</h1>
            <ul className='banner-list-home'>
                <li><img src={bannericon} alt={bannericon} /></li>
                <li><a href="#">Blockchain Supported</a></li>|
                <li><a href="#">FUTURE OF BETTING</a></li>
            </ul>
            <div className='register-btn-home'>
                <Link>REGISTER NOW</Link>
            </div>

    </Item>
    </Grid>
    <Grid item xs={12} sm={12} md={12} lg={6} xl={6} className='vertical-slide-part '>


    <div className='container' style={{width:'200px',height:'200px'}}>

        <Slider {...settings}>
          <div>
          <img src={smallslide1} classname='img-fluid' alt={smallslide1} />
          </div>
          <div>
          <img src={smallslide2} classname='img-fluid' alt={smallslide2} />
          </div>
          <div>
          <img src={smallslide3} classname='img-fluid' alt={smallslide3} />
          </div>
          <div>
          <img src={smallslide1} classname='img-fluid' alt={smallslide1} />
          </div>
          <div>
          <img src={smallslide2} classname='img-fluid' alt={smallslide2} />
          </div>
          <div>
          <img src={smallslide3} classname='img-fluid' alt={smallslide3} />
          </div>
        </Slider>
      </div>

   
    </Grid>
    </Grid>
    </Box>

      </div>
    </div>
  )
}

export default Homebanner
