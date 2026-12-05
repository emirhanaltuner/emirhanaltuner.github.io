
;/* ── Logo.jsx ── */
// SiteLogo — the hand-drawn self-portrait (framed), as inline SVG so it stays sharp at
// every size and takes its colour from CSS (fill = currentColor → set `color`).
// Source: "Icons - Selfportrait - Vector" (Illustrator export, left artboard only).
const SITE_LOGO_VIEWBOX = "11 10.5 136.5 131.5";
const SITE_LOGO_SVG = "<path d=\"M12.34,141.4l-.31-1.46.03-2.39.05-1.09.13-2.28.05-2.88.31-3.36v-.95s.17-1.47.17-1.47l-.15-1.64-.05-1.67.08-2.9.02-.94.19-4.32-.1-1.95.03-1.1-.16-.56-.07-.7.07-1.2-.02-.95.27-2.63.25-.66-.04-1.02.16-2.12v-.85s-.03-1.39-.03-1.39v-1.12s.03-1.66.03-1.66l-.09-.61.16-2.57-.06-1.66.22-3.44.06-1.12v-1.42s.18-.7.18-.7v-3.43s.02-.91.02-.91l-.18-1.68-.12-1.88.27-4.12.03-1.4v-4.02s-.21-1.26-.21-1.26l-.03-1.13v-1.15s-.08-.62-.08-.62l-.11-2.16.3-.34-.1-.33-.19-1.5.29-.33-.19-.31.09-4.88-.24-.23-.03-2.92-.14-1.85-.03-1.21-.07-2.07.07-5.36v-1.42s0-2.65,0-2.65l-.06-.54v-1.05s-.15-.78-.15-.78l.14-1.11-.02-1.37.09-2.1-.1-2.41v-.95s-.18-2.050-.18-2.05l-.08-.44.14-.24-.13-1.11-.16-1.65.04-.7v-1s.22-2.29.22-2.29l-.29-.6-.04-.32.03-.6.52-.48-.86-1.43.16-.66.62.09.36.21.32-.25.39.3.28-.14,1.53.1,3.54.15,4.12.19h5.75s4.78-.04,4.78-.04l2.33-.19h.86s3.78-.04,3.78-.04l.34.16.28-.07.81.06,4.14-.06.9-.02h.9s1.25-.17,1.25-.17l2.23-.06.84-.14,1.01.02,1.67-.06.73-.04.51-.02,3.55-.18,2.87.03,1.66-.05,4.57.09,2.87.05,6.71-.43,3.14.02,3.09-.06,3.37-.04.34.22.34-.22.38.17.36-.15.84.14,1.09-.16.35.23.32-.19,1.98-.05.33.17.35-.15,3.13-.11,4.93-.02h.73s.58-.14.58-.14l1.95-.1.73-.08,1.18.12c-.08.02.07-.03.28-.11l3.02.12h2.64s1.92.15,1.92.15l1.69.11,2.85.34.24.07,3.85-.22,4.97-.04h.81s1.89-.23,1.89-.23l3.1-.15,3.6.21,2.9.06,2.62.45.64.32c0,.14.01.82.01.6l-.51.51.49,2.33v2.56s0,5.02,0,5.02l-.1,1.93.06,3.35-.04,2.87.05,1.21.08.99-.07,1.19.19,1.16.31,4.32-.07,2.39-.14,3.05-.3,3.18-.22,3.83-.14,1.92.13,5.03.04.71.12,2.65.14,7.19.23,1.94.22,1.63.06,1.74-.16.31.21.34-.1,2.6-.2,4.33-.06.49v2.27s.07,2.02.07,2.02l-.11.61c-.05-.06,0,0,.15.21l-.09.64v.54s.16,1.17.16,1.17l.16,3.35.03,3.83v2.64s.03,1.67.03,1.67l.08,4.75.31,2.58.03,7.77-.12,1.88.07,1.63v.39s.05,9.51.05,9.51l-.08,1.23.03.77.06,6.39-.03,2.05-1.04,1.33-.58-.11.3-.51-.15-.54-.41-.15-.81-.02-.49.06-1.62-.13-1.91.04-5.51.17-2.15.03h-.96s-2.4-.06-2.4-.06l-4.55.07-4.07.23-1.68.05-.61.05-1.07-.03-2.67.07-1.32.21h-3.33s-1.54.02-1.54.02h-1.43s-1.36.06-1.36.06l-.45-.12-.27.02-.69.02-.56.02-.52.1-.41-.25-.53.28-1.68.04-2.84.05-.52.07-2.64.05-2.09-.1h-1.72s-.72-.05-.72-.05l-.98.03-3.86-.26-.97.05-1.18.07-.34-.17-.34.19-1.7.03-4.07.05-4.11.03h-.48s-1.41.09-1.41.09l-.34-.13-.34.1-4.33-.51-3.64-.02-1.66.01h-1.23s-2.1.15-2.1.15l-3.61-.08-.34-.13-.32.16-1,.08-4.79-.03-2.17.01-3.58-.27-6.71-.09-3.84.16h-3.33s-1.22-.23-1.22-.23l-1.06.01-1.09-.12-4.33-.25-5.28-.05-.5-.21-.28.39L12.34,141.4ZM51.08,140.41l1.16-.04.49.07,2.23.05h.45s.9.05.9.05l.58-.14,4.46-.08,3.29.11,2.71.33,1.91.09,1.44-.08,1.67-.05,1.67.04,1.51-.13,3.56.03.92-.07,1.69-.09.96-.08,3.93.3h.84s1.91,0,1.91,0l2.43.06.34.22.32-.16.52-.15,1.81.24c-.17.11.17-.12.28-.19l.58.04.71-.14,1.17.05,3.37-.18,2.87-.05.67.05.52-.05,1.2.1.77-.12,1.62.09,1.44-.08.54.04h1.01s.48-.08.48-.08l2.67-.24.49.08.67-.05,2.06.11,1.44-.02,1.91.05,1.67-.06,1.67-.03.62.04.47-.11,1.33.28,1.9-.07,1.79.08.66-.02,2.34-.14,3.11-.17,2,.07.43-.22,2.13.15,1.94-.1,1.57.18.24-.19-.17-.31.06-.75.08-3.35.08-1.67c.19-.14.26-.2.06-.05l-.06-.91.24-2.17-.08-4.56.02-.71.02-1.45.03-2.63-.19-1.24.12-1.18.21-2.59-.03-1.35-.02-.69.05-.69s-.02-.04-.11-.18l.09-1.35-.05-.55-.13-1.43-.09-1.04.07-.28-.13-.34-.22-1.49.16-.32-.1-.28v-.86s-.03-1.18-.03-1.18v-1s.01-2.07.01-2.07l-.06-.29-.05-1.39-.05-2.16-.08-3.84-.11-1.66-.16-1.71.02-.97-.15-4.04.06-1.19.19-4.55.19-1.47.02-.34-.17-.33.04-.76.15-.34-.19-.35-.07-1.46-.07-.75v-.8s-.27-.93-.27-.93v-.49s.13-.23.13-.23l-.29-.81.13-.98-.15-1.67.06-3.39.04-2.64-.07-1.67-.16-3.36.15-2.34-.06-.59.06-1.64.07-.93.15-.99-.04-.24.32-4.53.06-1.67.14-2.91-.29-2.04.05-.82-.14-.68-.12-1.48v-.92s-.12-1.46-.12-1.46l-.07-.7-.04-3.85.1-.69-.12-1.45.09-1.47-.03-.72.16-1.98-.11-.88.14-1.4-.03-.55v-1.78c.1.18-.05-.11-.14-.27l.22-1.74-.17-.67-.06-1.02.19-1.84-.45-.27-1.95-.07-2.44-.08-4.08-.3-1.47.13-2.83.18h-1.67s-1.7,0-1.7,0l-2.64.04-.78-.02s-.06.02-.2.09l-1.89.08-1.44-.15-2.65-.23-.92-.02-1.21-.11-1.88-.09-1.04.02-1.89.09-1.47-.15-.9.03-.7-.02-1.39.24-.43.06-.26-.09-.46-.02-.59.27-2.16.03-1.73.02h-1.54s-.67-.03-.67-.03l-.81.12-.68-.15-.53.17-1.23-.02-1.93.07-4.9-.14-1.58-.04-.64-.06-.53.09-.66-.1-.53.26-2.17-.18h-2.43s-.69.15-.69.15l-2.91.08-1.87.18-3.37.16-1.67-.13h-3.58s-1.71.03-1.71.03l-.35-.06-.32.14-1.47.03-2.59.11h-.49s-.95,0-.95,0l-1.75.18-.85.04-.48-.04-.81.11-.63-.09-.65.25-.26-.31-.32.34-2.47.03-.33-.05h-.36s-1.21.25-1.21.25l-.8-.23-1.04.31-.77-.12-1.01.04-.51.02-2.3-.15-.53-.04-1.29-.05h-1.05s-.82.02-.82.02l-1.67-.02-.95.02-1.15.2h-2.15s-1.43-.05-1.43-.05l-3.37.04-1.92-.02-.95.06-1.07-.21c-.39.06-1.01.07-1.52.04l-.8-.03-2.41-.08-.66.03-1.68-.17-.48-.09-.49.13-.34-.18-.32.08-.75-.03-.66-.01.39,1.7.18,1.01-.3,2.01.19,2.8.08,1.2.09.77-.04,1.39.19,2.3.03.64v2.09s-.06.71-.06.71l-.05,2.17.06,1.41.09.95v3.17s.07,1.64.07,1.64v1.44s-.01,2.41-.01,2.41l.22,7.42.07,1.45c.21,1.75.36,3.45.2,5.24v5.29s.06.97.06.97v.94s.06,1.03.06,1.03l.27,1.62c0,2.82-.14,5.55-.36,8.37l.03,1.19.09,1.97.12.91.04,2.88-.21,3.36-.32,3.34.09,2.88-.18,5.03-.06,1.14.1.54.06,1.21-.08,1.85-.1.48.13.58-.33,1.74-.26,4.27.24,2.09.05,1.43-.21,4.91-.09,2.04.06,5.76-.25,3.45-.13,2.06-.13,2.88-.32,2.87.04,3.58.12.76,3.58-.08,1.31-.12.85.14,2.9.21,3.35-.02,1.3.15,3.48-.12,1.62-.09,2.51-.05h1.8s.84-.01.84-.01h2.59s.34.07.34.07l.29-.07,1.53.05.91.06,1.2-.09,1.36-.03,1.32.09,1.36-.08.93.04.4-.03,1.39.03L51.08,140.41Z\"/><path d=\"M119.76,141.38v.21l-.32.96-.85-3.4-.41-7.4c.06-1.41-.14-2.74-.45-4.12l-.51-5.8c.49-2.5.54-4.94.1-7.51.02-1.27-.5-2.45.27-3.74.7,2.28,1.09,4.66,1.33,7.08-.4,2.03-.34,3.950-.14,5.97,0,1.78.14,3.48.38,5.23-.15,2.17-.19,4.29.05,6.46C118.88,137.42,119.09,139.46,119.76,141.38Z\"/><path d=\"M44.25,103.28l-2.17,3.02c-.65,1.51-.87,2.85-1.07,4.82l-.96-.32,1.34-5.18c.94-2.5,2.41-4.24,4.38-6l10.42-8.43c1.41-1.35,3.07-2.2,4.73-3.2l1.46-.85,1.28,1.27c-1.27.63-2.05.82-2.72,1.82-5.77,3.94-11.32,8.12-16.580,12.77l.16.27.85.18c-.37,2.86,1.45,5.06,4.06,5.48-1.57.27-3.05-.52-4.09-1.44-1.04-1.12-1.28-2.61-.93-4.08L44.25,103.28Z\"/><path d=\"M117.02,106.48c-.25-2.37-.75-4.51-1.4-6.66-2.52-3.58-5.58-6.52-9.38-8.58-2.61-2.16-5.34-3.82-8.48-4.98-1.45-.68-2.95-1.190-4.6-1.83,2.05-1.15,3.95.4,5.61,1.3,3.22,1.34,6.14,2.84,8.73,5.17,3.8,2.18,6.96,5.3,9.1,8.94.86,3.38,1.72,6.29,1.12,9.74C117.1,108.76,116.88,107.73,117.02,106.48Z\"/><path d=\"M47.98,137.48c.19.71-.16,1.54-.63,1.99-1.1-2.38-.63-4.81-.54-7.23l.28-11.51.79-.78.69.79c.24,3.55.04,6.83-.43,10.32C48.01,133.26,47.9,135.31,47.98,137.48Z\"/><path d=\"M39.07,137.5l-.91-.1.94-5.37,1.31-11.48c-.14-1.97.07-3.81.64-5.72,1.04-.58,2.07-.66,3.13-.42l-1.62.38-.56,1.25-2.24,16.02C39.18,133.83,39.24,135.37,39.07,137.5Z\"/><path d=\"M92.4,113.38c-.16-1.41-.37-2.5-.73-3.79,1.63,1.51,1.21,3.69,1.28,5.68-.19,3.06-.27,6.020-.23,9.1h7.38s.97.24.97.24l-.18-1.13-.06-13.86c-2.86-.91-5.78.26-9.06-.54,3.43-.6,6.92-.17,10.41-.27l.51.24-.03.5-.58-.11-.7.05.39.64-.28,9.58c.2,1.72.3,3.3.25,5.07l-4.69.29c-1.54-.33-3.12-.09-4.83.25L92.4,113.38Z\"/><path d=\"M115.72,140.76c.24-2.13.01-3.95-.56-5.9l-.85-10.39.26-.44.5-.24.27.76.93,11.12C116.67,137.44,116.96,139.33,115.72,140.76Z\"/><path d=\"M115.02,120.98c-.36-.53-.56-1.22-.67-2.04l-.37-5.74c-.32-.87-.45-1.84.45-2.53.61,1.76.83,3.65.94,5.61C115.74,117.86,115.94,119.19,115.02,120.98Z\"/><path d=\"M48.62,112.12l1.71,3.44c-2.22-.1-2.8-2.15-3.13-3.85l.93-.37L48.62,112.12Z\"/><polygon points=\"48.02 117.46 46.87 118.14 46.99 117.28 47.59 116.92 48.02 117.46\"/><path d=\"M88.8,52.82v.84c-.22.3-.41.89-.49,1.37-.33,1.86-1.54,3.55-3.6,3.5,1.32-.61,2.55-1.45,2.68-3.01.18-2.36.44-3.24-1.34-5.11,1.11-.03,1.72.7,2.18,1.47L88.8,52.82Z\"/><path d=\"M75.43,51.06c.97.16,1.88.89,2.46,1.66.93.02,1.94.07,2.91.16.27-.86.89-1.9,1.63-2.37,1.03-.64,2.21-.7,3.34.06-1.96-.2-3.35.74-4.04,2.45-.63,1.52-.59,3.28.43,4.44l.21.24-.19.09-.14-.18-1.12-1.11-.48-3.08-2.06.38v2c-1.84,2.87-2.6,3.05-5.9,2.69l-.2-.13c-2.26-1.44-2.070-4.45-1.27-7.24.92-.31,1.89-.34,2.64-.16-1,.09-2.03.22-2.19,1.29-.45,2.96-1.04,4.13.96,5.94l.15.16,2.72-.05c2.1-1.53,3.01-2.72,2.02-5.14-.42-1.01-1.08-1.6-2.01-1.96l-.15-.08c-.5,0-.92-.08-1.33-.47l1.48.26L75.43,51.06Z\"/><polygon points=\"82.8 57.98 82.96 57.98 83.11 57.98 82.96 57.99 82.8 57.99 82.64 57.98 82.8 57.98\"/><path d=\"M83.89,58.28c-.37-.07-.25-.1.01-.11l.59.29h-.32S83.89,58.28,83.89,58.28Z\"/><path d=\"M80.21,74.88h-3.03s-1.23-.71-1.23-.71c-1.03.08-1.67-.61-2.11-1.44-.88-1.19-1.61-2.4-2.18-3.74l-1.77-2.54-1.46-3.32-.56-1.86c-.28-1.05-.39-2.19-.2-3.17.57-.06.77.21.41.5l.65,3.19,1.16,2.45,1.42,2.91,1.42,1.65c.68,1.41,1.43,2.62,2.33,3.89l.83,1.01,2.06.68c2.24.38,4.5-.63,5.85-2.42l2.65-3.6c.88-1.15,1.46-2.56,1.97-3.97,1.1-1.48,1.78-3.14,1.76-5.03l.31-1.96.86.49-.91,4.25-1.51,2.77c-.42,1.61-1.15,2.99-2.18,4.24l-3.32,4.1L80.21,74.88Z\"/><path d=\"M90.22,39.42c-1.53-.91-3.44-.2-4.45,1.32l-.63,1.78c-.59,1.15-.44,2.19.38,3.27-.77-.34-1.34-1.23-1.5-1.99l.42-2.33.68-1.61,1.55-1.35c-.99-1-2.52-1.31-3.85-.76-1.43.1-2.53.79-3.38,1.94-.72,1.29-1.11,2.59-1.33,4.1-.55-.6-.62-1.26-.71-1.77-.68-.15-1.22-.33-1.78-.72-.41-.32-1.02-.33-1.49-.14l-1.51,1.5c-.03.48-.23.7-.58.78-.26-.19-.48-.45-.64-.74,1-1.67,2.31-2.28,4.2-2.34.7-.11,1.38.57,1.83,1.36.53-1.26,1.05-2.41,1.7-3.55,1.56-1.05,2.8-1.26,4.99-1.47-.68-.63-1.3-.94-2.18-1.38-.82.21-1.18.36-1.88.81-.18-.25-.34-.61-.43-.98,1.07-.51,1.76-.45,2.74-.13l1.71,1.19c.57.9,1.54,1.4,2.56,1.5l.77.72c-.16-1.16.17-1.71.99-2.25,1.21-.58,2.42-.8,3.75-.66l2.79,1.41.97-.36c.85-.83,2.11-.84,2.98-.1l3.68,1.54c-1.3.09-2.32-.35-3.42-.91-.56-.31-1.39-.31-1.93-.04l-1.6,1.02-1.23-.96-1.72-.76c-1.8-.38-4.02.2-4.86,1.88,1.1.21,2,.51,2.5,1.09l.2.34c.97-.47,2.07-.43,3.09.21.83.6,1.44,1.6,1.36,2.8l-1.3-2.11c-1.75-.08-3.12,1.02-3.96,2.35l.28.23c.76-.95,1.95-1.37,3.15-.98l2.42,2.12,1.53,1.33c-1.69-.27-2.68-1.2-3.86-2.26l-2.01.89c-.39.3-.66.38-1.04.36-.28-.5-.42-.83-.55-1.2l-.04-.41-.93-.59v-1.38s-1.44,1.36-1.44,1.36l-.35.54-.77-.28c.46-1.28,1.71-1.64,2.89-1.75l1.38-1.26L90.22,39.42Z\"/><path d=\"M76.62,29.78l-1.19,1.03-.36.83c1.26-.09,2.55,0,3.71.24.21-.88.61-1.84,1.09-2.49l1.76-1.93-3.73-.22c-1.71.37-3.23,1.09-4.43,2.35l-2.05,2.34-.42,1.24-1.03-.37.07-.87,1.55-2.08c1.14-1.37,2.63-2.36,4.31-3.04,2.08-.15,4-.06,5.94.51,2.37-2.14,5.52-2.9,8.62-2.26,1.26.19,2.47.34,3.5,1.01l-2.44-.43c-2.95-.66-6.05.04-8.31,2.02l.02.54-.6.05c-.99,1.06-1.95,2.36-2.58,3.67l-.16.93-1.01-.25c-.63-.43-1.16-.56-1.96-.71-.99.39-1.84.8-2.59,1.39-.62.67-1.05,1.03-1.79,1.51l-.27-1.22,2.09-1.57-.41-.58C74.41,30.44,75.31,29.59,76.62,29.78Z\"/><path d=\"M65.94,60.46c-.31-1.15-.06-2.08.16-3.17l.67-2.9c.22-.55.26-1.31.08-1.82-.83-1.02-1.25-2.01-1.44-3.16l1.01-.17c-.55-.64-.8-1.28-.52-1.98l1.4,2.19-.44.46.14.69c.49.87.9,1.53,1.56,2.37.18.4.1,1.2-.2,1.61-.52,1.04-.93,1.97-1.35,3L65.94,60.46Z\"/><path d=\"M84.77,32.92l-.76-.53.17-1.43c-1.66.44-2.47,1.64-2.53,3.29l-.91-.03-.31-.84c.44-1.99,2.16-2.99,4.15-2.95l2.58-1.37,2.9.2c.54.21,1.11.53,1.51.89-1.13-.3-1.87-.49-2.87-.49C86.84,30.09,85.44,30.93,84.77,32.92Z\"/><path d=\"M77.69,37.12c-1.42.39-2.41.97-3.22,2.09l-.32.3-.55-.3c.79-1.16,1.86-1.93,3.19-2.17l-2.05-.86c-1.15.22-2.37.94-3.02,1.96-.15.45-.33.72-.6.82-.45-.11-.56-.29-.63-.86.84-1.12,1.89-1.86,3.17-2.29l1.64.05c.77-2.05,3.4-3.2,5.12-1.68-1.24-.21-2.06-.69-3,.09l-1.6,1.72,1.25.85,1.46.12.59.29-.13.62L77.69,37.12Z\"/><path d=\"M61.92,46.65c-.36,1.28-.56,2.11-.76,3.35l-.96-.91c.12-1.33.42-2.44,1.15-3.43,1.03-.42,1.76-1.1,2.36-1.99l-1.13-1.65c.97-.78,1.63-1.33,2.68-1.84l-1.92,1.8,1.09,1.44c0,.35-.56,1.11-1.13,1.53l.82.23C63,45.41,62.5,45.75,61.92,46.65Z\"/><path d=\"M86.79,34.24c-.95.5-1.65.97-2.52,1.73-.5-.45-.64-1.27-.12-1.89.99-.73,2.04-1.14,3.29-1.29,1.17.44,2.12.98,2.84,1.87C89.09,34.13,88.06,33.93,86.79,34.24Z\"/><path d=\"M96.94,53.95l-1.1.06-1.2-2.54-1.6-3.03c.79-.32,1.73.18,2.01,1.13C95.92,51.02,96.54,52.26,96.94,53.95Z\"/><path d=\"M92.07,53.68l-.43.46-.57-.18.35-3.71-.27-2.17c1.51.12,1.92,1.54,1.61,2.8L92.07,53.68Z\"/><path d=\"M69.11,40.79c-.34-.22-.9-.79-1.21-1.22l-.43-1.51.41-2.39c.14-.68.74-1.1,1.5-.88l-.53,2.49C68.75,38.5,68.82,39.4,69.11,40.79Z\"/><path d=\"M82.64,40.66l-2.08,2-.44-.72.36-.81c.45-.61,1.04-1.11,1.62-1.35.97-.09,1.73.07,2.34.89h-1.8Z\"/><path d=\"M65.75,38.38l-.37.7-.68-.58.92-2.4c.73-.98,1.53-1.73,2.74-2.02C67.12,35.33,66.24,36.66,65.75,38.38Z\"/><path d=\"M65.71,44.66l-.12.8-.74-.1.02-2.67c.29-.95.7-2.07,1.96-2.2C65.8,41.6,65.27,42.99,65.71,44.66Z\"/><path d=\"M63.32,49.61c-.02.92,0,1.74.07,2.65-.57-.23-.95-.9-1.01-1.45l.26-2.22c.28-.6.72-1.02,1.4-1.3L63.32,49.61Z\"/><path d=\"M99.62,49.14c-1.17-.32-1.55-.62-2.2-1.25-.59-.49-1.25-.72-2.11-.84l-.14-.47c1.48-.03,2.48.27,3.46,1.09C99.1,48.07,99.39,48.36,99.62,49.14Z\"/><path d=\"M69.18,46.47c-.77-.24-1.2-.59-1.68-1.09-.34-.97-.53-1.69-.68-2.69l.82-.21C68.04,44.09,68.48,45.24,69.18,46.47Z\"/><path d=\"M70.07,41.78l-.42.59-.32-.68c.61-.89,1.55-1.34,2.6-1.15C71.21,40.79,70.57,41.17,70.07,41.78Z\"/><path d=\"M86.38,36.82l-.49.37-.44-.62c.68-.4,1.24-.6,1.98-.64L86.38,36.82Z\"/><polygon points=\"67.82 127.2 67.39 127.2 67.38 126.87 66.92 126.03 66.68 125.27 66.41 124.57 66.21 123.62 65.97 121.95 66.08 119.81 66.85 119.36 67 121.97 67.06 122.91 67.94 126.5 67.82 127.2\"/><path d=\"M73.73,104.96c.05-.43.04-1.14-.04-1.63l-.26-3.85-.03-1.67-.02-1.67.03-2.67-2.02-.73-2.11.17c-.97.09-1.96-.15-2.86-.52l-1.52-.86-.2.3-.6,2.23-.21,1.66-.23,1.19-.33,1.2-.16,3.12.23,1.53.4,1.25.16,1.23-.33,2.41-.25,2.43-.19,2.21-.04,1.07.03,1.91-.27,1.25-.1,1.84.95-.24.05,3.14.18.52.16,2,.02,1.64-.24.36-.53-.1-.31-1.35-.35-2.66-.22,1.48.04.95-.31.49-.58-.3.07-2.59-.06-2.87-.1-.96.38-2.62.1-3.1.37-1.2.27-2.84.25-.98.33-.74-.03-2.11-.5-1.23-.38-2.15.25-2.6.48-1.71.34-3,.19-.57.76-2.22-1.25-1.31-.12-1.07c-.19-.61-.59-1.37-.93-1.7l-1.29-.16c-.62-1.13-.37-2.33.61-3.05l.27-.79c.34-.06.81-.15.07-.02v-1.23s.79-1.84.79-1.84l1.52-1.59.56-.44.48-.42.67-.08,2.48-.08.45.27.19-.4.66-.8.61-.65,1.89-1.18.81-.13.37-.23.32.11-1.39.86-.57.18-2.15,2.06.28.37-2.99.04-2.33.78-.18.53-.39-.21-1.29,1.91-.21,1.65.53.09c.87-.26,1.66-.24,2.42.16l-1.94.1-1.57,1.13c-.38.75-.63,1.78-.6,2.57.96-.07,1.8.18,2.36.79l1.42,1.79.3,1.35.84.97,1.07.41,2.61-.07.98.14,1.77.58c.43.5,1.1.75,1.75.59l1.15-.04,2.23-.18c.72-.09,1.4-.12,2.14-.11l1.81-.19,1.04-.26-.16-.79c-.49-.42-1.21-.88-1.88-1.13l-2.79-1.25-.39-1.17.72.05.47,1.06,2.47,1.06,1.52.59.67,1.24c.23.76.83,1.44,1.53,1.81l.57.23.97.06.13.2h-1.6s-1.09-.47-1.09-.47l-1.17-1.1-1.56.46-.38.28c-1.28.14-2.44.31-3.76.54l-2.1.09-.26,1.27-.14,3.96.12,1.2-.03,2.66c.16,1.06-.11,2.07-1,2.8-.23,1.38-.38,2.76-.36,3.99l.46,1.77.09.92-.07,3.48.11,3.98.05,1.67.33,2.33.25,1.07-.29.84-.78-.11-.26-2.03-.34-2.34v-1.91s-.03-2.38-.03-2.38l.06-2.87.02-1.67-.11-1.2-.32-1.15.13-2.67.29-1.36L73.73,104.96Z\"/><path d=\"M91.38,75.77l-2.68.32-2.97,1.27c-.42.13-.9.21-1.46.23l-2.24,1-.74-.09-2.51.6c-.76.05-1.63.05-2.39-.06l-2.23-.18-.97-.22-.58-.4,1.29.1,1.71.2.3-.43.16-1.04.33-.87.41-1.59.44.49-.16,1.92-.25,1.68,1.22-.05,1.48-.39.71-.05,1.81-.74-.45-3.11.57.28.25,1.35.55-.53.86-.64,1.54-.79,1.01-.27.08.3-.51.14-.74.22-.67.45-.72.49-1.04.65c-.13.11-.46.37-.38.31l.25,1.13.93-.18.99-.17,1.89-.44,1.18-.91,1.88-.72c.57-.06.5-.06.06-.01l-.69-.77-.67-.12-1.33-.39h1.17s.52.15.52.15l.99.19,1.09.67-.59.24.63.41.39-.17.48.05.97.87.84,1.14.4,1.12-1.16-.82L91.38,75.77Z\"/><path d=\"M87.04,90.95l1.18,1.46,1.03-1.11.61.09.61,1.15.78-.92.5-.72.31-2.11.03-.63-.17-.83c-.29-.96-.61-1.82-1.04-2.78l-.04-.37.39.18.53.79.53,1.37.17,1.28.36.3.25-2.03.15-.94c.04-1.24.11-2.44.3-3.63.18-.97.09-1.73-.05-2.81l1.34,1.08-.03,1.98-.22.26-.02,3.55c-.22.16-.59.43-.47.34l-.4,1.64-.73,1.18c-.04.91-.26,1.71-.7,2.47-.51.96-1.3,1.55-2.37,1.31l-.54-.63-.71,1.13-.63.13.05.57-.99.82-.1-.72.32-1.3-1.6-1.75L87.04,90.95Z\"/><path d=\"M72.34,126.29l-.98-.84-.52-1.28-.15.62.34.9.41.77-.88.3-.81-1.7-.16-.75-.46-1.09-.18,1.56-.63-.82-.28-1.27-.21-.74-.28-.94-.21-1.74.72-.68.34,1.87.38-.03c-.01-.93.15-1.26.87-1.68l.08,1.78.22.92.23.97.27.74-.11-1.3-.15-2.36.71-.53.29,1.04.31,2.35.11.78.63,2.56L72.34,126.29Z\"/><path d=\"M66.18,127.02l-.69-.14-.33-.59-.16-.76-.31-.97-.15-1.66-.22-1.43.08-1.82c.17-.3.3-.5.72-.97l.18,3.21.21,1.96.26,1.6L66.18,127.02Z\"/><path d=\"M80.16,81.58l-1.12.34c-.75.02-1.57-.09-2.37-.28l-.11-.19,2.33-.21,1.13-.35,2.63-.74.95-.45.94-.48,1.32-.61.84-.43,1.46-.19-.6.37-1.33.51-.96.51-1.44.69-.7.32L80.16,81.58Z\"/>";
// The first path is the hand-drawn square frame; the rest is the portrait.
// Split into two groups so CSS can show the frame alone (mobile Works header).
const _LOGO_CUT = SITE_LOGO_SVG.indexOf("/>") + 2;
const SITE_LOGO_HTML = '<g class="logo-frame">' + SITE_LOGO_SVG.slice(0, _LOGO_CUT) + "</g>" + '<g class="logo-figure">' + SITE_LOGO_SVG.slice(_LOGO_CUT) + "</g>";
function SiteLogo({
  className
}) {
  return /*#__PURE__*/React.createElement("svg", {
    className: "site-logo" + (className ? " " + className : ""),
    viewBox: SITE_LOGO_VIEWBOX,
    xmlns: "http://www.w3.org/2000/svg",
    fill: "currentColor",
    role: "img",
    "aria-label": "Emirhan Altuner",
    dangerouslySetInnerHTML: {
      __html: SITE_LOGO_HTML
    }
  });
}
window.SiteLogo = SiteLogo;

