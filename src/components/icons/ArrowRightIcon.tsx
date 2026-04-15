import SvgIcon, { SvgIconProps } from '@/components/ui/SvgIcon';

const ArrowRightIcon = (props: SvgIconProps) => {
  return (
    <SvgIcon viewBox="0 0 48 24" {...props}>
      <path
        d="M4.5 12.4002H42M42 12.4002C42 12.4002 37.5119 9.44867 36.6 7.00024M42 12.4002C42 12.4002 38.0324 15.1736 36.6 17.8002"
        stroke="currentColor"
        strokeLinecap="square"
      />
    </SvgIcon>
  );
};

export default ArrowRightIcon;
