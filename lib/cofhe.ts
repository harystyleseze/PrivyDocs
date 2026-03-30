/**
 * CoFHE client setup for Ethereum Sepolia.
 * Initializes the Fhenix FHE client for browser use.
 */

import { createCofheConfig, createCofheClient, type CofheClient } from '@cofhe/sdk/web'
import { chains } from '@cofhe/sdk/chains'

let client: CofheClient | null = null

/**
 * Get or create the CoFHE client singleton.
 * Must be called after wallet connection is established.
 */
export function getCofheConfig() {
    return createCofheConfig({
        supportedChains: [chains.sepolia],
        defaultPermitExpiration: 60 * 60 * 24 * 30,  // 30 days
        useWorkers: true,
    })
}

export function createClient() {
    return createCofheClient(getCofheConfig())
}

export type { CofheClient }
