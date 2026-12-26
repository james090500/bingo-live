<template>
    <section class="game-panel claim-panel" aria-live="polite">
        <div class="confetti" aria-hidden="true">
            <span
                v-for="(piece, index) in confetti"
                :key="index"
                :style="piece"
            ></span>
        </div>
        <div class="claim-content">
            <div class="claim-symbol" aria-hidden="true">★</div>
            <h2>CALLER!</h2>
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
