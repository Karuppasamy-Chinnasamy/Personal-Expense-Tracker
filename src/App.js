import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/auth/Login";
import Dashboard from "./pages/Dashboard";
import { AuthProvider } from "./context/AuthContext";
import { TransactionProvider } from "./context/TransactionContext";
import Register from "./components/auth/Register";
import Summary from "./components/dashboard/Summary";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <TransactionProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Dashboard />}/>
          <Route path="/register" element={<Register />} />
          <Route path="/summary" element={<Summary />} />
        </Routes>
        </TransactionProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;