
import React from "react";
import {LineChart,Line,XAxis,YAxis,CartesianGrid,Tooltip,ResponsiveContainer} from "recharts";


import {salesData} from "../data/sales"; 

function SalesGraph() {
  return (
    <div className="bg-slate-800 p-6 rounded-lg  shadow-[0_0_20px_rgba(96,165,250,0.7)]">
      <h2 className="text-white text-lg font-semibold mb-4">Monthly Sales</h2>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={salesData}>
    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="month" stroke="#cbd5e1" />
         <YAxis dataKey="sales" stroke="#cbd5e1" />
          <Tooltip />
          <Line type="monotone" dataKey="sales" stroke="#4ade80" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SalesGraph;
