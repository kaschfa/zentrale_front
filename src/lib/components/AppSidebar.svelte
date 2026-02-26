<script lang="ts">
    import { Button } from "$lib/components/ui/button";
    import { Separator } from "$lib/components/ui/separator";
</script>

<aside class="h-dvh w-72 shrink-0 border-r border-slate-800/70 bg-slate-950/60">
    <div class="flex h-full flex-col">
        <div class="p-4">
            <div class="rounded-xl border border-slate-800 bg-slate-900/40 p-3">
                <div class="text-xs text-slate-400">Signed in as</div>
                <div class="mt-1 truncate text-sm font-semibold text-slate-100">
                    Placeholder User
                </div>
            </div>
        </div>

        <Separator class="bg-slate-800/70" />

        <nav class="flex flex-1 flex-col gap-1 p-4">
            <a
                class="rounded-md px-3 py-2 text-sm text-slate-200 hover:bg-slate-900"
                href="/entries">Entries</a
            >
            <a
                class="rounded-md px-3 py-2 text-sm text-slate-200 hover:bg-slate-900"
                href="/entries/new">Create Entry</a
            >
        </nav>

        <div class="p-4">
            <Button
                variant="secondary"
                class="w-full bg-slate-800 text-slate-100 hover:bg-slate-700"
            >
                Logout (placeholder)
            </Button>
        </div>
    </div>
</aside>
