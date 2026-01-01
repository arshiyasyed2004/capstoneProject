import Header from "../../components/Header";
import WeatherCard from "../../components/WeatherCard";
import CropSelector from "../../components/CropSelector";
import MetricCard from "../../components/MetricCard";
import "./dashboard.css";

function Dashboard() {
  return (
    <div className="page">
      <div className="dashboard">
        <Header />
        <WeatherCard />
        <CropSelector />

        <div className="metrics-grid">
          <MetricCard
            title="Plant Health"
            value="94%"
            status="Good"
            highlight
          />
          <MetricCard title="Wind" value="4 m/s" />
          <MetricCard title="Temperature" value="30°C" />
          <MetricCard title="pH Level" value="7.9" />
          <MetricCard title="Humidity" value="85%" />
          <MetricCard title="Soil Moisture" value="75%" />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
