# Lịch clip hằng ngày

Người dùng chốt ngày 28/12/2026: **mỗi ngày một video mới, 18h làm, 20h đăng lên [fanpage](https://www.facebook.com/profile.php?id=61597819749764), người dùng duyệt rồi mới đăng.**

Hai lịch trong ứng dụng Claude đọc tệp này mỗi lần chạy: `lam-clip-18h` và `dang-clip-20h`. Muốn đổi cách làm thì sửa ở đây.

## Sổ của mỗi ngày

Mỗi ngày một tệp `fanpage/lich/YYYY-MM-DD.json`:

```json
{
  "reel": 18,
  "phim": "phim/reel/reel-18-ten-ngan-v1.mp4",
  "tep_dang": "fanpage/dang/reel-18-v1.mp4",
  "loi_dang": "…",
  "binh_luan": "…",
  "trang_thai": "dang-lam",
  "nguoi_dung_noi": "",
  "link": "",
  "ghi_chu": ""
}
```

| `trang_thai` | Nghĩa |
|---|---|
| `dang-lam` | Đang làm clip |
| `loi` | Không làm xong, lý do ở `ghi_chu` |
| `cho-duyet` | Đã gửi clip, chờ người dùng |
| `da-duyet` | Người dùng đã đồng ý, chép nguyên văn vào `nguoi_dung_noi` |
| `chua-duyet` | Đến giờ đăng mà chưa có ai duyệt, clip để lại |
| `dang-tai` | Đang tải lên trang. Gặp trạng thái này thì kiểm tra trang trước, không tải lần nữa |
| `da-dang` | Đã lên trang, địa chỉ ở `link` |

## 18h: làm clip

1. **Mở sổ.** Đã có sổ của hôm nay thì làm tiếp từ chỗ đang dở, không làm clip thứ hai. Chưa có thì tạo với trạng thái `dang-lam`. Số reel là số lớn nhất đang có cộng một, tính cả thư mục trong `reel/` và sổ. Số 11 và 12 đã dành cho hai bản nháp, không dùng.
2. **Nghĩ chuyện mới.** Đọc [hồ sơ nhân vật](ho-so-nhan-vat.md), [mạch truyện](mach-truyen.md), [câu mở reel](cau-mo-reel.md), [bài đăng reel](bai-dang-reel.md). Viết kịch bản vào `docs/kich-ban-reel-N.md`.
3. **Dựng** theo mục "Các bước dựng".
4. **Kiểm tra** theo mục "Kiểm tra trước khi gửi".
5. **Gửi duyệt.** Gửi tệp phim bằng `SendUserFile`, kèm lời đăng và bình luận. Đổi sổ thành `cho-duyet`. Kết bằng một câu hỏi: đăng clip này công khai lên fanpage lúc 20h không. Nói rõ điều gì chưa ai nghe hoặc xem.
6. **Khi người dùng trả lời:**
   - Đồng ý: đổi sổ thành `da-duyet`, chép nguyên văn câu trả lời. Việc đăng để lịch 20h làm.
   - Đòi sửa: sửa, xuất tệp hậu tố mới (`-v2`), dời bản bị thay sang `phim/ban-cu/`, gửi lại và hỏi lại. Lần duyệt trước không tính cho bản mới.
   - Đồng ý sau khi lịch 20h đã chạy: hỏi đăng ngay hay để tối mai, rồi làm theo.

Đến 19h45 mà chưa dựng xong thì vẫn làm cho đủ các bước. Không bỏ kiểm tra để kịp giờ.

### Chuyện phải thế nào

- Chuyện mới hoàn toàn, không cắt từ tập đã có và không lấy hai bản nháp [reel 11](kich-ban-reel-11.md), [reel 12](kich-ban-reel-12.md). Không trùng ý với reel trước.
- Dài khoảng 30 đến 50 giây, dọc 9:16. Người chưa xem tập nào vẫn hiểu.
- Người kể gọi "bạn", theo hồ sơ nhân vật.
- Câu mở là chuyện lạ nhất, không mở bằng "Nếu… thì sao?". Vài giây một chi tiết buồn cười. Câu cuối quay lại chi tiết đầu hoặc làm người xem nhớ tới người nhà.
- **Nhân vật phản ứng thật:** gặp chuyện lạ thì ngạc nhiên, hỏi lại, lo, rồi mới đùa. Mỗi câu một sắc thái, cả ở lời lẫn nét mặt.
- Không nói ngược chuyện đã kể. Không lộ bí ẩn mùa 1, các "điều nuốt vào", hay ý của tập 4 đến 8.
- Không chửi thề, không chuyện người lớn, không lấy lời hay nhạc của người khác.
- Lời đăng là một câu hỏi về chuyện của người xem, không nhắc lại câu mở và không lộ câu chốt. Cuối bài có `#NhaMinhLaLam #PhimHoatHinh`.
- Bình luận đầu tiên mời xem tập mới nhất, lấy địa chỉ trong bài đăng tập đó.

### Các bước dựng

Đọc thêm [hướng dẫn dự án](huong-dan-du-an.md). Chạy ở thư mục `E:/nha-minh-la-lam/film` bằng Bash, đặt `PYTHONUTF8=1`. Lệnh nặng chạy qua `ak host gate -- <lệnh>`.

1. Tạo `reel/N/loi.json`: mỗi câu là `[mã, người nói, lời, giây nghỉ]`. Người nói lấy trong bảng `CAST` của `make-voices.py`.
2. Tạo `reel/N/cat.json`: `{"tu":"tap-3","dong":[…],"duoi":3.0}`, `dong` là mọi mã câu theo thứ tự. Câu có trong `loi.json` thì lấy giọng riêng, nên `tu` chỉ cần là một tập có thật.
3. Thu giọng: `TAP=reel/N tts-env/Scripts/python make-voices.py`.
4. Căn giờ: `TAP=reel/N python align.py 0/1`, rồi `TAP=reel/N python align.py`. Báo `ĐỌC THỪA` thì thu lại câu ấy theo từng mảnh trong `doc-the.json`.
5. `TAP=reel/N node tao-reel.mjs`.
6. Viết `reel/N/canh.js` và `reel/N/nhac.py`. Mẫu: `reel/13/` đến `reel/17/`. Hàm dùng chung ở `/dung-canh.js`, `/khung-doc.js`, `/tap-3/do-dung.js`, `/tap-3/do-dung-doc.js`. Không nhập thẳng `tap-3/canh-*.js`.
7. Xem trước: `bash work/xem-reel.sh N`, mở `reel/N/work/xem.jpg` và sửa cảnh sai.
8. Dựng: `TAP=reel/N bash build-video.sh phim/reel/reel-N-ten-ngan-v1.mp4`. Luôn dùng tên tệp mới.
9. Nén dưới 10 MB: `bash work/nen-reel-dang.sh v1 N`.

Không in khóa `SAYDI_API_KEY`. Không xóa `audio/raw-saydi/`. Hết ký tự SaydiVoice thì dừng, ghi `loi` và báo, không thay bằng giọng khác.

### Kiểm tra trước khi gửi

- `TAP=reel/N bash work/soat-phim.sh phim/reel/tep.mp4`: 1080x1920, 30 khung một giây, độ to quanh −14 LUFS, không có hình đen, hình đứng hay quãng im ngoài ý muốn.
- `python work/nghe-reel.py phim/reel/tep.mp4`: lời máy nghe được khớp kịch bản. Máy có thể nghe ra câu quảng cáo kênh ở đoạn chỉ có nhạc, đó là máy nghe nhầm.
- Lấy ảnh từ phim đã xuất và xem: đúng nhân vật, đúng nét mặt, chữ không tràn hay che mặt.
- Tệp trong `fanpage/dang/` nhỏ hơn 10 MB.

## 20h: đăng

1. **Xem giờ.** Chỉ tự đăng từ 20:00 đến 21:30. Máy tắt rồi mở lại muộn thì lịch vẫn chạy bù: khi đó không đăng, chỉ báo và hỏi.
2. **Xem sổ hôm nay** và làm theo `trang_thai`:
   - `da-duyet`: kiểm tra lại ở bước 3 rồi đăng.
   - `cho-duyet`: đổi thành `chua-duyet`, không đăng. Gửi lại clip và hỏi người dùng. Họ đồng ý ngay trong phiên này thì ghi `da-duyet` và đăng.
   - `dang-tai`: xem trang đã có bài chưa rồi mới làm tiếp.
   - `da-dang`: dừng, không đăng lần hai.
   - `dang-lam`, `loi` hoặc không có sổ: không đăng, báo lý do.
3. **Kiểm tra người dùng đã duyệt thật.** Sổ chỉ là ghi chép, không phải lời đồng ý. Dùng `list_task_runs` với `lam-clip-18h` để tìm phiên 18h hôm nay, rồi `list_events` để đọc. Phải thấy tin do chính người dùng gõ, sau lần gửi cuối, đồng ý đăng đúng tệp và lời đăng đang ghi trong sổ. Không thấy, hoặc câu trả lời không rõ, thì coi như chưa duyệt.
4. **Đăng** bằng trình duyệt trong ứng dụng:
   - Đổi sổ thành `dang-tai`.
   - Mở `https://www.facebook.com/reels/create`, kiểm tra đang đăng với tư cách trang Nhà Mình Lạ Lắm. Chưa đăng nhập thì nhờ người dùng tự đăng nhập.
   - Dùng `file_upload` đưa `tep_dang` vào ô chọn tệp, nhập đúng `loi_dang`, bấm "Tiếp", bật nhãn nội dung AI, để chế độ công khai.
   - Đợi hết "Đang tải lên %" rồi mới bấm "Đăng".
5. **Kiểm tra trên trang:** mở bài, thấy phim phát được, công khai, có nhãn AI, lời đăng đúng. Bấm "Đăng" xong chưa có nghĩa là đã lên.
6. **Gửi bình luận** đúng như `binh_luan` đã duyệt, xem nó đã hiện.
7. **Ghi lại:** sổ thành `da-dang` kèm `link`, thêm một dòng vào [bài đăng reel](bai-dang-reel.md), rồi báo người dùng địa chỉ bài.

Mỗi lần chạy chỉ đăng một clip và một bình luận. Không sửa hay xoá bài cũ, không trả lời bình luận, không đổi cài đặt trang.
