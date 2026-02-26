import type { Entry, NewEntry } from "$lib/types";

const base = "/api";

export async function fetchEntries(fetchFn: typeof fetch): Promise<Entry[]> {
  const res = await fetchFn(`${base}/entries`);
  if (!res.ok) throw new Error(`Failed to fetch entries: ${res.status}`);
  return res.json();
}

export async function fetchEntry(
  fetchFn: typeof fetch,
  id: string,
): Promise<Entry> {
  const res = await fetchFn(`${base}/entries/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch entry ${id}: ${res.status}`);
  return res.json();
}

export async function fetchEntryContact(
  fetchFn: typeof fetch,
  id: string,
): Promise<{ email: string }> {
  const res = await fetchFn(`${base}/entries/${id}/contact`);
  if (!res.ok)
    throw new Error(`Failed to fetch contact for entry ${id}: ${res.status}`);
  return res.json();
}

export async function createEntry(
  fetchFn: typeof fetch,
  payload: NewEntry,
): Promise<Entry> {
  const res = await fetchFn(`${base}/entries`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const msg = await res.text().catch(() => "");
    throw new Error(`Failed to create entry: ${res.status} ${msg}`);
  }
  return res.json();
}
