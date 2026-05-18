import { useState } from 'react'
import ComponentRenderer from './ComponentRenderer'

export default function Canvas({
  components,
  selectedId,
  onSelect,
  onMoveUp,
  onMoveDown,
  onDelete,
  onDuplicate,
  onReorder,
}) {
  const [dragId, setDragId] = useState(null)
  const [dropIndex, setDropIndex] = useState(null)

  const clearDrag = () => {
    setDragId(null)
    setDropIndex(null)
  }

  const handleDrop = () => {
    if (dragId == null || dropIndex == null) {
      clearDrag()
      return
    }

    const fromIndex = components.findIndex((c) => c.id === dragId)
    if (fromIndex === -1) {
      clearDrag()
      return
    }

    let toIndex = dropIndex
    if (fromIndex < toIndex) toIndex -= 1

    if (fromIndex !== toIndex) {
      onReorder(fromIndex, toIndex)
    }
    clearDrag()
  }

  const handleDragOverItem = (e, index) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'

    const rect = e.currentTarget.getBoundingClientRect()
    const insertAfter = e.clientY > rect.top + rect.height / 2
    setDropIndex(insertAfter ? index + 1 : index)
  }

  return (
    <main className="flex min-w-0 flex-1 flex-col overflow-hidden bg-slate-100">
      <div className="border-b border-slate-200 bg-white px-4 py-2">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Canvas
        </p>
        {components.length > 0 && (
          <p className="text-xs text-slate-400">Drag ⋮⋮ to reorder blocks</p>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div
          className="mx-auto min-h-[640px] max-w-3xl rounded-xl border border-slate-200 bg-white shadow-lg"
          onDragLeave={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setDropIndex(null)
            }
          }}
          onDragOver={(e) => {
            if (dragId) e.preventDefault()
          }}
          onDrop={(e) => {
            e.preventDefault()
            handleDrop()
          }}
        >
          {components.length === 0 ? (
            <div className="flex min-h-[400px] flex-col items-center justify-center px-8 text-center text-slate-400">
              <p className="text-lg font-medium text-slate-500">Your page is empty</p>
              <p className="mt-2 max-w-sm text-sm">
                Add components from the left panel to start building your page.
              </p>
            </div>
          ) : (
            <div className="relative py-1">
              {components.map((component, index) => {
                const isSelected = selectedId === component.id
                const isFirst = index === 0
                const isLast = index === components.length - 1
                const isDragging = dragId === component.id
                const showDropLine = dragId && dropIndex === index

                return (
                  <div key={component.id}>
                    {showDropLine && (
                      <div className="mx-2 h-1 rounded-full bg-indigo-500" aria-hidden />
                    )}

                    <div
                      className={`group relative transition ${
                        isDragging ? 'opacity-40' : ''
                      } ${
                        isSelected
                          ? 'ring-2 ring-inset ring-indigo-500'
                          : 'hover:ring-1 hover:ring-inset hover:ring-slate-300'
                      }`}
                      onDragOver={(e) => handleDragOverItem(e, index)}
                      onDrop={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        handleDrop()
                      }}
                    >
                      <div className="flex">
                        <button
                          type="button"
                          draggable
                          title="Drag to reorder"
                          onDragStart={(e) => {
                            e.stopPropagation()
                            setDragId(component.id)
                            e.dataTransfer.effectAllowed = 'move'
                            e.dataTransfer.setData('text/plain', component.id)
                          }}
                          onDragEnd={clearDrag}
                          onClick={(e) => e.stopPropagation()}
                          className="flex w-8 shrink-0 cursor-grab items-center justify-center text-slate-300 opacity-0 transition hover:text-slate-500 active:cursor-grabbing group-hover:opacity-100"
                        >
                          ⋮⋮
                        </button>

                        <div
                          className="min-w-0 flex-1 cursor-pointer"
                          onClick={() => onSelect(component.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') onSelect(component.id)
                          }}
                          role="button"
                          tabIndex={0}
                        >
                          <ComponentRenderer component={component} />
                        </div>
                      </div>

                      {isSelected && (
                        <div className="absolute right-2 top-2 z-10 flex gap-1 rounded-lg border border-slate-200 bg-white p-1 shadow-md">
                          <button
                            type="button"
                            title="Move up"
                            disabled={isFirst}
                            onClick={(e) => {
                              e.stopPropagation()
                              onMoveUp()
                            }}
                            className="rounded px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            ↑
                          </button>
                          <button
                            type="button"
                            title="Move down"
                            disabled={isLast}
                            onClick={(e) => {
                              e.stopPropagation()
                              onMoveDown()
                            }}
                            className="rounded px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            ↓
                          </button>
                          <button
                            type="button"
                            title="Duplicate"
                            onClick={(e) => {
                              e.stopPropagation()
                              onDuplicate()
                            }}
                            className="rounded px-2 py-1 text-xs font-medium text-indigo-600 hover:bg-indigo-50"
                          >
                            ⧉
                          </button>
                          <button
                            type="button"
                            title="Delete"
                            onClick={(e) => {
                              e.stopPropagation()
                              onDelete()
                            }}
                            className="rounded px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                          >
                            ✕
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}

              {dragId && dropIndex === components.length && (
                <div className="mx-2 mt-1 h-1 rounded-full bg-indigo-500" aria-hidden />
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
