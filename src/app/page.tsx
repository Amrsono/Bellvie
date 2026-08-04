import { Hero3D } from "@/components/Hero3D";
import { FeaturesSection } from "@/components/FeaturesSection";
import { DashboardSection } from "@/components/DashboardSection";
import { ProductsSection } from "@/components/ProductsSection";

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      <Hero3D />
      <FeaturesSection />
      <DashboardSection />
      <ProductsSection />
    </div>
  );
}
