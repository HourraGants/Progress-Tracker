import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

function ProgressChart({ performances }) {
  const chartData = [...performances].reverse();

  return (
    <div>
      <h2>Évolution du poids</h2>
  
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis unit=" kg" />
          <Tooltip />
          <Line
            type="linear"
            dataKey="weight"
            name="Poids"
            stroke="#2563eb"
            strokeWidth={2}
            unit=" kg"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ProgressChart;