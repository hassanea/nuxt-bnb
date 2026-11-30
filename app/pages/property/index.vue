<template>
  <div>
    <h1>Properties:</h1>
    <base-card
      v-for="property in properties?.hits"
      :key="property.objectID"
      :property
    ></base-card>
  </div>
</template>

<script lang="ts" setup>
import { usePropertyStore } from "../../../stores/usePropertyStore";

const store = usePropertyStore();

const { properties } = storeToRefs(store);
</script>

<style></style>
