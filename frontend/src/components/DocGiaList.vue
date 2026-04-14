<script>
export default {
  props: { docgias: { type: Array, default: () => [] }, activeIndex: { type: Number, default: -1 } },
  emits: ["update:activeIndex"],
  methods: { updateActiveIndex(index) { this.$emit("update:activeIndex", index); } },
};
</script>
<template>
  <ul class="list-group">
    <li
      v-for="(dg, index) in docgias"
      :key="dg._id"
      class="list-group-item d-flex justify-content-between align-items-center"
      :class="{ active: index === activeIndex }"
      @click="updateActiveIndex(index)"
      style="cursor: pointer;"
    >
      {{ dg.HoLot }} {{ dg.Ten }}
      <span class="badge badge-info badge-pill">{{ dg.MaDocGia }}</span>
    </li>
  </ul>
</template>
