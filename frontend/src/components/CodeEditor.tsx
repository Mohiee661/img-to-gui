"use client"

import { useState } from 'react'
import { Copy, Check, Code } from 'lucide-react'

interface CodeEditorProps {
  code: string | null
  isLoading: boolean
}

export default function CodeEditor({ code, isLoading }: CodeEditorProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    if (!code) return
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ padding: '1rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500, fontSize: '0.9rem' }}>
          <Code size={18} color="var(--primary)" /> GUI Output
        </div>
        {code && (
          <button 
            onClick={handleCopy}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              fontSize: '0.8rem', 
              color: 'var(--text-muted)',
              padding: '0.25rem 0.5rem',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--surface-hover)'
            }}
          >
            {copied ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy Code'}
          </button>
        )}
      </div>
      
      <div style={{ flex: 1, padding: '1rem', background: 'rgba(0, 0, 0, 0.4)', overflowY: 'auto' }}>
        {isLoading ? (
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dim)' }}>
            <div className="animate-pulse" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '400px' }}>
              <div style={{ height: '16px', background: 'var(--surface-hover)', borderRadius: '4px', width: '80%' }}></div>
              <div style={{ height: '16px', background: 'var(--surface-hover)', borderRadius: '4px', width: '100%' }}></div>
              <div style={{ height: '16px', background: 'var(--surface-hover)', borderRadius: '4px', width: '60%' }}></div>
              <div style={{ height: '16px', background: 'var(--surface-hover)', borderRadius: '4px', width: '90%' }}></div>
              <div style={{ height: '16px', background: 'var(--surface-hover)', borderRadius: '4px', width: '40%' }}></div>
            </div>
          </div>
        ) : code ? (
          <pre style={{ margin: 0, fontFamily: 'monospace', fontSize: '0.9rem', color: 'var(--accent)', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>
            {code}
          </pre>
        ) : (
           <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dim)', textAlign: 'center' }}>
             <p>Upload an image and generate<br/>to see GUI code here</p>
           </div>
        )}
      </div>
    </div>
  )
}
