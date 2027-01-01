import { useEffect, useState } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const RECONNECT_DELAY_MS = 5000;

export type RiderJobCategory =
  | 'rides'
  | 'segments'
  | 'analytics'
  | 'profile'
  | 'other';

export interface RiderJobCategorySummary {
  category: RiderJobCategory;
  pending: number;
  running: number;
  retrying: number;
  total: number;
}

export interface RiderJobStatus {
  active: boolean;
  categories: RiderJobCategorySummary[];
  generatedAt: string;
  staleAfterMs: number;
}

function readEventBlock(block: string) {
  let event = 'message';
  const data: string[] = [];

  for (const line of block.split('\n')) {
    if (line.startsWith(':')) continue;
    if (line.startsWith('event:')) event = line.slice(6).trim();
    if (line.startsWith('data:')) data.push(line.slice(5).trimStart());
  }

  return { event, data: data.join('\n') };
}

export function useRiderJobEvents(enabled: boolean) {
  const [status, setStatus] = useState<RiderJobStatus | null>(null);

  useEffect(() => {
    if (!enabled) {
      setStatus(null);
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      setStatus(null);
      return;
    }

    const controller = new AbortController();
    let reconnectTimer: ReturnType<typeof setTimeout> | undefined;
    let staleTimer: ReturnType<typeof setTimeout> | undefined;
    let stopped = false;

    const clearStaleStatus = (delay: number) => {
      if (staleTimer) clearTimeout(staleTimer);
      staleTimer = setTimeout(() => setStatus(null), delay);
    };

    const connect = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/rider/jobs/events`, {
          headers: {
            Accept: 'text/event-stream',
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        });

        if (!response.ok || !response.body) {
          if (response.status === 401) {
            setStatus(null);
            stopped = true;
            return;
          }
          throw new Error(`Job event stream failed with status ${response.status}`);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (!stopped) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const blocks = buffer.split(/\r?\n\r?\n/);
          buffer = blocks.pop() ?? '';

          for (const block of blocks) {
            const { event, data } = readEventBlock(block);
            if (event !== 'job-status' || !data) continue;
            const nextStatus = JSON.parse(data) as RiderJobStatus;
            setStatus(nextStatus);
            clearStaleStatus(nextStatus.staleAfterMs);
          }
        }
        if (!stopped) throw new Error('Job event stream closed');
      } catch (error) {
        if (controller.signal.aborted || stopped) return;
        setStatus(null);
        reconnectTimer = setTimeout(() => void connect(), RECONNECT_DELAY_MS);
      }
    };

    void connect();

    return () => {
      stopped = true;
      controller.abort();
      if (reconnectTimer) clearTimeout(reconnectTimer);
      if (staleTimer) clearTimeout(staleTimer);
    };
  }, [enabled]);

  return status;
}
