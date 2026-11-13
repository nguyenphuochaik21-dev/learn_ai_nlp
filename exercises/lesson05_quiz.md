# Bài tập trắc nghiệm & tự luận – Bài 05: Embedding & Ngữ cảnh 🗺️

Hãy tự trả lời các câu hỏi dưới đây trước khi kéo xuống phần **Đáp án & Giải thích** ở cuối trang nhé!

---

## Phần 1: Câu hỏi trắc nghiệm (5 câu)

### Câu 1: Trong mô hình ngôn ngữ, "Embedding (véc-tơ nhúng)" của một ký tự hoặc từ có thể được hiểu theo ẩn dụ nào sau đây?
- **A.** Số thứ tự xuất hiện của chữ đó trong câu thơ.
- **B.** Tọa độ của chữ đó trên một "bản đồ ý nghĩa" nhiều chiều (hoặc thẻ căn cước nhiều chiều).
- **C.** Số lần chữ đó xuất hiện trong toàn bộ Truyện Kiều.
- **D.** Điểm phạt khi mô hình đoán sai chữ đó.

### Câu 2: Sau khi huấn luyện mô hình có Embedding 2 chiều trên Truyện Kiều, hiện tượng gì xảy ra trên bản đồ chữ cái?
- **A.** Các chữ cái vẫn nằm ngẫu nhiên lộn xộn như lúc chưa học.
- **B.** Tất cả 126 ký tự chụm lại thành một điểm duy nhất ở gốc tọa độ.
- **C.** Các chữ có vai trò tương tự nhau (như nhóm nguyên âm, nhóm phụ âm, nhóm dấu câu, nhóm chữ hoa) tự động dịch chuyển về gần nhau thành từng cụm.
- **D.** Các chữ được xếp thành một hàng thẳng theo thứ tự bảng chữ cái A, Ă, Â, B, C…

### Câu 3: Tham số `block_size = 8` (độ dài ngữ cảnh / context window) có ý nghĩa gì?
- **A.** Mô hình chỉ được phép học tối đa 8 câu thơ trong Truyện Kiều.
- **B.** Số chữ phía trước tối đa mà mô hình được phép nhìn lại (như đọc qua một khe giấy hở 8 chữ) để đoán chữ tiếp theo.
- **C.** Mỗi chữ cái được biểu diễn bằng một tọa độ gồm 8 con số.
- **D.** Mô hình sẽ sinh ra đúng 8 chữ rồi dừng lại.

### Câu 4: Từ một đoạn văn bản dài 9 ký tự liên tiếp (với `block_size = 8`), hàm cắt dữ liệu tạo ra được bao nhiêu câu đố `(ngữ cảnh → chữ tiếp theo)` cho mô hình học?
- **A.** 1 câu đố duy nhất (nhìn 8 chữ đầu, đoán chữ thứ 9).
- **B.** 2 câu đố.
- **C.** 8 câu đố (ngữ cảnh dài dần từ 1 chữ, 2 chữ… cho đến 8 chữ).
- **D.** 9 câu đố.

### Câu 5: Tại sao mô hình MLP (nối cứng các embedding trong cửa sổ `block_size` rồi đưa qua mạng nơ-ron) lại gặp giới hạn khi ta muốn nhìn ngữ cảnh thật dài (ví dụ 128 chữ)?
- **A.** Vì số tham số ở lớp đầu tiên phình to theo `block_size`, và mô hình xử lý từng vị trí một cách cứng nhắc, không biết linh hoạt chọn lọc chữ quan trọng ở xa.
- **B.** Vì máy tính không thể lưu trữ được một đoạn văn dài 128 chữ.
- **C.** Vì Truyện Kiều không có đoạn nào dài tới 128 chữ.
- **D.** Vì hàm `softmax` chỉ tính được tối đa 8 chữ.

---

## Phần 2: Câu hỏi tự luận ngắn (1 câu)

### Câu 6: Trong bài học, chúng ta không ai lập trình dạy máy rằng *"a, á, à, ả là nguyên âm"* hay *"dấu phẩy, dấu chấm là dấu câu"*. Vậy dựa vào đâu mà trong quá trình học đoán chữ tiếp theo, máy lại tự xếp các nguyên âm nằm gần nhau trên bản đồ Embedding?

---
---

## 💡 Đáp án & Giải thích chi tiết

| Câu | Đáp án đúng | Giải thích ngắn gọn |
| :---: | :---: | :--- |
| **1** | **B** | Embedding biến mỗi chữ thành một dãy số đóng vai trò như **tọa độ trên bản đồ ý nghĩa** (hoặc thẻ căn cước nhiều chiều), nơi khoảng cách phản ánh sự tương đồng về ngữ pháp/ngữ nghĩa. |
| **2** | **C** | Dù khởi đầu ngẫu nhiên, sau khi học, các nhóm ký tự "cư xử giống nhau" (nguyên âm, phụ âm, chữ hoa đầu câu, dấu câu) tự gom lại thành từng vùng rõ rệt. |
| **3** | **B** | `block_size` (context window) là độ rộng của "khe giấy" – số lượng ký tự tối đa phía trước mà mô hình nhìn lại ở mỗi bước dự đoán. |
| **4** | **C** | Một chuỗi 9 chữ (ví dụ `"Trăm năm "`) chứa sẵn **8 câu đố**: nhìn `"T"` đoán `"r"`, nhìn `"Tr"` đoán `"ă"`, …, nhìn `"Trăm năm"` đoán `" "`. Nhờ vậy mô hình quen với mọi độ dài ngữ cảnh từ 1 đến `block_size`. |
| **5** | **A** | MLP nối thẳng `block_size × n_embd` con số vào lớp Linear nên cửa sổ càng dài, số tham số càng phình to và mỗi khoảng cách vị trí bị gán một bộ trọng số cứng nhắc. Đó là lý do bài 06 cần **Attention**. |

### Gợi ý trả lời Câu 6 (Tự luận ngắn):
Máy xếp hai chữ gần nhau trên bản đồ Embedding vì chúng **thường xuyên xuất hiện trong những hoàn cảnh (ngữ cảnh) giống nhau** và có thể thay thế vị trí cho nhau trong âm tiết tiếng Việt. Ví dụ, đứng sau phụ âm `"nh"` hoặc `"tr"`, các nguyên âm `"a"`, `"á"`, `"à"`, `"o"`, `"ơ"` đều hay xuất hiện và đằng sau chúng thường là phụ âm cuối hoặc dấu cách. Để giảm điểm phạt (loss) hiệu quả nhất, mạng nơ-ron tự động kéo tọa độ của các chữ có "hàng xóm giống nhau" lại gần nhau để dùng chung cách suy luận.
