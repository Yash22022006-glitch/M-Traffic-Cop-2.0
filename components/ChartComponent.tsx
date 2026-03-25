
import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

interface ChartComponentProps {
  data: any[];
  title: string;
  type: 'bar' | 'line' | 'pie';
  dataKeyX?: string;
  dataKeyY?: string;
  pieDataKey?: string;
  pieNameKey?: string;
  barKeys?: { key: string; color: string }[];
  lineKeys?: { key: string; color: string }[];
  colors?: string[];
}

const ChartComponent: React.FC<ChartComponentProps> = ({
  data,
  title,
  type,
  dataKeyX,
  dataKeyY,
  pieDataKey,
  pieNameKey,
  barKeys,
  lineKeys,
  colors = ['#8884d8', '#82ca9d', '#ffc658', '#f17e5a', '#a4de6c', '#d0ed57'],
}) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-xl h-80 flex flex-col">
      <h4 className="text-md font-semibold text-white mb-2">{title}</h4>
      <ResponsiveContainer width="100%" height="100%">
        {type === 'bar' && (
          <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
            <XAxis dataKey={dataKeyX} stroke="#cbd5e0" /> {/* Light gray for axes */}
            <YAxis dataKey={dataKeyY} stroke="#cbd5e0" />
            <Tooltip contentStyle={{ backgroundColor: '#4a5568', borderColor: '#4a5568', color: 'white' }} itemStyle={{ color: 'white' }} />
            <Legend wrapperStyle={{ color: 'white' }}/>
            {barKeys?.map((item, index) => (
              <Bar key={index} dataKey={item.key} fill={item.color} />
            ))}
          </BarChart>
        )}
        {type === 'line' && (
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
            <XAxis dataKey={dataKeyX} stroke="#cbd5e0" />
            <YAxis dataKey={dataKeyY} stroke="#cbd5e0" />
            <Tooltip contentStyle={{ backgroundColor: '#4a5568', borderColor: '#4a5568', color: 'white' }} itemStyle={{ color: 'white' }}/>
            <Legend wrapperStyle={{ color: 'white' }}/>
            {lineKeys?.map((item, index) => (
              <Line key={index} type="monotone" dataKey={item.key} stroke={item.color} activeDot={{ r: 8 }} />
            ))}
          </LineChart>
        )}
        {type === 'pie' && (
          <PieChart>
            <Pie
              data={data}
              dataKey={pieDataKey}
              nameKey={pieNameKey}
              cx="50%"
              cy="50%"
              outerRadius={60}
              fill="#8884d8"
              label
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: '#4a5568', borderColor: '#4a5568', color: 'white' }} itemStyle={{ color: 'white' }}/>
            <Legend wrapperStyle={{ color: 'white' }}/>
          </PieChart>
        )}
      </ResponsiveContainer>
    </div>
  );
};

export default ChartComponent;