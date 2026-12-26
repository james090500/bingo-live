<template>
    <div class="app-shell d-flex flex-column min-vh-100 min-dvh-100">
        <BingoHeader
            :muted="muted"
            :can-reset="called.length > 0"
            @toggle-sound="toggleSound"
            @reset="reset"
        />

        <main
            class="container-fluid app-width main-layout d-flex flex-column flex-fill"
        >
            <BingoProgress
                :called-count="called.length"
                :total="TOTAL_NUMBERS"
            />

            <BingoCelebration v-if="claim" />
            <BingoBall
                v-else-if="!checking"
                :current="current"
                :recent="recent"
                :remaining="remaining"
                :revealed="revealed"
            />
            <BingoBoard v-else :called="called" :current="current" />

            <BingoControls
                :claim="claim"
                :checking="checking"
                :called-count="called.length"
                :remaining="remaining"
                @draw="draw"
                @toggle-checking="toggleChecking"
                @announce-claim="announceClaim"
                @check-claim="checkClaim"
                @dismiss-claim="claim = false"
            />
        </main>
    </div>
</template>

<script>
import {
    TOTAL_NUMBERS,
    nextNumber,
    restoreGame,
    saveGame,
} from '../utils/bingo.js'
import {
    createSounds,
    playSound as playGameSound,
    stopSounds as stopGameSounds,
} from '../utils/audio.js'

import BingoHeader from '../components/BingoHeader.vue'
import BingoProgress from '../components/BingoProgress.vue'
import BingoBall from '../components/BingoBall.vue'
import BingoBoard from '../components/BingoBoard.vue'
import BingoControls from '../components/BingoControls.vue'
import BingoCelebration from '../components/BingoCelebration.vue'

export default {
    components: {
        BingoHeader,
        BingoProgress,
        BingoBall,
        BingoBoard,
        BingoControls,
        BingoCelebration,
    },

    data() {
        return {
            TOTAL_NUMBERS,
            called: [],
            checking: false,
            storage: null,
            revealed: false,
            claim: false,
            muted: false,
            sounds: {},
        }
    },

    computed: {
        current() {
            return this.called.at(-1) ?? null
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
        try {
            this.muted = this.storage?.getItem('bingo-live.muted') === 'true'
        } catch {
            // Sound preferences are optional.
        }

        this.sounds = createSounds(import.meta.env.BASE_URL)
    },

    beforeUnmount() {
        this.stopSounds()
    },

    methods: {
        draw() {
            if (this.checking || this.claim || !this.remaining) return

            const number = nextNumber(this.called)
            if (number === null) return

            this.called.push(number)
            this.revealed = true
            saveGame(this.storage, this.called)
            this.playSound('select')
        },

        announceClaim() {
            if (this.claim || this.checking || !this.called.length) return
            this.revealed = false
            this.claim = true
            this.playSound('claim')
        },

        toggleChecking() {
            if (this.claim) return
            this.revealed = false
            this.checking = !this.checking
        },

        checkClaim() {
            this.claim = false
            this.checking = true
        },

        playSound(name) {
            if (!this.muted) playGameSound(this.sounds, name)
        },

        stopSounds() {
            stopGameSounds(this.sounds)
        },

        toggleSound() {
            this.muted = !this.muted
            if (this.muted) this.stopSounds()
            try {
                this.storage?.setItem('bingo-live.muted', String(this.muted))
            } catch {
                // Keep the setting for this session even without storage.
            }
        },

        reset() {
            if (
                !window.confirm(
                    'Start a new game? All called numbers will be cleared.',
                )
            )
                return

            this.stopSounds()
            this.called = []
            this.checking = false
            this.claim = false
            this.revealed = false
            saveGame(this.storage, this.called)
        },
    },
}
</script>
