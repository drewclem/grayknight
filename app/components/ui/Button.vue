<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    variant?: "primary" | "secondary" | "outline" | "outline-light" | "link";
    /** Internal path or external URL; renders a link instead of a button */
    to?: string;
    href?: string;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
  }>(),
  {
    variant: "primary",
    type: "button",
    disabled: false,
  },
);

const target = computed(() => props.to || props.href);
const isExternal = computed(() => /^(https?:|mailto:|tel:)/.test(target.value || ""));

const buttonClasses = computed(() => {
  if (props.variant === "link") {
    return [
      "inline-flex items-center text-sm font-semibold underline underline-offset-4 decoration-1 hover:decoration-gold hover:decoration-2",
      { "opacity-50 pointer-events-none": props.disabled },
    ];
  }

  return [
    "inline-flex items-center justify-center px-6 py-3 text-sm font-semibold border transition-colors",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
    {
      "bg-gold border-gold text-navy hover:bg-[#cf9733] hover:border-[#cf9733]":
        props.variant === "primary",
      "bg-navy border-navy text-white hover:bg-slate hover:border-slate":
        props.variant === "secondary",
      "border-navy/60 text-navy hover:bg-navy hover:text-white":
        props.variant === "outline",
      "border-white/60 text-white hover:bg-white hover:text-navy":
        props.variant === "outline-light",
    },
    { "opacity-50 pointer-events-none": props.disabled },
  ];
});
</script>

<template>
  <NuxtLink
    v-if="target"
    :to="target"
    :class="buttonClasses"
    :target="isExternal && !target.startsWith('mailto:') && !target.startsWith('tel:') ? '_blank' : undefined"
    :rel="isExternal ? 'noopener' : undefined"
  >
    <slot />
  </NuxtLink>
  <button v-else :type="type" :class="buttonClasses" :disabled="disabled">
    <slot />
  </button>
</template>
