export const usePropertyStore = defineStore("usePropertyStore", () => {
  const currentPropertyId = ref("a");
  const { search } = useAlgoliaSearch("homes");

  const { data: properties } = useAsyncData("homes-search-results", () =>
    search({ query: "" }),
  );

  const currentProperty = computed(() => {
    if (properties.value?.hits.length === 0) return {};
    // @ts-ignore
    else
      return properties.value?.hits.find(
        // @ts-ignore
        (property: object) => property.objectID === currentPropertyId.value,
      );
  });

  return {
    properties,
    currentPropertyId,
    currentProperty,
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(usePropertyStore, import.meta.hot));
}
