import Sidebar from "./Sidebar";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <div className="flex w-full items-start bg-neutral-100">
        <div className="w-[25%] p-2 h-dvh sticky top-0 z-999 ">
          <Sidebar />
        </div>
        {children}
      </div>
    </>
  );
};

export default layout;
