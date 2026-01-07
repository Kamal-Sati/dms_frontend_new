import Sidebar from "../Components/Admin_layout/Sidebar";
import Header from "../Components/Admin_layout/Header";
import Footer from "../Components/Admin_layout/Footer";

import { useState } from "react";

export default function DashboardLayout({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="dashboard-layout">
      <Sidebar open={open} />
      <div className="main-content">
        <Header toggle={() => setOpen(!open)} />
        <div className="page-content">{children}</div>
        <Footer />
      </div>
    </div>
  );
}
