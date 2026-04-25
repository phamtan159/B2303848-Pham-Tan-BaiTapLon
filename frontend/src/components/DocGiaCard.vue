<script>
export default {
  props: { docgia: { type: Object, required: true } },
  emits: ['close', 'block', 'unblock'],
};
</script>
<template>
  <div class="card p-3 shadow-sm position-relative">
    <button class="btn btn-sm btn-outline-secondary position-absolute" style="top: 10px; right: 10px;" @click="$emit('close')">
      <i class="fas fa-times"></i>
    </button>
    <div><strong>Mã độc giả:</strong> {{ docgia.MaDocGia }}</div>
    <div><strong>Họ lót:</strong> {{ docgia.HoLot }}</div>
    <div><strong>Tên:</strong> {{ docgia.Ten }}</div>
    <div><strong>Ngày sinh:</strong> {{ docgia.NgaySinh }}</div>
    <div><strong>Phái:</strong> {{ docgia.Phai }}</div>
    <div><strong>Địa chỉ:</strong> {{ docgia.DiaChi }}</div>
    <div><strong>Điện thoại:</strong> {{ docgia.DienThoai }}</div>
    <div><strong>Email:</strong> {{ docgia.email || docgia.Email }}</div>
    <div class="mt-2">
      <strong>Trạng thái:</strong> 
      <span class="badge" :class="docgia.TrangThai === 'Bị chặn' ? 'bg-danger' : 'bg-success'">
        {{ docgia.TrangThai || 'Hoạt động' }}
      </span>
    </div>
    <div class="mt-3 d-flex gap-2">
      <button v-if="docgia.TrangThai === 'Bị chặn'" class="btn btn-sm btn-outline-success" @click="$emit('unblock', docgia)">
        <i class="fas fa-unlock"></i> Mở chặn
      </button>
      <button v-else class="btn btn-sm btn-outline-danger" @click="$emit('block', docgia)">
        <i class="fas fa-user-slash"></i> Chặn mượn sách
      </button>
    </div>
  </div>
</template>
