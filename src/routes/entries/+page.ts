import type { PageLoad } from "./$types";
import { fetchEntries } from "$lib/api";

export const load: PageLoad = async ({ fetch }) => {
  const entries = await fetchEntries(fetch);
  return { entries };
};
