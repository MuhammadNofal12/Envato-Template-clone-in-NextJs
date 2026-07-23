import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import Speed from "@/components/Speed/Speed";
import DemoTabs from "@/components/Demo/DemoTabs";
import CoreFeatures from "@/components/CoreFeatures/CoreFeatures";
import Highlight from "@/components/Highlight/Highlight";
import ProductVariation from "@/components/Product/ProductVariation";
import Footer from "@/components/Footer/Footer";
import HighlightBottom from "@/components/Highlight/HighlightBottom";
import BannerFooter from "@/components/BannerFooter/BannerFooter";

export default function Home() {

  return (
    <>
      <Header />
      <Hero />
      <Speed />
      <DemoTabs />
      {/* <Features /> */}
      <Highlight />
      <HighlightBottom />
      <ProductVariation />
      <CoreFeatures />
      <BannerFooter />
      <Footer />
    </>
  );
}
