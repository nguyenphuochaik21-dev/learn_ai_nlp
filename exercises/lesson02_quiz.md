# 📝 Quiz Bài 02 – Biến chữ thành số (Tokenization)

Hãy chọn đáp án đúng nhất cho 5 câu trắc nghiệm dưới đây và trả lời câu hỏi tự luận ngắn ở cuối. Sau khi làm xong, hãy đối chiếu với phần **Đáp án & Giải thích** ở cuối trang nhé!

---

## Phần 1. Trắc nghiệm (5 câu)

### Câu 1. Tại sao chúng ta bắt buộc phải thực hiện bước **Tokenization (biến chữ thành số)** trước khi đưa văn bản vào mô hình AI?
- **A.** Để giấu nội dung văn bản không cho người khác đọc trộm.
- **B.** Vì mạng nơ-ron và máy tính thực chất chỉ có thể thực hiện các phép toán (nhân, cộng...) trên các **con số**, chứ không trực tiếp hiểu mặt chữ.
- **C.** Vì Google Colab cấm lưu trữ chữ tiếng Việt.
- **D.** Để xóa hết các dấu câu trong Truyện Kiều.

### Câu 2. Trong phương pháp Tokenization theo ký tự (**Character-level**) mà ta dùng cho Truyện Kiều, mỗi **token** tương ứng với đơn vị nào?
- **A.** Cả một câu thơ lục bát (6 chữ hoặc 8 chữ).
- **B.** Một từ hoàn chỉnh cách nhau bởi dấu cách.
- **C.** Một ký tự đơn lẻ (một chữ cái, chữ số, dấu câu, khoảng trắng hoặc dấu xuống dòng `\n`).
- **D.** Cả một trang thơ gồm 20 câu.

### Câu 3. Cặp từ điển `stoi` và `itos` cùng hai hàm `encode(s)` và `decode(ids)` đóng vai trò gì?
- **A.** `encode` dùng `stoi` để dịch **chuỗi chữ → dãy số**, còn `decode` dùng `itos` để dịch ngược **dãy số → chuỗi chữ** ban đầu.
- **B.** `encode` dùng để xóa các từ hiếm, còn `decode` dùng để dịch tiếng Việt sang tiếng Anh.
- **C.** Cả hai hàm đều biến chữ thành số nhưng `decode` chạy nhanh hơn.
- **D.** Dùng để kiểm tra chính tả của Nguyễn Du.

### Câu 4. Tại sao ta lại chia dữ liệu Truyện Kiều thành **90% `train_data` (tập huấn luyện)** và **10% `val_data` (tập kiểm tra)** thay vì cho máy học hết 100%?
- **A.** Vì máy tính không đủ bộ nhớ để đọc 100% Truyện Kiều.
- **B.** Vì 10% cuối của Truyện Kiều không hay bằng 90% đầu.
- **C.** Để giấu đi 10% làm "đề thi thật" giúp đánh giá xem máy thực sự học được quy luật ngôn ngữ hay chỉ đang **học vẹt thuộc lòng (overfitting)**.
- **D.** Để giảm kích thước bộ từ vựng `vocab_size`.

### Câu 5. Khi lấy một đoạn dữ liệu đầu vào `x = train_data[:block_size]`, tại sao nhãn mục tiêu `y` (đáp án đúng cần đoán) lại được tạo bằng `y = train_data[1 : block_size + 1]`?
- **A.** Vì dịch sang phải 1 vị trí giúp tại mọi bước `t`, phần tử `y[t]` chính là **ký tự kế tiếp ngay sau** chuỗi ngữ cảnh `x[:t+1]`.
- **B.** Vì vị trí số `0` trong Python luôn bị bỏ trống.
- **C.** Để nhân đôi tất cả các con số trong `x`.
- **D.** Chỉ là chọn ngẫu nhiên, dịch sang phải bao nhiêu vị trí cũng được.

---

## Phần 2. Tự luận ngắn (1 câu)

### Câu 6. Giả sử bộ từ vựng của bạn chỉ được tạo từ câu `"Trăm năm"` nên chỉ biết các ký tự `[' ', 'T', 'm', 'n', 'r', 'ă']`. Điều gì sẽ xảy ra nếu bạn gọi `encode("Trăm năm Kiều")`, và trong NLP hiện tượng này gọi là gì? Làm sao bộ tokenizer theo ký tự trên toàn bộ Truyện Kiều hạn chế được vấn đề này?

---
---

## ✅ Đáp án & Giải thích chi tiết

1. **Đáp án đúng: B**
   - *Giải thích:* Mọi mô hình học sâu (Deep Learning) đều là các hàm toán học khổng lồ tính toán trên các Tensor số. Do đó văn bản phải được ánh xạ thành các mã số nguyên (token IDs) trước khi đi vào mô hình.

2. **Đáp án đúng: C**
   - *Giải thích:* Với Character-level tokenizer, mỗi ký tự độc lập (kể cả dấu cách `' '` và ký tự xuống dòng `'\n'`) là một viên gạch LEGO (1 token) trong bộ từ vựng `vocab_size` ≈ 126 ký tự.

3. **Đáp án đúng: A**
   - *Giải thích:* `stoi` (*string-to-int*) và `itos` (*int-to-string*) là hai bảng tra cứu ngược chiều nhau: trước khi đưa vào mô hình ta dùng `encode` để biến chữ thành số; khi mô hình sinh ra dãy số mới, ta dùng `decode` để đọc được thành chữ tiếng Việt.

4. **Đáp án đúng: C**
   - *Giải thích:* Nếu đánh giá mô hình ngay trên phần dữ liệu nó đã học (`train_data`), ta không biết nó thực sự hiểu quy luật hay chỉ thuộc lòng từng chữ. Tập `val_data` (10% chưa từng được học) đóng vai trò đề thi độc lập để phát hiện hiện tượng học vẹt (*overfitting*).

5. **Đáp án đúng: A**
   - *Giải thích:* Bài toán của mô hình ngôn ngữ là "đoán chữ tiếp theo". Khi `y` là `x` dịch sang phải 1 bước, thì ở vị trí `0`, nhìn `x[0]` máy phải đoán `y[0]` (tức `train_data[1]`); ở vị trí `1`, nhìn `x[0..1]` máy phải đoán `y[1]` (tức `train_data[2]`)... Một đoạn dài `block_size` tạo ra luôn `block_size` bài tập đoán chữ!

6. **Gợi ý trả lời câu tự luận (Câu 6):**
   - Lệnh `encode("Trăm năm Kiều")` sẽ báo lỗi (`KeyError`) vì các ký tự `'K'`, `'i'`, `'ề'`, `'u'` chưa từng xuất hiện trong từ điển `stoi`.
   - Trong NLP, hiện tượng gặp từ/ký tự nằm ngoài từ điển gọi là **OOV (Out-Of-Vocabulary)**.
   - Khi ta quét **toàn bộ 3.254 câu Truyện Kiều** để lập bảng ký tự (`sorted(set(text))`), hầu như toàn bộ các chữ cái có dấu của tiếng Việt đều đã có mặt trong ~126 ký tự, nên có thể mã hóa được gần như mọi câu thơ tiếng Việt.
