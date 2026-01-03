import React from "react";



function MetricCard({ title,value ,icon,description,border,accent,type,glow}) {
  return (
    <div className={`bg-slate-800 p-6 rounded-lg  border ${border}   flex flex-col items-center justify-center  gap-6    ${glow} `}>
      <div>
      <div className="flex flex-row items-center justify-start gap-3 w-full">
  <h3 className="text-white text-sm">{title}</h3>
  <h3 className={`text-3xl ${accent}`}>{icon}</h3>
</div>

     
        <p className={`text-3xl font-bold mt-3 ${accent}`}>
    {value}
      </p>     
      
    
     {type === "alert" ? (
        <p className="text-sm text-orange-400 mt-2">
          ⚠ {description}
        </p>
      ) : (
        <p className="text-sm text-slate-400 mt-2">
          {description}
        </p>
      )}
      
       </div>
    </div>
  );
}

export default MetricCard;
