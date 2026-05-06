"use client";

import { useState, useMemo } from "react";
import { useCargoList } from "@/hooks/useCargoList";
import { useDebounce } from "@/hooks/useDebounce";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { CargoHeader } from "./_components/CargoHeader";
import { CargoFilters } from "./_components/CargoFilters";
import { CargoTable } from "./_components/CargoTable";
import { CargoPagination } from "./_components/CargoPagination";
import { CargoLoading } from "./_components/CargoLoading";
import { CargoError } from "./_components/CargoError";
import { CargoEmpty } from "./_components/CargoEmpty";

const DEFAULT_FILTERS = {
  from: "",
  to: "",
  transport: "",
  weightMin: "",
  weightMax: "",
  dateFrom: "",
  dateTo: "",
};

export default function CargoPage() {
  const { t } = useTranslation();

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [appliedFilters, setAppliedFilters] = useState(DEFAULT_FILTERS);
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 350);

  const params = useMemo(() => {
    const p = {
      page,
      limit,
      sort: "created_at:desc",
      status: "SEARCHING_ALL",
    };
    if (appliedFilters.from) p.from = appliedFilters.from;
    if (appliedFilters.to) p.to = appliedFilters.to;
    if (appliedFilters.transport) p.transport_type = appliedFilters.transport;
    if (appliedFilters.weightMin) p.weight_min = appliedFilters.weightMin;
    if (appliedFilters.weightMax) p.weight_max = appliedFilters.weightMax;
    if (appliedFilters.dateFrom) p.date_from = appliedFilters.dateFrom;
    if (appliedFilters.dateTo) p.date_to = appliedFilters.dateTo;
    return p;
  }, [page, limit, appliedFilters]);

  const { data, isLoading, isError, refetch, isFetching } = useCargoList(params);

  const rawItems = data?.data?.items ?? [];
  const total = data?.data?.total ?? 0;
  const totalPages = total > 0 ? Math.ceil(total / limit) : 1;

  const items = useMemo(() => {
    if (!debouncedSearch.trim()) return rawItems;
    const q = debouncedSearch.toLowerCase();
    return rawItems.filter((item) => {
      const load = item.route_points?.find((p) => p.type === "LOAD");
      const unload = item.route_points?.find((p) => p.type === "UNLOAD");
      return (
        item.name?.toLowerCase().includes(q) ||
        item.contact_name?.toLowerCase().includes(q) ||
        item.contact_phone?.includes(q) ||
        load?.city_name?.toLowerCase().includes(q) ||
        unload?.city_name?.toLowerCase().includes(q) ||
        item.cargo_type?.name_uz?.toLowerCase().includes(q) ||
        item.cargo_type?.name_ru?.toLowerCase().includes(q)
      );
    });
  }, [rawItems, debouncedSearch]);

  const handleApply = () => {
    setPage(1);
    setAppliedFilters(filters);
  };

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS);
    setAppliedFilters(DEFAULT_FILTERS);
    setSearch("");
    setPage(1);
  };

  const renderContent = () => {
    if (isLoading) return <CargoLoading />;
    if (isError)
      return (
        <CargoError
          title={t("cargo.error.title")}
          description={t("cargo.error.description")}
          retryLabel={t("cargo.error.retry")}
          onRetry={() => refetch()}
        />
      );
    if (!items.length)
      return (
        <CargoEmpty
          title={t("cargo.empty.title")}
          description={t("cargo.empty.description")}
        />
      );
    return <CargoTable items={items} />;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <CargoHeader
        title={t("cargo.title")}
        subtitle={t("cargo.subtitle")}
        searchPlaceholder={t("cargo.search.placeholder")}
        searchValue={search}
        onSearchChange={setSearch}
      />

      <main className="container mx-auto max-w-7xl px-4 pb-12 pt-6 lg:px-8">
        <CargoFilters
          values={filters}
          onChange={setFilters}
          onApply={handleApply}
          onReset={handleReset}
        />

        <div className="mt-6 rounded-xl border border-blue-100 bg-white shadow-sm">
          <div className="max-h-[680px] overflow-y-auto">
            {renderContent()}
          </div>
        </div>

        <CargoPagination
          page={page}
          limit={limit}
          totalPages={totalPages}
          totalItems={total}
          onPageChange={setPage}
          onLimitChange={(l) => {
            setLimit(l);
            setPage(1);
          }}
          isFetching={isFetching}
        />
      </main>
    </div>
  );
}
