"use client";

import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui";
import { useTranslation } from "@/lib/i18n/useTranslation";

const LIMIT_OPTIONS = [10, 20, 50];

export function CargoPagination({
  page,
  limit,
  totalPages,
  totalItems,
  onPageChange,
  onLimitChange,
  isFetching,
}) {
  const { t } = useTranslation();

  const safePage = Number.isFinite(page) && page >= 1 ? page : 1;
  const safeTotalPages = Number.isFinite(totalPages) && totalPages >= 1 ? totalPages : 1;

  const goPrev = () => onPageChange(Math.max(1, safePage - 1));
  const goNext = () => onPageChange(Math.min(safeTotalPages, safePage + 1));

  return (
    <div className="mt-5 flex flex-col items-center justify-between gap-3 rounded-xl border border-blue-100 bg-white px-4 py-3 text-sm shadow-sm sm:flex-row">
      <div className="flex items-center gap-3 text-blue-950/80">
        <span>
          {t("cargo.pagination.page")} <strong>{safePage}</strong>{" "}
          {t("cargo.pagination.of")} <strong>{safeTotalPages}</strong>
        </span>
        {totalItems != null && Number.isFinite(totalItems) && (
          <span className="text-slate-400">· {totalItems}</span>
        )}
        {isFetching && (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-600" />
        )}
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">{t("cargo.pagination.show")}</span>
          <select
            value={limit}
            onChange={(e) => onLimitChange(Number(e.target.value))}
            className="h-9 rounded-md border border-input bg-transparent px-2 text-sm text-blue-950 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          >
            {LIMIT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="sm"
            onClick={goPrev}
            disabled={safePage <= 1}
            className="gap-1 border-blue-100 hover:border-blue-200 hover:bg-blue-50"
          >
            <ChevronLeft className="h-4 w-4" />
            {t("cargo.pagination.prev")}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={goNext}
            disabled={safePage >= safeTotalPages}
            className="gap-1 border-blue-100 hover:border-blue-200 hover:bg-blue-50"
          >
            {t("cargo.pagination.next")}
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
