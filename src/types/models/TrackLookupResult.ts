import {Track} from "./Track";

export type TrackLookupResult = {
    isSuccess: boolean,
    error: string | null,
    track: Track | null
}