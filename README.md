# Tự tay train GPT mini – Hiểu ChatGPT từ con số 0 🇻🇳

Khóa học thực hành **xây dựng mô hình ngôn ngữ lớn (GPT)** từ con số 0 dành riêng cho **người Non-IT** (nhân viên văn phòng, giáo viên, sinh viên các ngành xã hội...). Không đòi hỏi nền tảng lập trình hay toán cao cấp, khóa học dẫn dắt bạn qua các ẩn dụ đời thường để tự tay huấn luyện một mô hình **GPT mini biết làm thơ lục bát theo phong cách Truyện Kiều**.

---

## 🚀 Cách bắt đầu nhanh nhất

1. Mở trực tiếp file **`index.html`** bằng trình duyệt web (Chrome, Edge, Safari...) trên máy tính của bạn.
2. Tại trang chủ `index.html`, bạn có thể truy cập đầy đủ 9 bài học (từ Bài 00 đến Bài 08), bao gồm:
   - **📊 Slide bài giảng tương tác** (`slides/lesson00.html` → `slides/lesson08.html`): Hỗ trợ chế độ **"▶ Xem như video"** tự động đọc thuyết minh tiếng Việt và chuyển trang.
   - **📓 Sổ tay thực hành Google Colab** (`notebooks/*.ipynb`): Chạy code trực tiếp trên đám mây của Google.
   - **📝 Bài tập Quiz ôn tập** (`exercises/lessonXX_quiz.md`): Câu hỏi trắc nghiệm kèm giải thích chi tiết.

---

## ☁️ Hướng dẫn chạy file `.ipynb` trên Google Colab

Bạn không cần cài đặt Python hay bất kỳ phần mềm nào lên máy tính. Chỉ cần một tài khoản Gmail:

1. Truy cập **[colab.research.google.com](https://colab.research.google.com/)**.
2. Chọn menu **Tệp (File)** → **Tải sổ tay lên (Upload notebook)**.
3. Chọn file `.ipynb` tương ứng trong thư mục `notebooks/` của khóa học (bắt đầu từ `notebooks/lesson00_welcome.ipynb`).
4. Trong bài học, bấm nút **▶** ở góc trái mỗi ô code (hoặc nhấn tổ hợp phím `Shift + Enter`) để chạy lần lượt từ trên xuống dưới.

### ⚡ Cách bật GPU T4 miễn phí (Khuyên dùng cho Bài 05 – 08)
Để huấn luyện mạng nơ-ron và GPT mini nhanh gấp hàng chục lần:
1. Trên thanh menu của Google Colab, chọn **Thời gian chạy (Runtime)** → **Thay đổi loại thời gian chạy (Change runtime type)**.
2. Ở mục **Trình tăng tốc phần cứng (Hardware accelerator)**, chọn **T4 GPU**.
3. Bấm **Lưu (Save)**.

> 💡 **Lưu ý:** Mỗi notebook trong khóa học được thiết kế **tự chạy độc lập 100%** (tự động tải dữ liệu Truyện Kiều và khởi tạo môi trường), nên bạn có thể học bất kỳ bài nào mà không sợ mất dữ liệu từ bài trước.

---

## 📚 Danh sách 9 bài học

| Bài | Tiêu đề | Slide | Colab Notebook | Quiz | GPU |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **00** | Chào mừng! AI, ChatGPT & Google Colab | `slides/lesson00.html` | `notebooks/lesson00_welcome.ipynb` | `exercises/lesson00_quiz.md` | Không |
| **01** | Python vừa đủ dùng | `slides/lesson01.html` | `notebooks/lesson01_python_basics.ipynb` | `exercises/lesson01_quiz.md` | Không |
| **02** | Biến chữ thành số (Tokenization) | `slides/lesson02.html` | `notebooks/lesson02_text_to_numbers.ipynb` | `exercises/lesson02_quiz.md` | Không |
| **03** | Mô hình đoán chữ đơn giản nhất: Bigram | `slides/lesson03.html` | `notebooks/lesson03_bigram_counting.ipynb` | `exercises/lesson03_quiz.md` | Không |
| **04** | Máy học như thế nào? (Loss & Gradient Descent) | `slides/lesson04.html` | `notebooks/lesson04_how_machines_learn.ipynb` | `exercises/lesson04_quiz.md` | Không (có thì tốt) |
| **05** | Embedding & Ngữ cảnh | `slides/lesson05.html` | `notebooks/lesson05_embeddings_context.ipynb` | `exercises/lesson05_quiz.md` | Có |
| **06** | Attention – Trái tim của Transformer | `slides/lesson06.html` | `notebooks/lesson06_attention.ipynb` | `exercises/lesson06_quiz.md` | Có |
| **07** | Lắp ráp & Train GPT mini | `slides/lesson07.html` | `notebooks/lesson07_build_gpt_mini.ipynb` | `exercises/lesson07_quiz.md` | **Bắt buộc** |
| **08** | Từ GPT mini đến ChatGPT | `slides/lesson08.html` | `notebooks/lesson08_from_gpt_to_chatgpt.ipynb` | `exercises/lesson08_quiz.md` | Có |

---

## 📁 Cấu trúc thư mục

```text
lear_ai_nlp/
├── index.html                # Trang chủ cổng học tập (mở trực tiếp bằng trình duyệt)
├── README.md                 # Hướng dẫn sử dụng khóa học
├── COURSE_SPEC.md            # Đặc tả thiết kế khóa học
├── data/
│   └── truyen_kieu.txt       # Dữ liệu Truyện Kiều (3.254 câu thơ, chuẩn UTF-8 NFC)
├── slides/                   # Slide bài giảng HTML tương tác (Bài 00 – 08)
│   ├── assets/               # Bộ khung trình chiếu & đọc thuyết minh (engine.css, engine.js)
│   └── lesson00..08.html
├── narration/                # Kịch bản thuyết minh tiếng Việt cho từng slide
│   └── lesson00..08.js
├── notebooks/                # File Jupyter Notebook (.ipynb) để tải lên Google Colab
└── exercises/                # Bài tập trắc nghiệm & tự luận ngắn kèm đáp án
```

Chúc bạn có một hành trình khám phá AI thật vui và thú vị! 🎉
