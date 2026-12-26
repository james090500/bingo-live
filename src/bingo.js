export const TOTAL_NUMBERS = 90
export const numbers = Array.from(
    { length: TOTAL_NUMBERS },
    (_, index) => index + 1,
)
export const numberColumns = Array.from({ length: 9 }, (_, column) =>
    numbers.filter((number) => Math.min(Math.floor(number / 10), 8) === column),
)
const STORAGE_KEY = 'bingo-live.game.v1'

export function nextNumber(called, random = Math.random) {
    const previous = new Set(called)
    const remaining = numbers.filter((number) => !previous.has(number))
    if (!remaining.length) return null
    return remaining[Math.floor(random() * remaining.length)]
}

export function restoreGame(storage) {
    try {
        const saved = JSON.parse(storage.getItem(STORAGE_KEY))
        if (!Array.isArray(saved)) return []
        if (
            saved.some(
                (number) =>
                    !Number.isInteger(number) ||
                    number < 1 ||
                    number > TOTAL_NUMBERS,
            )
        ) {
            return []
        }
        return [...new Set(saved)]
    } catch {
        return []
    }
}

export function saveGame(storage, called) {
    try {
        storage.setItem(STORAGE_KEY, JSON.stringify(called))
    } catch {
        // The game can still run when browser storage is unavailable.
    }
}
