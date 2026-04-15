import SearchIcon from '../icons/SearchIcon';

const Input = () => {
  return (
    <div className="w-full relative max-w-86">
      <input
        type="text"
        className="w-full h-14 rounded-full outline-none bg-white/10 backdrop-blur-xs px-5 placeholder:text-white/50 ring-1 ring-white/60 text-white/80"
        placeholder="Search furniture"
      />
      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center bg-orange rounded-full size-10 cursor-pointer">
        <SearchIcon className="text-white size-5" />
      </div>
    </div>
  );
};

export default Input;
