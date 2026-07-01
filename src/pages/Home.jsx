import Navbar from "../components/Navbar/Navbar";
import HeroSlider from "../components/HeroSlider/HeroSlider";
import FeaturedCategories from "../components/FeaturedCategories/FeaturedCategories";
import TrendingCollections from "../components/TrendingCollections/TrendingCollections";
import Footer from "../components/Footer/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <HeroSlider />
      <FeaturedCategories />
      <TrendingCollections />
      <Footer />
    </>
  );
}

export default Home;