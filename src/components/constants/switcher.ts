import type { CategoryType } from '@/app/home/_components/BestSellingProducts';

export type SwitcherButtonType = {
  label: string;
  value: CategoryType;
  isActive: boolean;
};

export const SWITCHER_BUTTONS: SwitcherButtonType[] = [
  {
    label: 'Chairs',
    value: 'Chairs',
    isActive: true,
  },
  {
    label: 'Beds',
    value: 'Beds',
    isActive: false,
  },
  {
    label: 'Sofa',
    value: 'Sofa',
    isActive: false,
  },
  {
    label: 'Lamps',
    value: 'Lamps',
    isActive: false,
  },
];