import {TrackIndex} from "../types/models/TrackIndex";
import {TrackLookupResult} from "../types/models/TrackLookupResult";
import {PageUri} from "../types/models/PageUri";

export class TrackUtils {

    static async getTrackFromPage(page: PageUri, trackIndex: TrackIndex): Promise<TrackLookupResult> {
        if (trackIndex.index < 0) return {
            isSuccess: false,
            error: "Invalid track index",
            track: null
        }

        if (page.type === "playlist") return await this.getTrackFromPlaylist(page.spotifyUri, trackIndex)
        // if (page.type === "album") return await this.getTrackFromPlaylist(page.spotifyUri, trackIndex)
        // if (page.type === "artist") return await this.getTrackFromArtist(page.spotifyUri, trackIndex)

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

        const track = contents.items[trackIndex.index]
        if (!track) return {
            isSuccess: false,
            error: `No track found at index ${trackIndex.index}`,
            track: null
        }

        return {
            isSuccess: true,
            error: null,
            track: track
        }
    }

    static async getTrackFromAlbum(spotifyUri: string, trackIndex: TrackIndex): Promise<TrackLookupResult> {

        // {
        //   "data": {
        //     "albumUnion": {
        //         "__typename": "Album",
        //             "name": "age tape 0",
        //             "tracksV2": {
        //             "items": [
        //                 {
        //                     "track": {
        //                         "uri": "spotify:track:5nGQJMZh2RUEjSFLKPNCQ5"
        //                     }
        //                 },
        //                 {
        //                     "track": {
        //                         "uri": "spotify:track:2NJefEQeqDKUdyiy38GFoV"
        //                     }
        //                 },
        //                 {
        //                     "track": {
        //                         "uri": "spotify:track:4oFx6ltGVdlf4Hm9mDovhA"
        //                     }
        //                 },
        //                 {
        //                     "track": {
        //                         "uri": "spotify:track:4lUqyHwKLKbN6ipqT3kXtS"
        //                     }
        //                 },
        //                 {
        //                     "track": {
        //                         "uri": "spotify:track:5U4mWP1gLLwzR3ceTCmoXo"
        //                     }
        //                 }
        //             ],
        //                 "pagingInfo": {
        //                 "nextOffset": 5
        //             }
        //         }
        //     }
        // }
        // }

        const index = trackIndex.index
        const title = trackIndex.title

        const {queryAlbumTracks} = Spicetify.GraphQL.Definitions
        await Spicetify.GraphQL.Request(
            queryAlbumTracks,
            {
                // uri: "spotify:album:3wNkf6SHSN19bVxWCNC3Lu",
                uri: spotifyUri,
                locale: "en",
                limit: 5,
                offset: 0,
                searchTerm: title
            },
            {
                persistCache: true
            }
        )

        return {
            isSuccess: false,
            error: "Adding tracks from album pages is not yet implemented.",
            track: null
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