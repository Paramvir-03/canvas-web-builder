export default function TopBar({
  onPreview,
  onExport,
  onSave,
  onLoad,
  onClear,
}) {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
          CW
        </div>
        <div>
          <h1 className="text-base font-semibold text-slate-900">Canvas Web Builder</h1>
          <p className="text-xs text-slate-500">Visual page builder MVP</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2">
        <button type="button" onClick={onPreview} className="btn-secondary">
          Preview
        </button>
        <button type="button" onClick={onExport} className="btn-secondary">
          Export HTML
        </button>
        <button type="button" onClick={onSave} className="btn-primary">
          Save
        </button>
        <button type="button" onClick={onLoad} className="btn-secondary">
          Load
        </button>
        <button type="button" onClick={onClear} className="btn-danger">
          Clear
        </button>
      </div>
    </header>
  )
}
