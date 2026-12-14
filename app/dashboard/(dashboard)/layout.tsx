import {
  LayoutDashboard,
  BarChart3,
  TrendingUp,
  User2,
  Package,
  Settings2,
} from "lucide-react";

const sideIcon: Record<string, React.ComponentType<any>> = {
  LayoutDashboard,
  BarChart3,
  TrendingUp,
  User2,
  Package,
  Settings2,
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
      group: "Control",
      items: [
        {
          name: "Sales",
          icon: "TrendingUp",
          path: "/dashboard/sales",
        },
        {
          name: "Inventory",
          icon: "BarChart3",
          path: "/dashboard/inventory",
        },
        {
          name: "Customers",
          icon: "BarChart3",
          path: "/dashboard/customers",
        },
      ],
    },
    {
      group: "User",
      items: [
        {
          name: "Settings",
          icon: "Settings2",
          path: "/dashboard/settings",
        },
      ],
    },
  ];

  return (
    <>
      <div className="flex w-full">
        <div className="w-[18%]"></div>
        {children}
      </div>
    </>
  );
};

export default layout;
