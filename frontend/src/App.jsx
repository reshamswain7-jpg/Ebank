import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import Nav from "./components/Nav";

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";
import Accounts from "./Pages/Accounts";
import CreateAccount from "./Pages/CreateAccount";
import Debit from "./Pages/Debit";
import Credit from "./Pages/Credit";
import Transaction from "./pages/Transaction";
import Kyc from "./Pages/Kyc";
import KycAdmin from "./Pages/KycAdmin";


function AppContent() {

  const location = useLocation();

  /*
    Home and Login are public pages.
    Navbar will NOT appear on these pages.
  */

  const publicPages = [
    "/",
    "/login"
  ];

  const showNavbar = !publicPages.includes(location.pathname);


  return (
    <>

      {/* =========================
          NAVBAR
          Only after login
      ========================== */}

      {showNavbar && <Nav />}


      {/* =========================
          ALL ROUTES
      ========================== */}

      <Routes>

        {/* HOME */}

        <Route
          path="/"
          element={<Home />}
        />


        {/* LOGIN */}

        <Route
          path="/login"
          element={<Login />}
        />


        {/* DASHBOARD */}

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />


        {/* ACCOUNTS */}

        <Route
          path="/accounts"
          element={<Accounts />}
        />


        {/* CREATE ACCOUNT */}

        <Route
          path="/create-account"
          element={<CreateAccount />}
        />


        {/* DEBIT */}

        <Route
          path="/debit"
          element={<Debit />}
        />


        {/* CREDIT */}

        <Route
          path="/credit"
          element={<Credit />}
        />


        {/* TRANSACTIONS */}

        <Route
          path="/transaction"
          element={<Transaction />}
        />

        {/* KYC */}

        <Route
          path="/kyc"
          element={<Kyc />}
        />

        <Route
          path="/kycadmin"
          element={<KycAdmin />}
        />

      </Routes>

    </>
  );
}


function App() {

  return (
    <BrowserRouter>

      <AppContent />

    </BrowserRouter>
  );
}


export default App;