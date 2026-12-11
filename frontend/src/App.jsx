import Sidebar from "./components/Sidebar";
import TopNavbar from "./components/TopNavbar";
import WelcomeSection from "./components/WelcomeSection";
import Statistics from "./components/Statistics";
import RecentLeaveTable from "./components/RecentLeaveTable";
import LeaveApplicationsTable from "./components/LeaveApplicationsTable";
import DashboardFooter from "./components/DashboardFooter";
import FlashMessage from "./components/FlashMessage";
import "./styles/employee-dashboard.css";

function App() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="main-content">
        <TopNavbar />

        <div className="dashboard-container">
          <FlashMessage message="" />
          <section id="overview" className="dashboard-section">
            <WelcomeSection username="1950" />
            <Statistics />
            <RecentLeaveTable />
            <br />
            <br />
            <LeaveApplicationsTable />
            <DashboardFooter />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
