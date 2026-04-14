<template>
  <div class="row">
    <div class="mt-3 col-md-12">
      <h4>Nhà xuất bản <i class="fas fa-building"></i></h4>
      <button class="btn btn-sm btn-success mb-2" @click="goToAddNXB"><i class="fas fa-plus"></i> Thêm mới</button>
      <table class="table table-bordered">
        <thead>
          <tr><th>Mã NXB</th><th>Tên nhà xuất bản</th><th>Địa chỉ</th><th>Hành động</th></tr>
        </thead>
        <tbody>
          <tr v-for="nxb in nxbs" :key="nxb._id">
            <td>{{ nxb.MaNXB }}</td><td>{{ nxb.TenNXB }}</td><td>{{ nxb.DiaChi }}</td>
            <td>
              <router-link :to="{ name: 'nhaxuatban.edit', params: { id: nxb._id } }">
                <button class="btn btn-sm btn-warning">Sửa</button>
              </router-link>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script>
import NhaXuatBanService from "@/services/nhaxuatban.service";
export default {
  data() { return { nxbs: [] }; },
  methods: {
    async retrieveNXBs() { try { this.nxbs = await NhaXuatBanService.getAll(); } catch (e) { console.log(e); } },
    goToAddNXB() { this.$router.push({ name: "nhaxuatban.add" }); },
  },
  mounted() { this.retrieveNXBs(); },
};
</script>
