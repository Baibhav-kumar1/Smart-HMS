"use client";

import React, { useState, useEffect } from "react";
import { Bell, Check, Clock, AlertTriangle, ShieldAlert, Pill, FileText, Calendar, Filter } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/StatCard";
import { Button } from "@/components/ui/Button";
import { formatTimeAgo, formatDateTime } from "@/lib/utils";
import Link from "next/link";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [filter, setFilter] = useState("ALL");
  const [isLoading, setIsLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/notifications");
      const data = await res.json();
      if (data.success) {
        setNotifications(data.notifications || []);
      }
    } catch (e) {
      console.error("Failed to load notifications:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAllRead = async () => {
    try {
      await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ markAllAsRead: true }),
      });
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (e) {
      console.error("Failed to mark all read:", e);
    }
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case "EMERGENCY":
        return <ShieldAlert className="h-5 w-5 text-rose-600" />;
      case "PHARMACY_ALERT":
        return <Pill className="h-5 w-5 text-amber-600" />;
      case "LAB_RESULT":
        return <FileText className="h-5 w-5 text-cyan-600" />;
      case "APPOINTMENT":
        return <Calendar className="h-5 w-5 text-blue-600" />;
      default:
        return <AlertTriangle className="h-5 w-5 text-slate-500" />;
    }
  };

  const filteredNotifications = notifications.filter((n) => {
    if (filter === "UNREAD") return !n.isRead;
    if (filter !== "ALL") return n.type === filter;
    return true;
  });

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Bell className="h-6 w-6 text-navy-800" />
            Centralized Notifications & Automation Alerts
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Real-time event triggers for critical lab results, inventory alerts, admissions, and scheduling.
          </p>
        </div>

        <Button variant="outline" size="sm" onClick={markAllRead} className="gap-1.5 text-xs shadow-xs">
          <Check className="h-4 w-4 text-emerald-600" /> Mark All as Read
        </Button>
      </div>

      {/* Filter Tabs */}
      <Card className="p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { key: "ALL", label: "All Alerts" },
            { key: "UNREAD", label: "Unread Only" },
            { key: "EMERGENCY", label: "Emergency" },
            { key: "PHARMACY_ALERT", label: "Pharmacy" },
            { key: "LAB_RESULT", label: "Lab Results" },
            { key: "APPOINTMENT", label: "Appointments" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filter === tab.key
                  ? "bg-navy-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Notifications List */}
      <Card>
        <div className="divide-y divide-slate-100">
          {isLoading ? (
            <div className="py-16 text-center text-xs text-slate-400">Loading notifications...</div>
          ) : filteredNotifications.length === 0 ? (
            <div className="py-16 text-center text-xs text-slate-400">No notifications match this filter.</div>
          ) : (
            filteredNotifications.map((n) => (
              <div
                key={n.id}
                className={`p-4 flex items-start justify-between gap-4 transition-colors ${
                  !n.isRead ? "bg-blue-50/30" : "hover:bg-slate-50/60"
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-slate-100 shrink-0 mt-0.5">
                    {getIconForType(n.type)}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-slate-900">{n.title}</h4>
                      {!n.isRead && (
                        <span className="h-2 w-2 rounded-full bg-blue-600 shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-slate-600">{n.message}</p>
                    <p className="text-[10px] text-slate-400 font-mono flex items-center gap-1 pt-1">
                      <Clock className="h-3 w-3" /> {formatDateTime(n.createdAt)} ({formatTimeAgo(n.createdAt)})
                    </p>
                  </div>
                </div>

                {n.link && (
                  <Link href={n.link}>
                    <Button variant="outline" size="sm" className="h-7 text-xs">
                      View
                    </Button>
                  </Link>
                )}
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
