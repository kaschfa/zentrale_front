<script lang="ts">
    import Navbar from "$lib/components/Navbar.svelte";
    import {
        Card,
        CardContent,
        CardHeader,
        CardTitle,
    } from "$lib/components/ui/card";
    import {
        Carousel,
        CarouselContent,
        CarouselItem,
        CarouselNext,
        CarouselPrevious,
    } from "$lib/components/ui/carousel";
</script>

<Navbar />

<main class="px-4 py-6">
    <section class="mb-6">
        <h1 class="text-3xl font-bold tracking-tight text-black-500">
            Mitfahrzentrale
        </h1>
        <p class="mt-2 max-w-2xl text-black-500">
            Find rides, offer seats, and connect with classmates — fast and
            simple.
        </p>
    </section>

    <!-- ~30% height carousel -->
    <section
        class="relative mb-6 h-[30dvh] min-h-56 rounded-2xl border border-slate-800 bg-slate-900/30 p-4"
    >
        <Carousel class="h-full">
            <CarouselContent class="h-full">
                {#each Array.from({ length: 6 }) as _, i}
                    <CarouselItem
                        class="h-full basis-full md:basis-1/2 lg:basis-1/3"
                    >
                        <Card class="h-full border-slate-800 bg-slate-950/40">
                            <CardHeader>
                                <CardTitle class="text-slate-50"
                                    >Feature {i + 1}</CardTitle
                                >
                            </CardHeader>
                            <CardContent
                                class="flex h-[calc(100%-4rem)] flex-col gap-3"
                            >
                                <div
                                    class="aspect-video w-full rounded-xl border border-slate-800 bg-slate-900/60"
                                />
                                <p class="text-sm text-slate-300">
                                    Placeholder text for a short marketing
                                    message that explains why this rocks.
                                </p>
                            </CardContent>
                        </Card>
                    </CarouselItem>
                {/each}
            </CarouselContent>

            <CarouselPrevious class="left-2" />
            <CarouselNext class="right-2" />
        </Carousel>
    </section>

    <section class="rounded-2xl border border-slate-800 bg-slate-900/30 p-6">
        <h2 class="text-xl font-semibold text-slate-50">What is this?</h2>
        <p class="mt-3 text-slate-300">
            Placeholder text block. Explain the idea, how to use it, and the
            value proposition. Add some onboarding steps, safety notes, or “how
            it works”.
        </p>
        <p class="mt-3 text-slate-300">
            More placeholder copy. Keep it friendly, short, and convincing.
        </p>
    </section>
</main>
