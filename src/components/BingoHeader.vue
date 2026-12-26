<template>
    <header class="topbar">
        <div
            class="container-fluid app-width d-flex align-items-center justify-content-between gap-3"
        >
            <div class="d-flex align-items-center gap-2">
                <span class="brand-mark">
                    <span></span><span></span><span></span><span></span>
                </span>
                <h1 class="brand mb-0">Bingo<span> Live</span></h1>
            </div>
            <div class="d-flex align-items-center gap-2">
                <button
                    class="btn reset-button sound-button"
                    type="button"
                    :aria-pressed="!muted"
                    @click="$emit('toggle-sound')"
                >
                    {{ muted ? 'Sound off' : 'Sound on' }}
                </button>
                <button
                    class="btn reset-button"
                    type="button"
                    :disabled="!canReset"
                    @click="$emit('reset')"
                >
                    New game
                </button>
            </div>
        </div>
    </header>
</template>

<script>
export default {
    props: {
        muted: Boolean,
        canReset: Boolean,
    },
    emits: ['toggle-sound', 'reset'],
}
</script>
