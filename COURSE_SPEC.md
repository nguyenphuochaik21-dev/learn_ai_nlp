# COURSE_SPEC – Nguồn chân lý cho toàn bộ khóa học

> Mọi sub-agent PHẢI đọc kỹ file này trước khi làm. Nếu có mâu thuẫn, file này thắng.

## 0. Tên & định vị
- Tên khóa học: **"Tự tay train GPT mini – Hiểu ChatGPT từ con số 0"**
- Người học: **người non-IT** (nhân viên văn phòng, sinh viên ngành xã hội, giáo viên…), chưa từng lập trình, toán chỉ ở mức phổ thông.
- Ngôn ngữ: **tiếng Việt**. Thuật ngữ kỹ thuật giữ tiếng Anh, lần đầu xuất hiện phải giải thích: ví dụ "token (mảnh chữ)".
- Giọng văn: thân thiện, xưng "mình – bạn", câu ngắn, ẩn dụ đời thường, khích lệ. Không dọa bằng công thức; công thức (nếu có) để trong mục "🔍 Dành cho bạn tò mò" có thể bỏ qua.
- Môi trường: **Google Colab**. Mỗi notebook **tự chạy độc lập** (Colab reset session) – không phụ thuộc biến của notebook khác.
- Dữ liệu chính: **Truyện Kiều** (3254 câu, ~104k ký tự, ~126 ký tự khác nhau). Mục tiêu cuối: GPT mini "làm thơ lục bát giọng Nguyễn Du".

## 1. Cấu trúc thư mục & quyền sở hữu (KHÔNG ghi vào thư mục của agent khác)
```
lear_ai_nlp/
├── COURSE_SPEC.md            # Lead
├── data/truyen_kieu.txt      # Lead (đã có, UTF-8 NFC, 3254 dòng, mỗi dòng 1 câu thơ)
├── tools/build_notebooks.js  # Lead (đã có)
├── notebooks_src/            # A: lesson00..04 | B: lesson05..08
├── notebooks/                # file .ipynb build ra (mỗi agent chỉ build bài của mình)
├── exercises/                # A: lesson00..04 | B: lesson05..08  (quiz + đáp án .md)
├── slides/assets/            # C1: engine.css, engine.js
├── slides/lessonXX.html      # C1: 00..03 | C2: 04..08
├── narration/lessonXX.js     # C1: 00..03 | C2: 04..08
├── video/make_videos.ipynb   # D
├── index.html, README.md     # D
└── QA_REPORT.md              # QA
```

## 2. Danh sách bài (tên file cố định)
| # | slug | Tiêu đề | GPU |
|---|---|---|---|
| 00 | lesson00_welcome | Chào mừng! AI, ChatGPT & Google Colab | không |
| 01 | lesson01_python_basics | Python vừa đủ dùng | không |
| 02 | lesson02_text_to_numbers | Biến chữ thành số (Tokenization) | không |
| 03 | lesson03_bigram_counting | Mô hình đoán chữ đơn giản nhất: Bigram | không |
| 04 | lesson04_how_machines_learn | Máy học như thế nào? (Loss & Gradient Descent) | không (có thì tốt) |
| 05 | lesson05_embeddings_context | Embedding & Ngữ cảnh | có |
| 06 | lesson06_attention | Attention – Trái tim của Transformer | có |
| 07 | lesson07_build_gpt_mini | Lắp ráp & train GPT mini | **có** |
| 08 | lesson08_from_gpt_to_chatgpt | Từ GPT mini đến ChatGPT | có |

Notebook: `notebooks_src/<slug>.nb.txt` → build → `notebooks/<slug>.ipynb`.
Slide: `slides/lessonXX.html`; Narration: `narration/lessonXX.js`; Quiz: `exercises/lessonXX_quiz.md`.

