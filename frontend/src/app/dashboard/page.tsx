"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import ImageUploader from '@/components/ImageUploader'
import CodeEditor from '@/components/CodeEditor'

export default function Dashboard() {
  const [session, setSession] = useState<any>(null)
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [code, setCode] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.push('/login')
      } else {
        setSession(session)
      }
    })
  }, [router, supabase])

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

      // Will point to Python Backend FastAPI endpoint
      const response = await fetch('http://127.0.0.1:8000/predict', {
        method: 'POST',
        body: formData,
        // include auth header if backend verifies Supabase JWT
        headers: {
          'Authorization': `Bearer ${session?.access_token}`
        }
      })

      if (!response.ok) {
        throw new Error(`API returned ${response.status}: ${response.statusText}`)
      }

      const data = await response.json()
      setCode(data.gui_code)

      // Optionally, store result in Supabase Database here
      if (session?.user && data.gui_code) {
        await supabase.from('generations').insert({
          user_id: session.user.id,
          gui_code: data.gui_code,
          created_at: new Date().toISOString()
        })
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
    <div className="container" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '2rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
         <h1 style={{ fontSize: '2rem' }}>Workspace</h1>
         <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
           <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{session.user.email}</span>
           <button onClick={handleSignOut} className="glass-button" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Sign Out</button>
         </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', flex: 1, minHeight: '500px' }}>
         <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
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
           )}
         </div>

         <div style={{ height: '100%' }}>
           <CodeEditor code={code} isLoading={loading} />
         </div>
      </div>
    </div>
  )
}
