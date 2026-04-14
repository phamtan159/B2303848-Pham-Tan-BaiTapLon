<script>
export default {
  props: {
    sachs: { type: Array, default: () => [] },
    activeIndex: { type: Number, default: -1 },
  },
  emits: ["update:activeIndex"],
  methods: {
    updateActiveIndex(index) {
      this.$emit("update:activeIndex", index);
    },
  },
};
</script>

<template>
  <ul class="list-group">
    <li
      v-for="(sach, index) in sachs"
      :key="sach._id"
      class="list-group-item d-flex justify-content-between align-items-center"
      :class="{ active: index === activeIndex }"
      @click="updateActiveIndex(index)"
      style="cursor: pointer;"
    >
      {{ sach.TenSach }}
      <span class="badge badge-primary badge-pill">{{ sach.MaSach }}</span>
    </li>
  </ul>
</template>
