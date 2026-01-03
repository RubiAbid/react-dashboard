import { GoVerified } from "react-icons/go";
import { HiOutlineCurrencyDollar } from "react-icons/hi";
import { MdWarningAmber } from "react-icons/md";

const metrics = [
  {
    id: 1,
    type: "inventory",
    title: "Inventory Score",
    value: "85 / 100",
    description: "Healthy stock level, +3% from last month",
    icon: <GoVerified />,
    border: "border-green-500",
    accent: "text-green-400",
    glow: "shadow-[0_0_20px_rgba(34,197,94,0.7)]", 



  },
  {
    id: 2,
    type: "revenue",
    title: "Revenue",
    value: "$125,450",
    description: "Monthly total, +12% growth",
    icon: <HiOutlineCurrencyDollar />,
    border: "border-purple-500",
    accent: "text-purple-400",
    glow: "shadow-[0_0_20px_rgba(139,92,246,0.7)]",
   

  },
  {
    id: 3,
    type: "alert",
    title: "Alerts",
    value: "4 Active",
    description: "Critical issues require attention",
    icon: <MdWarningAmber />,
    border: "border-orange-500",
    accent: "text-orange-400",
    glow: "shadow-[0_0_20px_rgba(251,146,60,0.7)]",
  

  },
];

export default metrics;
