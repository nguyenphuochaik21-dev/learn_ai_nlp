// Dữ liệu Bài giảng Code chi tiết & Ví dụ sống động từng dòng cho người Non-IT (Bài 05 -> Bài 08)
module.exports = {
  "05_6": {
    introText: "Chúng ta cùng bấm qua từng dòng để giải phẫu hàm bốc đề thi get_batch(split) — cỗ máy tự động rút hàng chục câu thơ ngẫu nhiên cùng lúc để dạy GPU học theo lô nhé!",
    introSpoken: "Chúng ta cùng bấm qua từng dòng để giải phẫu hàm bốc đề thi gét bát, cỗ máy tự động rút hàng chục câu thơ ngẫu nhiên cùng lúc để dạy Gờ-Pê-U học theo lô nhé!",
    analogy: "Hãy tưởng tượng tập huấn luyện Truyện Kiều dài 93.528 chữ là một cuộn băng giấy dài. Mỗi lần gọi get_batch('train'), máy nhắm mắt chấm ngẫu nhiên 4 vị trí trên cuộn băng, tại mỗi vị trí cắt ra đúng 8 chữ liên tiếp làm đề bài x, và lấy chữ đứng sau làm đáp án y!",
    lines: [
      {
        exp: "Ở dòng số 1: Hàm get_batch nhận tham số split: nếu truyền vào 'train' thì máy mở cuốn sách ôn luyện train_data (90% đầu), còn nếu khác thì mở đề thi thử val_data (10% cuối).",
        spoken: "Ở dòng số một: Hàm gét bát nhận tham số sờ-pờ-lít: nếu truyền vào trên thì máy mở cuốn sách ôn luyện trên đa-ta chín mươi phần trăm đầu, còn nếu khác thì mở đề thi thử van đa-ta mười phần trăm cuối.",
        simIn: "📥 Tham số split = 'train'",
        simOp: "⚖️ Kiểm tra split == 'train' (Đúng) ➔ chọn kho dữ liệu train_data",
        simOut: "💾 data trỏ vào 93.528 mã số huấn luyện"
      },
      {
        exp: "Ở dòng số 2: Hàm torch.randint(...) gieo xúc xắc rút ngẫu nhiên batch_size (ví dụ 4) vị trí bắt đầu bất kỳ trong văn bản (trừ hao block_size chữ cuối để cắt không bị hụt).",
        spoken: "Ở dòng số hai: Hàm tót chấm ran-in gieo xúc xắc rút ngẫu nhiên bát sai, ví dụ bốn vị trí bắt đầu bất kỳ trong văn bản, trừ hao bờ-lốc sai chữ cuối để cắt không bị hụt.",
        simIn: "📥 Khoảng hợp lệ từ 0 đến len(data) - 8",
        simOp: "🎲 Bốc ngẫu nhiên 4 số thứ tự bắt đầu trong văn bản",
        simOut: "💾 ix = tensor([102, 5410, 88, 2901]) (4 vị trí ngẫu nhiên)"
      },
      {
        exp: "Ở dòng số 3: Tại mỗi vị trí i trong 4 vị trí ix vừa bốc, máy cắt một đoạn dài block_size (8 chữ) rồi dùng torch.stack xếp chồng 4 đoạn đó thành bảng đề bài x kích thước 4 hàng nhân 8 cột.",
        spoken: "Ở dòng số ba: Tại mỗi vị trí i trong bốn vị trí vừa bốc, máy cắt một đoạn dài bờ-lốc sai tám chữ rồi dùng tót chấm sờ-tắc xếp chồng bốn đoạn đó thành bảng đề bài ích kích thước bốn hàng nhân tám cột.",
        simIn: "📥 4 vị trí bắt đầu i trong ix",
        simOp: "✂️ Cắt 4 đoạn dài 8 chữ ➔ torch.stack xếp thành khay 4 hàng × 8 cột",
        simOut: "💾 x có kích thước (4 câu, 8 chữ đề bài)"
      },
      {
        exp: "Ở dòng số 4: Tương tự, máy lấy ký tự đứng ngay sau mỗi đoạn là data[i + block_size] rồi xếp lại thành cột đáp án y (trong Colab ta còn trượt cả đoạn i+1..i+block_size+1 để tận dụng đủ 8 câu đố song song!).",
        spoken: "Ở dòng số bốn: Tương tự, máy lấy ký tự đứng ngay sau mỗi đoạn là đa-ta tại i cộng bờ-lốc sai rồi xếp lại thành cột đáp án y, và trong Cô-láp ta còn trượt cả đoạn để tận dụng đủ tám câu đố song song!",
        simIn: "📥 Vị trí ngay sau đoạn đề bài (i + 8)",
        simOp: "🎯 Nhặt chữ thứ 9 của mỗi câu làm đáp án đúng cần đoán",
        simOut: "💾 y có kích thước (4,) — 4 đáp án cho 4 câu"
      },
      {
        exp: "Cuối cùng ở dòng số 5: Lệnh .to(device) chuyển cả khay đề bài x và đáp án y sang bộ nhớ card đồ họa GPU rồi trả về cho vòng lặp huấn luyện!",
        spoken: "Cuối cùng ở dòng số năm: Lệnh tu đi-vai chuyển cả khay đề bài ích và đáp án y sang bộ nhớ cạc đồ họa Gờ-Pê-U rồi trả về cho vòng lặp huấn luyện!",
        simIn: "📥 Cặp Tensor (x, y) vừa cắt trên CPU",
        simOp: "🚀 Đẩy tốc hành (x, y) sang bộ nhớ siêu tốc của GPU",
        simOut: "📤 Trả về (x, y) nằm sẵn trên GPU"
      }
    ]
  },

  "05_10": {
    introText: "Chúng ta cùng giải phẫu 4 dòng lệnh PyTorch thực hiện phép tra bản đồ tọa độ Embedding và nối đuôi tọa độ bằng lệnh .view(B, -1) trong Bài 05 nhé!",
    introSpoken: "Chúng ta cùng giải phẫu bốn dòng lệnh Pai-tót thực hiện phép tra bản đồ tọa độ Em-bét-đinh và nối đuôi tọa độ bằng lệnh viu trong Bài không năm nhé!",
    analogy: "Hãy hình dung mỗi chữ cái khi đi qua bảng Embedding sẽ biến thành một 'hồ sơ cá nhân' gồm 32 con số. Vì mỗi câu đề bài có 8 chữ đứng cạnh nhau, lệnh .view(B, -1) giống như việc trải phẳng cả 8 bản hồ sơ đó nối đuôi nhau trên một mặt bàn dài (8 × 32 = 256 con số) để mạng nơ-ron nhìn thấy cả 8 chữ cùng lúc!",
    lines: [
      {
        exp: "Ở dòng số 1: Lệnh nn.Embedding(num_embeddings=126, embedding_dim=32) tạo ra bảng tra tọa độ cho 126 ký tự, trong đó mỗi ký tự được gắn một dãy gồm 32 con số tọa độ học được.",
        spoken: "Ở dòng số một: Lệnh en-en chấm Em-bét-đinh tạo ra bảng tra tọa độ cho một trăm hai mươi sáu ký tự, trong đó mỗi ký tự được gắn một dãy gồm ba mươi hai con số tọa độ học được.",
        simIn: "📥 126 ký tự từ điển, mỗi ký tự 32 chiều",
        simOp: "🗺️ Khởi tạo bảng bản đồ 126 hàng × 32 cột (4.032 tham số)",
        simOut: "💾 emb_table: bảng tra (126, 32)"
      },
      {
        exp: "Ở dòng số 2: Khi đưa lô đề bài x kích thước (4 câu, 8 chữ) vào emb_table(x), máy lập tức thay thế mỗi mã số chữ cái bằng véc-tơ 32 số, tạo ra khối 3 chiều tok_emb (4, 8, 32).",
        spoken: "Ở dòng số hai: Khi đưa lô đề bài ích kích thước bốn câu tám chữ vào bảng tra, máy lập tức thay thế mỗi mã số chữ cái bằng véc-tơ ba mươi hai số, tạo ra khối ba chiều tốc em-bét bốn, tám, ba mươi hai.",
        simIn: "📥 Khay đề bài x kích thước (4 câu, 8 chữ)",
        simOp: "🔍 Mỗi chữ lấy ra 32 con số tọa độ từ bảng emb_table",
        simOut: "💾 tok_emb có kích thước 3 chiều: (4, 8, 32)"
      },
      {
        exp: "Ở dòng số 3: Lệnh B, T, C = tok_emb.shape tách lấy 3 con số kích thước của khối: B = 4 (số câu trong lô), T = 8 (độ dài câu), và C = 32 (số chiều tọa độ mỗi chữ).",
        spoken: "Ở dòng số ba: Lệnh Bê phẩy Tê phẩy Xê bằng tốc em-bét chấm sếp tách lấy ba con số kích thước của khối: Bê bằng bốn câu, Tê bằng tám chữ, và Xê bằng ba mươi hai chiều tọa độ.",
        simIn: "📥 Thuộc tính tok_emb.shape = (4, 8, 32)",
        simOp: "📦 Gán lần lượt vào 3 biến: B = 4, T = 8, C = 32",
        simOut: "💾 B = 4 | T = 8 | C = 32"
      },
      {
        exp: "Và ở dòng số 4: Lệnh tok_emb.view(B, -1) giữ nguyên B = 4 hàng (4 câu), còn tham số -1 bảo PyTorch tự nhân gộp 8 chữ × 32 số thành một hàng dài 256 con số trên mỗi câu!",
        spoken: "Và ở dòng số bốn: Lệnh tốc em-bét chấm viu Bê phẩy âm một giữ nguyên bốn hàng ứng với bốn câu, còn tham số âm một bảo Pai-tót tự nhân gộp tám chữ nhân ba mươi hai số thành một hàng dài hai trăm năm mươi sáu con số trên mỗi câu!",
        simIn: "📥 Khối 3 chiều tok_emb (4, 8, 32)",
        simOp: "📏 Duỗi phẳng 8 véc-tơ 32 số nối đuôi nhau: 8 × 32 = 256",
        simOut: "💾 flat_emb có kích thước 2 chiều: (4, 256)"
      }
    ]
  },

  "05_13": {
    introText: "Hãy bấm qua từng dòng code để tự tay lắp ráp hoàn chỉnh lớp mô hình mạng nơ-ron đa tầng MLPLM biết nhìn liền lúc 8 chữ để đoán chữ thứ 9!",
    introSpoken: "Hãy bấm qua từng dòng cốt để tự tay lắp ráp hoàn chỉnh lớp mô hình mạng nơ-ron đa tầng Em-Eo-Pi biết nhìn liền lúc tám chữ để đoán chữ thứ chín!",
    analogy: "Mô hình MLPLM giống như một nhà máy 3 phân xưởng: Phân xưởng 1 (emb) đổi 8 chữ thành 8×32 = 256 con số tọa độ; Phân xưởng 2 (fc1 + Tanh) trộn cả 256 con số đó để suy nghĩ trong 128 nơ-ron ẩn; Phân xưởng 3 (fc2) chấm điểm cho 126 chữ cái tiếp theo!",
    lines: [
      {
        exp: "Ở dòng số 1: Khai báo bản thiết kế lớp mô hình MLPLM kế thừa từ nn.Module của PyTorch.",
        spoken: "Ở dòng số một: Khai báo bản thiết kế lớp mô hình Em-Eo-Pi kế thừa từ en-en chấm Mô-đun của Pai-tót.",
        simIn: "📥 Khuôn mẫu nn.Module",
        simOp: "🏗️ Mở bản thiết kế mạng ngôn ngữ đa tầng MLPLM",
        simOut: "✅ Khởi tạo khung mô hình MLPLM"
      },
      {
        exp: "Ở dòng số 2: Trong hàm __init__, ta lắp phân xưởng đầu tiên là bảng tra tọa độ self.emb = nn.Embedding(126, 32) cho 126 ký tự.",
        spoken: "Ở dòng số hai: Trong hàm i-nít, ta lắp phân xưởng đầu tiên là bảng tra tọa độ en-en chấm Em-bét-đinh một trăm hai mươi sáu phẩy ba mươi hai cho một trăm hai mươi sáu ký tự.",
        simIn: "📥 Từ điển 126 chữ, tọa độ 32 chiều",
        simOp: "🗺️ Tạo bảng tọa độ self.emb (126 × 32 = 4.032 tham số)",
        simOut: "💾 self.emb sẵn sàng đổi chữ thành tọa độ"
      },
      {
        exp: "Ở dòng số 3: Ta lắp tầng trộn tuyến tính thứ nhất self.fc1 = nn.Linear(8 * 32, 128) nhận 256 số đầu vào để tổng hợp thành 128 đặc trưng ẩn, đi kèm hàm uốn cong phi tuyến nn.Tanh().",
        spoken: "Ở dòng số ba: Ta lắp tầng trộn tuyến tính thứ nhất nhận hai trăm năm mươi sáu số đầu vào để tổng hợp thành một trăm hai mươi tám đặc trưng ẩn, đi kèm hàm uốn cong phi tuyến Tanh.",
        simIn: "📥 8 chữ × 32 số = 256 đầu vào",
        simOp: "🧠 Lắp tầng ẩn fc1 (256 ➔ 128) và bộ uốn cong Tanh()",
        simOut: "💾 self.fc1 và self.act đã lắp xong"
      },
      {
        exp: "Ở dòng số 4: Ta lắp tầng đầu ra self.fc2 = nn.Linear(128, 126) để chiếu từ 128 nơ-ron suy nghĩ ra 126 điểm số dự đoán cho 126 chữ cái trong từ điển.",
        spoken: "Ở dòng số bốn: Ta lắp tầng đầu ra en-en chấm Li-ni-ơ chiếu từ một trăm hai mươi tám nơ-ron suy nghĩ ra một trăm hai mươi sáu điểm số dự đoán cho một trăm hai mươi sáu chữ cái trong từ điển.",
        simIn: "📥 128 đặc trưng ẩn từ tầng trước",
        simOp: "🎯 Lắp tầng quyết định fc2 (128 ➔ 126 điểm dự đoán)",
        simOut: "💾 self.fc2 sẵn sàng xuất bảng điểm logits"
      },
      {
        exp: "Ở dòng số 5: Trong hàm forward, dữ liệu x đi một mạch: tra tọa độ emb(x) ➔ duỗi phẳng .view(B, -1) thành 256 số ➔ qua tầng ẩn fc1 ➔ uốn cong act (Tanh) ➔ qua fc2 ra điểm logits!",
        spoken: "Ở dòng số năm: Trong hàm pho-guốt, dữ liệu ích đi một mạch: tra tọa độ em-bét, duỗi phẳng bằng viu thành hai trăm năm mươi sáu số, qua tầng ẩn ép-xê một, uốn cong Tanh, rồi qua ép-xê hai ra điểm lô-gít!",
        simIn: "📥 Đề bài x kích thước (32 câu, 8 chữ)",
        simOp: "⚡ (32,8) ➔ emb (32,8,32) ➔ view (32,256) ➔ fc1+Tanh (32,128) ➔ fc2",
        simOut: "💾 logits có kích thước (32, 126)"
      },
      {
        exp: "Và ở dòng số 6: Nếu có truyền vào đáp án thật y, máy gọi hàm F.cross_entropy(logits, y) để chấm điểm phạt loss — nhờ nhìn được 8 chữ, Loss giảm sâu xuống ~1.98 (thắng xa mức 2.27 của Bigram)!",
        spoken: "Và ở dòng số sáu: Nếu có truyền vào đáp án thật y, máy gọi hàm cờ-rót en-trô-pi để chấm điểm phạt lót; nhờ nhìn được tám chữ, Lót giảm sâu xuống một phẩy chín mươi tám, thắng xa mức hai phẩy hai mươi bảy của Bai-gờ-ram!",
        simIn: "📥 Điểm dự đoán logits (32, 126) và đáp án y (32,)",
        simOp: "📏 Chấm điểm phạt Cross-Entropy và trả về kết quả",
        simOut: "🎉 Trả về (logits, loss ≈ 1.98 sau khi học)"
      }
    ]
  },

  "06_5": {
    introText: "Chúng ta cùng bấm qua từng dòng trong hộp giải phẫu code Bài 06 để xem cách Transformer cộng 'tọa độ chữ cái' với 'tọa độ số ghế ngồi' như thế nào nhé!",
    introSpoken: "Chúng ta cùng bấm qua từng dòng trong hộp giải phẫu cốt Bài không sáu để xem cách Tran-pho-mơ cộng tọa độ chữ cái với tọa độ số ghế ngồi như thế nào nhé!",
    analogy: "Vì cơ chế Attention nhìn tất cả các chữ cùng một lúc nên nếu không đánh số thứ tự, nó sẽ không phân biệt được câu 'Trăm năm' với câu đảo lộn 'năm Trăm'. Giải pháp cực kỳ thông minh: phát cho mỗi chữ một tấm vé ghi tọa độ ghế ngồi (Positional Embedding) rồi cộng thẳng vào tọa độ của chữ đó!",
    lines: [
      {
        exp: "Ở dòng số 1: Lệnh nn.Embedding(vocab_size, C) tạo bảng tra tọa độ ngữ nghĩa cho 126 ký tự trong từ điển, mỗi ký tự là một véc-tơ C chiều (ví dụ C = 32).",
        spoken: "Ở dòng số một: Lệnh en-en chấm Em-bét-đinh tạo bảng tra tọa độ ngữ nghĩa cho một trăm hai mươi sáu ký tự trong từ điển, mỗi ký tự là một véc-tơ Xê chiều, ví dụ ba mươi hai chiều.",
        simIn: "📥 vocab_size = 126, số chiều C = 32",
        simOp: "🔤 Tạo bảng tọa độ nội dung chữ cái (126 × 32)",
        simOut: "💾 token_embedding_table: (126, 32)"
      },
      {
        exp: "Ở dòng số 2: Lệnh nn.Embedding(block_size, C) tạo thêm bảng tra tọa độ ghế ngồi cho các vị trí từ ghế số 0 đến ghế số block_size - 1 (tối đa 128 ghế).",
        spoken: "Ở dòng số hai: Lệnh en-en chấm Em-bét-đinh tạo thêm bảng tra tọa độ ghế ngồi cho các vị trí từ ghế số không đến ghế số bờ-lốc sai trừ một, tối đa một trăm hai mươi tám ghế.",
        simIn: "📥 block_size = 128 ghế, số chiều C = 32",
        simOp: "💺 Tạo bảng tọa độ vị trí ghế ngồi (128 × 32)",
        simOut: "💾 position_embedding_table: (128, 32)"
      },
      {
        exp: "Ở dòng số 3: Khi đưa lô dữ liệu idx (B = 4 câu, mỗi câu T = 8 chữ) vào bảng thứ nhất, ta lấy ra được khối tọa độ nội dung chữ cái tok_emb kích thước (4, 8, 32).",
        spoken: "Ở dòng số ba: Khi đưa lô dữ liệu ai-đi-ích gồm bốn câu, mỗi câu tám chữ, vào bảng thứ nhất, ta lấy ra được khối tọa độ nội dung chữ cái tốc em-bét kích thước bốn, tám, ba mươi hai.",
        simIn: "📥 Lô đề bài idx kích thước (B=4, T=8)",
        simOp: "🔍 Tra bảng nội dung chữ cho từng vị trí trong 4 câu",
        simOut: "💾 tok_emb có kích thước (4, 8, 32)"
      },
      {
        exp: "Ở dòng số 4: Hàm torch.arange(T, device=device) tạo dãy số ghế [0, 1, 2, ..., 7] rồi tra vào bảng thứ hai để lấy ra tọa độ của 8 chiếc ghế pos_emb kích thước (8, 32).",
        spoken: "Ở dòng số bốn: Hàm tót chấm ơ-rên tạo dãy số ghế từ không đến bảy rồi tra vào bảng thứ hai để lấy ra tọa độ của tám chiếc ghế pốt em-bét kích thước tám nhân ba mươi hai.",
        simIn: "📥 Dãy số thứ tự ghế [0, 1, 2, 3, 4, 5, 6, 7]",
        simOp: "🪑 Tra bảng vị trí lấy ra 8 véc-tơ tọa độ ghế ngồi",
        simOut: "💾 pos_emb có kích thước (8, 32)"
      },
      {
        exp: "Cuối cùng ở dòng số 5: Phép cộng x = tok_emb + pos_emb cộng trực tiếp tọa độ chữ với tọa độ ghế ngồi — giúp mỗi ký tự vừa biết 'mình là chữ gì', vừa biết 'mình đang ngồi ở ghế số mấy'!",
        spoken: "Cuối cùng ở dòng số năm: Phép cộng ích bằng tốc em-bét cộng pốt em-bét cộng trực tiếp tọa độ chữ với tọa độ ghế ngồi, giúp mỗi ký tự vừa biết mình là chữ gì, vừa biết mình đang ngồi ở ghế số mấy!",
        simIn: "📥 tok_emb (4, 8, 32) + pos_emb (8, 32)",
        simOp: "➕ Cộng từng con số tương ứng: Ý nghĩa chữ + Vị trí ghế",
        simOut: "💾 x kích thước (4, 8, 32) sẵn sàng đi vào Attention!"
      }
    ]
  },

  "06_10": {
    introText: "Trước khi ghép vào công thức Attention hoàn chỉnh, hãy giải phẫu 5 dòng code dùng mặt nạ tam giác dưới tril để cấm mô hình nhìn trộm tương lai nhé!",
    introSpoken: "Trước khi ghép vào công thức Ờ-ten-sừn hoàn chỉnh, hãy giải phẫu năm dòng cốt dùng mặt nạ tam giác dưới triu để cấm mô hình nhìn trộm tương lai nhé!",
    analogy: "Khi đang tập đoán chữ ở vị trí số 2, mô hình chỉ được phép nhìn các chữ ở vị trí 0, 1, 2 chứ tuyệt đối không được nhìn trộm chữ ở vị trí 3, 4 phía sau! Mặt nạ tam giác dưới tril giống như tấm bìa che kín toàn bộ các chữ tương lai bằng giá trị âm vô cùng (-inf) để khi đổi ra phần trăm Softmax, các ô tương lai đều biến thành 0%!",
    lines: [
      {
        exp: "Ở dòng số 1: Hàm torch.tril(torch.ones(T, T)) tạo ra một bảng vuông có nửa tam giác bên dưới toàn số 1 (được phép nhìn) và nửa tam giác phía trên toàn số 0 (tương lai bị cấm nhìn).",
        spoken: "Ở dòng số một: Hàm tót chấm triu tạo ra một bảng vuông có nửa tam giác bên dưới toàn số một, tức được phép nhìn, và nửa tam giác phía trên toàn số không, tức tương lai bị cấm nhìn.",
        simIn: "📥 Bảng vuông toàn số 1 kích thước (T, T)",
        simOp: "📐 Giữ nguyên tam giác dưới = 1, xóa tam giác trên = 0",
        simOut: "💾 tril: Hàng 0=[1,0,0...], Hàng 1=[1,1,0...], Hàng 2=[1,1,1...]"
      },
      {
        exp: "Ở dòng số 2: Ta khởi tạo bảng điểm chú ý ban đầu wei = torch.zeros((T, T)) chứa toàn số 0.0 cho mọi cặp vị trí.",
        spoken: "Ở dòng số hai: Ta khởi tạo bảng điểm chú ý ban đầu guây bằng tót chấm di-rô chứa toàn số không cho mọi cặp vị trí.",
        simIn: "📥 Kích thước (T, T)",
        simOp: "🧱 Tạo bảng điểm nháp wei toàn số 0.0",
        simOut: "💾 wei: bảng (T, T) toàn số 0.0"
      },
      {
        exp: "Ở dòng số 3: Đây là phép thuật quan trọng nhất! Lệnh wei.masked_fill(tril == 0, float('-inf')) kiểm tra ô nào trong mặt nạ tril bằng 0 thì đóng dấu âm vô cùng (-inf) đè lên ô đó trong bảng wei.",
        spoken: "Ở dòng số ba: Đây là phép thuật quan trọng nhất! Lệnh mát phiu kiểm tra ô nào trong mặt nạ triu bằng không thì đóng dấu âm vô cùng đè lên ô đó trong bảng guây.",
        simIn: "📥 Bảng wei và điều kiện mặt nạ (tril == 0)",
        simOp: "🙈 Chỗ nào tril = 0 (tương lai) ➔ thay bằng -inf (âm vô cùng)",
        simOut: "💾 Hàng 1 của wei trở thành: [0.0, 0.0, -inf, -inf...]"
      },
      {
        exp: "Ở dòng số 4: Khi đưa bảng wei qua hàm F.softmax(wei, dim=-1), định luật toán học e mũ âm vô cùng bằng 0 sẽ biến toàn bộ các ô tương lai thành xác suất 0.0 tuyệt đối, chỉ chia đều % cho quá khứ!",
        spoken: "Ở dòng số bốn: Khi đưa bảng guây qua hàm Sóp-mắc, định luật toán học e mũ âm vô cùng bằng không sẽ biến toàn bộ các ô tương lai thành xác suất không tuyệt đối, chỉ chia đều phần trăm cho quá khứ!",
        simIn: "📥 Hàng có số 0.0 (quá khứ) và -inf (tương lai)",
        simOp: "📊 Softmax đổi 0.0 ra % đều nhau, đổi -inf thành 0.00 (0%)",
        simOut: "💾 Hàng 2 của wei: [0.33, 0.33, 0.33, 0.00, 0.00...]"
      },
      {
        exp: "Và ở dòng số 5: Phép nhân ma trận wei @ x dùng bảng tỷ lệ phần trăm vừa tính để gom trung bình có trọng số các chữ từ đầu câu đến vị trí hiện tại!",
        spoken: "Và ở dòng số năm: Phép nhân ma trận guây nhân ích dùng bảng tỷ lệ phần trăm vừa tính để gom trung bình có trọng số các chữ từ đầu câu đến vị trí hiện tại!",
        simIn: "📥 Bảng tỷ lệ wei (T, T) và dữ liệu x (B, T, C)",
        simOp: "🧮 Nhân ma trận (@) để trộn thông tin các chữ quá khứ",
        simOut: "💾 out kích thước (B, T, C) đã gom xong ngữ cảnh quá khứ!"
      }
    ]
  },

  "06_11": {
    introText: "Và đây chính là 4 dòng code làm nên lịch sử của bài báo Attention Is All You Need — trái tim thực sự của ChatGPT, Gemini và Claude hiện nay!",
    introSpoken: "Và đây chính là bốn dòng cốt làm nên lịch sử của bài báo Ờ-ten-sừn I-giờ Ôn Diu Nít, trái tim thực sự của Chát Gờ-Pê-Tê, Gie-mi-nai và Cờ-lốt hiện nay!",
    analogy: "Hãy hình dung mỗi chữ cái cầm một tờ phiếu Câu hỏi tìm kiếm (Query - q), một tấm biển Nhãn dán (Key - k) và một cuốn sổ Nội dung (Value - v). Dòng 1 lấy Câu hỏi q đem so khớp với Nhãn k của các chữ trước để chấm điểm hợp nhau; Dòng 2 che tương lai; Dòng 3 đổi điểm thành tỷ lệ phần trăm chú ý; Dòng 4 rút trích Nội dung v theo đúng tỷ lệ phần trăm đó!",
    lines: [
      {
        exp: "Ở dòng số 1: Nhân ma trận Câu hỏi q với Nhãn k xoay ngang (k.transpose(-2, -1)) để chấm điểm độ ăn ý giữa mọi cặp chữ, rồi chia cho căn bậc hai của head_size (nhân lũy thừa -0.5) để điểm số không bị phình quá to làm đơ hàm Softmax!",
        spoken: "Ở dòng số một: Nhân ma trận Câu hỏi que-ri với Nhãn ki xoay ngang để chấm điểm độ ăn ý giữa mọi cặp chữ, rồi chia cho căn bậc hai của hét sai, tức nhân lũy thừa âm không phẩy năm, để điểm số không bị phình quá to làm đơ hàm Sóp-mắc!",
        simIn: "📥 Query q (B,T,hs) và Key k (B,T,hs)",
        simOp: "🔦 Nhân q @ k^T chấm điểm tương đồng ➔ chia √head_size làm dịu điểm số",
        simOut: "💾 wei: bảng điểm thô giữa mọi cặp chữ (B, T, T)"
      },
      {
        exp: "Ở dòng số 2: Lệnh wei.masked_fill(tril == 0, float('-inf')) đắp mặt nạ Causal Mask, khóa chặt toàn bộ các ô nhìn về tương lai bằng giá trị âm vô cùng (-inf).",
        spoken: "Ở dòng số hai: Lệnh mát phiu đắp mặt nạ Co-dồ Mát, khóa chặt toàn bộ các ô nhìn về tương lai bằng giá trị âm vô cùng.",
        simIn: "📥 Bảng điểm thô wei và mặt nạ tam giác tril",
        simOp: "🙈 Ép mọi ô tương lai (tril == 0) về âm vô cùng (-inf)",
        simOut: "💾 Mọi con đường nhìn trộm chữ phía sau bị chặn đứng"
      },
      {
        exp: "Ở dòng số 3: Đưa bảng điểm qua F.softmax(wei, dim=-1) để quy đổi thành tỷ lệ phần trăm đèn pin chú ý — chữ nào ở quá khứ càng hợp cạ thì càng nhận được nhiều phần trăm ánh sáng!",
        spoken: "Ở dòng số ba: Đưa bảng điểm qua hàm Sóp-mắc để quy đổi thành tỷ lệ phần trăm đèn pin chú ý: chữ nào ở quá khứ càng hợp cạ thì càng nhận được nhiều phần trăm ánh sáng!",
        simIn: "📥 Bảng điểm đã đắp mặt nạ",
        simOp: "📊 Đổi điểm số trên từng hàng thành tỷ lệ % (tổng mỗi hàng = 100%)",
        simOut: "💾 wei chứa % chú ý chọn lọc (ví dụ chú ý 65% vào chữ hiệp vần)"
      },
      {
        exp: "Và ở dòng số 4: Phép nhân wei @ v lấy bảng tỷ lệ phần trăm vừa tính nhân với ma trận Nội dung Value (v) để gom rút thông tin tinh túy nhất từ các chữ liên quan!",
        spoken: "Và ở dòng số bốn: Phép nhân guây nhân va-liu lấy bảng tỷ lệ phần trăm vừa tính nhân với ma trận Nội dung Va-liu để gom rút thông tin tinh túy nhất từ các chữ liên quan!",
        simIn: "📥 Tỷ lệ chú ý wei (B,T,T) và Nội dung v (B,T,hs)",
        simOp: "🧲 Nhân ma trận (@) thu hoạch nội dung v theo tỷ lệ phần trăm wei",
        simOut: "📤 out kích thước (B, T, head_size) giàu ngữ cảnh chọn lọc!"
      }
    ]
  },

  "06_12": {
    introText: "Bây giờ chúng ta đóng gói trọn vẹn một 'vị thám tử' Self-Attention thành lớp Head(nn.Module) hoàn chỉnh trong PyTorch chỉ với 5 cụm lệnh!",
    introSpoken: "Bây giờ chúng ta đóng gói trọn vẹn một vị thám tử Seo Ờ-ten-sừn thành lớp Hét hoàn chỉnh trong Pai-tót chỉ với năm cụm lệnh!",
    analogy: "Mỗi đối tượng Head giống như một vị thám tử chuyên trách một khía cạnh (ví dụ chuyên soi luật hiệp vần): vị thám tử này được trang bị 3 cặp kính chiếu (key, query, value) để nhìn câu thơ, 1 tấm bìa che tương lai (tril), và cuốn sổ tay thực hiện đúng 4 bước Attention!",
    lines: [
      {
        exp: "Ở dòng số 1: Khai báo bản thiết kế lớp thám tử Head kế thừa từ khuôn mẫu nn.Module của PyTorch.",
        spoken: "Ở dòng số một: Khai báo bản thiết kế lớp thám tử Hét kế thừa từ khuôn mẫu en-en chấm Mô-đun của Pai-tót.",
        simIn: "📥 Khuôn mẫu nn.Module",
        simOp: "🕵️ Mở bản thiết kế cho 1 đầu chú ý (Single Attention Head)",
        simOut: "✅ Khởi tạo lớp Head"
      },
      {
        exp: "Ở dòng số 2: Hàm khởi tạo __init__ nhận vào head_size (số chiều không gian làm việc riêng của vị thám tử này, ví dụ 32 chiều).",
        spoken: "Ở dòng số hai: Hàm khởi tạo i-nít nhận vào hét sai, tức số chiều không gian làm việc riêng của vị thám tử này, ví dụ ba mươi hai chiều.",
        simIn: "📥 Tham số head_size = 32 (với n_embd = 192)",
        simOp: "📐 Thiết lập kích thước sổ tay báo cáo của thám tử = 32 số",
        simOut: "💾 head_size = 32"
      },
      {
        exp: "Ở dòng số 3: Khởi tạo 3 tầng chiếu tuyến tính key, query, value bằng nn.Linear(n_embd, head_size, bias=False) để rút gọn véc-tơ 192 chiều của mỗi chữ thành 3 véc-tơ K, Q, V dài 32 chiều.",
        spoken: "Ở dòng số ba: Khởi tạo ba tầng chiếu tuyến tính ki, que-ri, va-liu bằng en-en chấm Li-ni-ơ không dùng hệ số cộng bai-ớt để rút gọn véc-tơ một trăm chín mươi hai chiều của mỗi chữ thành ba véc-tơ K, Q, V dài ba mươi hai chiều.",
        simIn: "📥 Véc-tơ gốc n_embd = 192 chiều",
        simOp: "👓 Lắp 3 ống kính chiếu Linear(192 ➔ 32) cho Key, Query, Value",
        simOut: "💾 self.key, self.query, self.value sẵn sàng"
      },
      {
        exp: "Ở dòng số 4: Dùng self.register_buffer('tril', ...) để gắn cố định tấm mặt nạ tam giác dưới vào mô hình trên GPU — dùng buffer vì mặt nạ là luật cố định, không phải núm vặn cần tính đạo hàm!",
        spoken: "Ở dòng số bốn: Dùng lệnh rề-gít-tơ bắp-phơ để gắn cố định tấm mặt nạ tam giác dưới triu vào mô hình trên Gờ-Pê-U; dùng bắp-phơ vì mặt nạ là luật cố định, không phải núm vặn cần tính đạo hàm!",
        simIn: "📥 Ma trận tam giác dưới torch.tril(128, 128)",
        simOp: "📌 Ghim cố định mặt nạ tril vào bộ nhớ đệm của mô hình",
        simOut: "💾 self.tril kích thước (128, 128) nằm sẵn trên GPU"
      },
      {
        exp: "Và ở dòng số 5: Trong hàm forward(self, x), vị thám tử chiếu x ra k, q, v rồi chạy đúng 4 bước vàng: chấm điểm chia căn bậc hai ➔ đắp mặt nạ tril ➔ chạy Softmax ➔ nhân với v và trả về báo cáo 32 chiều!",
        spoken: "Và ở dòng số năm: Trong hàm pho-guốt, vị thám tử chiếu ích ra ki, que-ri, va-liu rồi chạy đúng bốn bước vàng: chấm điểm chia căn bậc hai, đắp mặt nạ triu, chạy Sóp-mắc, rồi nhân với va-liu và trả về báo cáo ba mươi hai chiều!",
        simIn: "📥 Đầu vào x kích thước (B, T, 192)",
        simOp: "⚡ Tính q, k, v ➔ điểm wei ➔ che tương lai ➔ Softmax ➔ nhân v",
        simOut: "📤 Trả về bản báo cáo ngữ cảnh kích thước (B, T, 32)"
      }
    ]
  },

  "06_14": {
    introText: "Hãy giải phẫu từng dòng code của lớp MultiHeadAttention để xem cách chúng ta cử cả một đội gồm 6 vị thám tử Head cùng đọc thơ song song và gộp báo cáo lại nhé!",
    introSpoken: "Hãy giải phẫu từng dòng cốt của lớp Măn-ti Hét Ờ-ten-sừn để xem cách chúng ta cử cả một đội gồm sáu vị thám tử Hét cùng đọc thơ song song và gộp báo cáo lại nhé!",
    analogy: "Một vị thám tử (1 Head) chỉ giỏi nhìn 1 khía cạnh. Vì vậy MultiHeadAttention cử hẳn một đội 6 thám tử (6 Heads, mỗi người phụ trách 32 chiều): người soi vần lưng, người soi thanh bằng trắc, người soi ngữ nghĩa... Sau khi cả 6 người viết xong báo cáo 32 chiều, lệnh torch.cat dán 6 tờ báo cáo cạnh nhau thành 6 × 32 = 192 chiều!",
    lines: [
      {
        exp: "Ở dòng số 1: Khai báo lớp MultiHeadAttention kế thừa từ nn.Module để điều phối toàn bộ đội ngũ thám tử hoạt động song song.",
        spoken: "Ở dòng số một: Khai báo lớp Măn-ti Hét Ờ-ten-sừn kế thừa từ en-en chấm Mô-đun để điều phối toàn bộ đội ngũ thám tử hoạt động song song.",
        simIn: "📥 Khuôn mẫu nn.Module",
        simOp: "🕵️‍♀️🕵️‍♂️ Mở bản thiết kế Đội thám tử đa góc nhìn",
        simOut: "✅ Khởi tạo lớp MultiHeadAttention"
      },
      {
        exp: "Ở dòng số 2: Trong hàm __init__, lệnh nn.ModuleList([Head(head_size) for _ in range(num_heads)]) tuyển dụng đúng num_heads (6) vị thám tử Head độc lập, mỗi người phụ trách 32 chiều.",
        spoken: "Ở dòng số hai: Trong hàm i-nít, lệnh en-en chấm Mô-đun Lít tuyển dụng đúng sáu vị thám tử Hét độc lập, mỗi người phụ trách ba mươi hai chiều.",
        simIn: "📥 num_heads = 6, head_size = 32",
        simOp: "👥 Tạo danh sách 6 đối tượng Head(32) có bộ trọng số riêng biệt",
        simOut: "💾 self.heads chứa 6 vị thám tử độc lập"
      },
      {
        exp: "Ở dòng số 3: Ta lắp thêm bàn họp tổng hợp self.proj = nn.Linear(192, 192) để các thám tử trao đổi thông tin với nhau sau khi ghép báo cáo, kèm lớp Dropout chống học vẹt.",
        spoken: "Ở dòng số ba: Ta lắp thêm bàn họp tổng hợp seo chấm pờ-rô-giéc bằng en-en chấm Li-ni-ơ một trăm chín mươi hai chiều để các thám tử trao đổi thông tin với nhau sau khi ghép báo cáo, kèm lớp Đờ-róp ao chống học vẹt.",
        simIn: "📥 Tổng số chiều 6 × 32 = 192",
        simOp: "🤝 Lắp tầng trộn Linear(192 ➔ 192) và lớp chống học vẹt Dropout",
        simOut: "💾 self.proj và self.dropout sẵn sàng"
      },
      {
        exp: "Ở dòng số 4: Trong hàm forward, cả 6 thám tử cùng đọc x: [h(x) for h in self.heads], rồi hàm torch.cat(..., dim=-1) dán nối đuôi 6 bản báo cáo 32 chiều lại thành véc-tơ 192 chiều!",
        spoken: "Ở dòng số bốn: Trong hàm pho-guốt, cả sáu thám tử cùng đọc ích, rồi hàm tót chấm cát dán nối đuôi sáu bản báo cáo ba mươi hai chiều lại theo chiều cuối cùng thành véc-tơ một trăm chín mươi hai chiều!",
        simIn: "📥 6 bản báo cáo, mỗi bản kích thước (B, T, 32)",
        simOp: "🔗 Ghép nối ngang (torch.cat): 32 + 32 + 32 + 32 + 32 + 32 = 192",
        simOut: "💾 out có kích thước (B, T, 192)"
      },
      {
        exp: "Và ở dòng số 5: Đưa bản báo cáo ghép nối qua tầng tổng hợp self.proj(out) và lớp self.dropout trước khi trả về kết quả cuối cùng của cả đội!",
        spoken: "Và ở dòng số năm: Đưa bản báo cáo ghép nối qua tầng tổng hợp pờ-rô-giéc và lớp đờ-róp ao trước khi trả về kết quả cuối cùng của cả đội!",
        simIn: "📥 Bản báo cáo ghép out (B, T, 192)",
        simOp: "✨ Chiếu qua self.proj để hòa trộn 6 góc nhìn ➔ qua Dropout",
        simOut: "📤 Trả về Tensor (B, T, 192) hội tụ đủ 6 góc nhìn!"
      }
    ]
  },

  "07_5": {
    introText: "Chúng ta cùng bấm qua từng dòng trong hộp giải phẫu code của lớp FeedForward (Bài 07) — căn phòng suy ngẫm riêng của từng chữ cái sau khi đã họp bàn Attention nhé!",
    introSpoken: "Chúng ta cùng bấm qua từng dòng trong hộp giải phẫu cốt của lớp Phít Pho-guốt Bài không bảy, căn phòng suy ngẫm riêng của từng chữ cái sau khi đã họp bàn Ờ-ten-sừn nhé!",
    analogy: "Nếu Multi-Head Attention là 'cuộc họp nhóm' nơi các chữ cái trao đổi thông tin với nhau, thì FeedForward là lúc mỗi chữ cái 'về bàn làm việc riêng' để tự suy ngẫm: nó mở rộng tờ giấy nháp ra gấp 4 lần (từ 192 lên 768 chiều) để tính toán sâu, rồi tóm tắt gọn lại về 192 chiều!",
    lines: [
      {
        exp: "Ở dòng số 1: Khai báo lớp mạng suy ngẫm FeedForward kế thừa từ nn.Module của PyTorch.",
        spoken: "Ở dòng số một: Khai báo lớp mạng suy ngẫm Phít Pho-guốt kế thừa từ en-en chấm Mô-đun của Pai-tót.",
        simIn: "📥 Khuôn mẫu nn.Module",
        simOp: "🧠 Mở bản thiết kế bộ não suy ngẫm tại chỗ (Position-wise MLP)",
        simOut: "✅ Khởi tạo lớp FeedForward"
      },
      {
        exp: "Ở dòng số 2: Trong hàm __init__, ta dùng nn.Sequential(...) để đóng gói một dây chuyền gồm các tầng xử lý nối đuôi nhau tự động.",
        spoken: "Ở dòng số hai: Trong hàm i-nít, ta dùng en-en chấm Xê-quen-sồ để đóng gói một dây chuyền gồm các tầng xử lý nối đuôi nhau tự động.",
        simIn: "📥 Kích thước chuẩn n_embd = 192",
        simOp: "⛓️ Tạo ống dẫn tuần tự self.net = nn.Sequential(...)",
        simOut: "💾 Chuẩn bị lắp các tầng vào bên trong self.net"
      },
      {
        exp: "Ở dòng số 3: Tầng đầu tiên nn.Linear(n_embd, 4 * n_embd) phóng rộng véc-tơ từ 192 chiều lên gấp 4 lần (768 chiều), đi kèm hàm phi tuyến nn.GELU() (đường cong mượt chuẩn GPT) để học quy luật phức tạp.",
        spoken: "Ở dòng số ba: Tầng đầu tiên en-en chấm Li-ni-ơ phóng rộng véc-tơ từ một trăm chín mươi hai chiều lên gấp bốn lần, tức bảy trăm sáu mươi tám chiều, đi kèm hàm phi tuyến Gi-Eo-Diu mượt chuẩn Gờ-Pê-Tê để học quy luật phức tạp.",
        simIn: "📥 Véc-tơ 192 chiều của mỗi chữ",
        simOp: "🔍 Phóng rộng gấp 4 lần: 192 ➔ 768 chiều ➔ lọc qua GELU()",
        simOut: "💾 Không gian suy ngẫm mở rộng lên 768 chiều"
      },
      {
        exp: "Ở dòng số 4: Tầng thứ hai nn.Linear(4 * n_embd, n_embd) nén kết quả từ 768 chiều về lại đúng kích thước chuẩn 192 chiều, đi kèm lớp Dropout chống học vẹt.",
        spoken: "Ở dòng số bốn: Tầng thứ hai en-en chấm Li-ni-ơ nén kết quả từ bảy trăm sáu mươi tám chiều về lại đúng kích thước chuẩn một trăm chín mươi hai chiều, đi kèm lớp Đờ-róp ao chống học vẹt.",
        simIn: "📥 Véc-tơ 768 chiều sau khi suy ngẫm",
        simOp: "🗜️ Nén gọn từ 768 ➔ 192 chiều ➔ qua lớp Dropout",
        simOut: "💾 Đầu ra khớp chuẩn 192 chiều của tòa tháp"
      },
      {
        exp: "Và ở dòng số 5: Hàm forward(self, x) chỉ cần gọi return self.net(x) để đưa dữ liệu x chạy xuyên qua toàn bộ dây chuyền phóng rộng và nén gọn vừa lắp!",
        spoken: "Và ở dòng số năm: Hàm pho-guốt chỉ cần gọi ri-tơn seo chấm nét của ích để đưa dữ liệu ích chạy xuyên qua toàn bộ dây chuyền phóng rộng và nén gọn vừa lắp!",
        simIn: "📥 Đầu vào x kích thước (B, T, 192)",
        simOp: "⚡ Chạy qua self.net: (B,T,192) ➔ (B,T,768) ➔ GELU ➔ (B,T,192)",
        simOut: "📤 Trả về Tensor (B, T, 192) đã suy ngẫm sâu!"
      }
    ]
  },

  "07_8": {
    introText: "Hãy bấm qua từng dòng code của lớp Block để chiêm ngưỡng vẻ đẹp súc tích của 1 tầng nhà Transformer hoàn chỉnh: kết hợp Họp bàn, Suy ngẫm, Ổn áp và Đường cao tốc tắt!",
    introSpoken: "Hãy bấm qua từng dòng cốt của lớp Bờ-lốc để chiêm ngưỡng vẻ đẹp súc tích của một tầng nhà Tran-pho-mơ hoàn chỉnh: kết hợp Họp bàn, Suy ngẫm, Ổn áp và Đường cao tốc tắt!",
    analogy: "Mỗi tầng nhà Block trong tòa tháp GPT có đúng 2 căn phòng: Phòng họp nhóm (MultiHeadAttention - self.sa) và Phòng tự suy ngẫm (FeedForward - self.ffwd). Trước cửa mỗi phòng đều lắp 1 chiếc ổn áp (LayerNorm), và bên ngoài có một làn đường cao tốc chạy thẳng (cộng tắt x = x + ...) để tín hiệu gốc không bao giờ bị tắc nghẽn!",
    lines: [
      {
        exp: "Ở dòng số 1: Khai báo lớp Block nhận vào kích thước véc-tơ n_embd (192) và số thám tử n_head (6), rồi chia đều head_size = 192 // 6 = 32 chiều cho mỗi thám tử.",
        spoken: "Ở dòng số một: Khai báo lớp Bờ-lốc nhận vào kích thước véc-tơ một trăm chín mươi hai và số thám tử bằng sáu, rồi chia đều một trăm chín mươi hai chia sáu bằng ba mươi hai chiều cho mỗi thám tử.",
        simIn: "📥 n_embd = 192, n_head = 6",
        simOp: "➗ Tính kích thước mỗi đầu chú ý: head_size = 192 ÷ 6 = 32",
        simOut: "💾 head_size = 32"
      },
      {
        exp: "Ở dòng số 2: Lắp đặt Phòng họp nhóm self.sa = MultiHeadAttention(n_head, head_size) và Phòng suy ngẫm riêng self.ffwd = FeedForward(n_embd).",
        spoken: "Ở dòng số hai: Lắp đặt Phòng họp nhóm seo chấm ét-ây bằng Măn-ti Hét Ờ-ten-sừn và Phòng suy ngẫm riêng seo chấm ép-ép-đắp-bồ-diu-đi bằng Phít Pho-guốt.",
        simIn: "📥 Thiết bị cho 2 căn phòng chính",
        simOp: "🏢 Lắp phòng họp nhóm (sa) và phòng suy ngẫm cá nhân (ffwd)",
        simOut: "💾 self.sa và self.ffwd đã sẵn sàng"
      },
      {
        exp: "Ở dòng số 3: Lắp 2 bộ ổn áp chuẩn hóa nn.LayerNorm(n_embd) đặt tên là self.ln1 (trước phòng họp) và self.ln2 (trước phòng suy ngẫm) để giữ các con số luôn cân bằng ổn định.",
        spoken: "Ở dòng số ba: Lắp hai bộ ổn áp chuẩn hóa Lây-ơ Nom đặt tên là eo-en một, đặt trước phòng họp, và eo-en hai, đặt trước phòng suy ngẫm, để giữ các con số luôn cân bằng ổn định.",
        simIn: "📥 Kích thước chuẩn n_embd = 192",
        simOp: "🛡️ Lắp 2 bộ ổn áp Pre-LayerNorm: self.ln1 và self.ln2",
        simOut: "💾 Đảm bảo các con số không bị vọt lên quá lớn hay tắt lịm"
      },
      {
        exp: "Ở dòng số 4: Trong hàm forward, bước 1 cho x đi qua ổn áp ln1 rồi vào phòng họp sa, sau đó CỘNG TRỰC TIẾP với x ban đầu: x = x + self.sa(self.ln1(x)) (Đường cao tốc tắt Residual thứ nhất!).",
        spoken: "Ở dòng số bốn: Trong hàm pho-guốt, bước một cho ích đi qua ổn áp eo-en một rồi vào phòng họp ét-ây, sau đó cộng trực tiếp với ích ban đầu, tạo nên Đường cao tốc tắt Ri-gi-đu-ồ thứ nhất!",
        simIn: "📥 Dữ liệu đầu vào tầng x (B, T, 192)",
        simOp: "🛣️ Nhánh chính giữ nguyên x + Nhánh phụ họp bàn self.sa(self.ln1(x))",
        simOut: "💾 x đã được bồi đắp thêm thông tin giao tiếp giữa các chữ"
      },
      {
        exp: "Và ở dòng số 5: Bước 2 cho x đi qua ổn áp ln2 rồi vào phòng suy ngẫm ffwd và tiếp tục cộng vào đường cao tốc tắt: x = x + self.ffwd(self.ln2(x)) trước khi trả kết quả lên tầng trên!",
        spoken: "Và ở dòng số năm: Bước hai cho ích đi qua ổn áp eo-en hai rồi vào phòng suy ngẫm và tiếp tục cộng vào đường cao tốc tắt trước khi trả kết quả lên tầng trên!",
        simIn: "📥 Véc-tơ x sau khi họp bàn",
        simOp: "🛣️ Nhánh chính giữ nguyên x + Nhánh phụ suy ngẫm self.ffwd(self.ln2(x))",
        simOut: "📤 Trả về x (B, T, 192) hoàn tất 1 tầng Transformer Block!"
      }
    ]
  },

  "07_9": {
    introText: "Bây giờ chúng ta lắp toàn bộ các mảnh ghép từ Bài 02 đến Bài 07 vào trong bản thiết kế tổng thể class GPTMini — kiến trúc lõi của dòng họ GPT!",
    introSpoken: "Bây giờ chúng ta lắp toàn bộ các mảnh ghép từ Bài không hai đến Bài không bảy vào trong bản thiết kế tổng thể cờ-lát Gờ-Pê-Tê mi-ni, kiến trúc lõi của dòng họ Gờ-Pê-Tê!",
    analogy: "Hãy hình dung class GPTMini là một tòa tháp 4 tầng hoàn chỉnh: Sảnh tầng trệt (Dòng 1) phát thẻ tọa độ chữ và số ghế ngồi; Thân tòa tháp (Dòng 2) chồng 4 tầng Block liên tiếp lên nhau, trên sân thượng đặt bộ ổn áp cuối ln_f và ống loa phát thanh lm_head để đọc to điểm số của 126 chữ cái!",
    lines: [
      {
        exp: "Ở dòng số 1: Tại sảnh tầng trệt (__init__), ta lắp bảng tra tọa độ chữ cái token_embedding_table (126×192) và bảng tra tọa độ ghế ngồi position_embedding_table (128×192).",
        spoken: "Ở dòng số một: Tại sảnh tầng trệt i-nít, ta lắp bảng tra tọa độ chữ cái tô-kừn em-bét-đinh thây-bồ và bảng tra tọa độ ghế ngồi pơ-gi-sừn em-bét-đinh thây-bồ.",
        simIn: "📥 vocab_size=126, block_size=128, n_embd=192",
        simOp: "🏛️ Lắp 2 bảng tra ở tầng trệt: Chữ cái (126×192) & Ghế ngồi (128×192)",
        simOut: "💾 Sảnh tiếp nhận văn bản đã sẵn sàng"
      },
      {
        exp: "Ở dòng số 2: Ta xếp chồng n_layer = 4 tầng Block nối tiếp nhau trong self.blocks, đặt thêm bộ ổn áp sân thượng self.ln_f và tầng đầu ra self.lm_head chiếu từ 192 chiều ra 126 điểm số từ điển.",
        spoken: "Ở dòng số hai: Ta xếp chồng bốn tầng Bờ-lốc nối tiếp nhau trong seo chấm bờ-lốc, đặt thêm bộ ổn áp sân thượng eo-en ép và tầng đầu ra eo-em hét chiếu từ một trăm chín mươi hai chiều ra một trăm hai mươi sáu điểm số từ điển.",
        simIn: "📥 n_layer = 4 tầng, n_head = 6 thám tử",
        simOp: "🏢 Chồng 4 tầng Block ➔ lắp ổn áp cuối ln_f ➔ lắp đầu ra lm_head (192➔126)",
        simOut: "💾 Tòa tháp GPTMini (~1.85 triệu tham số) hoàn tất lắp đặt!"
      },
      {
        exp: "Ở dòng số 3: Trong hàm forward, câu thơ idx đi từ tầng trệt (cộng tọa độ chữ + vị trí ghế), leo xuyên qua 4 tầng self.blocks(x), qua ổn áp ln_f rồi qua lm_head để xuất ra bảng điểm dự đoán logits!",
        spoken: "Ở dòng số ba: Trong hàm pho-guốt, câu thơ ai-đi-ích đi từ tầng trệt, cộng tọa độ chữ và vị trí ghế, leo xuyên qua bốn tầng bờ-lốc, qua ổn áp eo-en ép rồi qua eo-em hét để xuất ra bảng điểm dự đoán lô-gít!",
        simIn: "📥 Lô câu thơ idx kích thước (B, T)",
        simOp: "🚀 Tầng trệt (B,T,192) ➔ Qua 4 tầng Block ➔ ln_f ➔ lm_head",
        simOut: "💾 logits có kích thước (B, T, 126)"
      },
      {
        exp: "Và ở dòng số 4: Nếu đang trong giờ học (có đáp án targets), máy duỗi phẳng bảng điểm thành (B*T, 126) để hàm F.cross_entropy chấm điểm phạt loss rồi trả về cả (logits, loss)!",
        spoken: "Và ở dòng số bốn: Nếu đang trong giờ học, tức có đáp án ta-gét, máy duỗi phẳng bảng điểm để hàm cờ-rót en-trô-pi chấm điểm phạt lót rồi trả về cả lô-gít và lót!",
        simIn: "📥 Bảng điểm logits (B,T,126) và đáp án targets (B,T)",
        simOp: "📏 Duỗi phẳng thành (B*T, 126) ➔ tính điểm phạt Cross-Entropy",
        simOut: "📤 Trả về (logits, loss) cho vòng lặp huấn luyện"
      }
    ]
  },

  "07_13": {
    introText: "Chúng ta cùng giải phẫu 5 cụm code điều khiển toàn bộ quá trình huấn luyện tòa tháp GPTMini qua 3.000 bước trên card đồ họa GPU T4 nhé!",
    introSpoken: "Chúng ta cùng giải phẫu năm cụm cốt điều khiển toàn bộ quá trình huấn luyện tòa tháp Gờ-Pê-Tê mi-ni qua ba nghìn bước trên cạc đồ họa Gờ-Pê-U Tê bốn nhé!",
    analogy: "Quá trình huấn luyện giống như việc ôn luyện có kiểm tra định kỳ: Hàm estimate_loss (Dòng 1-2) là giám khảo định kỳ tạm dừng việc học để chấm điểm trung bình trên 100 đề thi thử; còn Dòng 3-5 là guồng quay rèn luyện 3.000 bước giúp tòa tháp 1.85 triệu núm vặn thuộc làu nhịp điệu lục bát!",
    lines: [
      {
        exp: "Ở dòng số 1: Nhãn @torch.no_grad() và lệnh model.eval() báo cho PyTorch biết hàm estimate_loss chỉ dùng để chấm điểm thi thử (không cần lưu đạo hàm và tắt Dropout) giúp chạy nhanh gấp đôi và tiết kiệm RAM.",
        spoken: "Ở dòng số một: Nhãn tót chấm nô gờ-rát và lệnh mô-đồ chấm ê-van báo cho Pai-tót biết hàm ét-ti-mết lót chỉ dùng để chấm điểm thi thử, không cần lưu đạo hàm và tắt Đờ-róp ao, giúp chạy nhanh gấp đôi và tiết kiệm bộ nhớ.",
        simIn: "📥 Chế độ chấm điểm định kỳ estimate_loss()",
        simOp: "⏸️ Tắt ghi nhớ đạo hàm (no_grad) & chuyển sang chế độ thi cử (eval)",
        simOut: "✅ Sẵn sàng chấm điểm khách quan, nhẹ bộ nhớ"
      },
      {
        exp: "Ở dòng số 2: Máy rút 100 lô đề thi ngẫu nhiên trên cả tập học ('train') và tập thi thử ('val'), tính điểm phạt trung bình .mean() rồi bật lại chế độ học model.train() và trả kết quả về.",
        spoken: "Ở dòng số hai: Máy rút một trăm lô đề thi ngẫu nhiên trên cả tập học trên và tập thi thử van, tính điểm phạt trung bình bằng hàm min rồi bật lại chế độ học mô-đồ chấm trên và trả kết quả về.",
        simIn: "📥 100 lô đề từ 'train' và 100 lô đề từ 'val'",
        simOp: "📊 Chấm điểm 100 lần rồi lấy trung bình cộng ➔ bật lại model.train()",
        simOut: "📤 Trả về {'train': điểm_TB_học, 'val': điểm_TB_thi}"
      },
      {
        exp: "Ở dòng số 3: Ta khởi tạo chuyên gia vặn núm AdamW quản lý toàn bộ 1.850.622 tham số của GPTMini với tốc độ học chuẩn cho mô hình nhỏ là lr = 1e-3 (tức 0.001).",
        spoken: "Ở dòng số ba: Ta khởi tạo chuyên gia vặn núm A-đam đắp-bồ-diu quản lý toàn bộ một triệu tám trăm năm mươi nghìn sáu trăm hai mươi hai tham số của Gờ-Pê-Tê mi-ni với tốc độ học chuẩn cho mô hình nhỏ là một phần nghìn, tức không phẩy không không một.",
        simIn: "📥 1.850.622 tham số mô hình và lr = 0.001",
        simOp: "🎛️ Gắn bộ tối ưu AdamW vào toàn bộ 1.85 triệu núm vặn",
        simOut: "💾 optimizer sẵn sàng điều phối quá trình học"
      },
      {
        exp: "Ở dòng số 4: Trong mỗi bước của vòng lặp 3.000 bước, máy bốc 1 lô gồm 64 đoạn thơ dài 128 ký tự (xb, yb) rồi đưa vào model(xb, yb) để tính điểm phạt loss.",
        spoken: "Ở dòng số bốn: Trong mỗi bước của vòng lặp ba nghìn bước, máy bốc một lô gồm sáu mươi tư đoạn thơ dài một trăm hai mươi tám ký tự rồi đưa vào mô-đồ để tính điểm phạt lót.",
        simIn: "📥 Lô dữ liệu xb, yb kích thước (64 câu, 128 chữ)",
        simOp: "🏹 Đưa qua tòa tháp 4 tầng tính điểm dự đoán và chấm điểm phạt loss",
        simOut: "📉 Loss giảm dần từ 4.84 (đoán mò) xuống ~1.48 (thuộc luật thơ)"
      },
      {
        exp: "Và ở dòng số 5: Bộ ba thần chú xóa đạo hàm cũ (zero_grad), truyền ngược đo độ dốc qua 4 tầng tháp (backward) và đồng loạt vặn 1.85 triệu núm (step) chỉ trong 80 mili-giây mỗi bước!",
        spoken: "Và ở dòng số năm: Bộ ba thần chú xóa đạo hàm cũ di-rô gờ-rát, truyền ngược đo độ dốc qua bốn tầng tháp bách-guốt và đồng loạt vặn một phẩy tám mươi lăm triệu núm bằng lệnh sờ-tép chỉ trong tám mươi mi-li giây mỗi bước!",
        simIn: "📥 Điểm phạt loss của lô hiện tại",
        simOp: "🧹 Xóa dốc cũ ➔ 🧭 Truyền ngược 4 tầng ➔ 🎚️ Vặn 1.85 triệu núm",
        simOut: "🎉 Sau ~4 phút trên GPU T4, GPTMini biết làm thơ lục bát!"
      }
    ]
  },

  "07_15": {
    introText: "Làm sao tòa tháp GPTMini đẻ ra từng chữ thơ mới? Hãy giải phẫu từng dòng hàm sáng tác thơ tự hồi quy generate() nhé!",
    introSpoken: "Làm sao tòa tháp Gờ-Pê-Tê mi-ni đẻ ra từng chữ thơ mới? Hãy giải phẫu từng dòng hàm sáng tác thơ tự hồi quy gien-nơ-rết nhé!",
    analogy: "Hàm generate() hoạt động giống như một nhà thơ vừa viết vừa nhẩm đọc lại: Muốn viết thêm 200 chữ mới, ở mỗi bước nhà thơ nhìn lại tối đa 128 chữ vừa viết gần nhất (Dòng 2), đưa vào bộ não cân nhắc (Dòng 3), rút thăm chọn 1 chữ hợp vần nhất (Dòng 4) rồi viết nối vào cuối tờ giấy (Dòng 5) để làm đà nghĩ chữ tiếp theo!",
    lines: [
      {
        exp: "Ở dòng số 1: Hàm generate nhận vào chuỗi mồi ban đầu idx và số lượng ký tự mới cần sáng tác thêm max_new_tokens, rồi mở vòng lặp for chạy đúng bấy nhiêu bước.",
        spoken: "Ở dòng số một: Hàm gien-nơ-rết nhận vào chuỗi mồi ban đầu ai-đi-ích và số lượng ký tự mới cần sáng tác thêm mắc niu tô-kừn, rồi mở vòng lặp pho chạy đúng bấy nhiêu bước.",
        simIn: "📥 Chuỗi mồi idx (ví dụ 'Trăm năm') và max_new_tokens = 200",
        simOp: "🔁 Mở vòng lặp tự động sinh lần lượt từng ký tự một",
        simOut: "⚡ Bắt đầu chu trình tự hồi quy (Autoregressive)"
      },
      {
        exp: "Ở dòng số 2: Cú pháp cắt lát idx[:, -block_size:] chỉ giữ lại tối đa 128 ký tự cuối cùng của chuỗi đang viết — vì bảng ghế ngồi Positional Embedding của tòa tháp chỉ có đúng 128 ghế!",
        spoken: "Ở dòng số hai: Cú pháp cắt lát âm bờ-lốc sai chỉ giữ lại tối đa một trăm hai mươi tám ký tự cuối cùng của chuỗi đang viết, vì bảng ghế ngồi của tòa tháp chỉ có đúng một trăm hai mươi tám ghế!",
        simIn: "📥 Chuỗi idx đang dài dần lên (ví dụ đã dài 150 chữ)",
        simOp: "✂️ Cắt lấy đúng 128 chữ gần nhất ở cuối chuỗi (idx_cond)",
        simOut: "💾 idx_cond luôn dài <= 128 chữ để vừa khít số ghế"
      },
      {
        exp: "Ở dòng số 3: Đưa đoạn ngữ cảnh idx_cond vào tòa tháp self(idx_cond) để nhận bảng điểm logits, rồi dùng logits[:, -1, :] chỉ trích lấy véc-tơ 126 điểm số ở vị trí thời gian cuối cùng (-1) để đoán chữ kế tiếp.",
        spoken: "Ở dòng số ba: Đưa đoạn ngữ cảnh vào tòa tháp để nhận bảng điểm lô-gít, rồi chỉ trích lấy véc-tơ một trăm hai mươi sáu điểm số ở vị trí thời gian cuối cùng âm một để đoán chữ kế tiếp.",
        simIn: "📥 Ngữ cảnh idx_cond đi qua tòa tháp 4 tầng",
        simOp: "🎯 Lấy điểm dự đoán tại chữ cuối cùng vừa viết: logits[:, -1, :]",
        simOut: "💾 logits có kích thước (1, 126) — 126 điểm cho chữ tiếp theo"
      },
      {
        exp: "Ở dòng số 4: Đưa 126 điểm số qua hàm F.softmax để đổi thành tỷ lệ phần trăm probs, rồi dùng vòng quay torch.multinomial rút thăm chọn ra 1 mã số ký tự mới idx_next.",
        spoken: "Ở dòng số bốn: Đưa một trăm hai mươi sáu điểm số qua hàm Sóp-mắc để đổi thành tỷ lệ phần trăm, rồi dùng vòng quay măn-ti-nô-mi-ồ rút thăm chọn ra một mã số ký tự mới.",
        simIn: "📥 126 điểm số logits",
        simOp: "📊 Softmax đổi ra % ➔ 🎲 multinomial quay trúng 1 mã số chữ mới",
        simOut: "💾 idx_next kích thước (1, 1) chứa mã số chữ vừa sinh"
      },
      {
        exp: "Và ở dòng số 5: Hàm torch.cat((idx, idx_next), dim=1) dán ký tự mới vừa sinh vào đuôi chuỗi idx để làm đà đoán chữ tiếp theo; hết vòng lặp thì trả về bài thơ hoàn chỉnh!",
        spoken: "Và ở dòng số năm: Hàm tót chấm cát dán ký tự mới vừa sinh vào đuôi chuỗi ai-đi-ích để làm đà đoán chữ tiếp theo; hết vòng lặp thì trả về bài thơ hoàn chỉnh!",
        simIn: "📥 Chuỗi cũ idx và chữ mới idx_next",
        simOp: "🔗 Nối chữ mới vào đuôi chuỗi cũ (dài thêm 1 chữ sau mỗi vòng)",
        simOut: "📤 Trả về chuỗi mã số bài thơ lục bát hoàn chỉnh!"
      }
    ]
  },

  "08_3": {
    introText: "Mở đầu Bài 08, chúng ta không cần chờ 4 phút để huấn luyện lại từ đầu mà chỉ mất 1 giây để đánh thức bộ não gpt_mini_kieu.pt đã lưu ở Bài 07!",
    introSpoken: "Mở đầu Bài không tám, chúng ta không cần chờ bốn phút để huấn luyện lại từ đầu mà chỉ mất một giây để đánh thức bộ não gờ-pê-tê mi-ni kiều chấm pi-ti đã lưu ở Bài không bảy!",
    analogy: "Hãy hình dung việc nạp Checkpoint giống như lắp thẻ nhớ kỹ năng vào người máy: Dòng 1 mở hộp thẻ nhớ (.pt); Dòng 2 lấy lại bảng chữ cái; Dòng 3 dựng khung người máy trống (GPTMini); Dòng 4 nạp toàn bộ 1.85 triệu con số ký ức vào khung máy (load_state_dict); và Dòng 5 bật công tắc sẵn sàng biểu diễn (eval)!",
    lines: [
      {
        exp: "Ở dòng số 1: Hàm torch.load(\"gpt_mini_kieu.pt\", map_location=device) mở file bộ não đã lưu trên ổ đĩa và nạp toàn bộ dữ liệu bên trong lên thiết bị GPU.",
        spoken: "Ở dòng số một: Hàm tót chấm lốt mở phai bộ não đã lưu trên ổ đĩa và nạp toàn bộ dữ liệu bên trong lên thiết bị Gờ-Pê-U.",
        simIn: "📥 File 'gpt_mini_kieu.pt' (~7.4 MB)",
        simOp: "📂 Giải nén file checkpoint lên bộ nhớ thiết bị (device)",
        simOut: "💾 ckpt chứa 3 ngăn: 'model', 'config', 'chars'"
      },
      {
        exp: "Ở dòng số 2: Ta lấy lại danh sách 126 ký tự gốc từ ckpt[\"chars\"] để tái tạo hai cuốn sổ từ điển stoi và itos khớp 100% với lúc huấn luyện.",
        spoken: "Ở dòng số hai: Ta lấy lại danh sách một trăm hai mươi sáu ký tự gốc từ chếch-poi để tái tạo hai cuốn sổ từ điển ét-ti-ô-ai và ai-ti-ô-ét khớp một trăm phần trăm với lúc huấn luyện.",
        simIn: "📥 Danh sách 126 ký tự trong ckpt['chars']",
        simOp: "📖 Dựng lại sổ mã hóa stoi (Chữ➔Số) và giải mã itos (Số➔Chữ)",
        simOut: "💾 Bộ từ điển 126 ký tự sẵn sàng hoạt động"
      },
      {
        exp: "Ở dòng số 3: Lệnh model = GPTMini().to(device) dựng lên khung xương tòa tháp GPTMini 4 tầng trên GPU (lúc này các núm vặn trong khung đang là số ngẫu nhiên).",
        spoken: "Ở dòng số ba: Lệnh mô-đồ bằng Gờ-Pê-Tê mi-ni dựng lên khung xương tòa tháp bốn tầng trên Gờ-Pê-U, lúc này các núm vặn trong khung đang là số ngẫu nhiên.",
        simIn: "📥 Bản thiết kế kiến trúc GPTMini",
        simOp: "🏗️ Dựng khung tòa tháp 1.850.622 tham số trên GPU",
        simOut: "💾 Khung model đã dựng xong, chờ nạp ký ức"
      },
      {
        exp: "Ở dòng số 4: Đây là bước kỳ diệu nhất! Lệnh model.load_state_dict(ckpt[\"model\"]) rót chính xác toàn bộ 1.850.622 con số đã thuộc lòng Truyện Kiều vào đúng từng núm vặn của tòa tháp!",
        spoken: "Ở dòng số bốn: Đây là bước kỳ diệu nhất! Lệnh lốt sờ-tết đích rót chính xác toàn bộ một triệu tám trăm năm mươi nghìn sáu trăm hai mươi hai con số đã thuộc lòng Truyện Kiều vào đúng từng núm vặn của tòa tháp!",
        simIn: "📥 1.85 triệu trọng số đã học trong ckpt['model']",
        simOp: "🧠 Khớp nối và nạp từng con số vào đúng từng tầng Attention & MLP",
        simOut: "✅ All keys matched successfully (Khớp hoàn hảo 100%!)"
      },
      {
        exp: "Và ở dòng số 5: Lệnh model.eval() chuyển tòa tháp sang chế độ biểu diễn (khóa cố định các lớp Dropout) để mô hình làm thơ mượt mà ngay lập tức mà không tốn thêm 1 giây huấn luyện nào!",
        spoken: "Và ở dòng số năm: Lệnh mô-đồ chấm ê-van chuyển tòa tháp sang chế độ biểu diễn, khóa cố định các lớp Đờ-róp ao, để mô hình làm thơ mượt mà ngay lập tức mà không tốn thêm một giây huấn luyện nào!",
        simIn: "📥 Mô hình đã nạp đầy đủ ký ức",
        simOp: "🎭 Bật chế độ thi đấu (Evaluation mode)",
        simOut: "🚀 Bộ não GPTMini thức giấc chỉ trong 1 giây!"
      }
    ]
  },

  "08_7": {
    introText: "Hãy bấm qua từng dòng giải phẫu code của hàm generate_pro để xem cách các kỹ sư AI lắp thêm 2 núm vặn Temperature (Độ sáng tạo) và Top-k (Lọc ứng viên tinh hoa) như thế nào nhé!",
    introSpoken: "Hãy bấm qua từng dòng giải phẫu cốt của hàm gien-nơ-rết pờ-rô để xem cách các kỹ sư Ây-Ai lắp thêm hai núm vặn Tem-pơ-rơ-chơ, tức Độ sáng tạo, và Tóp ca, tức Lọc ứng viên tinh hoa, như thế nào nhé!",
    analogy: "Khi chọn chữ tiếp theo trong 126 chữ cái, nếu để nguyên thì đôi khi máy bốc phải những chữ cực hiếm làm câu thơ bị ngô nghê. Hàm generate_pro dùng 2 mẹo: (1) Chia điểm cho Temperature (nhỏ hơn 1 giúp chữ giỏi càng nổi bật); (2) Dùng Top-k chỉ giữ lại đúng 10 chữ có điểm cao nhất vào vòng chung kết, loại sạch 116 chữ điểm thấp về 0%!",
    lines: [
      {
        exp: "Ở dòng số 1: Hàm generate_pro nhận thêm 2 núm điều chỉnh: temperature (mặc định 0.8 để vừa chuẩn vừa mượt) và top_k (mặc định chỉ chọn trong 10 chữ tốt nhất).",
        spoken: "Ở dòng số một: Hàm gien-nơ-rết pờ-rô nhận thêm hai núm điều chỉnh: tem-pơ-rơ-chơ mặc định bằng không phẩy tám để vừa chuẩn vừa mượt, và tóp ca mặc định chỉ chọn trong mười chữ tốt nhất.",
        simIn: "📥 Chuỗi mồi idx, temperature = 0.8, top_k = 10",
        simOp: "🎛️ Thiết lập 2 bộ lọc kiểm soát chất lượng sinh chữ",
        simOut: "💾 Sẵn sàng chạy vòng lặp sinh văn bản chất lượng cao"
      },
      {
        exp: "Ở dòng số 2: Sau khi lấy 126 điểm dự đoán ở vị trí cuối cùng logits[:, -1, :], máy đem chia trực tiếp cho temperature (chia cho 0.8 làm khoảng cách giữa chữ điểm cao và chữ điểm thấp giãn rộng ra!).",
        spoken: "Ở dòng số hai: Sau khi lấy một trăm hai mươi sáu điểm dự đoán ở vị trí cuối cùng, máy đem chia trực tiếp cho tem-pơ-rơ-chơ; chia cho không phẩy tám làm khoảng cách giữa chữ điểm cao và chữ điểm thấp giãn rộng ra!",
        simIn: "📥 Điểm thô logits = [4.0, 2.0, 0.5...] và T = 0.8",
        simOp: "🌡️ Chia từng điểm cho 0.8 ➔ [5.0, 2.5, 0.625...] (đỉnh nhọn hơn)",
        simOut: "💾 logits đã được điều chỉnh độ sắc nét theo nhiệt độ T"
      },
      {
        exp: "Ở dòng số 3: Nếu bật top_k, hàm torch.topk(logits, 10) tìm ra 10 điểm số cao nhất xếp từ lớn xuống bé vào mảng v; do đó v[:, [-1]] chính là điểm số chốt chặn của ứng viên đứng thứ 10!",
        spoken: "Ở dòng số ba: Nếu bật tóp ca, hàm tót chấm tóp ca tìm ra mười điểm số cao nhất xếp từ lớn xuống bé vào mảng vê; do đó vê tại vị trí âm một chính là điểm số chốt chặn của ứng viên đứng thứ mười!",
        simIn: "📥 126 điểm số ứng viên và top_k = 10",
        simOp: "🏆 Xếp hạng lấy Top 10 ứng viên cao điểm nhất ➔ tìm điểm mốc hạng 10",
        simOut: "💾 v[:, [-1]] lưu điểm chuẩn của vị trí thứ 10"
      },
      {
        exp: "Ở dòng số 4: Cú pháp lọc logits[logits < v[:, [-1]]] = float('-inf') kiểm tra ứng viên nào có điểm thấp hơn người đứng thứ 10 thì gán ngay bằng âm vô cùng (-inf) để loại khỏi vòng quay!",
        spoken: "Ở dòng số bốn: Cú pháp lọc kiểm tra ứng viên nào có điểm thấp hơn người đứng thứ mười thì gán ngay bằng âm vô cùng để loại khỏi vòng quay!",
        simIn: "📥 126 ứng viên so với điểm chuẩn hạng 10",
        simOp: "✂️ Giữ nguyên Top 10, ép toàn bộ 116 chữ đuôi bảng về -inf",
        simOut: "💾 116 chữ kém hợp lý bị khóa về âm vô cùng (-inf)"
      },
      {
        exp: "Cuối cùng ở dòng số 5: Khi chạy F.softmax, 116 chữ bị gán -inf biến thành 0% tuyệt đối; vòng quay multinomial chỉ rút thăm mượt mà trong 10 chữ tinh hoa dẫn đầu rồi nối vào câu thơ!",
        spoken: "Cuối cùng ở dòng số năm: Khi chạy Sóp-mắc, một trăm mười sáu chữ bị gán âm vô cùng biến thành không phần trăm tuyệt đối; vòng quay măn-ti-nô-mi-ồ chỉ rút thăm mượt mà trong mười chữ tinh hoa dẫn đầu rồi nối vào câu thơ!",
        simIn: "📥 Top 10 điểm cao và 116 ô -inf",
        simOp: "📊 Softmax chia 100% cho Top 10 (116 chữ kia = 0%) ➔ 🎲 quay số & nối chữ",
        simOut: "📤 Sinh ra câu thơ lục bát vừa bay bổng vừa không bao giờ sai luật!"
      }
    ]
  },

  "08_12": {
    introText: "Hãy bấm qua từng dòng giải phẫu code chuẩn bị dữ liệu Huấn luyện có giám sát (SFT) để dạy mô hình nối chữ biến thành trợ lý đối thoại ChatKiều-Mini!",
    introSpoken: "Hãy bấm qua từng dòng giải phẫu cốt chuẩn bị dữ liệu Huấn luyện có giám sát Ét-Ép-Tê để dạy mô hình nối chữ biến thành trợ lý đối thoại Chát Kiều Mi-ni!",
    analogy: "Ở Bài 07, mô hình chỉ đọc thơ liền mạch nên hễ bạn gõ câu hỏi là nó... làm thơ nối tiếp câu hỏi chứ không trả lời! Để biến nó thành trợ lý biết đối đáp (giống bước biến GPT-3 thành ChatGPT), ta cho nó học các mẫu văn bản có khuôn 'Hỏi: ... \\nĐáp: ...' để nó hiểu quy tắc: cứ thấy chữ 'Đáp:' là phải viết câu trả lời!",
    lines: [
      {
        exp: "Ở dòng số 1: Ta tạo danh sách sft_conversations chứa các cặp hội thoại mẫu theo đúng khuôn 'Hỏi: ... \\nĐáp: ...', mở đầu bằng câu hỏi về nhan sắc Thúy Kiều và câu trả lời lục bát tương ứng.",
        spoken: "Ở dòng số một: Ta tạo danh sách ét-ép-tê con-vơ-sây-sừn chứa các cặp hội thoại mẫu theo đúng khuôn Hỏi hai chấm xuống dòng Đáp hai chấm, mở đầu bằng câu hỏi về nhan sắc Thúy Kiều và câu trả lời lục bát tương ứng.",
        simIn: "📥 Khuôn mẫu đối thoại 'Hỏi: ... \\nĐáp: ...'",
        simOp: "📝 Soạn mẫu hội thoại số 1: Hỏi nhan sắc Kiều ➔ Đáp câu thơ tả Kiều",
        simOut: "💾 Mẫu 1 được đưa vào danh sách sft_conversations"
      },
      {
        exp: "Ở dòng số 2: Ta bổ sung thêm nhiều cặp Hỏi - Đáp mẫu mực khác về tài năng cầm kỳ thi họa, về cảnh chiều tà... để trợ lý học được cách trả lời đúng trọng tâm từng chủ đề.",
        spoken: "Ở dòng số hai: Ta bổ sung thêm nhiều cặp Hỏi Đáp mẫu mực khác về tài năng cầm kỳ thi họa, về cảnh chiều tà, để trợ lý học được cách trả lời đúng trọng tâm từng chủ đề.",
        simIn: "📥 Các cặp Hỏi - Đáp theo chủ đề",
        simOp: "📚 Đóng thành bộ giáo trình đối thoại mẫu cho trợ lý AI",
        simOut: "💾 sft_conversations chứa trọn bộ các kịch bản Hỏi - Đáp"
      },
      {
        exp: "Ở dòng số 3: Lệnh \"\\n\".join(sft_conversations) * 50 nối toàn bộ các đoạn hội thoại lại và nhân bản lên để tạo thành chuỗi văn bản huấn luyện sft_text đủ dài cho việc chia lô.",
        spoken: "Ở dòng số ba: Lệnh chấm gioin nối toàn bộ các đoạn hội thoại lại và nhân bản lên để tạo thành chuỗi văn bản huấn luyện ét-ép-tê tếch đủ dài cho việc chia lô.",
        simIn: "📥 Danh sách các đoạn hội thoại sft_conversations",
        simOp: "🔗 Dán nối liền mạch thành một cuốn kịch bản đối thoại lớn",
        simOut: "💾 Chuỗi văn bản sft_text hoàn chỉnh"
      },
      {
        exp: "Và ở dòng số 4: Ta dùng đúng cuốn sổ từ điển stoi của mô hình gốc để đổi toàn bộ kịch bản hội thoại sft_text sang khay số nguyên Tensor sft_data trên GPU!",
        spoken: "Và ở dòng số bốn: Ta dùng đúng cuốn sổ từ điển ét-ti-ô-ai của mô hình gốc để đổi toàn bộ kịch bản hội thoại sang khay số nguyên Ten-xơ ét-ép-tê đa-ta trên Gờ-Pê-U!",
        simIn: "📥 Văn bản sft_text và cuốn sổ stoi (126 ký tự)",
        simOp: "🔢 Mã hóa từng chữ cái sang số ➔ đóng gói vào torch.tensor trên GPU",
        simOut: "💾 sft_data nằm sẵn trên GPU để bắt đầu tinh chỉnh SFT!"
      }
    ]
  },

  "08_13": {
    introText: "Cuối cùng, hãy giải phẫu 4 cụm code thực hiện vòng lặp tinh chỉnh SFT và hàm trò chuyện chat_kieu(cau_hoi) để bạn trực tiếp trò chuyện với trợ lý ChatKiều-Mini!",
    introSpoken: "Cuối cùng, hãy giải phẫu bốn cụm cốt thực hiện vòng lặp tinh chỉnh Ét-Ép-Tê và hàm trò chuyện chát kiều để bạn trực tiếp trò chuyện với trợ lý Chát Kiều Mi-ni!",
    analogy: "Bí mật bất ngờ nhất của Giai đoạn 2 (SFT) là: Công thức toán học và hàm chấm điểm Cross-Entropy KHÔNG HỀ THAY ĐỔI một chữ nào so với Giai đoạn 1! Chúng ta chỉ giảm nhỏ bước chân học (lr = 1e-4) và cho máy học thêm 30 giây trên tập Hỏi - Đáp để máy quen với phản xạ trả lời!",
    lines: [
      {
        exp: "Ở dòng số 1: Vì mô hình đã biết tiếng Việt từ Bài 07, ta khởi tạo bộ tối ưu sft_optimizer với tốc độ học nhỏ hơn (lr = 1e-4, tức 0.0001) để tinh chỉnh nhẹ nhàng mà không làm xóa mất kiến thức thơ Kiều cũ.",
        spoken: "Ở dòng số một: Vì mô hình đã biết tiếng Việt từ Bài không bảy, ta khởi tạo bộ tối ưu với tốc độ học nhỏ hơn, một nhân mười mũ âm bốn, để tinh chỉnh nhẹ nhàng mà không làm xóa mất kiến thức thơ Kiều cũ.",
        simIn: "📥 Bộ não GPTMini đã học xong Bài 07 và lr = 0.0001",
        simOp: "🎛️ Chỉnh bước chân nhỏ lại (1e-4) để học thêm kỹ năng đối thoại",
        simOut: "💾 sft_optimizer sẵn sàng tinh chỉnh nhẹ nhàng"
      },
      {
        exp: "Ở dòng số 2: Vòng lặp chạy 400 bước (~30 giây trên GPU): bốc lô (xb, yb) ngay trên sft_data, tính loss bằng Cross-Entropy rồi zero_grad, backward và step!",
        spoken: "Ở dòng số hai: Vòng lặp chạy bốn trăm bước, khoảng ba mươi giây trên Gờ-Pê-U: bốc lô ích-bê y-bê ngay trên ét-ép-tê đa-ta, tính lót bằng Cờ-rót En-trô-pi rồi xóa dốc, đo dốc và vặn núm!",
        simIn: "📥 Lô dữ liệu Hỏi - Đáp từ sft_data",
        simOp: "🔁 Chạy 400 bước: cắt lô ngẫu nhiên ➔ đoán chữ ➔ chấm Loss ➔ vặn núm",
        simOut: "📉 Loss hội thoại giảm nhanh xuống ~0.35 — máy nắm vững khuôn Hỏi-Đáp!"
      },
      {
        exp: "Ở dòng số 3: Hàm chat_kieu(cau_hoi) nhận câu hỏi bất kỳ bạn gõ vào, tự động bọc vào khuôn f\"Hỏi: {cau_hoi}\\nĐáp: \" rồi đổi thành Tensor mã số idx để làm mồi cho mô hình.",
        spoken: "Ở dòng số ba: Hàm chát kiều nhận câu hỏi bất kỳ bạn gõ vào, tự động bọc vào khuôn Hỏi hai chấm kèm câu hỏi của bạn, xuống dòng Đáp hai chấm, rồi đổi thành Ten-xơ mã số để làm mồi cho mô hình.",
        simIn: "📥 Bạn hỏi: \"Nhan sắc Thúy Kiều thế nào?\"",
        simOp: "📦 Bọc vào khuôn: \"Hỏi: Nhan sắc Thúy Kiều thế nào?\\nĐáp: \" ➔ đổi ra số",
        simOut: "💾 idx chứa chuỗi mồi dừng ngay sau chữ 'Đáp: '"
      },
      {
        exp: "Và ở dòng số 4: Máy gọi generate_pro viết tiếp phần trả lời ngay sau chữ 'Đáp: ', sau đó giải mã ra chữ tiếng Việt và cắt an toàn lấy phần trả lời lục bát để hiển thị cho bạn!",
        spoken: "Và ở dòng số bốn: Máy gọi gien-nơ-rết pờ-rô viết tiếp phần trả lời ngay sau chữ Đáp hai chấm, sau đó giải mã ra chữ tiếng Việt và cắt an toàn lấy phần trả lời lục bát để hiển thị cho bạn!",
        simIn: "📥 Chuỗi mồi kết thúc bằng 'Đáp: '",
        simOp: "🤖 Mô hình tự động viết tiếp câu thơ trả lời ➔ cắt an toàn sau 'Đáp: '",
        simOut: "🖥️ \"Làn thu thủy nét xuân sơn, Hoa ghen thua thắm liễu hờn kém xanh.\""
      }
    ]
  }
};
