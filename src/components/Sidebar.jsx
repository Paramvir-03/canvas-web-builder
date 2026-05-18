import { COMPONENT_TYPES } from '../utils/defaultComponents'

export default function Sidebar({ onAddComponent }) {
  return (
    <aside className="flex w-56 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="border-b border-slate-100 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-800">Components</h2>
        <p className="mt-0.5 text-xs text-slate-500">Click to add to canvas</p>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        <div className="grid gap-2">
          {COMPONENT_TYPES.map(({ type, label, icon }) => (
            <button
              key={type}
              type="button"
              onClick={() => onAddComponent(type)}
              className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-left text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white text-base shadow-sm">
                {icon}
              </span>
              {label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}
