<script lang="ts">
    import AppSidebar from "$lib/components/AppSidebar.svelte";
</script>

<!-- Full viewport, no body scroll -->
<div class="flex h-dvh overflow-hidden">
    <!-- Sidebar fixed within the layout -->
    <AppSidebar />

    <!-- Only this column scrolls -->
    <div class="flex-1 overflow-y-auto">
        <slot />
    </div>
</div>
