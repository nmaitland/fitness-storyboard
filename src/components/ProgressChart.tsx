
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from "@/components/ui/card";

const data = [
  { date: 'Week 1', weight: 82 },
  { date: 'Week 2', weight: 81 },
  { date: 'Week 3', weight: 80 },
  { date: 'Week 4', weight: 79.5 },
  { date: 'Week 5', weight: 78.5 },
  { date: 'Week 6', weight: 78 },
];

export const ProgressChart = () => {
  return (
    <Card className="stat-card mt-6">
      <h3 className="text-lg font-semibold mb-4">Weight Progress</h3>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis 
              dataKey="date" 
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}kg`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                boxShadow: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
              }}
            />
            <Line 
              type="monotone" 
              dataKey="weight" 
              stroke="#D4B9FC"
              strokeWidth={2}
              dot={{
                fill: "#D4B9FC",
                strokeWidth: 2,
                stroke: "white",
                r: 4,
              }}
              activeDot={{
                fill: "#D4B9FC",
                strokeWidth: 2,
                stroke: "white",
                r: 6,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
