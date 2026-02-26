<script lang="ts">
    import type { Entry } from "$lib/types";
    import {
        Card,
        CardContent,
        CardHeader,
        CardTitle,
    } from "$lib/components/ui/card";
    import { Button } from "$lib/components/ui/button";
    import { Badge } from "$lib/components/ui/badge";
    import {
        Dialog,
        DialogContent,
        DialogDescription,
        DialogFooter,
        DialogHeader,
        DialogTitle,
        DialogTrigger,
    } from "$lib/components/ui/dialog";

    let { data }: { data: { entry: Entry } } = $props();
    const e = data.entry;
</script>

<main class="p-6">
    <div class="mx-auto max-w-3xl space-y-4">
        <Card class="border-slate-800 bg-slate-900/30">
            <CardHeader>
                <CardTitle class="text-slate-50">{e.titel}</CardTitle>
            </CardHeader>
            <CardContent class="space-y-4">
                <div class="flex flex-wrap gap-3">
                    <div
                        class="rounded-xl border border-slate-800 bg-slate-950/30 px-4 py-3 text-sm"
                    >
                        <div class="text-xs text-slate-400">Sitzplätze</div>
                        <div class="mt-1 font-semibold text-slate-100">
                            {e.sitzplaetze}
                        </div>
                    </div>

                    <div
                        class="rounded-xl border border-slate-800 bg-slate-950/30 px-4 py-3 text-sm"
                    >
                        <div class="text-xs text-slate-400">Typ</div>
                        <div class="mt-1">
                            <Badge
                                class="border-slate-700 bg-slate-950/40 text-slate-200"
                                >{e.typ}</Badge
                            >
                        </div>
                    </div>
                </div>

                <div
                    class="rounded-xl border border-slate-800 bg-slate-950/30 p-4"
                >
                    <div class="text-xs text-slate-400">Nachricht</div>
                    <p class="mt-2 whitespace-pre-wrap text-sm text-slate-200">
                        {e.nachricht}
                    </p>
                </div>

                <div class="flex justify-end">
                    <Dialog>
                        <DialogTrigger>
                            <Button
                                class="bg-slate-800 text-slate-100 hover:bg-slate-700"
                            >
                                View contact
                            </Button>
                        </DialogTrigger>
                        <DialogContent
                            class="border-slate-800 bg-slate-950 text-slate-100"
                        >
                            <DialogHeader>
                                <DialogTitle>Contact (placeholder)</DialogTitle>
                                <DialogDescription class="text-slate-300">
                                    Later: fetch from <code
                                        class="text-slate-200"
                                        >GET /entries/{e.id}/contact</code
                                    >.
                                </DialogDescription>
                            </DialogHeader>
                            <div
                                class="rounded-lg border border-slate-800 bg-slate-900/30 p-3 text-sm"
                            >
                                placeholder.user@example.com
                            </div>
                            <DialogFooter>
                                <Button
                                    variant="secondary"
                                    class="bg-slate-800 text-slate-100 hover:bg-slate-700"
                                    >Close</Button
                                >
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </CardContent>
        </Card>
    </div>
</main>
