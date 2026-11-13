# Bài tập trắc nghiệm & tự luận – Bài 06: Attention – Trái tim của Transformer 🔦

Hãy thử sức với 5 câu trắc nghiệm và 1 câu tự luận ngắn dưới đây để kiểm tra xem bạn đã nắm vững cơ chế **Attention** chưa nhé!

---

## Phần 1: Câu hỏi trắc nghiệm (5 câu)

### Câu 1: Trong ẩn dụ "thư viện" của cơ chế Self-Attention, bộ ba Query (Q), Key (K), Value (V) tương ứng với những gì?
- **A.** Query = Nội dung sách, Key = Câu hỏi tìm kiếm, Value = Nhãn dán trên gáy sách.
- **B.** Query = Câu hỏi mà chữ hiện tại đang tìm kiếm, Key = Nhãn dán trên gáy sách của các chữ phía trước, Value = Nội dung thông tin bên trong cuốn sách được mở ra.
- **C.** Query = Số thứ tự trang sách, Key = Tên tác giả, Value = Giá tiền cuốn sách.
- **D.** Query = Điểm phạt (loss), Key = Độ dài bước chân (learning rate), Value = Tọa độ chữ.

### Câu 2: Tại sao trong mô hình GPT, chúng ta phải dùng "mặt nạ tam giác dưới" (`torch.tril` kết hợp gán `-inf` vào nửa trên bên phải trước khi qua `softmax`)?
- **A.** Để xóa bớt một nửa dữ liệu giúp máy tính chạy nhanh gấp đôi.
- **B.** Để bắt mô hình chỉ được chú ý vào các chữ hoa.
- **C.** Để chữ ở vị trí hiện tại không được phép "nhìn trộm" các chữ ở tương lai (phần đáp án cần đoán phía sau).
- **D.** Để biến mọi trọng số chú ý thành số âm.

### Câu 3: Sau khi gán giá trị âm vô cùng (`-inf`) vào các vị trí tương lai rồi đưa qua hàm `softmax`, trọng số chú ý tại các vị trí tương lai đó sẽ bằng bao nhiêu?
- **A.** Bằng `0.0` (0% – hoàn toàn không lấy thông tin nào từ tương lai).
- **B.** Bằng `1.0` (100%).
- **C.** Bằng `0.5` (50%).
- **D.** Bằng `-1.0`.

### Câu 4: Tại sao ngoài Token Embedding (tọa độ ý nghĩa của chữ), mô hình dùng Attention bắt buộc phải cộng thêm Positional Embedding (thẻ số thứ tự vị trí ghế ngồi)?
- **A.** Vì Token Embedding chỉ chứa các số nguyên, còn Positional Embedding chứa số thập phân.
- **B.** Vì tự bản thân phép nhân so khớp Query – Key chỉ so sánh nội dung mà không phân biệt được thứ tự đứng trước hay đứng sau của các chữ (nếu không có thẻ vị trí, `"ăn cơm"` và `"cơm ăn"` sẽ bị nhìn như một túi chữ giống hệt nhau).
- **C.** Để tăng gấp đôi kích thước từ điển (`vocab_size`).
- **D.** Để thay thế hoàn toàn cho mặt nạ tam giác.

### Câu 5: Lợi ích chính của `MultiHeadAttention` (nhiều thám tử `Head` hoạt động song song) so với việc chỉ dùng 1 `Head` duy nhất là gì?
- **A.** Giúp mô hình không cần dùng hàm `softmax` nữa.
- **B.** Mỗi "thám tử" (`Head`) có thể tự chuyên môn hóa để chú ý vào một kiểu manh mối khác nhau (người nhìn chữ sát trước để ghép âm tiết, người nhìn khoảng trắng căn nhịp, người nhìn từ khóa ở câu trên), sau đó tổng hợp lại thành bức tranh đầy đủ.
- **C.** Giúp giảm số lượng tham số về 0.
- **D.** Cho phép mô hình nhìn trộm cả những chữ ở tương lai.

---

## Phần 2: Câu hỏi tự luận ngắn (1 câu)

### Câu 6: Khi nhìn vào một Bản đồ nhiệt (Heatmap) Attention của câu thơ *"Trăm năm trong cõi người ta"* (trục dọc là chữ đang đọc tới – Query, trục ngang là chữ phía trước được nhìn lại – Key), làm sao bạn biết tại một bước đọc cụ thể, thám tử Attention đang dồn sự chú ý vào chữ nào nhất? Và tại sao tổng các con số trên cùng một hàng ngang luôn bằng `1.0` (100%)?

---
---

## 💡 Đáp án & Giải thích chi tiết

| Câu | Đáp án đúng | Giải thích ngắn gọn |
| :---: | :---: | :--- |
| **1** | **B** | Chữ hiện tại phát ra **Query (Câu hỏi)**, đem so khớp với **Key (Nhãn gáy sách)** của từng chữ đứng trước. Chữ nào khớp nhiều sẽ có trọng số cao khi lấy **Value (Nội dung)** ra tổng hợp. |
| **2** | **C** | Đó chính là **Causal Masking (Mặt nạ nhân quả)**: khi tập đoán chữ tiếp theo, vị trí thứ $t$ chỉ được nhìn các vị trí $\le t$, giống như làm bài thi phải che phần đáp án phía dưới. |
| **3** | **A** | Hàm `softmax` tính $e^x$ rồi chia cho tổng. Vì $e^{-\infty} = 0$, mọi ô bị gán `-inf` sẽ biến thành **đúng bằng `0.0`** sau khi qua `softmax`. |
| **4** | **B** | Attention tính điểm dựa trên tích vô hướng giữa các véc-tơ mà không phụ thuộc vị trí. Cộng thêm **Positional Embedding** giúp mỗi chữ mang theo "số ghế ngồi" (`0, 1, 2, ...`) để mô hình biết ai đứng gần, ai đứng xa. |
| **5** | **B** | Giống như ban chuyên án có nhiều thám tử: mỗi `Head` có bộ kính lọc $Q, K, V$ riêng nên học được cách soi một mối quan hệ khác nhau trên câu thơ. |

### Gợi ý trả lời Câu 6 (Tự luận ngắn):
- Trên một hàng ngang (ứng với chữ đang đọc tới), **ô nào có màu đậm nhất (giá trị số gần `1.0` nhất)** thì chữ ở cột tương ứng phía dưới chính là nơi thám tử đang dồn sự chú ý nhiều nhất.
- Tổng các con số trên cùng một hàng ngang luôn bằng `1.0` (tức 100%) vì điểm so khớp giữa Query và các Key đã được đi qua hàm **`softmax`** theo chiều ngang (`dim=-1`), biến điểm thô thành một phân phối tỷ lệ phần trăm (tổng 100% ngân sách chú ý chia cho các chữ từ đầu câu đến vị trí hiện tại).
