import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "@/components/shared/PageHeader";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ClipboardList, BarChart2, Calendar, Users, Activity } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function Admin() {
  const navigate = useNavigate();
  const [isAuthed, setIsAuthed] = useState(false);
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Check admin login
  useEffect(() => {
    const ok = typeof window !== "undefined" &&
      localStorage.getItem("isAdmin") === "true";
    setIsAuthed(ok);
  }, []);

  // Load survey data when authed
  useEffect(() => {
    if (!isAuthed) return;

    async function load() {
      try {
        setLoading(true);
        const data = await base44.getAll();

        const normalised = (data || []).map((item, index) => {
          const answers = item.answers || {};
          const score = item.score ?? item.Score ?? null;
          const completedAt =
            item.completed_at || item.completedAt || item.created_at || null;

          return {
            id: item.id || item._id || item.entity_id || index,
            score,
            answersCount: answers ? Object.keys(answers).length : 0,
            completedAt,
          };
        });

        setResponses(normalised);
        setError("");
      } catch (err) {
        console.error(err);
        setError("Could not load survey responses from Base44.");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [isAuthed]);

  // If not logged in as admin
  if (!isAuthed) {
    return (
      <div>
        <PageHeader
          icon={ClipboardList}
          title="Admin Access Required"
          subtitle="You must log in as admin to view the dashboard."
          gradient="from-slate-900 to-slate-700"
        />
        <section className="py-16 px-6">
          <div className="max-w-md mx-auto bg-white rounded-3xl shadow-sm border border-slate-100 p-8 text-center">
            <p className="text-slate-700 mb-4">
              This page is restricted. Please log in with the admin password.
            </p>
            <Button
              className="bg-slate-900 hover:bg-slate-800 text-white rounded-2xl"
              onClick={() => navigate("/admin-login")}
            >
              Go to Admin Login
            </Button>
          </div>
        </section>
      </div>
    );
  }

  // Stats
  const total = responses.length;
  const avgScore =
    total === 0
      ? 0
      : Math.round(
          responses.reduce((sum, r) => sum + (r.score || 0), 0) / total
        );

  const latest =
    responses.length > 0
      ? responses
          .filter((r) => r.completedAt)
          .sort(
            (a, b) => new Date(b.completedAt) - new Date(a.completedAt)
          )[0]
      : null;

  const chartData = responses
    .filter((r) => r.score != null && r.completedAt)
    .sort((a, b) => new Date(a.completedAt) - new Date(b.completedAt))
    .map((r) => ({
      date: new Date(r.completedAt).toLocaleDateString("en-IE", {
        month: "short",
        day: "numeric",
      }),
      score: r.score,
    }));

  return (
    <div>
      <PageHeader
        icon={ClipboardList}
        title="Survey Admin Dashboard"
        subtitle="Review quiz results and get an overview of engagement."
        gradient="from-slate-900 to-slate-700"
      />

      <section className="py-10 px-6 max-w-6xl mx-auto space-y-10">
        {/* Top bar with logout */}
        <div className="flex justify-end mb-2">
          <Button
            className="bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-2xl"
            onClick={() => {
              localStorage.removeItem("isAdmin");
              navigate("/");
            }}
          >
            Log out
          </Button>
        </div>

        {loading && (
          <p className="text-slate-600 text-lg">Loading responses…</p>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-2xl">
            {error}
          </div>
        )}

        {!loading && !error && (
          <>
            {/* Stats cards */}
            <div className="grid gap-6 md:grid-cols-3">
              <motion.div
                className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 flex items-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="p-3 rounded-2xl bg-indigo-100 text-indigo-700">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Total Responses</p>
                  <p className="text-2xl font-bold text-slate-900">{total}</p>
                </div>
              </motion.div>

              <motion.div
                className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 flex items-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
              >
                <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-700">
                  <BarChart2 className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Average Score</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {avgScore}%
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 flex items-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div className="p-3 rounded-2xl bg-orange-100 text-orange-700">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Most Recent</p>
                  <p className="text-base font-semibold text-slate-900">
                    {latest?.completedAt
                      ? new Date(latest.completedAt).toLocaleString("en-IE")
                      : "—"}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Traffic info (Vercel Analytics) */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 flex gap-4 items-start">
              <div className="p-3 rounded-2xl bg-sky-100 text-sky-700">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-1">
                  Traffic & Visitors
                </h2>
                <p className="text-sm text-slate-600 mb-2">
                  For full visitor analytics (page views, unique users, countries,
                  devices, etc.), open the{" "}
                  <strong>Analytics</strong> tab for this project in Vercel.
                </p>
                <p className="text-xs text-slate-500">
                  Tip: In Vercel → your project → <em>Analytics</em>, you can
                  show this to your teacher as evidence of real website traffic.
                </p>
              </div>
            </div>

            {/* Score chart */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-indigo-600" />
                Scores over time
              </h2>
              {chartData.length === 0 ? (
                <p className="text-slate-500">
                  No responses with scores yet. Do the quiz a few times first.
                </p>
              ) : (
                <div className="w-full h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="score"
                        stroke="#4f46e5"
                        strokeWidth={2}
                        dot
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            {/* Table of responses */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">
                All Responses
              </h2>
              {responses.length === 0 ? (
                <p className="text-slate-500">
                  No survey responses yet. Complete the quiz to start collecting
                  data.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-left text-slate-500">
                        <th className="py-2 pr-4">#</th>
                        <th className="py-2 pr-4">Score</th>
                        <th className="py-2 pr-4">Answers</th>
                        <th className="py-2 pr-4">Completed</th>
                      </tr>
                    </thead>
                    <tbody>
                      {responses.map((r, index) => (
                        <tr
                          key={r.id ?? index}
                          className="border-b border-slate-100 last:border-0"
                        >
                          <td className="py-2 pr-4">{index + 1}</td>
                          <td className="py-2 pr-4 font-semibold">
                            {r.score != null ? `${r.score}%` : "—"}
                          </td>
                          <td className="py-2 pr-4">
                            {r.answersCount ?? "—"}
                          </td>
                          <td className="py-2 pr-4 text-slate-500">
                            {r.completedAt
                              ? new Date(r.completedAt).toLocaleString(
                                  "en-IE"
                                )
                              : "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
