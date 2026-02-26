<script lang="ts">
    import {
        Card,
        CardContent,
        CardHeader,
        CardTitle,
    } from "$lib/components/ui/card";
    import { Button } from "$lib/components/ui/button";
    import { Input } from "$lib/components/ui/input";
    import { Label } from "$lib/components/ui/label";
    import { Textarea } from "$lib/components/ui/textarea";
    import {
        Select,
        SelectContent,
        SelectItem,
        SelectTrigger,
        SelectValue,
    } from "$lib/components/ui/select";
    import {
        Alert,
        AlertDescription,
        AlertTitle,
    } from "$lib/components/ui/alert";
    import { enhance } from "$app/forms";

    let { form }: { form: { message?: string } | null } = $props();
</script>

<main class="p-6">
    <div class="mx-auto max-w-3xl space-y-4">
        <Card class="border-slate-800 bg-slate-900/30">
            <CardHeader>
                <CardTitle class="text-slate-50">Create entry</CardTitle>
            </CardHeader>

            <CardContent class="space-y-4">
                {#if form?.message}
                    <Alert
                        class="border-slate-800 bg-slate-950/40 text-slate-100"
                    >
                        <AlertTitle>Could not create entry</AlertTitle>
                        <AlertDescription class="text-slate-300"
                            >{form.message}</AlertDescription
                        >
                    </Alert>
                {/if}

                <form method="POST" use:enhance class="space-y-4">
                    <div class="space-y-2">
                        <Label for="titel" class="text-slate-200">Titel</Label>
                        <Input
                            id="titel"
                            name="titel"
                            placeholder="e.g. Fahrt nach Berlin am Freitag"
                            class="border-slate-800 bg-slate-950/40 text-slate-100 placeholder:text-slate-500"
                            required
                        />
                    </div>

                    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div class="space-y-2">
                            <Label class="text-slate-200">Typ</Label>
                            <Select name="typ" defaultValue="Anfrage">
                                <SelectTrigger
                                    class="border-slate-800 bg-slate-950/40 text-slate-100"
                                >
                                    <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                                <SelectContent
                                    class="border-slate-800 bg-slate-950 text-slate-100"
                                >
                                    <SelectItem value="Anfrage"
                                        >Anfrage</SelectItem
                                    >
                                    <SelectItem value="Angebot"
                                        >Angebot</SelectItem
                                    >
                                </SelectContent>
                            </Select>
                        </div>

                        <div class="space-y-2">
                            <Label for="sitzplaetze" class="text-slate-200"
                                >Sitzplätze</Label
                            >
                            <Input
                                id="sitzplaetze"
                                name="sitzplaetze"
                                type="number"
                                min="0"
                                step="1"
                                value="0"
                                class="border-slate-800 bg-slate-950/40 text-slate-100"
                            />
                            <p class="text-xs text-slate-400">
                                For “Angebot”, your backend requires sitzplaetze
                                &gt; 0.
                            </p>
                        </div>
                    </div>

                    <div class="space-y-2">
                        <Label for="nachricht" class="text-slate-200"
                            >Nachricht</Label
                        >
                        <Textarea
                            id="nachricht"
                            name="nachricht"
                            rows={6}
                            placeholder="Describe the ride or request…"
                            class="border-slate-800 bg-slate-950/40 text-slate-100 placeholder:text-slate-500"
                            required
                        />
                    </div>

                    <div class="flex justify-end">
                        <Button
                            class="bg-slate-800 text-slate-100 hover:bg-slate-700"
                        >
                            Create
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    </div>
</main>
