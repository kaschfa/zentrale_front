import { fail, redirect } from "@sveltejs/kit";
import type { Actions } from "./$types";
import { PUBLIC_API_BASE_URL } from "$env/static/public";

export const actions: Actions = {
  default: async ({ request, fetch }) => {
    const form = await request.formData();

    const titel = String(form.get("titel") ?? "").trim();
    const nachricht = String(form.get("nachricht") ?? "").trim();
    const typ = String(form.get("typ") ?? "Anfrage");
    const sitzplaetze = Number(form.get("sitzplaetze") ?? 0);

    if (!titel || !nachricht) {
      return fail(400, { message: "Titel and Nachricht are required." });
    }

    const res = await fetch(`${PUBLIC_API_BASE_URL}/entries`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ titel, nachricht, typ, sitzplaetze }),
    });

    if (!res.ok) {
      const msg = await res.text().catch(() => "");
      return fail(res.status, { message: msg || `Failed: ${res.status}` });
    }

    const created = await res.json();
    throw redirect(303, `/entries/${created.id}`);
  },
};
