import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "@/components/shared/PageHeader";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

const ADMIN_PASSWORD = "dEtb*1010"; // change to anything you want

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      // remember admin in this browser
      localStorage.setItem("isAdmin", "true");
      navigate("/admin");
    } else {
      setError("Incorrect password. Try again.");
    }
  };

  return (
    <div>
      <PageHeader
        icon={Lock}
        title="Admin Login"
        subtitle="Enter the password to access the dashboard"
        gradient="from-slate-900 to-slate-700"
      />

      <section className="py-16 px-6">
        <div className="max-w-md mx-auto bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Admin password
              </label>
              <input
                type="password"
                className="w-full rounded-2xl border border-slate-200 px-4 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {error && (
                <p className="mt-2 text-sm text-red-600">{error}</p>
              )}
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-2xl"
            >
              Log in
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}
