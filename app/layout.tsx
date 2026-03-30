'use client'

import { ReactNode } from 'react'
import { WagmiProvider, createConfig, http } from 'wagmi'
import { sepolia } from 'wagmi/chains'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { CofheProvider } from '@cofhe/react'
import { getCofheConfig } from '@/lib/cofhe'
import './globals.css'

const wagmiConfig = createConfig({
    chains: [sepolia],
    transports: {
        [sepolia.id]: http(),
    },
})

const queryClient = new QueryClient()
const cofheConfig = getCofheConfig()

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body>
                <WagmiProvider config={wagmiConfig}>
                    <QueryClientProvider client={queryClient}>
                        <CofheProvider config={cofheConfig}>
                            {children}
                        </CofheProvider>
                    </QueryClientProvider>
                </WagmiProvider>
            </body>
        </html>
    )
}
