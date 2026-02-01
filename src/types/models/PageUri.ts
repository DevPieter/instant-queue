export type PageUri = {
    type: "playlist" | "album" | "artist",
    id: string,
    spotifyUri: string
}