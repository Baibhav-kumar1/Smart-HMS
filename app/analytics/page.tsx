"use client";

import React, { useState } from "react";
import {
  BarChart3,
  Download,
  Calendar,
  Users,
  DollarSign,
  BedDouble,
  Pill,
  TrendingUp,
  FileSpreadsheet,
} from "lucide-react";
import { Card, CardHeader, CardContent, StatCard } from "@/components/ui/StatCard";
import { Button } from "@/components/ui/Button";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState("6M");

  const revenueData = [
    { month: "Jun", revenue: 420000, expenses: 280000, profit: 140000 },
    { month: "Jul", revenue: 510000, expenses: 310000, profit: 200000 },
    { month: "Aug", revenue: 640000, expenses: 350000, profit: 290000 },
    { month: "Sep", revenue: 780000, expenses: 390000, profit: 390000 },
    { month: "Oct", revenue: 910000, expenses: 430000, profit: 480000 },
    { month: "Nov", revenue: 1050000, expenses: 460000, profit: 590000 },
  ];

  const departmentDistribution = [
    { name: "Cardiology", value: 35, color: "#2563eb" },
    { name: "Neurology", value: 20, color: "#7c3aed" },
    { name: "Emergency", value: 18, color: "#e11d48" },
    { name: "Pediatrics", value: 15, color: "#0d9488" },
    { name: "Orthopedics", value: 12, color: "#d97706" },
  ];

  const doctorPerformance = [
    { name: "Dr. Rajesh Koothrappali", consultations: 142, revenue: 170400 },
    { name: "Dr. Aarti Mehta", consultations: 98, revenue: 147000 },
    { name: "Dr. Vikas Deshmukh", consultations: 115, revenue: 92000 },
    { name: "Dr. Sneha Roy", consultations: 86, revenue: 60200 },
  ];

  const exportToCSV = (type: string) => {
    let csvContent = "data:text/csv;charset=utf-8,";
    if (type === "REVENUE") {
      csvContent += "Month,Revenue (INR),Expenses (INR),Operating Profit (INR)\n";
      revenueData.forEach((row) => {
        csvContent += `${row.month},${row.revenue},${row.expenses},${row.profit}\n`;
      });
    } else {
      csvContent += "Doctor Name,Consultations Completed,Revenue Generated (INR)\n";
      doctorPerformance.forEach((row) => {
        csvContent += `"${row.name}",${row.consultations},${row.revenue}\n`;
      });
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `hospital_${type.toLowerCase()}_report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Executive Analytics & Clinical BI</h2>
          <p className="text-xs text-slate-500 mt-1">
            Institutional revenue trajectory, doctor consultation performance, department patient share, and bed occupancy.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportToCSV("REVENUE")}
            className="gap-1.5 text-xs shadow-xs"
          >
            <FileSpreadsheet className="h-4 w-4 text-emerald-600" /> Export Revenue CSV
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportToCSV("DOCTORS")}
            className="gap-1.5 text-xs shadow-xs"
          >
            <Download className="h-4 w-4 text-blue-600" /> Export Doctor BI
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard
          title="Gross 6M Revenue"
          value="₹43,10,000"
          subtitle="Hospital collections"
          icon={DollarSign}
          iconColor="emerald"
          trend={{ value: "+22%", isPositive: true }}
        />
        <StatCard
          title="Avg Bed Stay"
          value="3.2 Days"
          subtitle="Clinical turnover efficiency"
          icon={BedDouble}
          iconColor="blue"
        />
        <StatCard
          title="Consultations Volume"
          value="1,810"
          subtitle="Total outpatient encounters"
          icon={Users}
          iconColor="teal"
        />
        <StatCard
          title="Operating Margin"
          value="54.2%"
          subtitle="Revenue over operational cost"
          icon={TrendingUp}
          iconColor="purple"
        />
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue vs Expenses Line/Bar Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Revenue vs Operating Expenses (₹)</h3>
              <p className="text-xs text-slate-500">6-Month financial performance trajectory</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-600"></span> Gross Revenue
              </span>
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500"></span> Operating Expenses
              </span>
            </div>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f2336",
                    borderRadius: "0.5rem",
                    color: "#fff",
                    fontSize: "12px",
                  }}
                  formatter={(val: any) => [`₹${val.toLocaleString("en-IN")}`, ""]}
                />
                <Bar dataKey="revenue" fill="#0f2b48" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" fill="#f43f5e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Department Patient Volume Share */}
        <Card>
          <CardHeader>
            <h3 className="text-sm font-bold text-slate-900">Department Patient Share</h3>
          </CardHeader>
          <CardContent className="h-80 flex flex-col justify-between">
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={departmentDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {departmentDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val: any) => [`${val}% of total OPD`, "Share"]}
                    contentStyle={{
                      backgroundColor: "#0f2336",
                      borderRadius: "0.5rem",
                      color: "#fff",
                      fontSize: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-1.5 text-xs">
              {departmentDistribution.map((dept) => (
                <div key={dept.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: dept.color }} />
                    <span className="text-slate-700">{dept.name}</span>
                  </div>
                  <span className="font-bold text-slate-900 font-mono">{dept.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Doctor Performance League */}
      <Card>
        <CardHeader>
          <h3 className="text-sm font-bold text-slate-900">Doctor Clinical Performance & Revenue Contribution</h3>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/75 text-slate-500 font-semibold uppercase tracking-wider">
                <th className="py-3 px-4">Physician Consultant</th>
                <th className="py-3 px-4">Total Consultations</th>
                <th className="py-3 px-4">Direct Revenue Generated</th>
                <th className="py-3 px-4 text-right">Performance Index</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {doctorPerformance.map((doc, idx) => (
                <tr key={doc.name} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-bold text-slate-900">{doc.name}</td>
                  <td className="py-3 px-4 font-mono">{doc.consultations} Encounters</td>
                  <td className="py-3 px-4 font-mono font-bold text-emerald-700">
                    ₹{doc.revenue.toLocaleString("en-IN")}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-bold border border-blue-100">
                      Top #{idx + 1}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
