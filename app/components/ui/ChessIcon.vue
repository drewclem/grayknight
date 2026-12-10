<script setup lang="ts">
export type ChessPiece = "pawn" | "knight" | "bishop" | "rook" | "queen" | "king";

withDefaults(defineProps<{ piece?: ChessPiece | string }>(), {
  piece: "pawn",
});
</script>

<template>
  <!-- Simple filled chess piece silhouettes on a 24x24 grid -->
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <template v-if="piece === 'knight'">
      <path
        d="M8.5 18c0-3.2 1.6-4.9 3.6-6.7-1.6.6-3.1.4-4.1-.6L6.6 12 5 10.3 8.6 5l.9-2.2 1.2 1.6C15 5 18 8.2 18 13.2V18H8.5Z"
      />
      <circle cx="10.4" cy="7.2" r=".9" class="text-cream" fill="currentColor" />
      <rect x="6.5" y="18.5" width="13" height="2.5" rx=".6" />
    </template>
    <template v-else-if="piece === 'rook'">
      <path d="M6.5 3.5h2.2v2h1.8v-2h3v2h1.8v-2h2.2V9h-11V3.5Z" />
      <path d="M8 10h8l.8 7.5H7.2L8 10Z" />
      <rect x="5.5" y="18.5" width="13" height="2.5" rx=".6" />
    </template>
    <template v-else-if="piece === 'bishop'">
      <circle cx="12" cy="2.8" r="1.2" />
      <path d="M12 4.3c2.6 1.9 3.6 4 3.6 6a3.6 3.6 0 0 1-7.2 0c0-2 1-4.1 3.6-6Z" />
      <rect x="8.8" y="13.6" width="6.4" height="1.4" rx=".4" />
      <path d="M9.4 15.4h5.2l1.6 2.8H7.8l1.6-2.8Z" />
      <rect x="5.5" y="18.5" width="13" height="2.5" rx=".6" />
    </template>
    <template v-else-if="piece === 'queen'">
      <circle cx="12" cy="3.3" r="1.3" />
      <circle cx="5" cy="5.8" r="1.1" />
      <circle cx="19" cy="5.8" r="1.1" />
      <path d="M5.3 7.2 12 4.8l6.7 2.4-2.1 6.3H7.4L5.3 7.2Z" />
      <path d="M8 14h8l1 4.2H7L8 14Z" />
      <rect x="5.5" y="18.5" width="13" height="2.5" rx=".6" />
    </template>
    <template v-else-if="piece === 'king'">
      <rect x="11.1" y="1.5" width="1.8" height="5.5" rx=".3" />
      <rect x="9.3" y="3" width="5.4" height="1.7" rx=".3" />
      <path d="M7.6 8h8.8l-1.2 5.3H8.8L7.6 8Z" />
      <path d="M8.6 14h6.8l1.6 4.2H7l1.6-4.2Z" />
      <rect x="5.5" y="18.5" width="13" height="2.5" rx=".6" />
    </template>
    <template v-else>
      <circle cx="12" cy="6" r="3.2" />
      <path d="M9.6 10h4.8l1.8 8H7.8l1.8-8Z" />
      <rect x="6" y="18.5" width="12" height="2.5" rx=".6" />
    </template>
  </svg>
</template>