## 3. Ẩn dụ chuẩn (dùng thống nhất ở notebook, slide, thuyết minh)
| Khái niệm | Ẩn dụ |
|---|---|
| Mô hình ngôn ngữ | "Trò chơi đoán chữ tiếp theo" / "bàn phím gợi ý từ trên điện thoại, phiên bản siêu cấp" |
| Token / tokenization | "Cắt câu thành từng mảnh LEGO, mỗi mảnh có một số hiệu" |
| Từ vựng (vocab) | "Cuốn từ điển đánh số" |
| Bigram | "Người chỉ nhớ được 1 chữ vừa nghe" |
| Tham số (parameters) | "Hàng triệu núm vặn trên bàn điều chỉnh âm thanh" |
| Loss | "Điểm phạt – đoán sai càng nhiều, điểm phạt càng cao" |
| Gradient descent | "Xuống núi trong sương mù: dò dốc dưới chân rồi bước một bước nhỏ" |
| Learning rate | "Độ dài bước chân" |
| Epoch/iteration | "Một lượt luyện tập" |
| Embedding | "Tọa độ của từ trên bản đồ ý nghĩa" / "thẻ căn cước nhiều chiều" |
| Context window (block_size) | "Số chữ phía trước mà mô hình được phép nhìn lại" |
| Attention | "Đọc đến chữ này, mình nên chú ý vào những chữ nào phía trước?" – Query = câu hỏi, Key = nhãn trên gáy sách, Value = nội dung sách (thư viện) |
| Masking (causal) | "Không được nhìn trộm tương lai – như làm bài thi che phần đáp án" |
| Multi-head | "Nhiều thám tử, mỗi người để ý một manh mối khác nhau" |
| Transformer block | "Một tầng trong tòa nhà: họp bàn (attention) rồi suy ngẫm riêng (feed-forward)" |
| Residual | "Đường cao tốc tắt giúp thông tin không bị thất lạc" |
| Temperature | "Độ liều lĩnh/sáng tạo khi chọn chữ" |
| Overfitting | "Học vẹt thuộc lòng thay vì hiểu" |
| Pre-training → Fine-tuning → RLHF | "Đọc cả thư viện → học nghề trợ lý → được người thật chấm điểm, góp ý" |

## 4. Quy ước notebook
- Định dạng nguồn: xem đầu `tools/build_notebooks.js` (`%% meta {...}`, `%% md`, `%% code`). Build: `node tools/build_notebooks.js lesson0X`.
- Cấu trúc mỗi notebook:
  1. Tiêu đề + "🎯 Mục tiêu bài học" (3–5 gạch đầu dòng) + "⏱ Thời gian: ~xx phút".
  2. "🧭 Cách dùng notebook": bấm ▶ bên trái mỗi ô code (hoặc Shift+Enter), chạy lần lượt từ trên xuống.
  3. Các phần nội dung: mỗi phần = markdown giải thích (ẩn dụ trước) → code ngắn (≤ 25 dòng/cell, có comment tiếng Việt từng ý) → markdown "👀 Bạn vừa thấy gì?" giải thích kết quả.
  4. Ô "🧪 Thử nghiệm" dùng **Colab Forms** (`# @param`) để người học chỉnh số mà không sửa code, ví dụ: `temperature = 0.8  # @param {type:"slider", min:0.1, max:2.0, step:0.1}`.
  5. "🛠 Dự án nhỏ" của bài.
  6. "✅ Tóm tắt" + "➡️ Bài tiếp theo".
- Biểu tượng hộp thoại thống nhất: `> 💡 **Ẩn dụ:**`, `> ⚠️ **Lưu ý:**`, `> 🔍 **Dành cho bạn tò mò:**` (có thể bỏ qua), `> 🏋️ **Bài tập:**`.
- Code phải chạy trên Colab mặc định (Python 3.10+, có sẵn torch, numpy, matplotlib). Không `pip install` thứ không cần. Chỉ dùng tiếng Việt trong comment/print; tên biến tiếng Anh ngắn gọn.
- Biểu đồ matplotlib: tiêu đề tiếng Việt (font mặc định của Colab hiển thị được tiếng Việt có dấu).
- Seed cố định `torch.manual_seed(1337)` để kết quả lặp lại được.
- Code phải ĐÚNG – hãy tự "chạy trong đầu" kỹ: shape tensor, import, tên biến. Không có Python tại máy để test.

### 4.1. Cell tải dữ liệu chuẩn (dùng NGUYÊN VĂN từ bài 02 trở đi)
```python
# 📥 Tải Truyện Kiều về máy Colab (chỉ mất vài giây)
import urllib.request, re, unicodedata, os

URLS = [
    "https://raw.githubusercontent.com/tiepvupsu/ebookMLCB/master/Chapters/01_Overview/11_featureengineering/TruyenKieu.txt",
    "https://raw.githubusercontent.com/duyet/truyenkieu-word2vec/master/truyen_kieu_data.txt",
]

def load_truyen_kieu():
    if os.path.exists("truyen_kieu.txt"):              # nếu bạn đã tự tải file lên Colab
        raw = open("truyen_kieu.txt", encoding="utf-8").read()
    else:
        raw = None
        for url in URLS:
            try:
                raw = urllib.request.urlopen(url, timeout=20).read().decode("utf-8")
                break
            except Exception as e:
                print("⚠️ Không tải được từ", url, "→ thử nguồn khác...")
        if raw is None:
            raise RuntimeError("Không tải được dữ liệu. Hãy tải file data/truyen_kieu.txt của khóa học lên Colab (biểu tượng 📁 bên trái).")
    raw = unicodedata.normalize("NFC", raw.replace("\ufeff", ""))
    lines = [re.sub(r"^\d+\.\.\s*", "", l).strip() for l in raw.splitlines()]
    return "\n".join(l for l in lines if l) + "\n"

text = load_truyen_kieu()
print(f"✅ Đã tải {len(text):,} ký tự, {text.count(chr(10)):,} câu thơ")
print(text[:200])
```

