# 📝 Quiz Bài 01 – Python vừa đủ dùng

Hãy chọn đáp án đúng nhất cho 5 câu trắc nghiệm dưới đây và trả lời câu hỏi tự luận ngắn ở cuối. Sau khi làm xong, hãy xem phần **Đáp án & Giải thích** ở cuối trang nhé!

---

## Phần 1. Trắc nghiệm (5 câu)

### Câu 1. Cho biến `cau = "Trăm năm trong cõi người ta"`. Kết quả của `cau[0]` và `cau[:4]` trong Python lần lượt là gì?
- **A.** `'T'` và `'Trăm'`
- **B.** `'r'` và `'Trăm '`
- **C.** `'Trăm'` và `'năm'`
- **D.** Báo lỗi vì không thể dùng dấu ngoặc vuông `[]` với chuỗi chữ.

### Câu 2. Khi bạn chạy lệnh `"Chữ tài chữ mệnh".lower().split()`, kết quả trả về là gì?
- **A.** `"chữ tài chữ mệnh"` (một chuỗi chữ thường).
- **B.** `['chữ', 'tài', 'chữ', 'mệnh']` (một danh sách `list` gồm 4 từ viết thường).
- **C.** `{'chữ': 2, 'tài': 1, 'mệnh': 1}` (một từ điển đếm số lần xuất hiện).
- **D.** `16` (tổng số ký tự của chuỗi).

### Câu 3. Khi nào ta nên dùng kiểu dữ liệu `dict` (từ điển `{khóa: giá_trị}`) thay vì `list` (danh sách `[...]`)?
- **A.** Khi chỉ muốn lưu các con số nguyên từ 1 đến 10 theo thứ tự.
- **B.** Khi cần tra cứu nhanh một thông tin thông qua "tên/nhãn" (ví dụ: tra từ `"người"` xem xuất hiện bao nhiêu lần, hoặc tra ký tự `'a'` xem ứng với mã số mấy).
- **C.** Khi muốn vẽ biểu đồ bằng `matplotlib`.
- **D.** `dict` và `list` hoàn toàn giống hệt nhau, không có gì khác biệt.

### Câu 4. Trong đoạn code đếm từ, dòng lệnh `dem[tu] = dem.get(tu, 0) + 1` có ý nghĩa là gì?
- **A.** Xóa từ `tu` khỏi từ điển `dem`.
- **B.** Đặt số lần xuất hiện của mọi từ trong từ điển bằng `0`.
- **C.** Lấy số lần xuất hiện hiện tại của `tu` trong sổ `dem` (nếu từ đó chưa có trong sổ thì coi là `0`), sau đó cộng thêm `1` và lưu lại.
- **D.** Chỉ đếm những từ có độ dài lớn hơn `1`.

### Câu 5. Tại sao các dòng lệnh nằm bên trong vòng lặp `for` hoặc câu điều kiện `if` trong Python lại phải **thụt lề vào 4 dấu cách**?
- **A.** Chỉ để trang trí cho đẹp mắt, không thụt lề code vẫn chạy bình thường.
- **B.** Vì Python dùng chính độ thụt lề để nhận biết những dòng lệnh nào thuộc về bên trong khối `for` hoặc `if` đó.
- **C.** Để máy tính chạy nhanh hơn.
- **D.** Để biến các dòng đó thành dòng ghi chú (comment).

---

## Phần 2. Tự luận ngắn (1 câu)

### Câu 6. Giả sử bạn có danh sách `cac_tu = ["trăm", "năm", "trong", "cõi", "người", "ta"]`. Hãy viết một dòng **list comprehension** (hoặc vòng lặp `for`) để tạo ra danh sách `do_dai` chứa số ký tự của từng từ trong `cac_tu`, và cho biết kết quả của danh sách `do_dai` là gì.

---
---

## ✅ Đáp án & Giải thích chi tiết

1. **Đáp án đúng: A**
   - *Giải thích:* Python đánh số vị trí bắt đầu từ `0`. Do đó `cau[0]` là ký tự đầu tiên `'T'`, và phép cắt lát `cau[:4]` lấy 4 ký tự đầu tiên (vị trí 0, 1, 2, 3) tức là `'Trăm'`.

2. **Đáp án đúng: B**
   - *Giải thích:* `.lower()` đổi toàn bộ chuỗi thành chữ thường (`"chữ tài chữ mệnh"`), sau đó `.split()` cắt chuỗi theo khoảng trắng thành một danh sách (`list`) gồm 4 từ: `['chữ', 'tài', 'chữ', 'mệnh']`.

3. **Đáp án đúng: B**
   - *Giải thích:* `dict` hoạt động như cuốn từ điển hoặc danh bạ: cho phép tra cứu trực tiếp bằng khóa (`key`) như `dem_tu["người"]` hoặc `stoi["a"]` ngay lập tức mà không cần duyệt qua từng ngăn như `list`.

4. **Đáp án đúng: C**
   - *Giải thích:* Phương thức `dem.get(tu, 0)` kiểm tra xem khóa `tu` đã có trong `dem` chưa: nếu có thì trả về giá trị cũ, nếu chưa có thì trả về giá trị mặc định là `0`. Cộng thêm `1` giúp ta tăng bộ đếm lên 1 một cách ngắn gọn mà không sợ lỗi từ chưa tồn tại.

5. **Đáp án đúng: B**
   - *Giải thích:* Khác với nhiều ngôn ngữ dùng dấu ngoặc nhọn `{...}`, Python bắt buộc dùng **thụt lề (indentation)** để xác định phạm vi của khối lệnh thuộc `for`, `if`, hay `def`. Nếu thụt lề sai, Python sẽ báo lỗi `IndentationError`.

6. **Gợi ý trả lời câu tự luận (Câu 6):**
   - Code viết bằng list comprehension:
     ```python
     do_dai = [len(tu) for tu in cac_tu]
     ```
   - Kết quả của `do_dai` sẽ là: `[4, 3, 5, 3, 5, 2]` (tương ứng độ dài của `"trăm"` là 4, `"năm"` là 3, `"trong"` là 5, `"cõi"` là 3, `"người"` là 5, `"ta"` là 2).
