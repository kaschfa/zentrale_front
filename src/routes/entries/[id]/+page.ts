import type { PageLoad } from "./$types";
import { fetchEntry } from "$lib/api";

export const load: PageLoad = async ({ fetch, params }) => {
  const entry = await fetchEntry(fetch, params.id);
  return { entry };
};
