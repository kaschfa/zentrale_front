<script lang="ts">
    import "./layout.css";
    import {
        SidebarProvider,
        Sidebar,
        SidebarContent,
        SidebarHeader,
        SidebarFooter,
    } from "$lib/components/ui/sidebar";

    import { buttonVariants } from "$lib/components/ui/button";

    let { children } = $props();
</script>

{@render children()}
