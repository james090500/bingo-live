<template>
    <section class="game-panel caller-panel">
        <h2 id="caller-title" class="panel-label">
            {{
                rolling
                    ? 'Drawing number'
                    : remaining
                      ? 'Current number'
                      : 'Game complete'
            }}
        </h2>
        <div
            class="ball-stage"
            :class="{
                'is-rolling': rolling,
                'is-revealed': revealed && !rolling,
            }"
        >
            <div class="ball-orbit" aria-hidden="true"></div>
            <div
                class="ball-orbit ball-orbit-outer"
                aria-hidden="true"
            ></div>
            <div
                class="bingo-ball"
                :class="{ 'empty-ball': current === null && !rolling }"
            >
                <div
                    class="ball-inner"
                    role="status"
                    aria-live="polite"
                    :aria-busy="rolling"
                >
                    <span
                        v-if="rolling"
                        class="rolling-dots"
                        aria-label="Drawing next number"
                    >
                        <i></i><i></i><i></i>
                    </span>
                    <span
                        v-else-if="current !== null"
                        :key="current"
                        class="ball-number"
                        >{{ current }}</span
                    >
                    <span v-else class="ball-placeholder">–</span>
                </div>
            </div>
        </div>
        <p class="game-hint mb-0">
            {{
                rolling
                    ? 'Mixing the balls…'
                    : current === null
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
        rolling: Boolean,
        revealed: Boolean,
    },
}
</script>
