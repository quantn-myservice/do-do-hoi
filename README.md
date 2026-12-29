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

## Workspace và chia sẻ

- Mỗi người có nhiều **workspace**. Một workspace là một thư mục Drive cùng một bảng tính bên trong, tên dạng “Ví công thức - <tên> - recipebook.bube-shop.com”. Dữ liệu cũ thành workspace đầu tiên “Của tôi” (giữ nguyên thư mục và bảng tính đã có). Khoá OpenRouter vẫn theo thiết bị, không chia sẻ cho thành viên.
- **Mời người cùng dùng**: chủ mở Workspace → Quản lý, nhập email và chọn Xem hoặc Sửa. App chia sẻ thư mục Drive cho email đó (Google gửi thư mời). Chủ đổi vai trò hoặc gỡ thành viên ở cùng hộp. Chủ thấy email các thành viên; người được mời thấy toàn bộ dữ liệu workspace.
- **Tham gia**: người được mời mở Workspace → Tham gia workspace, chọn thư mục được chia sẻ rồi chọn bảng tính trong thư mục đó (bộ chọn của Google). Với quyền `drive.file`, app chỉ mở được tệp người dùng tự chọn, và chọn thư mục không cấp quyền cho tệp bên trong. Ảnh thành viên khác tải lên hiện bằng bản thu nhỏ lưu trong bảng tính; muốn xem ảnh gốc thì chọn thêm ảnh đó (Quản lý → Chọn ảnh gốc để xem).
- **Vai trò**: Chủ làm mọi việc; Sửa như chủ nhưng không quản lý thành viên; Xem chỉ đọc (app khoá mọi thao tác ghi, Drive cũng từ chối ghi). Khi hai người cùng sửa, bản có thời điểm sửa mới hơn thắng và app báo nếu bản của người khác thay thế thay đổi của bạn. Phiên bản ghi người sửa.
- Cấu hình thêm trong `config.js`: `GOOGLE_API_KEY` (khoá API tạo trong Google Cloud, bật Picker API, giới hạn theo domain) và `GOOGLE_APP_ID` (số dự án). Chưa có khoá thì nút Tham gia báo “chưa cấu hình”, các phần khác vẫn chạy.

## Thử ở máy

`python3 -m http.server 4377` trong thư mục này rồi mở `http://localhost:4377`. Chưa có Client ID thì có nút “Vào thử” (chỉ hiện ở localhost, không nối Google Sheet).
