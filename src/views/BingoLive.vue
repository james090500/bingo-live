<template>
    <div class="app-shell">
        <header class="topbar">
            <div
                class="container-fluid app-width d-flex align-items-center justify-content-between gap-3"
            >
                <div class="d-flex align-items-center gap-2">
                    <span class="brand-mark" aria-hidden="true">
                        <span></span><span></span><span></span><span></span>
                    </span>
                    <h1 class="brand mb-0">Bingo<span> Live</span></h1>
                </div>
                <button
                    class="btn reset-button"
                    type="button"
                    :disabled="!called.length"
                    @click="reset"
                >
                    New game
                </button>
            </div>
        </header>

        <main class="container-fluid app-width main-layout">
            <div
                class="game-status d-flex align-items-center justify-content-between gap-3"
            >
                <div class="status-label">
                    <span class="status-count">{{ called.length }}</span>
                    <span> / 90 called</span>
                </div>
                <div
                    class="progress game-progress"
                    role="progressbar"
                    :aria-valuenow="called.length"
                    aria-valuemin="0"
                    aria-valuemax="90"
                    aria-label="Numbers called"
                >
                    <div
                        class="progress-bar"
                        :style="{
                            width: (called.length / TOTAL_NUMBERS) * 100 + '%',
                        }"
                    ></div>
                </div>
                <span class="remaining">{{ remaining }} left</span>
            </div>

            <section
                v-if="!checking"
                class="game-panel caller-panel"
                aria-labelledby="caller-title"
            >
                <h2 id="caller-title" class="panel-label">
                    {{ remaining ? 'Current number' : 'Game complete' }}
                </h2>
                <div class="ball-stage">
                    <div
                        class="bingo-ball"
                        :class="{ 'empty-ball': current === null }"
                    >
                        <div
                            class="ball-inner"
                            role="status"
                            aria-live="polite"
                            aria-atomic="true"
                        >
                            <span
                                v-if="current !== null"
                                :key="current"
                                class="ball-number"
                                >{{ current }}</span
                            >
                            <span
                                v-else
                                class="ball-placeholder"
                                aria-label="No number drawn yet"
                                >–</span
                            >
                        </div>
                    </div>
                </div>
                <p class="game-hint mb-0">
                    {{
                        !called.length
                            ? 'Ready to play? Draw the first number.'
                            : !remaining
                              ? 'All 90 numbers have been called.'
                              : ' '
                    }}
                </p>
                <div class="recent-area">
                    <span class="recent-label">Previous calls</span>
                    <div
                        v-if="recent.length"
                        class="d-flex justify-content-center flex-wrap gap-2"
                    >
                        <span
                            v-for="number in recent"
                            :key="number"
                            class="mini-ball"
                            >{{ number }}</span
                        >
                    </div>
                    <span v-else class="recent-empty">None yet</span>
                </div>
            </section>

            <section
                v-else
                class="game-panel checking-panel"
                aria-labelledby="checking-title"
            >
                <div class="checking-heading">
                    <h2 id="checking-title">Called numbers</h2>
                    <div class="legend">
                        <span><i class="legend-dot called-dot"></i>Called</span>
                        <span
                            ><i class="legend-dot uncalled-dot"></i>Not
                            called</span
                        >
                    </div>
                </div>
                <div class="number-grid" aria-label="All numbers from 1 to 90">
                    <div
                        v-for="column in numberColumns"
                        :key="column[0]"
                        class="number-column"
                    >
                        <div
                            v-for="number in column"
                            :key="number"
                            class="grid-number"
                            :class="{
                                'is-called': calledSet.has(number),
                                'is-current': number === current,
                            }"
                            :aria-label="`${number}, ${calledSet.has(number) ? 'called' : 'not called'}`"
                        >
                            {{ number }}
                        </div>
                    </div>
                </div>
            </section>

            <div class="actions">
                <button
                    v-if="!checking"
                    class="btn next-button"
                    type="button"
                    :disabled="remaining === 0"
                    @click="draw"
                >
                    {{
                        !remaining
                            ? 'All numbers called'
                            : called.length
                              ? 'Next number'
                              : 'Draw first number'
                    }}
                    <span v-if="remaining" aria-hidden="true">→</span>
                </button>
                <button
                    class="btn check-button"
                    :class="{ 'return-button': checking }"
                    type="button"
                    :aria-pressed="checking"
                    @click="checking = !checking"
                >
                    {{ checking ? '← Back to caller' : 'View called numbers' }}
                </button>
            </div>
        </main>
    </div>
</template>

<script>
import {
    numberColumns,
    TOTAL_NUMBERS,
    nextNumber,
    restoreGame,
    saveGame,
} from '../bingo.js'

export default {
    data() {
        return {
            numberColumns,
            TOTAL_NUMBERS,
            called: [],
            checking: false,
            storage: null,
        }
    },

    computed: {
        current() {
            return this.called.at(-1) ?? null
        },
        calledSet() {
            return new Set(this.called)
        },
        remaining() {
            return TOTAL_NUMBERS - this.called.length
        },
        recent() {
            return this.called.slice(0, -1).slice(-5).reverse()
        },
    },

    mounted() {
        try {
            this.storage = window.localStorage
        } catch {
            // Storage may be blocked in private or restricted browser contexts.
        }

        this.called = restoreGame(this.storage)
    },

    methods: {
        draw() {
            const number = nextNumber(this.called)
            if (number === null) return

            this.called.push(number)
            saveGame(this.storage, this.called)
        },

        reset() {
            if (
                !window.confirm(
                    'Start a new game? All called numbers will be cleared.',
                )
            )
                return

            this.called = []
            this.checking = false
            saveGame(this.storage, this.called)
        },
    },
}
</script>
