<template>
  <nav class="navbar navbar-expand navbar-dark bg-dark">
    <a href="/" class="navbar-brand">Quản lý Mượn Sách</a>

    <div class="mr-auto navbar-nav">
      <li class="nav-item" v-if="isAdmin">
        <router-link :to="{ name: 'sach.book' }" class="nav-link">
          Sách <i class="fas fa-book"></i>
        </router-link>
      </li>
      <li class="nav-item" v-if="isAdmin">
        <router-link :to="{ name: 'docgia.book' }" class="nav-link">
          Độc giả <i class="fas fa-users"></i>
        </router-link>
      </li>
      <!-- Other admin links ... -->
      <li class="nav-item" v-if="!user">
        <router-link :to="{ name: 'docgia.login' }" class="nav-link">
          Đăng nhập Độc giả
        </router-link>
      </li>
      <li class="nav-item" v-if="!user">
        <router-link :to="{ name: 'admin.login' }" class="nav-link">
          Đăng nhập Admin
        </router-link>
      </li>
      <li class="nav-item" v-if="user">
        <a href="#" class="nav-link" @click.prevent="handleLogout">
          Đăng xuất ({{ user.role === 'admin' ? 'Admin' : user.Ten }})
        </a>
      </li>
    </div>
  </nav>
</template>

<script>
export default {
  data() {
    return {
      user: JSON.parse(localStorage.getItem("user")),
    };
  },
  computed: {
    isAdmin() {
      return this.user && this.user.role === "admin";
    },
  },
  methods: {
    handleLogout() {
      localStorage.removeItem("user");
      this.user = null;
      this.$router.push({ name: "home" });
      alert("Đã đăng xuất.");
    },
  },
};
</script>

<style scoped>
.navbar-brand { font-weight: bold; }
.nav-link i { margin-left: 5px; }
</style>
