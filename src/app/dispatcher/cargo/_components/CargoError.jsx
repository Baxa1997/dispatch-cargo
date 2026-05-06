"use client";

import { AlertTriangle, RotateCw } from "lucide-react";
import { Button } from "@/components/ui";

export function CargoError({ title, description, retryLabel, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 ring-1 ring-red-100">
        <AlertTriangle className="h-7 w-7 text-red-600" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-blue-950">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-slate-500">{description}</p>
      {onRetry && (
        <Button
          variant="primary"
          size="md"
          onClick={onRetry}
          className="mt-5 gap-2 bg-blue-700 hover:bg-blue-800"
        >
          <RotateCw className="h-4 w-4" />
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
