"use client"

import { useState, useRef } from 'react'
import { UploadCloud, FileImage, X } from 'lucide-react'

interface ImageUploaderProps {
  onImageSelect: (file: File) => void
}

export default function ImageUploader({ onImageSelect }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const processFile = (file: File | null) => {
    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file')
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      setPreviewUrl(e.target?.result as string)
      onImageSelect(file)
    }
    reader.readAsDataURL(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    processFile(file)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    processFile(file)
  }

  return (
    <div 
      className={`glass-panel border-2 border-dashed transition-all ${isDragging ? 'border-[var(--primary)]' : 'border-[var(--border)]'}`}
      style={{
         padding: '2rem',
         display: 'flex',
         flexDirection: 'column',
         alignItems: 'center',
         justifyContent: 'center',
         minHeight: '300px',
         position: 'relative',
         overflow: 'hidden'
      }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => !previewUrl && fileInputRef.current?.click()}
    >
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        style={{ display: 'none' }} 
      />

      {previewUrl ? (
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: '224px', height: '224px', marginBottom: '1rem', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
            <img src={previewUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <button 
            onClick={(e) => { e.stopPropagation(); setPreviewUrl(null); }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ef4444', fontSize: '0.875rem' }}
          >
            <X size={16} /> Remove Image
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'var(--text-muted)' }}>
           <UploadCloud size={48} style={{ marginBottom: '1rem', color: isDragging ? 'var(--primary)' : 'var(--text-dim)' }} />
           <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem', fontWeight: 500, color: 'var(--foreground)' }}>
             Drag & drop your UI screenshot here
           </p>
           <p style={{ fontSize: '0.875rem', marginBottom: '1.5rem' }}>
             or click to browse files
           </p>
           <div className="glass-button">
             <FileImage size={18} /> Select Image
           </div>
        </div>
      )}
    </div>
  )
}