### 4.2. Tokenizer chuẩn (character-level)
```python
chars = sorted(set(text))
vocab_size = len(chars)
stoi = {ch: i for i, ch in enumerate(chars)}   # chữ -> số
itos = {i: ch for i, ch in enumerate(chars)}   # số -> chữ
encode = lambda s: [stoi[c] for c in s]
decode = lambda ids: "".join(itos[i] for i in ids)
```
Chia dữ liệu: `data = torch.tensor(encode(text), dtype=torch.long)`; `n = int(0.9*len(data))`; `train_data, val_data = data[:n], data[n:]`.

### 4.3. Hàm lấy batch chuẩn (bài 05–08)
```python
def get_batch(split):
    d = train_data if split == "train" else val_data
    ix = torch.randint(len(d) - block_size, (batch_size,))
    x = torch.stack([d[i:i+block_size] for i in ix])
    y = torch.stack([d[i+1:i+block_size+1] for i in ix])
    return x.to(device), y.to(device)
```
`device = "cuda" if torch.cuda.is_available() else "cpu"` (in thông báo thân thiện nếu đang chạy CPU + hướng dẫn bật GPU: Runtime/Thời gian chạy → Change runtime type/Thay đổi loại thời gian chạy → T4 GPU).

### 4.4. Siêu tham số GPT mini (bài 07, 08)
```python
batch_size = 64
block_size = 128      # nhìn lại 128 ký tự ≈ 4 câu thơ
n_embd     = 192
n_head     = 6
n_layer    = 4
dropout    = 0.2
learning_rate = 1e-3
max_iters  = 3000     # ~5–8 phút trên GPU T4
eval_interval = 300
eval_iters = 100
```
Nếu chạy CPU: tự giảm `max_iters=500`, `n_layer=2`, `n_embd=96`, `n_head=4` và thông báo.
Tên lớp chuẩn: `Head`, `MultiHeadAttention`, `FeedForward`, `Block`, `GPTMini` (`forward(idx, targets=None) -> (logits, loss)`, `generate(idx, max_new_tokens, temperature=1.0, top_k=None)`).
Checkpoint: `torch.save({"model": model.state_dict(), "config": {...}, "chars": chars}, "gpt_mini_kieu.pt")`; có cell tùy chọn lưu vào Google Drive (`/content/drive/MyDrive/gpt_mini_kieu.pt`). Bài 08 phải: thử nạp từ Drive/ file cục bộ; nếu không có → tự train nhanh lại (định nghĩa lại model ngay trong notebook).

