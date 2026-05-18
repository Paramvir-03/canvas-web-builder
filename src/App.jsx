import { useState, useCallback } from 'react'
import TopBar from './components/TopBar'
import Sidebar from './components/Sidebar'
import Canvas from './components/Canvas'
import SettingsPanel from './components/SettingsPanel'
import ComponentRenderer from './components/ComponentRenderer'
import ExportModal from './components/ExportModal'
import {
  createDefaultComponent,
  generateId,
  STORAGE_KEY,
} from './utils/defaultComponents'
import { exportToHtml } from './utils/exportHtml'
import { reorderList } from './utils/reorder'

export default function App() {
  const [components, setComponents] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [isPreview, setIsPreview] = useState(false)
  const [exportHtml, setExportHtml] = useState(null)
  const [toast, setToast] = useState(null)

  const selected = components.find((c) => c.id === selectedId) ?? null

  const showToast = (message) => {
    setToast(message)
    setTimeout(() => setToast(null), 2500)
  }

  const handleAddComponent = (type) => {
    const newComponent = createDefaultComponent(type)
    if (!newComponent) return
    setComponents((prev) => [...prev, newComponent])
    setSelectedId(newComponent.id)
  }

  const handleUpdateComponent = (updated) => {
    setComponents((prev) =>
      prev.map((c) => (c.id === updated.id ? updated : c)),
    )
  }

  const handleMoveUp = useCallback(() => {
    if (!selectedId) return
    setComponents((prev) => {
      const index = prev.findIndex((c) => c.id === selectedId)
      if (index <= 0) return prev
      const next = [...prev]
      ;[next[index - 1], next[index]] = [next[index], next[index - 1]]
      return next
    })
  }, [selectedId])

  const handleMoveDown = useCallback(() => {
    if (!selectedId) return
    setComponents((prev) => {
      const index = prev.findIndex((c) => c.id === selectedId)
      if (index < 0 || index >= prev.length - 1) return prev
      const next = [...prev]
      ;[next[index], next[index + 1]] = [next[index + 1], next[index]]
      return next
    })
  }, [selectedId])

  const handleDelete = () => {
    if (!selectedId) return
    setComponents((prev) => prev.filter((c) => c.id !== selectedId))
    setSelectedId(null)
  }

  const handleDuplicate = () => {
    if (!selectedId) return
    const copyId = generateId()
    setComponents((prev) => {
      const index = prev.findIndex((c) => c.id === selectedId)
      if (index === -1) return prev
      const original = prev[index]
      const copy = {
        ...original,
        id: copyId,
        styles: { ...original.styles },
        props: { ...original.props },
      }
      const next = [...prev]
      next.splice(index + 1, 0, copy)
      return next
    })
    setSelectedId(copyId)
    showToast('Component duplicated')
  }

  const handleReorder = (fromIndex, toIndex) => {
    setComponents((prev) => reorderList(prev, fromIndex, toIndex))
  }

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(components))
      showToast('Project saved to localStorage')
    } catch {
      showToast('Failed to save project')
    }
  }

  const handleLoad = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) {
        showToast('No saved project found')
        return
      }
      const parsed = JSON.parse(raw)
      if (!Array.isArray(parsed)) {
        showToast('Invalid saved data')
        return
      }
      setComponents(parsed)
      setSelectedId(parsed[0]?.id ?? null)
      showToast('Project loaded')
    } catch {
      showToast('Failed to load project')
    }
  }

  const handleClear = () => {
    if (components.length === 0) return
    const confirmed = window.confirm(
      'Clear the entire canvas? This cannot be undone (unless you saved first).',
    )
    if (!confirmed) return
    setComponents([])
    setSelectedId(null)
    showToast('Canvas cleared')
  }

  const handleExport = () => {
    if (components.length === 0) {
      showToast('Add components before exporting')
      return
    }
    setExportHtml(exportToHtml(components))
  }

  if (isPreview) {
    return (
      <div className="min-h-screen bg-white">
        <div className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur">
          <button
            type="button"
            onClick={() => setIsPreview(false)}
            className="btn-secondary"
          >
            ← Back to editor
          </button>
        </div>
        <div className="mx-auto max-w-3xl">
          {components.map((component) => (
            <ComponentRenderer
              key={component.id}
              component={component}
              isPreview
            />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-50">
      <TopBar
        onPreview={() => setIsPreview(true)}
        onExport={handleExport}
        onSave={handleSave}
        onLoad={handleLoad}
        onClear={handleClear}
      />

      <div className="flex min-h-0 flex-1">
        <Sidebar onAddComponent={handleAddComponent} />
        <Canvas
          components={components}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onMoveUp={handleMoveUp}
          onMoveDown={handleMoveDown}
          onDelete={handleDelete}
          onDuplicate={handleDuplicate}
          onReorder={handleReorder}
        />
        <SettingsPanel selected={selected} onUpdate={handleUpdateComponent} />
      </div>

      {exportHtml && (
        <ExportModal html={exportHtml} onClose={() => setExportHtml(null)} />
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  )
}
