<script setup lang="ts">
import { computed } from "vue";

interface Props {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "span" | "p" | "label" | "div";
  variant?:
    | "billboard"
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6"
    | "body-small"
    | "body"
    | "body-large"
    | "label-small"
    | "label"
    | "label-large"
    | "button";
  class?: string;
}

const props = withDefaults(defineProps<Props>(), {
  as: "p",
  variant: "body",
  class: "",
});

const element = computed(() => {
  if (props.as !== "p" && props.as !== "span" && props.as !== "div") {
    return props.as;
  }

  if (["h1", "h2", "h3", "h4", "h5", "h6"].includes(props.variant)) {
    return props.variant;
  }

  return props.as;
});

const typographyClasses = computed(() => {
  const baseClasses: string[] = props.class ? [props.class] : [];

  switch (props.variant) {
    case "billboard":
      baseClasses.push(
        "font-serif text-5xl lg:text-7xl leading-[1.05] tracking-tight",
      );
      break;
    case "h1":
      baseClasses.push(
        "font-serif text-4xl lg:text-5xl leading-[1.1] tracking-tight",
      );
      break;
    case "h2":
      baseClasses.push("font-serif text-3xl lg:text-4xl leading-tight");
      break;
    case "h3":
      baseClasses.push("font-serif text-2xl lg:text-[28px] leading-tight");
      break;
    case "h4":
      baseClasses.push("font-serif text-xl lg:text-2xl leading-snug");
      break;
    case "h5":
      baseClasses.push("text-base lg:text-lg font-semibold");
      break;
    case "h6":
      baseClasses.push("text-base font-semibold");
      break;
    case "body-small":
      baseClasses.push("text-sm leading-relaxed");
      break;
    case "body":
      baseClasses.push("text-base leading-relaxed");
      break;
    case "body-large":
      baseClasses.push("text-lg leading-relaxed");
      break;
    case "label-small":
      baseClasses.push("text-xs font-semibold uppercase tracking-[0.2em]");
      break;
    case "label":
      baseClasses.push("text-sm font-semibold uppercase tracking-[0.15em]");
      break;
    case "label-large":
      baseClasses.push("text-base font-semibold uppercase tracking-[0.15em]");
      break;
    case "button":
      baseClasses.push("text-sm font-semibold");
      break;
  }

  return baseClasses.join(" ");
});
</script>

<template>
  <component :is="element" :class="[typographyClasses]" v-bind="$attrs">
    <slot />
  </component>
</template>
