import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { seedState } from '@/data/seed';
import type { AppState, Asset, Contact, Profile, Will } from '@/data/types';

const STORAGE_KEY = 'relife.web.v1';

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v)) as T;

export const uid = (prefix: string) =>
  `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

function load(): AppState {
  const envBase = (import.meta.env.VITE_API_BASE as string | undefined) ?? '';
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...clone(seedState), apiBase: envBase };
    const parsed = JSON.parse(raw) as AppState;
    const merged = { ...clone(seedState), ...parsed };
    return { ...merged, apiBase: merged.apiBase || envBase };
  } catch {
    return { ...clone(seedState), apiBase: envBase };
  }
}

interface AppContextValue {
  state: AppState;
  saveProfile: (patch: Partial<Profile>) => void;
  saveAsset: (asset: Omit<Asset, 'id' | 'createdAt'> & { id?: string }) => void;
  removeAsset: (id: string) => void;
  saveWill: (will: Omit<Will, 'id' | 'createdAt' | 'lastActivityAt'> & { id?: string }) => void;
  removeWill: (id: string) => void;
  saveContact: (contact: Omit<Contact, 'id' | 'createdAt'> & { id?: string }) => void;
  removeContact: (id: string) => void;
  checkIn: () => void;
  setApiBase: (base: string) => void;
  syncFromApi: () => Promise<{ ok: boolean; message: string }>;
  resetDemo: () => void;
  exportJson: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(load);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const log = (text: string, kind: 'asset' | 'will' | 'contact' | 'system'): AppState['activity'][number] => ({
    id: uid('ac'),
    at: new Date().toISOString(),
    text,
    kind,
  });

  const saveProfile = useCallback((patch: Partial<Profile>) => {
    setState((s) => ({ ...s, profile: { ...s.profile, ...patch } }));
  }, []);

  const saveAsset = useCallback((input: Omit<Asset, 'id' | 'createdAt'> & { id?: string }) => {
    setState((s) => {
      if (input.id) {
        return {
          ...s,
          assets: s.assets.map((a) => (a.id === input.id ? { ...a, ...input, id: a.id } : a)),
          activity: [log(`Updated asset “${input.name}”`, 'asset'), ...s.activity],
        };
      }
      const created: Asset = { ...input, id: uid('a'), createdAt: new Date().toISOString() };
      return {
        ...s,
        assets: [created, ...s.assets],
        activity: [log(`Added asset “${created.name}”`, 'asset'), ...s.activity],
      };
    });
  }, []);

  const removeAsset = useCallback((id: string) => {
    setState((s) => {
      const target = s.assets.find((a) => a.id === id);
      return {
        ...s,
        assets: s.assets.filter((a) => a.id !== id),
        wills: s.wills.map((w) => ({ ...w, assetIds: w.assetIds.filter((x) => x !== id) })),
        activity: target ? [log(`Deleted asset “${target.name}”`, 'asset'), ...s.activity] : s.activity,
      };
    });
  }, []);

  const saveWill = useCallback(
    (input: Omit<Will, 'id' | 'createdAt' | 'lastActivityAt'> & { id?: string }) => {
      setState((s) => {
        if (input.id) {
          return {
            ...s,
            wills: s.wills.map((w) =>
              w.id === input.id ? { ...w, ...input, lastActivityAt: new Date().toISOString() } : w
            ),
            activity: [log(`Updated will “${input.title}”`, 'will'), ...s.activity],
          };
        }
        const created: Will = {
          ...input,
          id: uid('w'),
          createdAt: new Date().toISOString(),
          lastActivityAt: new Date().toISOString(),
        };
        return {
          ...s,
          wills: [created, ...s.wills],
          activity: [log(`Created will “${created.title}”`, 'will'), ...s.activity],
        };
      });
    },
    []
  );

  const removeWill = useCallback((id: string) => {
    setState((s) => {
      const target = s.wills.find((w) => w.id === id);
      return {
        ...s,
        wills: s.wills.filter((w) => w.id !== id),
        activity: target ? [log(`Deleted will “${target.title}”`, 'will'), ...s.activity] : s.activity,
      };
    });
  }, []);

  const saveContact = useCallback((input: Omit<Contact, 'id' | 'createdAt'> & { id?: string }) => {
    setState((s) => {
      if (input.id) {
        return {
          ...s,
          contacts: s.contacts.map((c) => (c.id === input.id ? { ...c, ...input, id: c.id } : c)),
          activity: [log(`Updated trustee “${input.name}”`, 'contact'), ...s.activity],
        };
      }
      const created: Contact = { ...input, id: uid('c'), createdAt: new Date().toISOString() };
      return {
        ...s,
        contacts: [created, ...s.contacts],
        activity: [log(`Added trustee “${created.name}”`, 'contact'), ...s.activity],
      };
    });
  }, []);

  const removeContact = useCallback((id: string) => {
    setState((s) => {
      const target = s.contacts.find((c) => c.id === id);
      return {
        ...s,
        contacts: s.contacts.filter((c) => c.id !== id),
        wills: s.wills.map((w) => ({ ...w, contactIds: w.contactIds.filter((x) => x !== id) })),
        activity: target ? [log(`Removed trustee “${target.name}”`, 'contact'), ...s.activity] : s.activity,
      };
    });
  }, []);

  const checkIn = useCallback(() => {
    setState((s) => ({
      ...s,
      profile: { ...s.profile, lastCheckInAt: new Date().toISOString() },
      activity: [log('Safety check-in · status normal, custody timer reset', 'system'), ...s.activity],
    }));
  }, []);

  const setApiBase = useCallback((base: string) => {
    setState((s) => ({ ...s, apiBase: base.replace(/\/$/, '') }));
  }, []);

  const syncFromApi = useCallback(async () => {
    const base = stateRef.current.apiBase;
    if (!base) return { ok: false, message: 'Add a backend URL first, e.g. http://localhost:9091' };
    try {
      const [assetsRes, willsRes, contactsRes] = await Promise.all([
        fetch(`${base}/api/v1/assets`),
        fetch(`${base}/api/v1/wills`),
        fetch(`${base}/api/v1/contacts`),
      ]);
      if (!assetsRes.ok || !willsRes.ok || !contactsRes.ok) throw new Error('Unexpected API response');
      const [rawAssets, rawWills, rawContacts] = await Promise.all([
        assetsRes.json(),
        willsRes.json(),
        contactsRes.json(),
      ]);
      const assets: Asset[] = (rawAssets ?? []).map((a: Record<string, unknown>) => ({
        id: String(a.id),
        name: String(a.name ?? ''),
        category: (a.category ?? 'other') as Asset['category'],
        platform: String(a.platform ?? ''),
        account: String(a.account ?? ''),
        password: String(a.encrypted_password ?? ''),
        url: String(a.url ?? ''),
        notes: String(a.notes ?? ''),
        importance: Number(a.importance ?? 3),
        createdAt: String(a.created_at ?? new Date().toISOString()),
      }));
      const wills: Will[] = (rawWills ?? []).map((w: Record<string, unknown>) => ({
        id: String(w.id),
        title: String(w.title ?? ''),
        message: String(w.message ?? ''),
        inactiveDays: Number(w.inactive_days ?? 30),
        status: (w.status ?? 'draft') as Will['status'],
        lastActivityAt: String(w.last_activity_at ?? w.created_at ?? new Date().toISOString()),
        createdAt: String(w.created_at ?? new Date().toISOString()),
        assetIds: [],
        contactIds: [],
      }));
      const contacts: Contact[] = (rawContacts ?? []).map((c: Record<string, unknown>) => ({
        id: String(c.id),
        name: String(c.name ?? ''),
        relationship: String(c.relationship ?? ''),
        email: String(c.email ?? ''),
        phone: String(c.phone ?? ''),
        message: String(c.message ?? ''),
        isPrimary: String(c.is_primary ?? 'false') === 'true',
        createdAt: String(c.created_at ?? new Date().toISOString()),
      }));
      setState((s) => ({
        ...s,
        assets,
        wills,
        contacts,
        activity: [log(`Synced from backend: ${assets.length} assets / ${wills.length} wills`, 'system'), ...s.activity],
      }));
      return { ok: true, message: `Synced: ${assets.length} assets, ${wills.length} wills, ${contacts.length} trustees` };
    } catch (err) {
      return { ok: false, message: `Sync failed: ${(err as Error).message}` };
    }
  }, []);

  const resetDemo = useCallback(() => setState(clone(seedState)), []);

  const exportJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(stateRef.current, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `relife-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      state,
      saveProfile,
      saveAsset,
      removeAsset,
      saveWill,
      removeWill,
      saveContact,
      removeContact,
      checkIn,
      setApiBase,
      syncFromApi,
      resetDemo,
      exportJson,
    }),
    [
      state,
      saveProfile,
      saveAsset,
      removeAsset,
      saveWill,
      removeWill,
      saveContact,
      removeContact,
      checkIn,
      setApiBase,
      syncFromApi,
      resetDemo,
      exportJson,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
