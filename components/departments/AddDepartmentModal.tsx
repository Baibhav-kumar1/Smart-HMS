"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Building2, AlertCircle, Layers, FileText } from "lucide-react";

interface AddDepartmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AddDepartmentModal({ isOpen, onClose, onSuccess }: AddDepartmentModalProps) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [floor, setFloor] = useState("2nd Floor");
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !code) {
      setError("Please provide both Department Name and Department Code.");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const res = await fetch("/api/departments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          code: code.trim().toUpperCase(),
          floor: floor.trim(),
          description: description.trim() || null,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to create department");
      }

      setName("");
      setCode("");
      setDescription("");
      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || "An error occurred while creating the department.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create Clinical Department"
      description="Add a new medical specialty department, clinical division, or specialized center."
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {error && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label className="block font-semibold text-slate-700 mb-1">
            Department Name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Orthopedics & Joint Replacement"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (!code && e.target.value.length >= 3) {
                setCode(e.target.value.slice(0, 4).toUpperCase());
              }
            }}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Short Code (Unique) <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. ORTHO"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 font-mono"
              maxLength={8}
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Floor / Wing</label>
            <select
              value={floor}
              onChange={(e) => setFloor(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-navy-700"
            >
              <option value="Ground Floor">Ground Floor (OPD / Emergency)</option>
              <option value="1st Floor">1st Floor (General Medicine)</option>
              <option value="2nd Floor">2nd Floor (Surgical Specialties)</option>
              <option value="3rd Floor">3rd Floor (Critical Care / ICU)</option>
              <option value="4th Floor">4th Floor (Pediatrics & Maternity)</option>
              <option value="5th Floor">5th Floor (Executive Suites)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-1">Clinical Scope & Description</label>
          <textarea
            rows={3}
            placeholder="e.g. Comprehensive diagnosis, surgical intervention, and post-operative arthroplasty rehabilitation."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
          />
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" disabled={isLoading} className="gap-1.5 shadow-sm">
            {isLoading ? "Creating..." : "Create Department"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