;/* ── Header.jsx ── */
// Header — inner header shown on every screen except Home.
// Portrait mark (left) + centered text nav. Click mark → home.
function Header({
  page,
  go
}) {
  const items = [["projects", "works"], ["about", "about"], ["contact", "contact"]];
  const isActive = k => page === k || k === "projects" && (page === "projects" || page === "detail");
  return /*#__PURE__*/React.createElement("header", {
    className: "hdr"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap hdr-inner"
  }, /*#__PURE__*/React.createElement("button", {
    className: "logo",
    onClick: () => go("home"),
    "aria-label": "home"
  }, /*#__PURE__*/React.createElement("span", null, "AP")), /*#__PURE__*/React.createElement("nav", {
    className: "hdr-nav"
  }, items.map(([k, label]) => /*#__PURE__*/React.createElement("a", {
    key: k,
    className: "navlink" + (isActive(k) ? " active" : ""),
    onClick: () => go(k)
  }, label)))));
}
window.Header = Header;

;/* ── TopBar.jsx ── */
// TopBar — the single site header used on every page. Logo sits top-left always.
// Three modes by page:
//   • home               → simple nav (projects · about · contact) at the RIGHT corner
//   • projects / detail   → filter group CENTER + (about · contact) RIGHT, caret on active
//   • about / contact     → simple nav CENTER with the active item highlighted + caret
// The header is absolutely positioned over the top band so each page's content can
// begin at a fixed offset (250px / 220px) below it.
// Category ↔ project-tag matching, shared by the top bar and the Works list.
function catTokens(cat) {
  return String(cat || "").toLowerCase().split(/\s*(?:\+|&|,|\band\b)\s*/).map(x => x.trim()).filter(Boolean);
}
function catTagMatch(cat, tag) {
  return catTokens(cat).some(k => tag === k || tag.startsWith(k + " "));
}
function catMatches(cat, p) {
  const tags = String(p.disciplines || p.tags || "").toLowerCase().split(",").map(x => x.trim()).filter(Boolean);
  return tags.some(t => catTagMatch(cat, t));
}
window.catMatches = catMatches;
function TopBar({
  page,
  filter,
  setFilter,
  go,
  projects,
  filterOrder
}) {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [projOpen, setProjOpen] = React.useState(false);
  const [pickOpen, setPickOpen] = React.useState(false); // mobile Works: category picker
  React.useEffect(() => {
    setPickOpen(false);
  }, [page, filter]);
  // Tap anywhere outside the category menu closes it (and doesn't open a project).
  React.useEffect(() => {
    if (!pickOpen) return;
    const onDown = e => {
      if (e.target.closest && e.target.closest(".proj-pick")) return;
      e.preventDefault();
      e.stopPropagation();
      setPickOpen(false);
    };
    document.addEventListener("click", onDown, true);
    return () => document.removeEventListener("click", onDown, true);
  }, [pickOpen]);
  // Add a subtle border when page is scrolled
  // Toggle a hairline/pin state once the page is scrolled. Re-run on every page
  // change so a stale `.scrolled` from a previous page is cleared the moment a
  // fresh page loads at scrollTop 0 (e.g. about/contact open with the logo at
  // its landing position, then pin as you actually scroll).
  React.useEffect(() => {
    const el = document.querySelector(".topbar");
    const onScroll = () => el && el.classList.toggle("scrolled", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, [page]);
  // Top-bar categories = the panel's category list, in the panel's order (empty
  // slots skipped). A category matches a project through its parts: "exhibition
  // design + production" matches projects tagged "exhibition design" OR
  // "production"; "web" also matches "web projects" (see catMatches). Any tag no
  // category covers still auto-appears after them (alphabetically), so a new
  // discipline never goes missing.
  const filters = React.useMemo(() => {
    const cats = [];
    (filterOrder || []).forEach(name => {
      const n = String(name || "").toLowerCase().trim();
      if (n && !cats.includes(n)) cats.push(n);
    });
    const extra = new Set();
    (projects || []).forEach(p => {
      String(p.disciplines || p.tags || "").split(",").forEach(t => {
        const tag = t.trim().toLowerCase();
        if (!tag || tag === "production") return;
        if (!cats.some(c => catTagMatch(c, tag))) extra.add(tag);
      });
    });
    return [["all", "selected"], ...cats.map(c => [c, c]), ...[...extra].sort().map(t => [t, t])];
  }, [projects, filterOrder]);
  const simple = [["projects", "works"], ["about", "about"], ["contact", "contact"]];
  const mode = page === "home" ? "home" : page === "about" || page === "contact" ? "info" : "filter"; // projects + detail

  const pick = k => {
    setFilter(k);
    go("projects");
  };
  // Navigating to projects from the plain nav (home/about/contact) always
  // resets the filter to "selected" (all) so you land on the full list.
  const goProjects = () => {
    setFilter("all");
    go("projects");
  };

  // Mobile menu helpers — close the panel, then navigate / pick a filter.
  const goM = (p, id) => {
    setMenuOpen(false);
    setProjOpen(false);
    go(p, id);
  };
  const pickM = k => {
    setMenuOpen(false);
    setProjOpen(false);
    pick(k);
  };
  // Mobile: a slim cream bar holds only the logo + hamburger. The menu itself
  // is a full-width cream panel that slides DOWN from under the bar (below).
  const mobileNav = /*#__PURE__*/React.createElement("div", {
    className: "topbar-mobile"
  }, /*#__PURE__*/React.createElement("button", {
    className: "hamburger",
    "aria-label": "menu",
    "aria-expanded": menuOpen,
    onClick: () => setMenuOpen(o => !o)
  }, menuOpen ? "\u00D7" : "\u2630"));
  // Full-width slide-down panel. Always rendered (so the slide can animate);
  // visibility + slide are driven by the `open` class. works · about · contact,
  // with the category list tucked under works (tap the caret to reveal).
  const mobileMenu = /*#__PURE__*/React.createElement("div", {
    className: "mobile-menu" + (menuOpen ? " open" : "")
  }, /*#__PURE__*/React.createElement("button", {
    className: "mm-item",
    onClick: () => {
      setMenuOpen(false);
      setProjOpen(false);
      if (setFilter) setFilter("all");
      go("projects");
    }
  }, /*#__PURE__*/React.createElement("span", null, "Works"), /*#__PURE__*/React.createElement("span", {
    className: "mm-caret" + (projOpen ? " open" : ""),
    onClick: e => {
      e.stopPropagation();
      setProjOpen(o => !o);
    }
  }, "\u2304")), projOpen && /*#__PURE__*/React.createElement("div", {
    className: "mm-sub"
  }, filters.map(([k, label]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: "mm-subitem" + (filter === k ? " active" : ""),
    onClick: () => pickM(k)
  }, label))), /*#__PURE__*/React.createElement("button", {
    className: "mm-item",
    onClick: () => goM("about")
  }, "About"), /*#__PURE__*/React.createElement("button", {
    className: "mm-item",
    onClick: () => goM("contact")
  }, "Contact"));

  // label whose width is reserved at bold, so the active state never shifts neighbors
  const Label = ({
    text
  }) => /*#__PURE__*/React.createElement("span", {
    className: "tlabel",
    "data-t": text
  }, /*#__PURE__*/React.createElement("span", null, text));
  const logo = /*#__PURE__*/React.createElement("button", {
    className: "topbar-logo",
    onClick: () => go("home"),
    "aria-label": "home"
  }, /*#__PURE__*/React.createElement(SiteLogo, null));

  // filter group (center) — used on projects / detail
  const filterNav = /*#__PURE__*/React.createElement("nav", {
    className: "topbar-center"
  }, filters.map(([k, label]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: "tf" + (filter === k && page !== "detail" ? " active" : ""),
    onClick: () => pick(k)
  }, /*#__PURE__*/React.createElement(Label, {
    text: label
  }), filter === k && /*#__PURE__*/React.createElement("span", {
    className: "caret" + (page === "detail" ? " caret-up" : "")
  }, "\u2304"))));

  // simple nav — used on home (right) and about/contact (right, active highlighted)
  const simpleNav = cls => /*#__PURE__*/React.createElement("nav", {
    className: cls
  }, simple.map(([k, label]) => {
    const active = mode === "info" && page === k;
    return /*#__PURE__*/React.createElement("button", {
      key: k,
      className: "tf",
      onClick: () => k === "projects" ? goProjects() : go(k)
    }, /*#__PURE__*/React.createElement(Label, {
      text: label
    }), active && /*#__PURE__*/React.createElement("span", {
      className: "caret"
    }, "\u2304"));
  }));
  let center, right;
  if (mode === "filter") {
    center = filterNav;
    right = /*#__PURE__*/React.createElement("nav", {
      className: "topbar-right"
    }, /*#__PURE__*/React.createElement("a", {
      className: "tf",
      onClick: () => go("about")
    }, /*#__PURE__*/React.createElement(Label, {
      text: "about"
    })), /*#__PURE__*/React.createElement("a", {
      className: "tf",
      onClick: () => go("contact")
    }, /*#__PURE__*/React.createElement(Label, {
      text: "contact"
    })));
  } else if (mode === "info") {
    center = /*#__PURE__*/React.createElement("nav", {
      className: "topbar-center"
    });
    right = simpleNav("topbar-right");
  } else {
    // home
    center = /*#__PURE__*/React.createElement("nav", {
      className: "topbar-center"
    });
    right = simpleNav("topbar-right");
  }

  // Works (projects) page: same header as the landing (logo centred, About /
  // Contact right) with the category row centred underneath. "selected" shows
  // as "Featured", followed by a thin divider; labels are title-cased.
  const titleCase = t => String(t || "").replace(/\b\w/g, c => c.toUpperCase());
  // Mobile only (Works page): the current category top-right with an arrow;
  // tap to open the list of the others.
  const projPick = /*#__PURE__*/React.createElement("div", {
    className: "proj-pick" + (pickOpen ? " open" : "")
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "pp-btn",
    "aria-expanded": pickOpen,
    onClick: () => setPickOpen(o => !o)
  }, /*#__PURE__*/React.createElement("svg", {
    className: "pp-arrow",
    viewBox: "0 0 12 12",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 4.5 6 8.5 10 4.5",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.2"
  })), /*#__PURE__*/React.createElement("span", null, filter === "all" ? "Featured" : titleCase((filters.find(([k]) => k === filter) || [filter, filter])[1]))), /*#__PURE__*/React.createElement("div", {
    className: "pp-list"
  }, filters.filter(([k]) => page !== "projects" || k !== filter).map(([k, label]) => /*#__PURE__*/React.createElement("button", {
    type: "button",
    key: k,
    className: "pp-item",
    onClick: () => {
      setPickOpen(false);
      pick(k);
    }
  }, k === "all" ? "Featured" : titleCase(label)))));
  if (page === "projects") {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("header", {
      className: "topbar topbar-home topbar-projects fade"
    }, /*#__PURE__*/React.createElement("nav", {
      className: "topbar-left"
    }), logo, /*#__PURE__*/React.createElement("nav", {
      className: "topbar-right"
    }, /*#__PURE__*/React.createElement("button", {
      className: "tf",
      onClick: () => go("about")
    }, /*#__PURE__*/React.createElement(Label, {
      text: "About"
    })), /*#__PURE__*/React.createElement("button", {
      className: "tf",
      onClick: () => go("contact")
    }, /*#__PURE__*/React.createElement(Label, {
      text: "Contact"
    }))), projPick, /*#__PURE__*/React.createElement("nav", {
      className: "topbar-center proj-filters"
    }, filters.map(([k, label], idx) => /*#__PURE__*/React.createElement(React.Fragment, {
      key: k
    }, /*#__PURE__*/React.createElement("button", {
      className: "tf" + (filter === k ? " active" : ""),
      onClick: () => pick(k)
    }, /*#__PURE__*/React.createElement(Label, {
      text: k === "all" ? "Featured" : titleCase(label)
    })), idx === 0 && /*#__PURE__*/React.createElement("span", {
      className: "pf-sep",
      "aria-hidden": "true"
    })))), mobileNav), mobileMenu);
  }

  // About / Contact / project detail: same header as the landing (logo
  // centred, full-orange nav). The page you're on is left out of the nav.
  // On detail the filter row is still rendered for the mobile layout only.
  // From a project page "Works" returns to the list you came from (its
  // category kept — the list scrolls back to this project); from About /
  // Contact it opens the full Featured list.
  const backToWorks = () => page === "detail" ? go("projects") : goProjects();
  if (mode === "info" || page === "detail") {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("header", {
      className: "topbar topbar-home topbar-inner fade"
    }, /*#__PURE__*/React.createElement("nav", {
      className: "topbar-left"
    }, /*#__PURE__*/React.createElement("button", {
      className: "tf",
      onClick: backToWorks
    }, /*#__PURE__*/React.createElement(Label, {
      text: "Works"
    }))), logo, /*#__PURE__*/React.createElement("nav", {
      className: "topbar-right"
    }, page !== "about" && /*#__PURE__*/React.createElement("button", {
      className: "tf",
      onClick: () => go("about")
    }, /*#__PURE__*/React.createElement(Label, {
      text: "About"
    })), page !== "contact" && /*#__PURE__*/React.createElement("button", {
      className: "tf",
      onClick: () => go("contact")
    }, /*#__PURE__*/React.createElement(Label, {
      text: "Contact"
    }))), page === "detail" && filterNav, page === "detail" && /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "proj-works",
      onClick: backToWorks
    }, "Works"), mobileNav), mobileMenu);
  }

  // Landing: Works left · logo centred · About / Contact right, all full orange.
  if (mode === "home") {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("header", {
      className: "topbar topbar-home fade"
    }, /*#__PURE__*/React.createElement("nav", {
      className: "topbar-left"
    }, /*#__PURE__*/React.createElement("button", {
      className: "tf",
      onClick: goProjects
    }, /*#__PURE__*/React.createElement(Label, {
      text: "Works"
    }))), logo, /*#__PURE__*/React.createElement("nav", {
      className: "topbar-right"
    }, /*#__PURE__*/React.createElement("button", {
      className: "tf",
      onClick: () => go("about")
    }, /*#__PURE__*/React.createElement(Label, {
      text: "About"
    })), /*#__PURE__*/React.createElement("button", {
      className: "tf",
      onClick: () => go("contact")
    }, /*#__PURE__*/React.createElement(Label, {
      text: "Contact"
    }))), mobileNav), mobileMenu);
  }
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("header", {
    className: "topbar fade"
  }, logo, center, right, mobileNav), mobileMenu);
}
window.TopBar = TopBar;

;/* ── Home.jsx ── */
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Home — landing page. ONE large project visual anchored flush to the BOTTOM of the
// screen, horizontally centered, cross-fading through the pinned projects on a timer.
// No text sits on the images. HOVER an image: it turns orange (duotone) and the
// project's title (Zodiak italic), disciplines and year appear over it in blue; the
// whole image is then one link to the project. Rotation keeps going while hovered;
// it pauses only while a file is dragged over the stage, so drops land on the right slot.
// A custom dot cursor follows the mouse on desktop: orange, white over the image.
//
// ── Visuals ──
// Projects with a file in images/<id>.webp show it by default; DRAG a new image onto
// the stage (or click an empty one) to replace it. Drops persist and keep their ratio.
const HOME_IMAGES = {
  "forward-march": "images/forward-march.webp",
  "90s-onstage": "images/90s-onstage.webp",
  "climavore": "images/climavore.webp",
  "no-records": "images/no-records.webp",
  "trash": "images/trash.webp",
  "one-and-many": "images/one-and-many.webp",
  "little-did-they-know": "images/little-did-they-know.webp"
};
// Fixed display order on the landing rotation (first → last).
const HOME_ORDER = ["trash", "no-records", "one-and-many", "90s-onstage", "climavore", "little-did-they-know", "forward-march"];
// Natural aspect ratios (w/h) of the default images, so the caption can magnet to the
// image edge before the bitmap has even decoded. A dropped image updates this on load.
const HOME_RATIOS = {
  "forward-march": 1920 / 1440,
  "90s-onstage": 1920 / 1280,
  "three-seas": 1920 / 1280,
  "no-records": 1920 / 1280,
  "trash": 1920 / 1280,
  "one-and-many": 1920 / 1084,
  "little-did-they-know": 1920 / 1280
};
const ROTATE_MS = 5000; // image changes every 5 seconds

function Home({
  go,
  setFilter,
  projects,
  isPublished,
  editing,
  homePinned,
  titleColors
}) {
  // Landing shows pinned projects in author-defined order.
  // Fallback to HOME_ORDER+HOME_IMAGES when homePinned is empty.
  const pinned = homePinned || {};
  const pinnedIds = Object.entries(pinned).sort((a, b) => a[1] - b[1]).map(([id]) => id);
  const shown = pinnedIds.map(id => projects.find(p => p.id === id)).filter(Boolean).filter(p => editing || (isPublished ? isPublished(p) : true));
  const [i, setI] = React.useState(0);
  const [paused, setPaused] = React.useState(false); // file dragged over the stage
  const [hover, setHover] = React.useState(false); // mouse over the image
  // Phones: each new picture shows in its own colours for a moment, then
  // eases into the orange duotone (CSS keys off .is-toned, mobile only).
  const [toned, setToned] = React.useState(false);
  React.useEffect(() => {
    setToned(false);
    const t = setTimeout(() => setToned(true), 1600);
    return () => clearTimeout(t);
  }, [i]);
  const stageRef = React.useRef(null);
  const dragDepth = React.useRef(0);
  // Safety net: any drop / drag end anywhere un-pauses the rotation.
  React.useEffect(() => {
    const reset = () => {
      dragDepth.current = 0;
      setPaused(false);
    };
    window.addEventListener("drop", reset);
    window.addEventListener("dragend", reset);
    return () => {
      window.removeEventListener("drop", reset);
      window.removeEventListener("dragend", reset);
    };
  }, []);
  React.useEffect(() => {
    // Keeps rotating while hovered too (the title block follows the image);
    // only a file dragged over the stage pauses it.
    if (paused || !shown.length) return;
    const id = setInterval(() => setI(n => (n + 1) % shown.length), ROTATE_MS);
    return () => clearInterval(id);
  }, [paused, shown.length]);
  const current = shown[i] || shown[0];
  // Disciplines two per line, joined with " + ": a third one starts a new line.
  // "exhibition design, production, communication design" →
  //   Exhibition Design + Production
  //   Communication Design
  const discList = current ? String(current.disciplines || current.tags || "").split(",").map(t => t.trim()).filter(Boolean).map(t => t.replace(/\b\w/g, c => c.toUpperCase())) : [];
  const discLines = [];
  for (let k = 0; k < discList.length; k += 2) discLines.push(discList.slice(k, k + 2).join(" + "));
  return /*#__PURE__*/React.createElement("div", {
    className: "home-hero fade"
  }, /*#__PURE__*/React.createElement("nav", {
    className: "home-mobile-nav"
  }, /*#__PURE__*/React.createElement("button", {
    className: "hm-logo",
    onClick: () => go("home"),
    "aria-label": "home"
  }, /*#__PURE__*/React.createElement(SiteLogo, null)), /*#__PURE__*/React.createElement("div", {
    className: "hm-links"
  }, /*#__PURE__*/React.createElement("button", {
    className: "hm-link",
    onClick: () => {
      if (setFilter) setFilter("all");
      go("projects");
    }
  }, "Works"), /*#__PURE__*/React.createElement("button", {
    className: "hm-link",
    onClick: () => go("about")
  }, "About"), /*#__PURE__*/React.createElement("button", {
    className: "hm-link",
    onClick: () => go("contact")
  }, "Contact"))), /*#__PURE__*/React.createElement("div", {
    className: "home-stage" + (hover && !editing && !paused ? " is-hover" : "") + (paused ? " is-drag" : "") + (toned ? " is-toned" : ""),
    ref: stageRef,
    onDragEnter: () => {
      dragDepth.current++;
      setPaused(true);
    },
    onDragLeave: () => {
      dragDepth.current = Math.max(0, dragDepth.current - 1);
      if (!dragDepth.current) setPaused(false);
    },
    onDrop: () => {
      dragDepth.current = 0;
      setPaused(false);
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "home-figure"
  }, shown.map((p, idx) => {
    const src = HOME_IMAGES[p.id];
    return /*#__PURE__*/React.createElement("image-slot", _extends({
      key: p.id,
      id: "home-" + p.id,
      shape: "rect",
      fit: "cover",
      position: "50% 50%"
    }, src ? {
      src
    } : {}, {
      "data-store-width": "2600",
      "data-store": "home",
      class: idx === i ? "on" : "",
      placeholder: "drop image — " + p.title
    }));
  }), /*#__PURE__*/React.createElement("div", {
    className: "home-tint",
    "aria-hidden": "true"
  }), current && !editing && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "home-hit",
    "aria-label": "Open " + current.title,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onClick: () => go("detail", current.id)
  }, /*#__PURE__*/React.createElement("span", {
    className: "home-cap",
    key: current.id
  }, /*#__PURE__*/React.createElement("span", {
    className: "home-ttl"
  }, current.title), discLines.length > 0 && /*#__PURE__*/React.createElement("span", {
    className: "home-sub"
  }, discLines.map((l, k) => /*#__PURE__*/React.createElement("span", {
    key: k,
    className: "home-sub-line"
  }, l))), current.year && /*#__PURE__*/React.createElement("span", {
    className: "home-sub home-yr"
  }, current.year))))));
}
window.Home = Home;

// SiteCursor — the dot cursor, on every page (desktop / fine pointer only).
// Orange dot; grows over links & buttons; over a picture-link (the landing image,
// a Works row) it grows and turns white with an orange outline.
function SiteCursor({
  editing
}) {
  const dotRef = React.useRef(null);
  React.useEffect(() => {
    const fine = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const dot = dotRef.current;
    if (!fine || !dot) return;
    const move = e => {
      dot.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px) translate(-50%,-50%)";
      dot.classList.add("show");
      const t = e.target && e.target.closest ? e.target : null;
      // over the editing panel the normal pointer shows instead of the dot
      if (t && t.closest(".twk-panel")) {
        dot.classList.remove("show");
        return;
      }
      const img = !!(t && t.closest(".home-hit, .work-row"));
      dot.classList.toggle("on-img", img);
      dot.classList.toggle("on-link", !img && !!(t && t.closest("button, a, [role=button]")));
    };
    const leave = () => dot.classList.remove("show");
    window.addEventListener("mousemove", move, {
      passive: true
    });
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, [editing]);
  if (editing) return null;
  // Portalled to <body> so no page's transformed wrapper can pin it.
  return ReactDOM.createPortal(/*#__PURE__*/React.createElement("div", {
    className: "home-cursor",
    ref: dotRef,
    "aria-hidden": "true"
  }), document.body);
}
window.SiteCursor = SiteCursor;

;/* ── Projects.jsx ── */
// Projects — hairline works ledger. Desktop look (big Zodiak Light titles on orange
// hairlines) lives in the .page-projects CSS; mobile keeps its own compact list.
//
// Hover (desktop, fine pointer): the title glides right and turns orange italic,
// and the project's first image pops up beside the mouse and follows it with a
// soft, eased lag. Preview images are preloaded in the background on open.
//
// Rows always navigate to the detail page on click. Title / year / categories are
// edited on each project's detail page; App feeds this list header-merged projects.

// The preview picture of a project: the image chosen in the panel on its page
// ("Works hover image", stored as p.hoverImage), else the first image on its
// page (top-most, then left-most).
function previewBlockId(p, layout) {
  const imgs = (layout || []).filter(x => x.type === "image");
  if (p.hoverImage && imgs.some(b => b.id === p.hoverImage)) return p.hoverImage;
  const b = imgs.slice().sort((a, c) => a.y - c.y || a.x - c.x)[0];
  return b ? b.id : null;
}
window.previewBlockId = previewBlockId;
function previewSlotId(p, layouts) {
  const id = previewBlockId(p, layouts && layouts[p.id] || p.layout || []);
  return id ? p.id + "-" + id : null;
}

// ── Background: a soft colour glow from an edge of the page, picked at random
// (colour + position) on load and again on every project hover, cross-faded.
// Colours are not tied to projects. The glow stays near the edges; the middle
// of the page stays cream.
const WORKS_BG_COLORS = ["#efb34d", "#e8914a", "#e88f7b", "#ecdb9a", "#b8ae6f", "#f3d244", "#f2a27c"];
// Directions the glow can rise from (CSS gradient angles): bottom-left corner,
// bottom-right corner, the bottom edge; each varies a little at random.
const WORKS_BG_DIRS = [[30, 55], [305, 330], [-8, 8]];
function worksBgGradient(color, angle) {
  const h = color.replace("#", ""),
    r = parseInt(h.slice(0, 2), 16),
    g = parseInt(h.slice(2, 4), 16),
    b = parseInt(h.slice(4, 6), 16);
  const c = a => "rgba(" + r + "," + g + "," + b + "," + a + ")";
  return "linear-gradient(" + angle + "deg, " + c(0.92) + " 0%, " + c(0.55) + " 18%, " + c(0.18) + " 40%, " + c(0) + " 62%)";
}

