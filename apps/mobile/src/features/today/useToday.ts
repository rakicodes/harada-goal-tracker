import { useQuery } from "@tanstack/react-query";
import { getToday } from "./api";

export const todayKeys = {
    all: ["today"] as const,
}


export const useToday = () => {
  return useQuery({
    queryKey: todayKeys.all,
    queryFn: getToday,
  });
};