<template>
    <div v-if="claim" class="actions claim-actions">
        <button
            class="btn next-button"
            type="button"
            @click="$emit('check-claim')"
        >
            Check called numbers
        </button>
        <button
            class="btn check-button"
            type="button"
            @click="$emit('dismiss-claim')"
        >
            Back to caller
        </button>
    </div>
    <div v-else class="actions">
        <button
            v-if="!checking"
            class="btn next-button"
            type="button"
            :disabled="remaining === 0 || rolling"
            @click="$emit('draw')"
        >
            {{
                rolling
                    ? 'Drawing…'
                    : !remaining
                      ? 'All numbers called'
                      : calledCount
                        ? 'Next number'
                        : 'Draw first number'
            }}
            <span v-if="remaining">→</span>
        </button>
        <button
            class="btn check-button"
            :class="{ 'return-button': checking }"
            type="button"
            :disabled="rolling"
            @click="$emit('toggle-checking')"
        >
            {{ checking ? '← Back to caller' : 'View called numbers' }}
        </button>
    </div>
    <div v-if="!checking && !claim" class="claim-controls">
        <button
            class="btn caller-button"
            type="button"
            :disabled="rolling || !calledCount"
            @click="$emit('announce-claim')"
        >
            Caller!
        </button>
    </div>
</template>

<script>
export default {
    props: {
        claim: Boolean,
        checking: Boolean,
        rolling: Boolean,
        calledCount: { type: Number, required: true },
        remaining: { type: Number, required: true },
    },
    emits: [
        'draw',
        'toggle-checking',
        'announce-claim',
        'check-claim',
        'dismiss-claim',
    ],
}
</script>
