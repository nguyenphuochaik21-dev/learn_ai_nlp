# 📝 Quiz Bài 03 – Mô hình đoán chữ đơn giản nhất: Bigram

Hãy chọn đáp án đúng nhất cho 5 câu trắc nghiệm dưới đây và trả lời câu hỏi tự luận ngắn ở cuối. Sau khi làm xong, hãy đối chiếu với phần **Đáp án & Giải thích** ở cuối trang nhé!

---

## Phần 1. Trắc nghiệm (5 câu)

### Câu 1. Đặc điểm cốt lõi của mô hình **Bigram** là gì?
- **A.** Nhìn lại toàn bộ 100 câu thơ trước đó để đoán chữ tiếp theo.
- **B.** Giống như "người chỉ nhớ được đúng 1 chữ (ký tự) vừa nghe" – chỉ dựa vào ký tự ngay trước mặt để đoán ký tự kế tiếp.
- **C.** Luôn đoán chữ tiếp theo là chữ `'a'` trong mọi trường hợp.
- **D.** Chỉ đếm độ dài của câu thơ chứ không sinh được chữ mới.

### Câu 2. Trong bảng đếm `N` có kích thước `vocab_size × vocab_size`, con số nằm ở ô `N[a, b]` cho ta biết điều gì?
- **A.** Tổng số lần ký tự `a` và ký tự `b` xuất hiện ở bất kỳ đâu trong văn bản.
- **B.** Số lần ký tự có mã `b` xuất hiện **ngay liền sau** ký tự có mã `a` trong tập dữ liệu huấn luyện.
- **C.** Hiệu số giữa mã số `a` và mã số `b`.
- **D.** Độ dài của từ chứa ký tự `a`.

### Câu 3. Làm thế nào để biến một hàng trong bảng đếm `N` thành một hàng trong **bảng xác suất `P`**?
- **A.** Nhân tất cả các ô trong hàng đó với 100.
- **B.** Trừ mỗi ô cho giá trị lớn nhất trong hàng.
- **C.** Chia mỗi ô trong hàng cho **tổng của cả hàng đó** (sau khi đã cộng 1 làm mịn), để tổng xác suất các lựa chọn trên mỗi hàng bằng đúng `1.0` (100%).
- **D.** Đảo ngược thứ tự các con số trong hàng.

### Câu 4. Khi sinh văn bản mới bằng mô hình Bigram, nếu bạn chỉnh thanh trượt **Temperature (nhiệt độ)** xuống rất thấp (ví dụ `0.1` – `0.2`), điều gì sẽ xảy ra?
- **A.** Máy trở nên cực kỳ "an toàn, bảo thủ", hầu như chỉ chọn lặp đi lặp lại những ký tự/từ có xác suất cao nhất.
- **B.** Máy trở nên "liều lĩnh", ghép các chữ cái rất hiếm tạo ra nhiều từ lạ và sai chính tả.
- **C.** Máy tính sẽ mát hơn và chạy nhanh hơn.
- **D.** Mô hình sẽ tự động nhớ được 10 chữ phía trước thay vì 1 chữ.

### Câu 5. Tại sao người ta **không thể** dùng cách lập bảng đếm như Bigram để xây dựng một mô hình nhìn lại ngữ cảnh dài (ví dụ nhìn lại 10 hay 128 ký tự trước đó)?
- **A.** Vì Python không cho phép tạo bảng có nhiều hơn 2 chiều.
- **B.** Vì số ô trong bảng đếm tăng lên theo **cấp số nhân** ($126^{\text{số ký tự}}$): chỉ cần nhìn lại 10 ký tự là số ô cần lưu trữ đã lớn hơn số nguyên tử trong vũ trụ!
- **C.** Vì nhìn lại nhiều ký tự hơn sẽ làm thơ dở hơn.
- **D.** Vì bảng đếm không thể chạy trên CPU.

---

## Phần 2. Tự luận ngắn (1 câu)

### Câu 6. Dù văn bản do mô hình **Bigram ký tự** sinh ra đọc lên chưa có ý nghĩa trọn vẹn, nhưng nếu nhìn kỹ bạn vẫn thấy nó đã "học" được những đặc điểm gì của tiếng Việt và thơ Truyện Kiều? Tại sao câu chữ của nó lại chưa có nghĩa?

---
---

## ✅ Đáp án & Giải thích chi tiết

1. **Đáp án đúng: B**
   - *Giải thích:* Bigram chỉ xét các cặp 2 phần tử liên tiếp `(hiện_tại, tiếp_theo)`. Khi dự đoán, nó chỉ phụ thuộc vào đúng 1 token cuối cùng vừa xuất hiện.

2. **Đáp án đúng: B**
   - *Giải thích:* Hàng `a` biểu diễn ký tự đứng trước, cột `b` biểu diễn ký tự đứng ngay sau. Ví dụ `N[stoi['q'], stoi['u']]` đếm số lần chữ `'u'` đi ngay sau chữ `'q'`.

3. **Đáp án đúng: C**
   - *Giải thích:* Để có phân bố xác suất hợp lệ (mọi lựa chọn cộng lại bằng 100%), ta lấy số lần xuất hiện của từng ký tự tiếp theo chia cho tổng số lần xuất hiện của cả hàng đó: `P = (N + 1).float() / (N + 1).sum(dim=1, keepdim=True)`.

4. **Đáp án đúng: A**
   - *Giải thích:* Temperature điều chỉnh độ nhọn của phân bố xác suất. Khi Temperature nhỏ hơn 1 (như `0.2`), các phương án vốn có xác suất cao sẽ càng vượt trội áp đảo, khiến máy gần như chỉ chọn đi chọn lại vài chữ quen thuộc nhất.

5. **Đáp án đúng: B**
   - *Giải thích:* Với bộ từ vựng 126 ký tự, nhìn lại $k$ ký tự đòi hỏi bảng kích thước $126^{k+1}$. Khi $k=10$, $126^{11} \approx 1.27 \times 10^{23}$ ô – hoàn toàn bất khả thi về bộ nhớ và hầu hết các ô trong bảng sẽ bằng 0 (vì các cụm 10 ký tự đó chưa từng lặp lại y hệt). Đó là lý do ta phải chuyển sang mạng nơ-ron.

6. **Gợi ý trả lời câu tự luận (Câu 6):**
   - **Những gì Bigram ký tự đã học được:** Nó nắm được quy tắc ghép vần/chính tả cơ bản của âm tiết tiếng Việt (như sau `'q'` là `'u'`, sau `'t'` hay là `'h'` hoặc `'r'`, sau phụ âm cuối là khoảng trắng `' '`), biết khoảng cách trung bình giữa các từ và biết tự xuống dòng `\n` giống dáng một bài thơ.
   - **Lý do chưa có nghĩa:** Vì nó chỉ nhớ đúng **1 ký tự vừa viết**, nên khi viết xong dấu cách hoặc chữ cái đầu từ mới, nó hoàn toàn quên mất từ phía trước là gì, dẫn đến các âm tiết và từ ngữ ghép với nhau một cách ngẫu nhiên, rời rạc.
