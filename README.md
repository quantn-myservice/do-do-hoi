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

Mỗi người dùng có **một thư mục gốc** “Ví công thức - recipebook.bube-shop.com” trong Drive (app tự tạo, dùng lại nếu đã có). Mỗi **workspace** là một bảng tính Google Sheet riêng trong thư mục đó, tên “<Tên workspace> - Ví công thức - recipebook.bube-shop.com” (đổi tên workspace thì đổi tên tệp theo). Ảnh sản phẩm, ảnh / PDF công thức và tệp đính kèm của workspace nằm trong một thư mục con “<Tên workspace> - Ví công thức - ảnh” nằm trong thư mục gốc. Bảng tính có tab `Công thức` và `Nguyên vật liệu` để xem, tab `_data` là bản đầy đủ app dùng (đừng sửa tay). App chỉ thấy tệp do chính nó tạo hoặc tệp người dùng chọn (quyền `drive.file`).

## Workspace và chia sẻ

- Dữ liệu cũ thành workspace đầu tiên “Của tôi” (bảng tính cũ “Ví công thức - dữ liệu - …” được đổi tên theo mẫu mới). Khoá OpenRouter vẫn theo thiết bị, không chia sẻ cho thành viên.
- **Mời người cùng dùng**: chủ mở Workspace → Quản lý, nhập email và chọn Xem hoặc Sửa. App KHÔNG chia sẻ thư mục gốc (vì chứa nhiều workspace) mà chia sẻ đúng bảng tính của workspace đó và thư mục ảnh của nó (Google gửi thư mời). Ảnh đã tải lên từ trước được chuyển vào thư mục ảnh của workspace; ảnh tải lên sau tự hưởng quyền của thư mục. Chủ đổi vai trò hoặc gỡ thành viên ở cùng hộp, chủ thấy email các thành viên; người được mời thấy toàn bộ dữ liệu workspace.
- **Tham gia**: người được mời mở Workspace → Tham gia workspace, chọn bảng tính được chia sẻ bằng bộ chọn của Google, rồi (tuỳ chọn) chọn thư mục ảnh của workspace để thêm ảnh. Với quyền `drive.file`, app chỉ mở được tệp người dùng tự chọn, và chọn thư mục không cấp quyền cho tệp bên trong. Vì vậy ảnh hiện bằng bản thu nhỏ lưu trong bảng tính; muốn xem ảnh gốc thì chọn thêm chính các ảnh đó (Quản lý → Chọn ảnh gốc để xem). Ảnh do thành viên khác tải lên chủ cũng chỉ thấy bản thu nhỏ cho đến khi chọn ảnh đó.
- **Vai trò**: Chủ làm mọi việc; Sửa như chủ nhưng không quản lý thành viên; Xem chỉ đọc (app khoá mọi thao tác ghi, Drive cũng từ chối ghi). Khi hai người cùng sửa, bản có thời điểm sửa mới hơn thắng và app báo nếu bản của người khác thay thế thay đổi của bạn. Phiên bản ghi người sửa.
- Cấu hình thêm trong `config.js`: `GOOGLE_API_KEY` (khoá API tạo trong Google Cloud, bật Picker API, giới hạn theo domain) và `GOOGLE_APP_ID` (số dự án). Chưa có khoá thì nút Tham gia báo “chưa cấu hình”, các phần khác vẫn chạy.

## Thử ở máy

`python3 -m http.server 4377` trong thư mục này rồi mở `http://localhost:4377`. Chưa có Client ID thì có nút “Vào thử” (chỉ hiện ở localhost, không nối Google Sheet).
