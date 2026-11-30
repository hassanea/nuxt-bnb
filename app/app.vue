<template>
  <div>
    <!-- <base-skip-link v-focus to="#content" label="Skip to main content" /> -->
    <NuxtLoadingIndicator />
    <NuxtRouteAnnouncer />
    <UApp>
      <NuxtLayout>
        <NuxtPage></NuxtPage>
      </NuxtLayout>
    </UApp>
  </div>
</template>

<script setup lang="ts">
const currentRoute = useRoute().name;
const routeName = ref("");

watch(
  () => currentRoute,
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

<style scoped></style>