// The Works list for a filter, in display order — shared with the project
// page's previous / next links so they step through exactly this list.
function worksList(projects, filter, isPublished, editing) {
  return projects.filter(p => filter === "all" ? p.selected !== false : window.catMatches ? window.catMatches(filter, p) : (p.disciplines || p.tags || "").toLowerCase().includes(filter))
  // Drafts ("Show in website" off) are hidden from the live ledger. In Edit mode they
  // stay listed (marked "draft") so you can reach and keep working on them.
  .filter(p => editing || (isPublished ? isPublished(p) : true))
  // newest first — sort by year descending (stable, so same-year order is preserved)
  .slice().sort((a, b) => Number(b.year) - Number(a.year));
}
window.worksList = worksList;
function Projects({
  projects,
  filter,
  go,
  isPublished,
  editing,
  layouts
}) {
  const rows = worksList(projects, filter, isPublished, editing);

  // ── Cursor-following preview ──
  const [hoverSlot, setHoverSlot] = React.useState(null);
  const [seen, setSeen] = React.useState([]); // slots hovered at least once (lazy load)
  const boxRef = React.useRef(null);
  const enabled = React.useMemo(() => {
    try {
      return window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1101px)").matches;
    } catch (e) {
      return false;
    }
  }, []);
  // Visibility as seen by the animation loop: when the preview (re)appears after
  // being hidden for a moment, it snaps to the cursor and fades in on the spot
  // instead of sliding over from where it last was (or from off-screen).
  const showRef = React.useRef({
    on: false,
    hiddenAt: 0,
    snap: true
  });
  React.useEffect(() => {
    const st = showRef.current,
      on = !!(hoverSlot && !editing);
    if (on && !st.on && performance.now() - st.hiddenAt > 300) st.snap = true;
    if (!on && st.on) st.hiddenAt = performance.now();
    st.on = on;
  }, [hoverSlot, editing]);
  React.useEffect(() => {
    if (!enabled) return;
    const target = {
        x: 0,
        y: 0
      },
      cur = {
        x: 0,
        y: 0
      };
    let raf = 0,
      moved = false;
    const place = () => {
      const box = boxRef.current;
      if (box && moved) {
        const w = box.offsetWidth,
          h = box.offsetHeight;
        // beside the cursor (to its right, a bit above), kept inside the window
        const tx = target.x + 28; // free to run off the right edge
        const ty = Math.max(16, Math.min(target.y - h * 0.36, window.innerHeight - h - 16));
        if (showRef.current.snap) {
          cur.x = tx;
          cur.y = ty;
          showRef.current.snap = false;
        }
        cur.x += (tx - cur.x) * 0.16; // soft lag
        cur.y += (ty - cur.y) * 0.16;
        box.style.transform = "translate3d(" + cur.x.toFixed(1) + "px," + cur.y.toFixed(1) + "px,0)";
      }
      raf = requestAnimationFrame(place);
    };
    const move = e => {
      target.x = e.clientX;
      target.y = e.clientY;
      moved = true;
    };
    window.addEventListener("mousemove", move, {
      passive: true
    });
    raf = requestAnimationFrame(place);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);
  // background cross-fade between two stacked layers
  const bgA = React.useRef(null),
    bgB = React.useRef(null);
  const bgState = React.useRef({
    active: 0,
    key: ""
  });
  const nextBg = React.useCallback(() => {
    const st = bgState.current,
      layers = [bgA.current, bgB.current];
    if (!layers[0] || !layers[1]) return;
    let color,
      at,
      key,
      guard = 0;
    do {
      color = WORKS_BG_COLORS[Math.floor(Math.random() * WORKS_BG_COLORS.length)];
      const d = Math.floor(Math.random() * WORKS_BG_DIRS.length),
        [lo, hi] = WORKS_BG_DIRS[d];
      at = Math.round(lo + Math.random() * (hi - lo));
      key = color + "|" + d;
    } while ((key === st.key || st.key && st.key.split("|")[0] === color) && ++guard < 12);
    const incoming = layers[1 - st.active],
      outgoing = layers[st.active];
    incoming.style.backgroundImage = worksBgGradient(color, at);
    incoming.classList.add("on");
    outgoing.classList.remove("on");
    st.active = 1 - st.active;
    st.key = key;
  }, []);
  React.useEffect(() => {
    nextBg();
  }, [nextBg]);
  const lastRow = React.useRef(null);
  // Preload: shortly after the page opens, mount every listed project's
  // preview picture in the (hidden) preview box, a few at a time from the top
  // of the list down, so hovering shows it at once instead of fetching then.
  // Phones / narrow screens: no hover, so the row crossing the middle of the
  // screen while you scroll becomes the "active" one (title slides right,
  // orange italic) and its picture shows as a thumbnail bottom-right.
  const mobile = React.useMemo(() => {
    try {
      return !enabled && window.matchMedia("(max-width: 1100px)").matches;
    } catch (e) {
      return false;
    }
  }, [enabled]);
  const listRef = React.useRef(null);
  const holdRef = React.useRef(null); // {id, until}: keep the returned-to row active briefly
  // Back from a project page: land on that project's row, not the top.
  React.useEffect(() => {
    const id = window.__worksReturnTo;
    window.__worksReturnTo = null;
    if (!id || !listRef.current) return;
    holdRef.current = {
      id,
      until: performance.now() + 600
    };
    const el = listRef.current.querySelector('.work-row[data-pid="' + String(id).replace(/"/g, "") + '"]');
    if (el) {
      const r = el.getBoundingClientRect();
      window.scrollTo(0, Math.max(0, window.scrollY + r.top - window.innerHeight * 0.4));
    }
  }, []);
  const [activeId, setActiveId] = React.useState(null);
  const rowIds = rows.map(p => p.id).join("|");
  React.useEffect(() => {
    if (!mobile || editing) {
      setActiveId(null);
      return;
    }
    let raf = 0;
    const pick = () => {
      raf = 0;
      const list = listRef.current;
      if (!list) return;
      const hold = holdRef.current;
      if (hold && performance.now() < hold.until) {
        setActiveId(hold.id);
        return;
      }
      // The "reading line" is the middle of the screen; at the very end of the
      // page the last project is the active one.
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (window.scrollY >= max - 4) {
        const rowsEl = list.querySelectorAll(".work-row[data-pid]");
        const last = rowsEl[rowsEl.length - 1];
        if (last) {
          setActiveId(last.getAttribute("data-pid"));
          return;
        }
      }
      // Near the top the line starts higher (so the first projects, which can
      // never reach the middle, get their turn) and settles at mid-screen.
      const mid = window.innerHeight * (0.24 + 0.26 * Math.min(1, window.scrollY / (window.innerHeight * 0.45)));
      let best = null,
        bestD = Infinity;
      if (window.scrollY < 8) {
        // at the very top the first project is the active one
        const first = list.querySelector(".work-row[data-pid]");
        if (first) {
          setActiveId(first.getAttribute("data-pid"));
          return;
        }
      }
      list.querySelectorAll(".work-row[data-pid]").forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        const d = mid >= r.top && mid <= r.bottom ? 0 : Math.min(Math.abs(r.top - mid), Math.abs(r.bottom - mid));
        if (d < bestD) {
          bestD = d;
          best = el.getAttribute("data-pid");
        }
      });
      setActiveId(best);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(pick);
    };
    // Rows that can never be centred (the first few) don't snap, so the top of
    // the list scrolls freely; the rest settle with the active row mid-screen.
    const markSnap = () => {
      const list = listRef.current;
      if (!list) return;
      list.querySelectorAll(".work-row[data-pid]").forEach(el => {
        const docCenter = el.getBoundingClientRect().top + window.scrollY + el.offsetHeight / 2;
        el.classList.toggle("no-snap", docCenter < window.innerHeight / 2 + 4);
      });
    };
    markSnap();
    window.addEventListener("resize", markSnap);
    pick();
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("resize", markSnap);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [mobile, editing, rowIds]);
  // The background glow changes more calmly on phones: every 3–4 projects
  // you scroll past, not on each one.
  const bgCount = React.useRef({
    n: 0,
    every: 3
  });
  React.useEffect(() => {
    if (!activeId || activeId === lastRow.current) return;
    lastRow.current = activeId;
    const c = bgCount.current;
    if (++c.n >= c.every) {
      c.n = 0;
      c.every = 3 + Math.round(Math.random());
      nextBg();
    }
  }, [activeId]);
  const activeProject = activeId ? rows.find(p => p.id === activeId) : null;
  const activeSlot = activeProject ? previewSlotId(activeProject, layouts) : null;
  // Make sure the active project's picture is mounted right away (don't wait
  // for the background preload to reach it).
  React.useEffect(() => {
    if (activeSlot) setSeen(s => s.includes(activeSlot) ? s : [...s, activeSlot]);
  }, [activeSlot]);
  const slotKey = editing || !(enabled || mobile) ? "" : rows.map(p => previewSlotId(p, layouts)).filter(Boolean).join("|");
  React.useEffect(() => {
    if (!slotKey) return;
    const queue = slotKey.split("|");
    let i = 0,
      t = 0;
    const step = () => {
      const batch = queue.slice(i, i + 3);
      i += 3;
      setSeen(s => {
        const add = batch.filter(id => !s.includes(id));
        return add.length ? [...s, ...add] : s;
      });
      if (i < queue.length) t = setTimeout(step, 180);
    };
    t = setTimeout(step, 250);
    return () => clearTimeout(t);
  }, [slotKey]);
  const enter = (slot, pid) => {
    if (pid && pid !== lastRow.current) {
      lastRow.current = pid;
      nextBg();
    }
    if (!enabled || editing || !slot) return;
    setHoverSlot(slot);
    setSeen(s => s.includes(slot) ? s : [...s, slot]);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "projects fade"
  }, /*#__PURE__*/React.createElement("div", {
    className: "works2",
    ref: listRef
  }, rows.map(p => {
    const draft = isPublished && !isPublished(p);
    const slot = previewSlotId(p, layouts);
    return /*#__PURE__*/React.createElement("div", {
      className: "work-row" + (draft ? " is-draft" : "") + (p.id === activeId ? " is-active" : ""),
      key: p.id,
      "data-pid": p.id,
      onClick: () => go("detail", p.id),
      onMouseEnter: () => enter(slot, p.id),
      onMouseLeave: () => setHoverSlot(null)
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-ttl"
    }, p.title, draft && /*#__PURE__*/React.createElement("span", {
      className: "draft-tag"
    }, "draft")), /*#__PURE__*/React.createElement("div", {
      className: "w-meta"
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-yr"
    }, p.year), /*#__PURE__*/React.createElement("div", {
      className: "w-tags"
    }, String(p.disciplines || p.tags || "").split(",").map(t => t.trim()).filter(Boolean).map(t => t.replace(/\b\w/g, c => c.toUpperCase())).join(", "))));
  })), ReactDOM.createPortal(/*#__PURE__*/React.createElement("div", {
    className: "works-bg",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("div", {
    ref: bgA
  }), /*#__PURE__*/React.createElement("div", {
    ref: bgB
  })), document.body), enabled && ReactDOM.createPortal(/*#__PURE__*/React.createElement("div", {
    className: "work-preview" + (hoverSlot && !editing ? " on" : ""),
    ref: boxRef,
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wp-inner"
  }, seen.map(id => /*#__PURE__*/React.createElement("image-slot", {
    key: id,
    id: id,
    shape: "rect",
    fit: "cover",
    position: "50% 50%",
    "data-thumb": "",
    class: id === hoverSlot ? "on" : ""
  })))), document.body), mobile && !editing && ReactDOM.createPortal(/*#__PURE__*/React.createElement("div", {
    className: "work-thumb" + (activeSlot ? " on" : ""),
    "aria-hidden": "true"
  }, seen.map(id => /*#__PURE__*/React.createElement("image-slot", {
    key: id,
    id: id,
    shape: "rect",
    fit: "cover",
    position: "50% 50%",
    "data-thumb": "",
    class: id === activeSlot ? "on" : "",
    style: {
      opacity: id === activeSlot ? 1 : 0,
      zIndex: id === activeSlot ? 2 : 1
    }
  }))), document.body));
}
window.Projects = Projects;

;/* ── MediaGrid.jsx ── */
// MediaGrid — the 2D coordinate grid for a project page.
// Block types: image (drop slot), text (prose), link (clickable text → URL), video.
//
// Normalize a user-typed link target: keep absolute/mailto/tel/anchor as-is,
// otherwise assume https://. Empty → undefined (renders as a non-navigating box).
function linkHref(h) {
  const s = (h || "").trim();
  if (!s) return undefined;
  if (/^(https?:\/\/|mailto:|tel:|\/|#)/i.test(s)) return s;
  return "https://" + s;
}
// Inline <a> tags authored inside a TEXT block (e.g. instagram / linkedin links
// in Contact) don't carry target/rel, so clicking them tries to navigate the
// host frame — which the editor's sandboxed preview blocks. Force every external
// anchor to open in a new tab. Internal SPA links (data-goto) are left untouched
// so the wrapper's click handler can route them.
function externalizeLinks(html) {
  if (!html) return html;
  return html.replace(/<a\b([^>]*)>/gi, function (m, attrs) {
    if (/data-goto/i.test(attrs)) return m; // internal navigation
    if (/target\s*=/i.test(attrs)) return m; // author set one already
    return '<a' + attrs + ' target="_blank" rel="noopener noreferrer">';
  });
}
//
// Video blocks are sized like images (height = w × ratio, default 16/9). For
// YouTube/Vimeo we render a lightweight "facade" — just the poster thumbnail + a
// play button — and only load the real player <iframe> when clicked, so several
// videos on a page cost almost nothing until played. A direct .mp4/.webm URL plays
// inline via a native <video> element.
function parseVideo(url) {
  const u = (url || "").trim();
  let m;
  if (!u) return {
    kind: "none"
  };
  if (m = u.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{6,})/i)) return {
    kind: "youtube",
    id: m[1]
  };
  if (m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/i)) return {
    kind: "vimeo",
    id: m[1]
  };
  if (/\.(mp4|webm|ogv|ogg|mov)(\?.*)?$/i.test(u)) return {
    kind: "file",
    src: u
  };
  return {
    kind: "unknown"
  };
}

// Fetch a Vimeo video's REAL-aspect-ratio thumbnail via the public oEmbed endpoint
// (JSONP, so it works straight from a static host like GitHub Pages with no API key).
// Returns the fallback (16:9 vumbnail) until the true-ratio poster resolves. For a
// vertical 83:117 video this yields a vertical poster, so the facade no longer crops.
function useVimeoPoster(id, fallback) {
  const [src, setSrc] = React.useState(fallback);
  React.useEffect(() => {
    setSrc(fallback);
    if (!id) return;
    const cb = "__vmcb_" + id + "_" + Math.random().toString(36).slice(2);
    const script = document.createElement("script");
    const cleanup = () => {
      try {
        delete window[cb];
      } catch (e) {
        window[cb] = undefined;
      }
      if (script.parentNode) script.parentNode.removeChild(script);
    };
    window[cb] = data => {
      if (data && data.thumbnail_url) {
        // bump the served thumbnail up to ~1000px wide while keeping its real ratio
        const hi = data.thumbnail_url.replace(/_\d+x\d+/, "_1000");
        setSrc(hi);
      }
      cleanup();
    };
    script.onerror = cleanup;
    script.src = "https://vimeo.com/api/oembed.json?width=1000&url=" + encodeURIComponent("https://vimeo.com/" + id) + "&callback=" + cb;
    document.body.appendChild(script);
    return cleanup;
  }, [id, fallback]);
  return src;
}
function GridVideo({
  url,
  editing,
  posterId,
  store
}) {
  const [play, setPlay] = React.useState(false);
  const v = parseVideo(url);
  // Vimeo's TRUE-ratio thumbnail (matches vertical/portrait videos) is fetched from its
  // oEmbed endpoint via JSONP. vumbnail.com is only a 16:9 fallback used until it resolves.
  const vimeoPoster = useVimeoPoster(v.kind === "vimeo" ? v.id : null, v.kind === "vimeo" ? "https://vumbnail.com/" + v.id + ".jpg" : null);
  if (v.kind === "file") return /*#__PURE__*/React.createElement("video", {
    className: "gv-media",
    src: v.src,
    controls: true,
    playsInline: true,
    preload: "metadata"
  });
  if (v.kind === "none" || v.kind === "unknown") return /*#__PURE__*/React.createElement("div", {
    className: "gv-empty"
  }, url ? "unsupported video link" : "add a Vimeo / YouTube link or .mp4 in the panel");
  // Auto thumbnail (YouTube hqdefault / Vimeo real-ratio) — shows behind the poster slot.
  const auto = v.kind === "youtube" ? "https://img.youtube.com/vi/" + v.id + "/hqdefault.jpg" : vimeoPoster;
  const embed = v.kind === "youtube" ? "https://www.youtube.com/embed/" + v.id + "?autoplay=1&mute=0&rel=0" : "https://player.vimeo.com/video/" + v.id + "?autoplay=1&muted=0";
  if (play && !editing) return /*#__PURE__*/React.createElement("iframe", {
    className: "gv-media",
    src: embed,
    title: "video",
    allow: "autoplay; fullscreen; picture-in-picture",
    allowFullScreen: true
  });
  // Facade: drop-your-own poster (image-slot, top layer) over the auto thumbnail (fallback,
  // behind). A centered play button starts the embed on click. Drop a poster in VIEW mode;
  // in EDIT mode the slot/button go inert so you can drag/resize the block.
  return /*#__PURE__*/React.createElement("div", {
    className: "gv-facade"
  }, auto && /*#__PURE__*/React.createElement("img", {
    className: "gv-poster",
    src: auto,
    alt: "",
    onError: e => {
      e.target.style.display = "none";
    }
  }), /*#__PURE__*/React.createElement("image-slot", {
    id: posterId,
    class: "gv-poster-slot",
    shape: "rect",
    fit: "cover",
    position: "50% 50%",
    "data-store-width": "1600",
    "data-store": store,
    placeholder: "drop poster image"
  }), /*#__PURE__*/React.createElement("button", {
    className: "gv-play-btn",
    "aria-label": "Play video",
    onClick: e => {
      if (editing) return;
      e.stopPropagation();
      setPlay(true);
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "gv-play",
    "aria-hidden": "true"
  })));
}
function useNarrow(bp) {
  const mq = React.useMemo(() => window.matchMedia("(max-width:" + bp + "px)"), [bp]);
  const [narrow, setNarrow] = React.useState(mq.matches);
  React.useEffect(() => {
    const h = e => setNarrow(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, [mq]);
  return narrow;
}
function MediaGrid({
  project,
  layout,
  tweaks,
  selectedId,
  onSelect,
  onChange
}) {
  // Single-column mobile/tablet layout kicks in at 1100px so iPad Pro PORTRAIT
  // (834px on 11", 1024px on 12.9") gets the clean flow instead of the desktop
  // absolute-positioned canvas (which is sized for ~1600px and overlaps badly on
  // a tablet). Keep this in sync with the @media(max-width:1100px) block in index.html.
  const narrow = useNarrow(1100);
  // Phones are <=700px; tablets are the 701–1100px band. This lets a block carry
  // a separate `tabletOrder` for iPad portrait while phones use `mobileOrder`.
  const phone = useNarrow(700);
  const {
    columns,
    gridWidth,
    rowHeight,
    showGrid,
    showCoords,
    editLayout
  } = tweaks;
  // The grid lines + coordinate numbers are an EDITING aid — only ever shown while
  // Edit mode is on. Visitors (edit off) always see a clean page, never the overlay.
  const overlayOn = showGrid && editLayout;
  const colW = gridWidth / columns;
  const blockRefs = React.useRef({});
  const [canvasH, setCanvasH] = React.useState(900);
  const ratioH = (w, ratio) => {
    const [a, b] = String(ratio || "3/2").split("/").map(Number);
    return w * b / a;
  };

  // Measure: canvas height = lowest block bottom (text height read from the DOM),
  // floored to a usable area when the overlay is on so an empty grid still shows.
  React.useLayoutEffect(() => {
    let max = 0;
    layout.forEach(b => {
      const top = (b.y - 1) * rowHeight;
      // Image AND video heights are read from the DOM (media + optional caption);
      // fall back to the bare media ratio before the node is measured.
      const h = blockRefs.current[b.id] ? blockRefs.current[b.id].offsetHeight : b.type === "image" || b.type === "video" ? ratioH(b.w, b.ratio) : 80;
      max = Math.max(max, top + h);
    });
    const floor = overlayOn ? 1280 : 200;
    setCanvasH(Math.max(max + 80, floor));
  }, [JSON.stringify(layout), columns, gridWidth, rowHeight, showGrid, editLayout]);

  // Arrow-key nudge for the selected block.
  React.useEffect(() => {
    if (!editLayout || selectedId == null) return;
    const onKey = e => {
      if (/input|textarea|select/i.test(e.target.tagName)) return;
      const b = layout.find(x => x.id === selectedId);
      if (!b) return;
      let patch = null;
      if (e.key === "ArrowLeft") patch = {
        x: Math.max(1, b.x - 1)
      };else if (e.key === "ArrowRight") patch = {
        x: Math.min(columns, b.x + 1)
      };else if (e.key === "ArrowUp") patch = {
        y: Math.max(1, b.y - 1)
      };else if (e.key === "ArrowDown") patch = {
        y: b.y + 1
      };
      if (patch) {
        e.preventDefault();
        onChange(selectedId, patch);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [editLayout, selectedId, JSON.stringify(layout), columns, onChange]);
  const startMove = (e, b) => {
    if (!editLayout) return;
    e.preventDefault();
    onSelect(b.id);
    const sx = e.clientX,
      sy = e.clientY;
    const sLeft = (b.x - 1) * colW,
      sTop = (b.y - 1) * rowHeight;
    const move = ev => {
      const nx = Math.min(columns, Math.max(1, Math.round((sLeft + ev.clientX - sx) / colW) + 1));
      const ny = Math.max(1, Math.round((sTop + ev.clientY - sy) / rowHeight) + 1);
      onChange(b.id, {
        x: nx,
        y: ny
      });
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };
  const startResize = (e, b) => {
    e.preventDefault();
    e.stopPropagation();
    onSelect(b.id);
    const sx = e.clientX,
      sW = b.w;
    const move = ev => {
      const nw = Math.min(gridWidth, Math.max(colW, Math.round((sW + ev.clientX - sx) / colW) * colW));
      onChange(b.id, {
        w: nw
      });
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };
  const rowCount = Math.ceil(canvasH / rowHeight) + 1;

  // ── Mobile: single-column flow sorted by y then x ──────────────────────────
  if (narrow && !editLayout) {
    const orderOf = b => {
      // iPad portrait can carry its own tabletOrder; if unset it reuses
      // mobileOrder, then finally auto (Infinity → falls to y/x).
      if (!phone && b.tabletOrder !== undefined) return b.tabletOrder;
      return b.mobileOrder !== undefined ? b.mobileOrder : Infinity;
    };
    const sorted = [...layout].sort((a, b) => {
      const ao = orderOf(a);
      const bo = orderOf(b);
      if (ao !== bo) return ao - bo;
      return a.y - b.y || a.x - b.x;
    });
    return /*#__PURE__*/React.createElement("div", {
      className: "grid-wrap"
    }, /*#__PURE__*/React.createElement("div", {
      className: "grid-mobile"
    }, sorted.map(b => {
      const isImg = b.type === "image";
      const isVid = b.type === "video";
      const rr = String(b.ratio || "3/2").split("/").map(Number);
      const isVert = (isImg || isVid) && rr[1] > rr[0];
      // Mobile width scale W1..W5 (W1 = full). Unset → vertical media default to
      // W3, everything else full. Narrower-than-full blocks center on the page.
      const MW = {
        1: "100%",
        2: "92%",
        3: "84%",
        4: "80%",
        5: "76%"
      };
      // Text (and text-link) blocks always run the full width, as wide as
      // the pictures (W1); only pictures / videos can be narrower.
      const mwKey = isImg || isVid ? b.mobileWidth || (isVert ? 3 : 1) : 1;
      const widthPct = MW[mwKey] || "100%";
      const style = {
        width: widthPct,
        alignSelf: widthPct === "100%" ? "stretch" : "center"
      };
      return /*#__PURE__*/React.createElement("div", {
        key: b.id,
        ref: el => blockRefs.current[b.id] = el,
        "data-bid": b.id,
        className: "grid-block" + (isImg ? " img" : "") + (isVid ? " vid" : ""),
        style: style
      }, isImg ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
        className: "gb-imgwrap",
        style: {
          aspectRatio: b.ratio || "3/2"
        }
      }, /*#__PURE__*/React.createElement("image-slot", {
        id: project.id + "-" + b.id,
        shape: "rounded",
        radius: "2",
        "data-store-width": "2200",
        "data-store": project.id,
        placeholder: "drop image"
      })), b.caption ? /*#__PURE__*/React.createElement("div", {
        className: "gb-caption",
        dangerouslySetInnerHTML: {
          __html: b.caption.replace(/\n/g, "<br>")
        }
      }) : null) : isVid ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
        className: "gb-vidwrap",
        style: {
          aspectRatio: b.ratio || "16/9"
        }
      }, /*#__PURE__*/React.createElement(GridVideo, {
        url: b.url,
        editing: false,
        posterId: project.id + "-" + b.id + "-poster",
        store: project.id
      })), b.caption ? /*#__PURE__*/React.createElement("div", {
        className: "gb-caption",
        dangerouslySetInnerHTML: {
          __html: b.caption.replace(/\n/g, "<br>")
        }
      }) : null) : b.type === "link" ? /*#__PURE__*/React.createElement("a", {
        className: "gb-text gb-link",
        href: linkHref(b.href),
        target: "_blank",
        rel: "noopener noreferrer",
        style: {
          fontSize: (b.fontSize || 15) + "px",
          lineHeight: b.lineHeight || 1.72,
          textAlign: b.textAlign || "left"
        },
        dangerouslySetInnerHTML: {
          __html: (b.body || []).join("\n\n").replace(/\n/g, "<br>")
        }
      }) : /*#__PURE__*/React.createElement("div", {
        className: "gb-text",
        style: {
          fontSize: (b.fontSize || 15) + "px",
          lineHeight: b.lineHeight || 1.72,
          textAlign: b.textAlign || "left"
        },
        dangerouslySetInnerHTML: {
          __html: externalizeLinks((b.body || []).join("\n\n").replace(/\n/g, "<br>"))
        }
      }));
    })));
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "grid-wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid-canvas",
    style: {
      width: gridWidth,
      height: canvasH,
      "--row-h": rowHeight + "px"
    },
    onPointerDown: e => {
      if (editLayout && e.target.classList.contains("grid-canvas")) onSelect(null);
    }
  }, overlayOn && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "grid-ovl grid-ovl-rows"
  }), /*#__PURE__*/React.createElement("div", {
    className: "grid-ovl grid-ovl-cols"
  }, Array.from({
    length: columns
  }).map((_, i) => /*#__PURE__*/React.createElement("div", {
    className: "gcol",
    key: i
  }))), showCoords && Array.from({
    length: columns
  }).map((_, i) => /*#__PURE__*/React.createElement("div", {
    className: "gcoord col",
    key: "c" + i,
    style: {
      left: (i + 0.5) * colW
    }
  }, i + 1)), showCoords && Array.from({
    length: rowCount
  }).map((_, i) => i % 5 === 0 ? /*#__PURE__*/React.createElement("div", {
    className: "gcoord row",
    key: "r" + i,
    style: {
      top: i * rowHeight
    }
  }, i + 1) : null)), layout.map(b => {
    const isImg = b.type === "image";
    const isVid = b.type === "video";
    const style = {
      left: (b.x - 1) * colW,
      top: (b.y - 1) * rowHeight,
      width: b.w
    };
    return /*#__PURE__*/React.createElement("div", {
      key: b.id,
      ref: el => blockRefs.current[b.id] = el,
      "data-bid": b.id,
      className: "grid-block" + (isImg ? " img" : "") + (isVid ? " vid" : "") + (b.id === selectedId ? " sel" : ""),
      style: style
    }, isImg ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      className: "gb-imgwrap",
      style: {
        height: ratioH(b.w, b.ratio)
      }
    }, /*#__PURE__*/React.createElement("image-slot", {
      id: project.id + "-" + b.id,
      shape: "rounded",
      radius: "2",
      "data-store-width": "2200",
      "data-store": project.id,
      placeholder: "drop image"
    })), b.caption ? /*#__PURE__*/React.createElement("div", {
      className: "gb-caption",
      dangerouslySetInnerHTML: {
        __html: b.caption.replace(/\n/g, "<br>")
      }
    }) : null) : isVid ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      className: "gb-vidwrap",
      style: {
        height: ratioH(b.w, b.ratio)
      }
    }, /*#__PURE__*/React.createElement(GridVideo, {
      url: b.url,
      editing: editLayout,
      posterId: project.id + "-" + b.id + "-poster",
      store: project.id
    })), b.caption ? /*#__PURE__*/React.createElement("div", {
      className: "gb-caption",
      dangerouslySetInnerHTML: {
        __html: b.caption.replace(/\n/g, "<br>")
      }
    }) : null) : b.type === "link" ? /*#__PURE__*/React.createElement("a", {
      className: "gb-text gb-link",
      href: editLayout ? undefined : linkHref(b.href),
      target: "_blank",
      rel: "noopener noreferrer",
      onClick: e => {
        if (editLayout) e.preventDefault();
      },
      style: {
        fontSize: (b.fontSize != null ? b.fontSize : 17) + "px",
        lineHeight: b.lineHeight != null ? b.lineHeight : 1.72,
        textAlign: b.textAlign || "left"
      },
      dangerouslySetInnerHTML: {
        __html: (b.body || []).join("\n\n").replace(/\n/g, "<br>")
      }
    }) : /*#__PURE__*/React.createElement("div", {
      className: "gb-text",
      style: {
        fontSize: (b.fontSize != null ? b.fontSize : 17) + "px",
        lineHeight: b.lineHeight != null ? b.lineHeight : 1.72,
        textAlign: b.textAlign || "left"
      },
      dangerouslySetInnerHTML: {
        __html: externalizeLinks((b.body || []).join("\n\n").replace(/\n/g, "<br>"))
      }
    }), editLayout && /*#__PURE__*/React.createElement("div", {
      className: "gb-tag"
    }, b.type, " \xB7 ", b.w, "px \xB7 c", b.x, " r", b.y), editLayout && /*#__PURE__*/React.createElement("div", {
      className: "gb-hit",
      onPointerDown: e => startMove(e, b)
    }), editLayout && /*#__PURE__*/React.createElement("div", {
      className: "gb-res",
      onPointerDown: e => startResize(e, b)
    }));
  })));
}
window.MediaGrid = MediaGrid;

;/* ── Detail.jsx ── */
// Detail — project page. A 220px top area holds the title; the title→meta and
// meta→links rhythm is 50px each for clean space. The header width matches the grid
// width below it, flush-left, so everything aligns. Media (images + text) lives in
// the per-project 2D coordinate grid (see MediaGrid.jsx).
//
// HEADER EDITING: when Edit mode (Tweaks → Edit mode) is on, the title, year,
// location, disciplines and links become click-to-edit in place. Edits commit on
// blur and persist to localStorage (see App.jsx updateHeader / atelier:headers:v1).

// Format a location string as "VENUE • City, Country": the first comma-separated
// segment is the venue (uppercased + bold), the remainder follows a bullet separator.
function formatLocation(loc) {
  const parts = String(loc).split(",").map(s => s.trim()).filter(Boolean);
  const venue = parts.shift() || "";
  const rest = parts.join(", ");
  return /*#__PURE__*/React.createElement("strong", {
    className: "loc"
  }, /*#__PURE__*/React.createElement("span", {
    className: "loc-venue"
  }, venue.toUpperCase()), rest && /*#__PURE__*/React.createElement(React.Fragment, null, " ", /*#__PURE__*/React.createElement("span", {
    className: "loc-rest"
  }, /*#__PURE__*/React.createElement("span", {
    className: "loc-dot"
  }, "\u2022 "), rest)));
}

