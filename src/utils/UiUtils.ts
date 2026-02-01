import {PageUri} from "../types/models/PageUri";
import {TrackIndex} from "../types/models/TrackIndex";

export class UiUtils {

    static getCurrentPageUri(): PageUri | null {
        const mainElement = document.querySelector("main")
        const sectionElement = mainElement?.querySelector("section[data-test-uri]")

        const uri = sectionElement?.getAttribute("data-test-uri")
        if (!uri) return null

        const playlistMatch = uri.match(/spotify:playlist:(\w+)/)
        if (playlistMatch) return {type: "playlist", id: playlistMatch[1], spotifyUri: uri}

        const artistMatch = uri.match(/spotify:artist:(\w+)/)
        if (artistMatch) return {type: "artist", id: artistMatch[1], spotifyUri: uri}

        return null
    }

    static getSelectedTracks(): TrackIndex[] {
        const selectedTracks = document.querySelectorAll("div[role='row'][aria-selected='true'] .main-trackList-trackListRow")
        const indices: TrackIndex[] = []

        selectedTracks.forEach((track) => {
            const row = track.closest("div[role='row']")

            const rowIndex = row?.getAttribute("aria-rowindex")
            if (!rowIndex) return

            // For some reason, the aria-rowindex starts at 2 for the first track
            const actualIndex = rowIndex ? parseInt(rowIndex) - 2 : -1

            indices.push({rowIndex, actualIndex})
        })

        return indices
    }
}