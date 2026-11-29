(function (global) {
  "use strict";
  var store = (global.CODE_REAL_EXAMPLES = global.CODE_REAL_EXAMPLES || {});

  // =========================================================================
  // BÀI 05: Context Window (block_size=8), Batching, Embedding & MLPLM
  // =========================================================================
  store["05_6"] = [
    {
      realLife: "Mở đúng ngăn tủ hồ sơ: chọn tủ 'Sách giáo khoa' (train) để ôn bài mỗi ngày hay tủ 'Đề thi thử' (val) để kiểm tra năng lực.",
      liveRun: "split='train' ➔ mở train_data dài 93.528 token; split='val' ➔ mở val_data dài 10.392 token Truyện Kiều.",
      micro: '<span class="tv-chip hi">split</span><span class="tv-chip">train: 93.528</span><span class="tv-chip">val: 10.392</span>'
    },
    {
      realLife: "Thò tay vào xấp flashcard 93 nghìn trang, bốc ngẫu nhiên 4 số trang bất kỳ (chừa 8 trang cuối kẻo rách câu).",
      liveRun: "ix = tensor([102, 5410, 88, 2901]) — 4 vị trí mở đầu ngẫu nhiên trong 93.520 điểm hợp lệ.",
      micro: '<span class="tv-chip">randint(93520, (4,))</span><span class="tv-chip hi">ix: [4]</span>'
    },
    {
      realLife: "Cắt 4 mảnh giấy đề bài, mỗi mảnh chép đúng 8 chữ liên tiếp, rồi xếp chồng thành 1 xấp 4 hàng đều tăm tắp.",
      liveRun: "Hàng 0: \"Trăm năm\" ([54,71,84,65,2,66,84,65]), ghép 4 hàng thành x có shape (4, 8).",
      micro: '<span class="tv-chip">4 × [8]</span><span class="tv-chip hi">x: [4, 8]</span>'
    },
    {
      realLife: "Lật sang mặt sau mỗi tấm thẻ, ghi duy nhất chữ thứ 9 đứng ngay sau đoạn 8 chữ làm đáp án chấm điểm.",
      liveRun: "Đoạn \"Trăm năm\" ➔ chữ thứ 9 là khoảng trắng ' ' (id=2); gom 4 đáp án thành y shape (4,).",
      micro: '<span class="tv-chip">chữ thứ 9</span><span class="tv-chip hi">y: [4]</span>'
    },
    {
      realLife: "Đặt cả khay đề bài x và khay đáp án y lên bàn làm việc siêu tốc (GPU) để 4 câu được giải song song cùng lúc.",
      liveRun: "x (4, 8) và y (4,) chuyển sang cuda:0 (~0.01 ms), sẵn sàng đưa qua mô hình MLPLM.",
      micro: '<span class="tv-chip">CPU ➔ GPU</span><span class="tv-chip hi">x:[4,8] + y:[4]</span>'
    }
  ];

  store["05_10"] = [
    {
      realLife: "Xây một tủ tọa độ GPS gồm 126 ngăn kéo (mỗi chữ cái 1 ngăn), bên trong mỗi ngăn là tấm thẻ ghi 32 đặc điểm.",
      liveRun: "emb_table chứa 126 × 32 = 4.032 trọng số float32 học được, mỗi ký tự Kiều có 1 véc-tơ 32 chiều.",
      micro: '<span class="tv-chip">126 chữ</span><span class="tv-chip hi">emb_table: [126, 32]</span>'
    },
    {
      realLife: "Đem 4 câu đề bài (mỗi câu 8 chữ) đi rút thẻ tọa độ: mỗi ô số nguyên lập tức nở ra thành 1 thanh 32 con số.",
      liveRun: "x shape (4, 8) đi qua emb_table ➔ tok_emb nở thành khối 3D shape (4, 8, 32) = 1.024 số thực.",
      micro: '<span class="tv-chip">[4, 8]</span><span class="tv-chip hi">➔ [4, 8, 32]</span>'
    },
    {
      realLife: "Đo lại 3 chiều của thùng hàng vừa rút: B=4 câu thơ, T=8 chữ mỗi câu, C=32 chiều tọa độ cho từng chữ.",
      liveRun: "B = 4 (batch), T = 8 (block_size), C = 32 (n_embd) khớp thông số bài 05.",
      micro: '<span class="tv-chip">B=4</span><span class="tv-chip">T=8</span><span class="tv-chip hi">C=32</span>'
    },
    {
      realLife: "Xếp 8 tấm ảnh thẻ 32-chiều của 1 câu thành 1 dải băng dài nối đuôi nhau để tầng Linear đọc trọn một lượt.",
      liveRun: "tok_emb (4, 8, 32) duỗi phẳng thành flat_emb có shape (4, 256) (8 × 32 = 256 đặc trưng/câu).",
      micro: '<span class="tv-chip">[4, 8, 32]</span><span class="tv-chip hi">➔ [4, 256]</span>'
    }
  ];

  store["05_13"] = [
    {
      realLife: "Vẽ bản thiết kế dây chuyền nhà máy MLPLM theo chuẩn khung máy công nghiệp PyTorch nn.Module.",
      liveRun: "Khai báo lớp MLPLM quản lý tự động toàn bộ tham số, gradients và lệnh .to(device).",
      micro: '<span class="tv-chip hi">class MLPLM(nn.Module)</span>'
    },
    {
      realLife: "Lắp phân xưởng 1 ngay cổng vào: bảng tra tọa độ 126 chữ cái, mỗi chữ 32 con số đặc trưng.",
      liveRun: "self.emb có 126 × 32 = 4.032 tham số; đầu vào (B, 8) biến thành khối (B, 8, 32).",
      micro: '<span class="tv-chip">Xưởng 1</span><span class="tv-chip hi">Embedding(126, 32)</span>'
    },
    {
      realLife: "Lắp phân xưởng 2: 128 kỹ sư ngồi đọc cả 256 số của 8 chữ rồi uốn cong đánh giá qua hàm Tanh (-1 đến +1).",
      liveRun: "fc1: Linear(256 ➔ 128) gồm 32.896 tham số; Tanh giữ giá trị đầu ra trong [-1, 1].",
      micro: '<span class="tv-chip">[B, 256]</span><span class="tv-chip hi">➔ [B, 128] (Tanh)</span>'
    },
    {
      realLife: "Lắp phân xưởng 3 ở cổng ra: 128 kỹ sư bỏ phiếu chấm điểm cho đúng 126 chữ cái ứng viên.",
      liveRun: "fc2: Linear(128 ➔ 126) gồm 16.254 tham số; tổng mô hình MLPLM có 53.182 tham số.",
      micro: '<span class="tv-chip">[B, 128]</span><span class="tv-chip hi">➔ [B, 126] logits</span>'
    },
    {
      realLife: "Bấm nút chạy băng chuyền: tra tọa độ ➔ duỗi thành dải 256 số ➔ 128 kỹ sư họp bàn ➔ chấm 126 điểm số.",
      liveRun: "x (4, 8) ➔ emb (4,8,32) ➔ view (4,256) ➔ fc1+Tanh (4,128) ➔ logits shape (4, 126).",
      micro: '<span class="tv-chip">[4, 8]</span><span class="tv-chip">➔ [4, 256]</span><span class="tv-chip hi">➔ [4, 126]</span>'
    },
    {
      realLife: "Nếu có đáp án thật y thì chấm điểm phạt ngay; nếu chỉ đang sáng tác thơ thì bỏ qua bước chấm điểm.",
      liveRun: "Khi train: F.cross_entropy(logits (4,126), y (4,)) giảm từ ~4.84 xuống ~1.98; lúc sinh chữ loss=None.",
      micro: '<span class="tv-chip">train: loss ~1.98</span><span class="tv-chip hi">gen: None</span>'
    }
  ];

  // =========================================================================
  // BÀI 06: Positional Embedding, Causal Mask & Self-Attention
  // =========================================================================
  store["06_5"] = [
    {
      realLife: "Chuẩn bị danh bạ diễn viên: 126 ký tự tiếng Việt, mỗi ký tự có hồ sơ năng lực dài 32 con số.",
      liveRun: "token_embedding_table: shape (vocab_size=126, C=32) = 4.032 tham số lưu nghĩa từng chữ.",
      micro: '<span class="tv-chip">Nội dung chữ</span><span class="tv-chip hi">[126, 32]</span>'
    },
    {
      realLife: "Chuẩn bị 128 chiếc vé đánh số ghế từ 0 đến 127 trong rạp hát, mỗi số ghế cũng có thẻ tọa độ 32 chiều.",
      liveRun: "position_embedding_table: shape (block_size=128, C=32) = 4.096 tham số định vị vị trí.",
      micro: '<span class="tv-chip">Ghế 0..127</span><span class="tv-chip hi">[128, 32]</span>'
    },
    {
      realLife: "Cho 4 câu thơ (8 chữ/câu) lên sân khấu nhận hồ sơ diễn viên: mỗi chữ mới chỉ biết 'mình là chữ gì'.",
      liveRun: "idx (4, 8) tra bảng chữ cái ➔ tok_emb có shape (B=4, T=8, C=32).",
      micro: '<span class="tv-chip">[4, 8]</span><span class="tv-chip hi">tok_emb: [4, 8, 32]</span>'
    },
    {
      realLife: "Phát số ghế [0, 1, ..., 7] cho 8 chữ trong câu để chữ 'n' đầu câu biết mình khác chữ 'n' cuối câu.",
      liveRun: "torch.arange(8) = [0..7] tra bảng ghế ➔ pos_emb có shape (T=8, C=32).",
      micro: '<span class="tv-chip">[0..7]</span><span class="tv-chip hi">pos_emb: [8, 32]</span>'
    },
    {
      realLife: "Gắn thẻ tên + số ghế lên áo từng chữ: giờ mỗi chữ vừa biết nghĩa của mình vừa biết chỗ ngồi trong câu!",
      liveRun: "PyTorch broadcast pos_emb (8, 32) cộng vào 4 câu tok_emb (4, 8, 32) ➔ x shape (4, 8, 32).",
      micro: '<span class="tv-chip">[4,8,32] + [8,32]</span><span class="tv-chip hi">➔ x: [4, 8, 32]</span>'
    }
  ];

  store["06_10"] = [
    {
      realLife: "Cắt tấm bìa tam giác đục lỗ: ngồi ở ghế số 2 chỉ được phép liếc về ghế 0, 1, 2; ghế 3..7 bị che kín.",
      liveRun: "tril shape (8, 8): hàng 0 là [1,0,0...], hàng 2 là [1,1,1,0,0,0,0,0].",
      micro: '<span class="tv-chip">1=nhìn</span><span class="tv-chip">0=che</span><span class="tv-chip hi">tril: [8, 8]</span>'
    },
    {
      realLife: "Lập bảng điểm nháp cho mọi cặp chữ trong câu, tạm cho tất cả đều bằng 0.0 trước khi phân bổ chú ý.",
      liveRun: "wei = torch.zeros((8, 8)) gồm 64 ô bằng 0.0 trên cùng device với dữ liệu.",
      micro: '<span class="tv-chip">0.0 toàn bảng</span><span class="tv-chip hi">wei: [8, 8]</span>'
    },
    {
      realLife: "Dùng bút đen xóa vĩnh viễn đáp án tương lai bằng dấu -inf để học sinh không thể quay cóp chữ đứng sau.",
      liveRun: "Nửa tam giác trên (28 ô với T=8) của wei bị ghi đè thành float('-inf').",
      micro: '<span class="tv-chip">tril==0 ➔ -inf</span><span class="tv-chip hi">Chặn tương lai</span>'
    },
    {
      realLife: "Chuyển bảng điểm sang tỷ lệ phần trăm: các ô -inf lập tức về 0%, còn quá khứ chia đều nhau tổng bằng 100%.",
      liveRun: "Hàng 2 của wei qua Softmax thành [0.333, 0.333, 0.333, 0, 0, 0, 0, 0].",
      micro: '<span class="tv-chip">e^(-inf)=0</span><span class="tv-chip hi">[0.33, 0.33, 0.33, 0..]</span>'
    },
    {
      realLife: "Chữ thứ 3 pha trộn trung bình cộng thông tin của cả 3 chữ đầu câu mà không hề rò rỉ chữ thứ 4.",
      liveRun: "wei (8, 8) @ x (4, 8, 32) ➔ out (4, 8, 32) gom ngữ cảnh quá khứ cho từng vị trí.",
      micro: '<span class="tv-chip">[8,8] @ [4,8,32]</span><span class="tv-chip hi">➔ out: [4, 8, 32]</span>'
    }
  ];

  store["06_11"] = [
    {
      realLife: "Mỗi chữ giơ câu hỏi Query đi soi nhãn Key của mọi chữ khác để chấm độ ăn ý, rồi chia √32 cho số khỏi vọt quá tay.",
      liveRun: "q (4,8,32) @ k^T (4,32,8) * (32^-0.5) ➔ wei shape (4, 8, 8) có độ lệch chuẩn ~1.0.",
      micro: '<span class="tv-chip">q @ kᵀ / √32</span><span class="tv-chip hi">wei: [4, 8, 8]</span>'
    },
    {
      realLife: "Đóng sập rèm che tương lai: dù chữ sau có hợp vần mấy cũng bị ép về -inf để giữ đúng luật sinh tuần tự.",
      liveRun: "Mọi cặp (i, j) với j > i trong wei (4, 8, 8) nhận giá trị -inf.",
      micro: '<span class="tv-chip">Causal Mask</span><span class="tv-chip hi">j &gt; i ➔ -inf</span>'
    },
    {
      realLife: "Bật đèn pin Softmax: chữ quá khứ nào khớp nhất với câu hỏi hiện tại sẽ nhận luồng sáng % mạnh nhất.",
      liveRun: "Chữ 'sơn' (câu 6) dồn ~62% chú ý về chữ vần ăn khớp; tổng mỗi hàng wei đúng bằng 1.0.",
      micro: '<span class="tv-chip">∑ hàng = 1.0</span><span class="tv-chip hi">Chú ý chọn lọc</span>'
    },
    {
      realLife: "Dùng tỷ lệ đèn pin gom túi thông tin Value (v) của các chữ liên quan về cho chữ hiện tại.",
      liveRun: "wei (4, 8, 8) @ v (4, 8, 32) ➔ out shape (4, 8, 32) giàu ngữ cảnh chọn lọc.",
      micro: '<span class="tv-chip">[4,8,8] @ [4,8,32]</span><span class="tv-chip hi">➔ out: [4, 8, 32]</span>'
    }
  ];

  store["06_12"] = [
    {
      realLife: "Viết hồ sơ tuyển 1 vị thám tử ngôn ngữ chuyên nghiệp biết tự hỏi – tự tra – tự tổng hợp.",
      liveRun: "class Head(nn.Module) đóng gói 1 đầu Attention hoàn chỉnh dùng trong MultiHeadAttention.",
      micro: '<span class="tv-chip hi">1 Thám tử Head</span>'
    },
    {
      realLife: "Cấp cho thám tử cuốn sổ ghi chép riêng vừa vặn 32 cột (head_size = 32) để không rối mắt.",
      liveRun: "Với n_embd=192 và 6 head, mỗi Head giữ head_size = 192 // 6 = 32 chiều.",
      micro: '<span class="tv-chip">192 ÷ 6</span><span class="tv-chip hi">head_size = 32</span>'
    },
    {
      realLife: "Trang bị 3 ống kính riêng (Key, Query, Value) nén véc-tơ 192 chiều của mỗi chữ xuống góc nhìn 32 chiều.",
      liveRun: "3 lớp Linear(192, 32, bias=False) tốn 3 × 6.144 = 18.432 tham số cho mỗi Head.",
      micro: '<span class="tv-chip">K, Q, V</span><span class="tv-chip hi">Linear(192 ➔ 32)</span>'
    },
    {
      realLife: "Gắn cố định tấm mặt nạ tam giác 128×128 lên khung máy trên GPU như thước kẻ chuẩn, không phải trọng số cần học.",
      liveRun: "self.tril shape (128, 128) lưu trong buffer: theo máy sang GPU nhưng không có gradient.",
      micro: '<span class="tv-chip">register_buffer</span><span class="tv-chip hi">tril: [128, 128]</span>'
    },
    {
      realLife: "Nhận câu thơ (192 chiều), thám tử tự tạo K-Q-V, soi điểm, che tương lai, chia % rồi nộp báo cáo 32 chiều.",
      liveRun: "x (B, T, 192) qua 1 Head trả về báo cáo shape (B, T, 32) (cắt mask self.tril[:T, :T]).",
      micro: '<span class="tv-chip">[B, T, 192]</span><span class="tv-chip hi">➔ [B, T, 32]</span>'
    }
  ];

  store["06_14"] = [
    {
      realLife: "Thành lập Ban thám tử 6 người: người soi thanh bằng-trắc, người bắt vần lưng, người giữ cấu trúc Hỏi-Đáp.",
      liveRun: "MultiHeadAttention điều phối 6 Head chạy song song trên cùng đầu vào 192 chiều.",
      micro: '<span class="tv-chip hi">n_head = 6</span><span class="tv-chip">6 góc nhìn</span>'
    },
    {
      realLife: "Tuyển đủ 6 thám tử Head(32) độc lập vào danh sách ModuleList để PyTorch quản lý và cập nhật trọng số cả 6 người.",
      liveRun: "self.heads gồm 6 Head(32) với 6 bộ K, Q, V tách biệt (tổng 110.592 tham số).",
      micro: '<span class="tv-chip">ModuleList</span><span class="tv-chip hi">6 × Head(32)</span>'
    },
    {
      realLife: "Đặt bàn họp tròn self.proj để 6 thám tử ghép báo cáo xong còn thảo luận chéo, kèm Dropout rèn tính độc lập.",
      liveRun: "self.proj: Linear(192, 192) = 37.056 tham số; Dropout(0.2) ngẫu nhiên tắt 20% kết nối khi train.",
      micro: '<span class="tv-chip">Linear(192➔192)</span><span class="tv-chip hi">Dropout 20%</span>'
    },
    {
      realLife: "Cả 6 thám tử nộp báo cáo 32 cột rồi dán liền cạnh nhau theo chiều ngang thành 1 bảng 192 cột đầy đủ.",
      liveRun: "torch.cat 6 tensor (B, T, 32) theo dim=-1 ➔ out có shape (B, T, 192).",
      micro: '<span class="tv-chip">6 × [B,T,32]</span><span class="tv-chip hi">➔ [B, T, 192]</span>'
    },
    {
      realLife: "Hòa trộn thông tin giữa 6 góc nhìn qua bàn họp proj rồi lọc nhẹ qua Dropout trước khi gửi tiếp lên tầng trên.",
      liveRun: "self.dropout(self.proj(out)) giữ nguyên shape (B, T, 192) với tổng 147.648 tham số/MHA.",
      micro: '<span class="tv-chip">[B, T, 192]</span><span class="tv-chip hi">➔ trộn ➔ [B, T, 192]</span>'
    }
  ];

  // =========================================================================
  // BÀI 07: FeedForward, Transformer Block, GPTMini & Training/Generation
  // =========================================================================
  store["07_5"] = [
    {
      realLife: "Sau khi họp nhóm (Attention), mỗi chữ về phòng riêng 'suy ngẫm độc lập' để tiêu hóa thông tin vừa nghe.",
      liveRun: "FeedForward (Position-wise MLP) xử lý song song từng vị trí token trong (B, T, 192).",
      micro: '<span class="tv-chip hi">Phòng suy ngẫm FFN</span>'
    },
    {
      realLife: "Lắp một dây chuyền tự động kiểu ống nối (Sequential): nguyên liệu vào đầu này, ra đầu kia không cần rẽ nhánh.",
      liveRun: "self.net đóng gói 4 lớp con nối tiếp nhau bên trong mỗi tầng Block.",
      micro: '<span class="tv-chip">nn.Sequential</span><span class="tv-chip hi">4 lớp nối tiếp</span>'
    },
    {
      realLife: "Mở rộng bàn nháp gấp 4 lần (192 ➔ 768 ô) để ghi chép thoải mái các suy luận tinh tế, lọc qua đường cong mượt GELU.",
      liveRun: "Linear(192, 768) = 148.224 tham số; GELU cho tín hiệu âm nhỏ đi qua êm thay vì cắt cụt.",
      micro: '<span class="tv-chip">192 ➔ 768 (×4)</span><span class="tv-chip hi">GELU()</span>'
    },
    {
      realLife: "Gấp gọn bàn nháp 768 ô về lại kích thước chuẩn 192 ô của tòa tháp, kèm Dropout chống học tủ.",
      liveRun: "Linear(768, 192) = 147.648 tham số; tổng 1 khối FeedForward có 295.872 tham số.",
      micro: '<span class="tv-chip">768 ➔ 192</span><span class="tv-chip hi">Dropout</span>'
    },
    {
      realLife: "Đưa mỗi chữ đi qua trọn chu kỳ: Mở rộng suy nghĩ ➔ Tinh lọc ➔ Nén gọn về đúng chuẩn 192 chiều.",
      liveRun: "x (B, T, 192) ➔ (B, T, 768) ➔ (B, T, 192), giữ nguyên shape để ghép vào đường Residual.",
      micro: '<span class="tv-chip">[B,T,192]</span><span class="tv-chip">➔ [B,T,768]</span><span class="tv-chip hi">➔ [B,T,192]</span>'
    }
  ];

  store["07_8"] = [
    {
      realLife: "Thiết kế 1 tầng lầu tiêu chuẩn của tòa tháp GPT: chia đều ngân sách 192 chiều cho 6 thám tử (32 chiều/người).",
      liveRun: "Block(192, 6) tính head_size = 192 // 6 = 32; mỗi tầng chứa ~444.288 tham số.",
      micro: '<span class="tv-chip">Block</span><span class="tv-chip hi">192÷6 = 32/head</span>'
    },
    {
      realLife: "Trong mỗi tầng đều lắp đủ 2 phòng: Phòng họp giao tiếp giữa các chữ (sa) và Phòng suy ngẫm cá nhân (ffwd).",
      liveRun: "self.sa (147.648 params) + self.ffwd (295.872 params) phối hợp trao đổi và xử lý sâu.",
      micro: '<span class="tv-chip">sa (họp)</span><span class="tv-chip hi">ffwd (nghĩ)</span>'
    },
    {
      realLife: "Đặt 2 chiếc ổn áp LayerNorm ngay trước cửa mỗi phòng để tín hiệu điện áp không bao giờ tăng vọt hay tắt lịm.",
      liveRun: "ln1 và ln2 chuẩn hóa trung bình=0, độ lệch chuẩn=1 trên trục 192 chiều (384 params mỗi lớp).",
      micro: '<span class="tv-chip">Pre-LN</span><span class="tv-chip hi">ln1, ln2: [192]</span>'
    },
    {
      realLife: "Mở đường cao tốc tắt Residual: giữ nguyên dòng chảy gốc x rồi cộng thêm phần góp ý từ phòng họp Attention.",
      liveRun: "x = x + self.sa(self.ln1(x)) giúp gradient truyền thẳng khi backward qua nhiều tầng.",
      micro: '<span class="tv-chip">x + sa(ln1(x))</span><span class="tv-chip hi">Cao tốc tắt #1</span>'
    },
    {
      realLife: "Tiếp tục giữ làn cao tốc x và cộng thêm phần suy ngẫm từ FeedForward trước khi đi thang máy lên tầng trên.",
      liveRun: "x = x + self.ffwd(self.ln2(x)) trả về tensor (B, T, 192) hoàn tất 1 Transformer Block.",
      micro: '<span class="tv-chip">x + ffwd(ln2(x))</span><span class="tv-chip hi">Ra: [B, T, 192]</span>'
    }
  ];

  store["07_9"] = [
    {
      realLife: "Xây sảnh tầng trệt tòa tháp GPTMini: đặt quầy nhận dạng 126 ký tự và bảng đánh số 128 ghế ngồi.",
      liveRun: "token_emb (126×192 = 24.192) + pos_emb (128×192 = 24.576) = 48.768 tham số tầng trệt.",
      micro: '<span class="tv-chip">tok: [126,192]</span><span class="tv-chip hi">pos: [128,192]</span>'
    },
    {
      realLife: "Chồng 4 tầng Block liên tiếp làm thân tháp, lắp ổn áp sân thượng ln_f và loa phát thanh chấm điểm 126 chữ.",
      liveRun: "4 Block (~1.777M) + ln_f (384) + lm_head (24.318) ➔ tổng cộng đúng 1.850.622 (~1.85M) tham số!",
      micro: '<span class="tv-chip">4×Block</span><span class="tv-chip">lm_head: 192➔126</span><span class="tv-chip hi">1.85M params</span>'
    },
    {
      realLife: "Đưa câu thơ từ sảnh trệt leo xuyên 4 tầng tháp để thấu hiểu ngữ cảnh rồi phát ra bảng điểm ở sân thượng.",
      liveRun: "idx (64, 128) ➔ x (64, 128, 192) ➔ 4 Block ➔ ln_f ➔ lm_head ➔ logits shape (64, 128, 126).",
      micro: '<span class="tv-chip">[64, 128]</span><span class="tv-chip">➔ [64, 128, 192]</span><span class="tv-chip hi">➔ [64, 128, 126]</span>'
    },
    {
      realLife: "Trải phẳng toàn bộ 64×128 ô dự đoán thành 8.192 câu hỏi nhỏ để Cross-Entropy chấm phạt một lần duy nhất.",
      liveRun: "logits.view(8192, 126) so với targets.view(8192) trả về loss vô hướng (vd 4.84 ➔ 1.48).",
      micro: '<span class="tv-chip">8.192 câu đố</span><span class="tv-chip hi">loss: 1 con số</span>'
    }
  ];

  store["07_13"] = [
    {
      realLife: "Vào phòng thi thử: tắt máy quay nháp đạo hàm (@no_grad) và khóa Dropout (model.eval) để chấm điểm cho công bằng.",
      liveRun: "Tiết kiệm ~50% VRAM GPU T4 và cho tốc độ tính loss nhanh gấp đôi khi kiểm tra định kỳ.",
      micro: '<span class="tv-chip">no_grad()</span><span class="tv-chip hi">eval() tắt Dropout</span>'
    },
    {
      realLife: "Bốc ngẫu nhiên 100 đề tập ôn và 100 đề thi thử tính điểm trung bình cho chuẩn xác, xong rồi mở lại chế độ học.",
      liveRun: "Sau 3.000 bước, estimate_loss() báo train ~1.39, val ~1.48 (không bị học vẹt quá đà).",
      micro: '<span class="tv-chip">100 lô TB</span><span class="tv-chip hi">val loss ~1.48</span>'
    },
    {
      realLife: "Thuê kỹ sư trưởng AdamW cầm cờ lê điều chỉnh cả 1.850.622 núm vặn với bước xoay vừa phải lr = 0.001.",
      liveRun: "AdamW(lr=1e-3) tự động cân chỉnh bước xoay riêng cho từng tham số trong 1.85M trọng số.",
      micro: '<span class="tv-chip">AdamW</span><span class="tv-chip hi">lr = 1e-3 (1.85M)</span>'
    },
    {
      realLife: "Chạy 3.000 hiệp luyện tập: mỗi hiệp bốc 64 đoạn thơ dài 128 chữ đưa vào tòa tháp để dự đoán và chấm sai số.",
      liveRun: "xb, yb shape (64, 128) = 8.192 ký tự/bước; loss giảm từ 4.84 (bước 0) xuống ~1.48 (bước 3000).",
      micro: '<span class="tv-chip">3.000 bước</span><span class="tv-chip hi">4.84 ➔ 1.48</span><div class="tv-bar"><span style="width:82%"></span></div>'
    },
    {
      realLife: "Xóa phấn bảng cũ (zero_grad), đo độ dốc sai số ngược từ sân thượng xuống tầng trệt (backward) rồi vặn núm (step).",
      liveRun: "Mỗi vòng cập nhật mất ~80 ms trên GPU T4; toàn bộ 3.000 bước hoàn tất trong ~4 phút.",
      micro: '<span class="tv-chip">~80 ms/bước</span><span class="tv-chip hi">~4 phút GPU T4</span>'
    }
  ];

  store["07_15"] = [
    {
      realLife: "Mở máy viết thơ tự động: từ câu mồi ban đầu, máy tự gõ nối tiếp từng chữ một cho đủ số chữ yêu cầu.",
      liveRun: "generate(idx, max_new_tokens=200) chạy vòng lặp tự hồi quy (autoregressive) 200 lượt.",
      micro: '<span class="tv-chip">Mồi idx</span><span class="tv-chip hi">200 chữ mới</span>'
    },
    {
      realLife: "Chiếu kính lúp tối đa 128 chữ gần nhất ở đuôi bài thơ, vì bàn ghế tòa tháp chỉ có đúng 128 chỗ ngồi.",
      liveRun: "Nếu chuỗi idx dài 150 chữ, idx[:, -128:] cắt lấy đúng 128 ký tự cuối để không lỗi index.",
      micro: '<span class="tv-chip">Cửa sổ trượt</span><span class="tv-chip hi">T ≤ 128 ghế</span>'
    },
    {
      realLife: "Đọc bảng điểm dự đoán tại đúng chữ cuối cùng vừa viết để chọn ra chữ tiếp theo ngay sau nó.",
      liveRun: "self(idx_cond) trả (1, T, 126) ➔ trích logits[:, -1, :] còn shape (1, 126).",
      micro: '<span class="tv-chip">[1, T, 126]</span><span class="tv-chip hi">➔ cuối: [1, 126]</span>'
    },
    {
      realLife: "Đổi 126 điểm số thành % khả năng rồi quay chiếc nón kỳ diệu multinomial chọn 1 chữ mới (giàu biến hóa hơn chọn cứng).",
      liveRun: "F.softmax ➔ probs (1, 126) ➔ multinomial chọn idx_next shape (1, 1), vd ký tự 'ă' hoặc 'n'.",
      micro: '<span class="tv-chip">probs: [1, 126]</span><span class="tv-chip hi">idx_next: [1, 1]</span>'
    },
    {
      realLife: "Dán chữ mới vừa quay trúng vào đuôi bài thơ đang viết để làm manh mối đoán tiếp chữ kế sau.",
      liveRun: "idx shape (1, T) nối thêm (1, 1) thành (1, T+1); lặp xong trả về bài thơ lục bát hoàn chỉnh.",
      micro: '<span class="tv-chip">cat(dim=1)</span><span class="tv-chip hi">[1, T] ➔ [1, T+1]</span>'
    }
  ];

  // =========================================================================
  // BÀI 08: Load Checkpoint, Temperature + Top-k, SFT Q&A Chatbot
  // =========================================================================
  store["08_3"] = [
    {
      realLife: "Mở chiếc hộp đen chứa 'ký ức đã luyện' từ ổ cứng đặt lên bàn GPU mà không phải học lại từ đầu 4 phút.",
      liveRun: "torch.load('gpt_mini_kieu.pt') nạp tệp ~7.4 MB gồm 3 khóa: 'model', 'config', 'chars'.",
      micro: '<span class="tv-chip">~7.4 MB</span><span class="tv-chip hi">model · config · chars</span>'
    },
    {
      realLife: "Mở đúng cuốn từ điển 126 chữ cái đi kèm trong hộp để đảm bảo mã số chữ 'T' hoặc 'ă' khớp 100% lúc học.",
      liveRun: "ckpt['chars'] dựng lại stoi và itos đúng 126 ký tự Unicode chuẩn NFC.",
      micro: '<span class="tv-chip">126 ký tự</span><span class="tv-chip hi">stoi &amp; itos khớp 100%</span>'
    },
    {
      realLife: "Dựng lên bộ khung xương tòa tháp GPTMini 4 tầng trống rỗng trên GPU, các núm vặn lúc này còn ngẫu nhiên.",
      liveRun: "model = GPTMini().to(device) cấp phát đúng kiến trúc 1.850.622 tham số.",
      micro: '<span class="tv-chip">Khung rỗng</span><span class="tv-chip hi">1.85M params</span>'
    },
    {
      realLife: "Rót chính xác từng con số ký ức trong file vào đúng từng núm vặn trên khung tháp (khớp không lệch 1 khóa).",
      liveRun: "load_state_dict(ckpt['model']) báo &lt;All keys matched successfully&gt; cho toàn bộ 1.85M trọng số.",
      micro: '<span class="tv-chip">load_state_dict</span><span class="tv-chip hi">100% matched</span>'
    },
    {
      realLife: "Chuyển bộ não sang chế độ biểu diễn (tắt Dropout) để sẵn sàng sáng tác thơ Kiều chỉ trong tích tắc.",
      liveRun: "model.eval() khóa cố định Dropout, sinh 200 ký tự lục bát ngay lập tức không cần train thêm.",
      micro: '<span class="tv-chip">eval()</span><span class="tv-chip hi">Sẵn sàng sinh thơ!</span>'
    }
  ];

  store["08_7"] = [
    {
      realLife: "Nâng cấp máy viết thơ thêm 2 núm chỉnh: núm Nhiệt độ (độ bay bổng) và núm Top-k (chỉ giữ ứng viên tinh hoa).",
      liveRun: "generate_pro mặc định temperature=0.8 (khá mạch lạc), top_k=10 (lọc bỏ 116 chữ nhiễu).",
      micro: '<span class="tv-chip">T=0.8</span><span class="tv-chip hi">top_k=10</span>'
    },
    {
      realLife: "Chia điểm dự đoán cho T=0.8: giống tăng độ tương phản ảnh, làm chữ đứng đầu nổi bật hẳn lên trước chữ dở.",
      liveRun: "logits = [4.0, 2.0, 0.5] chia 0.8 vọt thành [5.0, 2.5, 0.625], nới rộng khoảng cách điểm.",
      micro: '<span class="tv-chip">logits / 0.8</span><span class="tv-chip hi">Giãn đỉnh xác suất</span>'
    },
    {
      realLife: "Lập bảng xếp hạng Top 10 ứng viên sáng giá nhất rồi gạch một vạch chuẩn ngay dưới điểm người đứng hạng 10.",
      liveRun: "torch.topk(logits, 10) trả mảng v shape (1, 10); v[:, [-1]] là điểm sàn của hạng 10.",
      micro: '<span class="tv-chip">Top 10/126</span><span class="tv-chip hi">Mốc: v[:, -1]</span>'
    },
    {
      realLife: "Loại thẳng tay toàn bộ 116 ký tự yếu kém đứng dưới vạch chuẩn bằng dấu -inf để máy không bao giờ gõ bậy.",
      liveRun: "116 ô có logits &lt; điểm hạng 10 bị gán thành -inf, chỉ còn 10 ứng viên hợp lý nhất.",
      micro: '<span class="tv-chip">116 chữ ➔ -inf</span><span class="tv-chip hi">Giữ 10 chữ</span>'
    },
    {
      realLife: "Softmax tự biến 116 chữ -inf thành 0%, chỉ quay số chọn ngẫu nhiên trong Top 10 chữ đẹp rồi nối vào bài thơ.",
      liveRun: "100% xác suất dồn vào Top 10 ➔ câu thơ sinh ra vừa đúng chính tả, vừa giữ vần điệu tự nhiên.",
      micro: '<span class="tv-chip">116 chữ=0%</span><span class="tv-chip hi">Quay trong Top 10</span>'
    }
  ];

  store["08_12"] = [
    {
      realLife: "Soạn bộ thẻ ghi nhớ Hỏi – Đáp mẫu mực: mặt trước hỏi về nhan sắc Thúy Kiều, mặt sau là hai câu Kiều chuẩn xác.",
      liveRun: "Mẫu 1 khởi tạo cấu trúc 'Hỏi: ...\\nĐáp: Làn thu thủy nét xuân sơn...' trong sft_conversations.",
      micro: '<span class="tv-chip">SFT Flashcard #1</span><span class="tv-chip hi">Hỏi ➔ Đáp</span>'
    },
    {
      realLife: "Bổ sung thêm nhiều thẻ Hỏi – Đáp về tài năng cầm kỳ thi họa, cảnh chiều tà để AI nắm đa dạng chủ đề.",
      liveRun: "Các cặp hội thoại tiếp theo dạy mô hình ánh xạ câu hỏi vào đúng đoạn thơ Truyện Kiều tương ứng.",
      micro: '<span class="tv-chip">Đa chủ đề</span><span class="tv-chip hi">Tài năng · Cảnh tà</span>'
    },
    {
      realLife: "Dán các tấm thẻ thành một cuốn sổ tay hội thoại và photo nhân bản 50 lần cho mô hình luyện nhuần nhuyễn khuôn mẫu.",
      liveRun: "sft_text ghép nối toàn bộ các đoạn hội thoại rồi lặp ×50, đủ độ dài để cắt batch (32, 128).",
      micro: '<span class="tv-chip">join × 50</span><span class="tv-chip hi">Giáo trình SFT</span>'
    },
    {
      realLife: "Dịch cuốn sổ tay Hỏi – Đáp qua đúng bảng mã stoi 126 ký tự của mô hình gốc và đưa sẵn lên GPU.",
      liveRun: "sft_data là Tensor 1 chiều kiểu torch.long nằm trên device, giữ nguyên vocab_size=126.",
      micro: '<span class="tv-chip">stoi (126)</span><span class="tv-chip hi">sft_data trên GPU</span>'
    }
  ];

  store["08_13"] = [
    {
      realLife: "Chỉnh núm tốc độ học nhỏ lại gấp 10 lần (lr=1e-4) như uốn nắn nhẹ giọng nói để AI học cách thưa gửi mà không quên thơ.",
      liveRun: "sft_optimizer = AdamW(lr=1e-4) tinh chỉnh trên nền 1.85M trọng số đã Pre-train ở Bài 07.",
      micro: '<span class="tv-chip">Pretrain: 1e-3</span><span class="tv-chip hi">SFT: 1e-4 (×0.1)</span>'
    },
    {
      realLife: "Ôn luyện nhanh 400 hiệp trên tập thẻ Hỏi – Đáp: chỉ sau ~30 giây, mô hình thuộc làu khuôn phép trả lời.",
      liveRun: "400 bước (batch=32, block=128) kéo SFT loss giảm nhanh xuống ~0.35 trên GPU T4.",
      micro: '<span class="tv-chip">400 bước (~30s)</span><span class="tv-chip hi">loss ~0.35</span><div class="tv-bar"><span style="width:92%"></span></div>'
    },
    {
      realLife: "Bọc câu hỏi của bạn vào đúng chiếc phong bì 'Hỏi: ...\\nĐáp: ' để kích hoạt phản xạ trả lời đã luyện ở bước trên.",
      liveRun: "prompt = 'Hỏi: Nhan sắc Thúy Kiều thế nào?\\nĐáp: ' ➔ mã hóa thành idx shape (1, T) trên GPU.",
      micro: '<span class="tv-chip">Bọc khuôn mẫu</span><span class="tv-chip hi">idx: [1, T]</span>'
    },
    {
      realLife: "Cho mô hình viết tiếp tối đa 90 chữ với Temperature thấp (0.5) & Top-5 cho chắc chắn, rồi cắt gọn phần sau 'Đáp: '.",
      liveRun: "generate_pro(..., T=0.5, top_k=5) xuất đúng cặp lục bát trả lời và dừng trước '\\nHỏi:' tiếp theo.",
      micro: '<span class="tv-chip">T=0.5 · top_k=5</span><span class="tv-chip hi">Trả lời chuẩn Kiều!</span>'
    }
  ];
})(window);
