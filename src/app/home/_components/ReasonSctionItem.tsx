import ArrowRightIcon from '@/components/icons/ArrowRightIcon';

type ReasonSctionItemProps = {
  title: string;
  description: string;
};

const ReasonSctionItem = ({ title, description }: ReasonSctionItemProps) => {
  return (
    <div className="flex flex-col gap-4 max-w-72.5">
      <p className="text-2xl font-bold text-[#1E1E1E]/90 ">{title}</p>
      <p className="text-[#1E1E1E]/80 font-regular leading-8 italic">{description}</p>
      <button className="flex items-center gap-2 text-orange font-medium text-md cursor-pointer">
        More info
        <ArrowRightIcon className="size-[26px] w-[42px]" />
      </button>
    </div>
  );
};

export default ReasonSctionItem;
