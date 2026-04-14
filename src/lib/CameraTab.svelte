<script lang="ts">
    import { onMount } from 'svelte';
    import { type CamStatusResponse, type TakeSnapshotResponse } from "$lib/raspi_rest_client";
    import { showToast } from './toastlib.svelte';
    let { raspiClient } = $props()
    let preview = $state<string|undefined>(undefined)
    let cameraActive = $state(false)
    $inspect(cameraActive)

    onMount(async () => {
        const resp: CamStatusResponse = await raspiClient.getCamStatus()
        cameraActive = resp.active
    })

    function flipFrame() {
        raspiClient.flipFrame()
    }

    async function takeSnapshot() {
        try {
            const resp: TakeSnapshotResponse = await raspiClient.takeSnapshot()
            if (resp.status === "success") {
                preview = raspiClient.getSnapshotPath(resp.filename)
                showToast(`Successfully saved screenshot: ${resp.filename}`)
            } else {
                showToast("Error saving screenshot", "error")
            }
        } catch (error) {
            showToast("Network error", "error")
        }
    }
</script>

<div id="camera-content" class="tab-content">
    <div class="camera-container">
        {#if cameraActive}
            <img id="videoFeed" alt="Video Feed" src="{raspiClient.getVideoFeedSrc()}">

            <div class="controls">
                <button class="action-btn btn-flip" onclick={flipFrame}>🔄 Flip View</button>
                <button class="action-btn btn-snapshot" onclick={takeSnapshot}>📸 Take Snapshot</button>
            </div>
            <div id="snapshot-feedback"></div>
            
            <div id="gallery">
                <h4>Latest Snapshot:</h4>
                {#if preview}
                <img id="latest-snap-preview" src={preview} alt="last snapshot">
                {:else}
                <p>No snapshots taken during this session</p>
                {/if}
            </div>
        {:else}
            <div id="cam-error">
                <h3>📷 Camera Offline</h3>
                <p>Please check the physical connection to the Raspberry Pi.</p>
            </div>
        {/if}
    </div>
</div>

<style>
    #videoFeed {
        width: 80%; 
        border-radius: 15px; 
        color:#aaa;
    }

    #snapshot-feedback {
        margin-top: 10px; 
        font-weight: bold;
    }

    #gallery {
        margin-top: 20px;
    }

    #latest-snap-preview {
        width: 200px; 
        border: 2px solid #00ccff; 
        border-radius: 10px;
    }

    #cam-error {
        padding: 40px; 
        color: #ff4d4d;
    }
</style>