import { describe, expect, test } from 'bun:test'
import { nextNumber, numbers, numberColumns, restoreGame, saveGame } from '../src/bingo.js'

describe('bingo', () => {
    test('groups the numbers into nine UK bingo columns', () => {
        expect(numberColumns.map((column) => [column[0], column.at(-1)])).toEqual([
            [1, 9], [10, 19], [20, 29], [30, 39], [40, 49],
            [50, 59], [60, 69], [70, 79], [80, 90],
        ])
        expect(numberColumns.flat()).toEqual(numbers)
    })

    test('draws all 90 numbers exactly once', () => {
        const called = []
        while (called.length < numbers.length) called.push(nextNumber(called))
        expect(called.toSorted((a, b) => a - b)).toEqual(numbers)
        expect(nextNumber(called)).toBeNull()
    })

    test('selects from remaining numbers only', () => {
        expect(nextNumber([1, 2, 3], () => 0)).toBe(4)
        expect(nextNumber([90], () => 0.9999)).toBe(89)
    })

    test('saves and restores calls in order', () => {
        const data = new Map()
        const storage = {
            getItem: (key) => data.get(key),
            setItem: (key, value) => data.set(key, value),
        }
        saveGame(storage, [45, 2, 90])
        expect(restoreGame(storage)).toEqual([45, 2, 90])
        saveGame(storage, [])
        expect(restoreGame(storage)).toEqual([])
        saveGame(storage, [91])
        expect(restoreGame(storage)).toEqual([])
    })
})
