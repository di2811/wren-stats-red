# WREN STATS — TRIỂN KHAI NETLIFY MỚI TỪ ĐẦU

Website fan-made dành cho Wren Evans. Giao diện **full đỏ**, **không ảnh idol**, **không mascot cáo**. Bao gồm YouTube view và các album/EP/single + tiết mục Tinh Hà Say Hi; Spotify dùng file số liệu được xác minh.

## Quan trọng — KHÔNG dùng Netlify Drop cho bản này

Website có Netlify Function để gọi YouTube Data API. Để dùng đầy đủ, **triển khai từ GitHub bằng Netlify Import an existing project**. Kéo HTML hay ZIP vào Netlify Drop có thể khiến Function không được build và URL `/api/youtube` báo 404.

## CÁCH LÀM ĐƠN GIẢN NHẤT (site mới, giữ nguyên site cũ)

1. Giải nén ZIP, mở thư mục `wren-stats-netlify-moi`. Các tệp `index.html`, `netlify.toml`, `package.json` phải nằm ngay đầu thư mục, cạnh `data` và `netlify`.
2. Truy cập https://github.com/new, tạo repo mới **wren-stats-red**, để `Private` hoặc `Public` (không đưa API Key vào repo). Nhấn `Create repository`.
3. Trong repo, chọn `Add file` → `Upload files`. **Tải toàn bộ nội dung thư mục** lên GitHub, GIỮ ĐÚNG thư mục `netlify/functions/youtube-stats.mjs` và `data/`. Nếu tải bằng web bị mất đường dẫn, dễ nhất dùng GitHub Desktop để commit cả thư mục.
4. Vào https://app.netlify.com/, chọn `Add new project` → `Import an existing project` → `GitHub` → chọn repo `wren-stats-red`.
5. Cấu hình build: `Build command` **để trống**, `Publish directory` **`.`** (dấu chấm), `Functions directory` `netlify/functions` (được netlify.toml thiết lập). Bấm `Deploy`.
6. Trên Netlify, vào site mới → `Project configuration/Settings` → `Environment variables`, thêm `YOUTUBE_API_KEY` = key từ Google Cloud của bạn. Chọn scope **Functions/All scopes**. **Không nhập khóa vào code hoặc gửi cho người khác**.
7. Chạy `Trigger deploy` → `Deploy site` hoặc tạo commit mới để deploy lại nhận biến.
8. Test `https://TEN-SITE.netlify.app/api/youtube`. Nếu thành công trả JSON `"ok":true` cùng danh sách video có lượt xem. Sau đó mở trang chủ: người xem **không cần API Key**.

**Nếu bạn không thấy Functions:** Kiểm tra `netlify/functions/youtube-stats.mjs` trong GitHub đúng đường dẫn; trong Netlify mở log của Production deploy để xem Functions bundling. Phải deploy qua GitHub, không dùng Netlify Drop.

## Về dữ liệu

- YouTube: `netlify/functions/youtube-stats.mjs` dùng key **chỉ ở server**, trả thống kê video qua API; CDN có cache tối đa khoảng 30 phút. Để thêm MV, bổ sung ID video vào `VIDEOS` trong function rồi commit.
- Spotify: Spotify Web API không cung cấp công khai tổng số stream theo ca khúc. Chỉ nhập con số có nguồn xác thực vào `data/spotify.json` và đổi `updatedAt`, `source`; để `null` nếu chưa có. Không dùng số giả.
- Album/EP: danh sách trong `data/releases.json`, sửa theo thông tin phát hành có nguồn. Phần số stream album chỉ cộng các ca khúc đã có số liệu, không được hiểu là tổng stream toàn bộ album khi còn bài chưa có dữ liệu.
- Dữ liệu YouTube lấy từ một số video đã chọn; không có nghĩa tổng view toàn bộ kênh hay tất cả bản đăng lại.

## Kiểm tra API nhanh

- `https://TEN-SITE.netlify.app/api/youtube`: JSON dữ liệu hoặc lỗi rõ ràng.
- Nếu `503 Chưa cấu hình YOUTUBE_API_KEY`: thêm biến và deploy lại.
- Nếu `502 YouTube API ...`: kiểm tra Google Cloud đã bật YouTube Data API v3, giới hạn key phải tương thích với server-side, quota và Video ID.
- Nếu `404`: Function chưa được build, xem mục deploy log và đường dẫn `netlify/functions`.

Trang là fan-made, không phải website chính thức của Wren Evans, YouTube hay Spotify.
