const baseStyles = {
  color: '#111827',
  backgroundColor: 'transparent',
  fontSize: '16px',
  fontWeight: '400',
  textAlign: 'left',
  padding: '16px',
  margin: '0px',
  borderRadius: '0px',
}

export function generateId() {
  return `comp-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

const defaultsByType = {
  heading: {
    content: 'Welcome to my website',
    styles: {
      ...baseStyles,
      fontSize: '40px',
      fontWeight: '700',
      textAlign: 'center',
      padding: '24px',
    },
  },
  paragraph: {
    content:
      'Build beautiful pages visually. Add components, style them, and export clean HTML.',
    styles: {
      ...baseStyles,
      fontSize: '18px',
      lineHeight: '1.6',
      padding: '16px 24px',
    },
  },
  button: {
    content: 'Get Started',
    styles: {
      ...baseStyles,
      backgroundColor: '#2563eb',
      color: '#ffffff',
      fontSize: '16px',
      fontWeight: '600',
      textAlign: 'center',
      padding: '12px 28px',
      borderRadius: '8px',
      margin: '16px',
    },
    props: { link: 'https://example.com' },
  },
  image: {
    content: 'Placeholder image',
    styles: {
      ...baseStyles,
      padding: '16px',
      textAlign: 'center',
    },
    props: {
      imageUrl:
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80',
    },
  },
  card: {
    content: 'Card title\n\nAdd a short description for this card section.',
    styles: {
      ...baseStyles,
      backgroundColor: '#f9fafb',
      padding: '24px',
      margin: '16px 24px',
      borderRadius: '12px',
      fontSize: '16px',
    },
  },
  divider: {
    content: '',
    styles: {
      ...baseStyles,
      padding: '8px 24px',
      margin: '8px 0',
    },
  },
  navbar: {
    content: 'My Site  |  Home  |  About  |  Contact',
    styles: {
      ...baseStyles,
      backgroundColor: '#1e293b',
      color: '#f8fafc',
      fontSize: '16px',
      fontWeight: '600',
      padding: '16px 24px',
      textAlign: 'left',
    },
  },
  footer: {
    content: '© 2026 Canvas Web Builder. All rights reserved.',
    styles: {
      ...baseStyles,
      backgroundColor: '#f1f5f9',
      color: '#64748b',
      fontSize: '14px',
      textAlign: 'center',
      padding: '24px',
      marginTop: '24px',
    },
  },
}

export function createDefaultComponent(type) {
  const defaults = defaultsByType[type]
  if (!defaults) return null

  return {
    id: generateId(),
    type,
    content: defaults.content,
    styles: { ...defaults.styles },
    props: {
      imageUrl: defaults.props?.imageUrl ?? '',
      link: defaults.props?.link ?? '',
    },
  }
}

export const COMPONENT_TYPES = [
  { type: 'heading', label: 'Heading', icon: 'H' },
  { type: 'paragraph', label: 'Paragraph', icon: '¶' },
  { type: 'button', label: 'Button', icon: '▢' },
  { type: 'image', label: 'Image', icon: '🖼' },
  { type: 'card', label: 'Card', icon: '▣' },
  { type: 'divider', label: 'Divider', icon: '—' },
  { type: 'navbar', label: 'Navbar', icon: '☰' },
  { type: 'footer', label: 'Footer', icon: '⊥' },
]

export const STORAGE_KEY = 'canvas-web-builder-data'
