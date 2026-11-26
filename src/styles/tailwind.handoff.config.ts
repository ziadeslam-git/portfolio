import type { Config } from 'tailwindcss'
// Colors map to CSS variables in tokens.css so dark/light switch via [data-theme]
export default {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        purple: { 50:'#F3F1FE',100:'#E4E0FC',200:'#C6BEF9',300:'#9C8BF8',400:'#7C5CF5',500:'#5B3BE8',600:'#4A2CC9',700:'#3A1B9E',800:'#2E1690',900:'#1C0E5A' },
        ink: { DEFAULT:'#0E0E12', 2:'#16151C', 3:'#201E29' },
        paper: '#F2F2F4',
        red: { DEFAULT:'#FF0000', tint:'#FFE5E5', deep:'#B30000' },
        bg:'var(--bg)', surface:'var(--surface)', fg:'var(--fg)', 'fg-2':'var(--fg-2)', line:'var(--line)',
        brand:'var(--brand)', 'brand-text':'var(--brand-text)', 'chip-bg':'var(--chip-bg)', 'chip-fg':'var(--chip-fg)',
      },
      fontFamily: { sans:['Inter Tight','system-ui','sans-serif'], serif:['Instrument Serif','Georgia','serif'], mono:['JetBrains Mono','Consolas','monospace'], ar:['IBM Plex Sans Arabic','Arial','sans-serif'] },
      borderRadius: { chip:'10px', field:'12px', card:'24px', panel:'32px' },
      letterSpacing: { display:'-0.05em' },
      transitionTimingFunction: { brand:'cubic-bezier(.7,0,.2,1)' },
      maxWidth: { container:'1280px' },
    },
  },
} satisfies Config
