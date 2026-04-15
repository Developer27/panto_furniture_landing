import Header from '@/components/layout/Header';
import Input from '@/components/ui/Input';

const HeroSection = () => {
  return (
    <div className="bg-[url('/assets/hero_banner_img.png')] bg-cover bg-center h-271 w-full flex flex-col items-center relative">
      <Header />
      <h1 className="text-white text-[80px] font-bold text-center pt-15 max-w-220 leading-tight">
        Make your interior more Minimalistic & modern
      </h1>
      <p className="text-white/80 text-2xl max-w-150 text-center pt-4 pb-11 font-normal">
        Turn your room with panto into a lot more minimalist and modern with ease and speed
      </p>
      <Input />
    </div>
  );
};

export default HeroSection;
