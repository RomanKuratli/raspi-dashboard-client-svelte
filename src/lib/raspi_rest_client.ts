export interface StatEntry {
    temp: number
    ram: number
    throttled: string
    timestamp: string
    temp_status: string
    ram_status: string
}

export interface CamStatusResponse {
    active: boolean
}

export interface TakeSnapshotResponse {
    status: string
    filename: string
}

export class RaspiClient {
    private root: string

    constructor(root: string) {
        this.root = root;
    }

    public async getStateHistory(): Promise<StatEntry[]> {
        const resp = await fetch(`${this.root}/api/stats/history`)
        return await resp.json()
    }

    public async getCamStatus(): Promise<CamStatusResponse> {
        const resp = await fetch(`${this.root}/api/cam_status`)
        return await resp.json()
    }

    public getVideoFeedSrc(): string {
        return `${this.root}/video_feed`
    }

    public flipFrame() {
        fetch(`${this.root}/api/flip`, {method: "POST"})
    }

    public async takeSnapshot(): Promise<TakeSnapshotResponse> {
        const resp = await fetch(`${this.root}/api/snapshot`, {method: "POST"})
        return await resp.json()
    }

    public getSnapshotPath(filename: string): string {
        return `${this.root}/static/snapshots/${filename}`
    }
}