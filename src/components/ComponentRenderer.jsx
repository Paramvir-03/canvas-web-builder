import { useEffect, useState } from 'react'
import { normalizeImageUrl } from '../utils/imageUrl'

function stylesToObject(styles) {
  return { ...styles }
}

function CanvasImage({ imageUrl, alt, style }) {
  const src = normalizeImageUrl(imageUrl)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [src])

  if (!src) {
    return (
      <div
        style={{
          ...style,
          minHeight: 120,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f1f5f9',
          color: '#64748b',
          fontSize: 14,
        }}
      >
        Paste an image URL in the settings panel →
      </div>
    )
  }

  if (failed) {
    return (
      <div
        style={{
          ...style,
          minHeight: 120,
          padding: 16,
          backgroundColor: '#fef2f2',
          color: '#b91c1c',
          fontSize: 13,
          textAlign: 'center',
        }}
      >
        <p className="font-medium">Image could not load</p>
        <p className="mt-1 text-xs opacity-80">
          Use a direct image link (.jpg, .png, .webp), not a Google or social page URL.
        </p>
      </div>
    )
  }

  return (
    <img
      key={src}
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ ...style, maxWidth: '100%', height: 'auto', display: 'block' }}
    />
  )
}

export default function ComponentRenderer({ component, isPreview = false }) {
  const { type, content, styles, props } = component
  const style = stylesToObject(styles)

  switch (type) {
    case 'heading':
      return <h1 style={style}>{content}</h1>

    case 'paragraph':
      return (
        <div style={style}>
          {content.split('\n\n').map((paragraph, i) => (
            <p key={i} className={i > 0 ? 'mt-3' : ''} style={{ margin: 0 }}>
              {paragraph}
            </p>
          ))}
        </div>
      )

    case 'button': {
      const className = isPreview ? '' : 'pointer-events-none'
      if (props?.link) {
        return (
          <a
            href={isPreview ? props.link : undefined}
            style={style}
            className={className}
            onClick={!isPreview ? (e) => e.preventDefault() : undefined}
          >
            {content}
          </a>
        )
      }
      return (
        <button type="button" style={style} className={className}>
          {content}
        </button>
      )
    }

    case 'image':
      return (
        <CanvasImage
          imageUrl={props?.imageUrl ?? ''}
          alt={content}
          style={style}
        />
      )

    case 'card': {
      const lines = content.split('\n')
      const title = lines[0] || ''
      const body = lines.slice(1).join('\n').trim()
      return (
        <div style={style}>
          <div className="font-semibold text-lg">{title}</div>
          {body && <p className="mt-3 mb-0 opacity-80 whitespace-pre-wrap">{body}</p>}
        </div>
      )
    }

    case 'divider':
      return (
        <hr
          style={{
            ...style,
            border: 'none',
            borderTop: '1px solid #e5e7eb',
            width: '100%',
          }}
        />
      )

    case 'navbar':
      return <nav style={style}>{content}</nav>

    case 'footer':
      return <footer style={style}>{content}</footer>

    default:
      return null
  }
}
