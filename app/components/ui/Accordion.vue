<script setup lang="ts">
import {
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionRoot,
  AccordionTrigger,
} from "reka-ui";

export interface AccordionEntry {
  value: string;
  title: string;
  content?: string;
  [key: string]: any;
}

defineProps<{
  items: AccordionEntry[];
  type?: "single" | "multiple";
}>();
</script>

<template>
  <AccordionRoot
    :type="type || 'single'"
    class="w-full border-y border-navy/15 divide-y divide-navy/15"
    collapsible
  >
    <AccordionItem
      v-for="item in items"
      :key="item.value"
      :value="item.value"
      class="overflow-hidden"
    >
      <AccordionHeader class="flex">
        <AccordionTrigger
          class="group flex flex-1 items-center justify-between gap-6 py-5 text-left text-base lg:text-lg font-semibold text-navy hover:text-slate focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          {{ item.title }}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            aria-hidden="true"
            class="shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-45"
          >
            <line x1="12" y1="4" x2="12" y2="20" />
            <line x1="4" y1="12" x2="20" y2="12" />
          </svg>
        </AccordionTrigger>
      </AccordionHeader>
      <AccordionContent
        class="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
      >
        <div class="pb-5 pr-10 text-muted">
          <slot name="content" :item="item">
            {{ item.content }}
          </slot>
        </div>
      </AccordionContent>
    </AccordionItem>
  </AccordionRoot>
</template>
