/**
 * Hashes a string, to make a React key for a list item that has no id. Taken
 * from https://stackoverflow.com/questions/7616461/generate-a-hash-from-string-in-javascript
 * @param str The text to hash.
 * @returns A 32-bit whole number, the same every time for the same text.
 */
export function getStringHashCode(str: string): number {
    return str.split('').reduce(
        (prevHash, currVal) =>
            // eslint-disable-next-line no-bitwise -- the hash relies on 32-bit integer math
            ((prevHash << 5) - prevHash + currVal.charCodeAt(0)) | 0,
        0,
    );
}
