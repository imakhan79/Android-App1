
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { Plus, Play, Activity, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const MOCK_STATS = [
  { name: 'Mon', coverage: 45, faults: 2 },
  { name: 'Tue', coverage: 52, faults: 5 },
  { name: 'Wed', coverage: 61, faults: 3 },
  { name: 'Thu', coverage: 58, faults: 8 },
  { name: 'Fri', coverage: 74, faults: 12 },
  { name: 'Sat', coverage: 82, faults: 4 },
  { name: 'Sun', coverage: 85, faults: 1 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
              <Activity size={24} />
            </div>
            <span className="text-sm font-medium text-emerald-600">+12%</span>
          </div>
          <p className="text-slate-500 text-sm font-medium">Avg. Coverage</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">78.4%</h3>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-red-100 text-red-600 rounded-xl">
              <AlertTriangle size={24} />
            </div>
            <span className="text-sm font-medium text-red-600">+4</span>
          </div>
          <p className="text-slate-500 text-sm font-medium">Unique Crashes</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">34</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl">
              <CheckCircle2 size={24} />
            </div>
            <span className="text-sm font-medium text-slate-500">0%</span>
          </div>
          <p className="text-slate-500 text-sm font-medium">Projects Done</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">12</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-xl">
              <Clock size={24} />
            </div>
            <span className="text-sm font-medium text-emerald-600">-15%</span>
          </div>
          <p className="text-slate-500 text-sm font-medium">Avg. Time/Run</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">14.2m</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Coverage Chart */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900">Coverage Trend</h3>
            <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-medium outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_STATS}>
                <defs>
                  <linearGradient id="colorCoverage" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip />
                <Area type="monotone" dataKey="coverage" stroke="#4f46e5" fillOpacity={1} fill="url(#colorCoverage)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Fault Chart */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900">Fault Detection Efficiency</h3>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_STATS}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip />
                <Bar dataKey="faults" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Projects Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">Recent Projects</h3>
          <Link to="/projects/new" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all">
            <Plus size={18} />
            New Project
          </Link>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-8 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Project Name</th>
              <th className="px-8 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-8 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">APK</th>
              <th className="px-8 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Coverage</th>
              <th className="px-8 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[1, 2, 3].map((i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors">
                <td className="px-8 py-4">
                  <span className="font-semibold text-slate-700">Mobile Commerce App v1.2.{i}</span>
                </td>
                <td className="px-8 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${i === 1 ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                    {i === 1 ? 'Completed' : 'Exploring'}
                  </span>
                </td>
                <td className="px-8 py-4 text-slate-600 text-sm">commerce-v1-2.apk</td>
                <td className="px-8 py-4">
                  <div className="w-full bg-slate-100 rounded-full h-2 max-w-[100px]">
                    <div className="bg-indigo-600 h-2 rounded-full" style={{ width: i === 1 ? '84%' : '42%' }}></div>
                  </div>
                </td>
                <td className="px-8 py-4">
                  <button className="text-slate-400 hover:text-indigo-600 transition-colors">
                    <Play size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