// Editable — an uncontrolled contentEditable field. Seeds its text from `value` and
// commits the trimmed text on blur. Single-line fields blur on Enter; multi-line is
// off by default. Shows `placeholder` (via CSS) when empty.
function Editable({
  tag,
  value,
  placeholder,
  className,
  onCommit
}) {
  const Tag = tag || "span";
  const ref = React.useRef(null);
  // Keep the DOM text in sync when value changes from outside (e.g. project switch),
  // but never while the field is focused so we don't fight the caret.
  React.useEffect(() => {
    const el = ref.current;
    if (!el || el === document.activeElement) return;
    if (el.textContent !== (value || "")) el.textContent = value || "";
  }, [value]);
  return /*#__PURE__*/React.createElement(Tag, {
    ref: ref,
    className: "editable" + (className ? " " + className : ""),
    contentEditable: true,
    suppressContentEditableWarning: true,
    spellCheck: false,
    "data-empty": !value,
    "data-placeholder": placeholder || "",
    onFocus: e => {
      if (!e.currentTarget.textContent) e.currentTarget.textContent = "";
    },
    onInput: e => e.currentTarget.setAttribute("data-empty", !e.currentTarget.textContent.trim()),
    onKeyDown: e => {
      if (e.key === "Enter") {
        e.preventDefault();
        e.currentTarget.blur();
      }
    },
    onBlur: e => onCommit((e.currentTarget.textContent || "").trim())
  });
}
// Shared so the Projects ledger can reuse the same click-to-edit field.
window.Editable = Editable;
function Detail({
  project,
  layout,
  tweaks,
  editing,
  headOverride,
  onHeaderChange,
  selectedId,
  onSelect,
  onChange,
  prevP,
  nextP,
  go
}) {
  const p = project;
  const gw = tweaks && tweaks.gridWidth || 1400;
  // When the venue doesn't fit beside the year it starts a new line; then the
  // "|" after the year is dropped (measured with it shown, so it can't flicker).
  const metaRef = React.useRef(null);
  React.useLayoutEffect(() => {
    const el = metaRef.current;
    if (!el) return;
    const check = () => {
      const yr = el.firstElementChild,
        loc = el.querySelector(".loc");
      el.classList.remove("loc-wrapped");
      if (yr && loc && loc.offsetTop > yr.offsetTop + 4) el.classList.add("loc-wrapped");
    };
    check();
    const ro = window.ResizeObserver ? new ResizeObserver(check) : null;
    if (ro) ro.observe(el);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(check);
    return () => {
      if (ro) ro.disconnect();
    };
  }, [p.id, p.year, p.location, editing]);
  const change = onHeaderChange || (() => {});

  // Links. Every project page carries // saltonline.org by default; if the project's
  // own links don't already include it, it's prepended — UNLESS the links have been
  // user-edited (headOverride has a `links` key), in which case the stored array is
  // authoritative and the auto-prepend steps aside so removals stick.
  const SALT = {
    label: "// saltonline.org",
    href: "https://saltonline.org"
  };
  const ownLinks = p.links || [];
  const linksEdited = !!(headOverride && Object.prototype.hasOwnProperty.call(headOverride, "links"));
  const hasSalt = ownLinks.some(l => {
    const label = typeof l === "string" ? l : l.label;
    return /saltonline\.org/i.test(label);
  });
  const links = linksEdited ? ownLinks : hasSalt ? ownLinks : [SALT, ...ownLinks];
  // Normalize to {label, href} objects for editing/rendering.
  const linkObjs = links.map(l => typeof l === "string" ? {
    label: l,
    href: ""
  } : {
    label: l.label,
    href: l.href || ""
  });
  const commitLinks = arr => change({
    links: arr.map(l => ({
      label: l.label,
      href: l.href
    }))
  });
  const setLink = (i, patch) => commitLinks(linkObjs.map((l, j) => j === i ? {
    ...l,
    ...patch
  } : l));
  const addLink = () => commitLinks([...linkObjs, {
    label: "// link",
    href: ""
  }]);
  const removeLink = i => commitLinks(linkObjs.filter((_, j) => j !== i));
  return /*#__PURE__*/React.createElement("div", {
    className: "wrap-wide detail-wide fade"
  }, /*#__PURE__*/React.createElement("div", {
    className: "detail-head" + (editing ? " editing-head" : ""),
    style: {
      width: gw
    }
  }, editing ? /*#__PURE__*/React.createElement(Editable, {
    tag: "h1",
    className: "detail-title",
    value: p.title,
    placeholder: "Project title",
    onCommit: v => change({
      title: v
    })
  }) : /*#__PURE__*/React.createElement("h1", {
    className: "detail-title"
  }, p.title), editing ? /*#__PURE__*/React.createElement("div", {
    className: "detail-meta"
  }, /*#__PURE__*/React.createElement(Editable, {
    className: "meta-edit",
    value: p.year,
    placeholder: "year",
    onCommit: v => change({
      year: v
    })
  }), /*#__PURE__*/React.createElement("span", {
    className: "sep"
  }, "|"), /*#__PURE__*/React.createElement(Editable, {
    className: "meta-edit",
    value: p.location,
    placeholder: "venue, city, country",
    onCommit: v => change({
      location: v
    })
  }), /*#__PURE__*/React.createElement("span", {
    className: "sep"
  }, "|"), /*#__PURE__*/React.createElement(Editable, {
    className: "meta-edit disc",
    value: p.disciplines,
    placeholder: "disciplines",
    onCommit: v => change({
      disciplines: v
    })
  })) : /*#__PURE__*/React.createElement("div", {
    className: "detail-meta",
    ref: metaRef
  }, /*#__PURE__*/React.createElement("span", null, p.year), p.location && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "sep sep-loc"
  }, "|"), formatLocation(p.location)), p.disciplines && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "sep sep-disc"
  }, "|"), /*#__PURE__*/React.createElement("span", {
    className: "disc"
  }, String(p.disciplines).replace(/\b\w/g, c => c.toUpperCase())))), editing ? /*#__PURE__*/React.createElement("div", {
    className: "detail-links editing-links"
  }, linkObjs.map((l, i) => /*#__PURE__*/React.createElement("div", {
    className: "dlink-edit",
    key: i
  }, /*#__PURE__*/React.createElement(Editable, {
    className: "dlink dlink-label",
    value: l.label,
    placeholder: "// label",
    onCommit: v => setLink(i, {
      label: v
    })
  }), /*#__PURE__*/React.createElement("input", {
    className: "dlink-href",
    type: "text",
    placeholder: "https://\u2026",
    spellCheck: false,
    value: l.href,
    onChange: e => setLink(i, {
      href: e.target.value
    })
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "dlink-del",
    title: "Remove link",
    onClick: () => removeLink(i)
  }, "\xD7"))), linkObjs.length < 3 && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "dlink-add",
    onClick: addLink
  }, "+ link")) : linkObjs.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "detail-links"
  }, linkObjs.map((l, i) => /*#__PURE__*/React.createElement("a", {
    key: i,
    className: "dlink",
    href: l.href || undefined,
    target: l.href ? "_blank" : undefined,
    rel: l.href ? "noopener noreferrer" : undefined
  }, l.label)))), /*#__PURE__*/React.createElement(MediaGrid, {
    project: p,
    layout: layout,
    tweaks: tweaks,
    selectedId: selectedId,
    onSelect: onSelect,
    onChange: onChange
  }), !editing && prevP && nextP && go && /*#__PURE__*/React.createElement("nav", {
    className: "detail-nav",
    style: {
      width: gw
    },
    "aria-label": "More projects"
  }, /*#__PURE__*/React.createElement("a", {
    className: "dn dn-prev",
    href: "#",
    onClick: e => {
      e.preventDefault();
      go("detail", prevP.id);
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dn-arrow",
    "aria-hidden": "true"
  }, "\u2190"), /*#__PURE__*/React.createElement("span", {
    className: "dn-title"
  }, prevP.title)), /*#__PURE__*/React.createElement("a", {
    className: "dn dn-next",
    href: "#",
    onClick: e => {
      e.preventDefault();
      go("detail", nextP.id);
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dn-title"
  }, nextP.title), /*#__PURE__*/React.createElement("span", {
    className: "dn-arrow",
    "aria-hidden": "true"
  }, "\u2192"))));
}
window.Detail = Detail;

;/* ── InfoGrid.jsx ── */
// InfoGrid — About / Contact rendered through the SAME editable block grid as the
// project detail pages. No page heading: the grid begins at the very top pixel where
// a project title would sit (the .detail-wide 190px top offset), per the brief.
// Internal [data-goto] links (e.g. About → Trash) navigate via the wrapper handler.
//
// State, persistence, add/move/resize and the Tweaks inspector are all reused from
// the project-page system — App.jsx routes "about"/"contact" here with their own
// layout keyed by the page id (see INFO_PAGES + the grid-id resolution in App.jsx).
function InfoGrid({
  page,
  project,
  layout,
  tweaks,
  selectedId,
  onSelect,
  onChange,
  go
}) {
  const p = project;
  const MG = window.MediaGrid;
  return /*#__PURE__*/React.createElement("div", {
    className: "wrap-wide detail-wide fade info-grid info-" + page,
    onClick: e => {
      const t = e.target.closest && e.target.closest("[data-goto]");
      if (t && go) {
        e.preventDefault();
        go("detail", t.getAttribute("data-goto"));
      }
    }
  }, /*#__PURE__*/React.createElement(MG, {
    project: p,
    layout: layout,
    tweaks: tweaks,
    selectedId: selectedId,
    onSelect: onSelect,
    onChange: onChange
  }));
}
window.InfoGrid = InfoGrid;

;/* ── tweaks-panel.jsx ── */
/* BEGIN USAGE */
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
// Exports (to window): useTweaks, TweaksPanel, TweakSection, TweakRow, TweakSlider,
//   TweakToggle, TweakRadio, TweakSelect, TweakText, TweakNumber, TweakColor, TweakButton.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "palette": ["#D97757", "#29261b", "#f6f4ef"],
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        options={['#D97757', '#2A6FDB', '#1F8A5B', '#7A5AE0']}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakColor  label="Palette" value={t.palette}
//                        options={[['#D97757', '#29261b', '#f6f4ef'],
//                                  ['#475569', '#0f172a', '#f1f5f9']]}
//                        onChange={(v) => setTweak('palette', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// TweakRadio is the segmented control for 2–3 short options (auto-falls-back to
// TweakSelect past ~16/~10 chars per label); reach for TweakSelect directly when
// options are many or long. For color tweaks always curate 3-4 options rather than
// a free picker; an option can also be a whole 2–5 color palette (the stored value
// is the array). The Tweak* controls are a floor, not a ceiling — build custom
// controls inside the panel if a tweak calls for UI they don't cover.
/* END USAGE */
// ─────────────────────────────────────────────────────────────────────────────

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom right;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;box-sizing:border-box;min-width:0;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}

  .twk-chips{display:flex;gap:6px}
  .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;
    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:default;
    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);
    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}
  .twk-chip:hover{transform:translateY(-1px);
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}
  .twk-chip[data-on="1"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),
    0 2px 6px rgba(0,0,0,.15)}
  .twk-chip>span{position:absolute;top:0;bottom:0;right:0;width:34%;
    display:flex;flex-direction:column;box-shadow:-1px 0 0 rgba(0,0,0,.1)}
  .twk-chip>span>i{flex:1;box-shadow:0 -1px 0 rgba(0,0,0,.1)}
  .twk-chip>span>i:first-child{box-shadow:none}
  .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;
    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
`;

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null ? keyOrEdits : {
      [keyOrEdits]: val
    };
    setValues(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
    // Same-window signal so in-page listeners (deck-stage rail thumbnails)
    // can react — the parent message only reaches the host, not peers.
    window.dispatchEvent(new CustomEvent('tweakchange', {
      detail: edits
    }));
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({
  title = 'Tweaks',
  children
}) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  const offsetRef = React.useRef({
    x: 16,
    y: 16
  });
  const PAD = 16;
  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth,
      h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);
  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);
  React.useEffect(() => {
    // Expose standalone toggle so an in-page admin button can open/close the
    // panel without a host bridge (used on the live public site).
    window.__activateTweaks = () => setOpen(true);
    window.__deactivateTweaks = () => setOpen(false);
    const onMsg = e => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => {
      window.removeEventListener('message', onMsg);
      delete window.__activateTweaks;
      delete window.__deactivateTweaks;
    };
  }, []);
  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  const onDragStart = e => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX,
      sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = ev => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy)
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, __TWEAKS_STYLE), /*#__PURE__*/React.createElement("div", {
    ref: dragRef,
    className: "twk-panel",
    "data-omelette-chrome": "",
    style: {
      right: offsetRef.current.x,
      bottom: offsetRef.current.y
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-hd",
    onMouseDown: onDragStart
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("button", {
    className: "twk-x",
    "aria-label": "Close tweaks",
    onMouseDown: e => e.stopPropagation(),
    onClick: dismiss
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "twk-body"
  }, children)));
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-sect"
  }, label), children);
}
function TweakRow({
  label,
  value,
  children,
  inline = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: inline ? 'twk-row twk-row-h' : 'twk-row'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label), value != null && /*#__PURE__*/React.createElement("span", {
    className: "twk-val"
  }, value)), children);
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label,
    value: `${value}${unit}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value))
  }));
}
function TweakToggle({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    role: "switch",
    "aria-checked": !!value,
    onClick: () => onChange(!value)
  }, /*#__PURE__*/React.createElement("i", null)));
}
function TweakRadio({
  label,
  value,
  options,
  onChange
}) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;

  // Segments wrap mid-word once per-segment width runs out. The track is
  // ~248px (280 panel − 28 body pad − 4 seg pad), each button loses 12px
  // to its own padding, and 11.5px system-ui averages ~6.3px/char — so 2
  // options fit ~16 chars each, 3 fit ~10. Past that (or >3 options), fall
  // back to a dropdown rather than wrap.
  const labelLen = o => String(typeof o === 'object' ? o.label : o).length;
  const maxLen = options.reduce((m, o) => Math.max(m, labelLen(o)), 0);
  const fitsAsSegments = maxLen <= ({
    2: 16,
    3: 10
  }[options.length] ?? 0);
  if (!fitsAsSegments) {
    // <select> emits strings — map back to the original option value so the
    // fallback stays type-preserving (numbers, booleans) like the segment path.
    const resolve = s => {
      const m = options.find(o => String(typeof o === 'object' ? o.value : o) === s);
      return m === undefined ? s : typeof m === 'object' ? m.value : m;
    };
    return /*#__PURE__*/React.createElement(TweakSelect, {
      label: label,
      value: value,
      options: options,
      onChange: s => onChange(resolve(s))
    });
  }
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;
  const segAt = clientX => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor((clientX - r.left - 2) / inner * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };
  const onPointerDown = e => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = ev => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    role: "radiogroup",
    onPointerDown: onPointerDown,
    className: dragging ? 'twk-seg dragging' : 'twk-seg'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
      width: `calc((100% - 4px) / ${n})`
    }
  }), opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "radio",
    "aria-checked": o.value === value
  }, o.label))));
}
function TweakSelect({
  label,
  value,
  options,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("select", {
    className: "twk-field",
    value: value,
    onChange: e => onChange(e.target.value)
  }, options.map(o => {
    const v = typeof o === 'object' ? o.value : o;
    const l = typeof o === 'object' ? o.label : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })));
}
function TweakText({
  label,
  value,
  placeholder,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    value: value,
    placeholder: placeholder,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakNumber({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange
}) {
  const clamp = n => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({
    x: 0,
    val: 0
  });
  const onScrubStart = e => {
    e.preventDefault();
    startRef.current = {
      x: e.clientX,
      val: value
    };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = ev => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-num"
  }, /*#__PURE__*/React.createElement("span", {
    className: "twk-num-lbl",
    onPointerDown: onScrubStart
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: e => onChange(clamp(Number(e.target.value)))
  }), unit && /*#__PURE__*/React.createElement("span", {
    className: "twk-num-unit"
  }, unit));
}

// Relative-luminance contrast pick — checkmarks drawn over a swatch need to
// read on both #111 and #fafafa without per-option configuration. Hex input
// only (#rgb / #rrggbb); named or rgb()/hsl() colors fall through to "light".
function __twkIsLight(hex) {
  const h = String(hex).replace('#', '');
  const x = h.length === 3 ? h.replace(/./g, c => c + c) : h.padEnd(6, '0');
  const n = parseInt(x.slice(0, 6), 16);
  if (Number.isNaN(n)) return true;
  const r = n >> 16 & 255,
    g = n >> 8 & 255,
    b = n & 255;
  return r * 299 + g * 587 + b * 114 > 148000;
}
const __TwkCheck = ({
  light
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 14 14",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M3 7.2 5.8 10 11 4.2",
  fill: "none",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  stroke: light ? 'rgba(0,0,0,.78)' : '#fff'
}));

// TweakColor — curated color/palette picker. Each option is either a single
// hex string or an array of 1-5 hex strings; the card adapts — a lone color
// renders solid, a palette renders colors[0] as the hero (left ~2/3) with the
// rest stacked in a sharp column on the right. onChange emits the
// option in the shape it was passed (string stays string, array stays array).
// Without options it falls back to the native color input for back-compat.
function TweakColor({
  label,
  value,
  options,
  onChange
}) {
  if (!options || !options.length) {
    return /*#__PURE__*/React.createElement("div", {
      className: "twk-row twk-row-h"
    }, /*#__PURE__*/React.createElement("div", {
      className: "twk-lbl"
    }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("input", {
      type: "color",
      className: "twk-swatch",
      value: value,
      onChange: e => onChange(e.target.value)
    }));
  }
  // Native <input type=color> emits lowercase hex per the HTML spec, so
  // compare case-insensitively. String() guards JSON.stringify(undefined),
  // which returns the primitive undefined (no .toLowerCase).
  const key = o => String(JSON.stringify(o)).toLowerCase();
  const cur = key(value);
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-chips",
    role: "radiogroup"
  }, options.map((o, i) => {
    const colors = Array.isArray(o) ? o : [o];
    const [hero, ...rest] = colors;
    const sup = rest.slice(0, 4);
    const on = key(o) === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      className: "twk-chip",
      role: "radio",
      "aria-checked": on,
      "data-on": on ? '1' : '0',
      "aria-label": colors.join(', '),
      title: colors.join(' · '),
      style: {
        background: hero
      },
      onClick: () => onChange(o)
    }, sup.length > 0 && /*#__PURE__*/React.createElement("span", null, sup.map((c, j) => /*#__PURE__*/React.createElement("i", {
      key: j,
      style: {
        background: c
      }
    }))), on && /*#__PURE__*/React.createElement(__TwkCheck, {
      light: __twkIsLight(hero)
    }));
  })));
}
function TweakButton({
  label,
  onClick,
  secondary = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: secondary ? 'twk-btn secondary' : 'twk-btn',
    onClick: onClick
  }, label);
}
Object.assign(window, {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRow,
  TweakSlider,
  TweakToggle,
  TweakRadio,
  TweakSelect,
  TweakText,
  TweakNumber,
  TweakColor,
  TweakButton
});

;/* ── GridTweaks.jsx ── */
// GridTweaks — the Tweaks panel for the project-page grid system.
// Global grid controls (overlay, coordinates, columns, width, row height) plus an
// Edit-mode section with add/copy/reset and a per-block inspector. The panel only
// shows when the host activates Tweaks; grid editing applies to the open project.
// Box widths: 100 → 1400px in 50px steps, so text/image/video blocks can be any size.
const TWK_WIDTHS = [];
for (let w = 100; w <= 1400; w += 50) TWK_WIDTHS.push(String(w));
// Media frames (shared by IMAGE and VIDEO so the two always offer the same set).
// Square, then the common photographic ratios in horizontal AND vertical form,
// the SALT poster proportions (117/83, 83/117), then panoramic strips 2:1–10:1
// and their vertical counterparts 1:2–1:10.
const MEDIA_RATIOS = ["1/1", "3/2", "2/3", "4/3", "3/4", "5/4", "4/5", "7/5", "5/7", "16/9", "9/16", "117/83", "83/117", "21/9", "16/6", "2/1", "1/2", "3/1", "1/3", "4/1", "1/4", "5/1", "1/5", "6/1", "1/6", "7/1", "1/7", "8/1", "1/8", "9/1", "1/9", "10/1", "1/10"];
const VID_RATIOS = MEDIA_RATIOS;
const IMG_RATIOS = MEDIA_RATIOS;
// RichTextField — textarea + a small formatting toolbar. Selecting text and tapping a
// control wraps it in semantic HTML (the text block renders body via innerHTML, so the
// preview updates live). Curated brand-leaning colors + an optional hex input.
const TEXT_COLORS = [{
  name: "Ink",
  hex: "#1a1a1a"
}, {
  name: "Vermilion",
  hex: "#e84a1a"
}, {
  name: "Warm grey",
  hex: "#7a736c"
}, {
  name: "Terracotta",
  hex: "#9c4a2a"
}, {
  name: "Cream",
  hex: "#f5f0eb"
}];
// Normalize a typed link target the same way the grid does: keep absolute / mailto /
// tel / anchor as-is, otherwise assume https://.
function normHref(h) {
  const s = (h || "").trim();
  if (!s) return "";
  if (/^(https?:\/\/|mailto:|tel:|\/|#)/i.test(s)) return s;
  return "https://" + s;
}
function RichTextField({
  value,
  onChange
}) {
  const ref = React.useRef(null);
  const pending = React.useRef(null);
  const [hex, setHex] = React.useState("");
  // Inline-link editor: capture the selection range when the Link button is tapped,
  // then collect a URL in a small field before wrapping the words in an <a>.
  const [linkSel, setLinkSel] = React.useState(null); // [start, end] or null
  const [linkUrl, setLinkUrl] = React.useState("");
  const linkInputRef = React.useRef(null);

  // Restore the selection after the parent re-renders the textarea with new markup.
  React.useLayoutEffect(() => {
    if (pending.current != null && ref.current) {
      const [s, e] = pending.current;
      ref.current.focus();
      ref.current.setSelectionRange(s, e);
      pending.current = null;
    }
  }, [value]);
  const wrap = (open, close) => {
    const ta = ref.current;
    if (!ta) return;
    const full = ta.value,
      s = ta.selectionStart,
      e = ta.selectionEnd;
    const next = full.slice(0, s) + open + full.slice(s, e) + close + full.slice(e);
    // keep the same text selected (now sitting inside the new tags)
    pending.current = s === e ? [s + open.length, s + open.length] : [s + open.length, e + open.length];
    onChange(next);
  };
  const btn = {
    flex: "0 0 auto",
    minWidth: 28,
    height: 26,
    padding: "0 7px",
    cursor: "pointer",
    border: "1px solid var(--border)",
    borderRadius: 4,
    background: "var(--bg)",
    color: "var(--text-dark)",
    fontSize: 12.5,
    lineHeight: 1,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center"
  };
  const swatch = c => ({
    ...btn,
    minWidth: 22,
    padding: 0,
    width: 22,
    background: c,
    borderColor: "var(--border)"
  });
  const color = c => wrap('<span style="color:' + c + '">', "</span>");
  // Grab the current selection (a word or few) and open the URL field for it.
  const openLink = () => {
    const ta = ref.current;
    if (!ta) return;
    const s = ta.selectionStart,
      e = ta.selectionEnd;
    if (s === e) return; // need at least one selected word
    setLinkSel([s, e]);
    setLinkUrl("");
  };
  React.useEffect(() => {
    if (linkSel && linkInputRef.current) linkInputRef.current.focus();
  }, [linkSel]);
  const applyLink = () => {
    if (!linkSel) return;
    const href = normHref(linkUrl);
    if (!href) {
      setLinkSel(null);
      return;
    }
    const ta = ref.current;
    const full = ta.value,
      [s, e] = linkSel;
    const open = '<a href="' + href + '" target="_blank" rel="noopener noreferrer">';
    const close = "</a>";
    const next = full.slice(0, s) + open + full.slice(s, e) + close + full.slice(e);
    pending.current = [s + open.length, e + open.length];
    onChange(next);
    setLinkSel(null);
    setLinkUrl("");
  };
  const applyHex = () => {
    let h = hex.trim();
    if (!/^#?[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/.test(h)) return; // 3- or 6-digit hex only
    if (h[0] !== "#") h = "#" + h;
    color(h);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, "Text")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 5,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    style: {
      ...btn,
      fontWeight: 700
    },
    title: "Bold",
    onMouseDown: e => e.preventDefault(),
    onClick: () => wrap("<strong>", "</strong>")
  }, "B"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    style: {
      ...btn,
      fontStyle: "italic"
    },
    title: "Italic",
    onMouseDown: e => e.preventDefault(),
    onClick: () => wrap("<em>", "</em>")
  }, "I"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    style: {
      ...btn,
      textDecoration: "underline"
    },
    title: "Underline",
    onMouseDown: e => e.preventDefault(),
    onClick: () => wrap("<u>", "</u>")
  }, "U"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    style: {
      ...btn,
      fontWeight: 400
    },
    title: "Regular weight",
    onMouseDown: e => e.preventDefault(),
    onClick: () => wrap('<span style="font-weight:400">', "</span>")
  }, "Reg"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    style: {
      ...btn,
      color: "var(--orange)"
    },
    title: "Link selected words",
    onMouseDown: e => e.preventDefault(),
    onClick: openLink
  }, "Link"), TEXT_COLORS.map(c => /*#__PURE__*/React.createElement("button", {
    key: c.hex,
    type: "button",
    style: swatch(c.hex),
    title: c.name,
    onMouseDown: e => e.preventDefault(),
    onClick: () => color(c.hex)
  }))), linkSel && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 5,
      marginBottom: 6,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("input", {
    ref: linkInputRef,
    type: "text",
    value: linkUrl,
    placeholder: "https://\u2026 (or mailto:)",
    spellCheck: false,
    onChange: e => setLinkUrl(e.target.value),
    onKeyDown: e => {
      if (e.key === "Enter") {
        e.preventDefault();
        applyLink();
      } else if (e.key === "Escape") {
        e.preventDefault();
        setLinkSel(null);
      }
    },
    style: {
      flex: 1,
      height: 26,
      padding: "0 8px",
      border: "1px solid var(--orange)",
      borderRadius: 4,
      background: "var(--bg)",
      color: "var(--text-dark)",
      fontSize: 12,
      fontFamily: "inherit"
    }
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    style: btn,
    title: "Apply link to selected words",
    onMouseDown: e => e.preventDefault(),
    onClick: applyLink
  }, "Add"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    style: btn,
    title: "Cancel",
    onMouseDown: e => e.preventDefault(),
    onClick: () => setLinkSel(null)
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 5,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: hex,
    placeholder: "#hex",
    spellCheck: false,
    onChange: e => setHex(e.target.value),
    onKeyDown: e => {
      if (e.key === "Enter") {
        e.preventDefault();
        applyHex();
      }
    },
    style: {
      flex: 1,
      height: 26,
      padding: "0 8px",
      border: "1px solid var(--border)",
      borderRadius: 4,
      background: "var(--bg)",
      color: "var(--text-dark)",
      fontSize: 12,
      fontFamily: "inherit"
    }
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    style: btn,
    title: "Apply hex color to selection",
    onMouseDown: e => e.preventDefault(),
    onClick: applyHex
  }, "Set")), /*#__PURE__*/React.createElement("textarea", {
    ref: ref,
    className: "twk-field",
    style: {
      height: 96,
      padding: 8,
      resize: "vertical",
      lineHeight: 1.45
    },
    value: value,
    onChange: e => onChange(e.target.value)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      opacity: 0.5,
      padding: "3px 0 0",
      lineHeight: 1.45
    }
  }, "Select text, then tap a control. ", /*#__PURE__*/React.createElement("strong", null, "Link"), " turns the selection into a link; recolor it with a swatch. Blank line = new paragraph."));
}

// NewProjectModal — modal to create a new project. Collects title, year, and disciplines.
function NewProjectModal({
  onClose,
  onCreate
}) {
  const [title, setTitle] = React.useState("");
  const [year, setYear] = React.useState(String(new Date().getFullYear()));
  const [disciplines, setDisciplines] = React.useState("");
  const submit = () => {
    if (!title.trim()) return;
    onCreate({
      title: title.trim(),
      year: year.trim(),
      disciplines: disciplines.trim()
    });
    onClose();
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "rgba(0, 0, 0, 0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 9999,
      padding: 20
    },
    onClick: e => {
      if (e.target === e.currentTarget) onClose();
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--bg)",
      borderRadius: 8,
      padding: 24,
      maxWidth: 400,
      width: "100%",
      border: "1px solid var(--border)",
      boxShadow: "0 4px 16px rgba(0, 0, 0, 0.1)"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "0 0 16px",
      fontSize: 18,
      fontWeight: 700,
      color: "var(--text-dark)"
    }
  }, "Create new project"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12,
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      display: "block",
      fontSize: 12,
      fontWeight: 700,
      marginBottom: 4,
      color: "var(--text-dark)"
    }
  }, "Title"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    placeholder: "Project title",
    value: title,
    onChange: e => setTitle(e.target.value),
    onKeyDown: e => {
      if (e.key === "Enter") submit();
    },
    style: {
      width: "100%",
      padding: 8,
      border: "1px solid var(--border)",
      borderRadius: 4,
      background: "var(--bg)",
      color: "var(--text-dark)",
      fontSize: 13,
      fontFamily: "inherit",
      boxSizing: "border-box"
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      display: "block",
      fontSize: 12,
      fontWeight: 700,
      marginBottom: 4,
      color: "var(--text-dark)"
    }
  }, "Year"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    placeholder: "2024",
    value: year,
    onChange: e => setYear(e.target.value),
    onKeyDown: e => {
      if (e.key === "Enter") submit();
    },
    style: {
      width: "100%",
      padding: 8,
      border: "1px solid var(--border)",
      borderRadius: 4,
      background: "var(--bg)",
      color: "var(--text-dark)",
      fontSize: 13,
      fontFamily: "inherit",
      boxSizing: "border-box"
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      display: "block",
      fontSize: 12,
      fontWeight: 700,
      marginBottom: 4,
      color: "var(--text-dark)"
    }
  }, "Disciplines (comma-separated)"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    placeholder: "scenography, production",
    value: disciplines,
    onChange: e => setDisciplines(e.target.value),
    onKeyDown: e => {
      if (e.key === "Enter") submit();
    },
    style: {
      width: "100%",
      padding: 8,
      border: "1px solid var(--border)",
      borderRadius: 4,
      background: "var(--bg)",
      color: "var(--text-dark)",
      fontSize: 13,
      fontFamily: "inherit",
      boxSizing: "border-box"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    style: {
      flex: 1,
      padding: "8px 12px",
      border: "1px solid var(--border)",
      borderRadius: 4,
      background: "var(--bg)",
      color: "var(--text-dark)",
      cursor: "pointer",
      fontSize: 12,
      fontWeight: 600
    }
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: submit,
    style: {
      flex: 1,
      padding: "8px 12px",
      border: "none",
      borderRadius: 4,
      background: "var(--orange)",
      color: "var(--bg)",
      cursor: "pointer",
      fontSize: 12,
      fontWeight: 600
    }
  }, "Create"))));
}
window.NewProjectModal = NewProjectModal;

