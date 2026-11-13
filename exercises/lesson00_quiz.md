# 📝 Quiz Bài 00 – Chào mừng! AI, ChatGPT & Google Colab

Hãy chọn đáp án đúng nhất cho 5 câu trắc nghiệm dưới đây và trả lời câu hỏi tự luận ngắn ở cuối. Sau khi làm xong, bạn có thể đối chiếu với phần **Đáp án & Giải thích** ở cuối trang nhé!

---

## Phần 1. Trắc nghiệm (5 câu)

### Câu 1. Mối quan hệ giữa AI, Machine Learning (Học máy), NLP (Xử lý ngôn ngữ tự nhiên) và LLM (Mô hình ngôn ngữ lớn) giống hình ảnh nào nhất?
- **A.** Bốn lĩnh vực hoàn toàn tách biệt, không liên quan đến nhau.
- **B.** Những con búp bê Nga Matryoshka lồng vào nhau: AI ⊃ Machine Learning ⊃ NLP ⊃ LLM.
- **C.** LLM là lĩnh vực rộng nhất, bên trong mới chứa AI và Machine Learning.
- **D.** AI chỉ dùng để chơi cờ, còn ChatGPT không phải là AI.

### Câu 2. Về bản chất cốt lõi, ChatGPT tạo ra câu trả lời dài bằng cách nào?
- **A.** Tìm kiếm nguyên văn câu trả lời có sẵn trên Google rồi chép nguyên xi ra màn hình.
- **B.** Chơi trò "đoán chữ (token) tiếp theo" dựa trên đoạn chữ phía trước, rồi lặp đi lặp lại quá trình đó.
- **C.** Có một nhân viên trực tổng đài gõ câu trả lời phía sau màn hình.
- **D.** Chỉ ghép ngẫu nhiên các từ trong từ điển mà không cần nhìn những chữ đứng trước.

### Câu 3. Khi mở một notebook của khóa học trên Google Colab, vì sao bạn nên vào **File → Save a copy in Drive (Lưu một bản sao vào Drive)**?
- **A.** Vì nếu không lưu bản sao, bạn không thể bấm nút ▶ để chạy code.
- **B.** Để lưu lại các chỉnh sửa và ghi chú của riêng bạn vào Google Drive cá nhân, tránh bị mất khi đóng trình duyệt.
- **C.** Để tự động dịch toàn bộ code Python sang tiếng Việt.
- **D.** Để tăng tốc độ mạng Internet gấp 10 lần.

### Câu 4. Tại sao GPU (card đồ họa) lại giúp huấn luyện các mô hình AI nhanh hơn rất nhiều so với CPU?
- **A.** Vì GPU có dung lượng ổ cứng lớn hơn CPU.
- **B.** Vì GPU giống như "cả nghìn học sinh" có thể thực hiện hàng nghìn phép tính nhân cộng đơn giản **cùng một lúc** (song song).
- **C.** Vì GPU không cần dùng điện khi tính toán.
- **D.** Vì CPU không thể chạy được ngôn ngữ Python.

### Câu 5. Trong trò chơi "đoán chữ tiếp theo" bằng sổ gợi ý (`dict`) ở cuối Bài 00, vì sao câu thơ máy sinh ra đôi khi bị lặp vòng kiểu *"chữ tài chữ tài chữ mệnh..."*?
- **A.** Vì máy tính bị hỏng bộ nhớ.
- **B.** Vì tại mỗi bước, mô hình chỉ nhìn vào **đúng 1 từ vừa nói** để chọn ngẫu nhiên từ tiếp theo, chứ không nhớ cả đoạn câu trước đó.
- **C.** Vì trong Truyện Kiều của Nguyễn Du có câu viết lặp y hệt như vậy.
- **D.** Vì hàm `print()` tự động nhân đôi mọi chữ.

---

## Phần 2. Tự luận ngắn (1 câu)

### Câu 6. Hãy dùng chính lời của bạn (khoảng 2–4 câu) để giải thích cho một người bạn chưa biết gì về công nghệ: *"Khác biệt lớn nhất giữa Lập trình truyền thống và Học máy (Machine Learning) là gì?"* (Gợi ý: nhớ lại ẩn dụ về việc nấu ăn).

---
---

## ✅ Đáp án & Giải thích chi tiết

1. **Đáp án đúng: B**
   - *Giải thích:* AI là khái niệm rộng nhất (máy móc thông minh) → bên trong có **Machine Learning** (máy tự học từ dữ liệu) → bên trong có **NLP** (học máy chuyên xử lý ngôn ngữ) → và **LLM** (như ChatGPT) là các mô hình NLP quy mô rất lớn.

2. **Đáp án đúng: B**
   - *Giải thích:* Giống như bàn phím gợi ý từ trên điện thoại phiên bản siêu cấp, ChatGPT nhìn đoạn văn bản hiện có, dự đoán mảnh chữ (token) hợp lý tiếp theo, nối mảnh đó vào câu rồi lại tiếp tục đoán mảnh kế tiếp.

3. **Đáp án đúng: B**
   - *Giải thích:* Bản gốc của khóa học là bản dùng chung ("chỉ đọc"). Khi bạn chọn *Save a copy in Drive*, Colab tạo một cuốn vở bài tập riêng trong Google Drive của bạn để bạn thoải mái sửa code và lưu lại lâu dài.

4. **Đáp án đúng: B**
   - *Giải thích:* Huấn luyện AI đòi hỏi hàng triệu phép nhân và cộng ma trận lặp đi lặp lại. GPU có hàng nghìn nhân tính toán nhỏ hoạt động song song cùng lúc nên xử lý khối lượng phép tính này nhanh gấp nhiều lần CPU.

5. **Đáp án đúng: B**
   - *Giải thích:* Trong sổ gợi ý của ta, sau `"chữ"` có thể là `"tài"` hoặc `"mệnh"`, và sau `"tài"` lại có `"chữ"`. Vì máy chỉ nhìn 1 từ ngay trước mặt và tung xúc xắc (`random.choice`), nó có thể nhảy qua lại `chữ → tài → chữ → tài` trước khi rẽ sang `"mệnh"`.

6. **Gợi ý trả lời câu tự luận (Câu 6):**
   - **Lập trình truyền thống** giống như đưa cho máy một **công thức nấu ăn chi tiết từng bước** (con người phải tự nghĩ ra mọi quy tắc: bỏ bao nhiêu muối, đun mấy phút).
   - **Học máy (Machine Learning)** giống như **cho máy nếm thử hàng nghìn món ăn ngon (dữ liệu)** để máy tự tìm ra công thức và quy luật mà con người không cần viết sẵn từng luật một.
