<template>
    <section class="game-panel checking-panel">
        <div class="checking-heading">
            <h2 id="checking-title">Called numbers</h2>
            <div class="legend">
                <span><i class="legend-dot called-dot"></i>Called</span>
                <span><i class="legend-dot uncalled-dot"></i>Not called</span>
            </div>
        </div>
        <div class="number-grid">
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
</template>

<script>
import { numberColumns } from '../utils/bingo.js'

export default {
    props: {
        called: { type: Array, required: true },
        current: { type: Number, default: null },
    },
    data() {
        return { numberColumns }
    },
    computed: {
        calledSet() {
            return new Set(this.called)
        },
    },
}
</script>
