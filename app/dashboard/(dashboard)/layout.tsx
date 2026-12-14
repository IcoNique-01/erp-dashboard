const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <div className="flex w-full">
        <div></div>
        {children}
      </div>
    </>
  );
};

export default layout;
