# WREN STATS — full red, album / EP edition

## Nội dung
- `index.html`: dashboard màu đỏ không mascot và không ảnh nghệ sĩ; thêm thẻ từng album/EP, tracklist có thể mở, lọc album/EP/Tinh Hà Say Hi, tìm kiếm, thống kê stream **chỉ khi có dữ liệu**.
- `data/releases.json`: danh mục các dự án, ngày phát hành, tên bài và liên kết nguồn.
- `data/spotify.json`: số stream mỗi bài. Giá trị `null` nghĩa là chưa có dữ liệu, tuyệt đối không tạo số giả. Trường `streams` phải là số nguyên không âm.
- `netlify/functions/youtube-stats.mjs`: API /api/youtube, nhận YouTube API key từ biến môi trường phía Netlify. Lượt xem chỉ là các VIDEO được cấu hình cụ thể, không phân bổ tổng view full album cho từng track.

## Triển khai Netlify
1. Giải nén ZIP. Đẩy TOÀN BỘ nội dung lên GitHub, giữ đúng `netlify/functions` và `data/`.
2. Trên Netlify, liên kết branch main; thêm biến môi trường `YOUTUBE_API_KEY` trong scope Functions/All.
3. Xem build logs, đảm bảo Function nhận diện; mở `/.netlify/functions/youtube-stats` hoặc `/api/youtube`.
4. Người xem không cần API Key; có thể mất ít phút để website mới lên bản production.

## Nguồn phát hành và giới hạn
- LOI CHOI 11 track: https://www.youtube.com/watch?v=A8C71-mSkAk
- NỔ 12 track: https://www.youtube.com/watch?v=hlf95p9JAGA
- EP Chiều Hôm Ấy Anh Thấy Màu Đỏ 8 track: https://www.youtube.com/watch?v=aJuNOW1KsJU
- Việt Kiều Đi Vào Club 9 bản: https://music.apple.com/us/album/vi%E1%BB%87t-ki%E1%BB%81u-%C4%91i-v%C3%A0o-club/1696240338 (tên từng bản phối chưa được xác minh, cố ý để trống)
- Tinh Hà Say Hi: tuyển các tiết mục Wren tham gia (không phải album cá nhân).

Dữ liệu Spotify phải nhập thực tế và ghi rõ ngày, nguồn. Không cộng trùng một track xuất hiện ở các dự án khác nhau khi xem tổng toàn nghệ sĩ.
