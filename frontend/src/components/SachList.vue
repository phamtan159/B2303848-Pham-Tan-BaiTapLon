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
  <div class="sach-list-container">
    <div
      v-for="(sach, index) in sachs"
      :key="sach._id"
      class="sach-item p-3 mb-2 border rounded-4 d-flex align-items-center gap-3 transition-all"
      :class="{ 'active-item shadow-sm': index === activeIndex }"
      @click="updateActiveIndex(index)"
    >
      <div class="sach-icon overflow-hidden rounded-3 d-flex align-items-center justify-content-center bg-light shadow-sm">
        <img v-if="sach.HinhAnh" :src="sach.HinhAnh" :alt="sach.TenSach" class="sach-thumb" />
        <i v-else class="fas fa-book text-primary"></i>
      </div>
      <div class="flex-grow-1">
        <h6 class="mb-1 fw-bold">{{ sach.TenSach }}</h6>
        <div class="d-flex gap-2">
          <small class="text-muted"><i class="fas fa-pen-nib me-1"></i> {{ sach.NguonGoc || 'N/A' }}</small>
          <small class="text-muted">•</small>
          <small class="text-muted"><i class="fas fa-calendar-alt me-1"></i> {{ sach.NamXuatBan }}</small>
        </div>
      </div>
      <div class="text-end">
        <span class="badge bg-primary-soft text-primary rounded-pill px-2 py-1">{{ sach.MaSach }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sach-item {
  cursor: pointer;
  background: white;
  border-color: #f1f5f9 !important;
  transition: all 0.2s ease;
}

.sach-item:hover {
  border-color: var(--primary) !important;
  background-color: var(--light);
  transform: translateX(4px);
}

.active-item {
  border-color: var(--primary) !important;
  background-color: #eef2ff !important;
}

.sach-icon {
  width: 50px;
  height: 65px;
  min-width: 50px;
}

.sach-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.bg-primary-soft {
  background-color: rgba(99, 102, 241, 0.1);
}

.transition-all {
  transition: all 0.2s ease;
}
</style>
