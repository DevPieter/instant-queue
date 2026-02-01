import {TrackIndex} from "../types/models/TrackIndex";
import {TrackLookupResult} from "../types/models/TrackLookupResult";
import {PageUri} from "../types/models/PageUri";

export class TrackUtils {

    static async getTrackFromPage(page: PageUri, trackIndex: TrackIndex): Promise<TrackLookupResult> {
        if (trackIndex.actualIndex < 0) return {
            isSuccess: false,
            error: "Invalid track index",
            track: null
        }

        if (page.type === "playlist") return await this.getTrackFromPlaylist(page.spotifyUri, trackIndex)
        if (page.type === "artist") return await this.getTrackFromArtist(page.spotifyUri, trackIndex)

        return {
            isSuccess: false,
            error: "Unsupported page type",
            track: null
        }
    }

    static async getTrackFromPlaylist(spotifyUri: string, trackIndex: TrackIndex): Promise<TrackLookupResult> {
        const contents = await Spicetify.Platform.PlaylistAPI.getContents(spotifyUri)
        if (!contents?.items) return {
            isSuccess: false,
            error: "Could not fetch playlist contents",
            track: null
        }

        const track = contents.items[trackIndex.actualIndex]
        if (!track) return {
            isSuccess: false,
            error: `No track found at index ${trackIndex.actualIndex}`,
            track: null
        }

        return {
            isSuccess: true,
            error: null,
            track: track
        }
    }

    static async getTrackFromArtist(spotifyUri: string, trackIndex: TrackIndex): Promise<TrackLookupResult> {
        return {
            isSuccess: false,
            error: "Adding tracks from artist pages is not yet implemented.",
            track: null
        }
    }
}