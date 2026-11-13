# Bài tập trắc nghiệm & tự luận – Bài 08: Từ GPT mini đến ChatGPT 🤖💬

Chúc mừng bạn đã hoàn thành bài học cuối cùng! Hãy làm bài kiểm tra ngắn dưới đây để tổng kết kiến thức về cách điều khiển mô hình và quy trình biến một mô hình GPT thành ChatGPT nhé!

---

## Phần 1: Câu hỏi trắc nghiệm (5 câu)

### Câu 1: Khi sinh văn bản bằng hàm `generate`, nếu bạn giảm `temperature` xuống rất thấp (ví dụ `temperature = 0.2`), hành vi của mô hình sẽ thay đổi như thế nào?
- **A.** Mô hình trở nên "liều lĩnh", san phẳng xác suất và hay chọn các chữ hiếm gặp, kỳ lạ.
- **B.** Mô hình trở nên "cẩn trọng / an toàn", dồn gần như toàn bộ xác suất vào chữ có điểm cao nhất, nên câu văn ổn định, ít sai chính tả nhưng ít bất ngờ.
- **C.** Mô hình sẽ viết nhanh gấp 5 lần.
- **D.** Mô hình ngừng hoạt động vì nhiệt độ quá lạnh.

### Câu 2: Tham số `top_k = 10` khi bốc thăm chữ tiếp theo có tác dụng gì?
- **A.** Bắt mô hình chỉ được viết câu trả lời dài đúng 10 chữ.
- **B.** Chỉ giữ lại 10 ký tự/từ có điểm số cao nhất để đưa vào vòng quay bốc thăm, loại bỏ toàn bộ các ký tự điểm thấp còn lại nhằm tránh bốc nhầm chữ vô lý.
- **C.** Tăng số tầng (`Block`) của mô hình lên 10 tầng.
- **D.** Nhân điểm phạt (`loss`) lên 10 lần.

### Câu 3: Tại sao khi hỏi mô hình `GPTMini` gốc (mới chỉ train trên thơ Truyện Kiều ở Bài 07) câu *"Hỏi: Thúy Kiều là ai? Đáp: "*, mô hình lại làm thơ tiếp chứ không trả lời câu hỏi?
- **A.** Vì mô hình bị lỗi code ở hàm `forward`.
- **B.** Vì ở giai đoạn Pre-training, mô hình mới chỉ học thói quen "viết tiếp văn bản giống tài liệu gốc (thơ lục bát)" chứ chưa từng được học các mẫu hội thoại `Hỏi → Đáp`.
- **C.** Vì `block_size` quá lớn.
- **D.** Vì trong Truyện Kiều không có nhân vật Thúy Kiều.

### Câu 4: Quy trình 3 giai đoạn chuẩn để biến một mô hình ngôn ngữ từ con số 0 thành trợ lý ChatGPT theo đúng thứ tự là gì?
- **A.** RLHF → SFT → Pre-training.
- **B.** **Pre-training** (đọc cả thư viện để học ngôn ngữ & kiến thức nền) → **SFT / Supervised Fine-Tuning** (học nghề trợ lý qua các cặp mẫu Hỏi – Đáp) → **RLHF** (được người thật chấm điểm, góp ý để trả lời hữu ích và an toàn).
- **C.** Tokenization → Bigram → MLP.
- **D.** Chỉ cần tăng `temperature` lên 2.0 là tự biến thành ChatGPT.

### Câu 5: Hiện tượng "Ảo giác" (Hallucination) của AI – khi ChatGPT hoặc `ChatKiều-Mini` trả lời một thông tin sai sự thật bằng giọng văn rất trôi chảy, tự tin – xuất phát từ nguyên nhân gốc rễ nào?
- **A.** Do AI cố tình nói dối để trêu đùa người dùng.
- **B.** Do bản chất cốt lõi của mô hình vẫn là **đoán và bốc thăm chữ tiếp theo có xác suất hợp lý nhất về mặt ngôn từ**, chứ bản thân mô hình không có khái niệm kiểm chứng "đúng/sai ngoài đời thực".
- **C.** Do màn hình máy tính bị lỗi hiển thị.
- **D.** Do người dùng gõ câu hỏi quá ngắn.

---

## Phần 2: Câu hỏi tự luận ngắn (1 câu)

### Câu 6: Sau khi tự tay chế tạo `GPTMini` và hiểu rõ cơ chế **Attention** (mô hình dựa vào các chữ trong cửa sổ ngữ cảnh phía trước để chọn chữ tiếp theo) cũng như giới hạn **Hallucination**, bạn rút ra được 2–3 bí quyết thực tế nào khi viết câu lệnh (Prompt) giao việc cho ChatGPT trong công việc hằng ngày?

---
---

## 💡 Đáp án & Giải thích chi tiết

| Câu | Đáp án đúng | Giải thích ngắn gọn |
| :---: | :---: | :--- |
| **1** | **B** | Chia `logits` cho một số nhỏ (`0.2`) làm chênh lệch điểm số được phóng đại trước khi qua `softmax`: chữ đứng đầu chiếm gần 100% cơ hội, giúp văn bản rất chuẩn mực và ổn định. |
| **2** | **B** | `top_k = 10` cắt bỏ "cái đuôi dài" gồm hàng trăm chữ có xác suất nhỏ nhưng khác 0, đảm bảo mô hình không bao giờ bốc trúng một ký tự lạc quẻ. |
| **3** | **B** | Mô hình nền (**Base Model** sau Pre-training) chỉ là cỗ máy hoàn thành văn bản (text completion). Muốn nó đóng vai trợ lý trả lời câu hỏi, cần bước **SFT (Supervised Fine-Tuning)** trên dữ liệu hội thoại. |
| **4** | **B** | Đúng theo ẩn dụ xuyên suốt khóa học: **Pre-training** (*đọc cả thư viện*) → **SFT** (*học nghề trợ lý qua mẫu Hỏi – Đáp*) → **RLHF** (*được người thật chấm điểm, góp ý*). |
| **5** | **B** | Khi gặp câu hỏi nằm ngoài kiến thức đã học, vòng quay xác suất của GPT vẫn tiếp tục ghép những từ ngữ "nghe quen tai và đúng ngữ pháp nhất", dẫn đến câu trả lời mượt mà nhưng sai sự thật (**Hallucination**). |

### Gợi ý trả lời Câu 6 (Tự luận ngắn):
Hiểu cách GPT và Attention hoạt động giúp ta dùng ChatGPT hiệu quả hơn hẳn nhờ 3 bí quyết:
1. **Cung cấp đầy đủ ngữ cảnh và dữ liệu thật ngay trong Prompt**: Thay vì bắt AI tự nhớ lại thông tin (dễ gây ảo giác), hãy dán đoạn tài liệu/số liệu cần xử lý vào câu lệnh để các "thám tử Attention" nhìn trực tiếp vào đó mà trích xuất.
2. **Đưa ví dụ mẫu (Few-shot prompting)**: Giống như cách mô hình nhìn các dòng trước để bắt nhịp, nếu bạn cho AI xem 1–2 mẫu `Đầu vào → Đầu ra` mong muốn ngay trong prompt, nó sẽ bắt chước định dạng cực kỳ chính xác.
3. **Yêu cầu suy nghĩ từng bước & luôn kiểm chứng**: Với bài toán phức tạp, hãy bảo AI *"hãy phân tích từng bước trước khi kết luận"* (để các chữ phân tích trở thành ngữ cảnh tốt cho câu kết luận), và luôn tự kiểm tra lại các số liệu/thông tin quan trọng.
