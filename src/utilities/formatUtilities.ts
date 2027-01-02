const pad = (num: number) => num.toString().padStart(2, '0');

export function formatElapsedTime(seconds: number): string {
    const pad = (num: number) => num.toString().padStart(2, '0');

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${pad(hours)}:${pad(minutes)}:${pad(secs)}`;
}

export function formatElapsedTimeShort(seconds: number): string {
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${pad(minutes)}:${pad(secs)}`;
}

export const formatDate = (dateString: string) => {
    const rideDate = dateString.match(
      /^(\d{4})-(\d{2})-(\d{2})(?:[T\s].*)?$/
    );
    const date = rideDate
      ? new Date(Date.UTC(
          Number(rideDate[1]),
          Number(rideDate[2]) - 1,
          Number(rideDate[3]),
        ))
      : new Date(dateString);

    const datePart = new Intl.DateTimeFormat('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
      ...(rideDate ? { timeZone: 'UTC' } : {}),
    }).format(date);

    const weekdayPart = new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      ...(rideDate ? { timeZone: 'UTC' } : {}),
    }).format(date);

    return `${datePart} ${weekdayPart}`;
};

export const formatDateUTCAsLocal = (utcDateString: string): string => {
  // Extract only the date portion (YYYY-MM-DD) without parsing as local time
  return utcDateString.slice(0, 10); // "2022-10-29"
};

export const formatRideDateTime = (dateString: string) => {
  const match = dateString.match(
    /^(\d{4})-(\d{2})-(\d{2})[T\s](\d{2}):(\d{2})/
  );
  if (!match) return formatDate(dateString);

  const date = new Date(Date.UTC(
    Number(match[1]),
    Number(match[2]) - 1,
    Number(match[3]),
  ));
  const datePart = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
  const hour = Number(match[4]);
  const displayHour = hour % 12 || 12;
  const period = hour < 12 ? 'AM' : 'PM';

  return `${datePart} · ${displayHour}:${match[5]} ${period}`;
};

export const formatDateTime = (dateString: string) => {
    const match = dateString.match(
      /^(\d{4})-(\d{2})-(\d{2})[T\s](\d{2}):(\d{2})(?::(\d{2}))?/
    );
    if (match) {
      return `${match[2]}/${match[3]}/${match[1]} ${match[4]}:${match[5]}:${match[6] ?? '00'}`;
    }

    const date = new Date(dateString);
    const datePart = new Intl.DateTimeFormat('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
    }).format(date);
    const timePart = date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    return `${datePart} ${timePart}`;
};

export const formatTime = (dateString: string) => {
  const match = dateString.match(
    /^\d{4}-\d{2}-\d{2}[T\s](\d{2}):(\d{2})(?::(\d{2}))?/
  );
  if (match) return `${match[1]}:${match[2]}:${match[3] ?? '00'}`;
  const formatted = formatDateTime(dateString).split(' ');
  return formatted[formatted.length - 1] ?? dateString;
};

export const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
        useGrouping: true,
    }).format(Number(num));
};

export const formatPercent = (num: number) => {
    return new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
        useGrouping: true,
    }).format(100 * Number(num));
};

export const formatInteger = (num: number) => {
    return new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
        useGrouping: true,
    }).format(Number(num));
};

export const formatBoolean = (num: number) => {
    return num === 0 ? 'false' : 'true';
};

export const isTextPresent = (str: string) =>{
    if( typeof(str) !== 'string') return false;
    return str.trim().length === 0 ? false : true;
}

export const formatNumber1 = (num: string | number) => {
return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
    useGrouping: true,
}).format(Number(num));
};
