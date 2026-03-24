import {SelectedTrackResult} from "../types/models/SelectedTrackResult";

export class TrackUtils {

    static getTracks(): SelectedTrackResult {
        const selectedTracks = document.querySelectorAll("div[role='row'][aria-selected='true'] .main-trackList-trackListRow")

        const result: SelectedTrackResult = {
            tracks: [],
            failed: 0
        }

        selectedTracks.forEach((track) => {
            const url = this.getUrlFromElement(track)

            if (url) result.tracks.push({uri: url})
            else result.failed++
        })

        return result
    }

    /*
    * Credits to spicetify-dj-info for retrieving the track URI from the React component tree.
    * https://github.com/L3-N0X/spicetify-dj-info/blob/main/src/utils/track.mjs
    * */
    static getUrlFromElement(trackElement: Element): string | null {
        const values = Object.values(trackElement)
        const reactProps = values.find((v) => v?.pendingProps || v?.memoizedProps)

        const props = reactProps?.pendingProps || reactProps?.memoizedProps
        if (!props) return this.findUriInElement(trackElement)

        const specificUri =
            props.children?.[0]?.props?.children?.props?.uri ||
            props.children?.[0]?.props?.children?.props?.children?.props?.uri ||
            props.children?.[0]?.props?.children?.[0]?.props?.uri ||
            props.children?.props?.value?.item?.uri ||
            props.value?.item?.uri

        if (typeof specificUri === 'string' && specificUri.includes('spotify:track:')) return specificUri
        return this.findUriInElement(trackElement)
    }

    static findUriInElement(element: any, depth = 0): string | null {
        if (depth > 15) return null

        if (typeof element.uri === 'string' && element.uri.includes('spotify:track:')) return element.uri
        if (typeof element.item?.uri === 'string' && element.item.uri.includes('spotify:track:')) return element.item.uri

        const children = element.children || element.props?.children

        if (children) {
            if (Array.isArray(children)) {
                for (const child of children) {
                    const result = this.findUriInElement(child.props || child, depth + 1)
                    if (result) return result
                }
            } else {
                const result = this.findUriInElement(children, depth + 1)
                if (result) return result
            }
        }

        if (element.props && element.props !== element) {
            const result = this.findUriInElement(element.props, depth + 1)
            if (result) return result
        }

        return null
    }
}