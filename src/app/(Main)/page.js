import Banner from "@/Components/HomePage/Banner";
import StatisticsSection from "@/Components/HomePage/StatisticsSection/StatisticsSection";
import TestimonialSection from "@/Components/HomePage/TestimonialSection/TestimonialSection";
import WhyChoose from "@/Components/HomePage/WhyChoose/WhyChoose";

export default function Home() {
  return (
    <div className="">
      <Banner></Banner>

      <WhyChoose></WhyChoose>

      <StatisticsSection></StatisticsSection>

      <TestimonialSection></TestimonialSection>
    </div>
  );
}