// CategoryRow — one row in the top-bar category-order editor. Reorder arrows, an
// editable name (commits on blur/Enter), a status badge, and a remove button.
// An empty name is a "reserved" slot that simply holds its position until you
// name it (so a future tag lands exactly where you planned).
function CategoryRow({
  i,
  name,
  total,
  used,
  actions
}) {
  const [val, setVal] = React.useState(name);
  React.useEffect(() => {
    setVal(name);
  }, [name]);
  const commit = () => {
    const v = String(val || "").toLowerCase().trim();
    if (v !== String(name || "")) actions.renameFilter(i, v);
  };
  const empty = !String(name || "").trim();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 5,
      marginBottom: 5
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => actions.moveFilterUp(i),
    title: "Move up",
    style: {
      background: "none",
      border: "1px solid #e0c4b8",
      borderRadius: 3,
      cursor: "pointer",
      fontSize: 9,
      padding: "1px 4px",
      opacity: i === 0 ? 0.3 : 1
    }
  }, "\u25B2"), /*#__PURE__*/React.createElement("button", {
    onClick: () => actions.moveFilterDown(i),
    title: "Move down",
    style: {
      background: "none",
      border: "1px solid #e0c4b8",
      borderRadius: 3,
      cursor: "pointer",
      fontSize: 9,
      padding: "1px 4px",
      opacity: i === total - 1 ? 0.3 : 1
    }
  }, "\u25BC")), /*#__PURE__*/React.createElement("input", {
    value: val,
    onChange: e => setVal(e.target.value),
    onBlur: commit,
    onKeyDown: e => {
      if (e.key === "Enter") {
        commit();
        e.target.blur();
      }
    },
    placeholder: "empty slot \u2014 type a category\u2026",
    style: {
      flex: 1,
      minWidth: 0,
      fontSize: 11,
      padding: "4px 6px",
      borderRadius: 4,
      border: "1px solid #e0c4b8",
      background: "rgba(255,255,255,0.6)",
      fontFamily: "inherit",
      color: empty ? "#9c4a2a" : "#1a1a1a",
      outline: "none"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      width: 46,
      textAlign: "center",
      flexShrink: 0,
      letterSpacing: ".02em",
      color: empty ? "#b7a99e" : used ? "#1f8a5b" : "#b7a99e"
    }
  }, empty ? "reserved" : used ? "live" : "unused"), /*#__PURE__*/React.createElement("button", {
    onClick: () => actions.removeFilterSlot(i),
    title: "Remove slot",
    style: {
      background: "none",
      border: "1px solid #e84a1a",
      borderRadius: 3,
      cursor: "pointer",
      color: "#e84a1a",
      fontSize: 11,
      padding: "2px 5px",
      flexShrink: 0
    }
  }, "\u2715"));
}
window.CategoryRow = CategoryRow;
function GridTweaks({
  page,
  t,
  setTweak,
  selected,
  actions,
  copied,
  projectSelected,
  onProjectSelectedChange,
  projectPublished,
  onProjectPublishedChange,
  projectHoverImage,
  onCreateProject,
  homePinned,
  allProjects,
  homeTitleColors,
  filterOrder
}) {
  const onDetail = page === "detail";
  const onGrid = page === "detail" || page === "about" || page === "contact";
  const [showNewProjectModal, setShowNewProjectModal] = React.useState(false);
  const fileInputRef = React.useRef(null);
  const uploadTargetRef = React.useRef(null);

  // "Download update" state
  const [withPreviews, setWithPreviews] = React.useState(false);
  const [exportStatus, setExportStatus] = React.useState(''); // '', progress text, 'done:…', 'error:…'
  const busy = exportStatus !== '' && !exportStatus.startsWith('done') && !exportStatus.startsWith('error');
  const handleExport = async () => {
    if (busy || !actions.exportUpdate) return;
    setExportStatus('Preparing…');
    try {
      const r = await actions.exportUpdate(withPreviews, t => setExportStatus(t));
      setExportStatus('done:' + r.files + ' files' + (r.images ? ' · ' + r.images + ' new/changed image' + (r.images > 1 ? 's' : '') : '') + (r.parts > 1 ? ' · ' + r.parts + ' zips — upload them one by one, part 1 first (GitHub takes 100 files at a time)' : ''));
    } catch (e) {
      setExportStatus('error:' + (e && e.message || e));
    }
  };

  // Trigger file picker for a specific project's home slot
  const pickImageFor = id => {
    uploadTargetRef.current = id;
    if (fileInputRef.current) fileInputRef.current.click();
  };
  const onFileChosen = e => {
    const file = e.target.files && e.target.files[0];
    const id = uploadTargetRef.current;
    if (!file || !id) return;
    const slot = document.getElementById("home-" + id);
    if (slot && typeof slot._ingest === "function") {
      slot._ingest(file);
    } else {
      // If we're not on the home page, navigate there first then retry
      alert("Go to the home page first, then click 'Change image' again.");
    }
    e.target.value = "";
  };

  // Sorted pinned projects
  const pinned = homePinned || {};
  const pinnedIds = Object.entries(pinned).sort((a, b) => a[1] - b[1]).map(([id]) => id);
  // All projects available to pin (published OR in edit mode)
  const available = (allProjects || []).filter(p => p.id && p.title);
  const unpinnedAvailable = available.filter(p => !pinnedIds.includes(p.id));

  // Tags actually used by a project right now — drives the live/unused badge in
  // the category editor.
  const usedTags = React.useMemo(() => {
    const s = new Set();
    (allProjects || []).forEach(p => {
      (p.disciplines || p.tags || "").split(",").forEach(tg => {
        const n = tg.trim().toLowerCase();
        if (n) s.add(n);
      });
    });
    return s;
  }, [allProjects]);
  const catOrder = filterOrder || [];
  return /*#__PURE__*/React.createElement(TweaksPanel, {
    title: "Grid"
  }, /*#__PURE__*/React.createElement("input", {
    ref: fileInputRef,
    type: "file",
    accept: "image/png,image/jpeg,image/webp,image/avif",
    style: {
      display: "none"
    },
    onChange: onFileChosen
  }), /*#__PURE__*/React.createElement(TweakSection, {
    label: "Publish to web"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      fontWeight: 600,
      opacity: 0.55,
      letterSpacing: '0.04em',
      textTransform: 'uppercase'
    }
  }, "Step 1 \u2014 Download update"), /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 11,
      display: 'flex',
      alignItems: 'center',
      gap: 5,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: withPreviews,
    onChange: e => setWithPreviews(e.target.checked),
    style: {
      margin: 0
    }
  }), "Include link-preview pictures"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      opacity: 0.5,
      lineHeight: 1.6,
      marginTop: -4
    }
  }, "Tick after adding a project or changing a project's first image."), /*#__PURE__*/React.createElement(TweakButton, {
    label: busy ? '⏳ ' + exportStatus : exportStatus.startsWith('done') ? '✓ Downloaded' : '⬇ Download update (.zip)',
    onClick: busy ? undefined : handleExport
  }), exportStatus.startsWith('done') && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      opacity: 0.6,
      lineHeight: 1.6
    }
  }, exportStatus.slice(5)), exportStatus.startsWith('error') && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: '#c0392b',
      lineHeight: 1.5
    }
  }, exportStatus.slice(6)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      fontWeight: 600,
      opacity: 0.55,
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      marginTop: 4
    }
  }, "Step 2 \u2014 Upload to GitHub"), /*#__PURE__*/React.createElement("a", {
    href: "https://github.com/emirhanaltuner/emirhanaltuner.github.io/upload/main",
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      display: 'block',
      textAlign: 'center',
      fontSize: 11,
      fontWeight: 600,
      padding: '7px 10px',
      borderRadius: 5,
      textDecoration: 'none',
      background: '#1a1a1a',
      color: '#f5f0eb',
      cursor: 'pointer'
    }
  }, "Open GitHub upload page \u2197"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      opacity: 0.5,
      lineHeight: 1.6
    }
  }, "Unzip the download, open the folder, select ", /*#__PURE__*/React.createElement("strong", null, "everything inside"), " (\u2318A) and drag it onto that page \u2192 ", /*#__PURE__*/React.createElement("strong", null, "Commit changes"), ". Site updates in ~1\u20132 min.")), /*#__PURE__*/React.createElement(TweakSection, {
    label: "Homepage"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      opacity: 0.5,
      marginBottom: 8,
      lineHeight: 1.5
    }
  }, "Go to home page to change images (drag & drop onto the slide). Use the controls below to choose which projects rotate and in what order."), pinnedIds.map((id, idx) => {
    const proj = available.find(p => p.id === id);
    if (!proj) return null;
    return /*#__PURE__*/React.createElement("div", {
      key: id,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 5,
        marginBottom: 5
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 2
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => actions.moveHomeUp(id),
      style: {
        background: "none",
        border: "1px solid #e0c4b8",
        borderRadius: 3,
        cursor: "pointer",
        fontSize: 9,
        padding: "1px 4px",
        opacity: idx === 0 ? 0.3 : 1
      }
    }, "\u25B2"), /*#__PURE__*/React.createElement("button", {
      onClick: () => actions.moveHomeDown(id),
      style: {
        background: "none",
        border: "1px solid #e0c4b8",
        borderRadius: 3,
        cursor: "pointer",
        fontSize: 9,
        padding: "1px 4px",
        opacity: idx === pinnedIds.length - 1 ? 0.3 : 1
      }
    }, "\u25BC")), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        fontSize: 11,
        fontFamily: "inherit",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, idx + 1, ". ", proj.title), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 3,
        flexShrink: 0
      }
    }, ['#f5f0eb', '#1a1a1a', '#e84a1a'].map(col => /*#__PURE__*/React.createElement("button", {
      key: col,
      onClick: () => actions.updateHomeTitleColor(id, col),
      title: col === '#f5f0eb' ? 'cream' : col === '#1a1a1a' ? 'black' : 'vermilion',
      style: {
        width: 14,
        height: 14,
        borderRadius: 3,
        background: col,
        cursor: 'pointer',
        flexShrink: 0,
        border: (homeTitleColors && homeTitleColors[id]) === col ? '2px solid #e84a1a' : '1.5px solid #e0c4b8',
        padding: 0
      }
    }))), /*#__PURE__*/React.createElement("button", {
      onClick: () => pickImageFor(id),
      title: "Change image",
      style: {
        background: "none",
        border: "1px solid #e0c4b8",
        borderRadius: 3,
        cursor: "pointer",
        fontSize: 10,
        padding: "2px 6px",
        whiteSpace: "nowrap",
        flexShrink: 0
      }
    }, "\uD83D\uDDBC"), /*#__PURE__*/React.createElement("button", {
      onClick: () => actions.toggleHomePin(id),
      title: "Remove from homepage",
      style: {
        background: "none",
        border: "1px solid #e84a1a",
        borderRadius: 3,
        cursor: "pointer",
        color: "#e84a1a",
        fontSize: 11,
        padding: "2px 5px",
        flexShrink: 0
      }
    }, "\u2715"));
  }), unpinnedAvailable.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: pinnedIds.length ? 6 : 0
    }
  }, /*#__PURE__*/React.createElement("select", {
    defaultValue: "",
    onChange: e => {
      if (e.target.value) {
        actions.toggleHomePin(e.target.value);
        e.target.value = "";
      }
    },
    style: {
      width: "100%",
      fontSize: 11,
      padding: "4px 6px",
      borderRadius: 4,
      border: "1px solid #e0c4b8",
      background: "#f5f0eb",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "+ Add project to homepage\u2026"), unpinnedAvailable.map(p => /*#__PURE__*/React.createElement("option", {
    key: p.id,
    value: p.id
  }, p.title)))), /*#__PURE__*/React.createElement(TweakSection, {
    label: "Categories (top bar)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      opacity: 0.55,
      marginBottom: 8,
      lineHeight: 1.5
    }
  }, "Order of the filter links along the top of the site. ", /*#__PURE__*/React.createElement("strong", null, "live"), " = a project uses it \xB7 ", /*#__PURE__*/React.createElement("strong", null, "unused"), " = named but no project yet \xB7 ", /*#__PURE__*/React.createElement("strong", null, "reserved"), " = empty slot holding a spot for later. Any new tag you add to a project shows up automatically after this list."), catOrder.map((name, i) => /*#__PURE__*/React.createElement(CategoryRow, {
    key: i,
    i: i,
    name: name,
    total: catOrder.length,
    used: usedTags.has(String(name || "").toLowerCase().trim()),
    actions: actions
  })), /*#__PURE__*/React.createElement(TweakButton, {
    label: "+ Add category slot",
    secondary: true,
    onClick: () => actions.addFilterSlot()
  }), /*#__PURE__*/React.createElement(TweakSection, {
    label: "Projects"
  }), /*#__PURE__*/React.createElement(TweakButton, {
    label: "+ Create project",
    secondary: true,
    onClick: () => setShowNewProjectModal(true)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      opacity: 0.5,
      padding: "2px 0 4px",
      lineHeight: 1.5
    }
  }, "Edits (layouts, text, headers, new projects) save into the project file automatically \u2014 they travel with the site and survive file moves."), onDetail && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(TweakSection, {
    label: "Project"
  }), /*#__PURE__*/React.createElement(TweakToggle, {
    label: "Show in website",
    value: projectPublished !== false,
    onChange: v => onProjectPublishedChange(v)
  }), /*#__PURE__*/React.createElement(TweakToggle, {
    label: "In selected view",
    value: projectSelected !== false,
    onChange: v => onProjectSelectedChange(v)
  }), projectPublished === false && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      opacity: 0.6,
      padding: "0 0 4px",
      lineHeight: 1.5
    }
  }, "Draft \u2014 hidden from the live site. Still listed (marked \u201Cdraft\u201D) while Edit mode is on.")), onGrid && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(TweakSection, {
    label: "Overlay"
  }), /*#__PURE__*/React.createElement(TweakToggle, {
    label: "Show grid",
    value: t.showGrid,
    onChange: v => setTweak("showGrid", v)
  }), /*#__PURE__*/React.createElement(TweakToggle, {
    label: "Coordinates",
    value: t.showCoords,
    onChange: v => setTweak("showCoords", v)
  }), /*#__PURE__*/React.createElement(TweakSlider, {
    label: "Columns",
    value: t.columns,
    min: 6,
    max: 48,
    onChange: v => setTweak("columns", v)
  }), /*#__PURE__*/React.createElement(TweakSlider, {
    label: "Grid width",
    value: t.gridWidth,
    min: 1100,
    max: 1600,
    step: 20,
    unit: "px",
    onChange: v => setTweak("gridWidth", v)
  }), /*#__PURE__*/React.createElement(TweakSlider, {
    label: "Row height",
    value: t.rowHeight,
    min: 15,
    max: 80,
    step: 1,
    unit: "px",
    onChange: v => setTweak("rowHeight", v)
  }), /*#__PURE__*/React.createElement(TweakSection, {
    label: "Layout editing"
  }), /*#__PURE__*/React.createElement(TweakToggle, {
    label: "Edit mode",
    value: t.editLayout,
    onChange: v => setTweak("editLayout", v)
  }), t.editLayout && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(TweakButton, {
    label: "+ Image",
    secondary: true,
    onClick: () => actions.add("image")
  }), /*#__PURE__*/React.createElement(TweakButton, {
    label: "+ Text",
    secondary: true,
    onClick: () => actions.add("text")
  }), /*#__PURE__*/React.createElement(TweakButton, {
    label: "+ Video",
    secondary: true,
    onClick: () => actions.add("video")
  }), /*#__PURE__*/React.createElement(TweakButton, {
    label: "+ Link",
    secondary: true,
    onClick: () => actions.add("link")
  })), t.editLayout && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(TweakButton, {
    label: copied ? "Copied ✓" : "Copy layout",
    secondary: true,
    onClick: actions.copy
  }), /*#__PURE__*/React.createElement(TweakButton, {
    label: "Reset",
    secondary: true,
    onClick: actions.reset
  })), t.editLayout && selected && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(TweakSection, {
    label: "Selected — " + selected.type
  }), /*#__PURE__*/React.createElement(TweakSelect, {
    label: "Width",
    value: String(selected.w),
    options: TWK_WIDTHS,
    onChange: v => actions.update(selected.id, {
      w: Number(v)
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(TweakNumber, {
    label: "Col",
    value: selected.x,
    min: 1,
    max: t.columns,
    onChange: v => actions.update(selected.id, {
      x: v
    })
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(TweakNumber, {
    label: "Row",
    value: selected.y,
    min: 1,
    onChange: v => actions.update(selected.id, {
      y: v
    })
  }))), selected.type === "image" && /*#__PURE__*/React.createElement(React.Fragment, null, page === "detail" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(TweakToggle, {
    label: "Works hover image",
    value: projectHoverImage === selected.id,
    onChange: v => actions.updateHeader({
      hoverImage: v ? selected.id : ""
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      opacity: 0.55,
      padding: "0 0 6px",
      lineHeight: 1.5
    }
  }, "The picture that follows the mouse on the Works list. Off everywhere = the first image of the page.")), /*#__PURE__*/React.createElement(TweakSelect, {
    label: "Ratio",
    value: selected.ratio || "3/2",
    options: IMG_RATIOS,
    onChange: v => actions.update(selected.id, {
      ratio: v
    })
  }), /*#__PURE__*/React.createElement("div", {
    className: "twk-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, "Caption")), /*#__PURE__*/React.createElement("textarea", {
    className: "twk-field",
    style: {
      height: 60,
      padding: 8,
      resize: "vertical",
      lineHeight: 1.45
    },
    placeholder: "e.g. Project Title \xB7 SALT Galata \xB7 2024 \xB7 photo: name",
    value: selected.caption || "",
    onChange: e => actions.update(selected.id, {
      caption: e.target.value
    })
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      opacity: 0.55,
      padding: "2px 0 4px",
      lineHeight: 1.5
    }
  }, "Shows in warm grey directly below the image. Wrap text in <em>\u2026</em> for italics.")), selected.type === "video" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(TweakSelect, {
    label: "Ratio",
    value: selected.ratio || "16/9",
    options: VID_RATIOS,
    onChange: v => actions.update(selected.id, {
      ratio: v
    })
  }), /*#__PURE__*/React.createElement("div", {
    className: "twk-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, "Video URL")), /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    placeholder: "Vimeo / YouTube link or .mp4",
    style: {
      padding: 8
    },
    value: selected.url || "",
    onChange: e => actions.update(selected.id, {
      url: e.target.value
    })
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      opacity: 0.55,
      padding: "2px 0",
      lineHeight: 1.5
    }
  }, "Paste a Vimeo or YouTube link (loads on click), or a direct .mp4/.webm URL (plays inline)."), /*#__PURE__*/React.createElement("div", {
    className: "twk-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, "Caption")), /*#__PURE__*/React.createElement("textarea", {
    className: "twk-field",
    style: {
      height: 60,
      padding: 8,
      resize: "vertical",
      lineHeight: 1.45
    },
    placeholder: "e.g. Project Title \xB7 SALT Galata \xB7 2024 \xB7 video: name",
    value: selected.caption || "",
    onChange: e => actions.update(selected.id, {
      caption: e.target.value
    })
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      opacity: 0.55,
      padding: "2px 0 4px",
      lineHeight: 1.5
    }
  }, "Shows in warm grey directly below the video. Wrap text in <em>\u2026</em> for italics.")), selected.type === "link" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, "Link URL")), /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    placeholder: "https://\u2026 (or mailto:)",
    style: {
      padding: 8
    },
    value: selected.href || "",
    onChange: e => actions.update(selected.id, {
      href: e.target.value
    })
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      opacity: 0.55,
      padding: "2px 0 2px",
      lineHeight: 1.5
    }
  }, "The whole box opens this link in a new tab. Style the text below \u2014 color, italic, underline \u2014 as you like."), /*#__PURE__*/React.createElement(TweakSlider, {
    label: "Type size",
    value: selected.fontSize != null ? selected.fontSize : 17,
    min: 12,
    max: 48,
    step: 1,
    unit: "px",
    onChange: v => actions.update(selected.id, {
      fontSize: v
    })
  }), /*#__PURE__*/React.createElement(TweakSlider, {
    label: "Line spacing",
    value: selected.lineHeight != null ? selected.lineHeight : 1.72,
    min: 1,
    max: 2.6,
    step: 0.1,
    onChange: v => actions.update(selected.id, {
      lineHeight: v
    })
  }), /*#__PURE__*/React.createElement(TweakRadio, {
    label: "Align",
    value: selected.textAlign || "left",
    options: ["left", "center", "right"],
    onChange: v => actions.update(selected.id, {
      textAlign: v
    })
  }), /*#__PURE__*/React.createElement(RichTextField, {
    value: (selected.body || []).join("\n\n"),
    onChange: str => actions.update(selected.id, {
      body: [str]
    })
  })), selected.type === "text" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(TweakSlider, {
    label: "Type size",
    value: selected.fontSize != null ? selected.fontSize : 17,
    min: 12,
    max: 48,
    step: 1,
    unit: "px",
    onChange: v => actions.update(selected.id, {
      fontSize: v
    })
  }), /*#__PURE__*/React.createElement(TweakSlider, {
    label: "Line spacing",
    value: selected.lineHeight != null ? selected.lineHeight : 1.72,
    min: 1,
    max: 2.6,
    step: 0.1,
    onChange: v => actions.update(selected.id, {
      lineHeight: v
    })
  }), /*#__PURE__*/React.createElement(TweakRadio, {
    label: "Align",
    value: selected.textAlign || "left",
    options: ["left", "center", "right"],
    onChange: v => actions.update(selected.id, {
      textAlign: v
    })
  }), /*#__PURE__*/React.createElement(RichTextField, {
    value: (selected.body || []).join("\n\n"),
    onChange: str => actions.update(selected.id, {
      body: [str]
    })
  })), /*#__PURE__*/React.createElement("div", {
    className: "twk-row",
    style: {
      gap: 8,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, "Mobile order")), /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "number",
    placeholder: "auto",
    min: 1,
    style: {
      padding: "6px 8px",
      width: 72
    },
    value: selected.mobileOrder !== undefined ? selected.mobileOrder : "",
    onChange: e => {
      const v = e.target.value.trim();
      actions.update(selected.id, {
        mobileOrder: v === "" ? undefined : parseInt(v, 10)
      });
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "twk-row",
    style: {
      gap: 8,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, "iPad order")), /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "number",
    placeholder: "= mobile",
    min: 1,
    style: {
      padding: "6px 8px",
      width: 72
    },
    value: selected.tabletOrder !== undefined ? selected.tabletOrder : "",
    onChange: e => {
      const v = e.target.value.trim();
      actions.update(selected.id, {
        tabletOrder: v === "" ? undefined : parseInt(v, 10)
      });
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      opacity: 0.55,
      padding: "0 0 6px",
      lineHeight: 1.5
    }
  }, "Order of blocks in the single column. ", /*#__PURE__*/React.createElement("strong", null, "iPad order"), " only affects tablet portrait (iPad); leave it blank to reuse the mobile order."), (() => {
    const rr = String(selected.ratio || "3/2").split("/").map(Number);
    const isVert = (selected.type === "image" || selected.type === "video") && rr[1] > rr[0];
    const curMW = selected.mobileWidth || (isVert ? 3 : 1);
    // texts are always full width (as wide as the pictures)
    if (selected.type !== "image" && selected.type !== "video") return null;
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(TweakSelect, {
      label: "Mobile width",
      value: "W" + curMW,
      options: ["W1", "W2", "W3", "W4", "W5"],
      onChange: v => actions.update(selected.id, {
        mobileWidth: parseInt(v.slice(1), 10)
      })
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        opacity: 0.55,
        padding: "0 0 4px",
        lineHeight: 1.5
      }
    }, "W1 = full width, W5 = smallest. Anything under full width centers on the page."));
  })(), /*#__PURE__*/React.createElement(TweakButton, {
    label: "Delete block",
    secondary: true,
    onClick: () => actions.del(selected.id)
  })), t.editLayout && !selected && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      opacity: 0.55,
      padding: "2px 0",
      lineHeight: 1.5
    }
  }, "Click a block to select. Drag to move, side handle to resize, arrow keys to nudge.")), !onGrid && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      opacity: 0.6,
      padding: "4px 0",
      lineHeight: 1.5
    }
  }, "Open a project (Projects \u2192 any title) to compose its grid."), showNewProjectModal && onCreateProject && /*#__PURE__*/React.createElement(NewProjectModal, {
    onClose: () => setShowNewProjectModal(false),
    onCreate: onCreateProject
  }));
}
window.GridTweaks = GridTweaks;

