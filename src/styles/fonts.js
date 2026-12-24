// Self-hosted fonts, so the page makes no third-party requests.
import '@fontsource-variable/newsreader'
import '@fontsource-variable/nunito-sans'
import '@fontsource/gochi-hand'

// The drawing appears last; load its font early so the names never flash.
document.fonts.load('33px "Gochi Hand"').catch(() => {})
