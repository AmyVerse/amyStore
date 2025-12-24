import TopSection from "@/components/ui/common/TopSection";
import FeaturedSection from "./FeaturedSection";
import PremiumRangeSection from "./PremiumRangeSection";
import ShopByBrandSection from "./ShopByBrandSection";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <TopSection />

      <FeaturedSection />

      <ShopByBrandSection />

      <PremiumRangeSection />
    </div>
  );
}
