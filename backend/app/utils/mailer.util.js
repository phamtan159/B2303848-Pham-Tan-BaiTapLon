const nodemailer = require("nodemailer");
const config = require("../config");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: config.email.user,
        pass: config.email.pass,
    },
});

const sendMail = async (to, subject, html) => {
    try {
        const mailOptions = {
            from: config.email.from,
            to,
            subject,
            html,
        };
        await transporter.sendMail(mailOptions);
        console.log(`Email sent to: ${to}`);
        return true;
    } catch (error) {
        console.error("Error sending email:", error);
        return false;
    }
};

const sendOTP = async (to, otp) => {
    const subject = "Mã xác nhận đăng ký mượn sách";
    const html = `
        <h3>Hệ thống Quản lý Thư viện</h3>
        <p>Chào bạn,</p>
        <p>Mã xác nhận (OTP) của bạn là: <b>${otp}</b></p>
        <p>Mã này có hiệu lực trong 5 phút. Vui lòng không chia sẻ mã này cho bất kỳ ai.</p>
    `;
    return await sendMail(to, subject, html);
};

const sendBorrowSuccess = async (to, bookName) => {
    const subject = "Đăng ký mượn sách thành công";
    const html = `
        <h3>Hệ thống Quản lý Thư viện confirm</h3>
        <p>Đơn mượn sách <b>${bookName}</b> của bạn đã được xác nhận.</p>
        <p>Vui lòng đến thư viện để nhận sách.</p>
    `;
    return await sendMail(to, subject, html);
};

module.exports = {
    sendMail,
    sendOTP,
    sendBorrowSuccess,
};
