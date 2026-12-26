<template>
    <header class="border-bottom py-5">
        <div
            class="container-fluid app-width d-flex align-items-center justify-content-between flex-wrap sm:flex-nowrap gap-3"
        >
            <div class="d-flex align-items-center gap-2">
                <span class="brand-mark d-grid me-1">
                    <span></span><span></span><span></span><span></span>
                </span>
                <h1 class="brand mb-0 text-nowrap">Bingo<span> Live</span></h1>
            </div>
            <div class="d-flex align-items-center flex-wrap gap-2">
                <button
                    class="btn toolbar-button fw-semibold"
                    type="button"
                    :aria-pressed="!muted"
                    @click="$emit('toggle-sound')"
                >
                    {{ muted ? 'Sound off' : 'Sound on' }}
                </button>
                <button
                    class="btn toolbar-button fw-semibold"
                    type="button"
                    :aria-pressed="fullscreen"
                    :disabled="!fullscreenAvailable"
                    :title="
                        fullscreenAvailable
                            ? undefined
                            : 'Fullscreen is not supported in this browser'
                    "
                    @click="toggleFullscreen"
                >
                    {{ fullscreen ? 'Exit fullscreen' : 'Fullscreen' }}
                </button>
                <button
                    class="btn toolbar-button fw-semibold"
                    type="button"
                    :disabled="!canReset"
                    @click="$emit('reset')"
                >
                    New game
                </button>
            </div>
        </div>
        <div
            v-if="fullscreenError"
            class="container-fluid app-width fg-2 fs-sm mt-3"
            role="status"
        >
            {{ fullscreenError }}
        </div>
    </header>
</template>

<script>
import {
    isFullscreen,
    supportsFullscreen,
    toggleFullscreen as togglePageFullscreen,
} from '../utils/fullscreen.js'

export default {
    props: {
        muted: Boolean,
        canReset: Boolean,
    },
    emits: ['toggle-sound', 'reset'],

    data() {
        return {
            fullscreen: false,
            fullscreenAvailable: false,
            fullscreenError: '',
        }
    },

    mounted() {
        this.fullscreenAvailable = supportsFullscreen(document)
        this.syncFullscreen()
        document.addEventListener('fullscreenchange', this.syncFullscreen)
        document.addEventListener('webkitfullscreenchange', this.syncFullscreen)
    },

    beforeUnmount() {
        document.removeEventListener('fullscreenchange', this.syncFullscreen)
        document.removeEventListener(
            'webkitfullscreenchange',
            this.syncFullscreen,
        )
    },

    methods: {
        syncFullscreen() {
            this.fullscreen = isFullscreen(document)
            this.fullscreenError = ''
        },

        async toggleFullscreen() {
            this.fullscreenError = ''
            try {
                await togglePageFullscreen(document)
                this.syncFullscreen()
            } catch {
                this.fullscreenError =
                    'Unable to change fullscreen mode. Try your browser’s fullscreen option.'
            }
        },
    },
}
</script>
