<template>
  <div class="page">
    <div class="jumbotron">
      <h1 class="display-4">Hệ thống Quản lý Mượn Sách</h1>
      <p class="lead">Chào mừng bạn đến với ứng dụng quản lý thư viện hiện đại.</p>
      <hr class="my-4">
      <p>Sử dụng các thanh điều hướng phía trên để quản lý Sách, Độc giả, Nhà xuất bản và theo dõi Mượn trả.</p>
      <router-link :to="{ name: 'sach.book' }" class="btn btn-primary btn-lg">
        Xem danh mục sách
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.page { text-align: center; margin-top: 50px; }
</style>
