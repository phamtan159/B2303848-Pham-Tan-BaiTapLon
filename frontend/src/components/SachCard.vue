<script>
export default {
  props: {
    sach: { type: Object, required: true },
  },
};
</script>

<template>
  <div class="card p-3 shadow-sm">
    <div><strong>Mã sách:</strong> {{ sach.MaSach }}</div>
    <div><strong>Tên sách:</strong> {{ sach.TenSach }}</div>
    <div><strong>Đơn giá:</strong> {{ sach.DonGia }}</div>
    <div><strong>Số quyển:</strong> {{ sach.SoQuyen }}</div>
    <div><strong>Năm xuất bản:</strong> {{ sach.NamXuatBan }}</div>
    <div><strong>Mã NXB:</strong> {{ sach.MaNXB }}</div>
    <div><strong>Tác giả:</strong> {{ sach.NguonGoc }}</div>
  </div>
</template>
