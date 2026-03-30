'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'
import { useRouter } from 'next/navigation'
import DocumentUpload from '@/components/DocumentUpload'
import EncryptionStatus from '@/components/EncryptionStatus'

interface DocEntry {
    docId: string
    name: string
    uploadedAt: Date
}

export default function DashboardPage() {
    const { address, isConnected } = useAccount()
    const router = useRouter()
    const [docs, setDocs] = useState<DocEntry[]>([])

    if (!isConnected) {
        router.push('/')
        return null
    }

    function onDocUploaded(docId: string) {
        setDocs(prev => [{
            docId,
            name: `Document ${prev.length + 1}`,
            uploadedAt: new Date(),
        }, ...prev])
    }

    return (
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '24px 20px' }}>
            {/* Top bar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 32, height: 32, background: 'var(--accent)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🔐</div>
                    <span style={{ fontWeight: 700, fontSize: 18 }}>PrivyDocs</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span className="badge badge-green">● Sepolia</span>
                    <span style={{ color: 'var(--text-dim)', fontSize: 13 }} className="mono">
                        {address?.slice(0, 6)}...{address?.slice(-4)}
                    </span>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 24, alignItems: 'start' }}>
                {/* Left: Upload + Document list */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    {/* Upload */}
                    <div className="card">
                        <div style={{ fontWeight: 600, marginBottom: 16 }}>Upload Document</div>
                        <DocumentUpload onUploaded={onDocUploaded} />
                    </div>

                    {/* Document list */}
                    <div className="card">
                        <div style={{ fontWeight: 600, marginBottom: 16 }}>
                            Your Documents
                            <span style={{ color: 'var(--text-dim)', fontWeight: 400, fontSize: 13, marginLeft: 8 }}>
                                ({docs.length} registered on Sepolia)
                            </span>
                        </div>

                        {docs.length === 0 ? (
                            <div style={{ color: 'var(--text-dim)', fontSize: 13, textAlign: 'center', padding: '32px 0' }}>
                                No documents yet. Upload one above.
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                                {docs.map(doc => (
                                    <div
                                        key={doc.docId}
                                        onClick={() => router.push(`/dashboard/${doc.docId}`)}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 12,
                                            padding: '12px 14px',
                                            background: 'var(--surface-2)',
                                            borderRadius: 8,
                                            cursor: 'pointer',
                                            border: '1px solid var(--border)',
                                        }}
                                    >
                                        <span style={{ fontSize: 20 }}>📄</span>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontWeight: 500, fontSize: 13 }}>{doc.name}</div>
                                            <div style={{ color: 'var(--text-dim)', fontSize: 11 }} className="mono">
                                                {doc.docId.slice(0, 14)}...
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                                            <span className="badge badge-purple" style={{ fontSize: 11 }}>FHE encrypted</span>
                                            <span style={{ color: 'var(--text-dim)', fontSize: 11 }}>
                                                {doc.uploadedAt.toLocaleTimeString()}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Right: Privacy status */}
                <div>
                    <EncryptionStatus />

                    {/* Protocol info */}
                    <div className="card" style={{ marginTop: 16 }}>
                        <div style={{ fontWeight: 600, marginBottom: 12, fontSize: 13 }}>FHE Stack</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12, color: 'var(--text-dim)' }}>
                            {[
                                { label: 'Network', value: 'Ethereum Sepolia', link: true },
                                { label: 'FHE Library', value: '@fhenixprotocol/cofhe-contracts' },
                                { label: 'SDK', value: '@cofhe/sdk + @cofhe/react' },
                                { label: 'AI Model', value: 'phi-4-mini (local Ollama)' },
                                { label: 'Embeddings', value: 'multilingual-e5-small (WASM)' },
                                { label: 'Storage', value: 'Pinata IPFS (encrypted blobs)' },
                            ].map(item => (
                                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span>{item.label}</span>
                                    <span style={{ color: 'var(--text)', fontFamily: item.link ? 'inherit' : 'monospace', fontSize: item.link ? 12 : 11 }}>
                                        {item.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
