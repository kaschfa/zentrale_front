<script lang="ts">
    import { Button } from "$lib/components/ui/button";
</script>

<header
    class="sticky top-0 z-50 border-b border-slate-800/70 bg-slate-950/70 backdrop-blur"
>
    <div class="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        <nav class="flex items-center gap-2">
            <a
                class="rounded-md px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-900 hover:text-white"
                href="/">Home</a
            >
            <a
                class="rounded-md px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-900 hover:text-white"
                href="/about">About</a
            >
        </nav>

        <Button
            variant="secondary"
            class="bg-slate-800 text-slate-100 hover:bg-slate-700"
        >
            Login
        </Button>
    </div>
</header>
