import ContextTrack = Spicetify.ContextTrack;
import {Bindings} from "./types/models/Bindings";
import {TrackLookupResult} from "./types/models/TrackLookupResult";
import {UiUtils} from "./utils/UiUtils";
import {TrackUtils} from "./utils/TrackUtils";

async function main() {

    while (!Spicetify?.Mousetrap) {
        await new Promise(resolve => setTimeout(resolve, 100));
    }

    const binds: Bindings = {
        "alt+q": {
            callback: async () => {
                const currentUri = UiUtils.getCurrentPageUri()
                if (!currentUri) {
                    Spicetify.showNotification("Not on a supported page.", true, 1000)
                    return
                }

                const selectedTracks = UiUtils.getSelectedTracks()
                if (selectedTracks.length === 0) {
                    Spicetify.showNotification("No tracks selected.", true, 1000)
                    return
                }

                const tracksToQueue: ContextTrack[] = []

                for (const trackIndex of selectedTracks) {
                    const track: TrackLookupResult = await TrackUtils.getTrackFromPage(currentUri, trackIndex)

                    if (!track.isSuccess) {
                        Spicetify.showNotification(`Error fetching track at index ${trackIndex.actualIndex}: ${track?.error || "Unknown error"}`, true, 5000)
                        continue
                    }

                    tracksToQueue.push({uri: track.track!.uri})
                }

                if (tracksToQueue.length < 1) return
                await Spicetify.addToQueue(tracksToQueue)

                const s = tracksToQueue.length > 1 ? "s" : ""
                Spicetify.showNotification(`Added ${tracksToQueue.length} track${s} to the queue.`, false, 2000)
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