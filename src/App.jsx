import React from 'react';
import { Routes, Route } from 'react-router-dom';

import AdminLogin from "./pages/AdminLogin";
import Admin from "./pages/Admin";
import Layout from './layout/Layout';
import Home from './pages/Home';
import Rights from './pages/Rights';
import Responsibilities from './pages/Responsibilities';
import Protectors from './pages/Protectors';
import Survey from './pages/Survey';
import Research from "./pages/Research";
import Sources from "./pages/Sources";

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout currentPageName="Home">
            <Home />
          </Layout>
        }
      />

      <Route
        path="/rights"
        element={
          <Layout currentPageName="Rights">
            <Rights />
          </Layout>
        }
      />

      <Route
        path="/responsibilities"
        element={
          <Layout currentPageName="Responsibilities">
            <Responsibilities />
          </Layout>
        }
      />

      <Route
        path="/protectors"
        element={
          <Layout currentPageName="Protectors">
            <Protectors />
          </Layout>
        }
      />

      <Route
        path="/survey"
        element={
          <Layout currentPageName="Survey">
            <Survey />
          </Layout>
        }
      />

      <Route
        path="/research"
        element={
          <Layout currentPageName="Research">
            <Research />
          </Layout>
        }
      />

      {/* ✅ NEW: Sources page route */}
      <Route
        path="/sources"
        element={
          <Layout currentPageName="Sources">
            <Sources />
          </Layout>
        }
      />

      {/* Admin Login Page */}
      <Route
        path="/admin-login"
        element={
          <Layout currentPageName="AdminLogin">
            <AdminLogin />
          </Layout>
        }
      />

      {/* Admin Dashboard Page */}
      <Route
        path="/admin"
        element={
          <Layout currentPageName="Admin">
            <Admin />
          </Layout>
        }
      />
    </Routes>
  );
}
 