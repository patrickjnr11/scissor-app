import Navbar from "../components/Navbar";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", clicks: 12 },
  { day: "Tue", clicks: 20 },
  { day: "Wed", clicks: 18 },
  { day: "Thu", clicks: 35 },
  { day: "Fri", clicks: 28 },
  { day: "Sat", clicks: 40 },
  { day: "Sun", clicks: 32 },
];

function Analytics() {
  return (
    <div className="container">
      <Navbar />

      <div className="card">
        <h1>Analytics</h1>

        <p style={{ marginTop: "10px" }}>
          Track link performance over time.
        </p>

        <div
          style={{
            width: "100%",
            height: "400px",
            marginTop: "30px",
          }}
        >
          <ResponsiveContainer>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="day" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="clicks"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Analytics;