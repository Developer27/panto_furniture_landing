interface ContainerProps {
  children: React.ReactNode;
}

const Container = ({ children }: ContainerProps) => {
  return (
    <main
      id="main-scroll"
      className="relative z-10 w-full min-h-dvh flex flex-col mx-auto max-w-[1440px] "
    >
      {children}
    </main>
  );
};

export default Container;
