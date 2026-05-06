"use client";

import { Calendar, MapPin, Truck, Weight, X } from "lucide-react";
import { Input } from "@/components/ui";
import { Button } from "@/components/ui";
import { useTranslation } from "@/lib/i18n/useTranslation";

const Field = ({ label, icon: Icon, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="flex items-center gap-1.5 text-xs font-medium text-blue-950/70">
      {Icon && <Icon className="h-3.5 w-3.5 text-blue-700" />}
      {label}
    </label>
    {children}
  </div>
);

export function CargoFilters({ values, onChange, onApply, onReset }) {
  const { t } = useTranslation();

  const set = (key) => (e) => onChange({ ...values, [key]: e.target.value });

  return (
    <section className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Field label={t("cargo.filter.from")} icon={MapPin}>
          <Input
            value={values.from}
            onChange={set("from")}
            placeholder={t("cargo.filter.from.placeholder")}
          />
        </Field>
        <Field label={t("cargo.filter.to")} icon={MapPin}>
          <Input
            value={values.to}
            onChange={set("to")}
            placeholder={t("cargo.filter.to.placeholder")}
          />
        </Field>
        <Field label={t("cargo.filter.transport")} icon={Truck}>
          <Input
            value={values.transport}
            onChange={set("transport")}
            placeholder={t("cargo.filter.transport.placeholder")}
          />
        </Field>
        <Field label={t("cargo.filter.weight")} icon={Weight}>
          <div className="flex gap-2">
            <Input
              value={values.weightMin}
              onChange={set("weightMin")}
              placeholder={t("cargo.filter.weight.min")}
              type="number"
            />
            <Input
              value={values.weightMax}
              onChange={set("weightMax")}
              placeholder={t("cargo.filter.weight.max")}
              type="number"
            />
          </div>
        </Field>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <Field label={t("cargo.filter.date")} icon={Calendar}>
          <div className="flex gap-2">
            <Input type="date" endIcon={Calendar} value={values.dateFrom} onChange={set("dateFrom")} />
            <Input type="date" endIcon={Calendar} value={values.dateTo} onChange={set("dateTo")} />
          </div>
        </Field>
        <div className="flex items-end justify-end gap-2">
          <Button variant="outline" size="md" onClick={onReset} className="gap-1.5 border-blue-100 text-blue-950 hover:border-blue-200 hover:bg-blue-50">
            <X className="h-4 w-4" />
            {t("cargo.filter.reset")}
          </Button>
          <Button variant="primary" size="md" onClick={onApply} className="bg-blue-700 hover:bg-blue-800 active:bg-blue-900">
            {t("cargo.filter.apply")}
          </Button>
        </div>
      </div>
    </section>
  );
}
