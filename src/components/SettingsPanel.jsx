import { looksLikeDirectImageUrl, normalizeImageUrl } from '../utils/imageUrl'

const FONT_WEIGHTS = [
  { value: '300', label: 'Light' },
  { value: '400', label: 'Regular' },
  { value: '500', label: 'Medium' },
  { value: '600', label: 'Semibold' },
  { value: '700', label: 'Bold' },
  { value: '800', label: 'Extra Bold' },
]

const TEXT_ALIGNS = ['left', 'center', 'right', 'justify']

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-slate-600">{label}</span>
      {children}
    </label>
  )
}

const inputClass =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100'

export default function SettingsPanel({ selected, onUpdate }) {
  if (!selected) {
    return (
      <aside className="flex w-72 shrink-0 flex-col border-l border-slate-200 bg-white">
        <div className="border-b border-slate-100 px-4 py-3">
          <h2 className="text-sm font-semibold text-slate-800">Settings</h2>
        </div>
        <div className="flex flex-1 items-center justify-center p-6 text-center text-sm text-slate-400">
          Select a component on the canvas to edit its properties.
        </div>
      </aside>
    )
  }

  const updateStyle = (key, value) => {
    onUpdate({
      ...selected,
      styles: { ...selected.styles, [key]: value },
    })
  }

  const updateContent = (content) => {
    onUpdate({ ...selected, content })
  }

  const updateProp = (key, value) => {
    onUpdate({
      ...selected,
      props: { ...selected.props, [key]: value },
    })
  }

  const showTextContent = !['divider', 'image'].includes(selected.type)
  const isImage = selected.type === 'image'
  const isButton = selected.type === 'button'
  const isCard = selected.type === 'card'

  return (
    <aside className="flex w-72 shrink-0 flex-col border-l border-slate-200 bg-white">
      <div className="border-b border-slate-100 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-800">Settings</h2>
        <p className="mt-0.5 text-xs capitalize text-slate-500">{selected.type}</p>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {showTextContent && (
          <Field label={isCard ? 'Content (title on first line)' : 'Text / content'}>
            <textarea
              rows={isCard ? 5 : 3}
              value={selected.content}
              onChange={(e) => updateContent(e.target.value)}
              className={inputClass}
            />
          </Field>
        )}

        {isImage && (
          <>
            <Field label="Alt text">
              <input
                type="text"
                value={selected.content}
                onChange={(e) => updateContent(e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Image URL">
              <input
                type="text"
                value={selected.props?.imageUrl ?? ''}
                onChange={(e) => updateProp('imageUrl', e.target.value)}
                onBlur={(e) => updateProp('imageUrl', normalizeImageUrl(e.target.value))}
                onPaste={(e) => {
                  const pasted = e.clipboardData.getData('text')
                  if (pasted) {
                    e.preventDefault()
                    updateProp('imageUrl', normalizeImageUrl(pasted))
                  }
                }}
                className={inputClass}
                placeholder="https://example.com/photo.jpg"
              />
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                Paste a direct image link, or a Google Images URL — we extract the real
                image automatically. Best: right‑click the image → “Copy image address”.
              </p>
              {selected.props?.imageUrl &&
                !looksLikeDirectImageUrl(normalizeImageUrl(selected.props.imageUrl)) && (
                  <p className="mt-1 text-xs text-amber-600">
                    This URL may be a webpage, not an image file — try “Copy image address”
                    instead.
                  </p>
                )}
            </Field>
          </>
        )}

        {isButton && (
          <Field label="Button link (URL)">
            <input
              type="url"
              value={selected.props?.link ?? ''}
              onChange={(e) => updateProp('link', e.target.value)}
              className={inputClass}
              placeholder="https://..."
            />
          </Field>
        )}

        <div className="grid grid-cols-2 gap-3">
          <Field label="Text colour">
            <input
              type="color"
              value={selected.styles.color?.startsWith('#') ? selected.styles.color : '#111827'}
              onChange={(e) => updateStyle('color', e.target.value)}
              className="h-10 w-full cursor-pointer rounded-lg border border-slate-200"
            />
          </Field>
          <Field label="Background">
            <input
              type="color"
              value={
                selected.styles.backgroundColor === 'transparent'
                  ? '#ffffff'
                  : selected.styles.backgroundColor?.startsWith('#')
                    ? selected.styles.backgroundColor
                    : '#ffffff'
              }
              onChange={(e) => updateStyle('backgroundColor', e.target.value)}
              className="h-10 w-full cursor-pointer rounded-lg border border-slate-200"
            />
          </Field>
        </div>

        <Field label="Font size">
          <input
            type="text"
            value={selected.styles.fontSize}
            onChange={(e) => updateStyle('fontSize', e.target.value)}
            className={inputClass}
            placeholder="16px"
          />
        </Field>

        <Field label="Font weight">
          <select
            value={selected.styles.fontWeight}
            onChange={(e) => updateStyle('fontWeight', e.target.value)}
            className={inputClass}
          >
            {FONT_WEIGHTS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Text alignment">
          <div className="grid grid-cols-4 gap-1">
            {TEXT_ALIGNS.map((align) => (
              <button
                key={align}
                type="button"
                onClick={() => updateStyle('textAlign', align)}
                className={`rounded-lg border px-2 py-1.5 text-xs font-medium capitalize ${
                  selected.styles.textAlign === align
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {align.slice(0, 1)}
              </button>
            ))}
          </div>
        </Field>

        <Field label="Padding">
          <input
            type="text"
            value={selected.styles.padding}
            onChange={(e) => updateStyle('padding', e.target.value)}
            className={inputClass}
            placeholder="16px"
          />
        </Field>

        <Field label="Margin">
          <input
            type="text"
            value={selected.styles.margin}
            onChange={(e) => updateStyle('margin', e.target.value)}
            className={inputClass}
            placeholder="0px"
          />
        </Field>

        <Field label="Border radius">
          <input
            type="text"
            value={selected.styles.borderRadius}
            onChange={(e) => updateStyle('borderRadius', e.target.value)}
            className={inputClass}
            placeholder="0px"
          />
        </Field>
      </div>
    </aside>
  )
}