## 5. Quy ước slide (hợp đồng HTML giữa C1, C2, D)
Mỗi file `slides/lessonXX.html` có dạng:
```html
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Bài XX – Tiêu đề</title>
  <link rel="stylesheet" href="assets/engine.css">
</head>
<body>
  <div class="deck" data-lesson="XX">
    <section class="slide title-slide"> ... </section>
    <section class="slide"> ... </section>
    ...
  </div>
  <script src="../narration/lessonXX.js"></script>
  <script src="assets/engine.js"></script>
</body>
</html>
```
- Khung slide logic **1280×720** (16:9), engine tự scale theo cửa sổ.
- Không dùng thư viện ngoài/CDN; mọi thứ chạy offline bằng cách mở file trực tiếp (file://). Hình minh họa dùng **SVG inline**, emoji, CSS.
- Class dùng được trong nội dung (C1 phải định kiểu đủ các class này):
  - `.title-slide` (slide bìa: `h1`, `p.subtitle`, `.badge` "Bài XX")
  - `h2` tiêu đề slide; `ul.bullets > li` (gạch đầu dòng, tự hiện tuần tự nếu có class `.reveal` trên `ul` – trong chế độ video/render hiện hết)
  - `.two-col` (2 cột, con trực tiếp là 2 `div`)
  - `.card` (thẻ nổi), `.cards` (lưới thẻ)
  - `.analogy` (hộp ẩn dụ 💡), `.warning` (⚠️), `.tip` (✅), `.curious` (🔍)
  - `pre.code` (khối code, tô màu đơn giản không bắt buộc), `code` inline
  - `.big-emoji` (emoji cỡ lớn), `.center`, `.muted`, `.highlight` (tô sáng chữ)
  - `.diagram` (khung chứa SVG), `.flow` (chuỗi hộp nối mũi tên: các `div.step` liên tiếp)
  - `.token` (ô chữ/ô số dạng viên LEGO, dùng để minh họa token), `.token.alt` màu khác
  - `.quiz` (câu hỏi nhanh: `p.q` + `ol > li`, đáp án đúng có `data-correct`)
  - `.summary` (slide tóm tắt)
- Mỗi slide khuyến nghị ≤ 40 từ chữ trên màn hình; phần giải thích dài đưa vào narration.
- 12–20 slide/bài. Slide cuối: tóm tắt + "Mở notebook bài XX trên Colab".

### 5.1. File narration `narration/lessonXX.js`
```js
window.NARRATION = {
  "lesson": "00",
  "title": "Chào mừng! AI, ChatGPT & Google Colab",
  "slides": [
    { "title": "Bìa", "text": "Xin chào các bạn! ..." },
    ...
  ]
};
```
- Phần sau `window.NARRATION = ` và trước `;` cuối cùng phải là **JSON hợp lệ** (dấu nháy kép, không comment, không dấu phẩy thừa) để Python đọc được.
- Số phần tử `slides` == số `<section class="slide">` trong HTML, đúng thứ tự.
- `text`: lời thuyết minh tự nhiên như giảng viên nói, 40–110 từ/slide, câu ngắn (TTS đọc dễ nghe), không ký hiệu khó đọc (viết "nhân", "bằng"; viết thuật ngữ tiếng Anh theo cách TTS Việt đọc được hoặc kèm nghĩa). Không dùng emoji trong `text`.

### 5.2. Engine (`slides/assets/engine.js`) – chức năng bắt buộc
- Điều hướng: ←/→, Space, PageUp/Down, Home/End, vuốt trên mobile, nút ‹ ›; thanh tiến độ; số trang "3 / 15"; hash `#5` nhớ slide.
- Nút **"▶ Xem như video"**: đọc `NARRATION.slides[i].text` bằng Web Speech API (ưu tiên giọng `vi-VN`, chia câu để tránh lỗi Chrome cắt câu dài), hiện **phụ đề** dưới slide, đọc xong tự sang slide kế. Nút ⏸ tạm dừng / tiếp tục, ⏹ dừng; chọn tốc độ (0.8x/1x/1.2x/1.5x); chọn giọng.
  - Nếu không có giọng tiếng Việt: thông báo nhẹ + vẫn chạy phụ đề, tự chuyển theo thời gian ước lượng (~ 2.8 từ/giây).
- Nút "📝 Ghi chú" bật/tắt khung hiển thị narration của slide hiện tại.
- Chế độ chụp ảnh cho video: URL `?render=1&slide=N` (N bắt đầu từ 1) → chỉ hiện slide N ở đúng 1280×720, không UI, không animation, mọi `.reveal` hiện đủ; đặt `document.body.dataset.ready = "1"` khi xong. Đồng thời expose `window.DECK = { count, go(n) }`.
- Bảng màu (dùng chung cho index.html):
  - nền tối `#0f172a`, nền slide `#ffffff`/`#f8fafc`, chữ `#0f172a`
  - chính `#6366f1` (indigo), phụ `#06b6d4` (cyan), nhấn `#f59e0b` (amber), thành công `#10b981`, cảnh báo `#ef4444`
  - font: `"Be Vietnam Pro", "Segoe UI", system-ui, sans-serif` (không tải font ngoài; nếu máy không có sẽ fallback).

## 6. Video MP4 (D)
`video/make_videos.ipynb` chạy trên Colab: người dùng tải lên `course.zip` (cả thư mục khóa học) HOẶC nhập URL GitHub để `git clone`. Chọn bài (form). Với mỗi slide: Playwright (chromium headless) mở `slides/lessonXX.html?render=1&slide=N` ở viewport 1280×720 → chụp PNG; gTTS (`lang="vi"`) đọc `text` → MP3; ghép bằng ffmpeg (có sẵn trên Colab) → `lessonXX.mp4`; tải về hoặc lưu Drive.

## 7. Mức độ chất lượng
- Người non-IT đọc phải hiểu. Mỗi khái niệm mới: **Ẩn dụ → Ví dụ cụ thể với Truyện Kiều → Code → Kết quả**.
- Không có thuật ngữ nào xuất hiện mà chưa giải thích.
- Nội dung khoa học chính xác (đúng về Transformer, GPT, RLHF…).
