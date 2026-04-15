import ReasonSctionItem from '@/app/home/_components/ReasonSctionItem';

const REASON_SECTION_ITEMS = [
  {
    title: 'Luxury facilities',
    description:
      'The advantage of hiring a workspace with us is that givees you comfortable service and all-around facilities.',
  },
  {
    title: 'Affordable Price',
    description:
      'You can get a workspace of the highst quality at an affordable price and still enjoy the facilities that are oly here.',
  },
  {
    title: 'Many Choices',
    description:
      'We provide many unique work space choices so that you can choose the workspace to your liking.',
  },
];

const ReasonSection = () => {
  return (
    <div className="flex gap-32.5 px-20">
      <h2 className="text-[42px] font-bold max-w-60">Why Choose Us</h2>
      <div className="flex gap-15">
        {REASON_SECTION_ITEMS.map((item) => (
          <ReasonSctionItem key={item.title} {...item} />
        ))}
      </div>
    </div>
  );
};

export default ReasonSection;
