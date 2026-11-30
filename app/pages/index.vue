<template>
  <div>
    <h1>NuxtBNB Homepage</h1>
  </div>
</template>

<script lang="ts" setup>
const routeName = ref("");

definePageMeta({
  name: "Home",
});

watch(
  () => useRoute().name,
  (value) => {
    // @ts-ignore
    routeName.value = value;
  },
  { immediate: true },
);

useHead({
  titleTemplate(title) {
    return title ? `${title} | ${routeName.value}` : "Site Title";
  },
});
</script>

<style></style>
