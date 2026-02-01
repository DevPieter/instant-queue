import {PageUri} from "../types/models/PageUri";
import {TrackIndex} from "../types/models/TrackIndex";

export class UiUtils {

    static getCurrentPageUri(): PageUri | null {
        const location = Spicetify.Platform.History.location
        if (!location) return null

        const pathMatch = location.pathname.match(/\/(playlist|album|artist)\/(\w+)/)
        if (!pathMatch) return null

        const type = pathMatch[1] as "playlist" | "album" | "artist"
        const id = pathMatch[2]
        const spotifyUri = `spotify:${type}:${id}`

        return {type, id, spotifyUri}
    }

    static getSelectedTracks(): TrackIndex[] {
        const selectedTracks = document.querySelectorAll("div[role='row'][aria-selected='true'] .main-trackList-trackListRow")
        const indices: TrackIndex[] = []

        selectedTracks.forEach((track) => {
            const rowIndex = track.closest("div[role='row']")?.getAttribute("aria-rowindex")
            if (!rowIndex) return

            const index = parseInt(rowIndex) - 2
            const title = track.querySelector(".main-trackList-rowSectionStart .encore-text-body-medium[dir='auto']")?.textContent?.trim() || null

            // Artist is not always available, todo - check if needed later
            // const artist = track.querySelector(".main-trackList-rowSectionStart a[href^='/artist/']")?.textContent?.trim() || null

            indices.push({rowIndex, index, title})
        });


        return indices
    }
}