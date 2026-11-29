/**
 * lesson_diagrams.js — Sơ đồ Quy trình Cô đọng & Bản Note từng bài (Bài 00 – Bài 08)
 * Dùng cho nút "🗺️ Sơ đồ bài" trong slide và tab Sơ đồ Từng Bài trên trang chủ index.html.
 * Hoạt động 100% offline (file://) qua window.LESSON_DIAGRAMS.
 */
(function (global) {
  "use strict";

  function box(x, y, w, h, fill, stroke, hdrFill, stepTag, title, line1, line2) {
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="26" rx="10" fill="' + hdrFill + '"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 17) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">' + stepTag + "</text>" +
      '<text x="' + (x + w / 2) + '" y="' + (y + 48) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">' + title + "</text>" +
      '<text x="' + (x + w / 2) + '" y="' + (y + 72) + '" text-anchor="middle" font-size="11.5" fill="#334155">' + line1 + "</text>" +
      '<text x="' + (x + w / 2) + '" y="' + (y + 92) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">' + line2 + "</text>"
    );
  }

  function arrow(x1, y1, x2, y2, label) {
    var midX = (x1 + x2) / 2;
    var pts = (x2 - 8) + "," + (y2 - 5) + " " + x2 + "," + y2 + " " + (x2 - 8) + "," + (y2 + 5);
    return (
      '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + (x2 - 4) + '" y2="' + y2 + '" stroke="#475569" stroke-width="2.4"/>' +
      '<polygon points="' + pts + '" fill="#475569"/>' +
      (label ? '<text x="' + midX + '" y="' + (y1 - 8) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">' + label + "</text>" : "")
    );
  }

  function footBanner(text) {
    return (
      '<rect x="14" y="176" width="932" height="52" rx="10" fill="#0f172a"/>' +
      '<text x="480" y="207" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fde68a">' + text + "</text>"
    );
  }

  function makeSvg(inner) {
    return '<svg viewBox="0 0 960 242" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, system-ui, sans-serif">' + inner + "</svg>";
  }

  global.LESSON_DIAGRAMS = {
    "00": {
      lesson: "00",
      stage: "Chặng 1 · Làm quen & Tư duy LLM",
      title: "Bài 00 · Tư duy Đoán Chữ Tiếp Theo & Lộ trình 4 Chặng",
      summary: "ChatGPT không có kho câu trả lời sẵn: nó dự đoán từng chữ tiếp theo lặp lại trên GPU Colab.",
      svg: makeSvg(
        box(14, 24, 198, 126, "#ecfeff", "#06b6d4", "#0891b2", "BƯỚC 1", "Văn bản mồi", '"Trăm năm trong..."', "Input ngữ cảnh") +
        arrow(212, 87, 250, 87, "Đưa vào") +
        box(250, 24, 212, 126, "#eef2ff", "#6366f1", "#4f46e5", "BƯỚC 2", "Mô hình chấm điểm", "126 ký tự ứng viên", "P('cõi') cao nhất") +
        arrow(462, 87, 500, 87, "Chọn 1") +
        box(500, 24, 206, 126, "#fffbeb", "#f59e0b", "#d97706", "BƯỚC 3", "Vòng lặp nối đuôi", "Ghép 'cõi' vào đuôi", "Đọc lại & đoán tiếp") +
        arrow(706, 87, 744, 87, "Mở Colab") +
        box(744, 24, 202, 126, "#ecfdf5", "#10b981", "#059669", "BƯỚC 4", "Phòng thí nghiệm", "Google Colab GPU T4", "PyTorch torch.cuda") +
        footBanner("📌 Cốt lõi Bài 00: Toàn khóa đi 4 Chặng (Bài 00–08) dùng Truyện Kiều (103.920 ký tự) → GPTMini (1,85M tham số)")
      ),
      steps: [
        { num: "1", title: "ML ≠ Lập trình truyền thống", formula: "Input + Output ➔ Luật tự học", note: "Thay vì người viết sẵn if/else, máy tự rút ra quy luật từ hàng vạn câu thơ." },
        { num: "2", title: "Cơ chế đoán chữ tiếp theo", formula: "Ngữ cảnh ➔ Điểm xác suất V chữ", note: "Mỗi bước chỉ chọn ĐÚNG 1 token tiếp theo rồi ghép vào đuôi làm đầu vào mới." },
        { num: "3", title: "4 Chặng tạo GPTMini", formula: "Dữ liệu ➔ Tự học ➔ Attention ➔ Chat", note: "Chặng 1 (00–02), Chặng 2 (03–05), Chặng 3 (06–07), Chặng 4 (08)." },
        { num: "4", title: "Google Colab & GPU T4", formula: "Runtime → T4 GPU + print/biến", note: "Kiểm tra torch.cuda.is_available() == True để nhân ma trận nhanh gấp hàng chục lần." }
      ],
      markdownNote: "# Bài 00 – Chào mừng & Tư duy LLM\n- **Bí mật cốt lõi:** LLM chỉ làm 1 việc lặp đi lặp lại: `Đọc ngữ cảnh -> Chấm điểm chữ kế -> Chọn 1 chữ -> Nối đuôi`.\n- **Dữ liệu xuyên suốt:** Truyện Kiều (`103.920` ký tự chuẩn NFC).\n- **4 Chặng:** (1) Bài 00–02 Dữ liệu & Token → (2) Bài 03–05 Bigram, Autograd, MLP → (3) Bài 06–07 Attention & GPTMini 1,85M → (4) Bài 08 Temp/Top-k & SFT Chat.\n- **Môi trường:** Google Colab bật GPU T4 (`torch.cuda.is_available()`)."
    },

    "01": {
      lesson: "01",
      stage: "Chặng 1 · Nền tảng Python AI",
      title: "Bài 01 · 6 Viên gạch Python Vừa Đủ Dùng Cho AI",
      summary: "Chỉ cần nắm vững đúng 6 khối Python (Biến, Chuỗi, List, Dict, For/If, Def) là đọc hiểu toàn bộ code LLM.",
      svg: makeSvg(
        box(14, 24, 140, 126, "#f0f9ff", "#0284c7", "#0369a1", "1. BIẾN", "Lưu giá trị", "lr = 0.001", "f-string f\"{lr}\"") +
        arrow(154, 87, 174, 87, "") +
        box(174, 24, 140, 126, "#ecfeff", "#06b6d4", "#0891b2", "2. CHUỖI str", "Đoàn tàu ký tự", "s[0], s[0:4]", "len(s)") +
        arrow(314, 87, 334, 87, "") +
        box(334, 24, 140, 126, "#eef2ff", "#6366f1", "#4f46e5", "3. LIST []", "Khay nhiều ngăn", "[24, 44, 75]", ".append(x)") +
        arrow(474, 87, 494, 87, "") +
        box(494, 24, 140, 126, "#fffbeb", "#f59e0b", "#d97706", "4. DICT {}", "Sổ tra cứu O(1)", "{'ă': 112}", "stoi[ch]") +
        arrow(634, 87, 654, 87, "") +
        box(654, 24, 140, 126, "#fef2f2", "#ef4444", "#dc2626", "5. FOR / IF", "Quét & lọc", "for c in text:", "list comp [..]") +
        arrow(794, 87, 814, 87, "") +
        box(814, 24, 132, 126, "#ecfdf5", "#10b981", "#059669", "6. DEF ()", "Đóng gói hàm", "def encode(s):", "return ids") +
        footBanner("🛟 Nhớ bắt bệnh 3 lỗi chữ đỏ: SyntaxError (thiếu dấu : hoặc ngoặc) · NameError (gõ sai tên biến) · KeyError (chữ chưa có trong dict)")
      ),
      steps: [
        { num: "1–2", title: "Biến & Chuỗi (str)", formula: "text = 'Trăm'; len(text) == 4", note: "Chỉ số luôn bắt đầu từ 0; s[0:4] cắt từ vị trí 0 tới trước 4." },
        { num: "3–4", title: "List [] & Dict {}", formula: "list = khay thứ tự | dict = cặp key:val", note: "List lưu chuỗi ID token; Dict giúp tra stoi['ă'] -> 112 tức thì." },
        { num: "5", title: "Vòng lặp for & if", formula: "[stoi[c] for c in s if c in stoi]", note: "List comprehension là cú pháp viết gọn 1 dòng dùng xuyên suốt code Tokenizer." },
        { num: "6", title: "Hàm def", formula: "def dem_tan_suat(text): return counts", note: "Đóng gói công thức tái sử dụng; luôn kiểm tra indentation (thụt lề 4 dấu cách)." }
      ],
      markdownNote: "# Bài 01 – 6 Viên gạch Python cho AI\n1. **Biến + f-string:** `name = 'Kiều'; print(f'{name}')`\n2. **Chuỗi (`str`):** Đếm vị trí từ `0`, cắt lát `s[0:4]`.\n3. **Danh sách (`list`):** Khay có thứ tự `[24, 44, 75]`, thêm phần tử `.append()`.\n4. **Từ điển (`dict`):** Tra cứu siêu tốc `{key: value}` -> nền tảng của `stoi` & `itos`.\n5. **Vòng lặp `for` + `if` & List Comprehension:** `[stoi[c] for c in s]`.\n6. **Hàm `def`:** Đóng gói logic thành `encode(s)` / `decode(ids)`.\n- **3 lỗi hay gặp:** `SyntaxError` (sai cú pháp), `NameError` (chưa khai báo biến), `KeyError` (khóa không tồn tại)."
    },

    "02": {
      lesson: "02",
      stage: "Chặng 1 · Đường ống Dữ liệu",
      title: "Bài 02 · Tokenization: Từ Văn Bản Kiều → Tensor (x, y)",
      summary: "Chuẩn hóa NFC, xây sổ stoi/itos (126 ký tự), đóng gói torch.tensor, chia 90/10 và cắt cặp (x, y).",
      svg: makeSvg(
        box(14, 24, 168, 126, "#ecfeff", "#06b6d4", "#0891b2", "BƯỚC 1", "Đọc & Ép NFC", "unicodedata.normalize", "103.920 ký tự chuẩn") +
        arrow(182, 87, 206, 87, "sorted(set)") +
        box(206, 24, 174, 126, "#eef2ff", "#6366f1", "#4f46e5", "BƯỚC 2", "Bộ từ điển 126", "stoi: chữ ➔ số", "itos: số ➔ chữ") +
        arrow(380, 87, 404, 87, "encode()") +
        box(404, 24, 174, 126, "#fffbeb", "#f59e0b", "#d97706", "BƯỚC 3", "Khay Torch Tensor", "dtype=torch.long", "[24, 44, 75, 39...]") +
        arrow(578, 87, 602, 87, "90% / 10%") +
        box(602, 24, 164, 126, "#fef2f2", "#ef4444", "#dc2626", "BƯỚC 4", "Chia Train / Val", "Train: 93.528", "Val: 10.392 (đề thi)") +
        arrow(766, 87, 790, 87, "Lệch 1 ô") +
        box(790, 24, 156, 126, "#ecfdf5", "#10b981", "#059669", "BƯỚC 5", "Cặp câu đố (x,y)", "x = data[i:i+T]", "y = data[i+1:i+T+1]") +
        footBanner('🔑 Kiểm chứng thực tế: vocab_size = 126 · encode("Trăm năm") = [24, 44, 75, 39, 1, 40, 75, 39] · ChatGPT dùng BPE (~100k token)')
      ),
      steps: [
        { num: "1", title: "Chuẩn hóa Unicode NFC", formula: "unicodedata.normalize('NFC', raw)", note: "Gộp chữ cái + dấu tách rời (NFD) thành 1 mã thống nhất để tránh phình từ điển." },
        { num: "2", title: "Xây sổ stoi & itos", formula: "chars = sorted(set(text)) -> 126", note: "stoi biến chữ thành ID, itos dịch ID ngược ra chữ Tiếng Việt." },
        { num: "3–4", title: "Tensor & Chia 90/10", formula: "n = int(0.9 * len(data))", note: "Train (93.528 token) dùng để học; Val (10.392 token) giấu kín để chống học vẹt." },
        { num: "5", title: "Cắt cặp đề thi (x, y)", formula: "y dịch phải đúng 1 vị trí so với x", note: "1 đoạn dài block_size=8 tự đẻ ra 8 bài toán dự đoán gối đầu nhau." }
      ],
      markdownNote: "# Bài 02 – Biến chữ thành số (Tokenization)\n- **Bước 1 (NFC):** `unicodedata.normalize('NFC', text)` -> `103.920` ký tự.\n- **Bước 2 (Từ điển):** `vocab_size = 126`; `stoi = {ch:i ...}`, `itos = {i:ch ...}`.\n- **Bước 3 (encode/decode):** `encode('Trăm năm') == [24, 44, 75, 39, 1, 40, 75, 39]`.\n- **Bước 4 (Tensor & Split):** `data = torch.tensor(..., dtype=torch.long)` -> `train = 93.528` (90%), `val = 10.392` (10%).\n- **Bước 5 (Cửa sổ ngữ cảnh):** `x = chunk[:-1]`, `y = chunk[1:]` (dịch phải 1 chữ).\n- **Thực tế LLM:** ChatGPT dùng **BPE Subword** (~100.000 token) thay vì ký tự đơn."
    },

    "03": {
      lesson: "03",
      stage: "Chặng 2 · Thống kê Nền tảng",
      title: "Bài 03 · Bigram Thống Kê: Đếm Cặp → Bảng Xác Suất P → Loss",
      summary: "Đếm tần suất cặp (c1, c2), làm mịn +1 chia hàng thành xác suất P, quay multinomial & chấm điểm -ln(p).",
      svg: makeSvg(
        box(14, 24, 174, 126, "#ecfeff", "#06b6d4", "#0891b2", "BƯỚC 1", "Đếm cặp (c1, c2)", "N[i, j] += 1", "'t ' = 1.175 (30%)") +
        arrow(188, 87, 214, 87, "Laplace +1") +
        box(214, 24, 174, 126, "#eef2ff", "#6366f1", "#4f46e5", "BƯỚC 2", "Chuẩn hóa hàng", "P = (N+1) / sum", "Tổng mỗi hàng = 1.0") +
        arrow(388, 87, 414, 87, "Quay số") +
        box(414, 24, 174, 126, "#fffbeb", "#f59e0b", "#d97706", "BƯỚC 3", "torch.multinomial", "Quay vòng may mắn", "Nối đuôi sinh thơ") +
        arrow(588, 87, 614, 87, "Chấm điểm") +
        box(614, 24, 166, 126, "#ecfdf5", "#10b981", "#059669", "BƯỚC 4", "NLL Loss = -ln(p)", "Val Bigram = 2.27", "(Đoán mò = 4.84)") +
        arrow(780, 87, 806, 87, "Giới hạn!") +
        box(806, 24, 140, 126, "#fef2f2", "#ef4444", "#dc2626", "TƯỜNG CHẶN", "Nổ số chiều!", "126^8 = 6.3e16", "Cần Neural Net") +
        footBanner("📌 Điểm mấu chốt: Bảng đếm Bigram chỉ nhớ đúng 1 chữ trước nên thơ còn lộn xộn — mở đường cho Mạng Nơ-ron Bài 04!")
      ),
      steps: [
        { num: "1", title: "Bảng đếm N (126 × 126)", formula: "for c1, c2 in zip(data, data[1:]): N[c1,c2] += 1", note: "Sau chữ 't': ' ' gặp 1.175 lần (30%), 'h' 1.060 (27%), 'r' 648 (16,5%)." },
        { num: "2", title: "Làm mịn & Chuẩn hóa P", formula: "P = (N + 1) / (N + 1).sum(dim=1, keepdim=True)", note: "Cộng +1 (Laplace) để xác suất không bao giờ bằng 0% gây ln(0) = vô cùng." },
        { num: "3", title: "Quay chọn & Chấm NLL", formula: "ix = torch.multinomial(P[ix], 1) | Loss = -ln(p)", note: "p=1.0 -> Loss=0; đoán mò 1/126 -> Loss=4.84; Bigram trên Val đạt Loss 2.27." },
        { num: "4", title: "Lời nguyền số chiều", formula: "Ngữ cảnh 8 chữ cần bảng 126^8 ô", note: "Không RAM nào chứa nổi bảng đếm ngữ cảnh dài -> Phải chuyển sang học tham số." }
      ],
      markdownNote: "# Bài 03 – Mô hình Bigram Thống kê\n- **Ý tưởng:** Chỉ nhìn đúng **1 chữ đứng ngay trước** (`'t'` -> `' ' 30%`, `'h' 27%`, `'r' 16,5%`).\n- **Làm mịn Laplace (+1):** Tránh `p = 0` làm `-ln(0) = ∞`.\n- **Sinh chữ:** `torch.multinomial(P[idx], 1)` quay vòng theo tỷ lệ xác suất.\n- **Thước đo Loss:** `NLL = -ln(p_đúng)` (đoán mò `4.84` -> Bigram Val **`2.27`**).\n- **Giới hạn:** Muốn nhìn `8` chữ cần `126^8` ô -> bất khả thi, bắt buộc sang Mạng Nơ-ron!"
    },

    "04": {
      lesson: "04",
      stage: "Chặng 2 · Cơ chế Tự học (Autograd)",
      title: "Bài 04 · Từ Bảng Đếm Sang Tự Học: Gradient Descent & 5 Dòng Vàng",
      summary: "Thay việc đếm tay bằng ma trận trọng số W tự vặn núm qua đạo hàm ngược trong vòng lặp 5 dòng PyTorch.",
      svg: makeSvg(
        box(14, 24, 168, 126, "#eef2ff", "#6366f1", "#4f46e5", "DÒNG 1", "Forward (Đoán)", "logits = C[x]", "Tra hàng x (126 số)") +
        arrow(182, 87, 208, 87, "Softmax") +
        box(208, 24, 168, 126, "#fffbeb", "#f59e0b", "#d97706", "DÒNG 2", "Cross-Entropy", "F.cross_entropy()", "Đo độ sai Loss") +
        arrow(376, 87, 402, 87, "") +
        box(402, 24, 168, 126, "#fef2f2", "#ef4444", "#dc2626", "DÒNG 3", "Xóa nháp cũ", "opt.zero_grad()", "Không cộng dồn grad") +
        arrow(570, 87, 596, 87, "") +
        box(596, 24, 168, 126, "#ecfeff", "#06b6d4", "#0891b2", "DÒNG 4", "Tính độ dốc", "loss.backward()", "Gắn mũi tên chỉ đường") +
        arrow(764, 87, 790, 87, "- lr * grad") +
        box(790, 24, 156, 126, "#ecfdf5", "#10b981", "#059669", "DÒNG 5", "Vặn núm sửa sai", "opt.step()", "AdamW · 3.000 bước") +
        footBanner("🎯 Kỳ diệu: Sau 3.000 bước, Mạng Neural Bigram (126×126 = 15.876 tham số) tự học xuống Loss ~2.27 ngang ngửa Bảng Đếm!")
      ),
      steps: [
        { num: "1–2", title: "Tham số & Loss Valley", formula: "logits ➔ Softmax(exp/sum) ➔ -ln(p)", note: "F.cross_entropy gộp sẵn Softmax + NLL Loss vào đúng 1 hàm chuẩn số học." },
        { num: "3", title: "Gradient Descent & Learning Rate", formula: "w_mới = w_cũ - lr * grad", note: "grad > 0 (dốc lên) -> trừ đi để lùi trái xuống đáy; lr quá to làm văng khỏi thung lũng." },
        { num: "4", title: "5 dòng vàng PyTorch", formula: "forward ➔ loss ➔ zero_grad ➔ backward ➔ step", note: "Quên zero_grad() là bẫy kinh điển khiến đạo hàm cộng dồn nổ tung trọng số." },
        { num: "5", title: "nn.Embedding(126, 126)", formula: "Tra dòng tương ứng cực nhanh", note: "Thay nhân one-hot nặng nề bằng phép bốc thẳng 1 hàng trọng số." }
      ],
      markdownNote: "# Bài 04 – Gradient Descent & 5 Dòng Vàng PyTorch\n- **Bước ngoặt:** Không đếm thủ công nữa, dùng `nn.Embedding(126, 126)` để máy **tự học** qua sai số.\n- **Công thức cập nhật:** `w = w - lr * grad` (lăn bóng xuống đáy thung lũng Loss).\n- **5 Dòng Vàng (bất biến tới tận GPT-4):**\n  1. `logits, loss = model(xb, yb)`\n  2. `optimizer.zero_grad(set_to_none=True)`\n  3. `loss.backward()`\n  4. `optimizer.step()`\n- **Kết quả:** Neural Bigram hội tụ về đúng **`Loss ≈ 2.27`** không cần viết 1 dòng đếm cặp nào!"
    },

    "05": {
      lesson: "05",
      stage: "Chặng 2 · Ý nghĩa & Ngữ cảnh 8 chữ",
      title: "Bài 05 · Embedding Tọa Độ & Mạng Ngôn Ngữ MLP (Nhìn 8 Chữ)",
      summary: "Biến mỗi ID thành vector tọa độ 32 chiều trên bản đồ nghĩa, ghép 8 chữ qua tầng ẩn Linear+Tanh giảm Loss xuống ~1.98.",
      svg: makeSvg(
        box(14, 24, 174, 126, "#ecfeff", "#06b6d4", "#0891b2", "BƯỚC 1", "get_batch (B,T)", "xb, yb hình (32, 8)", "32 câu đề × 8 chữ") +
        arrow(188, 87, 214, 87, "Tra C") +
        box(214, 24, 174, 126, "#eef2ff", "#6366f1", "#4f46e5", "BƯỚC 2", "Embedding (32d)", "(32, 8) ➔ (32, 8, 32)", "Từ đồng nghĩa gần nhau") +
        arrow(388, 87, 414, 87, ".view(B,-1)") +
        box(414, 24, 174, 126, "#fffbeb", "#f59e0b", "#d97706", "BƯỚC 3", "Duỗi & Linear+Tanh", "(32, 256) ➔ Linear(128)", "Tanh uốn phi tuyến") +
        arrow(588, 87, 614, 87, "Head") +
        box(614, 24, 166, 126, "#ecfdf5", "#10b981", "#059669", "BƯỚC 4", "Linear ➔ 126 logits", "(32, 128) ➔ (32, 126)", "Val Loss giảm ~1.98!") +
        arrow(780, 87, 806, 87, "Hạn chế") +
        box(806, 24, 140, 126, "#fef2f2", "#ef4444", "#dc2626", "KỊCH TRẦN", "Trọng số cứng", "Khó kéo T=128", "Cần Attention!") +
        footBanner("⚠️ Theo dõi sát Train Loss vs Val Loss: nếu Train giảm mà Val tăng ngược là Học vẹt (Overfitting) -> cần Dropout/Regularization")
      ),
      steps: [
        { num: "1", title: "Học theo Lô (Batch)", formula: "get_batch('train') -> xb, yb shape (32, 8)", note: "Chạy song song 32 câu cùng lúc tận dụng tối đa GPU và giúp gradient mượt." },
        { num: "2", title: "Embedding = Tọa độ Ý nghĩa", formula: "nn.Embedding(126, 32)", note: "ID 24 & 40 chỉ là số báo danh; vector Embedding đặt các chữ đồng loại cạnh nhau." },
        { num: "3", title: "Duỗi phẳng & Tanh phi tuyến", formula: "emb.view(B, -1) -> (B, 256) -> Linear+Tanh", note: "Không có Tanh() thì 2 tầng Linear gộp thành 1 phép nhân phẳng vô dụng." },
        { num: "4", title: "Đột phá & Kịch trần MLP", formula: "Loss: 2.27 (1 chữ) -> ~1.98 (8 chữ)", note: "MLP ép 8 chữ vào 1 khuôn nối cứng nên khó mở rộng lên 128 chữ -> Cần Attention." }
      ],
      markdownNote: "# Bài 05 – Embedding & Mạng Ngôn Ngữ MLP\n- **`get_batch`:** Bốc ngẫu nhiên `B=32` đoạn dài `block_size=8` -> hình `(32, 8)`.\n- **Embedding (`nn.Embedding(126, 32)`):** Biến mã ID vô hồn thành tọa độ vector có khoảng cách ngữ nghĩa.\n- **Kiến trúc MLPLM:** `Embedding (32,8,32) -> .view(32, 256) -> Linear(256, 128) -> Tanh -> Linear(128, 126)`.\n- **Kết quả:** Nhìn `8` chữ giúp Val Loss tụt từ `2.27` xuống **`~1.98`**.\n- **Bắt bệnh:** Train giảm nhưng Val tăng = **Overfitting (học vẹt)**."
    },

    "06": {
      lesson: "06",
      stage: "Chặng 3 · Trái tim Transformer",
      title: "Bài 06 · Self-Attention: PosEmb + Q–K–V + Causal Mask + Multi-Head",
      summary: "Mỗi chữ mang câu hỏi Query đi quét Key các chữ quá khứ (che tương lai bằng -inf), qua Softmax rút Value.",
      svg: makeSvg(
        box(14, 24, 168, 126, "#ecfeff", "#06b6d4", "#0891b2", "BƯỚC 1", "Vị trí + Ý nghĩa", "x = tok_emb + pos_emb", "Đánh số ghế 0..T-1") +
        arrow(182, 87, 208, 87, "3 nhánh") +
        box(208, 24, 174, 126, "#eef2ff", "#6366f1", "#4f46e5", "BƯỚC 2", "Chiếu Q, K, V", "Query tìm | Key nhãn", "Value chứa nội dung") +
        arrow(382, 87, 408, 87, "Q @ K.T") +
        box(408, 24, 174, 126, "#fffbeb", "#f59e0b", "#d97706", "BƯỚC 3", "Chia √dk & Mask", "scaled_dot + tril", "Tương lai = -inf") +
        arrow(582, 87, 608, 87, "Softmax") +
        box(608, 24, 168, 126, "#ecfdf5", "#10b981", "#059669", "BƯỚC 4", "Trộn wei @ V", "Lấy thông tin trọng tâm", "Ra vector ngữ cảnh") +
        arrow(776, 87, 802, 87, "×6 Heads") +
        box(802, 24, 144, 126, "#f5f3ff", "#7c3aed", "#6d28d9", "BƯỚC 5", "Multi-Head Cat", "6×32 -> concat 192", "+ self.proj(192)") +
        footBanner("🔥 Công thức vàng: Attention(Q,K,V) = Softmax( mask( Q @ Kᵀ / √d_k ) ) @ V · Loss giảm tiếp xuống ~1.85 và mở khóa Heatmap!")
      ),
      steps: [
        { num: "1", title: "Positional Embedding", formula: "x = tok_emb(idx) + pos_emb(0..T-1)", note: "Attention xét song song nên phải cộng thêm tọa độ ghế ngồi mới biết thứ tự trước-sau." },
        { num: "2–3", title: "Query – Key – Value & Scale", formula: "wei = (q @ k.T) * (C**-0.5)", note: "Chia √d_k kìm độ lớn tích vô hướng để Softmax không bị bão hòa làm mất đạo hàm." },
        { num: "4", title: "Causal Mask (-inf)", formula: "wei.masked_fill(tril == 0, float('-inf'))", note: "e^(-inf) = 0 giúp chữ quá khứ tuyệt đối không nhìn trộm đáp án chữ tương lai." },
        { num: "5", title: "Multi-Head (6 thám tử)", formula: "6 Heads × 32d -> torch.cat -> Linear(192)", note: "Mỗi Head soi một góc nhìn: chủ ngữ, vần lục bát, cảm xúc, dấu câu..." }
      ],
      markdownNote: "# Bài 06 – Attention (Trái tim Transformer)\n- **Bắt buộc có `pos_emb`:** Cộng tọa độ vị trí vào `tok_emb` để biết chữ nào đứng trước/sau.\n- **Bộ ba Q–K–V:** `Query` (đang tìm gì), `Key` (có từ khóa gì), `Value` (nội dung gửi sang).\n- **4 dòng lịch sử:**\n  1. `wei = q @ k.transpose(-2,-1) * (hs**-0.5)`\n  2. `wei = wei.masked_fill(tril==0, float('-inf'))`\n  3. `wei = F.softmax(wei, dim=-1)`\n  4. `out = wei @ v`\n- **Multi-Head:** Chạy song song **6 Head × 32d**, nối `torch.cat` lại về `192d` (`Val Loss ~1.85`)."
    },

    "07": {
      lesson: "07",
      stage: "Chặng 3 · Tòa tháp GPTMini (1,85M)",
      title: "Bài 07 · Lắp Ráp Tòa Tháp GPTMini 4 Tầng & Train 3.000 Bước GPU",
      summary: "Ghép 4 tầng Block (LayerNorm + MultiHead + FeedForward GELU + Residual bypass), train 3.000 bước đạt Loss 1.48.",
      svg: makeSvg(
        box(14, 24, 166, 126, "#ecfeff", "#06b6d4", "#0891b2", "TẦNG ĐÁY", "Tok + Pos Emb", "(64, 128) ➔ (64,128,192)", "block_size = 128") +
        arrow(180, 87, 206, 87, "") +
        box(206, 24, 198, 126, "#eef2ff", "#6366f1", "#4f46e5", "LẶP 4× BLOCK", "Họp bàn & Suy ngẫm", "x + MHA(LN1(x))", "x + FFN(LN2(x))") +
        arrow(404, 87, 430, 87, "") +
        box(430, 24, 166, 126, "#fffbeb", "#f59e0b", "#d97706", "FFN & ĐƯỜNG TẮT", "192➔768 GELU➔192", "Residual x + F(x)", "Cứu đạo hàm sâu") +
        arrow(596, 87, 622, 87, "") +
        box(622, 24, 162, 126, "#fef2f2", "#ef4444", "#dc2626", "TRAIN GPU", "1.850.622 tham số", "3.000 bước AdamW", "Val Loss = 1.48!") +
        arrow(784, 87, 810, 87, "generate()") +
        box(810, 24, 136, 126, "#ecfdf5", "#10b981", "#059669", "XUẤT FILE", "gpt_mini_kieu.pt", "Tự viết thơ 6–8", "Lưu toàn bộ weights") +
        footBanner("🏛️ Nhịp sống 1 tầng Transformer Block: LN giữ ổn định → Attention họp bàn liên chữ → Residual (+) giữ nguyên gốc → FFN tự suy ngẫm")
      ),
      steps: [
        { num: "1", title: "FeedForward (×4 GELU)", formula: "Linear(192,768) -> GELU -> Linear(768,192)", note: "Attention giúp chữ giao tiếp với nhau; FFN là lúc từng chữ ngồi suy ngẫm sâu." },
        { num: "2", title: "Residual + Pre-LayerNorm", formula: "x = x + sublayer(ln(x))", note: "Đường cao tốc tắt giữ đạo hàm truyền thẳng từ đỉnh xuống đáy qua 4 tầng Block." },
        { num: "3", title: "Thông số GPTMini (1,85M)", formula: "n_layer=4, n_head=6, n_embd=192, T=128", note: "Nhỏ gọn chạy hết ~4 phút trên Colab T4 (~1.850.622 tham số)." },
        { num: "4", title: "Train 3.000 bước & Generate", formula: "Loss 4.84 -> 1.48 -> Lưu gpt_mini_kieu.pt", note: "Vòng lặp autoregression lấy logits bước cuối [-1] để nối tiếp thành thơ lục bát 6–8." }
      ],
      markdownNote: "# Bài 07 – Lắp ráp & Train GPTMini (1,85M tham số)\n- **Cấu trúc 1 tầng `Block` (Pre-LN):**\n  - `x = x + self.sa(self.ln1(x))` (Họp bàn Multi-Head)\n  - `x = x + self.ffwd(self.ln2(x))` (Suy ngẫm FFN `192 -> 768 GELU -> 192`)\n- **Tòa tháp `GPTMini`:** `Tok+Pos Emb` -> `4 × Block` -> `ln_f` -> `lm_head(192, 126)`.\n- **Huấn luyện GPU T4:** `3.000` bước (`batch=64`, `block_size=128`), Val Loss chạm **`1.48`**, biết gieo vần lục bát và lưu ra **`gpt_mini_kieu.pt`**."
    },

    "08": {
      lesson: "08",
      stage: "Chặng 4 · Từ GPTMini đến ChatGPT",
      title: "Bài 08 · Temperature, Top-k, Scaling Laws, SFT & RLHF",
      summary: "Mở khóa sáng tạo bằng Temperature/Top-k và thực hành giai đoạn SFT biến GPTMini thành trợ lý ChatKiều-Mini.",
      svg: makeSvg(
        box(14, 24, 174, 126, "#ecfeff", "#06b6d4", "#0891b2", "INFERENCE", "Temp & Top-k", "logits = logits / T", "Lọc k ứng viên sáng giá") +
        arrow(188, 87, 214, 87, "Stage 1") +
        box(214, 24, 174, 126, "#eef2ff", "#6366f1", "#4f46e5", "1. PRE-TRAIN", "Học nối chữ đại trà", "gpt_mini_kieu.pt", "Scaling Laws: N, D, C") +
        arrow(388, 87, 414, 87, "Stage 2 (SFT)") +
        box(414, 24, 182, 126, "#fffbeb", "#f59e0b", "#d97706", "2. FINE-TUNE SFT", "Đổi khuôn Hỏi / Đáp", "Học 400 bước lr=1e-4", "Giữ nguyên toán học!") +
        arrow(596, 87, 622, 87, "Stage 3") +
        box(622, 24, 162, 126, "#ecfdf5", "#10b981", "#059669", "3. RLHF / DPO", "Chấm thưởng người", "An toàn, lịch sự", "Không bịa nguy hiểm") +
        arrow(784, 87, 810, 87, "Ứng dụng") +
        box(810, 24, 136, 126, "#fef2f2", "#ef4444", "#dc2626", "THỰC CHIẾN", "ChatKiều-Mini", "Chống Ảo giác: RAG", "+ Hạ Temperature") +
        footBanner("🎓 Điểm kết nối: GPT-4 vẫn dùng đúng hàm loss Cross-Entropy & vòng lặp Autoregression như GPTMini — chỉ khác BPE, SFT, RLHF & quy mô N,D,C!")
      ),
      steps: [
        { num: "1", title: "Temperature & Top-k", formula: "probs = softmax(topk(logits) / T)", note: "T thấp (0.2) -> chính xác, lặp an toàn; T vừa (0.8) + Top-k (40) -> mượt mà, sáng tạo." },
        { num: "2", title: "BPE & Scaling Laws", formula: "Tăng đồng bộ N (Tham số), D (Dữ liệu), C (GPU)", note: "ChatGPT dùng Subword BPE (~100k token) & hàng trăm tỷ tham số giúp tự nảy sinh trí tuệ." },
        { num: "3", title: "SFT (Supervised Fine-Tuning)", formula: "Load gpt_mini_kieu.pt -> Train tiếp cặp Hỏi/Đáp", note: "Chỉ đổi khuôn dữ liệu sang 'Hỏi: ...\\nĐáp: ...' và hạ lr=1e-4 -> ra ngay ChatKiều-Mini." },
        { num: "4", title: "RLHF & Kiểm soát Ảo giác", formula: "RAG (kèm tài liệu thật) + T thấp (0.1–0.3)", note: "AI không có DB sự thật mà chỉ chọn token xác suất cao -> luôn cần RAG khi làm thực tế." }
      ],
      markdownNote: "# Bài 08 – Từ GPTMini đến ChatGPT\n- **Temperature (`logits / T`) + Top-k:** Điều chỉnh độ bảo thủ vs sáng tạo, cắt bỏ token rác xác suất thấp.\n- **3 Giai đoạn tạo ChatGPT:**\n  1. **Pre-training:** Đọc kho văn bản khổng lồ -> Cỗ máy nối chữ (GPTMini Bài 07).\n  2. **SFT (Supervised Fine-Tuning):** Đổi dữ liệu sang khuôn `Hỏi:\\nĐáp:`, giữ nguyên toán học -> **ChatKiều-Mini**.\n  3. **RLHF / DPO:** Con người chấm điểm thưởng phạt để AI tinh tế, trung thực, an toàn.\n- **Chống Ảo giác (Hallucination):** Hạ Temperature (`0.1–0.3`) + kỹ thuật **RAG** đính tài liệu thật vào prompt."
    }
  };
})(window);
