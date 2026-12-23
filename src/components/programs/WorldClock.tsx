'use client';

import { useEffect, useState } from 'react';
import { Moon, Plus, Sun, Trash2 } from 'lucide-react';
import { useLocalState } from '@/lib/utils/useLocalState';

interface CityOption {
  id: string;
  city: string;
  region: string;
  timeZone: string;
}

const CITY_CATALOG: CityOption[] = [
  { id: 'utc', city: 'UTC', region: 'Coordinated Universal Time', timeZone: 'UTC' },
  { id: 'nyc', city: 'New York', region: 'United States', timeZone: 'America/New_York' },
  { id: 'la', city: 'Los Angeles', region: 'United States', timeZone: 'America/Los_Angeles' },
  { id: 'chicago', city: 'Chicago', region: 'United States', timeZone: 'America/Chicago' },
  { id: 'london', city: 'London', region: 'United Kingdom', timeZone: 'Europe/London' },
  { id: 'paris', city: 'Paris', region: 'France', timeZone: 'Europe/Paris' },
  { id: 'berlin', city: 'Berlin', region: 'Germany', timeZone: 'Europe/Berlin' },
  { id: 'nairobi', city: 'Nairobi', region: 'Kenya', timeZone: 'Africa/Nairobi' },
  { id: 'cairo', city: 'Cairo', region: 'Egypt', timeZone: 'Africa/Cairo' },
  { id: 'lagos', city: 'Lagos', region: 'Nigeria', timeZone: 'Africa/Lagos' },
  { id: 'dubai', city: 'Dubai', region: 'UAE', timeZone: 'Asia/Dubai' },
  { id: 'mumbai', city: 'Mumbai', region: 'India', timeZone: 'Asia/Kolkata' },
  { id: 'singapore', city: 'Singapore', region: 'Singapore', timeZone: 'Asia/Singapore' },
  { id: 'tokyo', city: 'Tokyo', region: 'Japan', timeZone: 'Asia/Tokyo' },
  { id: 'seoul', city: 'Seoul', region: 'South Korea', timeZone: 'Asia/Seoul' },
  { id: 'sydney', city: 'Sydney', region: 'Australia', timeZone: 'Australia/Sydney' },
  { id: 'sao-paulo', city: 'São Paulo', region: 'Brazil', timeZone: 'America/Sao_Paulo' },
];

const DEFAULT_CITY_IDS = ['nairobi', 'london', 'nyc', 'tokyo'];

function formatCityTime(now: Date, timeZone: string) {
  const time = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);

  const date = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(now);

  const hour = Number(
    new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: 'numeric',
      hour12: false,
    }).format(now),
  );

  const isDaytime = hour >= 6 && hour < 18;
  return { time, date, isDaytime };
}

export default function WorldClock() {
  const [now, setNow] = useState<Date | null>(null);
  const [storedIds, setSelectedIds] = useLocalState('wda-prog-world-clock', DEFAULT_CITY_IDS);
  const [cityToAdd, setCityToAdd] = useState('sydney');

  const selectedIds: string[] = Array.isArray(storedIds)
    ? storedIds.filter((id: string) => CITY_CATALOG.some((c) => c.id === id))
    : DEFAULT_CITY_IDS;

  useEffect(() => {
    const first = window.setTimeout(() => setNow(new Date()), 0);
    const interval = window.setInterval(() => setNow(new Date()), 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(interval);
    };
  }, []);

  const selectedCities = selectedIds
    .map((id) => CITY_CATALOG.find((c) => c.id === id))
    .filter((c): c is CityOption => Boolean(c));

  const availableCities = CITY_CATALOG.filter((c) => !selectedIds.includes(c.id));

  const handleAdd = () => {
    const target = availableCities.find((c) => c.id === cityToAdd) ?? availableCities[0];
    if (!target) return;
    const nextIds = [...selectedIds, target.id];
    setSelectedIds(nextIds);
    const nextAvailable = CITY_CATALOG.find((c) => !nextIds.includes(c.id));
    if (nextAvailable) setCityToAdd(nextAvailable.id);
  };

  const handleRemove = (id: string) => {
    setSelectedIds(selectedIds.filter((item) => item !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
          Tracking <strong className="tabular-nums">{selectedCities.length}</strong> global{' '}
          {selectedCities.length === 1 ? 'city' : 'cities'}. Saved locally in your browser.
        </p>

        {availableCities.length > 0 && (
          <div className="flex items-center gap-2">
            <select
              value={availableCities.some((c) => c.id === cityToAdd) ? cityToAdd : availableCities[0].id}
              onChange={(e) => setCityToAdd(e.target.value)}
              aria-label="Select city to add"
              className="wda-input w-48"
            >
              {availableCities.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.city} ({city.region})
                </option>
              ))}
            </select>
            <button type="button" onClick={handleAdd} className="wda-btn-primary shrink-0">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add City
            </button>
          </div>
        )}
      </div>

      {selectedCities.length === 0 ? (
        <div
          className="rounded-lg border p-10 text-center text-sm"
          style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
        >
          No cities selected. Use the selector above to add a timezone.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {selectedCities.map((city) => {
            const formatted = now
              ? formatCityTime(now, city.timeZone)
              : { time: '--:--:--', date: 'Loading...', isDaytime: true };

            return (
              <div
                key={city.id}
                className="rounded-lg border p-5"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border)',
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold" style={{ color: 'var(--ink)' }}>
                      {city.city}
                    </h3>
                    <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {city.region}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border"
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: formatted.isDaytime
                          ? 'var(--demo-bg)'
                          : 'var(--wda-blue-soft)',
                        color: formatted.isDaytime
                          ? 'var(--demo-text)'
                          : 'var(--wda-blue-text)',
                      }}
                      title={formatted.isDaytime ? 'Daytime' : 'Nighttime'}
                    >
                      {formatted.isDaytime ? (
                        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemove(city.id)}
                      aria-label={`Remove ${city.city}`}
                      className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded border hover:bg-[var(--negative-soft)]"
                      style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <p
                  className="mt-4 font-mono text-3xl font-bold tracking-tight tabular-nums"
                  style={{ color: 'var(--ink)' }}
                >
                  {formatted.time}
                </p>
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
                  {formatted.date} · <span className="font-mono">{city.timeZone}</span>
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
