'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export type GeoCoords = { lat: number; lng: number; accuracy?: number };

export type UseGeolocationResult = {
  coords: GeoCoords | null;
  address: string | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
};

/**
 * useGeolocation: Gets the user's current coordinates and attempts reverse geocoding.
 * - Safe for client components only. Handles permission and SSR.
 * - Falls back to showing lat/lng if reverse geocoding fails.
 */
export function useGeolocation(): UseGeolocationResult {
  const [coords, setCoords] = useState<GeoCoords | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const lastRequested = useRef<number>(0);

  const reverseGeocode = useCallback(async (lat: number, lng: number) => {
    try {
      // Nominatim reverse geocode
      const url = new URL('https://nominatim.openstreetmap.org/reverse');
      url.searchParams.set('format', 'json');
      url.searchParams.set('lat', String(lat));
      url.searchParams.set('lon', String(lng));
      url.searchParams.set('zoom', '18');
      url.searchParams.set('addressdetails', '1');

      const res = await fetch(url.toString(), {
        headers: {
          Accept: 'application/json',
          // Cannot set User-Agent from browser; rely on default
          // Referrer is set automatically by the browser
        },
      });

      if (!res.ok) throw new Error(`Reverse geocode failed: ${res.status}`);
      const data = await res.json();
      // Prefer display_name if available; otherwise compose from parts
      const display: string | undefined = data?.display_name;
      if (display && typeof display === 'string') return display;

      const addr = data?.address || {};
      const parts = [
        addr.road,
        addr.suburb,
        addr.city || addr.town || addr.village,
        addr.state,
        addr.postcode,
        addr.country,
      ].filter(Boolean);
      return parts.length ? parts.join(', ') : null;
    } catch {
      return null;
    }
  }, []);

  const getPosition = useCallback(() => {
    if (typeof window === 'undefined' || !('geolocation' in navigator)) {
      setError('Thiết bị không hỗ trợ định vị.');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        const c = { lat: latitude, lng: longitude, accuracy };
        setCoords(c);
        // Best effort reverse geocode
        const addr = await reverseGeocode(latitude, longitude);
        setAddress(addr);
        setLoading(false);
      },
      (err) => {
        let msg = 'Không thể truy cập vị trí.';
        if (err.code === err.PERMISSION_DENIED)
          msg = 'Bạn đã từ chối quyền truy cập vị trí.';
        else if (err.code === err.POSITION_UNAVAILABLE)
          msg = 'Không xác định được vị trí.';
        else if (err.code === err.TIMEOUT)
          msg = 'Lấy vị trí quá thời gian quy định.';
        setError(msg);
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }, [reverseGeocode]);

  useEffect(() => {
    // Avoid spamming on fast remounts
    const now = Date.now();
    if (now - lastRequested.current < 1000) return;
    lastRequested.current = now;
    getPosition();
  }, [getPosition]);

  const value = useMemo(
    () => ({ coords, address, loading, error, refresh: getPosition }),
    [coords, address, loading, error, getPosition]
  );

  return value;
}
