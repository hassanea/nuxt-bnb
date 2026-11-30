<template>
  <nuxt-link :to="`/property/${property.objectID}`">
    <article>
      <!-- <CldImg src="photo-1542718610-a1d656d1884c.jpg" alt="" /> -->
      {{ property?.title }}
      {{ property?.location.address }} {{ property?.location.city }}
      {{ property?.location.state }} {{ property?.location.country }}
      {{ property?.guests }} guests {{ property?.pricePerNight }} / night
    </article>
  </nuxt-link>
</template>

<script lang="ts" setup>
const props = defineProps({
  property: {
    type: Object,
    required: true,
  },
});
</script>

<style></style>
