# Ví công thức — sổ công thức

Một trang web tĩnh (không máy chủ, không phí vận hành). Đăng nhập Google, công thức lưu vào Google Sheet của chính người dùng, hỏi AI qua OpenRouter.

## Cài một lần (người cài đặt làm)

1. **Đưa lên GitHub Pages**: tạo repo công khai RIÊNG chỉ chứa thư mục này, bật Settings → Pages → branch `main`. Địa chỉ dạng `https://<tên>.github.io/<repo>/`.
2. **Google Cloud** (console.cloud.google.com), tạo một project:
   - APIs & Services → Library: bật **Google Sheets API** và **Google Drive API**.
   - OAuth consent screen: loại External, điền tên app “Ví công thức”, email hỗ trợ. Thêm scope `.../auth/drive.file`. Bấm **Publish app** (để chế độ Production, nếu để Testing thì đăng nhập hết hạn sau 7 ngày).
   - Credentials → Create credentials → OAuth client ID → Web application. Authorized JavaScript origins: địa chỉ GitHub Pages (chỉ phần `https://<tên>.github.io`, không có đường dẫn) và `http://localhost:4377` nếu muốn thử ở máy.
   - Copy **Client ID** dán vào `config.js` (`GOOGLE_CLIENT_ID`). Client ID không phải bí mật.
   - Muốn chỉ riêng vợ dùng: điền email vào `ALLOWED_EMAILS` trong `config.js`.
3. Mỗi thiết bị: mở trang → đăng nhập Google → bấm **Kết nối Google Sheet** (cấp quyền một lần) → vào **⚙ Cài đặt AI** dán khoá OpenRouter (khoá chỉ nằm trong máy đó).

## Dữ liệu nằm ở đâu

Thư mục “Ví công thức - recipebook.bube-shop.com” trong Drive của người dùng (app tự tạo, dùng lại nếu đã có) chứa bảng tính “Ví công thức - dữ liệu - recipebook.bube-shop.com” và mọi tệp người dùng tải lên (ảnh sản phẩm, ảnh / PDF công thức, tệp đính kèm). Bảng tính có: tab `Công thức` và `Nguyên vật liệu` để xem, tab `_data` là bản đầy đủ app dùng (đừng sửa tay). App chỉ thấy file do chính nó tạo (quyền `drive.file`).

## Thử ở máy

`python3 -m http.server 4377` trong thư mục này rồi mở `http://localhost:4377`. Chưa có Client ID thì có nút “Vào thử” (chỉ hiện ở localhost, không nối Google Sheet).
