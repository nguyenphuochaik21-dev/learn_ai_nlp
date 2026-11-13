# 📝 Quiz Bài 04 – Máy học như thế nào? (Loss & Gradient Descent)

Hãy chọn đáp án đúng nhất cho 5 câu trắc nghiệm dưới đây và trả lời câu hỏi tự luận ngắn ở cuối. Sau khi làm xong, hãy đối chiếu với phần **Đáp án & Giải thích** ở cuối trang nhé!

---

## Phần 1. Trắc nghiệm (5 câu)

### Câu 1. Trong huấn luyện AI, con số **Loss (điểm phạt)** có ý nghĩa gì?
- **A.** Loss càng **cao** nghĩa là mô hình đoán càng giỏi.
- **B.** Loss là "điểm phạt" đo mức độ sai lệch của dự đoán: mô hình đoán càng sai thì Loss càng cao; mô hình trao xác suất càng cao cho đáp án đúng thì **Loss càng nhỏ (tiến dần về 0)**.
- **C.** Loss là số lượng câu thơ bị xóa khỏi bộ dữ liệu.
- **D.** Loss luôn luôn cố định không bao giờ thay đổi trong suốt quá trình học.

### Câu 2. Với bộ từ vựng `vocab_size ≈ 126` ký tự của Truyện Kiều, một mô hình mới khởi tạo (đoán mò hoàn toàn ngẫu nhiên, chia đều xác suất `1/126` cho mọi ký tự) sẽ có điểm phạt Cross-Entropy Loss khoảng bao nhiêu?
- **A.** `0.00`
- **B.** Khoảng `4.84` (tức $-\ln(1/126)$)
- **C.** `126.0`
- **D.** `-100.0`

### Câu 3. Trong ẩn dụ **"Xuống núi trong sương mù"** về thuật toán **Gradient Descent**, hai khái niệm **Gradient** và **Learning rate** lần lượt đóng vai trò gì?
- **A.** Gradient là chiều cao ngọn núi; Learning rate là cân nặng của người leo núi.
- **B.** Gradient là **hướng dốc và độ dốc** dưới chân (cho biết vặn núm theo chiều nào thì Loss giảm); còn Learning rate là **độ dài bước chân** trong mỗi lượt cập nhật.
- **C.** Cả hai đều là số câu thơ trong Truyện Kiều.
- **D.** Gradient là đích đến; Learning rate là thời gian nghỉ ngơi.

### Câu 4. Điều gì thường xảy ra nếu ta đặt **Learning rate (tốc độ học / độ dài bước chân)** quá lớn (ví dụ `lr = 10.0`)?
- **A.** Mô hình luôn luôn học xong ngay sau 1 bước duy nhất với độ chính xác 100%.
- **B.** Bước chân quá dài khiến mô hình **bước hụt văng qua lại hai bên sườn núi**, làm điểm phạt Loss nhảy loạn xạ hoặc tăng vọt thay vì hội tụ về đáy thung lũng.
- **C.** Máy tính sẽ tự động giảm `lr` về `0`.
- **D.** Không ảnh hưởng gì đến quá trình học.

### Câu 5. Trong vòng lặp huấn luyện PyTorch, bộ ba câu lệnh nào thực hiện quy trình: *(1) Xóa độ dốc cũ → (2) Tự động dò hướng dốc → (3) Vặn các núm tham số một bước nhỏ*?
- **A.** `model.encode()` → `model.decode()` → `model.print()`
- **B.** `optimizer.zero_grad()` → `loss.backward()` → `optimizer.step()`
- **C.** `torch.zeros()` → `torch.ones()` → `torch.rand()`
- **D.** `plt.plot()` → `plt.title()` → `plt.show()`

---

## Phần 2. Tự luận ngắn (1 câu)

### Câu 6. Ở cuối Bài 04, mô hình Bigram bằng mạng nơ-ron (sau 3.000 lượt tự học từ bảng số ngẫu nhiên) cho ra kết quả dự đoán giống hệt như bảng đếm thủ công ở Bài 03. Vậy **tại sao ở Bài 04 ta lại mất công dạy máy tự học bằng Gradient Descent thay vì cứ dùng bảng đếm như Bài 03?**

---
---

## ✅ Đáp án & Giải thích chi tiết

1. **Đáp án đúng: B**
   - *Giải thích:* Loss (cụ thể là Cross-Entropy Loss $= -\ln(p_{\text{đúng}})$) phạt nặng khi mô hình trao xác suất thấp cho đáp án đúng. Toàn bộ mục tiêu của quá trình training là điều chỉnh các tham số để **giảm thiểu Loss**.

2. **Đáp án đúng: B**
   - *Giải thích:* Khi đoán mò đều giữa 126 ký tự, xác suất dành cho ký tự đúng là $1/126 \approx 0.0079$. Điểm phạt là $-\ln(1/126) = \ln(126) \approx 4.836$. Nhờ con số chuẩn này, khi bắt đầu train bất kỳ mô hình nào trên Truyện Kiều (từ Bigram đến GPT mini ở Bài 07), thấy Loss ban đầu quanh mức `4.8 – 5.2` là ta biết mô hình được khởi tạo đúng!

3. **Đáp án đúng: B**
   - *Giải thích:* Lệnh `loss.backward()` tính **Gradient** (đạo hàm) cho từng tham số để biết hướng nào làm điểm phạt tăng/giảm; sau đó mô hình bước ngược chiều dốc một đoạn có độ dài tỉ lệ với **Learning rate**.

4. **Đáp án đúng: B**
   - *Giải thích:* Nếu bước chân (`learning_rate`) quá nhỏ thì máy đi rất chậm; nhưng nếu quá lớn thì mỗi bước nhảy sẽ vọt qua đáy thung lũng sang tận sườn dốc đối diện, làm Loss dao động mạnh và không thể ổn định ở điểm thấp nhất.

5. **Đáp án đúng: B**
   - *Giải thích:* Đây là "câu thần chú" 3 bước kinh điển trong mọi chương trình huấn luyện AI bằng PyTorch:
     1. `optimizer.zero_grad(set_to_none=True)`: xóa độ dốc của lượt trước.
     2. `loss.backward()`: lan truyền ngược để tính độ dốc (gradient) cho mọi núm vặn.
     3. `optimizer.step()`: cập nhật (vặn) tất cả các núm theo hướng giảm Loss.

6. **Gợi ý trả lời câu tự luận (Câu 6):**
   - Với trường hợp chỉ nhìn 1 ký tự (Bigram), cả hai cách đều cho ra cùng một đáp án, giúp ta **kiểm chứng rằng phương pháp học bằng Gradient Descent hoạt động hoàn toàn chính xác**.
   - Nhưng điểm mạnh quyết định là: **Bảng đếm không thể mở rộng** khi nhìn lại hàng chục hay hàng trăm ký tự trước đó (vì bùng nổ kích thước ô nhớ), trong khi **vòng lặp tự học bằng Gradient Descent giữ nguyên không đổi**! Từ Bài 05 đến Bài 07, ta dùng đúng quy trình tự học này để huấn luyện mạng Transformer (GPT mini) nhìn lại 128 ký tự cùng lúc.
