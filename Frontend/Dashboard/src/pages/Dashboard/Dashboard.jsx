import Navbar from "../../components/Dashboards/Navbar/Navbar.jsx";
import Sidebar from "../../components/Dashboards/Sidebar/Sidebar.jsx";
import Footer from "../../components/Dashboards/Footer/Footer.jsx";
import Style from "./Dashboard.module.css";
import { Routes, Route } from "react-router-dom";
import StatusPage from "./Dashboards/StatusPage/StatusPage.jsx";
import Users from "./Dashboards/Users/Users.jsx";
import Projects from "./Dashboards/Projects/Projects.jsx";
import Developers from "./Dashboards/Developers/Developers.jsx";
import CMS from "./Dashboards/CMS/CMS.jsx";
import LiveChat from "./Dashboards/LiveChat/LiveChat.jsx";
import FormDashboard from "../../components/Ui/FormDashboard/FormDashboard.jsx";
import { useState } from "react";


export default function Dashboard() {
  const [showChangeBadge, setShowChangeBadge] = useState(false);

  return (
    <div className={Style.dashboard}>
    <div>hello</div>
      {/* Navbar */}
      <Navbar adminName="mohamed" />
      {/* Sidebar */}
      <div className="d-flex">
        <Sidebar showChangeBadge={showChangeBadge} />
        <main className="flex-grow-1 p-4">
          <Routes>
            <Route path="" element={<StatusPage />} />
            <Route path="/projects" element={<Projects />}>
              <Route path="add" element={<FormDashboard setShowChangeBadge={setShowChangeBadge} />} />
            </Route>
            <Route path="/users" element={<Users />}>
              <Route path="add" element={<FormDashboard setShowChangeBadge={setShowChangeBadge} />} />
              {/* <Route path="" element={<TableDashboard />} /> */}
            </Route>
            <Route path="/developers" element={<Developers />}>
              <Route path="add" element={<FormDashboard setShowChangeBadge={setShowChangeBadge} />} />
            </Route>
            <Route path="/cms" element={<CMS />} />
            <Route path="/liveChat" element={<LiveChat />} />
          </Routes>
        </main>
      </div>
      {/* Footer */}
      <Footer />
    </div>
  );
}
