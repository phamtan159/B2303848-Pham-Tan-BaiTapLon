<script>
export default {
  props: { docgia: { type: Object, required: true } },
};
</script>
<template>
  <div class="card p-3 shadow-sm">
    <div><strong>Mã độc giả:</strong> {{ docgia.MaDocGia }}</div>
    <div><strong>Họ lót:</strong> {{ docgia.HoLot }}</div>
    <div><strong>Tên:</strong> {{ docgia.Ten }}</div>
    <div><strong>Ngày sinh:</strong> {{ docgia.NgaySinh }}</div>
    <div><strong>Phái:</strong> {{ docgia.Phai }}</div>
    <div><strong>Địa chỉ:</strong> {{ docgia.DiaChi }}</div>
    <div><strong>Điện thoại:</strong> {{ docgia.DienThoai }}</div>
  </div>
</template>
