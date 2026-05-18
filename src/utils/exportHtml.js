function camelToKebab(str) {
  return str.replace(/([A-Z])/g, '-$1').toLowerCase()
}

function stylesToCss(styles) {
  return Object.entries(styles)
    .filter(([, value]) => value !== undefined && value !== '')
    .map(([key, value]) => `${camelToKebab(key)}: ${value}`)
    .join('; ')
}

import { normalizeImageUrl } from './imageUrl.js'

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function renderComponentHtml(component) {
  const { type, content, styles, props } = component
  const style = stylesToCss(styles)
  const styleAttr = style ? ` style="${style}"` : ''

  switch (type) {
    case 'heading':
      return `    <h1${styleAttr}>${escapeHtml(content)}</h1>\n`

    case 'paragraph': {
      const paragraphs = content.split('\n\n').filter(Boolean)
      return paragraphs
        .map((p) => `    <p${styleAttr}>${escapeHtml(p)}</p>\n`)
        .join('')
    }

    case 'button': {
      const inner = escapeHtml(content)
      if (props?.link) {
        return `    <a href="${escapeHtml(props.link)}"${styleAttr}>${inner}</a>\n`
      }
      return `    <button type="button"${styleAttr}>${inner}</button>\n`
    }

    case 'image': {
      const src = normalizeImageUrl(props?.imageUrl || '')
      const srcAttr = src ? ` src="${escapeHtml(src)}"` : ''
      return `    <img${srcAttr} alt="${escapeHtml(content)}" referrerpolicy="no-referrer"${styleAttr} />\n`
    }

    case 'card': {
      const lines = content.split('\n')
      const title = escapeHtml(lines[0] || '')
      const body = escapeHtml(lines.slice(1).join('\n').trim())
      return `    <div${styleAttr}><strong>${title}</strong>${body ? `<p style="margin-top:12px;margin-bottom:0;">${body}</p>` : ''}</div>\n`
    }

    case 'divider':
      return `    <hr${styleAttr} />\n`

    case 'navbar':
      return `    <nav${styleAttr}>${escapeHtml(content)}</nav>\n`

    case 'footer':
      return `    <footer${styleAttr}>${escapeHtml(content)}</footer>\n`

    default:
      return ''
  }
}

export function exportToHtml(components) {
  const bodyContent = components.map(renderComponentHtml).join('')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Exported Page</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      line-height: 1.5;
      color: #111827;
    }
    img {
      max-width: 100%;
      height: auto;
      display: block;
    }
    a, button {
      display: inline-block;
      text-decoration: none;
      cursor: pointer;
      border: none;
    }
    hr {
      border: none;
      border-top: 1px solid #e5e7eb;
      width: 100%;
    }
  </style>
</head>
<body>
${bodyContent}
</body>
</html>`
}
