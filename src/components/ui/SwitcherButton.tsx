import { cn } from '@/utils/cn';

type SwitcherButtonProps = {
  label: string;
  onClick: () => void;
  isActive: boolean;
};
const SwitcherButton = ({ label, onClick, isActive }: SwitcherButtonProps) => {
  return (
    <button
      className={cn(
        'font-medium text-[#1E1E1E] text-lg rounded-[32px] px-5 w-21 py-2 cursor-pointer z-100',
        isActive ? 'font-medium' : 'font-regular'
      )}
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default SwitcherButton;
