<template>
    <div
        class="game-status d-flex align-items-center justify-content-between gap-3 fg-2 fw-semibold"
    >
        <div class="text-nowrap">
            <span class="status-count fg-white font-tabular-nums">{{
                calledCount
            }}</span>
            <span> / {{ total }} called</span>
        </div>
        <div
            class="progress game-progress flex-grow-1"
            role="progressbar"
            :aria-valuenow="calledCount"
            :aria-valuemin="0"
            :aria-valuemax="total"
            aria-label="Numbers called"
        >
            <div
                class="progress-bar rounded-pill"
                :style="{
                    width: (calledCount / total) * 100 + '%',
                }"
            ></div>
        </div>
        <span class="text-nowrap">{{ remaining }} left</span>
    </div>
</template>

<script>
export default {
    props: {
        calledCount: { type: Number, required: true },
        total: { type: Number, required: true },
    },
    computed: {
        remaining() {
            return this.total - this.calledCount
        },
    },
}
</script>
