const jwt = require("jsonwebtoken");
const ApiError = require("../api-error");
const MongoDB = require("../utils/mongodb.util");

const SECRET_KEY = "my_super_secret_assignment_key";
exports.SECRET_KEY = SECRET_KEY;

exports.loginAdmin = async (req, res, next) => {
    const { MSNV, Password } = req.body;
    try {
        const nvCollection = MongoDB.client.db().collection("nhanvien");
        const user = await nvCollection.findOne({ MSNV });
        if (!user || user.Password !== Password) {
            return next(new ApiError(401, "Sai MSNV hoặc mật khẩu"));
        }
        
        // Đảm bảo role luôn được chuẩn hóa thành chữ thường
        const userRole = (user.ChucVu || "nhanvien").toLowerCase();
        
        const token = jwt.sign({ id: user._id, role: userRole }, SECRET_KEY, { expiresIn: '8h' });
        return res.send({ 
            token, 
            user: { 
                MSNV: user.MSNV, 
                HoTenNV: user.HoTenNV, 
                email: user.email,
                role: userRole 
            } 
        });
    } catch (e) {
        return next(new ApiError(500, "Lỗi đăng nhập admin"));
    }
};

exports.loginDocGia = async (req, res, next) => {
    const { MaDocGia, Password } = req.body;
    try {
        const dgCollection = MongoDB.client.db().collection("docgia");
        const user = await dgCollection.findOne({ MaDocGia });
        if (!user || user.Password !== Password) {
            return next(new ApiError(401, "Sai mã độc giả hoặc mật khẩu"));
        }
        const userRole = "docgia";  // Chuẩn hóa thành chữ thường
        const token = jwt.sign({ id: user._id, role: userRole }, SECRET_KEY, { expiresIn: '8h' });
        return res.send({ 
            token, 
            user: { 
                MaDocGia: user.MaDocGia,
                DienThoai: user.DienThoai, 
                HoLot: user.HoLot, 
                Ten: user.Ten,
                email: user.email || user.Email,
                role: userRole
            } 
        });
    } catch (e) {
        return next(new ApiError(500, "Lỗi đăng nhập độc giả"));
    }
};

exports.verifyToken = (req, res, next) => {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token) return next(new ApiError(403, "Cần cung cấp token (Vui lòng đăng nhập)"));
    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded;
        next();
    } catch (err) {
        return next(new ApiError(401, "Token không hợp lệ hoặc đã hết hạn"));
    }
};

exports.authorize = (roles = []) => {
    if (typeof roles === 'string') {
        roles = [roles.toLowerCase()];
    } else {
        roles = roles.map(r => r.toLowerCase());
    }

    return (req, res, next) => {
        if (!req.user) {
            return next(new ApiError(401, "Bạn chưa đăng nhập"));
        }

        const userRole = (req.user.role || "").toLowerCase();

        if (roles.length && !roles.includes(userRole)) {
            console.log(`Access Denied. User Role: ${userRole}, Required Roles: ${roles}`);
            return next(new ApiError(403, `Forbidden: Bạn không có quyền thực hiện hành động này (Yêu cầu: ${roles.join(', ')})`));
        }

        next();
    };
};
const mailer = require("../utils/mailer.util");

// In-memory OTP storage (for production, use Redis or a DB collection)
const otps = new Map();

exports.sendOTP = async (req, res, next) => {
    const { email } = req.body;
    if (!email) {
        return next(new ApiError(400, "Email là bắt buộc"));
    }

    try {
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes

        otps.set(email, { otp, expiresAt });
        
        const sent = await mailer.sendOTP(email, otp);
        if (sent) {
            return res.send({ message: "Mã OTP đã được gửi đến email của bạn" });
        } else {
            return next(new ApiError(500, "Không thể gửi email OTP. Vui lòng thử lại sau."));
        }
    } catch (e) {
        return next(new ApiError(500, "Lỗi khi xử lý gửi OTP"));
    }
};

exports.verifyOTP = async (req, res, next) => {
    const { email, otp } = req.body;
    if (!email || !otp) {
        return next(new ApiError(400, "Email và OTP là bắt buộc"));
    }

    const storedData = otps.get(email);
    if (!storedData) {
        return next(new ApiError(400, "Yêu cầu OTP không hợp lệ hoặc đã hết hạn"));
    }

    if (Date.now() > storedData.expiresAt) {
        otps.delete(email);
        return next(new ApiError(400, "Mã OTP đã hết hạn"));
    }

    if (storedData.otp !== otp) {
        return next(new ApiError(400, "Mã OTP không chính xác"));
    }

    // OTP is valid
    otps.delete(email);
    return res.send({ message: "Xác thực OTP thành công" });
};
