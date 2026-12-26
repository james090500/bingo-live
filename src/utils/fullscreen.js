export function isFullscreen(doc) {
    return Boolean(doc.fullscreenElement || doc.webkitFullscreenElement)
}

export function supportsFullscreen(doc) {
    const root = doc.documentElement
    const standard = doc.fullscreenEnabled !== false &&
        typeof root.requestFullscreen === 'function'
    const webkit = doc.webkitFullscreenEnabled !== false &&
        typeof root.webkitRequestFullscreen === 'function'
    return standard || webkit
}

export async function toggleFullscreen(doc) {
    if (isFullscreen(doc)) {
        const exit = doc.exitFullscreen || doc.webkitExitFullscreen
        if (typeof exit !== 'function') throw new Error('Fullscreen is unavailable')
        await exit.call(doc)
        return
    }

    const root = doc.documentElement
    const request = doc.fullscreenEnabled !== false && root.requestFullscreen
        ? root.requestFullscreen
        : root.webkitRequestFullscreen

    if (typeof request !== 'function' || !supportsFullscreen(doc)) {
        throw new Error('Fullscreen is unavailable')
    }

    await request.call(root)
}
