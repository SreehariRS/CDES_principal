"use client";

import { useQuery } from "@tanstack/react-query";

import { getStaffForAssignment } from "@/services/action";

export const useStaffForAssignment = () => {
  return useQuery({
    queryKey: ["staffForAssignment"],
    queryFn: () => getStaffForAssignment(),
  });
};


