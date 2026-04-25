import { createWebHistory, createRouter } from "vue-router";

const routes = [
    {
        path: "/",
        name: "home",
        component: () => import("@/views/HomePage.vue"),
    },
    {
        path: "/admin/login",
        name: "admin.login",
        component: () => import("@/views/LoginAdmin.vue"),
    },
    {
        path: "/login",
        name: "docgia.login",
        component: () => import("@/views/LoginDocGia.vue"),
    },
    {
        path: "/register",
        name: "docgia.register",
        component: () => import("@/views/RegisterDocGia.vue"),
    },
    {
        path: "/sach",
        name: "sach.book",
        component: () => import("@/views/SachBook.vue"),
    },
    {
        path: "/sach/add",
        name: "sach.add",
        component: () => import("@/views/SachAdd.vue"),
        meta: { requiresAuth: true, role: 'admin' }
    },
    {
        path: "/sach/:id",
        name: "sach.edit",
        component: () => import("@/views/SachEdit.vue"),
        props: true,
        meta: { requiresAuth: true, role: 'admin' }
    },
    {
        path: "/docgia",
        name: "docgia.book",
        component: () => import("@/views/DocGiaBook.vue"),
        meta: { requiresAuth: true, role: 'admin' }
    },
    {
        path: "/docgia/add",
        name: "docgia.add",
        component: () => import("@/views/DocGiaAdd.vue"),
        meta: { requiresAuth: true, role: 'admin' }
    },
    {
        path: "/docgia/:id",
        name: "docgia.edit",
        component: () => import("@/views/DocGiaEdit.vue"),
        props: true,
        meta: { requiresAuth: true, role: 'admin' }
    },
    {
        path: "/muonsach",
        name: "muonsach.book",
        component: () => import("@/views/MuonSachBook.vue"),
        meta: { requiresAuth: true }
    },
    {
        path: "/muonsach/add",
        name: "muonsach.add",
        component: () => import("@/views/MuonSachAdd.vue"),
        meta: { requiresAuth: true, role: 'admin' }
    },
    {
        path: "/muonsach/:id",
        name: "muonsach.edit",
        component: () => import("@/views/MuonSachEdit.vue"),
        props: true,
        meta: { requiresAuth: true, role: 'admin' }
    },
    {
        path: "/nhanvien",
        name: "nhanvien.book",
        component: () => import("@/views/NhanVienBook.vue"),
        meta: { requiresAuth: true, role: 'admin' }
    },
    {
        path: "/nhanvien/add",
        name: "nhanvien.add",
        component: () => import("@/views/NhanVienAdd.vue"),
        meta: { requiresAuth: true, role: 'admin' }
    },
    {
        path: "/nhanvien/:id",
        name: "nhanvien.edit",
        component: () => import("@/views/NhanVienEdit.vue"),
        props: true,
        meta: { requiresAuth: true, role: 'admin' }
    },
    {
        path: "/statistics",
        name: "statistics",
        component: () => import("@/views/Statistics.vue"),
        meta: { requiresAuth: true, role: 'admin' }
    },
    {
        path: "/nhaxuatban",
        name: "nhaxuatban.book",
        component: () => import("@/views/NhaXuatBanBook.vue"),
        meta: { requiresAuth: true, role: 'admin' }
    },
    {
        path: "/nhaxuatban/add",
        name: "nhaxuatban.add",
        component: () => import("@/views/NhaXuatBanAdd.vue"),
        meta: { requiresAuth: true, role: 'admin' }
    },
    {
        path: "/nhaxuatban/:id",
        name: "nhaxuatban.edit",
        component: () => import("@/views/NhaXuatBanEdit.vue"),
        props: true,
        meta: { requiresAuth: true, role: 'admin' }
    },
    {
        path: "/cart",
        name: "cart",
        component: () => import("@/views/CartPage.vue"),
    },
    {
        path: "/borrow",
        name: "borrow.book",
        component: () => import("@/views/BorrowBook.vue"),
    },
    {
        path: "/:pathMatch(.*)*",
        name: "notfound",
        component: () => import("@/views/NotFound.vue"),
    },
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
});

router.beforeEach((to, from, next) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (to.meta.requiresAuth && !user) {
        alert("Vui lòng đăng nhập để tiếp tục.");
        next({ name: "docgia.login" });
    } else if (to.meta.role && (!user || user.role !== to.meta.role)) {
        alert("Bạn không có quyền truy cập trang này.");
        next({ name: "home" });
    } else {
        next();
    }
});

export default router;
