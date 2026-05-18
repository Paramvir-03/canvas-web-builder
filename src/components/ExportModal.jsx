import { useState } from 'react'

export default function ExportModal({ html, onClose }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(html)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      alert('Could not copy to clipboard. Please select and copy manually.')
    }
  }

  const handleDownload = () => {
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'exported-page.html'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col rounded-xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="export-title"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 id="export-title" className="text-lg font-semibold text-slate-900">
              Exported HTML
            </h2>
            <p className="text-sm text-slate-500">Copy or download your generated page</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <pre className="flex-1 overflow-auto bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">
          <code>{html}</code>
        </pre>

        <div className="flex gap-2 border-t border-slate-200 px-5 py-4">
          <button type="button" onClick={handleCopy} className="btn-primary flex-1">
            {copied ? 'Copied!' : 'Copy code'}
          </button>
          <button type="button" onClick={handleDownload} className="btn-secondary flex-1">
            Download HTML
          </button>
        </div>
      </div>
    </div>
  )
}
