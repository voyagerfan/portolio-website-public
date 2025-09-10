import React, { useState } from 'react';
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  Radar, Legend, Tooltip, ResponsiveContainer
} from 'recharts';
import '../../styles/radar-chart.css'

type SkillDataRow = {
  year: string;
  [skill: string]: string | number; 
};

const colors = ['#E10098', '#82ca9d', '#ffc658', '#ff7300'];

const rawData: Array<SkillDataRow> = [
  { year: '2025', "Python": 0, "Kotlin / Java": 90, "TypeScript / JS": 60, "Swift": 25, "C / C++": 0, "SQL": 0 },
];

const transposeRadarData = (input: SkillDataRow[]) => {
  const categories = Object.keys(input[0]).filter(key => key !== 'year');
  return categories.map(category => {
    const point: { subject: string; [year: string]: number | string } = {
      subject: category,
    };
    input.forEach(row => {
      point[row.year] = row[category];
    });
    return point;
  });
};

const years = rawData.map(d => d.year);
const data = transposeRadarData(rawData);


export const RadarChartComponent: React.FC = () => {
  const [visibleYears, setVisibleYears] = useState<string[]>(years);

  const toggleYear = (year: string) => {
    setVisibleYears(prev =>
      prev.includes(year) ? prev.filter(y => y !== year) : [...prev, year]
    );
  };

  return (
    
    <div className='radar-container'>
      <div className='radar-checkboxes'>
        {years.map(year => (
          <label key={year} style={{ marginRight: '1rem' }}>
            <input
              type="checkbox"
              checked={visibleYears.includes(year)}
              onChange={() => toggleYear(year)}
            />
            {year}
          </label>
        ))}
      </div>
        <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} cx="50%" cy="50%" outerRadius="80%">
          <PolarGrid />
          <PolarAngleAxis dataKey="subject"/>
          <PolarRadiusAxis />
          {visibleYears.map((year, index) => (
            <Radar
                key={year}
                name={year}
                dataKey={year}
                stroke={colors[index % colors.length]}
                fill={colors[index % colors.length]}
                fillOpacity={0.6}  
            />
          ))}
          <Legend />
          <Tooltip />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};
