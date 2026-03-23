// Encoding data into a URL-safe Base64 string
export function encodeBouquet(bouquet) {
    try {
        const jsonString = JSON.stringify(bouquet);
        const uriEncoded = encodeURIComponent(jsonString);
        return btoa(uriEncoded);
    } catch (err) {
        console.error('Error encoding bouquet', err);
        return null;
    }
}

// Decoding the URL-safe Base64 string back into an object
export function decodeBouquet(encoded) {
    try {
        const decodedStr = atob(encoded);
        const uriDecoded = decodeURIComponent(decodedStr);
        return JSON.parse(uriDecoded);
    } catch (err) {
        console.error('Error decoding bouquet', err);
        return null;
    }
}

// Create the full shareable URL
export function createShareLink(bouquet) {
    const encoded = encodeBouquet(bouquet);
    return `${window.location.origin}/bouquet/${encoded}`;
}
