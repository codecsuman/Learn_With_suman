/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Values come from CSS variables in src/styles/index.css, so both themes
        // share one set of class names.
        bg: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        'surface-2': 'rgb(var(--surface-2) / <alpha-value>)',
        line: 'rgb(var(--border) / <alpha-value>)',
        control: 'rgb(var(--border-control) / <alpha-value>)',
        ink: 'rgb(var(--text) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        'accent-soft': 'rgb(var(--accent-soft) / <alpha-value>)',
        danger: 'rgb(var(--danger) / <alpha-value>)',
        success: 'rgb(var(--success) / <alpha-value>)',
        warning: 'rgb(var(--warning) / <alpha-value>)',
        'warning-soft': 'rgb(var(--warning-soft) / <alpha-value>)',
        favorite: 'rgb(var(--favorite) / <alpha-value>)',
        overlay: 'rgb(var(--overlay) / <alpha-value>)',
        'on-accent': 'rgb(var(--on-accent) / <alpha-value>)',
        'on-danger': 'rgb(var(--on-danger) / <alpha-value>)',
        // Topic / module context. A [data-topic] or [data-module] wrapper
        // re-points these variables, so components never hardcode a colour.
        topic: 'rgb(var(--topic) / <alpha-value>)',
        'topic-soft': 'rgb(var(--topic-soft) / <alpha-value>)',
        'topic-line': 'rgb(var(--topic-line) / <alpha-value>)',
        ctx: 'rgb(var(--ctx) / <alpha-value>)',
        'ctx-soft': 'rgb(var(--ctx-soft) / <alpha-value>)',
        'ctx-line': 'rgb(var(--ctx-line) / <alpha-value>)',
        // Page identity (set once per route by the layout).
        pg: 'rgb(var(--pg) / <alpha-value>)',
        'pg-soft': 'rgb(var(--pg-soft) / <alpha-value>)',
        'pg-line': 'rgb(var(--pg-line) / <alpha-value>)',
        'pg-ink': 'rgb(var(--pg-ink) / <alpha-value>)',
        'pg-bg': 'rgb(var(--pg-bg) / <alpha-value>)',
        'pg-grad-start': 'rgb(var(--pg-grad-start) / <alpha-value>)',
        'pg-grad-end': 'rgb(var(--pg-grad-end) / <alpha-value>)',
        'pg-header-bg': 'rgb(var(--pg-header-bg) / <alpha-value>)',
        'pg-section': 'rgb(var(--pg-section) / <alpha-value>)',
        'pg-sidebar-bg': 'rgb(var(--pg-sidebar-bg) / <alpha-value>)',
        'pg-hover': 'rgb(var(--pg-hover) / <alpha-value>)',
        'pg-border': 'rgb(var(--pg-border) / <alpha-value>)',
        // Status, difficulty and callout tones stay separate from module colours.
        'status-published': 'rgb(var(--status-published) / <alpha-value>)',
        'status-pending': 'rgb(var(--status-pending) / <alpha-value>)',
        'status-draft': 'rgb(var(--status-draft) / <alpha-value>)',
        'status-reference': 'rgb(var(--status-reference) / <alpha-value>)',
        'diff-easy': 'rgb(var(--diff-easy) / <alpha-value>)',
        'diff-medium': 'rgb(var(--diff-medium) / <alpha-value>)',
        'diff-hard': 'rgb(var(--diff-hard) / <alpha-value>)',
        'callout-note': 'rgb(var(--callout-note) / <alpha-value>)',
        'callout-tip': 'rgb(var(--callout-tip) / <alpha-value>)',
        'callout-warn': 'rgb(var(--callout-warn) / <alpha-value>)',
        'callout-interview': 'rgb(var(--callout-interview) / <alpha-value>)',
        'callout-complexity': 'rgb(var(--callout-complexity) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        mono: ['JetBrains Mono', 'Cascadia Code', 'Consolas', 'Courier New', 'monospace'],
      },
      borderRadius: {
        card: '1rem',
      },
      boxShadow: {
        card: '0 1px 2px rgb(var(--shadow-color) / 0.04), 0 6px 20px -14px rgb(var(--shadow-color) / 0.14)',
        lift: '0 18px 40px -24px rgb(var(--shadow-color) / 0.35)',
      },
      maxWidth: {
        prose: '74ch',
        reader: '78ch',
      },
    },
  },
  plugins: [],
};
