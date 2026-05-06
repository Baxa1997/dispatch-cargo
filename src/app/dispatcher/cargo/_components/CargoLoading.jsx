"use client";

const SkeletonRow = () => (
  <tr className="border-b border-blue-50">
    {Array.from({ length: 7 }).map((_, i) => (
      <td key={i} className="px-5 py-4">
        <div className="h-4 w-full animate-pulse rounded bg-blue-100/60" />
      </td>
    ))}
  </tr>
);

export function CargoLoading() {
  return (
    <table className="min-w-full">
      <thead className="border-b border-blue-100 bg-blue-50/50">
        <tr>
          {Array.from({ length: 7 }).map((_, i) => (
            <th key={i} className="px-5 py-3">
              <div className="h-3 w-20 rounded bg-blue-100" />
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonRow key={i} />
        ))}
      </tbody>
    </table>
  );
}
