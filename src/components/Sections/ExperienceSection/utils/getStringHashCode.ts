// Taken from https://stackoverflow.com/questions/7616461/generate-a-hash-from-string-in-javascript
export function getStringHashCode(str: string): number {
    return str.split('').reduce(
        (prevHash, currVal) =>
            // eslint-disable-next-line no-bitwise -- the hash relies on 32-bit integer math
            ((prevHash << 5) - prevHash + currVal.charCodeAt(0)) | 0,
        0,
    );
}