;/* ── App.jsx ── */
// App — SPA state machine + project data. Routes: home / projects / detail / about / contact.
// On the live site each route has its own address (/projects/<slug>/ …) — see URL routing.
// `selected: false` keeps a project out of the "selected" (all) view but still lists it
// under its discipline filters (scenography / production / communication design / research).
const PROJECTS = [{
  id: "translated",
  title: "Translated into Socialism",
  year: "2024",
  selected: false,
  tags: "Scenography, Production, Communication Design",
  location: "Salt Galata, Istanbul, Turkey",
  disciplines: "scenography, production, visual communication",
  links: [{
    label: "// saltonline.org",
    href: "https://saltonline.org"
  }, {
    label: "// lumbardhi.org",
    href: "https://lumbardhi.org"
  }],
  text: "<em>Translated into Socialism</em> presents the little-known history of the Turkish-speaking community in Yugoslavia, more precisely, in Kosovo and Macedonia. It explores how, in a multinational social context, a Turkish identity was affirmed and transformed under socialist ideology.",
  body: ["<em>Translated into Socialism</em> presents the little-known history of the Turkish-speaking community in Yugoslavia, more precisely, in Kosovo and Macedonia. It explores how, in a multinational social context, a Turkish identity was affirmed and transformed under socialist ideology."]
}, {
  id: "forward-march",
  title: "Forward, March!",
  year: "2019",
  tags: "Scenography, Production",
  location: "Salt Beyoğlu, Istanbul, Turkey",
  disciplines: "scenography, production",
  links: [{
    label: "// saltonline.org",
    href: "https://saltonline.org"
  }, {
    label: "// Google Arts and Culture",
    href: "https://artsandculture.google.com"
  }],
  body: ["Conducting a collaborative research since 2012, Maria Andersson and Nancy Atakan study Turkey's integration of Swedish physical culture practices as part of the modernization efforts in the early 20th century. Investigating the adaptation of gymnastics techniques and folkloric elements, the artists unfold narratives on Selim Sırrı Tarcan, the founder of physical education and the Olympics Committee in Turkey, as well as on the accomplishments of his daughters.", "Wooden bars, used by athletes for various warm-up exercises and performances, serve as the base for the exhibition furniture; canvas prints of the main text, drawings by artists, and videos displayed on different types of screens are placed on scaled versions of these wooden bars.", "The adaptation of Maria Andersson's work <em>Anthem</em> as an interactive book format is also installed in a circular arrangement on the columns.", "In this context, the Forum at Salt Beyoğlu is transformed into a gymnasium, incorporating dashed lines on both the floor and surrounding walls, alongside wooden stretching bars and hanging rings. As soon as visitors step into the structure, they find themselves in the gymnasium and hear the Youth Anthem coming from the nearest video piece."],
  // ── Composed grid (the showcase). Edit these numbers, or use the Tweaks panel
  //    Edit mode to drag/resize blocks live, then “Copy layout” back into here.
  layout: [{
    id: "img1",
    type: "image",
    w: 820,
    x: 1,
    y: 1,
    ratio: "3/2"
  }, {
    id: "txt1",
    type: "text",
    w: 400,
    x: 9,
    y: 5,
    body: ["Conducting a collaborative research since 2012, Maria Andersson and Nancy Atakan study Turkey’s integration of Swedish physical culture practices as part of the modernization efforts in the early 20th century. Investigating the adaptation of gymnastics techniques and folkloric elements, the artists unfold narratives on Selim Sırrı Tarcan, the founder of physical education and the Olympics Committee in Turkey, as well as on the accomplishments of his daughters."]
  }, {
    id: "img2",
    type: "image",
    w: 440,
    x: 2,
    y: 17,
    ratio: "2/3"
  }, {
    id: "txt2",
    type: "text",
    w: 520,
    x: 7,
    y: 19,
    body: ["Wooden bars, used by athletes for various warm-up exercises and performances, serve as the base for the exhibition furniture; canvas prints of the main text, drawings by artists, and videos displayed on different types of screens are placed on scaled versions of these wooden bars."]
  }, {
    id: "img3",
    type: "image",
    w: 940,
    x: 3,
    y: 36,
    ratio: "16/9"
  }, {
    id: "txt3",
    type: "text",
    w: 400,
    x: 1,
    y: 52,
    body: ["The adaptation of Maria Andersson's work <em>Anthem</em> as an interactive book format is also installed in a circular arrangement on the columns."]
  }, {
    id: "img4",
    type: "image",
    w: 600,
    x: 6,
    y: 53,
    ratio: "1/1"
  }, {
    id: "txt4",
    type: "text",
    w: 620,
    x: 2,
    y: 72,
    body: ["In this context, the Forum at Salt Beyoğlu is transformed into a gymnasium, incorporating dashed lines on both the floor and surrounding walls, alongside wooden stretching bars and hanging rings. As soon as visitors step into the structure, they find themselves in the gymnasium and hear the Youth Anthem coming from the nearest video piece."]
  }, {
    id: "img5",
    type: "image",
    w: 1100,
    x: 2,
    y: 84,
    ratio: "21/9"
  }]
}, {
  id: "designers-note",
  title: "Designer's Note",
  year: "2024",
  selected: false,
  tags: "Scenography, Production",
  location: "Theatre, Berlin",
  disciplines: "scenography, production",
  links: [],
  text: "A staged essay on the role of the designer in collaborative theatre-making."
}, {
  id: "notes-on-air",
  title: "Notes on Air",
  year: "2024",
  tags: "Scenography, Production",
  location: "Radio commission",
  disciplines: "production",
  links: [],
  text: "A sound-led production exploring atmosphere as material.",
  // Layout reconstructed from the project's saved images after a localStorage wipe.
  layout: [{
    id: "bmpx1qqql",
    type: "image",
    w: 900,
    x: 2,
    y: 1,
    ratio: "3/2"
  }, {
    id: "bmpx1s6x7",
    type: "image",
    w: 520,
    x: 12,
    y: 30,
    ratio: "3/2"
  }, {
    id: "bmpx1slnu",
    type: "image",
    w: 440,
    x: 3,
    y: 34,
    ratio: "2/3"
  }, {
    id: "bmpx1ztbi",
    type: "image",
    w: 940,
    x: 3,
    y: 68,
    ratio: "3/2"
  }, {
    id: "bmpx2003b",
    type: "image",
    w: 600,
    x: 8,
    y: 98,
    ratio: "3/2"
  }]
}, {
  id: "pnemo",
  title: "Pnemo",
  year: "2024",
  selected: false,
  tags: "Program",
  location: "Research residency",
  disciplines: "program",
  links: [],
  text: "An ongoing research project on breath, space, and presence."
}, {
  id: "let-us-go",
  title: "Let Us Go Back to the Beginning",
  year: "2024",
  selected: false,
  tags: "Scenography, Production, Communication Design",
  location: "Festival, Skopje",
  disciplines: "scenography, production, communication design",
  links: [],
  text: "A scenographic return to origins, staged across a former industrial site."
}, {
  id: "three-seas",
  title: "In the Realm of Three Inland Seas",
  year: "2023",
  selected: false,
  tags: "Scenography, Production",
  location: "Touring production",
  disciplines: "scenography, production",
  links: [],
  text: "A touring production mapping three landlocked seas as dramaturgical space."
}, {
  id: "no-records",
  title: "No Further Records",
  year: "2023",
  tags: "Scenography, Production, Communication Design",
  location: "Archive installation",
  disciplines: "scenography, production, communication design",
  links: [],
  text: "An installation on the limits of the archive and what escapes the record."
}, {
  id: "one-and-many",
  title: "One and the Many",
  year: "2016",
  tags: "Scenography",
  location: "",
  disciplines: "scenography",
  links: []
}, {
  id: "90s-onstage",
  title: "The 90s Onstage",
  year: "2022",
  tags: "Scenography",
  location: "",
  disciplines: "",
  links: []
}, {
  id: "trash",
  title: "Trash",
  year: "2026",
  tags: "Program",
  location: "",
  disciplines: "program",
  links: []
}, {
  id: "little-did-they-know",
  title: "The 90s Onstage #2",
  year: "2021",
  tags: "Scenography",
  location: "",
  disciplines: "scenography",
  links: []
},
// ── Additional works — kept out of "selected", listed under their discipline filters
{
  id: "breaking-dam",
  title: "Breaking Through a Dam",
  year: "2026",
  selected: false,
  tags: "Scenography, Production",
  location: "",
  disciplines: "scenography, production",
  links: []
}, {
  id: "subsoil",
  title: "Subsoil",
  year: "2026",
  selected: false,
  tags: "Scenography, Production",
  location: "",
  disciplines: "scenography, production",
  links: []
}, {
  id: "epipe",
  title: "Epipe",
  year: "2026",
  selected: false,
  tags: "Scenography, Production",
  location: "",
  disciplines: "scenography, production",
  links: []
}, {
  id: "tapestry-studio",
  title: "We've Been at the Tapestry Studio Since the 90s",
  year: "2025",
  selected: false,
  tags: "Scenography, Production",
  location: "",
  disciplines: "scenography, production",
  links: []
}, {
  id: "dark-world",
  title: "Dark World",
  year: "2025",
  tags: "Scenography, Production, Communication Design",
  location: "",
  disciplines: "scenography, production, communication design",
  links: [],
  // Layout reconstructed from the project's saved images after a localStorage wipe.
  // Block ids match the persisted image-slot keys so each image reloads in place.
  layout: [{
    id: "bmpwpeqrn",
    type: "image",
    w: 520,
    x: 1,
    y: 1,
    ratio: "3/4"
  }, {
    id: "bmpwrp7dt",
    type: "image",
    w: 560,
    x: 13,
    y: 6,
    ratio: "4/3"
  }, {
    id: "bmpws0fns",
    type: "image",
    w: 940,
    x: 3,
    y: 38,
    ratio: "4/3"
  }, {
    id: "bmpws0ov3",
    type: "image",
    w: 480,
    x: 2,
    y: 72,
    ratio: "4/3"
  }, {
    id: "bmpws245c",
    type: "image",
    w: 520,
    x: 12,
    y: 76,
    ratio: "4/3"
  }, {
    id: "bmpws3mnt",
    type: "image",
    w: 1100,
    x: 2,
    y: 100,
    ratio: "4/3"
  }, {
    id: "bmpws7xjz",
    type: "image",
    w: 600,
    x: 4,
    y: 140,
    ratio: "3/2"
  }, {
    id: "bmpws8kev",
    type: "image",
    w: 440,
    x: 14,
    y: 144,
    ratio: "2/3"
  }]
}, {
  id: "anatolian-plant",
  title: "Anatolian Plant Legacy",
  year: "2025",
  selected: false,
  tags: "Scenography, Production, Communication Design",
  location: "",
  disciplines: "scenography, production, communication design",
  links: []
}, {
  id: "foodprint",
  title: "Foodprint",
  year: "2022",
  selected: false,
  tags: "Scenography, Production",
  location: "",
  disciplines: "production",
  links: []
}, {
  id: "into-unknown",
  title: "Into the Unknown",
  year: "2022",
  tags: "Scenography, Production, Communication Design",
  location: "",
  disciplines: "scenography, production, communication design",
  links: []
}, {
  id: "sequential-v",
  title: "The Sequential V",
  year: "2022",
  selected: false,
  tags: "Scenography, Production",
  location: "",
  disciplines: "scenography, production",
  links: []
}, {
  id: "skin-body-i",
  title: "The Skin, Body, and I",
  year: "2021",
  selected: false,
  tags: "Scenography, Production",
  location: "",
  disciplines: "scenography, production",
  links: []
}, {
  id: "sequential-iv",
  title: "The Sequential IV",
  year: "2021",
  selected: false,
  tags: "Scenography, Production",
  location: "",
  disciplines: "scenography, production",
  links: []
}, {
  id: "climavore",
  title: "Climavore: Seasons Made to Drift",
  year: "2021",
  tags: "Scenography, Production",
  location: "",
  disciplines: "scenography, production",
  links: []
}, {
  id: "sequential-iii",
  title: "The Sequential III",
  year: "2021",
  selected: false,
  tags: "Scenography, Production",
  location: "",
  disciplines: "scenography, production",
  links: []
}, {
  id: "sequential-ii",
  title: "The Sequential II",
  year: "2021",
  selected: false,
  tags: "Scenography, Production",
  location: "",
  disciplines: "scenography, production",
  links: []
}, {
  id: "sequential-i",
  title: "The Sequential I",
  year: "2021",
  selected: false,
  tags: "Scenography, Production",
  location: "",
  disciplines: "scenography, production",
  links: []
}, {
  id: "philistine",
  title: "And Therefore A Philistine - Basma Alsharif",
  year: "2020",
  selected: false,
  tags: "Scenography, Production",
  location: "",
  disciplines: "scenography, production",
  links: []
}, {
  id: "bauhaus-imaginista",
  title: "bauhaus imaginista",
  year: "2020",
  selected: false,
  tags: "Scenography, Production",
  location: "",
  disciplines: "scenography, production",
  links: []
}, {
  id: "blissful-souvenirs",
  title: "Our Blissful Souvenirs",
  year: "2019",
  selected: false,
  tags: "Scenography, Production",
  location: "",
  disciplines: "scenography, production",
  links: []
}, {
  id: "mihri",
  title: "Mihri: A Migrant Painter of Modern Times",
  year: "2019",
  selected: false,
  tags: "Scenography, Production",
  location: "",
  disciplines: "scenography, production",
  links: []
},
// ── Online works — listed under the "online" filter
{
  id: "psm-association",
  title: "Painting and Sculpture Museums Association",
  year: "2022",
  selected: false,
  tags: "Online",
  location: "",
  disciplines: "online",
  links: []
}, {
  id: "salt-panorama",
  title: "Salt Panorama",
  year: "2022",
  selected: false,
  tags: "Online",
  location: "",
  disciplines: "online",
  links: []
}, {
  id: "exhausted",
  title: "Exhausted",
  year: "2021",
  selected: false,
  tags: "Online",
  location: "",
  disciplines: "online",
  links: []
}, {
  id: "home-section",
  title: "Home-Section",
  year: "2020",
  selected: false,
  tags: "Online",
  location: "",
  disciplines: "online",
  links: []
}, {
  id: "woman-patrons",
  title: "Map of Woman Patrons' Structures in Ottoman Istanbul",
  year: "2020",
  selected: false,
  tags: "Online",
  location: "",
  disciplines: "online",
  links: []
}];

// ── Info pages (About / Contact) ──────────────────────────────────────────────────────────────────
// Rendered through the SAME editable block grid as project detail pages (InfoGrid.jsx).
// These defaults SEED the grid; once the author edits, the layout persists to
// atelier-content.state.json under layouts["about"] / layouts["contact"] exactly like
// a project. They are intentionally NOT part of PROJECTS so they stay out of the
// Projects ledger, filters and homepage.
const INFO_PAGES = [{
  id: "about",
  title: "About",
  isInfo: true,
  layout: [{
    id: "bio",
    type: "text",
    w: 720,
    x: 1,
    y: 1,
    fontSize: 17,
    lineHeight: 1.72,
    body: ["Emirhan Altuner is an Istanbul-based exhibition designer, scenographer and researcher with ten years of experience in cultural institutions. He is the Spatial Design and Production Manager at SALT, where he has been actively involved for the research, design, production, and installation since 2016. Working across both archival material and contemporary art, he develops spatial narratives through temporary structures, graphic systems, and adaptive reuse.", "Alongside his design practice, he initiated <a data-goto=\"trash\" class=\"bio-link\"><em>Trash</em></a> in 2026, the program built from exhibition remnants accumulated over fifteen years of SALT's history, accompanied by a series of talks and workshops. The project extends his ongoing interest in alternative modes of circulating knowledge and material resources generated through exhibition-making.", "Holding both bachelor's and master's degrees from the Istanbul Technical University (ITU), Faculty of Architecture, his master's thesis, <a href=\"https://tez.yok.gov.tr/UlusalTezMerkezi/tezDetay.jsp?id=dHnm5YtCeMaCBFt-loNKNg&no=Flm2FRjYRUH-gNNDDuyiVQ\" target=\"_blank\" rel=\"noopener\"><em>Aurama: A Kind of Optic Assistant in the Fiction-Space</em></a>, explores the physical and conceptual production of fictive spaces through film, theater, exhibition, and scenography from cinematographic and theoretical perspectives. He has been teaching at the Architectural Drawing Studio at Istanbul Bilgi University since 2023.", "He was recognized as one of Turkey's Young Architects Under 40 by <a href=\"https://thecircle-o.com/en/gemss23\" target=\"_blank\" rel=\"noopener\">The Circle</a> in 2023."]
  }, {
    id: "awards",
    type: "text",
    w: 720,
    x: 1,
    y: 26,
    fontSize: 15,
    lineHeight: 1.7,
    body: ["<strong style=\"letter-spacing:.1em\">AWARDS AND RECOGNITIONS</strong>", "<strong>2023 · The Circle, Istanbul</strong>\nGEMSS: Emerging Architects Selection and Exhibition. Selected as one of ten architects under 40 and exhibited in The Circle space from December 2023 to March 2024.", "<strong>2015 · Istanbul Association of Architects in Private Practice</strong>\nS.O.S. Haydarpaşa Competition — Honorable Mention for project <em>Re-Time</em> [with Pelin Arabacıoğlu].", "<strong>2015 · LIXIL Foundation, Japan</strong>\n5th International University Architectural Competition / First Phase — 3rd Prize for project <em>Hanged, A House for Enjoying the Harsh Cold</em> [with Gumwörk].", "<strong>2014 · Architecture Education Association, Turkey</strong>\nProject Awards for Architecture Students — Jury's Special Award for project <em>Valley</em>."]
  }]
}, {
  id: "contact",
  title: "Contact",
  isInfo: true,
  layout: [{
    id: "intro",
    type: "text",
    w: 620,
    x: 1,
    y: 1,
    fontSize: 17,
    lineHeight: 1.72,
    body: ["For project enquiries, collaborations, or just to say hello:", "<a href=\"mailto:emirhanaltuner@gmail.com\">emirhanaltuner@gmail.com</a>", "Also available on <a href=\"https://www.instagram.com/emirhanaltuner/\" target=\"_blank\" rel=\"noopener\">Instagram</a> and <a href=\"https://tr.linkedin.com/in/emirhan-altuner-29077465\" target=\"_blank\" rel=\"noopener\">LinkedIn</a>."]
  }]
}];

// ── Durable content store ────────────────────────────────────────────────────
// Every author edit — per-project layouts, in-place header edits, the "selected"
// flag, and the draft/publish flag — persists to a PROJECT FILE sidecar
// (atelier-content.state.json) using the SAME bridge the images use:
//   • read with fetch()              → works anywhere the HTML + sidecar travel
//                                       together (share links, downloaded zips,
//                                       a copy moved to another folder/computer)
//   • write via window.omelette.writeFile → persists into the project itself
// localStorage is kept only as an offline cache so edits still show if the page
// is opened with no sidecar reachable. The sidecar is the source of truth, so
// moving the file or switching browsers no longer loses layouts or text.
const CONTENT_FILE = "atelier-content.state.json";
const LS_CACHE = "atelier:content:v1";
const SECTIONS = ["layouts", "headers", "selected", "published", "projects", "homePinned", "homeTitleColors", "filterOrder"];
function blankContent() {
  return {
    layouts: {},
    headers: {},
    selected: {},
    published: {},
    projects: {},
    homePinned: {},
    homeTitleColors: {},
    filterOrder: []
  };
}
// Default homepage order (used before the author makes any changes)
const DEFAULT_HOME_ORDER = ["trash", "no-records", "one-and-many", "90s-onstage", "climavore", "little-did-they-know", "forward-march"];
// Default top-bar category order. The four named categories, then 5 empty slots
// the author can name later from the Tweaks panel (a reserved slot holds its
// position so a future tag lands exactly where planned). Order is fully
// author-controlled and persisted in content.filterOrder.
const DEFAULT_FILTER_ORDER = ["exhibition design", "communication design", "program", "web projects", "", "", "", "", ""];
const normFilterOrder = m => Array.isArray(m) && m.length ? m.slice() : DEFAULT_FILTER_ORDER.slice();
// Merge two content objects section-by-section; `over` wins per key. Array
// sections (e.g. filterOrder) are replaced wholesale — a non-empty `over` wins,
// otherwise a non-empty `base` is kept — because Object.assign would turn an
// array into a {0:…,1:…} object and corrupt the order.
function mergeContent(base, over) {
  const out = blankContent();
  base = base || {};
  over = over || {};
  for (const s of SECTIONS) {
    if (Array.isArray(base[s]) || Array.isArray(over[s]) || Array.isArray(out[s])) {
      const o = Array.isArray(over[s]) ? over[s] : null;
      const b = Array.isArray(base[s]) ? base[s] : null;
      out[s] = o && o.length ? o.slice() : b && b.length ? b.slice() : o || b || [];
    } else {
      out[s] = Object.assign({}, base[s] || {}, over[s] || {});
    }
  }
  return out;
}
// Read the offline cache, promoting any legacy per-key localStorage (v1) into it
// once so existing browser edits aren't dropped by the migration.
function readLocalContent() {
  let cache = {};
  try {
    cache = JSON.parse(localStorage.getItem(LS_CACHE)) || {};
  } catch (e) {}
  const legacy = blankContent();
  try {
    legacy.layouts = JSON.parse(localStorage.getItem("atelier:layouts:v1")) || {};
  } catch (e) {}
  try {
    legacy.headers = JSON.parse(localStorage.getItem("atelier:headers:v1")) || {};
  } catch (e) {}
  try {
    legacy.selected = JSON.parse(localStorage.getItem("atelier:selected:v1")) || {};
  } catch (e) {}
  try {
    legacy.published = JSON.parse(localStorage.getItem("atelier:published:v1")) || {};
  } catch (e) {}
  return mergeContent(legacy, cache); // newer unified cache wins over legacy
}

// Serialized writer (mirrors image-slot.js): coalesces rapid edits so two writes
// can't reorder at the backend. Always writes the cache; writes the sidecar when
// the host bridge is present.
let _saving = false,
  _again = false,
  _latest = null;
function persistContent(data) {
  _latest = data;
  try {
    localStorage.setItem(LS_CACHE, JSON.stringify(data));
  } catch (e) {}
  const w = window.omelette && window.omelette.writeFile;
  if (!w) return;
  if (_saving) {
    _again = true;
    return;
  }
  _saving = true;
  Promise.resolve(w(CONTENT_FILE, JSON.stringify(_latest))).catch(() => {}).then(() => {
    _saving = false;
    if (_again) {
      _again = false;
      persistContent(_latest);
    }
  });
}

// Trigger a browser download of a text file (used by "Download site files").
// Lets the author grab the two state files and upload them to GitHub to publish.
function downloadFile(name, text, type) {
  try {
    const blob = new Blob([text], {
      type: type || "application/json"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      try {
        document.body.removeChild(a);
      } catch (e) {}
      URL.revokeObjectURL(url);
    }, 200);
  } catch (e) {}
}

