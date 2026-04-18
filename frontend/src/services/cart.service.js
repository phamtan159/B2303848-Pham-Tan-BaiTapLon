/**
 * Cart Service - Quản lý giỏ mượn sách bằng localStorage
 * Lưu danh sách sách mà độc giả muốn mượn
 */
const CART_KEY = "borrowCart";

class CartService {
  getCart() {
    const cart = localStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
  }

  addToCart(sach) {
    const cart = this.getCart();
    // Kiểm tra trùng lặp theo MaSach
    const exists = cart.find(item => item.MaSach === sach.MaSach);
    if (exists) {
      return { success: false, message: "Sách này đã có trong giỏ mượn!" };
    }
    cart.push({
      MaSach: sach.MaSach,
      TenSach: sach.TenSach,
      NguonGoc: sach.NguonGoc,
      MaNXB: sach.MaNXB,
      DonGia: sach.DonGia,
      SoQuyen: sach.SoQuyen,
      _id: sach._id,
    });
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    // Phát sự kiện để các component khác biết giỏ thay đổi
    window.dispatchEvent(new Event("cart-updated"));
    return { success: true, message: "Đã thêm sách vào giỏ mượn!" };
  }

  removeFromCart(MaSach) {
    let cart = this.getCart();
    cart = cart.filter(item => item.MaSach !== MaSach);
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    window.dispatchEvent(new Event("cart-updated"));
  }

  clearCart() {
    localStorage.removeItem(CART_KEY);
    window.dispatchEvent(new Event("cart-updated"));
  }

  getCount() {
    return this.getCart().length;
  }
}

export default new CartService();
