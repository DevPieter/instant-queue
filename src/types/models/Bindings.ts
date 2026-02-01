export type Bindings = {
    [key: string]: { callback: (event: KeyboardEvent) => void | Promise<void> }
}