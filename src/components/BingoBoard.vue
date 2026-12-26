<template>
    <section
        class="card game-panel checking-panel flex-fill justify-content-center gap-6"
    >
        <div
            class="checking-heading d-flex flex-wrap justify-content-between align-items-center gap-4"
        >
            <h2 id="checking-title" class="mb-0">Called numbers</h2>
            <div class="legend d-flex fg-2">
                <span class="d-flex align-items-center gap-2"
                    ><i
                        class="legend-dot called-dot rounded-circle d-inline-block"
                    ></i
                    >Called</span
                >
                <span class="d-flex align-items-center gap-2"
                    ><i
                        class="legend-dot uncalled-dot rounded-circle d-inline-block"
                    ></i
                    >Not called</span
                >
            </div>
        </div>
        <div class="number-grid d-grid">
            <div
                v-for="column in numberColumns"
                :key="column[0]"
                class="number-column d-flex flex-column"
            >
                <div
                    v-for="number in column"
                    :key="number"
                    class="grid-number border min-w-0 d-grid place-items-center fw-bold font-tabular-nums"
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
