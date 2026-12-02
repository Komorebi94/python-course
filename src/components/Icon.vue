<script setup>
defineProps({ name: { type: String, required: true }, size: { type: Number, default: 20 } })

const paths = {
  logo: ['m8 7-5 5 5 5m8-10 5 5-5 5m-2-12-4 14'],
  overview: ['M3.5 3.5h6v6h-6zm11 0h6v6h-6zm-11 11h6v6h-6zm11 0h6v6h-6z'],
  terminal: ['M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z', 'm7 9 3 3-3 3m6 0h4'],
  database: ['M4 6v12c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5V6', 'M20 6c0 2-3.6 3.5-8 3.5S4 8 4 6s3.6-3.5 8-3.5S20 4 20 6ZM4 12c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5'],
  branch: ['M4 7h6M7 4v6m7-3h6M4 17h6m4-2h6m-6 4h6'],
  flow: ['M9 3h6v5H9zm-6 13h6v5H3zm12 0h6v5h-6zm3 0v-4H6v4m6-8v4'],
  function: ['M16 4h-2a3 3 0 0 0-3 2.6L9 17.4A3 3 0 0 1 6 20H4m2-9h10m-2 4 6 6m0-6-6 6'],
  layers: ['m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5'],
  box: ['m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm-8 4.5 8 4.5 8-4.5M12 12v9M8 5.25l8 4.5'],
  shield: ['M12 22s7.5-3.6 7.5-10V6L12 3 4.5 6v6c0 6.4 7.5 10 7.5 10Z', 'M12 8v5m0 3h.01'],
  repeat: ['m16 3 4 4-4 4m4-4H7a3 3 0 0 0-3 3m4 11-4-4 4-4m-4 4h13a3 3 0 0 0 3-3'],
  bolt: ['m13 2-9 12h7l-1 8 10-12h-7l1-8Z'],
  package: ['M4 7h16l1 3v10H3V10l1-3Zm-1 3h18M9 14h6M6 7V4h12v3'],
  braces: ['M9 4H7a2 2 0 0 0-2 2v3a3 3 0 0 1-3 3 3 3 0 0 1 3 3v3a2 2 0 0 0 2 2h2m6-16h2a2 2 0 0 1 2 2v3a3 3 0 0 0 3 3 3 3 0 0 0-3 3v3a2 2 0 0 1-2 2h-2'],
  search: ['M21 21l-4.8-4.8M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z'],
  external: ['M13 5h6v6m0-6-8 8m6 0v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h5'],
  book: ['M12 6v15m0 0c-2-2-5-2-9-2V4c4 0 7 0 9 2 2-2 5-2 9-2v15c-4 0-7 0-9 2Z'],
  copy: ['M9 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1ZM5 16H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1'],
  check: ['m5 12 4 4L19 6'],
  play: ['m7 4 13 8-13 8z'],
  stop: ['M5 5h14v14H5z'],
  menu: ['M4 6h16M4 12h16M4 18h16'],
  close: ['m6 6 12 12M18 6 6 18'],
  chevron: ['m9 6 6 6-6 6'],
  link: ['M9.5 14.5 14.5 9.5m-6 7-2 2a3.5 3.5 0 0 1-5-5l4-4a3.5 3.5 0 0 1 5 0m5-2 2-2a3.5 3.5 0 1 1 5 5l-4 4a3.5 3.5 0 0 1-5 0'],
  info: ['M12 11v5m0-8h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z'],
}
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path v-for="path in paths[name]" :key="path" :d="path" />
  </svg>
</template>
