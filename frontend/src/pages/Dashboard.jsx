import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import Loading from "../components/Loading";
import SummaryCard from "../components/SummaryCard";
import api from "../services/api";
import Layout from "../components/Layout";

const Dashboard = () => {
  // Get current user from auth context
  const { user } = useAuth();
  // State for storing API data
  const [summary, setSummary] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);
  const [categories, setCategories] = useState([]);
  const [trends, setTrends] = useState([]);

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch dashboard data when component mounts
  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Function to fetch all dashboard data
  const fetchDashboardData = async () => {
    setLoading(true);
    setError("");

    try {
      // Check if user has access to dashboard (analyst or admin)
      if (user?.role === "viewer") {
        setError(
          "You don't have access to dashboard. Contact admin for analyst or admin role.",
        );
        setLoading(false);
        return;
      }

      // Fetch all dashboard data in parallel
      const [summaryRes, recentRes, categoriesRes, trendsRes] =
        await Promise.all([
          api.get("/dashboard/summary"),
          api.get("/dashboard/recent?limit=5"),
          api.get("/dashboard/categories"),
          api.get("/dashboard/trends"),
        ]);

      // Update state with fetched data
      setSummary(summaryRes.data.data);
      setRecentActivity(recentRes.data.data.records || []);
      setCategories(categoriesRes.data.data || []);
      setTrends(trendsRes.data.data || []);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
      setError(err.response?.data?.message || "Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  // Format number as currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Format date for display
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Show loading spinner while fetching data
  if (loading) {
    return (
      <Layout>
        <Loading />
      </Layout>
    );
  }

  // Show error message if fetch failed
  if (error) {
    return (
      <Layout>
        <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-6 py-4 rounded-r-xl font-medium shadow-sm">
          {error}
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Page Title */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Dashboard
        </h1>
        <p className="text-slate-500 font-medium mt-1.5">
          Welcome back, {user?.name}!
        </p>
      </div>

      {/* Summary Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {/* Total Income Card */}
        <SummaryCard
          title="Total Income"
          amount={summary?.totalIncome || 0}
          icon="📈"
          bgColor="bg-emerald-500"
          textColor="text-white"
        />

        {/* Total Expenses Card */}
        <SummaryCard
          title="Total Expenses"
          amount={summary?.totalExpenses || 0}
          icon="📉"
          bgColor="bg-rose-500"
          textColor="text-white"
        />

        {/* Net Balance Card */}
        <SummaryCard
          title="Net Balance"
          amount={summary?.netBalance || 0}
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 100 100"
              className="w-8 h-8"
            >
              <rect width="100" height="100" rx="24" fill="#0F172A" />
              <rect
                x="20"
                y="55"
                width="14"
                height="25"
                rx="7"
                fill="#818CF8"
              />
              <rect
                x="43"
                y="35"
                width="14"
                height="45"
                rx="7"
                fill="#3B82F6"
              />
              <rect
                x="66"
                y="15"
                width="14"
                height="65"
                rx="7"
                fill="#10B981"
              />
              <path
                d="M 27 60 Q 45 30, 73 20"
                fill="none"
                stroke="#F43F5E"
                stroke-width="6"
                stroke-linecap="round"
              />
              <circle
                cx="73"
                cy="20"
                r="6"
                fill="#F59E0B"
                stroke="#0F172A"
                stroke-width="3"
              />
            </svg>
          }
          bgColor="bg-indigo-600"
          textColor="text-white"
        />
      </div>

      {/* Two Column Layout for Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        {/* Recent Activity Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-6">
            Recent Activity
          </h2>

          {recentActivity.length === 0 ? (
            // Show message if no records
            <p className="text-slate-400 font-medium text-center py-8">
              No recent activity
            </p>
          ) : (
            // Recent activity table
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="text-left py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="text-right py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {recentActivity.map((record) => (
                    <tr
                      key={record._id}
                      className="border-b border-slate-50 last:border-b-0 hover:bg-slate-50/50 transition-colors"
                    >
                      <td className="py-4 text-sm font-medium text-slate-600">
                        {formatDate(record.date)}
                      </td>
                      <td className="py-4 text-sm font-semibold text-slate-700 capitalize">
                        {record.category}
                      </td>
                      <td
                        className={`py-4 text-sm text-right font-bold ${record.type === "income"
                            ? "text-emerald-600"
                            : "text-rose-600"
                          }`}
                      >
                        {record.type === "income" ? "+" : "-"}
                        {formatCurrency(record.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Category Breakdown Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-6">
            Category Breakdown
          </h2>

          {categories.length === 0 ? (
            // Show message if no data
            <p className="text-slate-400 font-medium text-center py-8">
              No category data
            </p>
          ) : (
            // Category list
            <div className="space-y-4">
              {categories.slice(0, 6).map((cat, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center">
                    {/* Category indicator */}
                    <span
                      className={`w-2.5 h-2.5 rounded-full mr-3 shadow-sm ${cat.type === "income" ? "bg-emerald-500" : "bg-rose-500"
                        }`}
                    ></span>
                    {/* Category name */}
                    <span className="text-sm font-semibold text-slate-700 capitalize">
                      {cat.category}
                    </span>
                    {/* Type badge */}
                    <span
                      className={`ml-3 text-[11px] px-2.5 py-0.5 rounded-md font-bold uppercase tracking-wider ${cat.type === "income"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                          : "bg-rose-50 text-rose-700 border border-rose-100"
                        }`}
                    >
                      {cat.type}
                    </span>
                  </div>
                  {/* Amount */}
                  <span className="text-sm font-bold text-slate-900">
                    {formatCurrency(cat.total)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Monthly Trends Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8">
        <h2 className="text-xl font-bold text-slate-900 mb-6">
          Monthly Trends
        </h2>

        {trends.length === 0 ? (
          // Show message if no data
          <p className="text-slate-400 font-medium text-center py-8">
            No trend data available
          </p>
        ) : (
          // Trends table
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Month
                  </th>
                  <th className="text-right py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Income
                  </th>
                  <th className="text-right py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Expense
                  </th>
                  <th className="text-right py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Net
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {trends.map((trend, index) => (
                  <tr
                    key={index}
                    className="border-b border-slate-50 last:border-b-0 hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="py-4 text-sm font-bold text-slate-700">
                      {trend.monthName} {trend.year}
                    </td>
                    <td className="py-4 text-sm text-right font-medium text-emerald-600">
                      +{formatCurrency(trend.income)}
                    </td>
                    <td className="py-4 text-sm text-right font-medium text-rose-600">
                      -{formatCurrency(trend.expense)}
                    </td>
                    <td
                      className={`py-4 text-sm text-right font-bold ${trend.net >= 0 ? "text-emerald-600" : "text-rose-600"
                        }`}
                    >
                      {formatCurrency(trend.net)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Stats Footer */}
      <div className="mt-8 text-center text-sm font-medium text-slate-400">
        Total Records: {summary?.recordCount || 0}
      </div>
    </Layout>
  );
};

export default Dashboard;