// ── URL routing (live site) ────────────────────────────────────────────────
// On the published site every page has its own address:
//   /  ·  /projects/  ·  /projects/<slug>/  ·  /about/  ·  /contact/
// The browser Back button and shared links work, and each address also exists
// as a small static page on GitHub (built by buildSitePages below) so search
// engines and WhatsApp / LinkedIn previews see that page's own title & text.
// Inside the editor preview routing stays off and the old sessionStorage
// behaviour is kept (the preview frame has no real site address).
const SITE_URL = "https://emirhanaltuner.com";
const SITE_NAME = "Emirhan Altuner";
const SITE_DESC = "Emirhan Altuner is an Istanbul-based exhibition designer, scenographer and researcher.";
// Projects that have a static cover file in images/ — used as the link-preview picture.
const OG_IMAGES = {
  "trash": "images/trash.webp",
  "no-records": "images/no-records.webp",
  "one-and-many": "images/one-and-many.webp",
  "90s-onstage": "images/90s-onstage.webp",
  "climavore": "images/climavore.webp",
  "little-did-they-know": "images/little-did-they-know.webp",
  "forward-march": "images/forward-march.webp",
  "three-seas": "images/three-seas.webp"
};
const OG_DEFAULT = "og/trash.jpg";
// Image files (img-*.state.json) already on GitHub, with their SHA-256 — so
// "Download update" only packs images that are new or changed. Each download
// also records what it packed (localStorage), so the next one skips those.
const PUBLISHED_SHARDS = {
  "img-90s-02-bmq3qrj0h.state.json": "ded8e1ffcf1d653b872b74eb5cf5b860e92f6c0a89f3c61fc9de3a9c8112f2ad",
  "img-90s-onstage-bmq3m0sf5.state.json": "7dee58affebe7cfd111bf0888bc7875985cb323c76512c8a8075427b3675b622",
  "img-90s-onstage-bmq3mq1ba.state.json": "0759978402e7bcd43dfb5cc2eea9c6d6be35da119d1a1ed831c40be09cd502b5",
  "img-90s-onstage-bmq3my7px.state.json": "914c0cc512ea47a921e24d02325a86f63e0a07b8b81c997ad20cadc33e37328d",
  "img-90s-onstage-bmq3n7lv7.state.json": "321240e9f931dd80c227a493d6e8b897c3f60a6cf5ed256de6bbe97e53a4ccbd",
  "img-90s-onstage-bmq3n7sw7.state.json": "52a74871bd8985f38172cf1d80563c0a77c91c9844c930e02da540abef24fffa",
  "img-90s-onstage-bmq3ni6ct.state.json": "ebcd947370941d31509b1a995999c3caa33cabbd358036bfeb8946c71b781dcb",
  "img-90s-onstage-bmq3nic41.state.json": "10835b6310800c705cce5d868d00809a131eb3ccfb70be1933ecfc95b3563b55",
  "img-90s-onstage-bmq3nihio.state.json": "9a644cc46a3eca549d1cfe0f1010762683e0da6c740ff605edcb20acc759fb70",
  "img-breaking-dam-bmqdoxc54.state.json": "8ef2dbee09a5b1d9a64b9ebecb74e1e2f5de9ebfaf792cce87928a32fad2c250",
  "img-climavore-bmq46cbld.state.json": "84c853204571cbf300ea76bd4a6776095bd476956cb7b8bc46e2664ba5df33b4",
  "img-climavore-bmq46fivz.state.json": "2c7e30d9031f0b1e344977bb4ee04bf2665d632ffa4d3e02854a0a5076d7ed8f",
  "img-climavore-bmq46lawz.state.json": "63f0e3d24f213c2125db05a146b485b2ffb9c37db54c587d696870b91fbeeefe",
  "img-climavore-bmq46oxkx.state.json": "b44cbe42194ec23dd5ad577a0e7b60f73ff20015698371b61360f16a3dc5c61c",
  "img-climavore-bmq476owf.state.json": "c87ee78e4a23e73bcdbdd4d5c2003597e12e27e53a7ae9e32819733778823676",
  "img-climavore-bmq47885b.state.json": "19505ce553506444167a200bf4ff4ef5a782890d1e4f72dd57f86a074fc97afc",
  "img-climavore-bmq478men.state.json": "af1d60f5c628aaac5fccd3ea8492e30bb2e8af172b143c32361e3e12cf8aef32",
  "img-climavore-bmq47ksca.state.json": "c154c9c2634e729cf8a69077d1f7cfe61f9ab867b6c58e077302f4cdfffa1887",
  "img-climavore-bmq47p5qz.state.json": "a368addef4eddff9ba0d84cea9614ddc12799fee6339f113da1013c80ada01af",
  "img-dark-world-bmpwrp7dt.state.json": "a80ff7be9737dbb75767de8564ae7f9bb4d0f2d1e087e98035fb2e8a71a99abe",
  "img-dark-world-bmpws0fns.state.json": "f93881477da434f2e44e0e64d5245a9d7343f71141e69642fbecf7705b4af33a",
  "img-dark-world-bmpws0ov3.state.json": "e4f904b2a4d4b024c581bb5a4715e7f6f9ac50980fbf600e1acb8940efc2dc21",
  "img-dark-world-bmpws245c.state.json": "8aa519eb3cbfbc3c82aa9866d64edf01df79a197ef6a0fe6a09103a70cc00209",
  "img-dark-world-bmpws3mnt.state.json": "497bf06e363350668f6082c150270fb3b4fd7698171e51e6699aa941be06158e",
  "img-dark-world-bmpws7xjz.state.json": "34f6df9a92517ac603c1e21848286683ffaea33d704d4a6e4f121d41338f5b2a",
  "img-dark-world-bmpws8kev.state.json": "c331630810bc6f9e904d375c7997f3176b0ca14c53215b273175cbd4deae90b2",
  "img-dark-world-bmq2yfd72-poster.state.json": "fa8174c8b6fe4143e0d176bb12040cdce20729d876b85ec578df95170c3bfe66",
  "img-dark-world-bmq2yp2lz.state.json": "995e6529d36af76b152e5f9eadc3082859512f814f55c8d680d547d73dfeafe9",
  "img-dark-world-bmq2ypmaj.state.json": "0b5ee72d67852b30327422bb0db5e1a339e92fee7b689390aeacb4f555d01fcc",
  "img-dark-world-bmq2yul15.state.json": "a1daf317332334bbbc48311d595c9bfeba1963590ec0143d5aa4da01b5b42f14",
  "img-dark-world-bmq2yykuy.state.json": "187796b0a2dd01aa903194ba959ac376b67fadb245d4ee0c3411a18c084f9d73",
  "img-dark-world-bmq2z0wn6.state.json": "5bac5981766302418be54e1a62f1eefad8ddab1a007441352a2af931ba53fff8",
  "img-dark-world-bmq2z3nc3.state.json": "d0667f7d5784a4b06dfe028d004f11ad243fe3834df4343c5d36ff8a091be0e1",
  "img-dark-world-bmq2z5g09.state.json": "debc0de66eb6b70af09d9ba3b9e72d4255401ba72d5c54c2f68823c5dcdbf9a6",
  "img-epipe-bmqdqrcu8.state.json": "c5c75d21ce6bfbd3a134fb61c92a40489858c7dfa1b9266cf6fe05583063820e",
  "img-epipe-bmqdtla0o.state.json": "963943991cf245962e877c956736e1267862f790dbdd2d3400880ab93fbb68e8",
  "img-forward-march-bmqbdqtd3.state.json": "633bc88739fb74fb7858839b2b64cfb1c35a90b388ba370829dfe87c473b8016",
  "img-forward-march-bmqbdxaoa.state.json": "07641df7657ce2d3f168c16a51b7853e9eb99ec9412f958bec2304fa16693cb4",
  "img-forward-march-bmqc801sn.state.json": "cc741d01775cd539399740d32c8f9d055fbb0a43a06b20f676dad31b445f44fa",
  "img-forward-march-bmqc80eqx.state.json": "e084ae241fa17956482b1055aa87c6a05b69f6e8510468c29df77c002ddcd1e1",
  "img-forward-march-bmqc80hrr.state.json": "c0cee765fea7888783d18803fce1478a919f8553eda42db8462f750b85d3278f",
  "img-forward-march-bmqc824xl.state.json": "e8e79a26d457ebd63e185368a24cb9fe29e677c9efef02d1142af401d4509c72",
  "img-forward-march-bmqc82lsj.state.json": "604003728071d4ccc69c12f4f299b8056451e9f009821e5ff132eb2f2b458d0b",
  "img-forward-march-bmqc87a76.state.json": "0cae2770bc50b0bfa89f5e0f5c8c298ea30d51c493b0d5386673339f4942f10d",
  "img-forward-march-bmqc87yjr.state.json": "4f8ec19eb55b77a9473c0ed044b731eaa4e4603335ec8be8031475c0b0706e15",
  "img-hero-1.state.json": "1d09cc46cd9bd1f3a4ac011234efc9fee290d4895e69be617c1f137508f2f9c5",
  "img-hero-2.state.json": "cb18e10bc2ac78564368429cf3720c643e912db3a2b130af79d160c3939145b0",
  "img-hero-3.state.json": "f7d45502541a37cc03a25819d9a89c328a8bc0a9b66da4c229ac215c4215ebd1",
  "img-hero-4.state.json": "53b7f4fdbad7987ede66ed22c593758fed0e01856de12aab59eade9bf498a173",
  "img-hero-5.state.json": "e628bea06d8604cef7b2476953567e6cf6791ca742b10e3813412734e07ffb51",
  "img-home-logo.state.json": "700b8df82b8344c379fc95ebe91a5bc2679443da92845200ff22a1cffaeaf879",
  "img-home-new-mq6uqjq1.state.json": "6f9159aefe21fb13bcef2ee2a6e29ff6f01c133a216218c2d68559601cc87d98",
  "img-into-unknown-bmqcsrux1.state.json": "ed12e623aff83373dce973b0781cf36f120260d084f90f2c6f07b7c7c69201a8",
  "img-into-unknown-bmqcsyvrp.state.json": "39923dbf54646e4afb936ccaec2dd222dbd6762e0708a4a1bcd536e1076dadd7",
  "img-into-unknown-bmqctalt7.state.json": "4247509d03181587f3e1f2ec6f859b27dd80cbf08c7a70de9690ace78fa8b11f",
  "img-into-unknown-bmqctbj65.state.json": "744ce654dbddbaba95eaf293e5439bb064f49f51fbc45169f89a0cd57a5c8055",
  "img-into-unknown-bmqctm5rz.state.json": "d97f12218678d825a74d3ae60ebdf342a10c27fbbffae3c67403c5dbba1b81a1",
  "img-into-unknown-bmqdhbcus.state.json": "18f5479fea8bf5cfaa581ad861adc36a827bc80954f1ad6d6860e54ed0f856a7",
  "img-into-unknown-bmqdhcgz6.state.json": "87a7095b122d15445e21e916dd114d606aa0af93dbee047b3728f76068c5a9d0",
  "img-into-unknown-bmqdhcl7h.state.json": "c26e7c5811ed0f491bce02621fe4af235e0381544e09c4d5b9877335f2948f17",
  "img-into-unknown-bmqdhna4o.state.json": "b2832bbbc73f1b4cb594069c12ca5152dccf8b45576a766a32d83cd329ff459b",
  "img-into-unknown-bmqdilc7f.state.json": "9fcc06f0f3776bdbae8b9e3ee153d41cd6e72ea062083ab4150dada607bb3cd3",
  "img-into-unknown-bmqdis10b.state.json": "b91417c338627862c4addff697c9048b4379aba3da186959ecfae1ea7231cb76",
  "img-into-unknown-bmqdisakf.state.json": "7ebe49264e08eda8073c1305788d82f54352b1b0a613987d8c5a21903451bb55",
  "img-into-unknown-bmqdiswac.state.json": "586a6278414c497d214ea33f0e712c4002765f3486e650d6456013a0297a996c",
  "img-little-did-they-know-bmpwjj14d.state.json": "5f622d4917f9d17dfdaf126b69a14d3c91c852d6f35717277fa95bca829c44f9",
  "img-little-did-they-know-bmq487jf1.state.json": "9731d483b0993212f7bedb53611c03e6e8e0d5f3989048db6c03b838da382560",
  "img-little-did-they-know-bmq48bzte.state.json": "b8519f8348a507bbb7566c2c61e4414ec2144bfbe46f1732be6d3de752428849",
  "img-little-did-they-know-bmq48cho3.state.json": "f3e066b3eb0f1016a4529464fc5871f9ed0495566497d557493db4878239d5ef",
  "img-little-did-they-know-bmq48cwkl.state.json": "29c4cfcda3d07cd50380b9c95256522beddbb915d500edd7f543859fd6c23415",
  "img-little-did-they-know-bmq48ebzz.state.json": "744783288dcce77091cf888b37e6c74fb580d5779797cc2a1226fbc5852bc98e",
  "img-new-mq6uqjq1-bmqbdfqtc.state.json": "c0498c73ab3de9c69e1beded16b5667aa33139b8aa029f9f10bf148be1ead262",
  "img-new-mq6uqjq1-bmqbdjefb.state.json": "ac5d7830a54e279f6b329a94f46473cfff2da079e0d57d8f37d2b7678be3fb33",
  "img-new-mq6uqjq1-bmqbdjh9b.state.json": "21f984a072c5f71db42e8e8e3eea72d51cdf9db87b1f445614700501b9f4b853",
  "img-new-mq6uqjq1-bmqbdlm7d.state.json": "04365c3da7357c0048cb077ea06f6207b40a750ee253c3aa293f4a8bf63ff41a",
  "img-new-mq6uqjq1-bmqbdmntn.state.json": "cbab6db172f52117b99fc157414e2c7f2b5db8f48507bd39ffbc7527baef39aa",
  "img-new-mq6uqjq1-bmqbdmy5f.state.json": "8e7dfeaaa153419144615b946c11746efb08dd936b764d002618ad2757e42d9f",
  "img-no-records-bmq9rwkxu.state.json": "e4e77066e391a88322d96a971e006e35fcc40d461f70a109f12bdd538c6c7aed",
  "img-no-records-bmqbc8plc.state.json": "2b8a3bf948ea55e4e2fa3c88482fae75d18625dcb91aa64b212fa8b6b8ce6e78",
  "img-no-records-bmqbc9t9n.state.json": "a5d519f27d382761ddf608d63ffd91141a4be98413369ff5c7bceaec3ac2c165",
  "img-no-records-bmqbccgc5.state.json": "0aafdd81caa5ae1aaf0847270d53d4372073a85a7c460e95da826ae3aeaa151c",
  "img-no-records-bmqbck6yz.state.json": "6c3267d893b19f7b1ae089301b13ffd933cefcf9df3950e876bf8cc9157aa6ee",
  "img-no-records-bmqbcmdp5.state.json": "0d6ee5c7b1d0ec43cb5379e31a3f265f32723fb8af93944d88d2d81eb20f0662",
  "img-no-records-bmqbcmrp6.state.json": "f06b572cba0ae43df4a0519a68239043a54be02badb8e5be6e9bdcc6985c9dab",
  "img-no-records-bmqbcmyys.state.json": "e6268cca1c1a6d6e06677f25e21f6d438bd4905adbeb6de18c13723233229a06",
  "img-no-records-bmqbcxxu0.state.json": "777b538b288eff3b9d0880ab0f62b260600d272f2a66a9d0c07ff49f440caed1",
  "img-no-records-bmqbczwsj.state.json": "0b2c41c3a9e0966c0fecf10cbcaf4169b23fa1c0348d4f6ea045d9385b63d413",
  "img-no-records-bmqbczzvb.state.json": "0a14cd745d0e5a9ea1ba5dafc27a62375403efe41d57be7d853830435e0800e9",
  "img-notes-on-air-bmpx1qqql.state.json": "0de3ec8443a981f8bafb7ae82b94677b5f084dc54f33f52ce4e904ed6e8f8c43",
  "img-notes-on-air-bmpx1s6x7.state.json": "bdea10d5da97ad380bb7afde5a39ef7758c9639ac95b87461ad7386b76d1e048",
  "img-notes-on-air-bmpx1slnu.state.json": "8ab097775437f4a25c07d87c616167062534d74d9af76cc270d7e81ae6ec48c2",
  "img-notes-on-air-bmpx1ztbi.state.json": "bff47ee97f930121915f7c8006903587ae2b37bd0a87d643a384783f9766d0d2",
  "img-notes-on-air-bmpx2003b.state.json": "dc8da04da47a9d1417acc57f619bdc74cd6c637b87ebb11ca5c9afe591bebcba",
  "img-one-and-many-bmq9ryqi0.state.json": "a3c4ee715175962e6dc61174b5a8fcadd937329f7c33c16f0b778b5866bc8a84",
  "img-one-and-many-bmqdmx9zw.state.json": "6305aab0a46e730fe67cefc04a9247b88d78fd783d2453da5bec905620333b85",
  "img-one-and-many-bmqdn19hc.state.json": "2a9afea1bedc4db51b874a1b043955b35abee752a8fd7539e4d1da73b382bd4c",
  "img-one-and-many-bmqdn1pqh.state.json": "170441c09ccd8774db63bb161641c2b8dd2489bda632ebcc471bacb48b616018",
  "img-one-and-many-bmqdnislk.state.json": "41e7f2193628898acd1be319c08aba1f690bbb0ec3c2199dbc8b9096365fec45",
  "img-one-and-many-bmqdnkfbn.state.json": "b2fba0aed916e50e7077d8185e6286b36fb04b83d46947460d2c0f7fdb3a7906",
  "img-one-and-many-bmqdnp0qi.state.json": "de5ddd65a3cc19136843e05ac4c37ca4df76d1349ffb3a8aa2cb03a5631418db",
  "img-one-and-many-bmqdnrr98.state.json": "882c510357f38beacec48c282654001f7998942436b4d9fc31f77a017d4be17e",
  "img-one-and-many-bmqdnzxdy.state.json": "1201e4ae517daa1ddac53066a6987f644f3d847acb222a6e196e68c306157a0b",
  "img-one-and-many-bmqdo03lv.state.json": "b7c2302d64732fde59725f078995795c1d2ff988e72fe14b9a87f614ff2a63ab",
  "img-skin-body-i-bmqdwhje6.state.json": "e7fab377b1ac4de3e30cdd7d7bae509051c3189494de9ee901c7208b9b6259d8",
  "img-skin-body-i-bmqdxagyc.state.json": "e1a12f2e91385a1f3214f72a3c3c58b56e0f14278cf5e7fb83a90fee5e0cc2ed",
  "img-subsoil-bmqdq7ug4.state.json": "60086a6b3b88c4e22d9886378304bf01b2cc5f6c6071ce34b790adc51ff3e7fa",
  "img-tapestry-studio-bmqdtq24t.state.json": "77520c33c2b46afedf0e196caee281252f61c4978f74e15552dccdaf7ce6ecd8",
  "img-three-seas-bmqdw96k4.state.json": "b6fc3b003da8d88242dd77f45bda5fa0fa8fb90849ef9cd9ecc1979051b1f6d2",
  "img-translated-bmqdvf8d7.state.json": "47ef648ad3043f03fe6a5b3938b9be036a637d00204ca643e4de2ae147355442",
  "img-trash-bmq3i6ez8.state.json": "00e7a3d082dd93e980b5cb71a1ececd21254b909671071fe482d4231b6ce10a1",
  "img-trash-bmq3i7t9l.state.json": "0ae9dbaf109630c19bc798f9d029a429115493296f30289f0942024b12900f8b",
  "img-trash-bmq3i9gs8.state.json": "852d4560f6875957ff53c36f586882ae1a20e04d805c81ce21d56f96877260a3",
  "img-trash-bmq3i9qo7.state.json": "1fac0cb12a3b5a8fdf9c69873d32282cbb1782dbaf99eb7b70a67961d0882b37",
  "img-trash-bmq3iaz2l.state.json": "190fdcb94c170864a6a82fa3ab0be45ade04e003d0d90fcd79b63639a6a2b3a1",
  "img-trash-bmq3ibvsp.state.json": "b7c264244d62bdc154c1f6847335d27a496bf05d6851634d2753570a12a6146c",
  "img-trash-bmq3icagx.state.json": "13eb3ece8c6c7404ae83f1ffb199ca896b8fbb687ebe9f5060ec020c87a7e72d",
  "img-trash-bmq3ie8ky.state.json": "121d77a5e5571638e1188a08e3044724596937686d6a18af08b8e4fd72885713",
  "img-trash-bmq3if6d8.state.json": "bfad9f815b2b77ecba42fc472b48f02e57a285be3170a90e18f7cc6ed89e9a12",
  "img-trash-bmq3ifd9r.state.json": "d908a215205b7228c26d1dc1f8b9da431e2a0dd6d2f1a907a4d10ec41393560e",
  "img-trash-bmq3igamo.state.json": "f3cb312e3135f5fd1a879ba850d07f341749a3dc7f70d35d3e6bcbddac408e1b"
};
const EXPORTED_KEY = "atelier:exported:v1";
async function sha256Hex(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}
const OG_W = 1200,
  OG_H = 630;
// The preview picture of a project: its cover file in images/ if it has one,
// otherwise the first image on its page (top-most, then left-most).
function firstImageBlock(layout) {
  return (layout || []).filter(b => b.type === "image").sort((a, b) => a.y - b.y || a.x - b.x)[0] || null;
}
async function slotDataUrl(slotId) {
  const st = window.__imageSlotStore;
  const fn = st ? st.fileFor(slotId) : "img-" + slotId.replace(/[^a-z0-9_-]/gi, "_") + ".state.json";
  try {
    const r = await fetch(fn, {
      cache: "no-store"
    });
    if (!r.ok) return null;
    const v = (await r.json())[slotId];
    const u = v && (typeof v === "string" ? v : v.u);
    return u && /^data:image\//i.test(u) ? u : null;
  } catch (e) {
    return null;
  }
}
// Crop any image to 1200×630 (the size link previews use) and encode as JPEG,
// which every app (WhatsApp, LinkedIn, X, iMessage…) reads. Returns base64.
function toOgJpeg(src) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      try {
        const c = document.createElement("canvas");
        c.width = OG_W;
        c.height = OG_H;
        const k = Math.max(OG_W / img.naturalWidth, OG_H / img.naturalHeight);
        const w = img.naturalWidth * k,
          h = img.naturalHeight * k;
        const g = c.getContext("2d");
        g.fillStyle = "#fff";
        g.fillRect(0, 0, OG_W, OG_H);
        g.drawImage(img, (OG_W - w) / 2, (OG_H - h) / 2, w, h);
        resolve(c.toDataURL("image/jpeg", 0.82).split(",")[1] || null);
      } catch (e) {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

// Small WebP copy of an image (longest side ≤ max px) for the Works hover
// preview — a fraction of the full picture's size. Returns base64.
function toThumbWebp(src, max) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      try {
        const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(img.naturalWidth * k));
        c.height = Math.max(1, Math.round(img.naturalHeight * k));
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        // WebP where the browser can encode it; Safari can't, so JPEG there.
        let u = c.toDataURL("image/webp", 0.82),
          ext = "webp";
        if (!/^data:image\/webp/.test(u)) {
          u = c.toDataURL("image/jpeg", 0.84);
          ext = "jpg";
        }
        resolve(/^data:image\/(webp|jpeg)/.test(u) ? {
          b64: u.split(",")[1],
          ext
        } : null);
      } catch (e) {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}
// Subresource-integrity hash of a CDN script (best effort; null if the editor
// can't fetch it — the tag is then written without integrity).
async function sriOf(url) {
  try {
    const r = await fetch(url);
    if (!r.ok) return null;
    const h = new Uint8Array(await crypto.subtle.digest("SHA-384", await r.arrayBuffer()));
    let bin = "";
    for (let i = 0; i < h.length; i++) bin += String.fromCharCode(h[i]);
    return "sha384-" + btoa(bin);
  } catch (e) {
    return null;
  }
}
const EXPORTED_THUMBS_KEY = "atelier:exported-thumbs:v1";
const EXPORTED_FILES_KEY = "atelier:exported-files:v1";
// Short content hash for file names / cache-busting (falls back to FNV-1a).
async function shortHash(text) {
  try {
    return (await sha256Hex(text)).slice(0, 10);
  } catch (e) {
    let h = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h.toString(16);
  }
}

