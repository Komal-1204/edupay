import { Routes, Route } from "react-router-dom";
import AdminLogin from "./components/pages/admin/AdminLogin";

import Addstudent from "./components/pages/admin/Addstudent";
import Addvendor from "./components/pages/admin/Addvendor";
import Dashboard from "./components/pages/admin/Dashboard";
import VendorLogin from "./components/pages/vendor/VendorLogin";
import Students from "./components/pages/admin/ViewStudents";
import ParentLogin from "./components/pages/parent/ParentLogin";
import Parents from "./components/pages/admin/Viewparents";
import RFIDManage from "./components/pages/admin/RFIDManage";
import Transactions from "./components/pages/admin/Transactions";
import TransportManage from "./components/pages/admin/TransportManage";
import Vendors from "./components/pages/admin/ViewVendors";
import VendorDashboard from "./components/pages/vendor/VendorDashboard";

// Placeholder components for new routes
const ManageItems = () => <div className="p-10 text-2xl font-bold">Manage Items Page (Coming Soon)</div>;
const AccountInfo = () => <div className="p-10 text-2xl font-bold">Account Info Page (Coming Soon)</div>;
const GenerateBills = () => <div className="p-10 text-2xl font-bold">Generate Bills Page (Coming Soon)</div>;

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AdminLogin />} />
      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/add-student" element={<Addstudent />} />
      <Route path="/add-vendor" element={<Addvendor />} />
      <Route path="/vendor-login" element={<VendorLogin />} />
      <Route path="/students" element={<Students />} />
      <Route path="/parent-login" element={<ParentLogin />} />
      <Route path="/parents" element={<Parents />} />
      <Route path="/rfid" element={<RFIDManage />} />
      <Route path="/transactions" element={<Transactions />} />
      <Route path="/transport" element={<TransportManage />} />
      <Route path="/vendors" element={<Vendors />} />
      <Route path="/vendor-dashboard" element={<VendorDashboard />} />
      <Route path="/manage-items" element={<ManageItems />} />
      <Route path="/account" element={<AccountInfo />} />
      <Route path="/bills" element={<GenerateBills />} />
    </Routes>
  );
}
