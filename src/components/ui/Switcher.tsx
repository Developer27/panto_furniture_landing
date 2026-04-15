'use client';
import SwitcherButton from '@/components/ui/SwitcherButton';
import { useState } from 'react';
import { SWITCHER_BUTTONS, SwitcherButtonType } from '@/components/constants/switcher';
import { CategoryType } from '@/app/home/_components/BestSellingProducts';

type SwitcherProps = {
  onChange: (value: CategoryType) => void;
};

const BUTTON_WIDTH = 84;
const SWITCHER_GAP = 8;
const SWITCHER_PADDING = 6;
const DEFAULT_ACTIVE_BUTTON_VALUE = SWITCHER_BUTTONS[0]?.value ?? 'Chairs';

const Switcher = ({ onChange }: SwitcherProps) => {
  const [activeButtonValue, setActiveButtonValue] = useState<CategoryType>(
    DEFAULT_ACTIVE_BUTTON_VALUE
  );

  const getButtonPosition = (buttonValue: CategoryType) => {
    const buttonIndex = SWITCHER_BUTTONS.findIndex((button) => button.value === buttonValue);
    const safeIndex = buttonIndex >= 0 ? buttonIndex : 0;

    return safeIndex * (BUTTON_WIDTH + SWITCHER_GAP) + SWITCHER_PADDING;
  };

  const handleClick = (button: SwitcherButtonType) => {
    setActiveButtonValue(button.value);
    onChange(button.value);
  };
  return (
    <div className="flex items-center gap-2 bg-[#EEEEEE] p-1.5 rounded-[44px] relative shadow-xl">
      <div
        className="bg-white rounded-[32px] h-12 w-21 absolute pointer-events-none transition-all duration-300 ring-2 ring-black/60"
        style={{ left: `${getButtonPosition(activeButtonValue)}px` }}
      />
      {SWITCHER_BUTTONS.map((button) => (
        <SwitcherButton
          key={button.label}
          label={button.label}
          onClick={() => handleClick(button)}
          isActive={activeButtonValue === button.value}
        />
      ))}
    </div>
  );
};

export default Switcher;