// ── Logo glide between pages ──
// Whenever the logo sits at a different size / place on the next page (home's
// large logo ↔ the small corner logo on Works / projects, the centred one on
// About / Contact, the shrunk header after scrolling…), it glides from where
// it was to where it now is — growing or shrinking — instead of jumping.
function visibleLogo() {
  const els = document.querySelectorAll(".hm-logo, .topbar-logo");
  for (const el of els) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && el.getClientRects().length) return el;
  }
  return null;
}
function captureLogo() {
  const el = visibleLogo();
  window.__logoFrom = el ? el.getBoundingClientRect() : null;
}
function animateLogo() {
  const from = window.__logoFrom;
  window.__logoFrom = null;
  const el = visibleLogo();
  if (!from || !el || !el.animate) return;
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  } catch (e) {}
  const to = el.getBoundingClientRect();
  const dx = from.left + from.width / 2 - (to.left + to.width / 2);
  const dy = from.top + from.height / 2 - (to.top + to.height / 2);
  const k = from.width / (to.width || 1);
  if (Math.abs(dx) < 2 && Math.abs(dy) < 2 && Math.abs(k - 1) < 0.02) return;
  el.animate([{
    transform: "translate(" + dx + "px," + dy + "px) scale(" + k + ")"
  }, {
    transform: "none"
  }], {
    duration: 650,
    easing: "cubic-bezier(.33,0,.2,1)"
  });
}
function isRoutedSite() {
  try {
    const h = location.hostname;
    return /(^|\.)emirhanaltuner\.com$/.test(h) || /\.github\.io$/.test(h) || h === "localhost" || h === "127.0.0.1";
  } catch (e) {
    return false;
  }
}
function slugify(s) {
  const tr = {
    "ç": "c",
    "ğ": "g",
    "ı": "i",
    "ö": "o",
    "ş": "s",
    "ü": "u",
    "İ": "i"
  };
  return String(s || "").replace(/[çğıöşüİ]/gi, c => tr[c.toLowerCase()] || tr[c] || c).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
// Code projects keep their id as the address (/projects/trash/); projects made in
// the editor (id "new-…") get one from their title.
function projectSlug(p) {
  if (!p) return "";
  if (p.slug) return p.slug;
  if (!/^new-/.test(p.id)) return p.id;
  let s = slugify(p.title) || p.id;
  // Never reuse a code project's address (e.g. "Little Did They Know" vs the
  // project whose id is little-did-they-know): add the year to keep it unique.
  if (PROJECTS.some(q => q.id === s)) s += "-" + (p.year || p.id.slice(4));
  return s;
}
function findProject(list, key) {
  if (!key) return null;
  return list.find(p => p.id === key) || list.find(p => projectSlug(p) === key) || null;
}
function parseRoute(pathname, search) {
  let filter = "all";
  try {
    filter = new URLSearchParams(search || "").get("filter") || "all";
  } catch (e) {}
  const parts = String(pathname || "/").replace(/(index|404)\.html$/, "").split("/").filter(Boolean);
  if (!parts.length) return {
    page: "home",
    selId: null,
    filter
  };
  if (parts[0] === "projects") {
    if (parts[1]) {
      let k = parts[1];
      try {
        k = decodeURIComponent(k);
      } catch (e) {}
      return {
        page: "detail",
        selId: k,
        filter: "all"
      };
    }
    return {
      page: "projects",
      selId: null,
      filter
    };
  }
  if (parts[0] === "about" || parts[0] === "contact") return {
    page: parts[0],
    selId: null,
    filter: "all"
  };
  return {
    page: "home",
    selId: null,
    filter: "all",
    unknown: true
  };
}
function routePath(page, selId, filter, list) {
  if (page === "projects") return "/projects/" + (filter && filter !== "all" ? "?filter=" + encodeURIComponent(filter) : "");
  if (page === "detail") {
    const p = findProject(list, selId);
    return "/projects/" + encodeURIComponent(p ? projectSlug(p) : selId || "") + "/";
  }
  if (page === "about" || page === "contact") return "/" + page + "/";
  return "/";
}

// ── Static page builder (one small HTML file per address) ─────────────────
function stripHtml(s) {
  return String(s || "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}
function escHtml(s) {
  return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function clip(s, n) {
  s = String(s || "");
  return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s;
}
function describeProject(p, layout) {
  let t = p.text || "";
  if (!t) {
    const b = (layout || []).find(x => x.type === "text" && Array.isArray(x.body) && stripHtml(x.body.join(" ")).length > 40);
    if (b) t = b.body.join(" ");
  }
  t = stripHtml(t);
  if (!t) t = [p.title, p.year, p.disciplines || p.tags].filter(Boolean).join(" · ") + " — " + SITE_NAME;
  return clip(t, 200);
}
// Takes the site's index.html and gives it this page's title / description /
// preview tags plus <base href="/"> so scripts, fonts and images still load from
// the site root when the page lives in a sub-folder.
function pageHtml(template, o) {
  const url = SITE_URL + o.path;
  const img = o.image ? SITE_URL + "/" + o.image : "";
  const meta = ['<base href="/" />', "<title>" + escHtml(o.title) + "</title>", '<meta name="description" content="' + escHtml(o.desc) + '" />', o.noindex ? '<meta name="robots" content="noindex" />' : '<link rel="canonical" href="' + url + '" />', '<meta property="og:type" content="website" />', '<meta property="og:site_name" content="' + SITE_NAME + '" />', '<meta property="og:title" content="' + escHtml(o.title) + '" />', '<meta property="og:description" content="' + escHtml(o.desc) + '" />', '<meta property="og:url" content="' + url + '" />', img ? '<meta property="og:image" content="' + img + '" />' : "", img && /\.jpg$/.test(img) ? '<meta property="og:image:width" content="' + OG_W + '" /><meta property="og:image:height" content="' + OG_H + '" />' : "", '<meta name="twitter:card" content="' + (img ? "summary_large_image" : "summary") + '" />', o.ld ? '<script type="application/ld+json">' + JSON.stringify(o.ld).replace(/</g, "\\u003c") + "</script>" : ""].filter(Boolean).join("\n");
  const html = template.replace(/<base[^>]*>\s*/i, "").replace(/<title>[\s\S]*?<\/title>\s*/i, "");
  // Right after <meta charset> (which must stay first), else right after <head>.
  if (/<meta charset[^>]*>/i.test(html)) return html.replace(/<meta charset[^>]*>/i, m => m + "\n" + meta);
  return html.replace(/<head([^>]*)>/i, m => m + "\n" + meta);
}

// Minimal .zip writer (no compression) for the "Download files for GitHub" route.
const _crcTable = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ c >>> 1 : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function _crc32(b) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < b.length; i++) c = _crcTable[(c ^ b[i]) & 0xFF] ^ c >>> 8;
  return (c ^ 0xFFFFFFFF) >>> 0;
}
function makeZip(files) {
  const enc = new TextEncoder();
  const parts = [];
  const central = [];
  let off = 0;
  for (const f of files) {
    const name = enc.encode(f.path);
    const data = f.b64 ? Uint8Array.from(atob(f.b64), ch => ch.charCodeAt(0)) : enc.encode(f.text);
    const crc = _crc32(data);
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true);
    h.setUint16(4, 20, true);
    h.setUint16(6, 0x0800, true);
    h.setUint32(14, crc, true);
    h.setUint32(18, data.length, true);
    h.setUint32(22, data.length, true);
    h.setUint16(26, name.length, true);
    parts.push(new Uint8Array(h.buffer), name, data);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true);
    c.setUint16(4, 20, true);
    c.setUint16(6, 20, true);
    c.setUint16(8, 0x0800, true);
    c.setUint32(16, crc, true);
    c.setUint32(20, data.length, true);
    c.setUint32(24, data.length, true);
    c.setUint16(28, name.length, true);
    c.setUint32(42, off, true);
    central.push(new Uint8Array(c.buffer), name);
    off += 30 + name.length + data.length;
  }
  const cSize = central.reduce((s, a) => s + a.length, 0);
  const e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true);
  e.setUint16(8, files.length, true);
  e.setUint16(10, files.length, true);
  e.setUint32(12, cSize, true);
  e.setUint32(16, off, true);
  return new Blob([...parts, ...central, new Uint8Array(e.buffer)], {
    type: "application/zip"
  });
}
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "showGrid": true,
  "showCoords": true,
  "editLayout": false,
  "columns": 48,
  "gridWidth": 1200,
  "rowHeight": 25
} /*EDITMODE-END*/;
function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  // Route state persists to sessionStorage so a viewport resize / reload that
  // remounts the app keeps you on the same page instead of snapping back home.
  // On the live site the address bar is the source of truth instead (see URL routing).
  const ssGet = (k, d) => {
    try {
      return sessionStorage.getItem(k) || d;
    } catch (e) {
      return d;
    }
  };
  const routedRef = React.useRef(null);
  if (routedRef.current === null) routedRef.current = isRoutedSite();
  const ROUTED = routedRef.current;
  const initRoute = React.useMemo(() => ROUTED ? parseRoute(location.pathname, location.search) : null, []);
  const [page, setPage] = React.useState(() => ROUTED ? initRoute.page : ssGet("atelier:page", "home"));
  const [selId, setSelId] = React.useState(() => ROUTED ? initRoute.selId : ssGet("atelier:selId", "") || null);
  const [filter, setFilter] = React.useState(() => ROUTED ? initRoute.filter : ssGet("atelier:filter", "all"));
  const [hydrated, setHydrated] = React.useState(false);
  React.useEffect(() => {
    try {
      sessionStorage.setItem("atelier:page", page);
    } catch (e) {}
  }, [page]);
  React.useEffect(() => {
    try {
      sessionStorage.setItem("atelier:selId", selId || "");
    } catch (e) {}
  }, [selId]);
  React.useEffect(() => {
    try {
      sessionStorage.setItem("atelier:filter", filter);
    } catch (e) {}
  }, [filter]);
  // One durable content object (layouts / headers / selected / published). Seeds
  // instantly from the offline cache, then the project-file sidecar hydrates over
  // it once the fetch lands. All writes go through persistContent → project file.
  const [content, setContent] = React.useState(readLocalContent);
  const contentRef = React.useRef(content);
  contentRef.current = content;
  const editedRef = React.useRef(false); // true once the author changes anything this session
  const [selBlock, setSelBlock] = React.useState(null);
  const [copied, setCopied] = React.useState(false);

  // Hydrate from the project-file sidecar once on mount. The sidecar is the shared
  // source of truth, so it wins over the initial local cache — UNLESS the author
  // already made an edit before the fetch resolved (then their change wins).
  React.useEffect(() => {
    let alive = true;
    fetch(CONTENT_FILE).then(r => r.ok ? r.json() : null).then(j => {
      if (!alive || !j || typeof j !== "object") return;
      setContent(prev => {
        const next = editedRef.current ? mergeContent(j, prev) : mergeContent(prev, j);
        contentRef.current = next;
        return next;
      });
    }).catch(() => {}).then(() => {
      if (alive) setHydrated(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  // Apply an updater to one section and persist the whole object to the sidecar.
  const writeSection = (section, updater) => {
    editedRef.current = true;
    setContent(prev => {
      const next = Object.assign({}, prev, {
        [section]: updater(prev[section] || {})
      });
      contentRef.current = next;
      persistContent(next);
      return next;
    });
  };
  const layouts = content.layouts;
  const headers = content.headers;
  const selectedProjects = content.selected;
  const publishedProjects = content.published;
  // homePinned: { id: orderIndex } — empty until author first touches it, then seed from DEFAULT_HOME_ORDER
  const rawHomePinned = content.homePinned || {};
  const homePinned = Object.keys(rawHomePinned).length > 0 ? rawHomePinned : Object.fromEntries(DEFAULT_HOME_ORDER.map((id, i) => [id, i]));
  // filterOrder: ordered list of top-bar category names (empty strings are
  // reserved future slots). Author-controlled; seeded from DEFAULT_FILTER_ORDER.
  const filterOrder = normFilterOrder(content.filterOrder);
  // Code projects + any author-created projects (persisted in the sidecar).
  const allProjects = React.useMemo(() => [...PROJECTS, ...Object.values(content.projects || {})], [content.projects]);

  // allProjects with header overrides merged in — used for filter derivation so
  // discipline edits on the project page are immediately reflected in the filter bar.
  const mergedProjects = React.useMemo(() => allProjects.map(p => {
    const override = headers[p.id];
    return override ? {
      ...p,
      ...override
    } : p;
  }), [allProjects, headers]);
  const popRef = React.useRef(false);
  const pageRef = React.useRef(page);
  pageRef.current = page;
  const selRef = React.useRef(selId);
  selRef.current = selId;
  const leaveRef = React.useRef(0);
  const go = (p, id) => {
    const doGo = () => {
      leaveRef.current = 0;
      popRef.current = false;
      // Leaving a project for Works → the list scrolls back to that project.
      if (p === "projects" && pageRef.current === "detail") window.__worksReturnTo = routeMerged && routeMerged.id || selRef.current;
      captureLogo();
      if (id) setSelId(id);
      setPage(p);
      setSelBlock(null);
      window.scrollTo(0, 0);
      document.body.classList.remove("page-leaving");
    };
    // The page you leave fades out (~0.2 s) before the next one fades in, so
    // nothing vanishes in one cut. The logo stays put and glides instead.
    let reduce = false;
    try {
      reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {}
    if (reduce || t.editLayout) {
      clearTimeout(leaveRef.current);
      return doGo();
    }
    document.body.classList.add("page-leaving");
    clearTimeout(leaveRef.current);
    leaveRef.current = setTimeout(doGo, 220);
  };
  React.useLayoutEffect(() => {
    animateLogo();
  }, [page]);
  const isInfoPage = page === "about" || page === "contact";
  const infoBase = isInfoPage ? INFO_PAGES.find(ip => ip.id === page) : null;
  // selId can be an id or (from a shared link) an address slug — resolve either.
  const routeMerged = page === "detail" ? findProject(mergedProjects, selId) : null;
  const routeProject = routeMerged ? allProjects.find(p => p.id === routeMerged.id) : null;
  const baseProject = infoBase || routeProject || allProjects.find(p => p.id === selId) || allProjects[0];
  const publishedOf = p => {
    const o = content.published[p.id];
    return o !== undefined ? o : p.published !== false;
  };
  // Live site: a link to a project that doesn't exist (or is a draft) falls back home.
  const routeMissing = ROUTED && page === "detail" && (!routeMerged || !publishedOf(routeMerged) && !t.editLayout);

  // ── Keep the address bar in sync with the page (live site only) ──
  const firstSyncRef = React.useRef(true);
  React.useEffect(() => {
    if (!ROUTED) return;
    if (routeMissing) {
      if (hydrated) {
        popRef.current = true;
        setPage("home");
      }
      return;
    }
    const target = routePath(page, selId, filter, mergedProjects);
    const cur = location.pathname + location.search;
    if (target !== cur) {
      try {
        if (firstSyncRef.current || popRef.current) history.replaceState(null, "", target);else history.pushState(null, "", target);
      } catch (e) {}
    }
    // Count each page change in GoatCounter (it counts the first load itself).
    if (!firstSyncRef.current && target !== cur) {
      try {
        if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({
          path: target
        });
      } catch (e) {}
    }
    firstSyncRef.current = false;
    popRef.current = false;
  }, [page, selId, filter, routeMissing, hydrated, routeMerged && projectSlug(routeMerged)]);
  // Browser Back / Forward.
  React.useEffect(() => {
    if (!ROUTED) return;
    const onPop = () => {
      const r = parseRoute(location.pathname, location.search);
      if (r.page === "projects" && pageRef.current === "detail") window.__worksReturnTo = selRef.current;
      captureLogo();
      popRef.current = true;
      setPage(r.page);
      setSelId(r.selId);
      setFilter(r.filter);
      setSelBlock(null);
      window.scrollTo(0, 0);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  // Tab title per page.
  React.useEffect(() => {
    if (!ROUTED) return;
    const name = page === "detail" && routeMerged ? routeMerged.title : page === "projects" ? "Works" : page === "about" ? "About" : page === "contact" ? "Contact" : "";
    document.title = name ? stripHtml(name) + " — " + SITE_NAME : SITE_NAME;
  }, [page, routeMerged && routeMerged.title]);

  // Build the static page for every address (index, 404, projects, about,
  // contact, one per published project) + sitemap.xml / robots.txt.
  // withImages: also (re)build the preview pictures in og/ — slower, so only
  // when images are being published too.
  const buildSitePages = async (withImages, onStatus) => {
    const r = await fetch("index.html", {
      cache: "no-store"
    });
    if (!r.ok) throw new Error("Could not read index.html to build the pages.");
    const srcTpl = await r.text();
    const lay = contentRef.current.layouts || {};
    const pub = mergedProjects.filter(publishedOf);
    const out = [];

    // ── Speed 1: compile the site's code ONCE here, so visitors no longer
    // download Babel (~900 KB) and compile every .jsx file in their browser.
    // Every text/babel script (in page order) → one plain app.js.
    if (onStatus) onStatus("Compiling code…");
    if (!window.Babel || !window.Babel.transform) throw new Error("Compiler not available — reload the editor and try again.");
    let bundle = "";
    for (const m of srcTpl.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      if (!/type=["']text\/babel["']/i.test(m[1])) continue;
      const src = (m[1].match(/\ssrc=["']([^"']+)["']/i) || [])[1];
      let code = m[2];
      if (src) {
        const fr = await fetch(src.split("?")[0], {
          cache: "no-store"
        });
        if (!fr.ok) throw new Error("Could not read " + src + ".");
        code = await fr.text();
      }
      try {
        bundle += "\n;/* ── " + (src || "start") + " ── */\n" + window.Babel.transform(code, {
          presets: ["react"],
          sourceType: "script"
        }).code + "\n";
      } catch (e) {
        throw new Error("Code error in " + (src || "start script") + ": " + e.message);
      }
    }
    const appVer = await shortHash(bundle);
    out.push({
      path: "app.js",
      text: bundle
    });

    // ── Speed 2: small WebP copies of each project's Works hover picture
    // (media/<slot>-<hash>.webp), so the preview pops up at once. Only new or
    // changed ones go into the zip; the list is written into every page.
    const thumbs = {},
      newThumbs = {};
    let knownThumbs = {};
    try {
      knownThumbs = JSON.parse(localStorage.getItem(EXPORTED_THUMBS_KEY)) || {};
    } catch (e) {}
    const store = window.__imageSlotStore;
    for (const p of pub) {
      const bid = window.previewBlockId ? window.previewBlockId(p, lay[p.id] || p.layout || []) : null;
      if (!bid || !store) continue;
      const slot = p.id + "-" + bid;
      try {
        const fr = await fetch(store.fileFor(slot), {
          cache: "no-store"
        });
        if (!fr.ok) continue;
        const txt = await fr.text();
        let v = (JSON.parse(txt) || {})[slot];
        if (typeof v === "string") v = {
          u: v
        };
        if (!v || !/^data:image\//i.test(v.u || "")) continue;
        const base = "media/" + slot.replace(/[^a-z0-9_-]/gi, "_") + "-" + (await shortHash(txt));
        let path = knownThumbs[base + ".webp"] ? base + ".webp" : knownThumbs[base + ".jpg"] ? base + ".jpg" : null;
        if (!path) {
          if (onStatus) onStatus("Hover picture: " + stripHtml(p.title) + "…");
          const th = await toThumbWebp(v.u, 1280);
          if (!th) continue;
          path = base + "." + th.ext;
          out.push({
            path,
            b64: th.b64
          });
          newThumbs[path] = 1;
        }
        thumbs[slot] = [path, Number(v.s) || 1, Number(v.x) || 0, Number(v.y) || 0];
      } catch (e) {}
    }
    out.newThumbs = newThumbs;

    // ── Speed 3: every picture as its own file (media/full/<slot>-<hash>.<ext>),
    // straight from the stored image (no re-encoding). The browser loads them
    // lazily and caches them, instead of downloading big base64 text files.
    // Only new or changed ones go into the zip; the list is written into every page.
    const files = {},
      newFiles = {};
    let knownFiles = {};
    try {
      knownFiles = JSON.parse(localStorage.getItem(EXPORTED_FILES_KEY)) || {};
    } catch (e) {}
    const shardNames = store ? (await store.listFiles()).filter(f => f !== store.indexFile) : [];
    let nShard = 0;
    for (const fn of shardNames) {
      nShard++;
      if (onStatus && nShard % 8 === 1) onStatus("Picture files " + nShard + "/" + shardNames.length + "…");
      try {
        const fr = await fetch(fn, {
          cache: "no-store"
        });
        if (!fr.ok) continue;
        const j = JSON.parse(await fr.text()) || {};
        for (const sid of Object.keys(j)) {
          let v = j[sid];
          if (typeof v === "string") v = {
            u: v
          };
          const m = v && /^data:image\/(webp|jpeg|jpg|png|gif|avif);base64,/i.exec(v.u || "");
          if (!m) continue;
          const ext = {
            jpeg: "jpg"
          }[m[1].toLowerCase()] || m[1].toLowerCase();
          const b64 = v.u.slice(m[0].length);
          const path = "media/full/" + sid.replace(/[^a-z0-9_-]/gi, "_") + "-" + (await shortHash(b64)) + "." + ext;
          if (!knownFiles[path]) {
            out.push({
              path,
              b64
            });
            newFiles[path] = 1;
          }
          files[sid] = [path, Number(v.s) || 1, Number(v.x) || 0, Number(v.y) || 0];
        }
      } catch (e) {}
    }
    out.newFiles = newFiles;

    // The live page template: production React (smaller, faster), no Babel,
    // one compiled app.js, and the hover-picture list for image-slot.js.
    const REACT = "https://unpkg.com/react@18.3.1/umd/react.production.min.js";
    const REACT_DOM = "https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js";
    const tag = async u => {
      const i = await sriOf(u);
      return '<script src="' + u + '"' + (i ? ' integrity="' + i + '"' : "") + ' crossorigin="anonymous"></script>';
    };
    const reactTag = await tag(REACT),
      reactDomTag = await tag(REACT_DOM);
    let firstBabel = true;
    let tpl = srcTpl.replace(/<script[^>]*\/react@[^"']*\/umd\/react\.development\.js[^>]*><\/script>/i, () => reactTag).replace(/<script[^>]*\/react-dom@[^"']*\/umd\/react-dom\.development\.js[^>]*><\/script>/i, () => reactDomTag).replace(/<script[^>]*@babel\/standalone[^>]*><\/script>\s*/i, "").replace(/<script\b[^>]*type=["']text\/babel["'][^>]*>[\s\S]*?<\/script>\s*/gi, () => {
      if (!firstBabel) return "";
      firstBabel = false;
      return '<script src="app.js?v=' + appVer + '"></script>\n';
    }).replace(/<script src="image-slot\.js[^"]*"><\/script>/i, m => "<script>window.__IMG_THUMBS=" + JSON.stringify(thumbs).replace(/</g, "\\u003c") + ";window.__IMG_FILES=" + JSON.stringify(files).replace(/</g, "\\u003c") + ";</script>\n  " + m);
    if (firstBabel || !/app\.js\?v=/.test(tpl)) throw new Error("Could not prepare the page template.");
    // Visitor counter (GoatCounter) — live site only, so editing here isn't counted.
    tpl = tpl.replace(/<\/head>/i, '<script data-goatcounter="https://emirhanportfolio.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>\n</head>');
    // Preview pictures: og/<slug>.jpg per project.
    const ogOk = {};
    for (const p of pub) {
      const slug = projectSlug(p);
      const fb = firstImageBlock(lay[p.id] || p.layout || []);
      if (!withImages) {
        ogOk[p.id] = !!(OG_IMAGES[p.id] || fb);
        continue;
      }
      if (onStatus) onStatus("Preview picture: " + stripHtml(p.title) + "…");
      let src = OG_IMAGES[p.id] || null;
      if (!src && fb) src = await slotDataUrl(p.id + "-" + fb.id);
      const b64 = src ? await toOgJpeg(src) : null;
      if (b64) {
        out.push({
          path: "og/" + slug + ".jpg",
          b64
        });
        ogOk[p.id] = true;
      }
    }
    const ogFor = p => ogOk[p.id] ? "og/" + projectSlug(p) + ".jpg" : "";
    const trash = pub.find(p => p.id === "trash");
    const OG_DEFAULT = trash && ogOk.trash ? ogFor(trash) : "images/trash.webp";
    const add = (file, o) => out.push({
      path: file,
      text: pageHtml(tpl, o)
    });
    // Hidden "who is this" card for Google (schema.org Person + WebSite), on the
    // home and About pages. The description is the About text's first sentence
    // and the profiles are the Instagram / LinkedIn links on the Contact page,
    // so it stays in step with what you write there.
    const blocksText = pid => (lay[pid] || (INFO_PAGES.find(x => x.id === pid) || {}).layout || []).filter(b => b.type === "text").map(b => [].concat(b.body || []).join("\n"));
    const aboutHtml = blocksText("about")[0] || "";
    const firstSentence = (stripHtml(aboutHtml).match(/^.*?[.!?](\s|$)/) || [stripHtml(aboutHtml)])[0].trim();
    const sameAs = [...new Set(blocksText("contact").concat(blocksText("about")).join("\n").match(/https?:\/\/(?:www\.)?(?:instagram\.com|linkedin\.com)\/[^"'\s<>]+/gi) || [])];
    const PERSON_ID = SITE_URL + "/#person";
    const personLd = {
      "@context": "https://schema.org",
      "@graph": [{
        "@type": "Person",
        "@id": PERSON_ID,
        name: SITE_NAME,
        url: SITE_URL + "/",
        description: firstSentence || SITE_DESC,
        jobTitle: "Exhibition Designer, Scenographer and Researcher",
        worksFor: {
          "@type": "Organization",
          name: "SALT",
          url: "https://saltonline.org"
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Istanbul",
          addressCountry: "TR"
        },
        knowsAbout: ["Exhibition design", "Scenography", "Spatial design", "Communication design", "Curatorial research"],
        ...(OG_DEFAULT ? {
          image: SITE_URL + "/" + OG_DEFAULT
        } : {}),
        ...(sameAs.length ? {
          sameAs
        } : {})
      }, {
        "@type": "WebSite",
        "@id": SITE_URL + "/#website",
        url: SITE_URL + "/",
        name: SITE_NAME,
        publisher: {
          "@id": PERSON_ID
        },
        inLanguage: "en"
      }]
    };
    add("index.html", {
      path: "/",
      title: SITE_NAME,
      desc: SITE_DESC,
      image: OG_DEFAULT,
      ld: personLd
    });
    add("404.html", {
      path: "/",
      title: SITE_NAME,
      desc: SITE_DESC,
      image: OG_DEFAULT,
      noindex: true
    });
    add("projects/index.html", {
      path: "/projects/",
      title: "Works — " + SITE_NAME,
      desc: "Selected exhibition design, scenography, communication design and programs by " + SITE_NAME + ".",
      image: OG_DEFAULT
    });
    const aboutLayout = lay.about || (INFO_PAGES.find(x => x.id === "about") || {}).layout || [];
    add("about/index.html", {
      path: "/about/",
      title: "About — " + SITE_NAME,
      desc: describeProject({
        title: "About"
      }, aboutLayout),
      image: OG_DEFAULT,
      ld: {
        ...personLd,
        "@graph": [personLd["@graph"][0], {
          "@type": "ProfilePage",
          url: SITE_URL + "/about/",
          mainEntity: {
            "@id": PERSON_ID
          }
        }]
      }
    });
    add("contact/index.html", {
      path: "/contact/",
      title: "Contact — " + SITE_NAME,
      desc: "Get in touch with " + SITE_NAME + ".",
      image: OG_DEFAULT
    });
    for (const p of pub) {
      const slug = projectSlug(p);
      if (!slug) continue;
      const pl = lay[p.id] || p.layout || [];
      add("projects/" + slug + "/index.html", {
        path: "/projects/" + encodeURIComponent(slug) + "/",
        title: stripHtml(p.title) + " — " + SITE_NAME,
        desc: describeProject(p, pl),
        image: ogFor(p) || OG_DEFAULT
      });
    }
    const urls = ["/", "/projects/", "/about/", "/contact/", ...pub.map(p => "/projects/" + encodeURIComponent(projectSlug(p)) + "/")];
    out.push({
      path: "sitemap.xml",
      text: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(u => "  <url><loc>" + SITE_URL + u + "</loc></url>").join("\n") + "\n</urlset>\n"
    });
    out.push({
      path: "robots.txt",
      text: "User-agent: *\nAllow: /\nSitemap: " + SITE_URL + "/sitemap.xml\n"
    });
    // The site's own code: every local script index.html loads (App.jsx, Home.jsx,
    // TopBar.jsx, image-slot.js …), so code changes made here go live with the save.
    const codeFiles = [...srcTpl.matchAll(/<script[^>]*\ssrc="([^"]+)"/gi)].map(m => m[1].split("?")[0]).filter(u => u && !/^(https?:)?\/\//i.test(u) && !u.startsWith("/") && !u.includes(".."));
    for (const f of [...new Set(codeFiles)].filter(u => !/\.jsx$/i.test(u))) {
      try {
        const a = await fetch(f, {
          cache: "no-store"
        });
        if (a.ok) out.push({
          path: f,
          text: await a.text()
        });
      } catch (e) {}
    }
    // Self-hosted fonts + site icons (binary → base64).
    for (const f of ["fonts/SpaceGrotesk-Variable.woff2", "fonts/Zodiak-Variable.woff2", "fonts/Zodiak-VariableItalic.woff2", "favicon.svg", "favicon-32.png", "apple-touch-icon.png"]) {
      try {
        const fr = await fetch(f);
        if (!fr.ok) continue;
        const bytes = new Uint8Array(await fr.arrayBuffer());
        let bin = "";
        for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
        out.push({
          path: f,
          b64: btoa(bin)
        });
      } catch (e) {}
    }
    return out;
  };
  // Merge any saved header edits over the code project (links array is replaced wholesale).
  const headOverride = headers[baseProject.id] || {};
  // Merge selected override (if undefined in override, use base project's selected).
  const selectedOverride = selectedProjects[baseProject.id];
  const publishedOverride = publishedProjects[baseProject.id];
  const project = {
    ...baseProject,
    ...headOverride,
    selected: selectedOverride !== undefined ? selectedOverride : baseProject.selected,
    published: publishedOverride !== undefined ? publishedOverride : baseProject.published !== false
  };
  const defaultLayout = pid => (allProjects.find(p => p.id === pid) || INFO_PAGES.find(ip => ip.id === pid) || {}).layout || [];
  const layout = layouts[project.id] || defaultLayout(project.id);
  const setLayout = arr => writeSection("layouts", m => ({
    ...m,
    [project.id]: arr
  }));
  const actions = {
    add: type => {
      const id = "b" + Date.now().toString(36);
      const maxY = layout.reduce((m, b) => Math.max(m, b.y + (b.type === "text" || b.type === "link" ? 4 : 8)), 1);
      const nb = type === "image" ? {
        id,
        type: "image",
        w: 600,
        x: 1,
        y: maxY,
        ratio: "3/2"
      } : type === "video" ? {
        id,
        type: "video",
        w: 800,
        x: 1,
        y: maxY,
        ratio: "16/9",
        url: ""
      } : type === "link" ? {
        id,
        type: "link",
        w: 400,
        x: 1,
        y: maxY,
        href: "",
        body: ["Link text — edit me, then add a URL in the panel."]
      } : {
        id,
        type: "text",
        w: 500,
        x: 1,
        y: maxY,
        body: ["New text block — edit me in the panel."]
      };
      setLayout([...layout, nb]);
      setSelBlock(id);
    },
    update: (id, patch) => setLayout(layout.map(b => b.id === id ? {
      ...b,
      ...patch
    } : b)),
    del: id => {
      setLayout(layout.filter(b => b.id !== id));
      setSelBlock(null);
    },
    copy: () => {
      const clean = layout.map(b => {
        const o = {
          id: b.id,
          type: b.type,
          w: b.w,
          x: b.x,
          y: b.y
        };
        if (b.type === "image") {
          o.ratio = b.ratio;
          if (b.caption) o.caption = b.caption;
        } else if (b.type === "video") {
          o.ratio = b.ratio;
          o.url = b.url;
          if (b.caption) o.caption = b.caption;
        } else if (b.type === "link") {
          o.body = b.body;
          o.href = b.href;
        } else o.body = b.body;
        return o;
      });
      try {
        navigator.clipboard.writeText("layout: " + JSON.stringify(clean, null, 2));
      } catch (e) {}
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    },
    reset: () => {
      writeSection("layouts", m => {
        const next = {
          ...m
        };
        delete next[project.id];
        return next;
      });
      setSelBlock(null);
    },
    // Header edits for the OPEN detail project.
    updateHeader: patch => writeSection("headers", m => ({
      ...m,
      [baseProject.id]: {
        ...(m[baseProject.id] || {}),
        ...patch
      }
    })),
    // Header edits for ANY project by id (used by the editable Projects ledger).
    updateHeaderFor: (pid, patch) => writeSection("headers", m => ({
      ...m,
      [pid]: {
        ...(m[pid] || {}),
        ...patch
      }
    })),
    // Selected state toggle — persisted to the project-file sidecar.
    updateSelected: isSelected => writeSection("selected", m => ({
      ...m,
      [baseProject.id]: isSelected
    })),
    // Published ("Show in website") toggle — persisted to the project-file sidecar.
    updatePublished: isPublished => writeSection("published", m => ({
      ...m,
      [baseProject.id]: isPublished
    })),
    // Create a new project — persists it to the sidecar (durable) and navigates to it.
    // Homepage pin/unpin and reorder actions
    toggleHomePin: id => writeSection("homePinned", m => {
      const cur = Object.keys(m).length > 0 ? m : Object.fromEntries(DEFAULT_HOME_ORDER.map((id2, i) => [id2, i]));
      const next = {
        ...cur
      };
      if (id in next) {
        delete next[id];
        const sorted = Object.entries(next).sort((a, b) => a[1] - b[1]);
        const out = {};
        sorted.forEach(([k], i) => {
          out[k] = i;
        });
        return out;
      } else {
        const max = Object.values(next).length > 0 ? Math.max(...Object.values(next)) + 1 : 0;
        return {
          ...next,
          [id]: max
        };
      }
    }),
    moveHomeUp: id => writeSection("homePinned", m => {
      const src = Object.keys(m).length > 0 ? m : Object.fromEntries(DEFAULT_HOME_ORDER.map((id2, i) => [id2, i]));
      const sorted = Object.entries(src).sort((a, b) => a[1] - b[1]);
      const idx = sorted.findIndex(([k]) => k === id);
      if (idx <= 0) return src;
      [sorted[idx - 1], sorted[idx]] = [sorted[idx], sorted[idx - 1]];
      const out = {};
      sorted.forEach(([k], i) => {
        out[k] = i;
      });
      return out;
    }),
    moveHomeDown: id => writeSection("homePinned", m => {
      const src = Object.keys(m).length > 0 ? m : Object.fromEntries(DEFAULT_HOME_ORDER.map((id2, i) => [id2, i]));
      const sorted = Object.entries(src).sort((a, b) => a[1] - b[1]);
      const idx = sorted.findIndex(([k]) => k === id);
      if (idx < 0 || idx >= sorted.length - 1) return src;
      [sorted[idx], sorted[idx + 1]] = [sorted[idx + 1], sorted[idx]];
      const out = {};
      sorted.forEach(([k], i) => {
        out[k] = i;
      });
      return out;
    }),
    updateHomeTitleColor: (id, color) => writeSection("homeTitleColors", m => ({
      ...m,
      [id]: color
    })),
    // ── Top-bar category order ─────────────────────────────────────────────────
    // The list is the source of truth for filter ordering; the TopBar reads it.
    // New tags not in the list auto-appear after it (handled in TopBar), so the
    // top bar stays in sync as projects gain new disciplines.
    moveFilterUp: i => writeSection("filterOrder", m => {
      const a = normFilterOrder(m);
      if (i > 0 && i < a.length) {
        const t = a[i - 1];
        a[i - 1] = a[i];
        a[i] = t;
      }
      return a;
    }),
    moveFilterDown: i => writeSection("filterOrder", m => {
      const a = normFilterOrder(m);
      if (i >= 0 && i < a.length - 1) {
        const t = a[i + 1];
        a[i + 1] = a[i];
        a[i] = t;
      }
      return a;
    }),
    renameFilter: (i, name) => writeSection("filterOrder", m => {
      const a = normFilterOrder(m);
      if (i >= 0 && i < a.length) a[i] = String(name || "").toLowerCase().trim();
      return a;
    }),
    addFilterSlot: () => writeSection("filterOrder", m => {
      const a = normFilterOrder(m);
      a.push("");
      return a;
    }),
    removeFilterSlot: i => writeSection("filterOrder", m => {
      const a = normFilterOrder(m);
      if (i >= 0 && i < a.length) a.splice(i, 1);
      return a;
    }),
    createProject: data => {
      const id = "new-" + Date.now().toString(36);
      const newProject = {
        id,
        title: data.title || "Untitled",
        year: data.year || String(new Date().getFullYear()),
        disciplines: data.disciplines || "",
        tags: data.disciplines || "",
        location: "",
        links: [],
        selected: true,
        // new projects are in the selected view by default
        published: false // start as a DRAFT (hidden from the live site) until you publish it
      };
      writeSection("projects", m => ({
        ...m,
        [id]: newProject
      }));
      go("detail", id);
    },
    // "Download update": ONE zip with everything GitHub needs, ready to drag
    // onto the repo's upload page — code, content, page addresses, fonts/icons,
    // only the NEW or CHANGED image files, and (optionally) link-preview pictures.
    exportUpdate: async (withPreviews, onStatus) => {
      const say = onStatus || (() => {});
      say("Building pages…");
      const files = await buildSitePages(!!withPreviews, say);
      files.push({
        path: "atelier-content.state.json",
        text: JSON.stringify(contentRef.current)
      });
      let record = {};
      try {
        record = JSON.parse(localStorage.getItem(EXPORTED_KEY)) || {};
      } catch (e) {}
      const known = Object.assign({}, PUBLISHED_SHARDS, record);
      const packed = {};
      say("Checking images…");
      const names = window.__imageSlotStore ? await window.__imageSlotStore.listFiles() : [];
      for (const fn of names) {
        try {
          const r = await fetch(fn, {
            cache: "no-store"
          });
          if (!r.ok) continue;
          const txt = await r.text();
          if (!txt || txt.length < 2) continue;
          if (fn === "img-index.state.json") {
            files.push({
              path: fn,
              text: txt
            });
            continue;
          }
          let h = null;
          try {
            h = await sha256Hex(txt);
          } catch (e) {}
          if (h && known[fn] === h) continue; // already on GitHub
          files.push({
            path: fn,
            text: txt
          });
          if (h) packed[fn] = h;
        } catch (e) {}
      }
      say("Zipping…");
      // GitHub's upload page takes at most 100 files at a time, so a big update
      // is split into several zips (pictures first, pages + code in the last
      // one) — upload them one after another, in order.
      const MAX = 95;
      const media = files.filter(f => /^media\//.test(f.path)),
        rest = files.filter(f => !/^media\//.test(f.path));
      const groups = [];
      for (let i = 0; i < media.length; i += MAX) groups.push(media.slice(i, i + MAX));
      for (let i = 0; i < rest.length; i += MAX) groups.push(rest.slice(i, i + MAX));
      if (!groups.length) groups.push([]);
      const d = new Date(),
        pad = n => String(n).padStart(2, "0");
      const stamp = "site-update-" + d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + "-" + pad(d.getHours()) + pad(d.getMinutes());
      for (let g = 0; g < groups.length; g++) {
        const zip = makeZip(groups[g]);
        const name = stamp + (groups.length > 1 ? "-part" + (g + 1) + "of" + groups.length : "") + ".zip";
        const url = URL.createObjectURL(zip);
        const a = document.createElement("a");
        a.href = url;
        a.download = name;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
          try {
            document.body.removeChild(a);
          } catch (e) {}
          URL.revokeObjectURL(url);
        }, 4000);
        if (g < groups.length - 1) await new Promise(r => setTimeout(r, 900));
      }
      try {
        localStorage.setItem(EXPORTED_KEY, JSON.stringify(Object.assign(record, packed)));
      } catch (e) {}
      try {
        let kt = {};
        try {
          kt = JSON.parse(localStorage.getItem(EXPORTED_THUMBS_KEY)) || {};
        } catch (e) {}
        localStorage.setItem(EXPORTED_THUMBS_KEY, JSON.stringify(Object.assign(kt, files.newThumbs || {})));
        let kf = {};
        try {
          kf = JSON.parse(localStorage.getItem(EXPORTED_FILES_KEY)) || {};
        } catch (e) {}
        localStorage.setItem(EXPORTED_FILES_KEY, JSON.stringify(Object.assign(kf, files.newFiles || {})));
      } catch (e) {}
      return {
        files: files.length,
        images: Object.keys(packed).length,
        parts: groups.length
      };
    }
  };
  const selectedBlock = (t.editLayout ? layout.find(b => b.id === selBlock) : null) || null;

  // Resolve a project's published state (localStorage override wins over code default).
  const isPublished = p => {
    const o = publishedProjects[p.id];
    return o !== undefined ? o : p.published !== false;
  };

  // Previous / next project (project page): steps through the Works list for
  // the current filter, wrapping around; falls back to all published projects
  // when this one isn't in the filtered list.
  let prevP = null,
    nextP = null;
  if (page === "detail" && routeMerged && window.worksList) {
    let list = window.worksList(mergedProjects, filter, isPublished, t.editLayout);
    if (!list.some(x => x.id === routeMerged.id)) list = window.worksList(mergedProjects.map(x => ({
      ...x,
      selected: true
    })), "all", isPublished, t.editLayout);
    const i = list.findIndex(x => x.id === routeMerged.id);
    if (i >= 0 && list.length > 1) {
      prevP = list[(i - 1 + list.length) % list.length];
      nextP = list[(i + 1) % list.length];
    }
  }
  // Desktop: ← / → keys move between projects (not while typing or editing).
  React.useEffect(() => {
    if (page !== "detail" || t.editLayout || !prevP || !nextP) return;
    const onKey = e => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const tg = e.target;
      if (tg && (tg.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName))) return;
      if (e.key === "ArrowLeft") go("detail", prevP.id);else if (e.key === "ArrowRight") go("detail", nextP.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [page, t.editLayout, prevP && prevP.id, nextP && nextP.id]);
  return /*#__PURE__*/React.createElement("div", {
    className: "ds-page app page-" + page + (t.editLayout ? " editing" : "")
  }, /*#__PURE__*/React.createElement(SiteCursor, {
    editing: t.editLayout
  }), /*#__PURE__*/React.createElement(TopBar, {
    page: page,
    filter: filter,
    setFilter: setFilter,
    go: go,
    projects: mergedProjects,
    filterOrder: filterOrder
  }), page === "home" && /*#__PURE__*/React.createElement(Home, {
    go: go,
    setFilter: setFilter,
    projects: mergedProjects,
    isPublished: isPublished,
    editing: t.editLayout,
    homePinned: homePinned,
    titleColors: content.homeTitleColors || {}
  }), page === "projects" && /*#__PURE__*/React.createElement(Projects, {
    projects: mergedProjects,
    filter: filter,
    go: go,
    layouts: layouts,
    isPublished: isPublished,
    editing: t.editLayout
  }), page === "detail" && !routeMissing && /*#__PURE__*/React.createElement(Detail, {
    project: project,
    layout: layout,
    tweaks: t,
    editing: t.editLayout,
    headOverride: headOverride,
    onHeaderChange: actions.updateHeader,
    selectedId: t.editLayout ? selBlock : null,
    onSelect: setSelBlock,
    onChange: actions.update,
    prevP: prevP,
    nextP: nextP,
    go: go
  }), isInfoPage && /*#__PURE__*/React.createElement(InfoGrid, {
    page: page,
    project: project,
    layout: layout,
    tweaks: t,
    editing: t.editLayout,
    onHeaderChange: actions.updateHeader,
    selectedId: t.editLayout ? selBlock : null,
    onSelect: setSelBlock,
    onChange: actions.update,
    go: go
  }), /*#__PURE__*/React.createElement(GridTweaks, {
    page: page,
    t: t,
    setTweak: setTweak,
    selected: selectedBlock,
    actions: actions,
    copied: copied,
    projectSelected: project.selected,
    onProjectSelectedChange: actions.updateSelected,
    projectPublished: project.published,
    onProjectPublishedChange: actions.updatePublished,
    projectHoverImage: page === "detail" && window.previewBlockId ? window.previewBlockId(project, layout) : null,
    onCreateProject: actions.createProject,
    homePinned: homePinned,
    allProjects: mergedProjects,
    homeTitleColors: content.homeTitleColors || {},
    filterOrder: filterOrder
  }));
}
window.App = App;

;/* ── start ── */
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
