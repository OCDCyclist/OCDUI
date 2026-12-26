import { useState } from 'react';
import type { ApiUpdateRideRequest, ApiUpdateRideResponse } from '../../types/types';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

interface UseRideFieldUpdateResult {
  rideData: ApiUpdateRideResponse | null;
  loading: boolean;
  error: string | null;
  updateRideField: (field: keyof ApiUpdateRideRequest, value: string | number) => Promise<void>;
}

export function useRideFieldUpdate(rideid: number): UseRideFieldUpdateResult {
  const [rideData, setRideData] = useState<ApiUpdateRideResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateRideField = async (field: keyof ApiUpdateRideRequest, value: string | number) => {
    setLoading(true);
    setError(null);

    const token = localStorage.getItem('token');
    const payload = { [field]: value } as ApiUpdateRideRequest;

    try {
      const response = await fetch(`${API_BASE_URL}/ride/${rideid}/update`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to update ride');
      }

      const data: ApiUpdateRideResponse = await response.json();
      setRideData(data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Unknown error');
      }
    } finally {
      setLoading(false);
    }
  };

  return { rideData, loading, error, updateRideField };
}
