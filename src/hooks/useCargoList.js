import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { cargoService } from "@/services/cargo.service";

export function useCargoList(params) {
  return useQuery({
    queryKey: ["cargo", "list", params],
    queryFn: () => cargoService.getList(params),
    placeholderData: keepPreviousData,
    staleTime: 30 * 1000,
  });
}
