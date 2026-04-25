<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section class="hero-section rounded-5 overflow-hidden mb-5">
      <div class="hero-overlay d-flex align-items-center">
        <div class="container py-5 text-white">
          <div class="row align-items-center">
            <div class="col-lg-7">
              <span class="badge bg-primary mb-3 px-3 py-2 rounded-pill">Thế hệ mới 2024</span>
              <h1 class="display-3 fw-bold mb-4">Khám phá tri thức <br/><span class="text-primary-light">trong tầm tay</span></h1>
              <p class="lead mb-5 opacity-90">Hệ thống quản lý thư viện hiện đại, giúp bạn tìm kiếm, mượn và quản lý sách một cách dễ dàng và nhanh chóng nhất.</p>
              <div class="d-flex gap-3">
                <router-link :to="{ name: 'sach.book' }" class="btn btn-primary btn-lg px-5 py-3 shadow">
                  Bắt đầu ngay <i class="fas fa-arrow-right ms-2"></i>
                </router-link>
                <a href="#features" class="btn btn-outline-light btn-lg px-5 py-3 glass">
                  Tìm hiểu thêm
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="features-section py-5">
      <div class="text-center mb-5">
        <h2 class="fw-bold mb-3">Tính năng nổi bật</h2>
        <p class="text-muted">Trải nghiệm dịch vụ thư viện thông minh và tiện lợi</p>
      </div>

      <div class="row g-4">
        <div class="col-md-4">
          <div class="card h-100 p-4 border-0">
            <div class="feature-icon mb-4 bg-primary-soft text-primary">
              <i class="fas fa-search fa-2x"></i>
            </div>
            <h4 class="fw-bold mb-3">Tìm kiếm thông minh</h4>
            <p class="text-muted">Hệ thống lọc và tìm kiếm nâng cao giúp bạn tìm thấy cuốn sách yêu thích chỉ trong vài giây.</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card h-100 p-4 border-0">
            <div class="feature-icon mb-4 bg-success-soft text-success">
              <i class="fas fa-bolt fa-2x"></i>
            </div>
            <h4 class="fw-bold mb-3">Mượn sách nhanh</h4>
            <p class="text-muted">Quy trình mượn sách tối giản, hỗ trợ giỏ mượn và đặt trước sách trực tuyến.</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card h-100 p-4 border-0">
            <div class="feature-icon mb-4 bg-info-soft text-info">
              <i class="fas fa-shield-alt fa-2x"></i>
            </div>
            <h4 class="fw-bold mb-3">Quản lý an toàn</h4>
            <p class="text-muted">Bảo mật thông tin người dùng và theo dõi lịch sử mượn trả minh bạch, chính xác.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats-section py-5 my-5 bg-white rounded-5 shadow-sm">
      <div class="row text-center g-4">
        <div class="col-md-3">
          <h2 class="fw-bold text-primary mb-0">5000+</h2>
          <p class="text-muted mb-0">Đầu sách</p>
        </div>
        <div class="col-md-3">
          <h2 class="fw-bold text-primary mb-0">1200+</h2>
          <p class="text-muted mb-0">Độc giả active</p>
        </div>
        <div class="col-md-3">
          <h2 class="fw-bold text-primary mb-0">150+</h2>
          <p class="text-muted mb-0">Lượt mượn/ngày</p>
        </div>
        <div class="col-md-3">
          <h2 class="fw-bold text-primary mb-0">99%</h2>
          <p class="text-muted mb-0">Hài lòng</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero-section {
  min-height: 550px;
  background-image: url('/hero-bg.png');
  background-size: cover;
  background-position: center;
  position: relative;
}

.hero-overlay {
  min-height: 550px;
  background: linear-gradient(90deg, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.4) 100%);
}

.text-primary-light {
  color: #a5b4fc;
}

.feature-icon {
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
}

.bg-primary-soft { background-color: rgba(99, 102, 241, 0.1); }
.bg-success-soft { background-color: rgba(16, 185, 129, 0.1); }
.bg-info-soft { background-color: rgba(14, 165, 233, 0.1); }

.opacity-90 { opacity: 0.9; }

.btn-lg {
  font-size: 1.1rem;
  font-weight: 700;
}

.stats-section h2 {
  font-size: 2.5rem;
}
</style>
