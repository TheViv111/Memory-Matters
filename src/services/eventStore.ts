import { useState, useEffect } from 'react';

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: 'Screening Camp' | 'Caregiver Group' | 'Workshop' | 'Seminar' | 'Webinar' | 'Community Outreach';
  description: string;
  registrationUrl?: string;
  contactInfo?: string;
  isCustom?: boolean;
  createdAt?: number;
}

// Hardcoded events removed as requested; initial list is empty until added by Dr. Hegde or Vivaan
export const DEFAULT_EVENTS: EventItem[] = [];

const LOCAL_STORAGE_KEY = 'mm_custom_events_list';
const LISTEN_EVENT = 'mm_events_changed';

function getLocalCustomEvents(): EventItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Failed reading custom events from localStorage', e);
    return [];
  }
}

function saveLocalCustomEvents(events: EventItem[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(events));
    window.dispatchEvent(new Event(LISTEN_EVENT));
  } catch (e) {
    console.error('Failed saving custom events to localStorage', e);
  }
}

export async function fetchAllEvents(): Promise<EventItem[]> {
  let customItems: EventItem[] = [];

  try {
    const res = await fetch('/api/events', { method: 'GET' });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.events)) {
        customItems = data.events;
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(customItems));
      }
    } else {
      customItems = getLocalCustomEvents();
    }
  } catch {
    customItems = getLocalCustomEvents();
  }

  return customItems;
}

export async function addCustomEvent(event: Omit<EventItem, 'id'>): Promise<EventItem> {
  const newItem: EventItem = {
    ...event,
    id: `custom-event-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    isCustom: true,
    createdAt: Date.now(),
  };

  try {
    await fetch('/api/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event: newItem }),
    });
  } catch (e) {
    console.warn('API save failed for event, using local storage fallback', e);
  }

  const current = getLocalCustomEvents();
  saveLocalCustomEvents([newItem, ...current]);
  return newItem;
}

export async function deleteCustomEvent(id: string): Promise<void> {
  try {
    await fetch('/api/events', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
  } catch (e) {
    console.warn('API delete failed for event, using local storage fallback', e);
  }

  const current = getLocalCustomEvents();
  const updated = current.filter((item) => item.id !== id);
  saveLocalCustomEvents(updated);
}

export function useEvents() {
  const [events, setEvents] = useState<EventItem[]>(DEFAULT_EVENTS);
  const [loading, setLoading] = useState<boolean>(true);

  const reload = async () => {
    try {
      const data = await fetchAllEvents();
      setEvents(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    reload();

    const handleUpdate = () => reload();
    window.addEventListener(LISTEN_EVENT, handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener(LISTEN_EVENT, handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  return { events, loading, reload };
}
