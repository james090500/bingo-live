import { defineConfig } from 'cf/config'

export default defineConfig(() => {
    return {
        worker: {
            name: 'bingo-live',
            compatibilityDate: '2026-12-26',
            assets: {
                notFoundHandling: 'single-page-application',
            },
        },
    }
})