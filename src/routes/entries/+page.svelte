<script lang="ts">
    import type { Entry } from "$lib/types";
    import {
        Card,
        CardContent,
        CardHeader,
        CardTitle,
    } from "$lib/components/ui/card";
    import { Badge } from "$lib/components/ui/badge";

    let { data }: { data: { entries: Entry[] } } = $props();
</script>

<main class="p-6">
    <div
        class="sticky top-0 z-20 -mx-6 mb-4 border-b border-white/70 bg-white/80 px-6 py-4 backdrop-blur"
    >
        <div class="flex items-end justify-between gap-3">
            <div>
                <h1 class="text-2xl font-semibold text-slate-700">Entries</h1>
                <p class="mt-1 text-sm text-slate-700">
                    Browse offers and requests.
                </p>
            </div>
            <a
                class="text-sm text-slate-700 hover:text-slate-900"
                href="/entries/new">+ Create</a
            >
        </div>
    </div>

    <div
        class="grid gap-3 [grid-template-columns:repeat(auto-fill,minmax(180px,1fr))] overflow-auto"
    >
        {#each data.entries as e (e.id)}
            <a href={`/entries/${e.id}`} class="block">
                <Card
                    class="aspect-square border-slate-800 bg-slate-950/60 hover:bg-slate-950/75 transition-colors"
                >
                    <CardHeader class="pb-2">
                        <CardTitle class="line-clamp-2 text-slate-50"
                            >{e.titel}</CardTitle
                        >
                    </CardHeader>

                    <CardContent class="flex h-full flex-col justify-end gap-2">
                        <div class="text-sm text-slate-300">
                            Sitzplätze: <span class="font-medium text-slate-100"
                                >{e.sitzplaetze}</span
                            >
                        </div>

                        <Badge
                            class="w-fit border-slate-700 bg-slate-950/50 text-slate-200"
                        >
                            {e.typ}
                        </Badge>
                    </CardContent>
                </Card>
            </a>
        {/each}
    </div>
</main>
