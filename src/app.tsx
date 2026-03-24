import ContextTrack = Spicetify.ContextTrack;
import {Bindings} from "./types/models/Bindings";
import {TrackUtils} from "./utils/TrackUtils";

async function main() {

    while (!Spicetify?.Mousetrap) {
        await new Promise(resolve => setTimeout(resolve, 100));
    }

    const binds: Bindings = {
        "alt+q": {
            callback: async () => {
                const result = TrackUtils.getTracks()

                if (result.tracks.length === 0) {
                    Spicetify.showNotification("No tracks selected.", true, 1000)
                    return
                }

                const tracksToQueue: ContextTrack[] = result.tracks.map(track => ({
                    uri: track.uri
                }))

                await Spicetify.addToQueue(tracksToQueue)

                const s = tracksToQueue.length > 1 ? "s" : ""
                Spicetify.showNotification(`Added ${tracksToQueue.length} track${s} to the queue.`, false, 2000)

                if (result.failed > 0) {
                    const fs = result.failed > 1 ? "s" : ""
                    Spicetify.showNotification(`Failed to add ${result.failed} track${fs} to the queue.`, true, 2000)
                }
            }
        }
    }

    for (const [key, {callback}] of Object.entries(binds)) {
        Spicetify.Mousetrap.bind(key, (event: KeyboardEvent) => {
            event.preventDefault()
            callback(event)
        })
    }
}

export default main