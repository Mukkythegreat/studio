import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import Hero from "@/components/sections/hero";
import ServiceListings from "@/components/sections/service-listings";
import ImageGallery from "@/components/sections/image-gallery";
import CustomerReviews from "@/components/sections/customer-reviews";
import AiTroubleshooting from "@/components/sections/ai-troubleshooting";
import ServiceRequest from "@/components/sections/service-request";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <ServiceListings />
        <ImageGallery />
        <CustomerReviews />
        <AiTroubleshooting />
        <ServiceRequest />
      </main>
      <Footer />
    </div>
  );
}
