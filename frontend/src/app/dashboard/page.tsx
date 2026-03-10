"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import ImageUploader from '@/components/ImageUploader'
import CodeEditor from '@/components/CodeEditor'
import { History, Layout, LogOut, Plus } from 'lucide-react'

export default function Dashboard() {
  const [session, setSession] = useState<any>(null)
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [code, setCode] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [history, setHistory] = useState<any[]>([])
  
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.push('/login')
      } else {
        setSession(session)
        fetchHistory(session.user.id)
      }
    })
  }, [router, supabase])

  const fetchHistory = async (userId: string) => {
    const { data, error } = await supabase
      .from('generations')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    
    if (data) setHistory(data)
  }

  const handleImageSelect = (selectedFile: File) => {
    setFile(selectedFile)
    setCode(null)
    setError(null)
  }

  const handleGenerate = async () => {
    if (!file) return
    
    setLoading(true)
    setError(null)
    setCode(null)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('http://127.0.0.1:8000/predict', {
        method: 'POST',
        body: formData,
        headers: {
          'Authorization': `Bearer ${session?.access_token}`
        }
      })

      if (!response.ok) {
        throw new Error(`API returned ${response.status}: ${response.statusText}`)
      }

      const data = await response.json()
      const newCode = data.gui_code
      setCode(newCode)

      if (session?.user && newCode) {
        const { error: insertError } = await supabase.from('generations').insert({
          user_id: session.user.id,
          gui_code: newCode,
          created_at: new Date().toISOString()
        })
        
        if (!insertError) {
          fetchHistory(session.user.id)
        }
      }

    } catch (err: any) {
      console.error(err)
      setError(err.message || 'An error occurred during generation.')
    } finally {
      setLoading(false)
    }
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  if (!session) return <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem', color: 'var(--text-muted)' }}>Loading...</div>

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 80px)', width: '100%' }}>
      {/* Sidebar for History */}
      <aside className="glass-panel" style={{ width: '300px', margin: '1rem', display: 'flex', flexDirection: 'column', borderRadius: 'var(--radius-lg)' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <History size={20} color="var(--primary)" />
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600 }}>History</h2>
        </div>
        
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <button 
            onClick={() => { setCode(null); setFile(null); }}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.75rem', 
              padding: '0.75rem', 
              borderRadius: 'var(--radius-md)', 
              background: 'var(--primary)',
              color: 'white',
              width: '100%',
              fontSize: '0.9rem',
              fontWeight: 500
            }}
          >
            <Plus size={18} /> New Generation
          </button>

          {history.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--text-dim)', marginTop: '2rem', fontSize: '0.875rem' }}>
              No previous generations
            </div>
          ) : (
            history.map((item) => (
              <button 
                key={item.id}
                onClick={() => setCode(item.gui_code)}
                style={{ 
                  textAlign: 'left',
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  background: code === item.gui_code ? 'var(--surface-hover)' : 'transparent',
                  border: `1px solid ${code === item.gui_code ? 'var(--border-focus)' : 'transparent'}`,
                  transition: 'all var(--transition-fast)',
                  cursor: 'pointer'
                }}
                className="history-item"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                   <Layout size={14} color="var(--accent)" />
                   <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--foreground)' }}>GUI Structure</span>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                  {new Date(item.created_at).toLocaleDateString()} at {new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </button>
            ))
          )}
        </div>

        <div style={{ padding: '1rem', borderTop: '1px solid var(--border)' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {session.user.email}
          </div>
          <button onClick={handleSignOut} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ef4444', fontSize: '0.85rem', fontWeight: 500 }}>
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Workspace Area */}
      <main style={{ flex: 1, padding: '1rem 1rem 1rem 0', display: 'flex', flexDirection: 'column', gap: '1.5rem', overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '1.5rem', height: '100%' }}>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <ImageUploader onImageSelect={handleImageSelect} />
              
              <button 
                onClick={handleGenerate} 
                disabled={!file || loading}
                className={`glass-button ${file && !loading ? 'primary' : ''}`}
                style={{ 
                  width: '100%', 
                  padding: '1rem', 
                  fontSize: '1.1rem',
                  opacity: (!file || loading) ? 0.5 : 1,
                  cursor: (!file || loading) ? 'not-allowed' : 'pointer'
                }}
              >
                {loading ? 'Analyzing Image...' : 'Generate GUI Code'}
              </button>
              
              {error && (
                <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: 'var(--radius-sm)', color: '#ef4444', fontSize: '0.9rem' }}>
                  {error}
                </div>
              ) || (
                <div className="glass-panel" style={{ padding: '1.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  <h3 style={{ fontSize: '1rem', color: 'var(--foreground)', marginBottom: '0.5rem' }}>Instructions</h3>
                  <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <li>Upload a UI screenshot (224x224 optimized)</li>
                    <li>Click Generate to run the TensorFlow model</li>
                    <li>The sequence of GUI tokens will appear in the editor</li>
                    <li>Generated results are automatically saved to your profile</li>
                  </ul>
                </div>
              )}
           </div>

           <div style={{ height: '100%', overflow: 'hidden' }}>
             <CodeEditor code={code} isLoading={loading} />
           </div>
        </div>
      </main>
    </div>
  )
}
