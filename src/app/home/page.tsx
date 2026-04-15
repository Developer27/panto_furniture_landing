import HeroSection from '@/app/home/_components/HeroSection';
import ReasonSection from '@/app/home/_components/ReasonSection';
import BestSellingProducts from '@/app/home/_components/BestSellingProducts';

const Home = () => {
  return (
    <div className="flex flex-col gap-30">
      <HeroSection />
      <ReasonSection />
      <BestSellingProducts />
    </div>
  );
};

export default Home;
