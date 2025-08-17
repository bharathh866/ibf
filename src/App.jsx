import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./Components/HomePage";
import AdminUserManagement from "./Components/Admin/AdminDashboard";
import LoginPage from "./Components/LoginPage";
import RegisterPage from "./Components/RegisterPage";
import Navigation from "./Components/NavbarComponent";
import Deposit from "./Components/Transactions/DepositForm";
import Withdraw from "./Components/Transactions/WithdrawForm";
import ProfilePage from "./Components/Profilepage";
import BankEmployeeDashboard from "./Components/bankEmpOperations/BankEmpoyeeDashBoard";
import TransferFunds from "./Components/Transactions/TransferForm";
import LoanPage from "./Components/LoanPage/LoanForm";
import AdminApprovals from "./Components/Admin/AdminApprovasl";

function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/customer/profile" element={<ProfilePage />} />
        <Route path="/employee/dashboard" element={<BankEmployeeDashboard />} />
        <Route path="/deposit" element={<Deposit />} />
        <Route path="/withdraw" element={<Withdraw />} />
        <Route path="/transfer" element={<TransferFunds />} />
        <Route path="/loans"  element={<LoanPage/>}></Route>
        <Route path="/admin/dashboard" element={<AdminUserManagement/>}/>
        <Route path="/manage-users"  element={<AdminApprovals/>}></Route>
      </Routes>
    </Router>
  );
}

export default App;
