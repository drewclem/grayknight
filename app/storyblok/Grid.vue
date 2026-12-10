<script setup lang="ts">
defineProps<{
  blok: {
    columns: any[];
  };
}>();
</script>

<template>
  <!-- Nested blocks bring their own .site-container, so cancel it here -->
  <section v-editable="blok" class="site-container pt-12">
    <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 [&_.site-container]:p-0 [&_.site-container]:max-w-none">
      <StoryblokComponent
        v-for="nestedBlok in blok.columns"
        :key="nestedBlok._uid"
        :blok="nestedBlok"
      />
    </div>
  </section>
</template>
