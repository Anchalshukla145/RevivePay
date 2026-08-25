import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { formatCurrency } from '../../utils/formatCurrency';

const data = [
  { name: 'May 16', Recovered: 45000, AtRisk: 140000 },
  { name: 'May 17', Recovered: 52000, AtRisk: 135000 },
  { name: 'May 18', Recovered: 48000, AtRisk: 142000 },
  { name: 'May 19', Recovered: 61000, AtRisk: 130000 },
  { name: 'May 20', Recovered: 67000, AtRisk: 128000 },
  { name: 'May 21', Recovered: 71000, AtRisk: 126000 },
  { name: 'May 22', Recovered: 72800, AtRisk: 124500 }
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3.5 border border-slate-100 rounded-xl shadow-lg space-y-1 text-xs">
        <p className="font-semibold text-brand-900 border-b border-slate-50 pb-1.5 mb-1.5">{payload[0].payload.name}</p>
        <p className="text-brand-600 font-medium flex items-center justify-between space-x-4">
          <span>Recovered:</span>
          <span>{formatCurrency(payload[0].value)}</span>
        </p>
        <p className="text-slate-400 font-medium flex items-center justify-between space-x-4">
          <span>At Risk:</span>
          <span>{formatCurrency(payload[1].value)}</span>
        </p>
      </div>
    );
  }
  return null;
};

const RevenueChart = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs flex flex-col h-[340px]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-brand-900 font-sans">
            Revenue Recovery Trend
          </h3>
          <p className="text-[10px] text-slate-400">7-day rolling metrics analysis</p>
        </div>
        <div className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[10px] text-slate-500 font-medium">
          7 Days
        </div>
      </div>

      <div className="flex-1 w-full text-xs">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis 
              dataKey="name" 
              stroke="#94a3b8" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              dy={10}
            />
            <YAxis 
              stroke="#94a3b8" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              tickFormatter={(v) => `₹${v/1000}k`}
              dx={-5}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              verticalAlign="top" 
              height={36} 
              iconSize={6}
              iconType="circle"
              wrapperStyle={{ fontSize: '10px', color: '#64748b' }}
            />
            <Line 
              name="Recovered"
              type="monotone" 
              dataKey="Recovered" 
              stroke="#8b5cf6" 
              strokeWidth={2.5} 
              dot={{ r: 4, stroke: '#8b5cf6', strokeWidth: 1, fill: '#fff' }}
              activeDot={{ r: 6 }} 
            />
            <Line 
              name="At Risk"
              type="monotone" 
              dataKey="AtRisk" 
              stroke="#cbd5e1" 
              strokeDasharray="4 4"
              strokeWidth={1.5} 
              dot={{ r: 0 }}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueChart;
