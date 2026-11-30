<template>
  <div>
    <base-card :property="currentProperty" />
  </div>
</template>

<script lang="ts" setup>
import { usePropertyStore } from "../../../stores/usePropertyStore";

const store = usePropertyStore();

const { currentPropertyId, currentProperty } = storeToRefs(store);

watch(
  () => useRoute().params.id,
  (currentValue) => {
    // @ts-ignore
    currentPropertyId.value = currentValue;
  },
  { immediate: true },
);
</script>

<style></style>
