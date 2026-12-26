<template>
    <div class="recent-area">
        <span class="recent-label">Previous calls</span>
        <div
            v-if="recent.length"
            class="d-flex justify-content-center flex-wrap gap-2"
        >
            <span
                v-for="number in recent"
                :key="number"
                class="mini-ball"
                >{{ number }}</span
            >
        </div>
        <span v-else class="recent-empty">None yet</span>
    </div>
</template>

<script>
export default {
    props: {
        recent: { type: Array, required: true },
    },
}
</script>
