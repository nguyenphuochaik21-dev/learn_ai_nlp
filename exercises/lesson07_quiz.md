# Bài tập trắc nghiệm & tự luận – Bài 07: Lắp ráp & Train GPT mini 🏗️✨

Hãy kiểm tra kiến thức của bạn về cấu trúc bên trong của **`GPTMini`** (và các mô hình Transformer nói chung) qua các câu hỏi dưới đây!

---

## Phần 1: Câu hỏi trắc nghiệm (5 câu)

### Câu 1: Một tầng `Block` tiêu chuẩn trong tòa nhà Transformer (`GPTMini`) gồm hai bộ phận xử lý chính nào nối tiếp nhau?
- **A.** `MultiHeadAttention` (họp bàn trao đổi thông tin giữa các chữ) rồi đến `FeedForward` (mỗi vị trí tự suy ngẫm riêng).
- **B.** Hai lớp `Embedding` nối tiếp nhau.
- **C.** Hai hàm `softmax` nối tiếp nhau.
- **D.** Bộ cắt chữ (`encode`) rồi đến bộ ghép chữ (`decode`).

### Câu 2: Kỹ thuật viết code `x = x + self.sa(self.ln1(x))` (cộng kết quả xử lý vào lại chính tín hiệu gốc `x`) được gọi là gì và có tác dụng gì?
- **A.** Gọi là **Dropout**, dùng để xóa bớt thông tin gốc.
- **B.** Gọi là **Residual connection (Đường cao tốc tắt)**, giúp thông tin và đạo hàm (gradient) truyền qua nhiều tầng mà không bị thất lạc hay biến mất.
- **C.** Gọi là **Causal Mask**, dùng để che các chữ tương lai.
- **D.** Gọi là **Tokenization**, dùng để đổi chữ thành số.

### Câu 3: Trong quá trình huấn luyện `GPTMini`, nếu bạn thấy điểm phạt trên tập học (`loss train`) giảm xuống rất thấp (ví dụ `0.5`), nhưng điểm phạt trên tập kiểm tra (`loss val`) lại tăng ngược lên cao (ví dụ `2.3`), đó là hiện tượng gì và thông số nào giúp hạn chế nó?
- **A.** Hiện tượng **Overfitting (Học vẹt thuộc lòng thay vì hiểu)**; có thể hạn chế bằng **Dropout** (ví dụ `dropout = 0.2` – ngẫu nhiên tắt một phần kết nối khi học).
- **B.** Hiện tượng mô hình chưa học gì; cần đặt `learning_rate = 0`.
- **C.** Hiện tượng thiếu chữ trong từ điển; cần xóa bớt Truyện Kiều.
- **D.** Hiện tượng GPU chạy quá nhanh; cần chuyển sang CPU.

### Câu 4: Lớp cuối cùng `self.lm_head = nn.Linear(n_embd, vocab_size)` ở "sân thượng" của tòa nhà `GPTMini` trả ra kết quả gì cho mỗi vị trí chữ?
- **A.** Trả ra ngay một chữ cái duy nhất bằng tiếng Việt.
- **B.** Trả ra một dãy gồm `vocab_size` con số (gọi là `logits` – điểm số dành cho từng ký tự trong cuốn từ điển 126 chữ để chuẩn bị đổi sang xác suất đoán chữ tiếp theo).
- **C.** Trả ra điểm phạt `loss` của cả mô hình.
- **D.** Trả ra bản đồ nhiệt Attention.

### Câu 5: Khi lưu mô hình vào file `gpt_mini_kieu.pt` bằng lệnh `torch.save(...)`, thành phần `"model": model.state_dict()` chứa thứ gì bên trong?
- **A.** Toàn bộ văn bản Truyện Kiều gốc.
- **B.** Toàn bộ các con số "núm vặn" (trọng số / tham số) mà mô hình đã vất vả học được sau hàng nghìn bước huấn luyện.
- **C.** Lịch sử các câu thơ mà người dùng đã gõ vào.
- **D.** Trình duyệt Google Chrome và tài khoản Colab.

---

## Phần 2: Câu hỏi tự luận ngắn (1 câu)

### Câu 6: Trong toàn bộ quá trình huấn luyện `GPTMini` ở Bài 07, chúng ta không hề viết một dòng quy tắc nào dạy máy *"câu 6 chữ phải đi kèm câu 8 chữ"* hay *"đầu câu thơ phải viết hoa"*. Hãy giải thích bằng lời của bạn: tại sao sau khi train xong, `GPTMini` lại tự động sáng tác ra các câu thơ lục bát xuống dòng đúng nhịp 6–8 và viết hoa đầu dòng?

---
---

## 💡 Đáp án & Giải thích chi tiết

| Câu | Đáp án đúng | Giải thích ngắn gọn |
| :---: | :---: | :--- |
| **1** | **A** | Mỗi tầng `Block` gồm 2 nhịp: **Họp bàn (`MultiHeadAttention`)** để gom thông tin từ các chữ đứng trước, rồi **Suy ngẫm riêng (`FeedForward`)** để chế biến thông tin đó. |
| **2** | **B** | Phép cộng `x = x + ...` chính là **Residual connection (Đường cao tốc tắt)**, giữ cho tín hiệu gốc chảy xuyên suốt các tầng mà không bị nghẽn khi xếp chồng nhiều tầng. |
| **3** | **A** | Khi `loss train` thấp mà `loss val` cao, mô hình đã **học thuộc lòng (overfitting)** dữ liệu train. Kỹ thuật **Dropout** buộc mô hình không được ỷ lại vào một vài "núm vặn" cố định nên giúp hiểu quy luật chung tốt hơn. |
| **4** | **B** | `lm_head` chuyển véc-tơ `n_embd` chiều ở tầng cuối thành `vocab_size` điểm số (`logits`), mỗi điểm ứng với một ký tự trong từ điển. |
| **5** | **B** | `model.state_dict()` lưu giá trị của tất cả gần 1,8 triệu "núm vặn" (parameters) đã chỉnh xong. Khi nạp lại cùng với `config` và `chars`, mô hình làm thơ được ngay mà không cần học lại. |

### Gợi ý trả lời Câu 6 (Tự luận ngắn):
Vì nhiệm vụ duy nhất của `GPTMini` là **giảm điểm phạt (loss) khi đoán ký tự tiếp theo** với tầm nhìn `block_size = 128` ký tự (khoảng 4 câu thơ). Trong Truyện Kiều, cứ sau một dòng 6 tiếng (`\n` + 6 từ) thì dòng tiếp theo luôn có 8 tiếng rồi mới đến ký tự xuống dòng `\n`, và ngay sau ký tự `\n` luôn là một chữ cái viết hoa. Nhờ các "thám tử Attention" nhìn lại được vị trí của các dấu `\n` và dấu cách phía trước, mô hình tự phát hiện ra quy luật thống kê này: nếu đã đi qua dòng 6 chữ và đang ở chữ thứ 8 của dòng kế tiếp thì đặt cược cao vào ký tự `\n`; còn nếu ký tự vừa xong là `\n` thì đặt cược cao vào nhóm chữ hoa!
