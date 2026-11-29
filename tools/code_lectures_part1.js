// Dữ liệu Bài giảng Code chi tiết & Ví dụ sống động từng dòng cho người Non-IT (Bài 00 -> Bài 04)
module.exports = {
  "00_12": {
    introText: "Bây giờ, chúng ta hãy cùng giải phẫu từng dòng trong ô code đầu tiên để xem máy tính đọc và chạy lệnh từ trên xuống dưới như thế nào nhé!",
    introSpoken: "Bây giờ, chúng ta hãy cùng giải phẫu từng dòng trong ô cốt đầu tiên để xem máy tính đọc và chạy lệnh từ trên xuống dưới như thế nào nhé!",
    analogy: "Hãy hình dung ô code này giống như bạn đang trò chuyện với một chiếc máy tính bỏ túi biết nói: dòng nào có dấu # là tờ giấy nháp dán bên ngoài nên máy lướt qua; dòng nào có chữ print(...) là bạn bấm nút bảo máy đọc to kết quả lên màn hình!",
    lines: [
      {
        exp: "Ở dòng số 1: Dấu thăng (#) ở đầu dòng báo cho Python biết đây chỉ là lời ghi chú dành cho con người đọc hiểu, nên máy tính sẽ lướt qua mà không thực thi dòng này.",
        spoken: "Ở dòng số một: Dấu thăng ở đầu dòng báo cho Pai-thơn biết đây chỉ là lời ghi chú dành cho con người đọc hiểu, nên máy tính sẽ lướt qua mà không thực thi dòng này.",
        simIn: "📝 Dòng có dấu # ở đầu",
        simOp: "🤖 Máy nhận diện: 'Đây là ghi chú cho người đọc' ➔ Bỏ qua",
        simOut: "⚡ Không tốn bộ nhớ, chuyển ngay xuống Dòng 2"
      },
      {
        exp: "Sang dòng số 2: Lệnh print(...) nghĩa là 'in ra màn hình'. Khi bạn đặt câu chữ nằm giữa cặp dấu nháy kép, máy sẽ chép nguyên vẹn câu chào đó hiển thị lên màn hình kết quả.",
        spoken: "Sang dòng số hai: Lệnh pờ-rin nghĩa là in ra màn hình. Khi bạn đặt câu chữ nằm giữa cặp dấu nháy kép, máy sẽ chép nguyên vẹn câu chào đó hiển thị lên màn hình kết quả.",
        simIn: "📥 Chuỗi chữ \"Xin chào GPT mini!\"",
        simOp: "🖨️ Lệnh print() bê nguyên nội dung giữa 2 dấu nháy kép",
        simOut: "🖥️ Màn hình hiện: Xin chào GPT mini!"
      },
      {
        exp: "Ở dòng số 3: Dấu sao (*) là phép nhân trong lập trình. Máy tự động lấy 1627 cặp câu lục bát nhân với 14 chữ mỗi cặp (6 cộng 8 bằng 14) để tính ra ngay 22778 chữ rồi in lên màn hình.",
        spoken: "Ở dòng số ba: Dấu sao là phép nhân trong lập trình. Máy tự động lấy một nghìn sáu trăm hai mươi bảy cặp câu lục bát nhân với mười bốn chữ mỗi cặp, sáu cộng tám bằng mười bốn, để tính ra ngay hai mươi hai nghìn bảy trăm bảy mươi tám chữ rồi in lên màn hình.",
        simIn: "📥 Phép tính 1627 * 14",
        simOp: "🧮 Máy tính nhẩm: 1627 × 14 = 22778 rồi ghép sau câu chữ",
        simOut: "🖥️ Tổng số chữ ước tính: 22778"
      },
      {
        exp: "Và ở dòng số 4: Dấu gạch chéo (/) là phép chia. Máy lấy 72 lần chữ 'người' xuất hiện chia cho tổng 100 lần rồi nhân 100 để báo cáo xác suất dự đoán là 72.0%!",
        spoken: "Và ở dòng số bốn: Dấu gạch chéo là phép chia. Máy lấy bảy mươi hai lần chữ người xuất hiện chia cho tổng một trăm lần rồi nhân một trăm để báo cáo xác suất dự đoán là bảy mươi hai phần trăm!",
        simIn: "📥 Biểu thức (72 / 100) * 100",
        simOp: "🧮 Tính trong ngoặc trước: 72 ÷ 100 = 0.72 ➔ × 100 = 72.0",
        simOut: "🖥️ Xác suất chữ người: 72.0 %"
      }
    ]
  },

  "00_13": {
    introText: "Sang bài thực hành code số 2, mình sẽ chỉ bạn cách dạy máy tính nhớ dữ liệu vào các chiếc hộp Biến và tự động điền vào câu văn bằng kỹ thuật f-string!",
    introSpoken: "Sang bài thực hành cốt số hai, mình sẽ chỉ bạn cách dạy máy tính nhớ dữ liệu vào các chiếc hộp Biến và tự động điền vào câu văn bằng kỹ thuật ép sờ-trinh!",
    analogy: "Hãy tưởng tượng bộ nhớ RAM của máy tính là một chiếc tủ nhiều ngăn kéo. Khi viết ten_ban = \"Minh\", bạn dán nhãn 'ten_ban' lên ngăn kéo rồi cất tờ giấy ghi chữ 'Minh' vào trong. Còn chữ f đứng trước câu văn giống như tờ mẫu đơn có chừa ô trống {ten_ban} để máy tự bốc chữ trong ngăn kéo điền vào!",
    lines: [
      {
        exp: "Ở dòng số 1: Dấu bằng (=) trong lập trình là hành động 'cất vào hộp'. Máy tạo một chiếc hộp nhớ dán nhãn ten_ban và cất chuỗi chữ 'Minh' ở bên phải vào trong hộp.",
        spoken: "Ở dòng số một: Dấu bằng trong lập trình là hành động cất vào hộp. Máy tạo một chiếc hộp nhớ dán nhãn tên bạn và cất chuỗi chữ Minh ở bên phải vào trong hộp.",
        simIn: "📥 Giá trị chữ \"Minh\"",
        simOp: "📦 Tạo hộp nhớ [ten_ban] trong RAM ➔ bỏ \"Minh\" vào hộp",
        simOut: "💾 RAM đang giữ: ten_ban = 'Minh'"
      },
      {
        exp: "Ở dòng số 2: Tương tự, máy tạo thêm chiếc hộp thứ hai mang tên so_cau và cất con số nguyên 3254 (tổng số câu Truyện Kiều) vào hộp này.",
        spoken: "Ở dòng số hai: Tương tự, máy tạo thêm chiếc hộp thứ hai mang tên số câu và cất con số nguyên ba nghìn hai trăm năm mươi tư, tổng số câu Truyện Kiều, vào hộp này.",
        simIn: "📥 Con số 3254",
        simOp: "📦 Tạo hộp nhớ [so_cau] ➔ bỏ số 3254 vào hộp",
        simOut: "💾 RAM giữ 2 hộp: ten_ban='Minh', so_cau=3254"
      },
      {
        exp: "Ở dòng số 3: Đặt chữ f ngay trước dấu nháy kép tạo ra mẫu câu thông minh f-string. Gặp cặp ngoặc nhọn {ten_ban} và {so_cau}, Python tự mở hai hộp lấy chữ 'Minh' và số 3254 điền thẳng vào câu!",
        spoken: "Ở dòng số ba: Đặt chữ ép ngay trước dấu nháy kép tạo ra mẫu câu thông minh ép sờ-trinh. Gặp cặp ngoặc nhọn tên bạn và số câu, Pai-thơn tự mở hai hộp lấy chữ Minh và số ba nghìn hai trăm năm mươi tư điền thẳng vào câu!",
        simIn: "📥 Mẫu f\"Chào {ten_ban}... {so_cau}...\"",
        simOp: "🔄 Thế {ten_ban} ➔ Minh, thế {so_cau} ➔ 3254 rồi cất vào cau_chao",
        simOut: "💾 cau_chao = 'Chào Minh, cùng dạy AI học 3254 câu Kiều nhé!'"
      },
      {
        exp: "Cuối cùng ở dòng số 4: Lệnh print(cau_chao) mở chiếc hộp cau_chao ra và in toàn bộ câu chào hoàn chỉnh lên màn hình.",
        spoken: "Cuối cùng ở dòng số bốn: Lệnh pờ-rin câu chào mở chiếc hộp câu chào ra và in toàn bộ câu chào hoàn chỉnh lên màn hình.",
        simIn: "📥 Hộp cau_chao",
        simOp: "🖨️ Mở hộp lấy câu văn đã ghép hoàn chỉnh đưa ra màn hình",
        simOut: "🖥️ Chào Minh, cùng dạy AI học 3254 câu Kiều nhé!"
      }
    ]
  },

  "00_14": {
    introText: "Ở bài code số 3 này, chỉ với 6 dòng lệnh đơn giản, bạn sẽ tận mắt thấy máy tính tự động tra sổ và ghép từng từ một để viết ra câu thơ lục bát đầu tiên!",
    introSpoken: "Ở bài cốt số ba này, chỉ với sáu dòng lệnh đơn giản, bạn sẽ tận mắt thấy máy tính tự động tra sổ và ghép từng từ một để viết ra câu thơ lục bát đầu tiên!",
    analogy: "Đoạn code này mô phỏng chính xác cơ chế nối đuôi (Autoregressive) của ChatGPT thu nhỏ: Bạn đưa cho máy một cuốn sổ tra cứu (Từ điển goi_y) và chữ mồi đầu tiên 'Trăm'. Cứ mỗi vòng lặp, máy nhìn chữ cuối cùng đang có, tra sổ tìm chữ kế tiếp rồi dán nối đuôi vào câu thơ!",
    lines: [
      {
        exp: "Ở dòng số 1: Cặp ngoặc nhọn { } tạo ra cuốn sổ Từ điển goi_y. Quy tắc đọc rất dễ: cứ nhìn thấy chữ bên trái dấu hai chấm (:) thì máy sẽ đoán chữ bên phải, ví dụ thấy 'Trăm' đoán 'năm', thấy 'năm' đoán 'trong'.",
        spoken: "Ở dòng số một: Cặp ngoặc nhọn tạo ra cuốn sổ Từ điển gợi ý. Quy tắc đọc rất dễ: cứ nhìn thấy chữ bên trái dấu hai chấm thì máy sẽ đoán chữ bên phải, ví dụ thấy Trăm đoán năm, thấy năm đoán trong.",
        simIn: "📥 4 cặp từ gợi ý trong ngoặc nhọn { }",
        simOp: "📖 Đóng thành sổ tra cứu: 'Trăm'➔'năm', 'năm'➔'trong', 'trong'➔'cõi', 'cõi'➔'người'",
        simOut: "💾 Sổ goi_y gồm 4 mục tra cứu sẵn sàng"
      },
      {
        exp: "Ở dòng số 2: Ta đặt từ mồi ban đầu vào hộp tu_hien_tai là chữ 'Trăm', và hộp kết quả cau_tho lúc mới bắt đầu cũng chỉ có đúng chữ 'Trăm'.",
        spoken: "Ở dòng số hai: Ta đặt từ mồi ban đầu vào hộp từ hiện tại là chữ Trăm, và hộp kết quả câu thơ lúc mới bắt đầu cũng chỉ có đúng chữ Trăm.",
        simIn: "📥 Từ mồi ban đầu: \"Trăm\"",
        simOp: "📦 Khởi tạo: tu_hien_tai = 'Trăm' và cau_tho = 'Trăm'",
        simOut: "💾 cau_tho đang có: 'Trăm'"
      },
      {
        exp: "Ở dòng số 3: Lệnh for buoc in range(4): ra lệnh cho máy tự động lặp đi lặp lại 4 vòng liên tiếp (Vòng 1, Vòng 2, Vòng 3, Vòng 4) đối với các dòng lệnh thụt lề bên dưới.",
        spoken: "Ở dòng số ba: Lệnh pho bước in rên bốn ra lệnh cho máy tự động lặp đi lặp lại bốn vòng liên tiếp, Vòng một, Vòng hai, Vòng ba, Vòng bốn, đối với các dòng lệnh thụt lề bên dưới.",
        simIn: "📥 range(4) tạo 4 lượt chạy: 0, 1, 2, 3",
        simOp: "🔁 Bật băng chuyền tự động lặp lại Dòng 4 và Dòng 5 đúng 4 lần",
        simOut: "⚡ Máy bắt đầu chạy lần lượt 4 vòng..."
      },
      {
        exp: "Ở dòng số 4: Trong mỗi vòng lặp, máy lấy tu_hien_tai đem tra vào sổ goi_y[...]. Ví dụ Vòng 1 tra chữ 'Trăm' lấy ra 'năm'; Vòng 2 tra 'năm' lấy ra 'trong'; Vòng 3 lấy 'cõi'; Vòng 4 lấy 'người'.",
        spoken: "Ở dòng số bốn: Trong mỗi vòng lặp, máy lấy từ hiện tại đem tra vào sổ gợi ý. Ví dụ Vòng một tra chữ Trăm lấy ra năm; Vòng hai tra năm lấy ra trong; Vòng ba lấy cõi; Vòng bốn lấy người.",
        simIn: "📥 Vòng 1: 'Trăm' | Vòng 2: 'năm' | Vòng 3: 'trong' | Vòng 4: 'cõi'",
        simOp: "🔍 Tra sổ goi_y[tu_hien_tai] ở từng vòng",
        simOut: "📤 tu_tiep lần lượt là: 'năm' ➔ 'trong' ➔ 'cõi' ➔ 'người'"
      },
      {
        exp: "Ở dòng số 5: Dấu cộng (+) dùng để dán chữ vừa đoán được (tu_tiep) vào đuôi cau_tho kèm 1 dấu cách, đồng thời cập nhật tu_hien_tai thành chữ mới để làm đà đoán cho vòng sau!",
        spoken: "Ở dòng số năm: Dấu cộng dùng để dán chữ vừa đoán được vào đuôi câu thơ kèm một dấu cách, đồng thời cập nhật từ hiện tại thành chữ mới để làm đà đoán cho vòng sau!",
        simIn: "📥 cau_tho cũ + khoảng trắng + tu_tiep mới",
        simOp: "🔗 V1: 'Trăm năm' ➔ V2: 'Trăm năm trong' ➔ V3: '...cõi' ➔ V4: '...người'",
        simOut: "💾 Sau 4 vòng: cau_tho = 'Trăm năm trong cõi người'"
      },
      {
        exp: "Kết thúc ở dòng số 6: Khi đã chạy đủ 4 vòng lặp, lệnh print ở ngoài cùng in ra toàn bộ câu thơ hoàn chỉnh mà máy vừa tự động viết xong!",
        spoken: "Kết thúc ở dòng số sáu: Khi đã chạy đủ bốn vòng lặp, lệnh pờ-rin ở ngoài cùng in ra toàn bộ câu thơ hoàn chỉnh mà máy vừa tự động viết xong!",
        simIn: "📥 Hộp cau_tho sau khi kết thúc vòng lặp",
        simOp: "🖨️ Xuất kết quả cuối cùng ra màn hình Colab",
        simOut: "🖥️ Máy viết: Trăm năm trong cõi người"
      }
    ]
  },

  "00_16": {
    introText: "Làm sao để biết chắc chắn Google Colab đã gắn siêu card đồ họa GPU vào cho chúng ta chưa? Hãy cùng giải phẫu 5 dòng code kiểm tra thiết bị bằng thư viện PyTorch nhé!",
    introSpoken: "Làm sao để biết chắc chắn Gu-gồ Cô-láp đã gắn siêu cạc đồ họa Gờ-Pê-U vào cho chúng ta chưa? Hãy cùng giải phẫu năm dòng cốt kiểm tra thiết bị bằng thư viện Pai-tót nhé!",
    analogy: "Hãy hình dung thư viện PyTorch (torch) là hộp đồ nghề kỹ sư AI. Đoạn code này giống như thao tác bật chìa khóa xe và nhìn bảng đồng hồ tap-lô xem động cơ tăng áp Turbo (card GPU Tesla T4) đã bật đèn xanh (True) hay chưa!",
    lines: [
      {
        exp: "Ở dòng số 1: Từ khóa import nghĩa là 'mở kho nạp công cụ'. Lệnh import torch nạp toàn bộ thư viện trí tuệ nhân tạo PyTorch vào bộ nhớ để ta gọi dùng.",
        spoken: "Ở dòng số một: Từ khóa im-pọt nghĩa là mở kho nạp công cụ. Lệnh im-pọt tót nạp toàn bộ thư viện trí tuệ nhân tạo Pai-tót vào bộ nhớ để ta gọi dùng.",
        simIn: "📥 Kho thư viện cài sẵn trên Google Colab",
        simOp: "🧰 Mở hộp công cụ PyTorch (torch) nạp vào bộ nhớ RAM",
        simOut: "✅ Công cụ torch đã sẵn sàng nhận lệnh"
      },
      {
        exp: "Ở dòng số 2: Ta kiểm tra phiên bản PyTorch đang cài trên máy chủ bằng thuộc tính torch.__version__ và in ra màn hình.",
        spoken: "Ở dòng số hai: Ta kiểm tra phiên bản Pai-tót đang cài trên máy chủ bằng thuộc tính tót chấm vơ-sừn và in ra màn hình.",
        simIn: "📥 Thông tin hệ thống torch.__version__",
        simOp: "🖨️ Đọc nhãn phiên bản của bộ công cụ PyTorch",
        simOut: "🖥️ Phiên bản PyTorch: 2.x.x+cu121"
      },
      {
        exp: "Ở dòng số 3: Lệnh torch.cuda.is_available() hỏi trực tiếp máy chủ xem card đồ họa GPU đã kết nối chưa, rồi cất câu trả lời True (Đã có) hoặc False (Chưa có) vào hộp co_gpu.",
        spoken: "Ở dòng số ba: Lệnh tót chấm cu-đa chấm i-giờ ơ-vai-lơ-bồ hỏi trực tiếp máy chủ xem cạc đồ họa Gờ-Pê-U đã kết nối chưa, rồi cất câu trả lời Tru, tức Đã có, hoặc Phôn, tức Chưa có, vào hộp có Gờ-Pê-U.",
        simIn: "📥 Kiểm tra kết nối phần cứng CUDA GPU",
        simOp: "🔌 Dò tìm chip đồ họa trên bo mạch chủ ➔ Trả về True",
        simOut: "💾 Hộp nhớ: co_gpu = True"
      },
      {
        exp: "Ở dòng số 4: Lệnh print in giá trị trong hộp co_gpu ra màn hình. Nếu bạn thấy chữ True hiện lên thì xin chúc mừng, máy của bạn đã có GPU tăng tốc!",
        spoken: "Ở dòng số bốn: Lệnh pờ-rin in giá trị trong hộp có Gờ-Pê-U ra màn hình. Nếu bạn thấy chữ Tru hiện lên thì xin chúc mừng, máy của bạn đã có Gờ-Pê-U tăng tốc!",
        simIn: "📥 Hộp co_gpu = True",
        simOp: "🖨️ In trạng thái kiểm tra ra màn hình cho người dùng xem",
        simOut: "🖥️ Đã bật GPU chưa? True"
      },
      {
        exp: "Cuối cùng ở dòng số 5: Từ khóa if nghĩa là 'Nếu'. Nếu co_gpu là True, máy sẽ gọi hàm get_device_name(0) để đọc tên chính xác của chiếc card đồ họa số 0 là Tesla T4!",
        spoken: "Cuối cùng ở dòng số năm: Từ khóa íp nghĩa là Nếu. Nếu có Gờ-Pê-U là Tru, máy sẽ gọi hàm gét đi-vai nêm không để đọc tên chính xác của chiếc cạc đồ họa số không là Tét-la Tê bốn!",
        simIn: "📥 Điều kiện if co_gpu == True",
        simOp: "✅ Điều kiện Đúng ➔ Đọc tên card đồ họa số 0 (get_device_name)",
        simOut: "🖥️ Tên chip AI: Tesla T4"
      }
    ]
  },

  "01_4": {
    introText: "Hãy cùng mình giải phẫu từng dòng trong bài thực hành code số 1 của Bài 01 để nắm vững cách tạo Biến, làm phép tính tự động và ghép câu bằng f-string nhé!",
    introSpoken: "Hãy cùng mình giải phẫu từng dòng trong bài thực hành cốt số một của Bài không một để nắm vững cách tạo Biến, làm phép tính tự động và ghép câu bằng ép sờ-trinh nhé!",
    analogy: "Hãy hình dung mỗi biến là một ô trong bảng tính Excel nhưng có đặt tên rõ ràng: khi bạn đổi số ở ô gốc so_cap_luc_bat, mọi ô tính toán phía sau như so_cau và câu thông báo đều tự động cập nhật theo!",
    lines: [
      {
        exp: "Ở dòng số 1: Ta tạo chiếc hộp biến mang tên so_cap_luc_bat và dùng dấu bằng (=) để cất con số 1627 (tổng số cặp câu lục bát trong Truyện Kiều) vào hộp.",
        spoken: "Ở dòng số một: Ta tạo chiếc hộp biến mang tên số cặp lục bát và dùng dấu bằng để cất con số một nghìn sáu trăm hai mươi bảy, tổng số cặp câu lục bát trong Truyện Kiều, vào hộp.",
        simIn: "📥 Số nguyên 1627",
        simOp: "📦 Tạo hộp [so_cap_luc_bat] trong RAM ➔ cất số 1627 vào",
        simOut: "💾 so_cap_luc_bat = 1627"
      },
      {
        exp: "Sang dòng số 2: Máy mở hộp so_cap_luc_bat lấy số 1627 đem nhân (*) với 2 (vì mỗi cặp lục bát có 1 câu lục và 1 câu bát), tính được 3254 rồi cất vào hộp mới tên là so_cau.",
        spoken: "Sang dòng số hai: Máy mở hộp số cặp lục bát lấy số một nghìn sáu trăm hai mươi bảy đem nhân với hai, vì mỗi cặp lục bát có một câu lục và một câu bát, tính được ba nghìn hai trăm năm mươi tư rồi cất vào hộp mới tên là số câu.",
        simIn: "📥 Lấy hộp so_cap_luc_bat (1627) và số 2",
        simOp: "🧮 Nhân: 1627 × 2 = 3254 ➔ Cất vào hộp mới [so_cau]",
        simOut: "💾 so_cau = 3254"
      },
      {
        exp: "Ở dòng số 3: Ta tạo thêm chiếc hộp tac_gia và cất chuỗi chữ 'Nguyễn Du' (đặt trong cặp nháy kép) vào đó.",
        spoken: "Ở dòng số ba: Ta tạo thêm chiếc hộp tác giả và cất chuỗi chữ Nguyễn Du đặt trong cặp nháy kép vào đó.",
        simIn: "📥 Chuỗi văn bản \"Nguyễn Du\"",
        simOp: "📦 Tạo hộp [tac_gia] ➔ cất chuỗi 'Nguyễn Du' vào hộp",
        simOut: "💾 tac_gia = 'Nguyễn Du'"
      },
      {
        exp: "Ở dòng số 4: Nhờ đặt chữ f ngay trước dấu nháy kép (f-string), Python tự động mở hai hộp {tac_gia} và {so_cau} để điền 'Nguyễn Du' cùng số '3254' vào câu rồi lưu vào hộp thong_bao.",
        spoken: "Ở dòng số bốn: Nhờ đặt chữ ép ngay trước dấu nháy kép, Pai-thơn tự động mở hai hộp tác giả và số câu để điền Nguyễn Du cùng số ba nghìn hai trăm năm mươi tư vào câu rồi lưu vào hộp thông báo.",
        simIn: "📥 Mẫu f\"Truyện Kiều của {tac_gia} có {so_cau} câu thơ.\"",
        simOp: "🔄 Điền tự động: {tac_gia}➔Nguyễn Du, {so_cau}➔3254",
        simOut: "💾 thong_bao = 'Truyện Kiều của Nguyễn Du có 3254 câu thơ.'"
      },
      {
        exp: "Và ở dòng số 5: Lệnh print(thong_bao) lấy nguyên câu văn vừa ghép xong trong hộp thong_bao in ra màn hình kết quả!",
        spoken: "Và ở dòng số năm: Lệnh pờ-rin thông báo lấy nguyên câu văn vừa ghép xong trong hộp thông báo in ra màn hình kết quả!",
        simIn: "📥 Hộp thong_bao",
        simOp: "🖨️ Đẩy nội dung trong hộp ra màn hình hiển thị",
        simOut: "🖥️ Truyện Kiều của Nguyễn Du có 3254 câu thơ."
      }
    ]
  },

  "01_6": {
    introText: "Chúng ta cùng xem 5 dòng code khám phá Chuỗi ký tự (str) hoạt động ra sao khi coi mỗi câu thơ là một đoàn tàu chở từng chữ cái nhé!",
    introSpoken: "Chúng ta cùng xem năm dòng cốt khám phá Chuỗi ký tự hoạt động ra sao khi coi mỗi câu thơ là một đoàn tàu chở từng chữ cái nhé!",
    analogy: "Chuỗi ký tự (str) giống hệt một đoàn tàu hỏa mà mỗi toa chở đúng 1 chữ cái hoặc 1 dấu cách. Đặc biệt, người lập trình luôn đánh số toa tàu bắt đầu từ toa số 0 (toa 0, toa 1, toa 2...)!",
    lines: [
      {
        exp: "Ở dòng số 1: Ta cất chuỗi 'Trăm năm' vào biến cau. Đoàn tàu này có 8 toa: toa 0='T', toa 1='r', toa 2='ă', toa 3='m', toa 4=' ' (dấu cách), toa 5='n', toa 6='ă', toa 7='m'.",
        spoken: "Ở dòng số một: Ta cất chuỗi Trăm năm vào biến câu. Đoàn tàu này có tám toa: toa không là Tê, toa một là rờ, toa hai là á, toa ba là mờ, toa bốn là dấu cách, toa năm là nờ, toa sáu là á, toa bảy là mờ.",
        simIn: "📥 Chuỗi \"Trăm năm\"",
        simOp: "🚃 Xếp vào 8 toa tàu đánh số: [0:T][1:r][2:ă][3:m][4: ][5:n][6:ă][7:m]",
        simOut: "💾 cau = 'Trăm năm'"
      },
      {
        exp: "Ở dòng số 2: Hàm len(cau) (viết tắt của length - độ dài) đi đếm tổng số toa tàu có trong chuỗi cau, kể cả dấu cách ở giữa, và trả về kết quả là 8.",
        spoken: "Ở dòng số hai: Hàm len của câu, viết tắt của độ dài, đi đếm tổng số toa tàu có trong chuỗi câu, kể cả dấu cách ở giữa, và trả về kết quả là tám.",
        simIn: "📥 Đoàn tàu cau ('Trăm năm')",
        simOp: "🔢 Đếm tổng số ký tự: 4 chữ 'Trăm' + 1 dấu cách + 3 chữ 'năm' = 8",
        simOut: "💾 do_dai = 8"
      },
      {
        exp: "Ở dòng số 3: Cặp ngoặc vuông cau[0] dùng để mở đúng toa tàu số 0 (toa đầu tiên bên trái), lấy ra chữ cái 'T' hoa cất vào biến chu_dau.",
        spoken: "Ở dòng số ba: Cặp ngoặc vuông câu mở ngoặc vuông không đóng ngoặc vuông dùng để mở đúng toa tàu số không, toa đầu tiên bên trái, lấy ra chữ cái Tê hoa cất vào biến chữ đầu.",
        simIn: "📥 Đoàn tàu cau, chỉ định toa [0]",
        simOp: "🎯 Mở toa đầu tiên (vị trí 0) lấy ký tự bên trong",
        simOut: "💾 chu_dau = 'T'"
      },
      {
        exp: "Ở dòng số 4: Cú pháp cắt lát cau[0:4] lấy các toa từ vị trí 0 đến NGAY TRƯỚC vị trí 4 (tức là lấy 4 toa: 0, 1, 2, 3), ghép lại được đúng từ 'Trăm'!",
        spoken: "Ở dòng số bốn: Cú pháp cắt lát câu từ không hai chấm bốn lấy các toa từ vị trí không đến ngay trước vị trí bốn, tức là lấy bốn toa không, một, hai, ba, ghép lại được đúng từ Trăm!",
        simIn: "📥 Đoàn tàu cau, cắt đoạn [0:4]",
        simOp: "✂️ Lấy toa 0 ('T'), toa 1 ('r'), toa 2 ('ă'), toa 3 ('m') (dừng trước toa 4)",
        simOut: "💾 tu_dau = 'Trăm'"
      },
      {
        exp: "Ở dòng số 5: Lệnh cau.split() tự động lấy kéo cắt chuỗi tại mọi khoảng trắng để tách thành danh sách 2 từ ['Trăm', 'năm'], rồi lệnh print in toàn bộ kết quả ra màn hình!",
        spoken: "Ở dòng số năm: Lệnh câu chấm sờ-pờ-lít tự động lấy kéo cắt chuỗi tại mọi khoảng trắng để tách thành danh sách hai từ Trăm và năm, rồi lệnh pờ-rin in toàn bộ kết quả ra màn hình!",
        simIn: "📥 Chuỗi 'Trăm năm'",
        simOp: "✂️ Cắt tại dấu cách ➔ ['Trăm', 'năm'] rồi in tất cả ra màn hình",
        simOut: "🖥️ 8 | T | Trăm | ['Trăm', 'năm']"
      }
    ]
  },

  "01_9": {
    introText: "Hãy xem cách kết hợp cả Danh sách (list) và Từ điển (dict) trong bài thực hành code số 3 để hiểu cách AI lưu trữ và tra cứu từ vựng siêu tốc nhé!",
    introSpoken: "Hãy xem cách kết hợp cả Danh sách Lít và Từ điển Đích trong bài thực hành cốt số ba để hiểu cách Ây-Ai lưu trữ và tra cứu từ vựng siêu tốc nhé!",
    analogy: "Danh sách (list, dùng ngoặc vuông [ ]) giống như chiếc khay đựng đồ theo thứ tự ngăn 0, 1, 2... Còn Từ điển (dict, dùng ngoặc nhọn { }) giống như danh bạ điện thoại: đưa tên chữ cái (Key) là tra ra ngay mã số (Value) mà không cần tìm từng ngăn!",
    lines: [
      {
        exp: "Ở dòng số 1: Cặp ngoặc vuông [ ] tạo ra một Danh sách (list) tên là ds_tu gồm 3 ngăn chứa 3 từ đầu câu Kiều: ngăn 0 là 'Trăm', ngăn 1 là 'năm', ngăn 2 là 'trong'.",
        spoken: "Ở dòng số một: Cặp ngoặc vuông tạo ra một Danh sách tên là danh sách từ gồm ba ngăn chứa ba từ đầu câu Kiều: ngăn không là Trăm, ngăn một là năm, ngăn hai là trong.",
        simIn: "📥 3 chuỗi chữ 'Trăm', 'năm', 'trong'",
        simOp: "🍱 Xếp vào khay danh sách 3 ngăn: [0:'Trăm', 1:'năm', 2:'trong']",
        simOut: "💾 ds_tu = ['Trăm', 'năm', 'trong']"
      },
      {
        exp: "Ở dòng số 2: Lệnh .append(\"cõi\") nghĩa là 'nối thêm vào đuôi'. Máy gắn thêm ngăn thứ 4 chứa chữ 'cõi' vào cuối danh sách ds_tu.",
        spoken: "Ở dòng số hai: Lệnh chấm ơ-pen cõi nghĩa là nối thêm vào đuôi. Máy gắn thêm ngăn thứ tư chứa chữ cõi vào cuối danh sách từ.",
        simIn: "📥 Khay ds_tu (3 từ) + từ mới 'cõi'",
        simOp: "➕ Gắn thêm chữ 'cõi' vào cuối khay",
        simOut: "💾 ds_tu = ['Trăm', 'năm', 'trong', 'cõi']"
      },
      {
        exp: "Sang dòng số 3: Cặp ngoặc nhọn { } tạo ra cuốn sổ Từ điển stoi (String-to-Integer), gắn mỗi chữ cái với một mã số: chữ 'T' số 10, 'r' số 25, 'ă' số 31 và 'm' số 42.",
        spoken: "Sang dòng số ba: Cặp ngoặc nhọn tạo ra cuốn sổ Từ điển ét-ti-ô-ai, gắn mỗi chữ cái với một mã số: chữ Tê số mười, chữ rờ số hai mươi lăm, chữ á số ba mươi mốt và chữ mờ số bốn mươi hai.",
        simIn: "📥 4 cặp Chữ : Số trong ngoặc nhọn { }",
        simOp: "📖 Lập sổ tra cứu: 'T'➔10, 'r'➔25, 'ă'➔31, 'm'➔42",
        simOut: "💾 stoi = {'T': 10, 'r': 25, 'ă': 31, 'm': 42}"
      },
      {
        exp: "Ở dòng số 4: Khi viết stoi[\"T\"], máy dùng chữ 'T' làm chìa khóa mở cuốn sổ stoi, tra ra ngay giá trị số 10 và cất vào hộp ma_chu_T.",
        spoken: "Ở dòng số bốn: Khi viết ét-ti-ô-ai mở ngoặc vuông chữ Tê, máy dùng chữ Tê làm chìa khóa mở cuốn sổ ét-ti-ô-ai, tra ra ngay giá trị số mười và cất vào hộp mã chữ Tê.",
        simIn: "📥 Chìa khóa cần tra: chữ 'T'",
        simOp: "🔍 Tra sổ stoi['T'] ➔ Tìm thấy ngay con số 10",
        simOut: "💾 ma_chu_T = 10"
      },
      {
        exp: "Và ở dòng số 5: Viết stoi[\"n\"] = 50 giúp ghi thêm mục mới ('n' ứng với số 50) vào sổ từ điển, sau đó lệnh print in toàn bộ danh sách từ và mã chữ T ra màn hình!",
        spoken: "Và ở dòng số năm: Viết ét-ti-ô-ai chữ nờ bằng năm mươi giúp ghi thêm mục mới, chữ nờ ứng với số năm mươi, vào sổ từ điển, sau đó lệnh pờ-rin in toàn bộ danh sách từ và mã chữ Tê ra màn hình!",
        simIn: "📥 Mục mới 'n': 50",
        simOp: "✍️ Ghi thêm 'n':50 vào sổ stoi rồi in kết quả ra màn hình",
        simOut: "🖥️ ['Trăm', 'năm', 'trong', 'cõi'] | Mã chữ T: 10"
      }
    ]
  },

  "01_11": {
    introText: "Trong bài thực hành code số 4 này, mình sẽ chỉ bạn cách vòng lặp for tự động tra từ điển cho từng chữ cái, và tuyệt chiêu viết gọn chỉ trong 1 dòng gọi là List Comprehension!",
    introSpoken: "Trong bài thực hành cốt số bốn này, mình sẽ chỉ bạn cách vòng lặp pho tự động tra từ điển cho từng chữ cái, và tuyệt chiêu viết gọn chỉ trong một dòng gọi là Lít Com-pờ-ri-hen-sừn!",
    analogy: "Hãy tưởng tượng bạn cần đổi 4 chữ cái T-r-ă-m sang 4 con số. Cách 1 (Dòng 2-3) là để sẵn một cái khay rỗng rồi nhặt từng chữ đi tra sổ bỏ vào khay. Còn Cách 2 (Dòng 4 - List Comprehension) là đặt cả dây chuyền tự động nằm gọn ngay bên trong chiếc khay [ ]!",
    lines: [
      {
        exp: "Ở dòng số 1: Ta chuẩn bị cuốn sổ từ điển stoi quy ước mã số cho 4 chữ cái: 'T' là 10, 'r' là 25, 'ă' là 31, và 'm' là 42.",
        spoken: "Ở dòng số một: Ta chuẩn bị cuốn sổ từ điển ét-ti-ô-ai quy ước mã số cho bốn chữ cái: Tê là mười, rờ là hai mươi lăm, á là ba mươi mốt, và mờ là bốn mươi hai.",
        simIn: "📥 Bảng quy ước 4 chữ cái T, r, ă, m",
        simOp: "📖 Tạo từ điển stoi trong bộ nhớ",
        simOut: "💾 stoi = {'T': 10, 'r': 25, 'ă': 31, 'm': 42}"
      },
      {
        exp: "Ở dòng số 2 (Cách viết thường - Bước A): Ta tạo một danh sách rỗng ma_so_1 = [] (chiếc khay trống chưa có ngăn nào) để chuẩn bị hứng các mã số.",
        spoken: "Ở dòng số hai, cách viết thường bước A: Ta tạo một danh sách rỗng mã số một bằng cặp ngoặc vuông trống, tức chiếc khay trống chưa có ngăn nào, để chuẩn bị hứng các mã số.",
        simIn: "📥 Cặp ngoặc vuông trống []",
        simOp: "🍱 Đặt khay rỗng ma_so_1 lên bàn",
        simOut: "💾 ma_so_1 = [] (đang rỗng)"
      },
      {
        exp: "Ở dòng số 3 (Cách viết thường - Bước B): Vòng lặp for c in \"Trăm\" bốc lần lượt từng chữ c ('T', 'r', 'ă', 'm'), tra sổ stoi[c] ra số 10, 25, 31, 42 rồi .append() nhét từng số vào khay ma_so_1.",
        spoken: "Ở dòng số ba, cách viết thường bước B: Vòng lặp pho xê in Trăm bốc lần lượt từng chữ xê là Tê, rờ, á, mờ, tra sổ ét-ti-ô-ai ra số mười, hai mươi lăm, ba mươi mốt, bốn mươi hai rồi ơ-pen nhét từng số vào khay mã số một.",
        simIn: "📥 Chuỗi 'Trăm' và khay ma_so_1",
        simOp: "🔁 V1: 'T'➔10 | V2: 'r'➔25 | V3: 'ă'➔31 | V4: 'm'➔42",
        simOut: "💾 ma_so_1 = [10, 25, 31, 42]"
      },
      {
        exp: "Sang dòng số 4 (Tuyệt chiêu List Comprehension): Thay vì viết 2 dòng như trên, bạn đặt lệnh [stoi[c] for c in \"Trăm\"] nằm gọn trong ngoặc vuông — máy tự duyệt từng chữ c, tra sổ và đóng thành danh sách ngay lập tức!",
        spoken: "Sang dòng số bốn, tuyệt chiêu Lít Com-pờ-ri-hen-sừn: Thay vì viết hai dòng như trên, bạn đặt lệnh ét-ti-ô-ai xê pho xê in Trăm nằm gọn trong ngoặc vuông, máy tự duyệt từng chữ xê, tra sổ và đóng thành danh sách ngay lập tức!",
        simIn: "📥 Biểu thức gộp [stoi[c] for c in 'Trăm']",
        simOp: "⚡ Duyệt c qua 'T','r','ă','m' ➔ tra stoi[c] ➔ đóng gói thành list",
        simOut: "💾 ma_so_2 = [10, 25, 31, 42] (Chỉ tốn đúng 1 dòng!)"
      },
      {
        exp: "Và ở dòng số 5: Lệnh print in kết quả của cả hai cách ra màn hình — cả ma_so_1 và ma_so_2 đều ra dãy số [10, 25, 31, 42] giống hệt nhau 100%!",
        spoken: "Và ở dòng số năm: Lệnh pờ-rin in kết quả của cả hai cách ra màn hình, cả mã số một và mã số hai đều ra dãy số mười, hai mươi lăm, ba mươi mốt, bốn mươi hai giống hệt nhau một trăm phần trăm!",
        simIn: "📥 Hộp ma_so_1 và hộp ma_so_2",
        simOp: "🖨️ So sánh và hiển thị cả 2 danh sách lên màn hình",
        simOut: "🖥️ [10, 25, 31, 42] == [10, 25, 31, 42]"
      }
    ]
  },

  "01_14": {
    introText: "Bây giờ chúng ta hãy biến cách đếm chữ bằng tay vừa rồi thành một cỗ máy Hàm (def) tự động đếm tần suất chữ cái cho bất kỳ câu thơ nào trong bài code số 5 nhé!",
    introSpoken: "Bây giờ chúng ta hãy biến cách đếm chữ bằng tay vừa rồi thành một cỗ máy Hàm đép tự động đếm tần suất chữ cái cho bất kỳ câu thơ nào trong bài cốt số năm nhé!",
    analogy: "Hãy hình dung hàm dem_chu(van_ban) là một nhân viên kiểm phiếu tự động: Bạn đưa vào câu 'Trăm năm', nhân viên mở cuốn sổ trống bang_dem, đọc từng chữ từ trái qua phải: chữ nào mới gặp lần đầu thì ghi số 1, chữ nào đã có trong sổ thì gạch số cũ cộng thêm 1!",
    lines: [
      {
        exp: "Ở dòng số 1: Từ khóa def (define) dùng để chế tạo một cỗ máy hàm tên là dem_chu, có cửa nhận nguyên liệu đầu vào đặt tên là van_ban.",
        spoken: "Ở dòng số một: Từ khóa đép dùng để chế tạo một cỗ máy hàm tên là đếm chữ, có cửa nhận nguyên liệu đầu vào đặt tên là văn bản.",
        simIn: "📥 Khai báo khuôn máy def dem_chu(van_ban):",
        simOp: "⚙️ Tạo cỗ máy tên 'dem_chu' chờ nhận chuỗi van_ban",
        simOut: "✅ Đã đăng ký hàm dem_chu vào bộ nhớ"
      },
      {
        exp: "Ở dòng số 2: Bên trong hàm (thụt lề 4 dấu cách), máy mở một cuốn sổ từ điển trống không bang_dem = {} để chuẩn bị ghi chép số lần xuất hiện của từng chữ.",
        spoken: "Ở dòng số hai: Bên trong hàm, thụt lề bốn dấu cách, máy mở một cuốn sổ từ điển trống không bảng đếm bằng cặp ngoặc nhọn rỗng để chuẩn bị ghi chép số lần xuất hiện của từng chữ.",
        simIn: "📥 Cặp ngoặc nhọn rỗng {}",
        simOp: "📖 Mở cuốn sổ kiểm phiếu mới tinh chưa có chữ nào",
        simOut: "💾 bang_dem = {}"
      },
      {
        exp: "Ở dòng số 3: Vòng lặp for ch in van_ban: tự động bốc lần lượt từng ký tự (đặt tên tạm là ch) từ đầu đến cuối chuỗi van_ban để kiểm phiếu.",
        spoken: "Ở dòng số ba: Vòng lặp pho xê-hát in văn bản tự động bốc lần lượt từng ký tự, đặt tên tạm là xê-hát, từ đầu đến cuối chuỗi văn bản để kiểm phiếu.",
        simIn: "📥 Nếu van_ban = 'Trăm năm' (8 ký tự)",
        simOp: "🔁 Bốc lần lượt ch = 'T' ➔ 'r' ➔ 'ă' ➔ 'm' ➔ ' ' ➔ 'n' ➔ 'ă' ➔ 'm'",
        simOut: "⚡ Chuyển từng ký tự ch xuống Dòng 4 để ghi sổ"
      },
      {
        exp: "Ở dòng số 4: Máy kiểm tra điều kiện if ch in bang_dem: nếu chữ ch ĐÃ CÓ trong sổ thì lấy số cũ cộng thêm 1 (như chữ 'ă' và 'm' gặp lần 2 sẽ tăng từ 1 lên 2); ngược lại (else) nếu CHƯA CÓ thì ghi mới bằng 1!",
        spoken: "Ở dòng số bốn: Máy kiểm tra điều kiện íp xê-hát in bảng đếm: nếu chữ xê-hát đã có trong sổ thì lấy số cũ cộng thêm một, như chữ á và chữ mờ gặp lần hai sẽ tăng từ một lên hai; ngược lại eo-xờ nếu chưa có thì ghi mới bằng một!",
        simIn: "📥 Từng chữ ch đi vào kiểm tra",
        simOp: "⚖️ 'T','r',' ','n' xuất hiện 1 lần ➔ ghi 1 | 'ă','m' lặp lần 2 ➔ 1+1 = 2",
        simOut: "💾 bang_dem = {'T':1, 'r':1, 'ă':2, 'm':2, ' ':1, 'n':1}"
      },
      {
        exp: "Ở dòng số 5: Khi đã duyệt hết mọi chữ cái, lệnh return bang_dem đẩy cuốn sổ thống kê hoàn chỉnh ra ở vòi đầu ra của hàm.",
        spoken: "Ở dòng số năm: Khi đã duyệt hết mọi chữ cái, lệnh ri-tơn bảng đếm đẩy cuốn sổ thống kê hoàn chỉnh ra ở vòi đầu ra của hàm.",
        simIn: "📥 Cuốn sổ bang_dem đã kiểm phiếu xong",
        simOp: "📤 Lệnh return trả kết quả từ trong hàm ra ngoài",
        simOut: "✅ Trả về từ điển 6 ký tự kèm số lần xuất hiện"
      },
      {
        exp: "Cuối cùng ở dòng số 6: Ta bấm nút chạy cỗ máy bằng lệnh dem_chu(\"Trăm năm\") và dùng print(...) in kết quả kiểm phiếu ra màn hình!",
        spoken: "Cuối cùng ở dòng số sáu: Ta bấm nút chạy cỗ máy bằng lệnh đếm chữ Trăm năm và dùng pờ-rin in kết quả kiểm phiếu ra màn hình!",
        simIn: "📥 Gọi hàm dem_chu(\"Trăm năm\")",
        simOp: "🖨️ Chạy hàm với đầu vào 'Trăm năm' rồi in kết quả trả về",
        simOut: "🖥️ {'T': 1, 'r': 1, 'ă': 2, 'm': 2, ' ': 1, 'n': 1}"
      }
    ]
  },

  "01_15": {
    introText: "Ở bài code số 6 này, chúng ta cùng ghép đủ cả 6 viên gạch Python vừa học để tự tay chế tạo bộ mã hóa biến chữ thơ Kiều thành con số!",
    introSpoken: "Ở bài cốt số sáu này, chúng ta cùng ghép đủ cả sáu viên gạch Pai-thơn vừa học để tự tay chế tạo bộ mã hóa biến chữ thơ Kiều thành con số!",
    analogy: "Đây chính là mô hình thu nhỏ của bộ Tokenizer trong ChatGPT: Cuốn sổ bang_so là bảng mã, còn hàm ma_hoa(tu) là chiếc máy quét tự động biến bất kỳ từ tiếng Việt nào thành một dãy mã số để đưa vào mạng AI!",
    lines: [
      {
        exp: "Ở dòng số 1 (Viên gạch Biến + Từ điển): Ta tạo cuốn sổ từ điển bang_so quy ước chữ 'T' là số 1, chữ 'r' là số 2, chữ 'ă' là số 3 và chữ 'm' là số 4.",
        spoken: "Ở dòng số một, Viên gạch Biến và Từ điển: Ta tạo cuốn sổ từ điển bảng số quy ước chữ Tê là số một, chữ rờ là số hai, chữ á là số ba và chữ mờ là số bốn.",
        simIn: "📥 4 cặp chữ cái và mã số",
        simOp: "📖 Lưu bảng ánh xạ Chữ ➔ Số vào biến bang_so",
        simOut: "💾 bang_so = {'T': 1, 'r': 2, 'ă': 3, 'm': 4}"
      },
      {
        exp: "Ở dòng số 2 (Viên gạch Hàm def): Ta khai báo hàm ma_hoa nhận đầu vào là một chuỗi từ vựng đặt tên là tu.",
        spoken: "Ở dòng số hai, Viên gạch Hàm đép: Ta khai báo hàm mã hóa nhận đầu vào là một chuỗi từ vựng đặt tên là từ.",
        simIn: "📥 Khai báo def ma_hoa(tu):",
        simOp: "⚙️ Mở khung định nghĩa hàm mã hóa văn bản",
        simOut: "✅ Hàm ma_hoa(tu) sẵn sàng"
      },
      {
        exp: "Ở dòng số 3 (Viên gạch Danh sách + Vòng lặp + return): Duyệt từng chữ ch trong tu, tra sổ bang_so[ch] lấy mã số, đóng vào danh sách [ ] rồi return trả kết quả ra ngoài chỉ trong 1 dòng!",
        spoken: "Ở dòng số ba, Viên gạch Danh sách, Vòng lặp và ri-tơn: Duyệt từng chữ xê-hát trong từ, tra sổ bảng số lấy mã số, đóng vào danh sách ngoặc vuông rồi ri-tơn trả kết quả ra ngoài chỉ trong một dòng!",
        simIn: "📥 Giả sử tu = \"Trăm\"",
        simOp: "🔄 'T'➔1, 'r'➔2, 'ă'➔3, 'm'➔4 ➔ đóng gói thành [1, 2, 3, 4]",
        simOut: "📤 Trả về danh sách [1, 2, 3, 4]"
      },
      {
        exp: "Ở dòng số 4 (Viên gạch Chuỗi): Ta truyền chuỗi chữ \"Trăm\" vào chạy hàm ma_hoa(\"Trăm\") và cất dãy số thu được vào chiếc hộp ket_qua.",
        spoken: "Ở dòng số bốn, Viên gạch Chuỗi: Ta truyền chuỗi chữ Trăm vào chạy hàm mã hóa Trăm và cất dãy số thu được vào chiếc hộp kết quả.",
        simIn: "📥 Chuỗi đầu vào \"Trăm\"",
        simOp: "⚡ Gọi hàm ma_hoa('Trăm') ➔ nhận về [1, 2, 3, 4] cất vào ket_qua",
        simOut: "💾 ket_qua = [1, 2, 3, 4]"
      },
      {
        exp: "Và ở dòng số 5: Dùng f-string và lệnh print để in câu thông báo kèm dãy số [1, 2, 3, 4] trong hộp ket_qua lên màn hình!",
        spoken: "Và ở dòng số năm: Dùng ép sờ-trinh và lệnh pờ-rin để in câu thông báo kèm dãy số một, hai, ba, bốn trong hộp kết quả lên màn hình!",
        simIn: "📥 Hộp ket_qua = [1, 2, 3, 4]",
        simOp: "🖨️ Điền {ket_qua} vào f-string rồi in ra màn hình",
        simOut: "🖥️ Chữ 'Trăm' đổi thành số: [1, 2, 3, 4]"
      }
    ]
  },

  "02_5": {
    introText: "Hãy cùng mình giải phẫu 5 dòng code đọc toàn bộ tác phẩm Truyện Kiều từ file văn bản và chuẩn hóa dấu tiếng Việt NFC trong bài thực hành số 1 của Bài 02 nhé!",
    introSpoken: "Hãy cùng mình giải phẫu năm dòng cốt đọc toàn bộ tác phẩm Truyện Kiều từ phai văn bản và chuẩn hóa dấu tiếng Việt En-Ép-Xi trong bài thực hành số một của Bài không hai nhé!",
    analogy: "Khi đọc sách tiếng Việt trên máy tính, đôi khi chữ 'ă' hoặc 'ệ' bị tách rời thành 2 mảnh (chữ gốc + dấu rời). Ba dòng code đầu tiên giống như chiếc máy là hơi nước: đọc toàn bộ cuốn sách Truyện Kiều vào bộ nhớ rồi ép phẳng mọi chữ có dấu về chuẩn NFC (đúng 1 ký tự duy nhất)!",
    lines: [
      {
        exp: "Ở dòng số 1: Lệnh import unicodedata nạp bộ công cụ xử lý bảng mã chữ viết quốc tế Unicode có sẵn trong Python.",
        spoken: "Ở dòng số một: Lệnh im-pọt iu-ni-cốt-đa-ta nạp bộ công cụ xử lý bảng mã chữ viết quốc tế Iu-ni-cốt có sẵn trong Pai-thơn.",
        simIn: "📥 Thư viện chuẩn của Python",
        simOp: "🧰 Nạp mô-đun unicodedata vào bộ nhớ RAM",
        simOut: "✅ Công cụ chuẩn hóa chữ tiếng Việt sẵn sàng"
      },
      {
        exp: "Ở dòng số 2: Hàm open(..., encoding=\"utf-8\") mở file truyen_kieu.txt theo chuẩn tiếng Việt UTF-8, và lệnh .read() đọc một mạch toàn bộ hơn một trăm nghìn chữ cất vào hộp raw_text.",
        spoken: "Ở dòng số hai: Hàm ô-pừn với bảng mã u-tê-ép tám mở phai truyện kiều chấm tê-ích-tê theo chuẩn tiếng Việt, và lệnh chấm rít đọc một mạch toàn bộ hơn một trăm nghìn chữ cất vào hộp ro tếch.",
        simIn: "📥 File 'truyen_kieu.txt' trên ổ đĩa",
        simOp: "📖 Mở file chế độ UTF-8 ➔ Đọc toàn bộ 3.254 câu thơ vào RAM",
        simOut: "💾 raw_text chứa 103.920 ký tự thô"
      },
      {
        exp: "Ở dòng số 3: Đây là bước sống còn với tiếng Việt! Hàm unicodedata.normalize(\"NFC\", raw_text) gộp mọi chữ cái và dấu thanh bị rời về dạng dựng sẵn NFC đồng nhất 100%, lưu vào biến text.",
        spoken: "Ở dòng số ba: Đây là bước sống còn với tiếng Việt! Hàm iu-ni-cốt-đa-ta chấm no-mô-lai En-Ép-Xi gộp mọi chữ cái và dấu thanh bị rời về dạng dựng sẵn En-Ép-Xi đồng nhất một trăm phần trăm, lưu vào biến tếch.",
        simIn: "📥 Văn bản thô raw_text",
        simOp: "🛠️ Chuẩn hóa NFC: ép mọi chữ có dấu (như 'ă', 'ệ') thành đúng 1 ký tự đơn",
        simOut: "💾 text đã chuẩn hóa NFC sạch sẽ 100%"
      },
      {
        exp: "Ở dòng số 4: Lệnh print(\"Tổng số ký tự:\", len(text)) dùng hàm len đếm tổng số toa tàu ký tự trong toàn bộ Truyện Kiều và in ra con số 103920 ký tự.",
        spoken: "Ở dòng số bốn: Lệnh pờ-rin tổng số ký tự phẩy len của tếch dùng hàm len đếm tổng số toa tàu ký tự trong toàn bộ Truyện Kiều và in ra con số một trăm linh ba nghìn chín trăm hai mươi ký tự.",
        simIn: "📥 Chuỗi text toàn bộ Truyện Kiều",
        simOp: "🔢 Hàm len(text) đếm từ ký tự đầu đến ký tự cuối",
        simOut: "🖥️ Tổng số ký tự: 103920"
      },
      {
        exp: "Và ở dòng số 5: Cú pháp cắt lát text[:56] trích ra 56 ký tự đầu tiên của tác phẩm để in thử hai câu thơ lục bát mở đầu quen thuộc lên màn hình!",
        spoken: "Và ở dòng số năm: Cú pháp cắt lát tếch hai chấm năm mươi sáu trích ra năm mươi sáu ký tự đầu tiên của tác phẩm để in thử hai câu thơ lục bát mở đầu quen thuộc lên màn hình!",
        simIn: "📥 Chuỗi text, cắt đoạn [:56]",
        simOp: "✂️ Lấy 56 ký tự đầu tiên (từ vị trí 0 đến 55) in ra màn hình",
        simOut: "🖥️ Trăm năm trong cõi người ta, Chữ tài chữ mệnh..."
      }
    ]
  },

  "02_7": {
    introText: "Bây giờ hãy xem Python tự động quét qua 103.920 ký tự Truyện Kiều để lập ra bộ từ điển 126 ký tự cùng hai cuốn sổ tra cứu stoi và itos chỉ trong nháy mắt!",
    introSpoken: "Bây giờ hãy xem Pai-thơn tự động quét qua một trăm linh ba nghìn chín trăm hai mươi ký tự Truyện Kiều để lập ra bộ từ điển một trăm hai mươi sáu ký tự cùng hai cuốn sổ tra cứu ét-ti-ô-ai và ai-ti-ô-ét chỉ trong nháy mắt!",
    analogy: "Hãy tưởng tượng bạn đổ 103.920 chữ cái trong Truyện Kiều qua một chiếc rổ lọc trùng lặp tên là set(): chữ nào xuất hiện hàng nghìn lần cũng chỉ giữ lại 1 đại diện duy nhất. Sau đó sorted() xếp chúng ngay ngắn theo thứ tự bảng chữ cái rồi enumerate() dán nhãn số thứ tự từ 0 đến 125!",
    lines: [
      {
        exp: "Ở dòng số 1: Hàm set(text) lọc bỏ toàn bộ các ký tự trùng nhau trong 103.920 ký tự, rồi hàm sorted(...) sắp xếp các ký tự độc nhất đó theo thứ tự chuẩn và cất vào danh sách chars.",
        spoken: "Ở dòng số một: Hàm sét của tếch lọc bỏ toàn bộ các ký tự trùng nhau trong một trăm linh ba nghìn chín trăm hai mươi ký tự, rồi hàm sọt-tựt sắp xếp các ký tự độc nhất đó theo thứ tự chuẩn và cất vào danh sách cha.",
        simIn: "📥 103.920 ký tự của biến text",
        simOp: "🧹 set() lọc trùng còn 126 ký tự ➔ sorted() xếp thứ tự từ '\\n', ' ', '!'... đến 'ỹ'",
        simOut: "💾 chars = ['\\n', ' ', '!', ',', ..., 'ỷ', 'ỹ'] (126 ký tự)"
      },
      {
        exp: "Ở dòng số 2: Hàm len(chars) đếm số lượng phần tử trong danh sách chars, cho ta biết kích thước bộ từ điển vocab_size của Truyện Kiều có đúng 126 ký tự khác nhau.",
        spoken: "Ở dòng số hai: Hàm len của cha đếm số lượng phần tử trong danh sách cha, cho ta biết kích thước bộ từ điển vô-cáp sai của Truyện Kiều có đúng một trăm hai mươi sáu ký tự khác nhau.",
        simIn: "📥 Danh sách chars",
        simOp: "🔢 Đếm tổng số ký tự độc nhất trong bộ từ điển",
        simOut: "💾 vocab_size = 126"
      },
      {
        exp: "Ở dòng số 3: Hàm enumerate(chars) đi qua danh sách chars và phát cho mỗi ký tự ch một số thứ tự i (từ 0 đến 125) để tạo cuốn sổ chiều thuận stoi (Chữ sang Số).",
        spoken: "Ở dòng số ba: Hàm i-niu-mơ-rết của cha đi qua danh sách cha và phát cho mỗi ký tự xê-hát một số thứ tự i từ không đến một trăm hai mươi lăm để tạo cuốn sổ chiều thuận ét-ti-ô-ai, tức Chữ sang Số.",
        simIn: "📥 Danh sách 126 ký tự chars",
        simOp: "🏷️ Đánh số: (0,'\\n'), (1,' ')...(24,'T')...(75,'ă') ➔ Đóng thành sổ {ch: i}",
        simOut: "💾 stoi = {'\\n':0, ' ':1, ..., 'T':24, ..., 'ă':75, ...}"
      },
      {
        exp: "Ở dòng số 4: Đảo ngược vị trí thành {i: ch}, ta thu được cuốn sổ chiều ngược itos (Số sang Chữ) để sau này máy đoán ra số mấy thì ta dịch ngược về chữ tiếng Việt tương ứng.",
        spoken: "Ở dòng số bốn: Đảo ngược vị trí thành i hai chấm xê-hát, ta thu được cuốn sổ chiều ngược ai-ti-ô-ét, tức Số sang Chữ, để sau này máy đoán ra số mấy thì ta dịch ngược về chữ tiếng Việt tương ứng.",
        simIn: "📥 Các cặp (số thứ tự i, ký tự ch)",
        simOp: "🔄 Đảo chiều khóa-giá trị thành {i: ch} (Số ➔ Chữ)",
        simOut: "💾 itos = {0:'\\n', 1:' ', ..., 24:'T', ..., 75:'ă', ...}"
      },
      {
        exp: "Cuối cùng ở dòng số 5: Lệnh print in ra tổng số token là 126, đồng thời tra thử sổ stoi để thấy chữ 'T' hoa mang mã số 24 và chữ 'ă' mang mã số 75!",
        spoken: "Cuối cùng ở dòng số năm: Lệnh pờ-rin in ra tổng số tô-kừn là một trăm hai mươi sáu, đồng thời tra thử sổ ét-ti-ô-ai để thấy chữ Tê hoa mang mã số hai mươi tư và chữ á mang mã số bảy mươi lăm!",
        simIn: "📥 vocab_size, stoi['T'], stoi['ă']",
        simOp: "🖨️ Tra sổ lấy mã của 'T' (24) và 'ă' (75) rồi in lên màn hình",
        simOut: "🖥️ Số token: 126 | Mã chữ T: 24 | Mã chữ ă: 75"
      }
    ]
  },

  "02_9": {
    introText: "Ở bài thực hành code số 3, chúng ta đóng gói hai cuốn sổ stoi và itos vừa tạo thành hai cỗ máy hàm hoàn chỉnh là encode (Mã hóa) và decode (Giải mã)!",
    introSpoken: "Ở bài thực hành cốt số ba, chúng ta đóng gói hai cuốn sổ ét-ti-ô-ai và ai-ti-ô-ét vừa tạo thành hai cỗ máy hàm hoàn chỉnh là en-cốt, tức Mã hóa, và đi-cốt, tức Giải mã!",
    analogy: "Hàm encode(s) là nhân viên điện tín dịch câu thơ tiếng Việt sang dãy mã số để gửi vào mạng nơ-ron. Ngược lại, hàm decode(ids) là nhân viên nhận điện tín dịch dãy mã số do AI sinh ra trở lại thành câu thơ tiếng Việt cho bạn đọc!",
    lines: [
      {
        exp: "Ở dòng số 1: Từ khóa def khai báo hàm encode nhận đầu vào là một chuỗi văn bản tiếng Việt bất kỳ đặt tên là s.",
        spoken: "Ở dòng số một: Từ khóa đép khai báo hàm en-cốt nhận đầu vào là một chuỗi văn bản tiếng Việt bất kỳ đặt tên là ét.",
        simIn: "📥 Khai báo hàm def encode(s):",
        simOp: "⚙️ Mở khung cỗ máy dịch Chữ ➔ Dãy số",
        simOut: "✅ Đầu vào chờ nhận: chuỗi văn bản s"
      },
      {
        exp: "Ở dòng số 2: Bên trong hàm encode, lệnh [stoi[c] for c in s] tự động bốc từng ký tự c trong chuỗi s, tra sổ stoi lấy mã số rồi trả về danh sách các con số nguyên.",
        spoken: "Ở dòng số hai: Bên trong hàm en-cốt, lệnh ét-ti-ô-ai xê pho xê in ét tự động bốc từng ký tự xê trong chuỗi ét, tra sổ ét-ti-ô-ai lấy mã số rồi trả về danh sách các con số nguyên.",
        simIn: "📥 Giả sử s = 'Trăm'",
        simOp: "🔍 Tra sổ từng chữ: 'T'➔24, 'r'➔44, 'ă'➔75, 'm'➔39",
        simOut: "📤 Trả về danh sách [24, 44, 75, 39]"
      },
      {
        exp: "Ở dòng số 3: Tiếp theo, ta khai báo hàm giải mã decode nhận đầu vào là một danh sách các mã số nguyên đặt tên là ids.",
        spoken: "Ở dòng số ba: Tiếp theo, ta khai báo hàm giải mã đi-cốt nhận đầu vào là một danh sách các mã số nguyên đặt tên là ai-đi-ét.",
        simIn: "📥 Khai báo hàm def decode(ids):",
        simOp: "⚙️ Mở khung cỗ máy dịch ngược Dãy số ➔ Chữ",
        simOut: "✅ Đầu vào chờ nhận: danh sách mã số ids"
      },
      {
        exp: "Ở dòng số 4: Trong hàm decode, máy tra sổ itos[i] cho từng con số i để lấy lại các chữ cái rời, rồi dùng lệnh \"\".join(...) dán liền các chữ cái đó lại thành chuỗi văn bản hoàn chỉnh.",
        spoken: "Ở dòng số bốn: Trong hàm đi-cốt, máy tra sổ ai-ti-ô-ét cho từng con số i để lấy lại các chữ cái rời, rồi dùng lệnh chấm gioin dán liền các chữ cái đó lại thành chuỗi văn bản hoàn chỉnh.",
        simIn: "📥 Giả sử ids = [24, 44, 75, 39]",
        simOp: "🔗 Tra itos ra ['T','r','ă','m'] ➔ dùng ''.join() dán liền không kẽ hở",
        simOut: "📤 Trả về chuỗi 'Trăm'"
      },
      {
        exp: "Ở dòng số 5: Ta thử nghiệm ngay bằng cách gọi encode(\"Trăm năm\") để đổi 8 ký tự (kể cả dấu cách) thành dãy 8 con số và cất vào hộp ma_so.",
        spoken: "Ở dòng số năm: Ta thử nghiệm ngay bằng cách gọi en-cốt Trăm năm để đổi tám ký tự, kể cả dấu cách, thành dãy tám con số và cất vào hộp mã số.",
        simIn: "📥 Chuỗi thử nghiệm \"Trăm năm\"",
        simOp: "⚡ Chạy encode('Trăm năm') qua sổ stoi",
        simOut: "💾 ma_so = [24, 44, 75, 39, 1, 40, 75, 39]"
      },
      {
        exp: "Và ở dòng số 6: Ta in dãy ma_so kèm kết quả giải mã ngược decode(ma_so) ra màn hình — chữ 'Trăm năm' được khôi phục nguyên vẹn 100% không sai một dấu!",
        spoken: "Và ở dòng số sáu: Ta in dãy mã số kèm kết quả giải mã ngược đi-cốt của mã số ra màn hình, chữ Trăm năm được khôi phục nguyên vẹn một trăm phần trăm không sai một dấu!",
        simIn: "📥 Dãy số ma_so = [24, 44, 75, 39, 1, 40, 75, 39]",
        simOp: "🖨️ Chạy decode(ma_so) khôi phục lại câu chữ rồi in ra màn hình",
        simOut: "🖥️ [24, 44, 75, 39, 1, 40, 75, 39] -> Trăm năm"
      }
    ]
  },

  "02_13": {
    introText: "Chúng ta cùng giải phẫu 5 dòng code đóng gói toàn bộ Truyện Kiều vào khay số siêu tốc Tensor của PyTorch và chia thành 2 phần: 90% để học, 10% để thi thử nhé!",
    introSpoken: "Chúng ta cùng giải phẫu năm dòng cốt đóng gói toàn bộ Truyện Kiều vào khay số siêu tốc Ten-xơ của Pai-tót và chia thành hai phần: chín mươi phần trăm để học, mười phần trăm để thi thử nhé!",
    analogy: "Tại sao phải chia 90% / 10%? Giống như ôn thi đại học: nếu thầy giáo đưa cả 100% ngân hàng câu hỏi cho học sinh học trước, học sinh sẽ học thuộc lòng đáp án (Học vẹt / Overfitting). Vì vậy ta chỉ cho máy học 90% đầu cuốn Truyện Kiều (train_data) và cất kín 10% cuối (val_data) làm đề thi thử!",
    lines: [
      {
        exp: "Ở dòng số 1: Lệnh import torch nạp thư viện PyTorch để chúng ta sử dụng cấu trúc mảng số siêu tốc Tensor.",
        spoken: "Ở dòng số một: Lệnh im-pọt tót nạp thư viện Pai-tót để chúng ta sử dụng cấu trúc mảng số siêu tốc Ten-xơ.",
        simIn: "📥 Kho công cụ PyTorch",
        simOp: "🧰 Nạp thư viện torch vào bộ nhớ",
        simOut: "✅ Sẵn sàng tạo Tensor"
      },
      {
        exp: "Ở dòng số 2: Máy gọi encode(text) đổi toàn bộ 103.920 ký tự Truyện Kiều thành danh sách số, rồi dùng torch.tensor(..., dtype=torch.long) đóng gói thành một khay số nguyên 64-bit lưu vào biến data.",
        spoken: "Ở dòng số hai: Máy gọi en-cốt của tếch đổi toàn bộ một trăm linh ba nghìn chín trăm hai mươi ký tự Truyện Kiều thành danh sách số, rồi dùng tót chấm ten-xơ kiểu số nguyên long đóng gói thành một khay số lưu vào biến đa-ta.",
        simIn: "📥 103.920 ký tự văn bản Truyện Kiều",
        simOp: "🚀 encode() đổi ra số ➔ đóng gói vào torch.tensor kiểu số nguyên (long)",
        simOut: "💾 data = tensor([38, 61, 78, 56, 1, ...]) (dài 103.920 số)"
      },
      {
        exp: "Ở dòng số 3: Ta lấy tổng độ dài len(data) nhân với 0.9 (tức 90%) rồi dùng hàm int(...) làm tròn thành số nguyên, tìm được vạch cắt tại vị trí n = 93528.",
        spoken: "Ở dòng số ba: Ta lấy tổng độ dài len của đa-ta nhân với không phẩy chín, tức chín mươi phần trăm, rồi dùng hàm in làm tròn thành số nguyên, tìm được vạch cắt tại vị trí nờ bằng chín mươi ba nghìn năm trăm hai mươi tám.",
        simIn: "📥 Tổng độ dài 103.920 × 0.9",
        simOp: "🧮 Tính mốc cắt 90%: int(103920 * 0.9) = 93528",
        simOut: "💾 n = 93528"
      },
      {
        exp: "Ở dòng số 4: Cú pháp cắt lát data[:n] lấy từ đầu đến vị trí 93528 (90% đầu tác phẩm) cất vào biến train_data làm sách giáo khoa cho mô hình học.",
        spoken: "Ở dòng số bốn: Cú pháp cắt lát đa-ta hai chấm nờ lấy từ đầu đến vị trí chín mươi ba nghìn năm trăm hai mươi tám, tức chín mươi phần trăm đầu tác phẩm, cất vào biến trên đa-ta làm sách giáo khoa cho mô hình học.",
        simIn: "📥 Khay data (103.920 số), cắt từ đầu đến n",
        simOp: "✂️ Lấy 93.528 con số đầu tiên làm tập huấn luyện",
        simOut: "💾 train_data có 93.528 token (90%)"
      },
      {
        exp: "Và ở dòng số 5: Cú pháp data[n:] lấy phần còn lại từ vị trí n đến hết (10.392 con số cuối) cất vào val_data làm đề thi kín, rồi in kích thước cả hai tập ra màn hình!",
        spoken: "Và ở dòng số năm: Cú pháp đa-ta từ nờ hai chấm lấy phần còn lại từ vị trí nờ đến hết, mười nghìn ba trăm chín mươi hai con số cuối, cất vào van đa-ta làm đề thi kín, rồi in kích thước cả hai tập ra màn hình!",
        simIn: "📥 Khay data, cắt từ vị trí n đến cuối",
        simOp: "✂️ Lấy 10.392 con số cuối làm đề thi thử và in thống kê",
        simOut: "🖥️ Train: 93528 | Val: 10392"
      }
    ]
  },

  "02_16": {
    introText: "Hãy nhìn vào bài thực hành code số 5 của Bài 02 để thấy cách một đoạn văn bản dài đúng 8 chữ lại chứa đựng tới 8 bài tập đoán chữ nối tiếp nhau cho AI học!",
    introSpoken: "Hãy nhìn vào bài thực hành cốt số năm của Bài không hai để thấy cách một đoạn văn bản dài đúng tám chữ lại chứa đựng tới tám bài tập đoán chữ nối tiếp nhau cho Ây-Ai học!",
    analogy: "Khi bạn cắt một đoạn 8 ký tự làm đề bài x ('Trăm năm'), đáp án y chính là đoạn 8 ký tự dịch sang phải đúng 1 bước ('răm năm '). Nhờ vậy, chỉ với 1 đoạn cắt duy nhất, máy học được liền lúc 8 tình huống: nhìn 1 chữ đoán chữ thứ 2, nhìn 2 chữ đoán chữ thứ 3... cho đến nhìn 8 chữ đoán chữ thứ 9!",
    lines: [
      {
        exp: "Ở dòng số 1: Ta đặt kích thước cửa sổ ngữ cảnh tối đa block_size = 8, nghĩa là mỗi lần mô hình nhìn tối đa 8 ký tự liên tiếp để đoán ký tự tiếp theo.",
        spoken: "Ở dòng số một: Ta đặt kích thước cửa sổ ngữ cảnh tối đa bờ-lốc sai bằng tám, nghĩa là mỗi lần mô hình nhìn tối đa tám ký tự liên tiếp để đoán ký tự tiếp theo.",
        simIn: "📥 Số nguyên 8",
        simOp: "📏 Thiết lập độ rộng cửa sổ nhìn (context length) = 8 ký tự",
        simOut: "💾 block_size = 8"
      },
      {
        exp: "Ở dòng số 2: Đề bài x cắt 8 con số đầu tiên từ vị trí 0 đến trước vị trí 8 của train_data, tương ứng với 8 ký tự của cụm 'Trăm năm'.",
        spoken: "Ở dòng số hai: Đề bài ích cắt tám con số đầu tiên từ vị trí không đến trước vị trí tám của trên đa-ta, tương ứng với tám ký tự của cụm Trăm năm.",
        simIn: "📥 train_data[0 : 8]",
        simOp: "✂️ Cắt 8 mã số đầu tiên làm chuỗi đề bài x",
        simOut: "💾 x = [24, 44, 75, 39, 1, 40, 75, 39] ('Trăm năm')"
      },
      {
        exp: "Ở dòng số 3: Đáp án y cắt 8 con số dịch sang phải đúng 1 vị trí (từ vị trí 1 đến vị trí 8), tương ứng với cụm 'răm năm ' để làm mục tiêu cần đoán tại mỗi bước.",
        spoken: "Ở dòng số ba: Đáp án y dài cắt tám con số dịch sang phải đúng một vị trí, từ vị trí một đến vị trí tám, tương ứng với cụm răm năm cách, để làm mục tiêu cần đoán tại mỗi bước.",
        simIn: "📥 train_data[1 : 9] (dịch phải 1 ô so với x)",
        simOp: "✂️ Cắt 8 mã số kế tiếp làm đáp án y",
        simOut: "💾 y = [44, 75, 39, 1, 40, 75, 39, 1] ('răm năm ')"
      },
      {
        exp: "Ở dòng số 4: Vòng lặp for t in range(block_size): cho biến thời gian t chạy lần lượt qua 8 mốc: từ t = 0 (nhìn 1 chữ) đến t = 7 (nhìn đủ 8 chữ).",
        spoken: "Ở dòng số bốn: Vòng lặp pho tê in rên bờ-lốc sai cho biến thời gian tê chạy lần lượt qua tám mốc: từ tê bằng không, nhìn một chữ, đến tê bằng bảy, nhìn đủ tám chữ.",
        simIn: "📥 range(8) tạo các bước t = 0, 1, 2, 3, 4, 5, 6, 7",
        simOp: "🔁 Mở dần cửa sổ ngữ cảnh từ 1 chữ lên 2 chữ, 3 chữ... 8 chữ",
        simOut: "⚡ Chạy 8 lượt in đề bài và đáp án ở Dòng 5"
      },
      {
        exp: "Và ở dòng số 5: Tại mỗi bước t, máy lấy các chữ từ đầu đến vị trí t là x[:t+1] làm đề bài, và chữ đúng cần đoán ngay sau đó chính là con số y[t]!",
        spoken: "Và ở dòng số năm: Tại mỗi bước tê, máy lấy các chữ từ đầu đến vị trí tê là ích từ đầu đến tê cộng một làm đề bài, và chữ đúng cần đoán ngay sau đó chính là con số y tại vị trí tê!",
        simIn: "📥 Ngữ cảnh x[:t+1] và mục tiêu y[t]",
        simOp: "🖨️ t=0: nhìn [24] ('T') đoán 44 ('r') ... t=3: nhìn [24,44,75,39] ('Trăm') đoán 1 (' ')",
        simOut: "🖥️ In ra trọn bộ 8 bài tập đoán chữ liên hoàn!"
      }
    ]
  },

  "03_5": {
    introText: "Bây giờ chúng ta cùng giải phẫu 4 dòng lệnh PyTorch tạo ra bảng đếm Bigram N kích thước 126 nhân 126 và tự động kiểm phiếu mọi cặp chữ liền nhau trong Truyện Kiều nhé!",
    introSpoken: "Bây giờ chúng ta cùng giải phẫu bốn dòng lệnh Pai-tót tạo ra bảng đếm Bai-gờ-ram Nờ kích thước một trăm hai mươi sáu nhân một trăm hai mươi sáu và tự động kiểm phiếu mọi cặp chữ liền nhau trong Truyện Kiều nhé!",
    analogy: "Hãy tưởng tượng bảng N là một tờ giấy kẻ ô vuông khổng lồ gồm 126 hàng (chữ đứng trước) và 126 cột (chữ đứng ngay sau). Ban đầu mọi ô đều ghi số 0. Máy đọc dọc Truyện Kiều: cứ thấy chữ 't' đi liền với chữ 'h' là máy tìm đến hàng 't', cột 'h' rồi gạch thêm 1 gạch (+1)!",
    lines: [
      {
        exp: "Ở dòng số 1: Hàm torch.zeros((vocab_size, vocab_size), dtype=torch.int32) tạo ra một bảng vuông 126 hàng nhân 126 cột (tổng cộng 15.876 ô) chứa toàn số 0 nguyên để làm bảng kiểm phiếu.",
        spoken: "Ở dòng số một: Hàm tót chấm di-rô tạo ra một bảng vuông một trăm hai mươi sáu hàng nhân một trăm hai mươi sáu cột, tổng cộng mười lăm nghìn tám trăm bảy mươi sáu ô, chứa toàn số không nguyên để làm bảng kiểm phiếu.",
        simIn: "📥 Kích thước (126, 126), kiểu số nguyên int32",
        simOp: "🧱 Khởi tạo bảng vuông 126×126 với mọi ô ban đầu đều bằng 0",
        simOut: "💾 Bảng N kích thước (126, 126) toàn số 0"
      },
      {
        exp: "Ở dòng số 2: Ta ghép dãy chữ đứng trước train_data[:-1] với dãy chữ đứng ngay sau train_data[1:] bằng hàm zip(...), rồi dùng vòng lặp for lấy ra lần lượt từng cặp chữ liền kề (a, b).",
        spoken: "Ở dòng số hai: Ta ghép dãy chữ đứng trước với dãy chữ đứng ngay sau bằng hàm díp, rồi dùng vòng lặp pho lấy ra lần lượt từng cặp chữ liền kề a và bê.",
        simIn: "📥 Dãy trước 'Trăm...' và dãy sau 'răm ...'",
        simOp: "🤐 Hàm zip ghép từng đôi: Lượt 1 ('T','r') ➔ Lượt 2 ('r','ă') ➔ Lượt 3 ('ă','m')...",
        simOut: "⚡ Duyệt qua toàn bộ 93.527 cặp chữ liền kề (a, b)"
      },
      {
        exp: "Ở dòng số 3: Với mỗi cặp (a, b) bắt gặp, lệnh N[a, b] += 1 tìm đúng ô giao giữa hàng thứ a và cột thứ b trong bảng N rồi cộng thêm 1 phiếu bầu vào ô đó!",
        spoken: "Ở dòng số ba: Với mỗi cặp a và bê bắt gặp, lệnh Nờ hàng a cột bê cộng bằng một tìm đúng ô giao giữa hàng thứ a và cột thứ bê trong bảng Nờ rồi cộng thêm một phiếu bầu vào ô đó!",
        simIn: "📥 Cặp mã số (a, b) ở mỗi bước lặp",
        simOp: "➕ Tìm ô N[hàng a, cột b] ➔ lấy giá trị hiện tại + 1",
        simOut: "💾 Bảng N tích lũy toàn bộ số lần xuất hiện của mọi cặp chữ"
      },
      {
        exp: "Cuối cùng ở dòng số 4: Ta tra thử ô giao giữa hàng chữ 't' thường và cột chữ 'h' thường bằng N[stoi['t'], stoi['h']].item() — máy báo cặp 'th' xuất hiện tới 1.060 lần!",
        spoken: "Cuối cùng ở dòng số bốn: Ta tra thử ô giao giữa hàng chữ tờ thường và cột chữ hờ thường, máy báo cặp thờ xuất hiện tới một nghìn không trăm sáu mươi lần!",
        simIn: "📥 Hàng a = stoi['t'], Cột b = stoi['h']",
        simOp: "🔍 Mở ô giao giữa hàng 't' và cột 'h' trong bảng N lấy con số ra",
        simOut: "🖥️ Kết quả in ra: 1060 (cặp 'th' xuất hiện 1.060 lần trong train_data)"
      }
    ]
  },

  "03_8": {
    introText: "Trong PyTorch, việc quy đổi toàn bộ 126 hàng của bảng đếm N sang bảng tỷ lệ xác suất P được thực hiện gọn gàng chỉ trong 4 dòng code cực kỳ thanh lịch!",
    introSpoken: "Trong Pai-tót, việc quy đổi toàn bộ một trăm hai mươi sáu hàng của bảng đếm Nờ sang bảng tỷ lệ xác suất Pê được thực hiện gọn gàng chỉ trong bốn dòng cốt cực kỳ thanh lịch!",
    analogy: "Để đổi từ 'số phiếu đếm được' sang 'tỷ lệ phần trăm', ở mỗi hàng ngang ta chỉ cần lấy số phiếu của từng ô chia cho tổng số phiếu của cả hàng đó. Trước khi chia, ta cộng thêm 1 phiếu bảo hiểm (Làm mịn Laplace) vào mọi ô để không có cặp chữ nào bị 0% tuyệt đối!",
    lines: [
      {
        exp: "Ở dòng số 1: Ta lấy toàn bộ bảng đếm N cộng thêm 1 (làm mịn Laplace để tránh xác suất 0%), đồng thời gọi .float() để đổi từ số nguyên sang số thập phân thì mới chia lấy phần lẻ được.",
        spoken: "Ở dòng số một: Ta lấy toàn bộ bảng đếm Nờ cộng thêm một, làm mịn La-pờ-lát để tránh xác suất không phần trăm, đồng thời gọi chấm phờ-lốt để đổi từ số nguyên sang số thập phân thì mới chia lấy phần lẻ được.",
        simIn: "📥 Bảng số nguyên N kích thước (126, 126)",
        simOp: "➕ Cộng 1 vào mọi ô ➔ Đổi kiểu dữ liệu sang số thực float32",
        simOut: "💾 P: bảng (126, 126) kiểu số thực, mọi ô >= 1.0"
      },
      {
        exp: "Ở dòng số 2: Lệnh P.sum(dim=1, keepdim=True) cộng tổng từng hàng ngang (dim=1). Tham số keepdim=True cực kỳ quan trọng: nó giữ kết quả ở dáng cột dọc (126 hàng, 1 cột) để lát nữa chia đúng theo hàng!",
        spoken: "Ở dòng số hai: Lệnh Pê chấm xăm với đim bằng một và kíp-đim bằng Tru cộng tổng từng hàng ngang. Tham số kíp-đim bằng Tru cực kỳ quan trọng: nó giữ kết quả ở dáng cột dọc một trăm hai mươi sáu hàng một cột để lát nữa chia đúng theo hàng!",
        simIn: "📥 Bảng P (126 hàng, 126 cột)",
        simOp: "🧮 Cộng ngang từng hàng (dim=1) và giữ dáng cột dọc (keepdim=True)",
        simOut: "💾 row_sums có kích thước (126, 1) — mỗi hàng 1 tổng riêng"
      },
      {
        exp: "Ở dòng số 3: Phép chia P / row_sums tự động lấy 126 ô trên mỗi hàng chia đúng cho con số tổng của chính hàng ngang đó, biến mọi ô thành xác suất nằm từ 0 đến 1.",
        spoken: "Ở dòng số ba: Phép chia Pê chia cho râu xăm tự động lấy một trăm hai mươi sáu ô trên mỗi hàng chia đúng cho con số tổng của chính hàng ngang đó, biến mọi ô thành xác suất nằm từ không đến một.",
        simIn: "📥 Bảng P (126, 126) và cột tổng row_sums (126, 1)",
        simOp: "➗ Cơ chế Broadcasting tự chia từng ô ở hàng i cho tổng của hàng i",
        simOut: "💾 Bảng xác suất P hoàn chỉnh (126, 126)"
      },
      {
        exp: "Và ở dòng số 4: Ta kiểm tra lại bằng cách cộng tổng hàng đầu tiên P[0].sum().item() — kết quả ra đúng bằng 1.0 (tức tổng xác suất của cả hàng bằng đúng 100%)!",
        spoken: "Và ở dòng số bốn: Ta kiểm tra lại bằng cách cộng tổng hàng đầu tiên Pê không chấm xăm, kết quả ra đúng bằng một chấm không, tức tổng xác suất của cả hàng bằng đúng một trăm phần trăm!",
        simIn: "📥 Hàng đầu tiên P[0] gồm 126 con số xác suất",
        simOp: "➕ Cộng tổng cả 126 xác suất trên hàng 0 để kiểm tra",
        simOut: "🖥️ Kết quả in ra: 1.0 (Đúng 100% chuẩn xác!)"
      }
    ]
  },

  "03_10": {
    introText: "Hãy theo dõi từng dòng trong vòng lặp sinh thơ tự động để xem mô hình Bigram dùng vòng quay may mắn bốc từng chữ cái và nối thành bài thơ như thế nào nhé!",
    introSpoken: "Hãy theo dõi từng dòng trong vòng lặp sinh thơ tự động để xem mô hình Bai-gờ-ram dùng vòng quay may mắn bốc từng chữ cái và nối thành bài thơ như thế nào nhé!",
    analogy: "Hãy tưởng tượng trên bàn có 126 chiếc bánh xe quay số may mắn (mỗi chữ cái có 1 bánh xe riêng chia sẵn tỷ lệ % trên hàng P[ix]). Máy bắt đầu từ ký tự xuống dòng (số 0): quay bánh xe số 0 trúng chữ 'T', bước sau máy chuyển sang quay bánh xe của chữ 'T' trúng chữ 'h'... cứ thế 100 lần!",
    lines: [
      {
        exp: "Ở dòng số 1: Ta đặt mã số chữ hiện tại ix = 0 (tương ứng với ký tự xuống dòng '\\n' bắt đầu câu mới) và tạo chiếc khay danh sách rỗng out = [] để hứng các chữ sắp sinh ra.",
        spoken: "Ở dòng số một: Ta đặt mã số chữ hiện tại i-ích bằng không, tương ứng với ký tự xuống dòng bắt đầu câu mới, và tạo chiếc khay danh sách rỗng ao bằng cặp ngoặc vuông trống để hứng các chữ sắp sinh ra.",
        simIn: "📥 Điểm khởi đầu ix = 0 ('\\n')",
        simOp: "📦 Đặt chữ mồi ix = 0 và mở khay kết quả out = []",
        simOut: "💾 ix = 0 | out = []"
      },
      {
        exp: "Ở dòng số 2: Lệnh for _ in range(100): mở vòng lặp chạy tự động 100 bước liên tiếp, mỗi bước máy sẽ bốc thăm để viết thêm đúng 1 ký tự mới.",
        spoken: "Ở dòng số hai: Lệnh pho gạch dưới in rên một trăm mở vòng lặp chạy tự động một trăm bước liên tiếp, mỗi bước máy sẽ bốc thăm để viết thêm đúng một ký tự mới.",
        simIn: "📥 range(100)",
        simOp: "🔁 Bật vòng lặp tự động chạy các Dòng 3, 4, 5 đúng 100 lần",
        simOut: "⚡ Bắt đầu sinh lần lượt 100 ký tự..."
      },
      {
        exp: "Ở dòng số 3: Trong mỗi bước, máy mở bảng xác suất P lấy ra đúng hàng ngang thứ ix (p = P[ix]) chứa 126 tỷ lệ phần trăm của các chữ cái có thể đứng sau chữ ix.",
        spoken: "Ở dòng số ba: Trong mỗi bước, máy mở bảng xác suất Pê lấy ra đúng hàng ngang thứ i-ích, chứa một trăm hai mươi sáu tỷ lệ phần trăm của các chữ cái có thể đứng sau chữ i-ích.",
        simIn: "📥 Mã số chữ hiện tại ix (ví dụ ix = stoi['t'])",
        simOp: "📊 Rút hàng ngang P[ix] chứa 126 con số xác suất (tổng = 100%)",
        simOut: "💾 p = dãy 126 xác suất (trong đó chữ 'h' chiếm 36%...)"
      },
      {
        exp: "Ở dòng số 4: Hàm torch.multinomial(p, num_samples=1).item() chính là vòng quay may mắn: nó quay xổ số dựa trên tỷ lệ p để rút ra 1 mã số ký tự mới và cập nhật luôn vào biến ix!",
        spoken: "Ở dòng số bốn: Hàm tót chấm măn-ti-nô-mi-ồ chính là vòng quay may mắn: nó quay xổ số dựa trên tỷ lệ pê để rút ra một mã số ký tự mới và cập nhật luôn vào biến i-ích!",
        simIn: "📥 Dãy xác suất p của 126 ứng viên",
        simOp: "🎲 Quay vòng quay may mắn theo trọng số p ➔ rút trúng 1 mã số mới",
        simOut: "💾 ix được cập nhật sang mã số vừa quay trúng (ví dụ stoi['h'])"
      },
      {
        exp: "Ở dòng số 5: Máy tra sổ itos[ix] để đổi mã số ix vừa quay trúng sang chữ cái tiếng Việt rồi dùng .append(...) nhét chữ đó vào cuối khay kết quả out.",
        spoken: "Ở dòng số năm: Máy tra sổ ai-ti-ô-ét của i-ích để đổi mã số vừa quay trúng sang chữ cái tiếng Việt rồi dùng lệnh ơ-pen nhét chữ đó vào cuối khay kết quả ao.",
        simIn: "📥 Mã số mới ix vừa bốc trúng",
        simOp: "🔤 Tra sổ itos[ix] lấy chữ cái ➔ nối vào danh sách out",
        simOut: "💾 out = ['T', 'h', 'ư', 'ơ', 'n', 'g', ' ', ...]"
      },
      {
        exp: "Kết thúc ở dòng số 6: Sau khi quay đủ 100 chữ cái, lệnh \"\".join(out) dán liền cả 100 ký tự trong khay out lại và in đoạn thơ do Bigram sáng tác lên màn hình!",
        spoken: "Kết thúc ở dòng số sáu: Sau khi quay đủ một trăm chữ cái, lệnh chấm gioin dán liền cả một trăm ký tự trong khay ao lại và in đoạn thơ do Bai-gờ-ram sáng tác lên màn hình!",
        simIn: "📥 Danh sách 100 ký tự rời trong out",
        simOp: "🖨️ Dán liền các ký tự thành văn bản và in ra màn hình",
        simOut: "🖥️ In ra đoạn thơ 100 ký tự của mô hình Bigram!"
      }
    ]
  },

  "03_14": {
    introText: "Chúng ta cùng giải phẫu 5 dòng code tính điểm phạt trung bình (Negative Log-Likelihood Loss) để chấm điểm khách quan xem mô hình Bigram đoán chữ giỏi đến đâu nhé!",
    introSpoken: "Chúng ta cùng giải phẫu năm dòng cốt tính điểm phạt trung bình để chấm điểm khách quan xem mô hình Bai-gờ-ram đoán chữ giỏi đến đâu nhé!",
    analogy: "Hãy hình dung hàm chấm điểm Loss giống như giám khảo chấm thi: Giám khảo cầm tập đề thi thật (val_data), hỏi mô hình từng cặp chữ một. Nếu chữ thật là 'h' mà mô hình trao xác suất cao (ví dụ 80%), giám khảo phạt rất nhẹ (-ln(0.8) = 0.22 điểm). Ngược lại nếu mô hình trao xác suất thấp (1%), giám khảo phạt cực nặng (-ln(0.01) = 4.60 điểm)!",
    lines: [
      {
        exp: "Ở dòng số 1: Ta khởi tạo hộp cộng dồn log_likelihood = 0.0 để chứa tổng logarit xác suất, và hộp đếm n = 0 để đếm tổng số cặp chữ đã chấm.",
        spoken: "Ở dòng số một: Ta khởi tạo hộp cộng dồn lốc lai-li-hút bằng không chấm không để chứa tổng lô-ga-rít xác suất, và hộp đếm nờ bằng không để đếm tổng số cặp chữ đã chấm.",
        simIn: "📥 Bắt đầu ca chấm thi",
        simOp: "📦 Đặt tổng điểm log_likelihood = 0.0 và bộ đếm số câu n = 0",
        simOut: "💾 log_likelihood = 0.0 | n = 0"
      },
      {
        exp: "Ở dòng số 2: Vòng lặp for a, b in zip(val_data[:-1], val_data[1:]): lấy lần lượt từng cặp chữ thật (a, b) đứng liền nhau trong tập đề thi thử val_data.",
        spoken: "Ở dòng số hai: Vòng lặp pho a phẩy bê in díp của van đa-ta lấy lần lượt từng cặp chữ thật a và bê đứng liền nhau trong tập đề thi thử van đa-ta.",
        simIn: "📥 Tập đề thi thử val_data (10.392 ký tự)",
        simOp: "🔁 Ghép từng cặp chữ thật liền kề (a, b) để đưa vào chấm điểm",
        simOut: "⚡ Ví dụ cặp thật: a = 't', b = 'r'"
      },
      {
        exp: "Ở dòng số 3: Lệnh prob = P[a, b] tra vào bảng xác suất P ở hàng a, cột b để xem mô hình dự đoán bao nhiêu phần trăm cho đáp án đúng b.",
        spoken: "Ở dòng số ba: Lệnh pờ-róp bằng Pê hàng a cột bê tra vào bảng xác suất Pê ở hàng a cột bê để xem mô hình dự đoán bao nhiêu phần trăm cho đáp án đúng bê.",
        simIn: "📥 Cặp đáp án thật (a, b)",
        simOp: "🔍 Tra bảng P[a, b] xem mô hình đặt cược bao nhiêu % cho chữ đúng",
        simOut: "💾 prob = 0.246 (mô hình đoán 24.6%)"
      },
      {
        exp: "Ở dòng số 4: Máy tính logarit tự nhiên torch.log(prob) (luôn là số âm) cộng dồn vào log_likelihood, đồng thời tăng biến đếm số cặp chữ n thêm 1.",
        spoken: "Ở dòng số bốn: Máy tính lô-ga-rít tự nhiên tót chấm lốc của pờ-róp, luôn là số âm, cộng dồn vào lốc lai-li-hút, đồng thời tăng biến đếm số cặp chữ nờ thêm một.",
        simIn: "📥 Xác suất prob = 0.246",
        simOp: "🧮 Tính ln(0.246) = -1.402 ➔ cộng dồn vào tổng và tăng n += 1",
        simOut: "💾 log_likelihood cộng thêm -1.402 | n tăng thêm 1"
      },
      {
        exp: "Cuối cùng ở dòng số 5: Ta thêm dấu trừ (-) phía trước để đổi tổng âm thành điểm phạt dương rồi chia trung bình cho n, thu được điểm phạt Loss = 2.45 (thấp hơn hẳn mức đoán mò 4.84)!",
        spoken: "Cuối cùng ở dòng số năm: Ta thêm dấu trừ phía trước để đổi tổng âm thành điểm phạt dương rồi chia trung bình cho nờ, thu được điểm phạt Lót bằng hai phẩy bốn mươi lăm, thấp hơn hẳn mức đoán mò bốn phẩy tám mươi tư!",
        simIn: "📥 Tổng log_likelihood và tổng số cặp n",
        simOp: "➗ Đổi dấu dương và chia trung bình: -log_likelihood / n",
        simOut: "🖥️ nll_loss = 2.45 (Càng nhỏ tức mô hình càng thông minh!)"
      }
    ]
  },

  "04_11": {
    introText: "Bây giờ chúng ta hãy giải phẫu '5 dòng lệnh vàng' của PyTorch Autograd — chu trình tự học xuất hiện trong mọi mô hình AI từ nhỏ nhất đến ChatGPT!",
    introSpoken: "Bây giờ chúng ta hãy giải phẫu năm dòng lệnh vàng của Pai-tót Ô-tô-gờ-rát, chu trình tự học xuất hiện trong mọi mô hình Ây-Ai từ nhỏ nhất đến Chát Gờ-Pê-Tê!",
    analogy: "Hãy hình dung 5 dòng code này giống như một vận động viên bắn cung tập luyện: (1) Bắn thử một mũi tên (model(x)), (2) Đo xem lệch tâm bao nhiêu cm (cross_entropy), (3) Xóa tờ giấy nháp cũ (zero_grad), (4) Tính xem tay đang lệch sang trái hay phải bao nhiêu độ (backward), và (5) Chỉnh lại góc tay cho phát bắn tiếp theo (step)!",
    lines: [
      {
        exp: "Ở dòng số 1 (Bước Đoán thử - Forward): Đưa đề bài x vào mô hình model(x) để mạng nơ-ron tính ra bảng điểm dự đoán thô (gọi là logits) cho 126 ký tự trong từ điển.",
        spoken: "Ở dòng số một, Bước Đoán thử Pho-guốt: Đưa đề bài ích vào mô hình để mạng nơ-ron tính ra bảng điểm dự đoán thô, gọi là lô-gít, cho một trăm hai mươi sáu ký tự trong từ điển.",
        simIn: "📥 Đề bài đầu vào x",
        simOp: "🏹 Mô hình nhân trọng số hiện tại để chấm điểm thô cho 126 chữ",
        simOut: "💾 logits: bảng điểm thô kích thước (batch_size, 126)"
      },
      {
        exp: "Ở dòng số 2 (Bước Chấm điểm phạt - Loss): Hàm F.cross_entropy(logits, y) tự động đổi điểm thô sang xác suất Softmax rồi so sánh với đáp án thật y để tính ra điểm phạt loss.",
        spoken: "Ở dòng số hai, Bước Chấm điểm phạt Lót: Hàm ép chấm cờ-rót en-trô-pi tự động đổi điểm thô sang xác suất Sóp-mắc rồi so sánh với đáp án thật y để tính ra điểm phạt lót.",
        simIn: "📥 Điểm dự đoán logits và đáp án thật y",
        simOp: "📏 Đổi logits ➔ Softmax % ➔ tính -ln(xác_suất_chữ_đúng)",
        simOut: "💾 loss = 4.82 (Con số đo độ sai lệch hiện tại)"
      },
      {
        exp: "Ở dòng số 3 (Bước Xóa nháp cũ): Lệnh optimizer.zero_grad(set_to_none=True) xóa sạch toàn bộ độ dốc (đạo hàm) của bước học trước về 0 để không bị cộng dồn nhầm sang bước này.",
        spoken: "Ở dòng số ba, Bước Xóa nháp cũ: Lệnh óp-ti-mai-dơ chấm di-rô gờ-rát xóa sạch toàn bộ độ dốc đạo hàm của bước học trước về không để không bị cộng dồn nhầm sang bước này.",
        simIn: "📥 Độ dốc cũ còn lưu từ lượt trước",
        simOp: "🧹 Quét sạch mọi ô chứa độ dốc (.grad) về trạng thái trống",
        simOut: "✅ Mọi núm vặn đã sẵn sàng đo độ dốc mới"
      },
      {
        exp: "Ở dòng số 4 (Bước Đo độ dốc - Backward): Lệnh loss.backward() kích hoạt bộ máy Autograd của PyTorch, tự động truyền ngược từ điểm phạt về từng núm vặn để tính chính xác độ dốc của hàng nghìn tham số!",
        spoken: "Ở dòng số bốn, Bước Đo độ dốc Bách-guốt: Lệnh lót chấm bách-guốt kích hoạt bộ máy Ô-tô-gờ-rát của Pai-tót, tự động truyền ngược từ điểm phạt về từng núm vặn để tính chính xác độ dốc của hàng nghìn tham số!",
        simIn: "📥 Điểm phạt loss hiện tại",
        simOp: "🧭 Lan truyền ngược (Backpropagation) đo độ dốc cho từng núm vặn",
        simOut: "💾 Mỗi tham số w đều biết rõ mình cần tăng hay giảm bao nhiêu"
      },
      {
        exp: "Và ở dòng số 5 (Bước Vặn núm - Step): Lệnh optimizer.step() đồng loạt vặn nhẹ toàn bộ các núm tham số theo công thức w = w - lr * grad để bước sau máy đoán chuẩn hơn!",
        spoken: "Và ở dòng số năm, Bước Vặn núm Sờ-tép: Lệnh óp-ti-mai-dơ chấm sờ-tép đồng loạt vặn nhẹ toàn bộ các núm tham số theo công thức đắp-bồ-diu trừ tốc độ học nhân độ dốc để bước sau máy đoán chuẩn hơn!",
        simIn: "📥 Các núm vặn w và độ dốc .grad vừa đo",
        simOp: "🎚️ Cập nhật đồng loạt: w_mới = w_cũ - tốc_độ_học × độ_dốc",
        simOut: "🎉 Điểm phạt Loss ở lượt tiếp theo lập tức giảm xuống!"
      }
    ]
  },

  "04_14": {
    introText: "Chúng ta cùng giải phẫu từng dòng code xây dựng lớp mô hình BigramNeuralModel — mạng nơ-ron đầu tiên học cách đoán chữ bằng các núm vặn tham số!",
    introSpoken: "Chúng ta cùng giải phẫu từng dòng cốt xây dựng lớp mô hình Bai-gờ-ram Niu-rồ Mô-đồ, mạng nơ-ron đầu tiên học cách đoán chữ bằng các núm vặn tham số!",
    analogy: "Nếu ở Bài 03 chúng ta phải tự đi đếm từng cặp chữ để điền vào bảng 126×126, thì ở lớp BigramNeuralModel này, ta tạo ra một bảng 126×126 chứa toàn các 'núm vặn ngẫu nhiên' (nn.Embedding) rồi để máy tự vặn núm qua từng bài tập!",
    lines: [
      {
        exp: "Ở dòng số 1: Từ khóa class khai báo bản thiết kế mô hình tên là BigramNeuralModel, kế thừa từ nn.Module (khuôn mẫu chuẩn của mọi mạng nơ-ron trong PyTorch).",
        spoken: "Ở dòng số một: Từ khóa cờ-lát khai báo bản thiết kế mô hình tên là Bai-gờ-ram Niu-rồ Mô-đồ, kế thừa từ en-en chấm Mô-đun, khuôn mẫu chuẩn của mọi mạng nơ-ron trong Pai-tót.",
        simIn: "📥 Khuôn mẫu mạng nơ-ron nn.Module",
        simOp: "🏗️ Mở bản thiết kế lớp mô hình BigramNeuralModel",
        simOut: "✅ Tự động thừa hưởng tính năng quản lý tham số & đạo hàm"
      },
      {
        exp: "Ở dòng số 2: Hàm __init__ là hàm khởi tạo chạy ngay khi lắp máy: nhận vào kích thước từ điển vocab_size (126 chữ) và ở dòng 3 gọi super().__init__() để kích hoạt lớp cha.",
        spoken: "Ở dòng số hai: Hàm i-nít là hàm khởi tạo chạy ngay khi lắp máy: nhận vào kích thước từ điển vô-cáp sai một trăm hai mươi sáu chữ và ở dòng ba gọi su-pơ chấm i-nít để kích hoạt lớp cha.",
        simIn: "📥 Tham số vocab_size = 126",
        simOp: "⚙️ Khởi động khung chứa các tầng mạng bên trong mô hình",
        simOut: "💾 Chuẩn bị lắp bảng tham số cho 126 ký tự"
      },
      {
        exp: "Ở dòng số 3: Sau khi gọi super().__init__(), lệnh nn.Embedding(vocab_size, vocab_size) tạo bảng tra 126×126 gồm 15.876 núm vặn ngẫu nhiên, hàng thứ i chứa 126 điểm dự đoán cho chữ đi sau chữ i.",
        spoken: "Ở dòng số ba: Sau khi gọi su-pơ chấm i-nít, lệnh en-en chấm Em-bét-đinh tạo bảng tra một trăm hai mươi sáu hàng nhân một trăm hai mươi sáu cột gồm mười lăm nghìn tám trăm bảy mươi sáu núm vặn ngẫu nhiên, hàng thứ i chứa một trăm hai mươi sáu điểm dự đoán cho chữ đi sau chữ i.",
        simIn: "📥 Kích thước (126 hàng, 126 cột)",
        simOp: "🎚️ Khởi tạo lớp cha + bảng 15.876 núm vặn ngẫu nhiên",
        simOut: "💾 token_embedding_table: bảng trọng số (126, 126)"
      },
      {
        exp: "Ở dòng số 4: Hàm forward(self, idx, targets=None) quy định luồng tính toán khi đưa lô đề bài idx (32 câu, mỗi câu 8 chữ) và đáp án targets vào mô hình.",
        spoken: "Ở dòng số bốn: Hàm pho-guốt quy định luồng tính toán khi đưa lô đề bài ai-đi-ích gồm ba mươi hai câu, mỗi câu tám chữ, và đáp án ta-gét vào mô hình.",
        simIn: "📥 Đề bài idx: (32, 8) và đáp án targets: (32, 8)",
        simOp: "➡️ Bắt đầu luồng tính toán xuôi (Forward pass)",
        simOut: "⚡ Chuyển idx vào tra bảng ở Dòng 5"
      },
      {
        exp: "Ở dòng số 5: Khi gọi self.token_embedding_table(idx), mỗi chữ trong lô đề bài (32, 8) rút ra 1 hàng gồm 126 điểm số dự đoán, tạo thành khối điểm thô logits 3 chiều (32, 8, 126).",
        spoken: "Ở dòng số năm: Khi gọi bảng tra tô-kừn em-bét-đinh thây-bồ của ai-đi-ích, mỗi chữ trong lô đề bài ba mươi hai nhân tám rút ra một hàng gồm một trăm hai mươi sáu điểm số dự đoán, tạo thành khối điểm thô lô-gít ba chiều ba mươi hai, tám, một trăm hai mươi sáu.",
        simIn: "📥 Lô đề bài idx kích thước (32 câu, 8 vị trí)",
        simOp: "🔍 Tra bảng cho 32×8 = 256 chữ cùng lúc ➔ mỗi chữ lấy ra 126 điểm",
        simOut: "💾 logits có kích thước 3 chiều: (32, 8, 126)"
      },
      {
        exp: "Và ở dòng số 6: Khi có đáp án targets, ta dùng .view(-1, 126) trải phẳng 32×8 thành 256 hàng để F.cross_entropy chấm điểm phạt loss rồi trả về cả (logits, loss)!",
        spoken: "Và ở dòng số sáu: Khi có đáp án ta-gét, ta dùng lệnh viu trải phẳng ba mươi hai nhân tám thành hai trăm năm mươi sáu hàng để ép chấm cờ-rót en-trô-pi chấm điểm phạt lót rồi trả về cả lô-gít và lót!",
        simIn: "📥 logits (32, 8, 126) và targets (32, 8)",
        simOp: "📏 Duỗi thành (256, 126) và (256,) ➔ chấm điểm phạt Cross-Entropy",
        simOut: "📤 Trả về (logits, loss ≈ 4.84 lúc mới khởi tạo)"
      }
    ]
  },

  "04_15": {
    introText: "Tiếp theo, hãy giải phẫu từng dòng trong vòng lặp huấn luyện 3.000 bước với bộ tối ưu AdamW để xem máy tự vặn 15.876 núm tham số tiến sát mốc ~2.3 như thế nào!",
    introSpoken: "Tiếp theo, hãy giải phẫu từng dòng trong vòng lặp huấn luyện ba nghìn bước với bộ tối ưu A-đam đắp-bồ-diu để xem máy tự vặn mười lăm nghìn tám trăm bảy mươi sáu núm tham số tiến sát mốc hai phẩy ba như thế nào!",
    analogy: "Đây là toàn bộ dây chuyền tự động huấn luyện AI: Tạo mô hình ngẫu nhiên (Dòng 1) -> Thuê chuyên gia chỉnh núm AdamW (Dòng 2) -> Cho lặp 3.000 vòng: bốc đề thi (Dòng 4), làm bài và chấm điểm (Dòng 5), rồi rút kinh nghiệm vặn núm (Dòng 6)!",
    lines: [
      {
        exp: "Ở dòng số 1: Ta lắp ráp một mô hình BigramNeuralModel mới tinh (các núm vặn đang ở vị trí ngẫu nhiên) và dùng .to(device) đẩy toàn bộ mô hình lên chip GPU.",
        spoken: "Ở dòng số một: Ta lắp ráp một mô hình Bai-gờ-ram Niu-rồ Mô-đồ mới tinh, các núm vặn đang ở vị trí ngẫu nhiên, và dùng lệnh tu đi-vai đẩy toàn bộ mô hình lên chíp Gờ-Pê-U.",
        simIn: "📥 Bản thiết kế BigramNeuralModel(126)",
        simOp: "🚀 Khởi tạo 15.876 tham số ngẫu nhiên và chuyển lên GPU",
        simOut: "💾 model nằm trên GPU (Loss ban đầu ~ 4.84)"
      },
      {
        exp: "Ở dòng số 2: Ta khởi tạo chuyên gia vặn núm torch.optim.AdamW quản lý toàn bộ model.parameters() với tốc độ học (độ dài bước chân) lr = 1e-2 (tức 0.01).",
        spoken: "Ở dòng số hai: Ta khởi tạo chuyên gia vặn núm A-đam đắp-bồ-diu quản lý toàn bộ tham số mô hình với tốc độ học, tức độ dài bước chân, eo-a bằng không phẩy không một.",
        simIn: "📥 Danh sách 15.876 núm vặn và lr = 0.01",
        simOp: "🎛️ Gắn bộ tối ưu thông minh AdamW vào từng núm vặn",
        simOut: "💾 optimizer sẵn sàng điều chỉnh tham số"
      },
      {
        exp: "Ở dòng số 3: Lệnh for step in range(3000): mở vòng lặp rèn luyện suốt 3.000 lượt liên tiếp (từ lượt 0 đến lượt 2999).",
        spoken: "Ở dòng số ba: Lệnh pho sờ-tép in rên ba nghìn mở vòng lặp rèn luyện suốt ba nghìn lượt liên tiếp, từ lượt không đến lượt hai nghìn chín trăm chín mươi chín.",
        simIn: "📥 range(3000)",
        simOp: "🔁 Lặp lại chu trình học (Dòng 4, 5, 6) đúng 3.000 lần",
        simOut: "⚡ Bắt đầu quá trình rèn luyện..."
      },
      {
        exp: "Ở dòng số 4: Trong mỗi lượt, hàm get_batch('train') bốc ngẫu nhiên 1 lô gồm 32 đoạn thơ đề bài (xb) và 32 đoạn đáp án liền kề (yb) từ tập huấn luyện.",
        spoken: "Ở dòng số bốn: Trong mỗi lượt, hàm gét bát trên bốc ngẫu nhiên một lô gồm ba mươi hai đoạn thơ đề bài ích-bê và ba mươi hai đoạn đáp án liền kề y-bê từ tập huấn luyện.",
        simIn: "📥 Tập huấn luyện train_data",
        simOp: "🎲 Rút ngẫu nhiên 32 đoạn thơ, mỗi đoạn dài 8 ký tự",
        simOut: "💾 xb: (32, 8) đề bài | yb: (32, 8) đáp án"
      },
      {
        exp: "Ở dòng số 5: Máy đưa lô đề bài xb và đáp án yb vào model(xb, yb) để vừa tính điểm dự đoán logits vừa chấm ra điểm phạt loss của lượt hiện tại.",
        spoken: "Ở dòng số năm: Máy đưa lô đề bài ích-bê và đáp án y-bê vào mô-đồ để vừa tính điểm dự đoán lô-gít vừa chấm ra điểm phạt lót của lượt hiện tại.",
        simIn: "📥 Cặp lô dữ liệu (xb, yb)",
        simOp: "🏹 Mô hình đoán chữ và chấm điểm phạt Cross-Entropy",
        simOut: "📉 Bước 0: loss=4.84 ➔ Bước 1000: ~2.5 ➔ Bước 3000: ~2.3"
      },
      {
        exp: "Và ở dòng số 6: Cụm 3 lệnh vàng xóa đạo hàm cũ (zero_grad), đo độ dốc mới (backward) và vặn nhẹ 15.876 núm (step) — đưa điểm phạt hội tụ gần sát mốc 2.27 của bảng đếm Bài 03!",
        spoken: "Và ở dòng số sáu: Cụm ba lệnh vàng xóa đạo hàm cũ di-rô gờ-rát, đo độ dốc mới bách-guốt và vặn nhẹ mười lăm nghìn tám trăm bảy mươi sáu núm bằng lệnh sờ-tép, đưa điểm phạt hội tụ gần sát mốc hai phẩy hai mươi bảy của bảng đếm Bài không ba!",
        simIn: "📥 Điểm phạt loss ở mỗi bước",
        simOp: "🧹 Xóa dốc cũ ➔ 🧭 Tính dốc mới ➔ 🎚️ Vặn 15.876 núm",
        simOut: "🎯 Hoàn tất 3.000 bước: máy tự học đạt Loss ≈ 2.3!"
      }
    ]
  }
};
