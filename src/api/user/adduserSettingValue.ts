// src/hooks/useAddUserSettingValue.ts
import { useState } from "react";
import type { ApiAddSettingRequest, ApiAddSettingResponse } from "../../types/types";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export function useAddUserSettingValue() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addValue = async (property: string, value: string | number): Promise<boolean> => {
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      const payload: ApiAddSettingRequest = { property, value };
      const res = await fetch(`${API_BASE_URL}/user/addUserSettingValue`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to add user setting value.");
      const savedSetting: ApiAddSettingResponse = await res.json();
      if (!savedSetting) throw new Error("The setting was not returned after saving.");
      setLoading(false);
      return true;
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Unknown error adding user setting value.");
      }
      setLoading(false);
      return false;
    }
  };

  return { addValue, loading, error };
}
