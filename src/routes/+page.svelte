<script lang="ts">
    import StatsTab from "$lib/StatsTab.svelte";
    import CameraTab from "$lib/CameraTab.svelte";
    import { RaspiClient } from "$lib/raspi_rest_client";
    const API_ROOT = "http://localhost:5000/"
    const raspiClient = new RaspiClient(API_ROOT)
    
    let activeTab = $state("stats") // "stats" or "camera"
</script>

<div class="dashboard-card">
    <h1>Raspi Dashboard Client Svelte</h1>
    <h2>http://localhost:5173</h2>
    <div class="tab-nav">
        <button
            class:active={activeTab === "stats"}
            onclick={() => activeTab = "stats"}>
            Stats    
        </button>
        <button
            class:active={activeTab === "camera"}
            onclick={() => activeTab = "camera"}>
            Camera    
        </button>
    </div>
    {#if activeTab === "stats"}
        <StatsTab raspiClient={raspiClient}/>
    {:else if activeTab === "camera"}
        <CameraTab raspiClient={raspiClient}/>
    {/if}    
</div>

<style>
.dashboard-card {
    width: 90%;
    min-height: 600px;
    background-color: #1e1e1e;
    padding: 2rem;
    border-radius: 15px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    text-align: center;
    border: 1px solid #333;
    display: flex; /* Turn card into a flex container */
    flex-direction: column; /* Stack children vertically */
}

/* Tab Navigation Styling */
.tab-nav {
    margin-bottom: 10px;
}

.tab-nav button {
    background: none;
    border: none;
    color: #888;
    padding: 10px 20px;
    font-size: 1.1em;
    cursor: pointer;
    transition: 0.3s;
}

.tab-nav button.active {
    color: #00ccff;
    border-bottom: 2px solid #00ccff;
}
</style>