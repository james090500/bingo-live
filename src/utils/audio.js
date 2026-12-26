export function createSounds(base, AudioClass = Audio) {
    const sounds = {
        select: new AudioClass(`${base}sounds/select.wav`),
        claim: new AudioClass(`${base}sounds/claim.wav`),
    }

    for (const sound of Object.values(sounds)) {
        sound.preload = 'auto'
        sound.volume = 0.8
    }
    return sounds
}

export function stopSounds(sounds) {
    for (const sound of Object.values(sounds)) {
        sound.pause()
        sound.currentTime = 0
    }
}

export function playSound(sounds, name) {
    stopSounds(sounds)
    const sound = sounds[name]
    if (!sound) return

    // Playback originates from a click, so browsers can allow audio.
    sound.play().catch(() => {})
}
