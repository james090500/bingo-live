<template>
    <div class="recent-area d-flex flex-column align-items-center w-100">
        <span class="panel-label fg-2 fw-bold text-uppercase mb-0"
            >Previous calls</span
        >
        <div
            v-if="recent.length"
            class="d-flex justify-content-center flex-wrap gap-2"
        >
            <span
                v-for="number in recent"
                :key="number"
                class="mini-ball border d-grid place-items-center rounded-circle font-tabular-nums"
                >{{ number }}</span
            >
        </div>
        <span v-else class="recent-empty fg-2">None yet</span>
    </div>
</template>

<script>
export default {
    props: {
        recent: { type: Array, required: true },
    },
}
</script>
