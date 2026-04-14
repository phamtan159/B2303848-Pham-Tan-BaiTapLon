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
    },
    {
        path: "/sach/:id",
        name: "sach.edit",
        component: () => import("@/views/SachEdit.vue"),
        props: true
    },
    {
        path: "/docgia",
        name: "docgia.book",
        component: () => import("@/views/DocGiaBook.vue"),
    },
    {
        path: "/docgia/add",
        name: "docgia.add",
        component: () => import("@/views/DocGiaAdd.vue"),
    },
    {
        path: "/docgia/:id",
        name: "docgia.edit",
        component: () => import("@/views/DocGiaEdit.vue"),
        props: true
    },
    {
        path: "/nhaxuatban",
        name: "nhaxuatban.book",
        component: () => import("@/views/NhaXuatBanBook.vue"),
    },
    {
        path: "/nhaxuatban/add",
        name: "nhaxuatban.add",
        component: () => import("@/views/NhaXuatBanAdd.vue"),
    },
    {
        path: "/nhaxuatban/:id",
        name: "nhaxuatban.edit",
        component: () => import("@/views/NhaXuatBanEdit.vue"),
        props: true
    },
    {
        path: "/muonsach",
        name: "muonsach.book",
        component: () => import("@/views/MuonSachBook.vue"),
    },
    {
        path: "/muonsach/add",
        name: "muonsach.add",
        component: () => import("@/views/MuonSachAdd.vue"),
    },
    {
        path: "/muonsach/:id",
        name: "muonsach.edit",
        component: () => import("@/views/MuonSachEdit.vue"),
        props: true
    },
    {
        path: "/nhanvien",
        name: "nhanvien.book",
        component: () => import("@/views/NhanVienBook.vue"),
    },
    {
        path: "/nhanvien/add",
        name: "nhanvien.add",
        component: () => import("@/views/NhanVienAdd.vue"),
    },
    {
        path: "/nhanvien/:id",
        name: "nhanvien.edit",
        component: () => import("@/views/NhanVienEdit.vue"),
        props: true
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

export default router;
