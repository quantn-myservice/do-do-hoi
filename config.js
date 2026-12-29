/* Cấu hình đăng nhập Google. Chỉ cần điền GOOGLE_CLIENT_ID một lần (xem README).
 * Client ID KHÔNG phải bí mật, được phép đưa lên GitHub công khai.
 * ALLOWED_EMAILS: để trống = ai có tài khoản Google cũng vào được; điền email để chỉ cho đúng người đó dùng. */
window.APP_CONFIG = {
  GOOGLE_CLIENT_ID: '421865870922-soah0o4cbtkmiqmqagpq0fvmoa5jiff9.apps.googleusercontent.com',
  /* Google Picker (tham gia workspace): GOOGLE_API_KEY tạo trong Google Cloud (Credentials, API key, chỉ cho Picker API + giới hạn theo domain). GOOGLE_APP_ID là số dự án. */
  GOOGLE_API_KEY: 'AIzaSyAiHlvHujkAoMehntrBhhwdMd0XUeKoPhM',
  GOOGLE_APP_ID: '421865870922',
  ALLOWED_EMAILS: []
};
