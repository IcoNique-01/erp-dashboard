import SimpleBarChart from "./BarChart";
import revenueData2 from "@/public/assets/data/revenue-data-2.json";

const AnalyticsPage = () => {
  return (
    <div className="w-full">
      <div className="w-full grid grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white px-5 py-3 flex flex-col gap-3">
          <h2 className="font-bold">Revenue Chart</h2>
          <div className="w-full">
            <SimpleBarChart
              chatData={revenueData2}
              fill_1="#76518F"
              fill_2="#A99AC5"
              start={6}
              end={12}
            />
          </div>
        </div>
        <div className="rounded-2xl bg-white px-5 py-3 flex flex-col gap-3">
          <h2 className="font-bold">Revenue Chart</h2>
          <div className="w-full">{/* <SimpleBarChart /> */}</div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
