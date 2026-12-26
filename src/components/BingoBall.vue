<template>
    <section
        class="card game-panel caller-panel flex-fill align-items-center justify-content-center"
    >
        <h2
            id="caller-title"
            class="panel-label fg-2 fw-bold text-uppercase mb-0"
        >
            {{ remaining ? 'Current number' : 'Game complete' }}
        </h2>
        <div
            class="ball-stage position-relative d-flex flex-fill align-items-center justify-content-center w-100"
            :class="{ 'is-revealed': revealed }"
            role="status"
            aria-live="polite"
            aria-atomic="true"
        >
            <div
                :key="'orbit-' + current"
                class="ball-orbit position-absolute ratio-1x1 rounded-circle pe-none z-0"
                aria-hidden="true"
            ></div>
            <div
                :key="'outer-orbit-' + current"
                class="ball-orbit ball-orbit-outer position-absolute ratio-1x1 rounded-circle pe-none z-0"
                aria-hidden="true"
            ></div>
            <div
                :key="'ball-' + current"
                class="bingo-ball position-relative z-1 d-grid place-items-center ratio-1x1 rounded-circle"
                :class="{ 'empty-ball': current === null }"
            >
                <div
                    class="ball-inner w-100 h-100 d-grid place-items-center rounded-circle font-tabular-nums lh-1"
                >
                    <span v-if="current !== null" class="ball-number">{{
                        current
                    }}</span>
                    <span v-else class="ball-placeholder">–</span>
                </div>
            </div>
        </div>
        <p class="game-hint mb-0 fg-2 text-center">
            {{
                current === null
                    ? 'Ready to play? Draw the first number.'
                    : !remaining
                      ? 'All 90 numbers have been called.'
                      : ' '
            }}
        </p>
        <BingoHistory :recent="recent" />
    </section>
</template>

<script>
import BingoHistory from './BingoHistory.vue'

export default {
    components: { BingoHistory },
    props: {
        current: { type: Number, default: null },
        recent: { type: Array, required: true },
        remaining: { type: Number, required: true },
        revealed: Boolean,
    },
}
</script>
