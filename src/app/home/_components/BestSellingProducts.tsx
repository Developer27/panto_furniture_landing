'use client';
import 'swiper/css';
import Switcher from '@/components/ui/Switcher';
import SwiperComponent from '@/components/ui/SwiperComponent';
import { useState } from 'react';
import ArrowRightIcon from '@/components/icons/ArrowRightIcon';

export type CategoryType = 'Chairs' | 'Beds' | 'Sofa' | 'Lamps';

const BestSellingProducts = () => {
  const [category, setCategory] = useState<CategoryType>('Chairs');
  return (
    <div className="flex flex-col gap-10 items-center justify-center">
      <h2 className="text-[42px] font-bold">Best Selling Product</h2>
      <Switcher onChange={setCategory} />
      <div className="w-full h-100 flex flex-col gap-15">
        <SwiperComponent category={category} />
        <button className="flex items-center gap-2 text-orange font-medium text-md cursor-pointer text-lg self-center ">
          View All
          <ArrowRightIcon className="size-[26px] w-[42px]" />
        </button>
      </div>
    </div>
  );
};

export default BestSellingProducts;
