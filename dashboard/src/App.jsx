import MetricCard from "./components/MetricCard";
import ProductTable from "./components/ProductTable";
import SalesGraph from "./components/SalesGraph";

import metrics from "./data/metrics.jsx";


function App() {
  return (
    <div className="min-h-screen bg-slate-900 p-6">
      <h1 className="text-slate-400 border-slate-500  font-bold text-3xl mb-4">Dashboard</h1>
      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-2">
        {metrics.map((item) => (
          <MetricCard
            key={item.id}
             title={item.title}
            value={item.value}
             icon={item.icon}
            description={item.description}
             border={item.border}
             accent={item.accent}
            type={item.type}
            glow={item.glow}
          />
        ))}
      </div>

      {/* Sales Graph */}
      <div className="mb-2">
        <SalesGraph />
      </div>

      {/* Product Table */}
      <ProductTable />
    </div>
  );
}

export default App;
