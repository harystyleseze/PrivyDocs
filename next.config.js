/** @type {import('next').NextConfig} */
const nextConfig = {
    webpack: (config) => {
        // Required for @xenova/transformers WASM support
        config.resolve.alias = {
            ...config.resolve.alias,
            sharp$: false,
            'onnxruntime-node$': false,
        }
        return config
    },
    // Allow cross-origin for IPFS gateway
    async headers() {
        return [
            {
                source: '/api/:path*',
                headers: [
                    { key: 'Access-Control-Allow-Origin', value: '*' },
                    { key: 'Access-Control-Allow-Methods', value: 'GET, POST, OPTIONS' },
                    { key: 'Access-Control-Allow-Headers', value: 'Content-Type' },
                ],
            },
        ]
    },
}

module.exports = nextConfig
