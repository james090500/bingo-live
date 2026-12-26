<template>
    <section
        class="card game-panel claim-panel flex-fill d-grid place-items-center text-center p-7 overflow-hidden"
        aria-live="polite"
    >
        <div
            class="confetti position-absolute z-0 pe-none overflow-hidden"
            aria-hidden="true"
        >
            <span
                v-for="(piece, index) in confetti"
                :key="index"
                :style="piece"
            ></span>
        </div>
        <div class="claim-content position-relative z-1">
            <div
                class="claim-symbol d-grid place-items-center ratio-1x1 rounded-circle mx-auto"
                aria-hidden="true"
            >
                ★
            </div>
            <h2 class="lh-1">CALLER!</h2>
            <p class="mb-0">Claim called — check the card</p>
        </div>
    </section>
</template>

<script>
export default {
    data() {
        return {
            confetti: Array.from({ length: 34 }, (_, index) => ({
                '--x': `${(index * 73) % 100}%`,
                '--drift': `${(index % 2 ? 1 : -1) * (40 + ((index * 17) % 100))}px`,
                '--delay': `${(index % 9) * 0.075}s`,
                '--spin': `${(index % 2 ? -1 : 1) * (180 + index * 19)}deg`,
                '--colour': [
                    '#bdf57e',
                    '#ffd166',
                    '#61e3f5',
                    '#e9a7ff',
                    '#fffdf4',
                ][index % 5],
            })),
        }
    },
}
</script>
