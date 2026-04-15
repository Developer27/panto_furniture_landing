import Image from 'next/image';
import StarIcon from '@/components/icons/Staricon';
import PlusIcon from '@/components/icons/PlusIcon';

type SlideProps = {
  title: string;
  category: string;
  rating: number;
  price: number;
  href: string | null;
};

const Slide = ({ title, category, rating, price, href }: SlideProps) => {
  return (
    <div className="flex flex-col items-center gap-10 px-6 py-7.5 relative">
      <div className="relative w-55 h-63">
        {href ? (
          <Image src={href} alt="Swiper Slide" fill className="object-contain" loading="eager" />
        ) : (
          <div className="w-full h-full bg-gray-200" />
        )}
      </div>
      <div className="w-full">
        <p className="text-[#8D8D8D] font-regular">{category}</p>
        <p className="text-[#0D1B39] text-xl font-bold">{title}</p>
        <div className="flex items-center gap-1 pt-2">
          {Array.from({ length: rating }).map((_, index) => (
            <StarIcon key={index} className="text-orange size-5" />
          ))}
        </div>

        <div className="flex items-center gap-1 text-[#0D1B39] pt-5">
          <p className="font-semibold self-start">$</p>
          <p className="text-[26px] font-semibold">{price}</p>
        </div>

        <button className="absolute bottom-6 right-10 bg-[#0D1B39] rounded-full size-12 flex items-center justify-center cursor-pointer ">
          <PlusIcon className="text-white size-6" />
        </button>
      </div>
    </div>
  );
};

export default Slide;
