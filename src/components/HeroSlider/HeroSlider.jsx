import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { useNavigate } from "react-router-dom";

import "swiper/css";
import "swiper/css/pagination";

import "./HeroSlider.css";

import hero1 from "../../assets/images/hero/hero1.jpg";
import hero2 from "../../assets/images/hero/hero2.jpg";
import hero3 from "../../assets/images/hero/hero3.jpg";
import hero4 from "../../assets/images/hero/hero4.jpg";

const slides = [hero1, hero2, hero3, hero4];

function HeroSlider() {
  const navigate = useNavigate();

  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      autoplay={{ delay: 3000 }}
      pagination={{ clickable: true }}
      loop={true}
      className="heroSwiper"
    >
      {slides.map((image, index) => (
        <SwiperSlide key={index}>
          <div className="slide">
            <img src={image} alt={`Slide ${index + 1}`} className="heroImage" />

            <div className="overlay">
              <h1>New Fashion Collection</h1>
              <p>Discover the latest styles only at Yazhini Collections</p>

              <button onClick={() => navigate("/shop")}>
                Shop Now
              </button>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default HeroSlider;