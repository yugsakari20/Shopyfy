import React from "react";
import BannerSlider from "../Components/BannerSlider";
import CompanyPolicy from "../Components/CompanyPolicy";
import TrendingProduct from "../Components/TrendingProduct";
import Banner from "../Components/Banner";
import DealofTheDay from "../Components/DealofTheDay";
import BadgetProduct from "../Components/BadgetProduct";
import VerticleSlider from "../Components/VerticleSlider";
import NewArrivals from "../Components/NewArrivals";
import IndexProduct from "../Components/IndexProduct";
import Latestnews from "../Components/Latestnews";

const IndexPage = () => {
  return (
    <div>
      <BannerSlider />
      <CompanyPolicy />
      <TrendingProduct />
      <Banner />
      <DealofTheDay />
      <BadgetProduct />
      <VerticleSlider />
      <NewArrivals />
      <IndexProduct />
      <Latestnews />
    </div>
  );
};

export default IndexPage;
