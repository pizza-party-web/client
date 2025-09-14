import React from "react";
import Slider from "react-slick";
import "./Slide.scss";

// Import slick-carousel CSS
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Slide = ({ children, slidesToShow, arrowsScroll }) => {
  const settings = {
    dots: false,              // show navigation dots if needed
    infinite: true,           // infinite loop
    speed: 500,               // animation speed
    slidesToShow: slidesToShow,
    slidesToScroll: arrowsScroll,
    arrows: true,             // show arrows
    autoplay: false,          // set to true if you want autoplay
    responsive: [
      {
        breakpoint: 1024, // tablet/desktop
        settings: {
          slidesToShow: Math.min(slidesToShow, 2),
          slidesToScroll: Math.min(arrowsScroll, 2),
        },
      },
      {
        breakpoint: 600, // mobile
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="slide">
      <div className="container">
        <Slider {...settings}>{children}</Slider>
      </div>
    </div>
  );
};

export default Slide;
