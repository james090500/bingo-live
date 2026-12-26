<template>
    <div
        class="game-status d-flex align-items-center justify-content-between gap-3"
    >
        <div class="status-label">
            <span class="status-count">{{ calledCount }}</span>
            <span> / {{ total }} called</span>
        </div>
        <div
            class="progress game-progress"
            role="progressbar"
            :aria-valuenow="calledCount"
            :aria-valuemin="0"
            :aria-valuemax="total"
            aria-label="Numbers called"
        >
            <div
                class="progress-bar"
                :style="{
                    width: (calledCount / total) * 100 + '%',
                }"
            ></div>
        </div>
        <span class="remaining">{{ remaining }} left</span>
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
