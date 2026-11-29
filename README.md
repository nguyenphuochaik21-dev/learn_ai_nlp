# Tự tay train GPT mini – Hiểu ChatGPT từ con số 0 🇻🇳

Khóa học thực hành **xây dựng mô hình ngôn ngữ lớn (GPT)** từ con số 0 dành riêng cho **người Non-IT** (nhân viên văn phòng, giáo viên, sinh viên các ngành xã hội...). Không đòi hỏi nền tảng lập trình hay toán cao cấp, khóa học dẫn dắt bạn qua các ẩn dụ đời thường để tự tay huấn luyện một mô hình **GPT mini (1,85 triệu tham số) biết làm thơ lục bát theo phong cách Truyện Kiều** và tinh chỉnh thành trợ lý hỏi đáp **ChatKiều-Mini**.

---

## 🗺️ Sơ đồ tổng thể & Quy trình 4 Chặng tạo GPT mini

Để nhìn bao quát toàn bộ bức tranh trước khi đi vào từng dòng code, bạn có thể xem:
- **Sơ đồ trực quan ngay trên trang chủ [`index.html`](index.html#so-do-tong-the)**
- **Bản vẽ kiến trúc & quy trình Draw.io chi tiết (2 trang)**: [`diagrams/gpt_mini_quy_trinh_tong_the.drawio`](diagrams/gpt_mini_quy_trinh_tong_the.drawio) (mở bằng [app.diagrams.net](https://app.diagrams.net/) hoặc VS Code Draw.io Extension):
  - **Trang 1:** Quy trình 4 Chặng xuyên suốt Bài 00–08 & Thang giảm Loss (`4.84 → 2.27 → 1.98 → 1.85 → 1.48 → 0.35`).
  - **Trang 2:** Giải phẫu bên trong kiến trúc `GPTMini` (Embedding, 4 tầng Transformer Block, Causal Self-Attention 6 Heads, GELU FeedForward, Residual & LayerNorm, vòng lặp "5 dòng vàng PyTorch", `generate_pro` và SFT).

---

## 🚀 Cách bắt đầu nhanh nhất

1. Mở trực tiếp file **`index.html`** bằng trình duyệt web (Chrome, Edge, Safari...) trên máy tính của bạn (chạy offline 100%).
2. Tại trang chủ `index.html`, bạn có thể theo dõi sơ đồ tổng thể 4 chặng và truy cập đầy đủ 9 bài học (từ Bài 00 đến Bài 08), bao gồm:
   - **📊 Slide bài giảng tương tác** (`slides/lesson00.html` → `slides/lesson08.html`): Giải phẫu code từng dòng + chế độ **"▶ Xem như video"** tự động đọc thuyết minh tiếng Việt và chuyển trang.
   - **📓 Sổ tay thực hành Google Colab** (`notebooks/*.ipynb`): Chạy code trực tiếp trên đám mây của Google.
   - **📝 Bài tập Quiz ôn tập** (`exercises/lesson00_quiz.html` → `lesson08_quiz.html`): Câu hỏi trắc nghiệm tương tác kèm giải thích chi tiết.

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

## 📚 Lộ trình 9 bài học theo 4 Chặng

| Chặng | Bài | Tiêu đề | Nội dung mấu chốt | Colab Notebook | GPU |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Dữ liệu & Mã hóa** | **00** | Chào mừng! AI, ChatGPT &amp; Google Colab | Trò chơi đoán chữ, làm quen Colab &amp; đọc Truyện Kiều | `notebooks/lesson00_welcome.ipynb` | Không |
| **1. Dữ liệu & Mã hóa** | **01** | Python vừa đủ dùng | 6 viên gạch Python + bắt bệnh 3 lỗi chữ đỏ | `notebooks/lesson01_python_basics.ipynb` | Không |
| **1. Dữ liệu & Mã hóa** | **02** | Biến chữ thành số (Tokenization) | Unicode NFC, 126 ký tự, `encode/decode`, chia 90/10 &amp; `(x, y)` | `notebooks/lesson02_text_to_numbers.ipynb` | Không |
| **2. Bigram &amp; Học máy** | **03** | Mô hình đoán chữ đơn giản nhất: Bigram | Đếm bảng `N`, Laplace, `P`, Temperature, Loss `~2.27` | `notebooks/lesson03_bigram_counting.ipynb` | Không |
| **2. Bigram &amp; Học máy** | **04** | Máy học như thế nào? (Loss &amp; Gradient Descent) | Tham số, Loss, đạo hàm &amp; "5 dòng vàng PyTorch" (`~2.3`) | `notebooks/lesson04_how_machines_learn.ipynb` | Khuyên (nhẹ) |
| **2. Bigram &amp; Học máy** | **05** | Embedding &amp; Ngữ cảnh | Véc-tơ tọa độ chữ, `block_size=8`, `get_batch` &amp; MLPLM (`~1.98`) | `notebooks/lesson05_embeddings_context.ipynb` | Có |
| **3. Attention &amp; GPTMini** | **06** | Attention – Trái tim của Transformer | Positional Emb, `Q-K-V`, Causal Mask, Multi-Head (`~1.85`) | `notebooks/lesson06_attention.ipynb` | Có |
| **3. Attention &amp; GPTMini** | **07** | Lắp ráp &amp; Train GPT mini | 4×Block (`MHA+GELU+Residual+LN`), `1.85M` params, Loss `~1.48` | `notebooks/lesson07_build_gpt_mini.ipynb` | **Bắt buộc** |
| **4. Thành Trợ lý Chat** | **08** | Từ GPT mini đến ChatGPT | `Temp/Top-k`, BPE, Scaling, **SFT → ChatKiều-Mini**, RLHF, RAG | `notebooks/lesson08_from_gpt_to_chatgpt.ipynb` | Có |

---

## 📁 Cấu trúc thư mục

```text
learn_ai_nlp/
├── index.html                        # Trang chủ cổng học tập + Sơ đồ quy trình trực quan
├── README.md                         # Hướng dẫn sử dụng khóa học
├── COURSE_SPEC.md                    # Đặc tả thiết kế khóa học
├── diagrams/
│   └── gpt_mini_quy_trinh_tong_the.drawio  # Sơ đồ Draw.io chi tiết (2 trang)
├── data/
│   └── truyen_kieu.txt               # Dữ liệu Truyện Kiều (3.254 dòng, 103.920 ký tự NFC, 126 ký tự)
├── slides/                           # Slide bài giảng HTML tương tác (Bài 00 – 08)
│   ├── assets/                       # engine.css, engine.js, course_bundle.js
│   └── lesson00..08.html
├── narration/                        # Kịch bản thuyết minh tiếng Việt cho từng slide
│   └── lesson00..08.js
├── notebooks_src/                    # File nguồn dễ đọc sinh ra các .ipynb
├── notebooks/                        # File Jupyter Notebook (.ipynb) tải lên Google Colab
├── exercises/                        # Bài tập Quiz tương tác (.md & .html)
└── tools/                            # Script build notebook, bundle & kiểm tra đồng bộ
```

Chúc bạn có một hành trình khám phá AI thật vui và thú vị! 🎉
