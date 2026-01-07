import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../Components/Admin_layout/StatCard";

export default function AdminDashboard() {
  return (
    <DashboardLayout>
      <h1>Admin Dashboard</h1>
      <div className="stats-grid">
        <StatCard title="Distributors" value="120" />
        <StatCard title="Pending" value="14" />
        <StatCard title="Orders" value="2340" />
      </div>
    </DashboardLayout>
  );
}
