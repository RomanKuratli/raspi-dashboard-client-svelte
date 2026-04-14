<script lang="ts">
    import { type StatEntry } from "$lib/raspi_rest_client";
    import { onMount } from 'svelte';
    import { Chart } from "chart.js/auto"
    let { raspiClient } = $props()
    
    let chart: Chart | undefined
    let chartCanvas: HTMLCanvasElement | undefined = $state()

    let history  = $state<StatEntry[]>(
        [
            {
                temp: 0, 
                ram: 0, 
                throttled: "0x0", 
                timestamp: "", 
                temp_status: "ok", 
                ram_status: "ok"
            }
        ]
    )
    let latest = $derived<StatEntry>(history[history.length - 1])
    let optimal = $derived<boolean>(latest.throttled == "0x0")

    async function updateData() {
        history = await raspiClient.getStateHistory()
        updateChart()
    }

    function updateChart() {
        if (!chart) return;
        chart.data.labels = history.map(d => d.timestamp)
        chart.data.datasets[0].data = history.map(d => d.temp)
        chart.data.datasets[1].data = history.map(d => d.ram)
        chart.update("none")
    }

    onMount(() => {
        if (!chartCanvas) return
        
        chart = new Chart(chartCanvas, {
            type: "line",
            data: { 
                labels: [],
                datasets: [
                    { label: "CPU", data: [], borderColor: '#ff4d4d' }, 
                    { label: "RAM", data: [], borderColor: '#00ccff' }
                ]
            },
            options: { responsive: true, maintainAspectRatio: false }
        })

        const interval = setInterval(updateData, 2000)
        return () => clearInterval(interval)
    })
</script>

<div id="stats-content" class="tab-content">
    <div class="stats-container">
        <div class="stat-box temp-{latest.temp_status}">
            <h3>CPU Temperature</h3>
            <p>{latest.temp}°C</p>
        </div>

        <div class="stat-box temp-{latest.ram_status}">
            <h3>RAM Usage</h3>
            <p>{latest.ram}%</p>
        </div>

        <div class="stat-box" style="color: {optimal ? '#00ff88' : '#ff9f43'}">
            <h3>System Health</h3>
            <p>{optimal ? "💚 Optimal" : "⚠️ Throttling: " + latest.throttled}</p>
        </div>
    </div>
    <div class="chart-container">
        <canvas bind:this={chartCanvas}></canvas>
    </div>
</div>

<style>
    /* Horizontal alignment for the boxes */
.stats-container {
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap; /* Wraps to next line on small phone screens */
    gap: 20px;
}

.stat-box {
    flex: 1; /* Makes boxes expand to fill space equally */
    min-width: 250px;
    padding: 15px;
    background: #252525;
    border-radius: 10px;
    border-bottom: 4px solid #333; /* Bottom accent */
}

.temp-ok { border-bottom-color: #00ff88; color: #00ff88; }
.temp-warn { border-bottom-color: #ff9f43; color: #ff9f43; }
.temp-hot { border-bottom-color: #ff4d4d; color: #ff4d4d; }

.chart-container {
    position: relative;
    height:300px;
    width:100%;
    margin-top: 20px;
}
</style>