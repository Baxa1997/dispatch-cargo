"use client";

import { Heart, Share2, Box, Ruler, Truck, MapPin } from "lucide-react";
import { useTranslation } from "@/lib/i18n/useTranslation";

const formatDate = (value) => {
  if (!value) return "—";
  try {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return value;
  }
};

const formatPrice = (payment) => {
  if (!payment) return "—";
  const { total_amount, total_currency, with_prepayment, prepayment_type, remaining_type } = payment;
  if (total_amount == null) return "—";
  const sign = total_currency === "USD" ? "$" : total_currency === "EUR" ? "€" : total_currency === "RUB" ? "₽" : "";
  const type = with_prepayment ? prepayment_type : (remaining_type ?? "CASH");
  const label = type === "CASH" ? "Naqd" : type === "BANK_TRANSFER" ? "Bank" : type === "ON_DELIVERY" ? "Yetkazganda" : type ?? "";
  return `${sign}${Number(total_amount).toLocaleString("en-US")} · ${label}`;
};

const initialsFrom = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0])
    .join("")
    .toUpperCase() || "?";

const LocationCell = ({ countryCode, cityName, date }) => (
  <div className="flex items-start gap-3">
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[10px] font-bold uppercase text-blue-700 ring-1 ring-blue-100">
      {countryCode || <MapPin className="h-4 w-4" />}
    </div>
    <div>
      <div className="text-sm font-semibold text-blue-950">{cityName || "—"}</div>
      <div className="mt-0.5 text-xs text-slate-500">{formatDate(date)}</div>
    </div>
  </div>
);

export function CargoTable({ items }) {
  const { t } = useTranslation();

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="border-b border-blue-100 bg-blue-50/50">
          <tr className="text-left text-[11px] font-semibold uppercase tracking-wider text-blue-900/70">
            <th className="px-5 py-3">{t("cargo.col.from")}</th>
            <th className="px-5 py-3">{t("cargo.col.to")}</th>
            <th className="px-5 py-3">{t("cargo.col.price")}</th>
            <th className="px-5 py-3">{t("cargo.col.cargo")}</th>
            <th className="px-5 py-3">{t("cargo.col.transport")}</th>
            <th className="px-5 py-3">{t("cargo.col.customer")}</th>
            <th className="px-5 py-3"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-blue-50">
          {items.map((item, idx) => {
            const loadPoint = item.route_points?.find(
              (p) => p.type === "LOAD" && p.is_main_load
            ) ?? item.route_points?.find((p) => p.type === "LOAD");

            const unloadPoint = item.route_points?.find(
              (p) => p.type === "UNLOAD" && p.is_main_unload
            ) ?? item.route_points?.find((p) => p.type === "UNLOAD");

            const truckLabel = [item.truck_type, item.trailer_plate_type]
              .filter(Boolean)
              .join(" / ") || "—";

            const cargoTypeName =
              item.cargo_type?.name_uz ||
              item.cargo_type?.name_ru ||
              item.cargo_type?.name_en ||
              null;

            const shipmentBadge = item.shipment_type;

            return (
              <tr key={item.id || idx} className="transition hover:bg-blue-50/40">
                <td className="px-5 py-4">
                  <LocationCell
                    countryCode={loadPoint?.country_code}
                    cityName={loadPoint?.city_name}
                    date={loadPoint?.date}
                  />
                </td>
                <td className="px-5 py-4">
                  <LocationCell
                    countryCode={unloadPoint?.country_code}
                    cityName={unloadPoint?.city_name}
                    date={unloadPoint?.date}
                  />
                </td>
                <td className="px-5 py-4">
                  <div className="text-sm font-bold text-blue-700">
                    {formatPrice(item.payment)}
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-blue-950">
                    {item.weight != null && (
                      <span className="inline-flex items-center gap-1">
                        <Box className="h-3.5 w-3.5 text-blue-600" />
                        {item.weight} t
                      </span>
                    )}
                    {item.volume != null && (
                      <span className="inline-flex items-center gap-1">
                        <Ruler className="h-3.5 w-3.5 text-blue-600" />
                        {item.volume} m³
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                    <span>{cargoTypeName ?? item.name ?? "—"}</span>
                    {shipmentBadge && (
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                        {shipmentBadge}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="inline-flex items-center gap-2 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-800 ring-1 ring-blue-100">
                    <Truck className="h-3.5 w-3.5" />
                    {truckLabel}
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-700 to-indigo-700 text-xs font-bold text-white shadow-sm">
                      {initialsFrom(item.contact_name ?? "")}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-blue-950">
                        {item.contact_name || "—"}
                      </div>
                      <div className="text-xs text-slate-500">
                        {item.contact_phone || ""}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      className={`rounded-lg p-2 transition hover:bg-blue-50 ${item.is_liked ? "text-blue-600" : "text-slate-400 hover:text-blue-700"}`}
                      aria-label="favorite"
                    >
                      <Heart className={`h-4 w-4 ${item.is_liked ? "fill-blue-600" : ""}`} />
                    </button>
                    <button
                      type="button"
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-700"
                      aria-label="share"
                    >
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
