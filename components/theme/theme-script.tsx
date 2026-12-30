import { THEME_STORAGE_KEY } from './theme-config'

const script = `(function(){try{var s=localStorage.getItem('${THEME_STORAGE_KEY}');var p=(s==='light'||s==='dark'||s==='system')?s:'system';var d=p==='system'?(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):p;var r=document.documentElement;r.dataset.theme=d;r.dataset.themePreference=p;r.style.colorScheme=d}catch(e){}})();`

export function ThemeScript() {
  return (
    <script
      id="theme-script"
      dangerouslySetInnerHTML={{ __html: script }}
      suppressHydrationWarning
    />
  )
}
