import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "./components/ui/toaster";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import BusinessListPage from "./pages/BusinessListPage";
import BusinessDetailPage from "./pages/BusinessDetailPage";
import AuthPage from "./pages/AuthPage";
import AddBusinessPage from "./pages/AddBusinessPage";
import ClaimBusinessPage from "./pages/ClaimBusinessPage";
import ProfilePage from "./pages/ProfilePage";
import MyBusinessesPage from "./pages/MyBusinessesPage";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="App flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/businesses" element={<BusinessListPage />} />
              <Route path="/business/:id" element={<BusinessDetailPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/add-business" element={<AddBusinessPage />} />
              <Route path="/claim-business/:id" element={<ClaimBusinessPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/my-businesses" element={<MyBusinessesPage />} />
            </Routes>
          </main>
          <Footer />
          <Toaster />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
