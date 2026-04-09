import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">

      {/* 1. HERO SECTION (Dark Professional Background) */}
      <div className="bg-gradient-to-br from-slate-900 via-[#1e293b] to-indigo-900 pb-32 pt-10">
        <Navbar />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            {/* Sub-badge for modern feel */}
            <span className="inline-block py-1.5 px-4 mb-6 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-indigo-300 text-sm font-semibold tracking-wide">
              Your Personal Wealth Dashboard
            </span>

            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
              Manage Your Finances <span className="text-indigo-400">with Ease</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Track income, expenses, and gain insights into your financial health
              with our powerful dashboard. Role-based access for teams and individuals.
            </p>

            <Link
              to="/register"
              className="inline-block px-8 py-4 bg-indigo-500 text-white text-lg font-bold rounded-xl hover:bg-indigo-400 hover:-translate-y-1 transition-all duration-300 shadow-[0_8px_20px_rgba(99,102,241,0.3)]"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </div>

      {/* BODY CONTAINER (Off-white background) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20">

        {/* 2. FEATURES SECTION (Overlapping Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: "📊", title: "Smart Analytics", desc: "Get instant insights with category-wise breakdown, monthly trends, and real-time balance tracking." },
            { icon: "💸", title: "Easy Tracking", desc: "Add, edit, and manage all your financial transactions in one place with powerful filters." },
            { icon: "🔒", title: "Secure & Private", desc: "Your data is protected with role-based access control and industry-standard security." },
          ].map((feature, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-8 border border-slate-100 hover:-translate-y-2 transition-transform duration-300 group">
              <div className="w-14 h-14 bg-indigo-50 rounded-xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

        {/* 3. WHAT IS FINTRACK SECTION */}
        <div className="mt-24 bg-white rounded-3xl shadow-sm border border-slate-200 p-10 md:p-16 relative overflow-hidden">
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-indigo-50 opacity-50 blur-3xl"></div>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-8 relative z-10">
            What is FinTrack?
          </h2>
          <div className="space-y-6 text-slate-600 text-lg text-center max-w-4xl mx-auto relative z-10 leading-relaxed">
            <p>
              FinTrack is a comprehensive finance management system designed to help
              individuals and teams track their financial records efficiently. With
              role-based access control, powerful analytics, and an intuitive interface,
              managing finances has never been easier.
            </p>
            <p>
              Whether you're a viewer checking records, an analyst generating insights,
              or an admin managing the entire system, FinTrack adapts to your needs with
              appropriate permissions and features.
            </p>
          </div>
        </div>

        {/* 4. ROLES SECTION */}
        <div className="mt-24 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Built for Everyone</h2>
            <div className="h-1 w-20 bg-indigo-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Viewer */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center hover:border-blue-300 transition-colors">
              <div className="inline-block px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-bold tracking-wide uppercase mb-4">
                Viewer
              </div>
              <p className="text-slate-600">
                Perfect for team members who need to view financial records without making changes.
              </p>
            </div>

            {/* Analyst */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center hover:border-emerald-300 transition-colors">
              <div className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-sm font-bold tracking-wide uppercase mb-4">
                Analyst
              </div>
              <p className="text-slate-600">
                Ideal for those who need to analyze data, view trends, and generate financial insights.
              </p>
            </div>

            {/* Admin */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center hover:border-purple-300 transition-colors">
              <div className="inline-block px-4 py-1.5 bg-purple-50 text-purple-700 rounded-full text-sm font-bold tracking-wide uppercase mb-4">
                Admin
              </div>
              <p className="text-slate-600">
                Complete control for managers who need to add, edit, delete records and manage users.
              </p>
            </div>
          </div>
        </div>

        {/* 5. CTA SECTION */}
        <div className="mt-16 mb-20 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-3xl p-12 text-center shadow-xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-indigo-100 mb-8 max-w-2xl mx-auto">
            Join FinTrack today and take the first step towards better financial management.
          </p>
          <Link
            to="/register"
            className="inline-block px-10 py-4 bg-white text-indigo-600 text-lg font-bold rounded-xl hover:bg-slate-50 hover:scale-105 transition-all shadow-lg"
          >
            Create Free Account
          </Link>
        </div>
      </div>

      {/* 6. FOOTER */}
      <footer className="text-center py-10 bg-slate-900 text-slate-400">
        <p className="font-medium">Built with ❤️ for financial clarity</p>
        <p className="text-sm mt-2">&copy; 2026 FinTrack. Your money, your control.</p>
      </footer>
    </div>
  );
};

export default Home;