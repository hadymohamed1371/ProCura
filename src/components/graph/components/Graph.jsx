import React from 'react'

import '../stylesheets/Graph.css'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

export default function Graph({data, xKey = 'label', yKey1 = 'value', yKey2 = 'value', yKey3 = 'value', color1, color2, color3}) {
    

    
    return (
    
        <div className='graph-container'>
            {/* Responsive Chart Area */}
            <ResponsiveContainer>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey={xKey} />
                    <YAxis />
                    <Tooltip />
                    <Legend />

                    <Line 
                    type="monotone" 
                    dataKey={yKey1} 
                    stroke={color1} 
                    strokeWidth={3} 
                    activeDot={{ r: 8 }} 
                    />

                    <Line 
                    type="monotone" 
                    dataKey={yKey2} 
                    stroke={color2} 
                    strokeWidth={3} 
                    activeDot={{ r: 8 }} 
                    />

                    <Line 
                    type="monotone" 
                    dataKey={yKey3} 
                    stroke={color3} 
                    strokeWidth={3} 
                    activeDot={{ r: 8 }} 
                    />
                    
                </LineChart>
            </ResponsiveContainer>
        </div>
      
    );
    
}
