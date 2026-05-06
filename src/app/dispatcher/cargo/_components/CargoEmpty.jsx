"use client";

import { PackageSearch } from "lucide-react";

export function CargoEmpty({ title, description }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100">
        <PackageSearch className="h-7 w-7 text-blue-700" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-blue-950">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-slate-500">{description}</p>
    </div>
  );
}
