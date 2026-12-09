"use client";

import { useState, useCallback } from "react";
import type { Abi } from "viem";
import { publicClient, ESCROW_ADDRESS, abi } from "@/lib/escrow";

export function useEscrow() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getJob = useCallback(async (jobId: number) => {
    setLoading(true);
    setError(null);
    try {
      return await publicClient.readContract({
        address: ESCROW_ADDRESS as `0x${string}`,
        abi: abi as unknown as Abi,
        functionName: "getEscrow",
        args: [BigInt(jobId)],
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load escrow");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, getJob };
}
