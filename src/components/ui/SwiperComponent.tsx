'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { useEffect, useState } from 'react';
import Slide from '@/components/ui/Slide';
import SliderArrowLeft from '@/components/icons/SliderArrowLeft';
import SliderArrowRight from '@/components/icons/SliderArrowRight';
import {
  SWIPER_SLIDES_CHAIRS,
  SWIPER_SLIDES_LAMPS,
  SWIPER_SLIDES_BEDS,
  SWIPER_SLIDES_SOFAS,
} from '@/components/constants/swiper';
import { CategoryType } from '@/app/home/_components/BestSellingProducts';
import { cn } from '@/utils/cn';

export type SwiperSlideType = {
  id: number;
  title: string;
  category: string;
  rating: number;
  price: number;
  href: string | null;
};

type SwiperComponentProps = {
  category: CategoryType;
};

const SWIPER_MAP = {
  Chairs: SWIPER_SLIDES_CHAIRS,
  Beds: SWIPER_SLIDES_BEDS,
  Sofa: SWIPER_SLIDES_SOFAS,
  Lamps: SWIPER_SLIDES_LAMPS,
} satisfies Record<CategoryType, SwiperSlideType[]>;

const SwiperComponent = ({ category }: SwiperComponentProps) => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slides, setSlides] = useState(SWIPER_MAP[category] || []);

  useEffect(() => {
    const changeSlides = () => {
      setSlides(SWIPER_MAP[category] || []);
      swiper?.update();
      swiper?.slideTo(0);
    };
    changeSlides();
  }, [category, swiper]);

  return (
    <div className="relative">
      <button
        className="bg-white rounded-full size-12.5 shadow-lg cursor-pointer absolute top-1/2 -translate-y-1/2 left-0 z-100 flex items-center justify-center"
        onClick={() => swiper?.slidePrev()}
        disabled={activeIndex === 0}
      >
        <SliderArrowLeft
          className={cn('text-[#1E1E1E] size-6', activeIndex === 0 && 'opacity-50')}
        />
      </button>
      <Swiper
        spaceBetween={42}
        slidesPerView={4}
        onSlideChange={(s) => setActiveIndex(s.realIndex)}
        onSwiper={setSwiper}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <Slide {...slide} />
          </SwiperSlide>
        ))}
      </Swiper>
      <button
        className="bg-white rounded-full size-12.5 shadow-lg cursor-pointer absolute top-1/2 -translate-y-1/2 right-0 z-100 flex items-center justify-center"
        onClick={() => swiper?.slideNext()}
        disabled={activeIndex === slides.length - 1}
      >
        <SliderArrowRight
          className={cn('text-[#1E1E1E] size-6', activeIndex === slides.length - 1 && 'opacity-50')}
        />
      </button>
    </div>
  );
};

export default SwiperComponent;
