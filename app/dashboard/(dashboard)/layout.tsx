import {
  LayoutDashboard,
  BarChart3,
  TrendingUp,
  User2,
  Package,
  Settings,
} from "lucide-react";
import Link from "next/link";

const sideIcon: Record<string, React.ComponentType<any>> = {
  LayoutDashboard,
  BarChart3,
  TrendingUp,
  User2,
  Package,
  Settings,
};

const layout = ({ children }: { children: React.ReactNode }) => {
  const sideBar = [
    {
      group: "Overview",
      items: [
        {
          name: "Dashboard",
          icon: "LayoutDashboard",
          path: "/dashboard/",
        },
        {
          name: "Analytics & Report",
          icon: "BarChart3",
          path: "/dashboard/analytics",
        },
      ],
    },
    {
      group: "Operations",
      items: [
        {
          name: "Sales",
          icon: "TrendingUp",
          path: "/dashboard/sales",
        },
        {
          name: "Inventory",
          icon: "Package",
          path: "/dashboard/inventory",
        },
        {
          name: "Customers",
          icon: "User2",
          path: "/dashboard/customers",
        },
      ],
    },
    {
      group: "User",
      items: [
        {
          name: "Settings",
          icon: "Settings",
          path: "/dashboard/settings",
        },
      ],
    },
  ];

  return (
    <>
      <div className="flex w-full items-start">
        <div className="w-[25%]">
          <div className="w-full flex items-start bg-blue-900 h-dvh p-4 flex-col gap-4">
            <div className="bg-neutral-100/30 rounded-lg w-full gap-2 flex p-2">
              <div className="w-12 h-12 flex items-center justify-center">
                <img
                  src="/assets/img/Nexus ERP Growth Emblem-logo.png"
                  alt="logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className=" flex flex-col items-start">
                <span className="font-bold text-neutral-100 uppercase">
                  Imokhai Nathan
                </span>
                <span className="text-sm text-neutral-100">Admin</span>
              </div>
            </div>
            {sideBar.map((list, index) => (
              <div key={index} className="flex items-start flex-col w-full">
                <span className=" text-xs font-bold text-neutral-300">
                  {list.group}
                </span>
                <span className="flex flex-col items-start w-full gap-1">
                  {list.items.map((item, num) => {
                    const IconComponent = sideIcon[item.icon];
                    return (
                      <Link
                        key={num}
                        href={
                          item.path.toLowerCase().trim() === "dashboard"
                            ? "/"
                            : item.path
                        }
                        className="w-full py-2 px-3 rounded-lg cursor-pointer hover:bg-neutral-50/20 text-neutral-50 duration-300 ease-in-out flex items-center gap-2"
                      >
                        <IconComponent className="w-4 h-4" />
                        {item.name}
                      </Link>
                    );
                  })}
                </span>
              </div>
            ))}
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default layout;
