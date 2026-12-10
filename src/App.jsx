import Sidebar from "./components/Sidebar";
import TopNavbar from "./components/TopNavbar";
import WelcomeSection from "./components/WelcomeSection";
import Statistics from "./components/Statistics";
import RecentLeaveTable from "./components/RecentLeaveTable";
import "./styles/employee-dashboard.css";

function App() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="main-content">
        <TopNavbar />

        <div className="dashboard-container">
          <section id="overview" className="dashboard-section">
            <WelcomeSection username="1950" />
            <Statistics />
            <RecentLeaveTable />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
