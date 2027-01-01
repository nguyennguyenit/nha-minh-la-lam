# Hướng dẫn dự án

Dự án dựng seri hoạt hình "Nhà Mình Lạ Lắm". Nhân vật vẽ bằng mã, bối cảnh 3D, giọng SaydiVoice, nhạc và tiếng động tự tổng hợp.

## Đọc trước

- [Hồ sơ nhân vật](ho-so-nhan-vat.md): đã chốt, kịch bản phải theo.
- [Mạch truyện](mach-truyen.md): công thức một tập, mùa 1, bí ẩn.
- [Lịch clip hằng ngày](lich-clip-hang-ngay.md): 18h làm video mới, người dùng duyệt, 20h đăng. Sổ mỗi ngày ở `fanpage/lich/`.

## Cái gì ở đâu

| Chỗ | Nội dung |
|---|---|
| `tap-1/`, `tap-2/`, `tap-3/`, `tap-4/` | Mã, lời và giọng của từng tập, xem bảng dưới |
| `reel/1/` đến `reel/27/` | Mã, lời và giọng của từng reel. Thư mục là số reel, reel mới lấy số lớn nhất cộng một. Số 11, 12 để dành cho hai bản nháp |
| `phim/tap/` | Ba tập, bản đang dùng |
| `phim/reel/` | Các reel, bản đang dùng |
| `phim/bia/` | Ảnh bìa của ba tập |
| `phim/ban-cu/` | Những bản phim đã bị thay |
| `stage/` | Hình và bối cảnh dùng chung, xem bảng dưới |
| `work/` | Công cụ còn dùng: xem trước, soát phim, nghe lại, nén |
| `fanpage/` | Ảnh đại diện và ảnh bìa của [fanpage Facebook](https://www.facebook.com/profile.php?id=61597819749764). `dang/` là bản nén đã tải lên, `lich/` là sổ của lịch hằng ngày |
| `docs/`, `plans/reports/` | Tài liệu và báo cáo soát kịch bản |
| `luu-tru/` | Đồ cũ, không lệnh nào còn dùng, xem cuối trang |
| Tệp ở thư mục gốc | Các lệnh chính: `render.mjs`, `build-video.sh`, `make-voices.py`, `align.py`, `tao-reel.mjs`… |

Phim đã xuất:

| Phim | Ghi chú |
|---|---|
| `phim/tap/nha-minh-la-lam-tap-1.mp4` | Dài 10:02 |
| `phim/tap/nha-minh-la-lam-tap-2-v2.mp4` | Dài 9:33, theo [kịch bản viết lại](kich-ban-tap-2-viet-lai.md) |
| `phim/tap/nha-minh-la-lam-tap-3-v2.mp4` | Dài 10:20, theo [kịch bản tập 3](kich-ban-tap-3.md). Khác bản đầu ở chỗ mẹ, bà, bố, cô giáo và Bảo biết ngạc nhiên khi gặp chuyện lạ. Lời đăng ở [bài đăng tập 3](bai-dang-tap-3.md) |
| `phim/tap/nha-minh-la-lam-tap-4-v2.mp4` | Dài 11:40, theo [kịch bản tập 4](kich-ban-tap-4.md), dựng và được duyệt ngày 29/12/2026, chưa đăng. Bản đầu ở `phim/ban-cu/` chỉ khác phần trộn tiếng |
| `phim/reel/reel-1-*` đến `reel-5-*` | Lấy lời từ tập 1, dài 24 đến 35 giây. Reel 1 dùng bản `-v2` |
| `phim/reel/reel-6-*` đến `reel-10-*` | Lấy lời từ tập 2 `-v2`, bản `-v3`, dài 24 đến 43 giây, mở bằng [câu mở mới](cau-mo-reel.md). Hàm khung dọc dùng chung ở `tap-2/do-dung-doc.js` |
| `phim/reel/reel-13-*` đến `reel-17-*` | Lấy lời từ tập 3 `-v2`, bản `-v1`, dài 32 đến 48 giây. Hàm khung dọc dùng chung ở `tap-3/do-dung-doc.js`; dựng cả năm bằng `work/dung-reel-tap-3.sh` |
| `phim/reel/reel-18-ba-mac-ca-v2.mp4` | Chuyện riêng theo [lịch hằng ngày](lich-clip-hang-ngay.md), lời thu mới hoàn toàn, dài 54 giây. [Kịch bản](kich-ban-reel-18.md) |
| `phim/reel/reel-19-*` đến `reel-23-*` | Lấy lời từ tập 4 `-v2`, bản `-v1`, dài 39 đến 50 giây, dựng ngày 29/12/2026, chờ duyệt. Hàm khung dọc dùng chung ở `tap-4/do-dung-doc.js`; dựng bằng `work/dung-reel-tap-4.sh` |
| `phim/reel/reel-24-ong-co-ngu-dau-v2.mp4` | Chuyện riêng theo [lịch hằng ngày](lich-clip-hang-ngay.md), lời thu mới hoàn toàn, dài 54 giây. [Kịch bản](kich-ban-reel-24.md). Có ghế bành và ti vi 3D riêng trong `canh.js` |
| `phim/reel/reel-25-anh-chi-thay-chan-v3.mp4` | Chuyện riêng theo [lịch hằng ngày](lich-clip-hang-ngay.md), lời thu mới hoàn toàn, dài 53 giây. [Kịch bản](kich-ban-reel-25.md). Ba câu hô chung trộn bằng `reel/25/tron-giong.py`; tiếng chặn đỉnh thêm bằng `alimiter` sau `loudnorm` |
| `phim/reel/reel-26-quyet-tam-nam-moi-v3.mp4` | Chuyện riêng theo [lịch hằng ngày](lich-clip-hang-ngay.md), lời thu mới hoàn toàn, dài 57 giây. [Kịch bản](kich-ban-reel-26.md) |
| `phim/reel/reel-27-me-thich-co-ga-v2.mp4` | Chuyện riêng theo [lịch hằng ngày](lich-clip-hang-ngay.md), lời thu mới hoàn toàn, dài 53 giây. [Kịch bản](kich-ban-reel-27.md). Gà, đùi gà, cổ gà vẽ riêng trong `canh.js` |
| `phim/ban-cu/nha-minh-la-lam-tap-2.mp4` | Tập 2 bản đầu, dài 8:46. Mã và giọng ở `luu-tru/ban-luu/luu-tap-2-ban-1/` |
| `phim/ban-cu/nha-minh-la-lam-tap-3.mp4` | Tập 3 bản ngày 26/12/2026, dài 9:41. Mã ở `luu-tru/ban-luu/luu-tap-3-ban-3/`. Bản 8:00 trước nữa ở `tap-3/work/ban-xuat-4.mp4`, mã ở `luu-tru/ban-luu/luu-tap-3-ban-2/` |
| `phim/ban-cu/noi-doi-bay-1-met-tap-dai.mp4` | Tập 1 bản cũ, trước khi có viên gạch hai mặt và cảnh bức tranh. Hai tệp `noi-doi-bay-1-met*` còn lại là bản ngắn thử nghiệm |

Lời đăng và địa chỉ bài của mọi reel ở [bài đăng reel](bai-dang-reel.md).

Trong `stage/`:

| Tệp | Nội dung |
|---|---|
| `characters.js` | Hình mọi nhân vật |
| `props.js` | Đồ vật và con vật |
| `sets.js`, `sets-long.js`, `sets-khach.js`, `sets-dem.js` | Bối cảnh 3D. `sets-khach.js` là phòng khách và nhà chăn, `sets-dem.js` là hành lang đêm có cửa nhà vệ sinh |
| `dung-canh.js` | Hàm dựng cảnh dùng chung |
| `khung-doc.js` | Máy quay, chữ và phụ đề cho khung dọc |

`render.mjs` cho reel mở tệp của tập gốc qua đường dẫn `/tap-N/…`.

Trong mỗi thư mục tập (reel cũng vậy, thêm `cat.json` chọn câu nào vào reel):

| Chỗ | Nội dung |
|---|---|
| `loi.json` | Lời thoại: mã câu, người nói, câu, khoảng nghỉ |
| `doc-the.json` | Cách viết lại vài câu để giọng đọc không đọc sai. Câu cần nghỉ rõ giữa các từ thì viết thành danh sách, ví dụ `["Ông.", 0.38, "Bà."]`: máy thu riêng từng mẩu rồi ghép, số ở giữa là số giây nghỉ |
| `nhip.json` | Những cảnh đọc chậm hơn |
| `canh.js` | Các cảnh quay (tập 1 chia thêm `shots.js` và `shots-long.js`; tập 2 chia theo đoạn thành `canh-1.js` đến `canh-4.js`, phần dùng chung ở `do-dung.js`) |
| `giong.json` | Không bắt buộc. Giọng riêng của tập, dùng khi khác bảng `CAST` trong `make-voices.py`. Tập 3 có `BE`, bạn cùng lớp của Na |
| `cach-doc.json` | Không bắt buộc. Câu nào quát (`quat`), nói to (`to`), nói nhỏ (`nho`), giọng bé tí (`be`). Giọng máy không có nút cảm xúc nên `make-voices.py` xử lý thêm. Dùng từ tập 4 |
| `nhac.py` | Nhạc của tập |
| `audio/raw-saydi/` | Bản thu giọng gốc. **Đừng xóa**, thu lại sẽ tốn ký tự |
| `work/` | Tệp trung gian, dựng lại được |

## Lệnh hay dùng

Chạy trong thư mục có tệp `render.mjs`. Lệnh nào cũng cần biết đang làm tập nào: gõ `$env:TAP='tap-2'` hoặc `$env:TAP='reel/13'` một lần trong PowerShell trước khi chạy.

| Việc | Lệnh |
|---|---|
| Kiểm tra khóa giọng | `tts-env/Scripts/python saydi.py check` |
| Thu giọng, chỉ thu câu mới hoặc đã sửa | `tts-env/Scripts/python make-voices.py` |
| Căn thời gian từng câu | `python align.py 0/1` rồi `python align.py`. Muốn nhanh hơn thì chạy cùng lúc `python align.py 0/2` và `python align.py 1/2` (Python của máy, vì `faster-whisper` cài ở đó, không có trong `tts-env`) |
| Tìm câu bị đọc thừa chữ. Máy của Saydi đôi khi chèn thêm tiếng lạ không có trong lời; bước căn thời gian cũng báo dòng `ĐỌC THỪA`. Gặp thì thu lại câu ấy theo từng mảnh trong `doc-the.json` | `python work/tu-thua.py tap-3`, nghe riêng câu ngờ bằng `python work/nghe-cau.py tap-3 M18` |
| Xem trước mọi cảnh (30 cảnh một tờ ảnh) | `bash work/xem-canh.sh`, ảnh nằm ở `tap-2/work/to-0.jpg` trở đi |
| Xem lại vài cảnh theo số thứ tự | `bash work/xem-lai.sh ra.jpg "3 17 40"` |
| Dựng cả phim ra tệp mới | `bash build-video.sh phim/tap/ten-tep-moi.mp4` (reel thì ghi vào `phim/reel/`) |
| Nghe riêng vài câu bị ngờ là đọc sai | `python work/nghe-rieng.py L7 W10` |
| Chỉ dựng lại đoạn cuối phim từ một khung hình (30 khung một giây) | `bash work/thay-doan-cuoi.sh 15255 15779 phim/tap/ten-tep-moi.mp4` (khung bắt đầu, tổng số khung) |
| Soát phim đã xuất: hình đen, hình đứng, độ to | `bash work/soat-phim.sh phim/tap/ten-phim.mp4` |
| Làm reel từ một tập | Đặt `$env:TAP='reel/1'`, chạy `node tao-reel.mjs` để lấy lời đã thu, viết `canh.js` và `nhac.py`, rồi dựng như một tập. Reel cần câu thu riêng thì viết câu đó vào `loi.json` của reel (mã không trùng với tập), chạy `make-voices.py`, `align.py 0/1`, `align.py`, thêm mã vào `cat.json` rồi mới chạy `tao-reel.mjs` |
| Xem trước mọi cảnh của nhiều reel | `bash work/xem-reel.sh 6 7 8`, ảnh ở `reel/N/work/xem.jpg` |
| Xem thử vài khung hình | `node render.mjs times anh.jpg 5,20,33 3 640` (giây, số cột, bề rộng) |
| Chia tờ ảnh xem trước thành ảnh nhỏ | `python work/chia-to.py 0 1` |
| Lấy khung hình từ phim đã xuất | `python work/soi-phim.py phim/tap/ten-phim.mp4 tap-3/work/soi "12 40.5 90"` |
| Tạo lại bản kịch bản dễ đọc | `python work/tao-kich-ban.py tap-2` |
| Vẽ lại ảnh fanpage | `node cast-sheet.mjs fanpage/anh-bia.png cover` (hoặc `fanpage/anh-dai-dien.png avatar`) |
| Vẽ lại hình nhân vật | `node cast-sheet.mjs docs/nhan-vat-chinh.png` (thêm `extra`, `ban` hoặc `ngoai` cho ba hình kia) |

Mảnh lời quá ngắn như "Cạch!" hay bị máy đọc chèn thêm tiếng lạ. Thu thử nhiều cách viết bằng `tts-env/Scripts/python work/thu-manh.py N "Quả đầu."`, đo bằng `work/do-manh.py`, rồi chép bản sạch đè lên mảnh trong `audio/raw-saydi/`.

Chỉ cần sửa vài cảnh mà không đổi lời thì xuất lại riêng đoạn đó: `TAP=tap-3 node render.mjs video x 30 1 174.1 va- 181.5` (từ giây 174,1 đến 181,5, ra `tap-3/work/va-0.mp4`), rồi chồng đoạn này lên phim bằng ffmpeg `overlay`. Hình minh họa phẳng nằm lâu hơn 1,2 giây nên bọc bằng `tien(...)` trong `tap-3/do-dung.js` để máy đẩy chậm, không bị đứng hình.

Tập 4 cần giữ khoảng cách to nhỏ giữa câu quát và câu thì thầm, nên phần tiếng tăng đều một mức rồi chặn đỉnh, không dùng `loudnorm`: chạy `build-video.sh` như thường, rồi ghép lại `tap-4/work/mix.wav` vào phim (giữ hình bằng `-c:v copy`) với `-af "volume=2.8dB,alimiter=limit=0.86:attack=3:release=60:level=disabled"`.

Luôn ghi tên tệp mới khi dựng phim. Lệnh sẽ dừng nếu tệp đã có, để không đè lên phim cũ. Có bản mới rồi thì dời bản bị thay sang `phim/ban-cu/`.

Khóa SaydiVoice nằm trong biến `SAYDI_API_KEY` của Windows, không nằm trong dự án. Sang máy khác phải nhập lại bằng `tts-env/Scripts/python saydi.py key`.

Nếu chuyển sang máy khác, cài lại Node, Python, FFmpeg, Chrome, chạy `npm install` và tạo lại `tts-env`.

## Trong `luu-tru/`

| Chỗ | Nội dung |
|---|---|
| `ban-luu/` | Mã, lời, giọng và tài liệu của các bản trước |
| `script-mot-lan/` | Script đã chạy xong việc của nó. Đường dẫn bên trong theo cấu trúc cũ, không chạy lại được ngay |
| `tep-nhap/` | Ảnh xem thử, nhật ký, mẩu phim và âm thanh thử |
| `truoc-sap-xep-2026-12-28/` | Script và tài liệu trước lần sắp xếp thư mục ngày 28/12/2026. `so-doi-cho.json` ghi từng cặp chỗ cũ, chỗ mới, để dời ngược lại khi cần |

## Bản lưu trên GitHub

Repo riêng tư: https://github.com/nguyennguyenit/nha-minh-la-lam, nhánh `main`. Có mã, lời thoại, tài liệu, ảnh và giọng thu gốc.

**Không có trên GitHub**, chỉ nằm ở máy này: phim đã xuất, bản nén đã đăng, `luu-tru/` và các tệp trung gian. Danh sách đầy đủ ở `.gitignore`. Phim cần sao lưu riêng.

Repo không tự cập nhật. Sửa xong thì chạy lần lượt `git add -A`, `git commit -m "…"`, `git push`.

## Việc còn lại

- [Câu mở mới](cau-mo-reel.md) cho reel 1 đến 5: mới viết, chưa thu giọng và dựng lại. Reel 6 đến 10 đã có bản `-v3`, đã đăng 26/12/2026.
- Tập 4: [kịch bản](kich-ban-tap-4.md) đã duyệt ngày 28/12/2026, phim được duyệt ngày 29/12/2026, chưa đăng, chưa có lời đăng.
- Reel 19 đến 23 từ tập 4: đã dựng, chờ duyệt, lời đăng ở [bài đăng reel](bai-dang-reel.md).
- Tập 5 đến tập 8: mới có ý tưởng trong [mạch truyện](mach-truyen.md), chưa viết kịch bản.
