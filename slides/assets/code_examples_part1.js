(function (global) {
  "use strict";
  var store = (global.CODE_REAL_EXAMPLES = global.CODE_REAL_EXAMPLES || {});

  // ==================== BÀI 00 ====================
  store["00_12"] = [
    {
      realLife: "Giống như ghi chú bằng bút chì bên lề sổ tay nấu ăn: người đọc thấy dòng nhắc nhở, còn đầu bếp (Python) lướt qua không nấu dòng này.",
      liveRun: "Colab bỏ qua hoàn toàn dòng ghi chú # và giữ bộ nhớ trống 0 byte trước khi chạy lệnh thật.",
      micro: '<span class="tv-chip"># comment</span><span class="tv-chip">CPU: bỏ qua (0 ms)</span>'
    },
    {
      realLife: "Giống bác thu ngân đọc to câu chào trên loa quầy hàng: bất cứ chữ gì nằm trong cặp ngoặc kép đều được phát nguyên văn ra ngoài.",
      liveRun: "Màn hình Colab in đúng 1 dòng: Xin chào GPT mini! rồi tự động xuống hàng chờ lệnh kế.",
      micro: '<span class="tv-chip hi">stdout</span><span class="tv-chip">"Xin chào GPT mini!"</span>'
    },
    {
      realLife: "Giống nhẩm nhanh số viên gạch lát sân trước khi đặt mua: lấy 1.627 hàng nhân 14 viên mỗi hàng thay vì đếm từng viên.",
      liveRun: "Python tính 1627 * 14 = 22778 và in: Tổng số chữ ước tính: 22778 (gần với ~22.500 tiếng của 3.254 câu Kiều).",
      micro: '<span class="tv-chip">1627 × 14</span><span class="tv-chip hi">= 22,778</span>'
    },
    {
      realLife: "Giống tính tỷ lệ trúng thưởng ở hội chợ: có 72 phiếu thắng trên 100 lượt bốc thì tỷ lệ là 72 phần trăm.",
      liveRun: "Phép chia (72 / 100) * 100 cho ra số thực 72.0, màn hình in: Xác suất chữ người: 72.0 %.",
      micro: '<span class="tv-chip">72 / 100 = 0.72</span><span class="tv-chip hi">72.0 %</span><span class="tv-bar"><span style="width:72%"></span></span>'
    }
  ];

  store["00_13"] = [
    {
      realLife: "Giống dán nhãn tên 'ten_ban' lên một chiếc hộp nhựa rỗng rồi bỏ mảnh giấy ghi chữ 'Minh' vào trong để lát dùng lại.",
      liveRun: "Trong RAM Colab xuất hiện biến chuỗi ten_ban = \"Minh\" (chưa in gì ra màn hình).",
      micro: '<span class="tv-chip">📦 ten_ban</span><span class="tv-chip hi">"Minh"</span>'
    },
    {
      realLife: "Giống đặt thêm hũ thủy tinh dán nhãn 'so_cau' bên cạnh và bỏ đúng 3.254 viên bi tượng trưng cho số câu thơ lục bát.",
      liveRun: "RAM lưu thêm số nguyên so_cau = 3254 (khớp đúng tổng 3.254 câu trong toàn bộ Truyện Kiều).",
      micro: '<span class="tv-chip">📦 so_cau</span><span class="tv-chip hi">3254 (int)</span>'
    },
    {
      realLife: "Giống viết thiệp mời có sẵn chỗ trống: máy tự mở hai hộp nhãn {ten_ban} và {so_cau} để điền tên bạn và con số vào câu.",
      liveRun: "Biến cau_chao ghép thành chuỗi hoàn chỉnh: \"Chào Minh, cùng dạy AI học 3254 câu Kiều nhé!\"",
      micro: '<span class="tv-chip">{ten_ban} → Minh</span><span class="tv-chip">{so_cau} → 3254</span><span class="tv-chip hi">f-string</span>'
    },
    {
      realLife: "Giống bưng cả tấm thiệp đã điền đủ tên tuổi đặt lên bảng thông báo cho cả lớp cùng đọc.",
      liveRun: "Colab xuất ra dòng hoàn chỉnh: Chào Minh, cùng dạy AI học 3254 câu Kiều nhé!",
      micro: '<span class="tv-chip hi">print(cau_chao)</span><span class="tv-chip">1 dòng hoàn chỉnh</span>'
    }
  ];

  store["00_14"] = [
    {
      realLife: "Giống cuốn sổ tay nối chữ của quản trò: cứ thấy khách hô từ bên trái thì lập tức đáp lại từ tương ứng bên phải.",
      liveRun: "Khởi tạo từ điển goi_y gồm 4 cặp nối tiếp nhau của câu mở đầu Truyện Kiều: Trăm → năm → trong → cõi → người.",
      micro: '<span class="tv-chip">Trăm→năm</span><span class="tv-chip">năm→trong</span><span class="tv-chip">cõi→người</span>'
    },
    {
      realLife: "Giống đặt quân cờ đầu tiên lên vạch xuất phát 'Trăm' và ghi chữ 'Trăm' lên đầu trang giấy nháp.",
      liveRun: "RAM đặt tu_hien_tai = \"Trăm\" và cau_tho = \"Trăm\" trước khi bước vào vòng lặp.",
      micro: '<span class="tv-chip hi">tu_hien_tai = "Trăm"</span><span class="tv-chip">cau_tho = "Trăm"</span>'
    },
    {
      realLife: "Giống hẹn đồng hồ bấm giờ chạy đúng 4 hồi chuông liên tiếp, mỗi hồi đọc tiếp đúng 1 chữ mới.",
      liveRun: "Vòng lặp chạy 4 lượt (buoc = 0, 1, 2, 3) để sinh thêm 4 tiếng tiếp nối sau chữ 'Trăm'.",
      micro: '<span class="tv-chip">Lượt 0</span><span class="tv-chip">Lượt 1</span><span class="tv-chip">Lượt 2</span><span class="tv-chip hi">Lượt 3</span>'
    },
    {
      realLife: "Giống liếc vào sổ quản trò ở mỗi lượt: lượt đầu thấy 'Trăm' liền đọc ra 'năm', lượt sau thấy 'năm' lại tra ra 'trong'.",
      liveRun: "Lượt 0: goi_y[\"Trăm\"] → \"năm\"; Lượt 1 → \"trong\"; Lượt 2 → \"cõi\"; Lượt 3 → \"người\".",
      micro: '<span class="tv-chip">goi_y["Trăm"]</span><span class="tv-chip hi">→ "năm"</span>'
    },
    {
      realLife: "Giống dán thêm một toa mới vào đuôi đoàn tàu kèm dấu cách ở giữa, rồi chuyển đèn pin sang toa vừa dán để chạy lượt sau.",
      liveRun: "cau_tho dài dần: \"Trăm năm\" → \"Trăm năm trong\" → \"Trăm năm trong cõi\" → \"Trăm năm trong cõi người\".",
      micro: '<span class="tv-chip">Trăm năm</span><span class="tv-chip hi">+ " cõi người"</span>'
    },
    {
      realLife: "Giống người dẫn chương trình đọc trọn vẹn câu thơ vừa nối xong cho cả hội trường nghe.",
      liveRun: "Màn hình Colab in: Máy viết: Trăm năm trong cõi người",
      micro: '<span class="tv-chip hi">Máy viết: Trăm năm trong cõi người</span>'
    }
  ];

  store["00_16"] = [
    {
      realLife: "Giống gọi xe chở nguyên bộ đồ nghề cơ khí chuyên dụng vào gara trước khi bắt tay lắp ráp động cơ.",
      liveRun: "Python nạp module torch vào bộ nhớ Colab (mất ~1 giây), mở khóa các phép toán tensor và mạng nơ-ron.",
      micro: '<span class="tv-chip hi">import torch</span><span class="tv-chip">PyTorch sẵn sàng</span>'
    },
    {
      realLife: "Giống xem tem năm sản xuất in trên hộp máy để chắc chắn cả lớp đang dùng cùng một đời máy.",
      liveRun: "Colab thường in: Phiên bản PyTorch: 2.x.x+cu12x (tích hợp sẵn nhân tăng tốc CUDA).",
      micro: '<span class="tv-chip">torch.__version__</span><span class="tv-chip hi">2.x+cu12</span>'
    },
    {
      realLife: "Giống bật công tắc kiểm tra xem trong phòng đã cắm điện 3 pha cho máy công suất lớn hay chưa.",
      liveRun: "Nếu đã chọn Runtime T4 GPU trên Colab, co_gpu nhận True; nếu đang dùng CPU thường, co_gpu nhận False.",
      micro: '<span class="tv-chip">CUDA check</span><span class="tv-chip hi">True / False</span>'
    },
    {
      realLife: "Giống nhìn đèn báo xanh hay đỏ trên bảng điện để biết chắc máy tăng tốc đã sẵn sàng.",
      liveRun: "Colab in: Đã bật GPU chưa? True (chữ True nghĩa là train 3.000 bước GPT mini sẽ chỉ mất vài chục giây).",
      micro: '<span class="tv-chip hi">Đã bật GPU chưa? True</span>'
    },
    {
      realLife: "Giống chỉ khi đèn báo xanh sáng lên mới mở nắp máy xem đúng hiệu động cơ đang lắp bên trong là gì.",
      liveRun: "Khi co_gpu là True, Colab in: Tên chip AI: Tesla T4 (15 GB VRAM, đủ sức train mô hình Truyện Kiều 103.920 ký tự).",
      micro: '<span class="tv-chip hi">GPU #0: Tesla T4</span><span class="tv-chip">15 GB VRAM</span>'
    }
  ];

  // ==================== BÀI 01 ====================
  store["01_4"] = [
    {
      realLife: "Giống ghi số lượng đôi giày trong kho (1.627 đôi) vào ô 'so_cap_luc_bat' trên bảng kiểm kê.",
      liveRun: "RAM lưu biến nguyên so_cap_luc_bat = 1627 (đúng số cặp lục-bát của Truyện Kiều).",
      micro: '<span class="tv-chip">so_cap_luc_bat</span><span class="tv-chip hi">= 1627</span>'
    },
    {
      realLife: "Giống lấy số đôi giày nhân đôi để ra tổng số chiếc giày trái và phải đang có trên kệ.",
      liveRun: "Máy tính 1627 * 2 = 3254 và cất vào so_cau (trùng khớp tổng 3.254 câu thơ Kiều).",
      micro: '<span class="tv-chip">1627 × 2</span><span class="tv-chip hi">so_cau = 3254</span>'
    },
    {
      realLife: "Giống kẹp thẻ tên tác giả 'Nguyễn Du' vào bìa hồ sơ tác phẩm.",
      liveRun: "Biến tac_gia lưu chuỗi ký tự Unicode chuẩn NFC \"Nguyễn Du\" (9 ký tự kể cả dấu cách).",
      micro: '<span class="tv-chip">tac_gia</span><span class="tv-chip hi">"Nguyễn Du"</span>'
    },
    {
      realLife: "Giống điền tên tác giả và tổng số câu vào mẫu phiếu giới thiệu sách in sẵn.",
      liveRun: "thong_bao = \"Truyện Kiều của Nguyễn Du có 3254 câu thơ.\"",
      micro: '<span class="tv-chip">{tac_gia}</span><span class="tv-chip">{so_cau}</span><span class="tv-chip hi">46 ký tự</span>'
    },
    {
      realLife: "Giống đọc to dòng giới thiệu vừa điền xong cho khách tham quan thư viện.",
      liveRun: "Colab in ra màn hình: Truyện Kiều của Nguyễn Du có 3254 câu thơ.",
      micro: '<span class="tv-chip hi">stdout</span><span class="tv-chip">Truyện Kiều của Nguyễn Du có 3254 câu thơ.</span>'
    }
  ];

  store["01_6"] = [
    {
      realLife: "Giống xếp 8 khối chữ gỗ trên bàn từ trái sang phải, kể cả khoảng trống ở giữa: 'T-r-ă-m-[ ]-n-ă-m'.",
      liveRun: "Biến cau lưu chuỗi \"Trăm năm\" gồm 8 ký tự Unicode NFC (chữ 'ă' tính 1 khối duy nhất).",
      micro: '<span class="tv-chip">0:T</span><span class="tv-chip">1:r</span><span class="tv-chip">2:ă</span><span class="tv-chip">3:m</span><span class="tv-chip">4:␣</span><span class="tv-chip">5:n</span><span class="tv-chip">6:ă</span><span class="tv-chip">7:m</span>'
    },
    {
      realLife: "Giống đếm nhanh trên bàn có tất cả bao nhiêu khối chữ gỗ, tính cả khoảng trắng ở giữa.",
      liveRun: "len(\"Trăm năm\") trả về số nguyên do_dai = 8 (cũng là chiều dài 8 token của đoạn này trong encode).",
      micro: '<span class="tv-chip">len(cau)</span><span class="tv-chip hi">= 8</span>'
    },
    {
      realLife: "Giống nhặt đúng khối gỗ đứng đầu hàng (ở lập trình luôn đánh số bắt đầu từ 0 thay vì 1).",
      liveRun: "chu_dau = cau[0] lấy ra đúng chữ hoa \"T\" (sau này tương ứng token ID 24 trong bộ từ điển 126 ký tự).",
      micro: '<span class="tv-chip">cau[0]</span><span class="tv-chip hi">"T"</span>'
    },
    {
      realLife: "Giống dùng kéo cắt lấy 4 khối gỗ từ vị trí 0 đến trước vị trí 4 (tức 0, 1, 2, 3), dừng ngay trước dấu cách.",
      liveRun: "tu_dau = cau[0:4] cắt ra đúng tiếng đầu tiên \"Trăm\" (4 ký tự).",
      micro: '<span class="tv-chip">cau[0:4]</span><span class="tv-chip hi">"Trăm"</span>'
    },
    {
      realLife: "Giống chặt thanh bánh mì dài tại chỗ có khe hở (khoảng trắng) để tách thành 2 khúc rời nhau rồi bày lên đĩa.",
      liveRun: "cac_tu = [\"Trăm\", \"năm\"]; Colab in: 8 | T | Trăm | ['Trăm', 'năm'].",
      micro: '<span class="tv-chip">split()</span><span class="tv-chip hi">["Trăm", "năm"]</span>'
    }
  ];

  store["01_9"] = [
    {
      realLife: "Giống khay đựng 3 ngăn xếp theo thứ tự cố định: ngăn 0 đặt 'Trăm', ngăn 1 đặt 'năm', ngăn 2 đặt 'trong'.",
      liveRun: "List ds_tu chứa 3 tiếng đầu câu Kiều thứ nhất: [\"Trăm\", \"năm\", \"trong\"].",
      micro: '<span class="tv-chip">0:Trăm</span><span class="tv-chip">1:năm</span><span class="tv-chip">2:trong</span>'
    },
    {
      realLife: "Giống gắn thêm 1 ngăn thứ tư vào cuối khay và bỏ chữ 'cõi' vào đó mà không xáo trộn 3 ngăn cũ.",
      liveRun: "ds_tu mở rộng thành 4 phần tử: [\"Trăm\", \"năm\", \"trong\", \"cõi\"].",
      micro: '<span class="tv-chip">+ append</span><span class="tv-chip hi">3:cõi (len=4)</span>'
    },
    {
      realLife: "Giống bảng danh bạ phòng thi: tra tên thí sinh ('T', 'r', 'ă', 'm') là thấy ngay số báo danh tương ứng.",
      liveRun: "Tạo từ điển stoi ánh xạ minh họa 4 ký tự đầu của 'Trăm' sang 4 mã số nguyên (trong Truyện Kiều thật sẽ có đủ 126 ký tự).",
      micro: '<span class="tv-chip">T→10</span><span class="tv-chip">r→25</span><span class="tv-chip">ă→31</span><span class="tv-chip">m→42</span>'
    },
    {
      realLife: "Giống dò mục chữ 'T' trong danh bạ để đọc to số báo danh đi kèm của nó.",
      liveRun: "ma_chu_T nhận giá trị 10 (tương tự cơ chế tra stoi['T'] = 24 trên bảng mã 126 ký tự của Truyện Kiều).",
      micro: '<span class="tv-chip">stoi["T"]</span><span class="tv-chip hi">= 10</span>'
    },
    {
      realLife: "Giống viết bổ sung thêm thí sinh mới 'n' mang số 50 vào cuối sổ danh bạ rồi đọc danh sách ra kiểm tra.",
      liveRun: "stoi có 5 mục (thêm 'n': 50); màn hình in: ['Trăm', 'năm', 'trong', 'cõi'] | Mã chữ T: 10.",
      micro: '<span class="tv-chip">stoi["n"]=50</span><span class="tv-chip hi">len(stoi)=5</span>'
    }
  ];

  store["01_11"] = [
    {
      realLife: "Giống đặt sẵn tờ bảng giá quy đổi: mỗi chữ cái tương ứng một con số để nhân viên nhìn vào bấm máy.",
      liveRun: "Từ điển stoi giữ 4 cặp mã hóa cho từng chữ cái trong tiếng 'Trăm'.",
      micro: '<span class="tv-chip">T:10</span><span class="tv-chip">r:25</span><span class="tv-chip">ă:31</span><span class="tv-chip">m:42</span>'
    },
    {
      realLife: "Giống lấy một chiếc giỏ nhựa trống trơn trước khi đi dọc kệ hàng nhặt đồ bỏ vào.",
      liveRun: "Biến ma_so_1 được khởi tạo là danh sách rỗng [] (độ dài 0).",
      micro: '<span class="tv-chip">ma_so_1 = []</span><span class="tv-chip">len: 0</span>'
    },
    {
      realLife: "Giống đi qua từng chữ 'T', 'r', 'ă', 'm', mỗi lần lại tra bảng giá và thả con số tương ứng vào giỏ.",
      liveRun: "Sau 4 vòng lặp, ma_so_1 tích lũy lần lượt: [10] → [10, 25] → [10, 25, 31] → [10, 25, 31, 42].",
      micro: '<span class="tv-chip">T→10</span><span class="tv-chip">r→25</span><span class="tv-chip">ă→31</span><span class="tv-chip hi">m→42</span>'
    },
    {
      realLife: "Giống đặt làm cả khay bánh 4 ô một lần theo khuôn thay vì nặn rồi bỏ vào giỏ từng cái một — nhanh và gọn hơn hẳn.",
      liveRun: "List comprehension tạo ngay ma_so_2 = [10, 25, 31, 42] chỉ trong 1 dòng (đây chính là cách hàm encode() của Bài 02 viết).",
      micro: '<span class="tv-chip hi">1 dòng</span><span class="tv-chip">[10, 25, 31, 42]</span>'
    },
    {
      realLife: "Giống đặt hai khay bánh cạnh nhau lên cân để kiểm chứng hai cách làm cho ra kết quả giống hệt nhau.",
      liveRun: "Colab in: [10, 25, 31, 42] == [10, 25, 31, 42] — xác nhận cả hai cách đều mã hóa chính xác.",
      micro: '<span class="tv-chip hi">ma_so_1 == ma_so_2</span><span class="tv-chip">Khớp 100%</span>'
    }
  ];

  store["01_14"] = [
    {
      realLife: "Giống dán bảng hướng dẫn lắp máy đếm phiếu: máy chưa chạy ngay mà đang định nghĩa quy trình nhận vào một xấp phiếu 'van_ban'.",
      liveRun: "Python ghi nhớ hàm dem_chu(van_ban) vào RAM (chưa thực thi thân hàm cho tới dòng 6).",
      micro: '<span class="tv-chip">def dem_chu</span><span class="tv-chip hi">Chờ gọi hàm</span>'
    },
    {
      realLife: "Giống mở một trang sổ kiểm kê mới tinh chưa ghi tên mặt hàng nào bên trong.",
      liveRun: "Khi hàm chạy, tạo từ điển rỗng bang_dem = {} để chuẩn bị lưu tần suất ký tự.",
      micro: '<span class="tv-chip">bang_dem = {}</span><span class="tv-chip">0 mục</span>'
    },
    {
      realLife: "Giống nhân viên kho nhặt từng món hàng một trên băng chuyền từ đầu tới cuối để kiểm.",
      liveRun: "Vòng lặp duyệt đủ 8 ký tự của \"Trăm năm\": 'T', 'r', 'ă', 'm', ' ', 'n', 'ă', 'm'.",
      micro: '<span class="tv-chip">8 ký tự</span><span class="tv-chip hi">T r ă m ␣ n ă m</span>'
    },
    {
      realLife: "Giống gạch sổ kiểm kê: món nào thấy lần đầu thì ghi số 1, món nào đã có tên sẵn thì gạch cộng thêm 1.",
      liveRun: "Chữ 'ă' và 'm' lặp 2 lần nên tăng từ 1 lên 2; 'T', 'r', ' ', 'n' mỗi chữ xuất hiện 1 lần.",
      micro: '<span class="tv-chip">T:1 r:1</span><span class="tv-chip hi">ă:2 m:2</span><span class="tv-chip">␣:1 n:1</span>'
    },
    {
      realLife: "Giống đưa cuốn sổ đã cộng đủ số lượng ra cửa sổ trả kết quả cho người vừa yêu cầu.",
      liveRun: "Hàm trả về từ điển hoàn chỉnh {'T': 1, 'r': 1, 'ă': 2, 'm': 2, ' ': 1, 'n': 1}.",
      micro: '<span class="tv-chip hi">return</span><span class="tv-chip">6 ký tự duy nhất</span>'
    },
    {
      realLife: "Giống bấm nút khởi động máy đếm với đầu vào thử nghiệm là 'Trăm năm' rồi xem bảng kết quả hiện ra.",
      liveRun: "Colab in: {'T': 1, 'r': 1, 'ă': 2, 'm': 2, ' ': 1, 'n': 1} (cách thống kê tương tự khi đếm 103.920 ký tự Truyện Kiều).",
      micro: '<span class="tv-chip hi">Output</span><span class="tv-chip">ă:2, m:2</span>'
    }
  ];

  store["01_15"] = [
    {
      realLife: "Giống bảng quy đổi mật mã bỏ túi: quy ước 4 chữ cái sang 4 con số 1, 2, 3, 4.",
      liveRun: "RAM lưu bảng quy đổi mini bang_so với 4 khóa 'T', 'r', 'ă', 'm' (tiền thân của stoi 126 khóa ở Bài 02).",
      micro: '<span class="tv-chip">T→1</span><span class="tv-chip">r→2</span><span class="tv-chip">ă→3</span><span class="tv-chip">m→4</span>'
    },
    {
      realLife: "Giống lắp một chiếc máy dịch thuật mini có phễu nhận một từ vào và chờ xử lý.",
      liveRun: "Định nghĩa hàm ma_hoa(tu) sẵn sàng nhận bất kỳ chuỗi nào tạo từ 4 chữ T, r, ă, m.",
      micro: '<span class="tv-chip">def ma_hoa(tu)</span><span class="tv-chip hi">Đã nạp hàm</span>'
    },
    {
      realLife: "Giống dây chuyền tự động: soi từng chữ cái trong từ vào bảng bang_so rồi đẩy ra cả hàng số nguyên.",
      liveRun: "List comprehension tra lần lượt bang_so[ch] và trả về danh sách [1, 2, 3, 4].",
      micro: '<span class="tv-chip">[bang_so[ch]…]</span><span class="tv-chip hi">→ [1, 2, 3, 4]</span>'
    },
    {
      realLife: "Giống thả chữ 'Trăm' vào phễu máy dịch rồi hứng lấy khay số kết quả đặt vào hộp 'ket_qua'.",
      liveRun: "Biến ket_qua nhận giá trị [1, 2, 3, 4] (khi dùng stoi thật của Truyện Kiều sẽ là [24, 44, 75, 39]).",
      micro: '<span class="tv-chip">"Trăm"</span><span class="tv-chip hi">ket_qua = [1, 2, 3, 4]</span>'
    },
    {
      realLife: "Giống dán nhãn giải thích rõ ràng lên khay số trước khi đưa lên màn hình trình chiếu.",
      liveRun: "Colab in: Chữ 'Trăm' đổi thành số: [1, 2, 3, 4] — đủ 5 viên gạch Python cốt lõi để học tiếp Bài 02.",
      micro: '<span class="tv-chip hi">print(f"...")</span><span class="tv-chip">[1, 2, 3, 4]</span>'
    }
  ];

  // ==================== BÀI 02 ====================
  store["02_5"] = [
    {
      realLife: "Giống gọi chuyên gia ngôn ngữ học mang bảng chữ cái chuẩn quốc tế vào phòng để kiểm tra dấu tiếng Việt.",
      liveRun: "Nạp module chuẩn unicodedata để xử lý hiện tượng chữ ghép dấu rời (NFD) sang chữ dựng sẵn (NFC).",
      micro: '<span class="tv-chip hi">import unicodedata</span><span class="tv-chip">Chuẩn Unicode</span>'
    },
    {
      realLife: "Giống mở nguyên cuốn Truyện Kiều bản điện tử bằng kính đọc chuẩn UTF-8 để chữ không bị biến thành ký tự lạ.",
      liveRun: "Đọc toàn bộ file truyen_kieu.txt vào chuỗi raw_text (~104 nghìn ký tự trước khi chuẩn hóa).",
      micro: '<span class="tv-chip">truyen_kieu.txt</span><span class="tv-chip hi">UTF-8 read()</span>'
    },
    {
      realLife: "Giống gộp chữ 'a' và dấu sắc rời rạc thành một khối chữ 'á' duy nhất — nhờ vậy từ điển không bị phình to vì trùng lặp.",
      liveRun: "Sau unicodedata.normalize(\"NFC\", raw_text), toàn bộ chữ tiếng Việt được gộp chuẩn còn đúng 103.920 ký tự.",
      micro: '<span class="tv-chip">a + ́ → á</span><span class="tv-chip hi">NFC: 103,920 chars</span>'
    },
    {
      realLife: "Giống cân xem sau khi dọn sạch dấu tách rời thì cả kho sách còn lại chính xác bao nhiêu chữ.",
      liveRun: "Colab in chính xác: Tổng số ký tự: 103920 (trùng với mốc dữ liệu gốc toàn khóa học).",
      micro: '<span class="tv-chip">len(text)</span><span class="tv-chip hi">103,920</span>'
    },
    {
      realLife: "Giống lật trang đầu tiên đọc thử hai câu mở màn để kiểm tra dấu thanh và xuống dòng có đẹp không.",
      liveRun: "Colab in 56 ký tự đầu: \"Trăm năm trong cõi người ta,\\nChữ tài chữ mệnh khéo là...\"",
      micro: '<span class="tv-chip">text[:56]</span><span class="tv-chip hi">Trăm năm trong cõi…</span>'
    }
  ];

  store["02_7"] = [
    {
      realLife: "Giống gom hết 103.920 viên gạch chữ cái lại, bỏ hết những viên giống nhau, chỉ giữ lại mỗi loại đúng 1 mẫu rồi xếp theo thứ tự.",
      liveRun: "chars chứa đúng 126 ký tự duy nhất từ '\\n', ' ' đến chữ hoa, thường, dấu câu và đầy đủ chữ Việt có dấu.",
      micro: '<span class="tv-chip">103,920 → set</span><span class="tv-chip hi">126 ký tự duy nhất</span>'
    },
    {
      realLife: "Giống đếm xem bảng chữ cái mẫu vừa lọc ra có tất cả bao nhiêu ô.",
      liveRun: "Biến vocab_size = 126 (đây chính là kích thước đầu ra 126 chiều xuyên suốt từ Bigram đến GPT mini).",
      micro: '<span class="tv-chip">vocab_size</span><span class="tv-chip hi">= 126</span>'
    },
    {
      realLife: "Giống đánh số thứ tự từ 0 đến 125 cho từng ô chữ cái rồi ghi vào sổ tra xuôi: đưa chữ → ra số.",
      liveRun: "Từ điển stoi có 126 mục; ví dụ '\\n'→0, ' '→1, 'T'→24, 'r'→44, 'ă'→75, 'm'→39, 'n'→40.",
      micro: '<span class="tv-chip">\'\\n\':0</span><span class="tv-chip">\' \':1</span><span class="tv-chip hi">\'T\':24</span><span class="tv-chip">\'ă\':75</span>'
    },
    {
      realLife: "Giống in thêm mặt sau của cuốn sổ để tra ngược: đưa con số 0..125 → đọc lại ra đúng mặt chữ.",
      liveRun: "Từ điển itos đảo ngược 126 cặp: itos[24] = 'T', itos[75] = 'ă', itos[1] = ' '.",
      micro: '<span class="tv-chip">24→\'T\'</span><span class="tv-chip">75→\'ă\'</span><span class="tv-chip hi">126 cặp ngược</span>'
    },
    {
      realLife: "Giống thử rút hai tờ chữ 'T' và 'ă' ra kiểm tra số thứ tự đóng dấu trên bảng chữ cái.",
      liveRun: "Colab in: Số token: 126 | Mã chữ T: 24 | Mã chữ ă: 75.",
      micro: '<span class="tv-chip">token: 126</span><span class="tv-chip">T=24</span><span class="tv-chip hi">ă=75</span>'
    }
  ];

  store["02_9"] = [
    {
      realLife: "Giống đặt tên cho cỗ máy mã hóa (Tokenizer chiều đi): nhét câu tiếng Việt vào cửa bên trái.",
      liveRun: "Khai báo hàm encode(s) dùng bảng stoi gồm 126 ký tự của Truyện Kiều.",
      micro: '<span class="tv-chip">str → [int]</span><span class="tv-chip hi">encode(s)</span>'
    },
    {
      realLife: "Giống máy đọc từng ký tự trong câu, đối chiếu sổ stoi và nhả ra một băng số nguyên.",
      liveRun: "Với s = \"Trăm năm\", biểu thức trả về [24, 44, 75, 39, 1, 40, 75, 39].",
      micro: '<span class="tv-chip">T:24 r:44 ă:75 m:39</span><span class="tv-chip hi">␣:1 n:40 ă:75 m:39</span>'
    },
    {
      realLife: "Giống lắp thêm cỗ máy giải mã đặt đối diện (Tokenizer chiều về): nhận băng số nguyên vào để dịch ngược.",
      liveRun: "Khai báo hàm decode(ids) dùng bảng itos để khôi phục văn bản cho người đọc.",
      micro: '<span class="tv-chip">[int] → str</span><span class="tv-chip hi">decode(ids)</span>'
    },
    {
      realLife: "Giống dịch từng con số qua sổ itos thành chữ rời rồi dán sát vào nhau không chừa kẽ hở.",
      liveRun: "Lệnh \"\".join(...) ghép ['T','r','ă','m',' ','n','ă','m'] thành chuỗi \"Trăm năm\" nguyên vẹn.",
      micro: '<span class="tv-chip">itos[i]</span><span class="tv-chip hi">"".join(...)</span>'
    },
    {
      realLife: "Giống bỏ cụm 'Trăm năm' vào máy mã hóa xem dãy mã số thật chạy ra như thế nào.",
      liveRun: "ma_so = [24, 44, 75, 39, 1, 40, 75, 39] (đúng 8 token tương ứng 8 ký tự).",
      micro: '<span class="tv-chip hi">[24, 44, 75, 39, 1, 40, 75, 39]</span>'
    },
    {
      realLife: "Giống cho chạy khứ hồi: chữ → số → chữ để chắc chắn quá trình chuyển đổi không làm rơi một dấu thanh nào.",
      liveRun: "Colab in: [24, 44, 75, 39, 1, 40, 75, 39] -> Trăm năm (khớp 100%, không mất dấu).",
      micro: '<span class="tv-chip">8 IDs</span><span class="tv-chip hi">→ "Trăm năm" ✓</span>'
    }
  ];

  store["02_13"] = [
    {
      realLife: "Giống đổi sang dùng khay đựng số siêu tốc của PyTorch (Tensor) để GPU có thể tính hàng triệu phép nhân cùng lúc.",
      liveRun: "Nạp thư viện torch để chứa toàn bộ 103.920 token ID trong một tensor 1 chiều.",
      micro: '<span class="tv-chip hi">import torch</span><span class="tv-chip">Tensor engine</span>'
    },
    {
      realLife: "Giống chuyển toàn bộ cuốn Truyện Kiều từ chữ sang băng mã số dài hơn trăm nghìn ô, ép thành kiểu số nguyên 64-bit.",
      liveRun: "data là torch.Tensor shape (103920,), dtype=torch.int64; 8 phần tử đầu là [24, 44, 75, 39, 1, 40, 75, 39].",
      micro: '<span class="tv-chip">shape: (103920,)</span><span class="tv-chip hi">dtype: long</span>'
    },
    {
      realLife: "Giống lấy thước đo 90% chiều dài cuộn sách để vạch ranh giới giữa phần ôn tập và phần đề thi giấu kín.",
      liveRun: "n = int(0.9 * 103920) = 93528 ký tự (gần 2.930 câu đầu Truyện Kiều).",
      micro: '<span class="tv-chip">0.9 × 103,920</span><span class="tv-chip hi">n = 93,528</span><span class="tv-bar"><span style="width:90%"></span></span>'
    },
    {
      realLife: "Giống cắt 90% đầu cuộn sách đưa cho AI học ngày học đêm.",
      liveRun: "train_data = data[:93528] có 93.528 token (mọi mô hình Bigram, MLP, GPT đều chỉ được học trên phần này).",
      micro: '<span class="tv-chip hi">train_data: 93,528</span><span class="tv-chip">90%</span>'
    },
    {
      realLife: "Giống niêm phong 10% cuối sách vào két sắt làm đề thi thử để tránh tình trạng AI học thuộc lòng rồi tự chấm điểm cao.",
      liveRun: "val_data = data[93528:] có 10.392 token; Colab in: Train: 93528 | Val: 10392.",
      micro: '<span class="tv-chip">Train: 93,528</span><span class="tv-chip hi">Val: 10,392</span>'
    }
  ];

  store["02_16"] = [
    {
      realLife: "Giống quy định khung kính lúp chỉ nhìn được tối đa 8 ô chữ một lần khi luyện đoán chữ tiếp theo.",
      liveRun: "Đặt block_size = 8 (mỗi cửa sổ ngữ cảnh chứa 8 token liên tiếp từ train_data).",
      micro: '<span class="tv-chip hi">block_size = 8</span><span class="tv-chip">8 bước học/mẫu</span>'
    },
    {
      realLife: "Giống chép 8 chữ đầu tiên của 'Trăm năm' lên mặt trước tấm thẻ học tập làm đề bài x.",
      liveRun: "x = train_data[0:8] = [24, 44, 75, 39, 1, 40, 75, 39] (tương ứng \"Trăm năm\").",
      micro: '<span class="tv-chip">x</span><span class="tv-chip hi">[24,44,75,39,1,40,75,39]</span>'
    },
    {
      realLife: "Giống trượt khung giấy sang phải đúng 1 ô để lấy đáp án chữ kế tiếp cho từng vị trí.",
      liveRun: "y = train_data[1:9] = [44, 75, 39, 1, 40, 75, 39, 1] (tương ứng \"răm năm \").",
      micro: '<span class="tv-chip">y (dịch +1)</span><span class="tv-chip hi">[44,75,39,1,40,75,39,1]</span>'
    },
    {
      realLife: "Giống mở từng nấc một từ chỉ 1 chữ mồi cho tới khi nhìn đủ cả 8 chữ để rút ra 8 bài tập từ 1 đoạn duy nhất.",
      liveRun: "t chạy từ 0 đến 7, tạo đủ 8 cặp (ngữ cảnh → đáp án) có độ dài từ 1 đến 8 token.",
      micro: '<span class="tv-chip">t=0..7</span><span class="tv-chip hi">8 bài tập từ 1 đoạn</span>'
    },
    {
      realLife: "Giống che phần sau lại: lúc mới thấy 'T' phải đoán 'r'; thấy 'Tr' đoán 'ă'; thấy đủ 'Trăm năm' phải đoán dấu cách.",
      liveRun: "t=0: [24] → 44 ('T'→'r'); ...; t=7: [24,44,75,39,1,40,75,39] → 1 ('Trăm năm'→' ').",
      micro: '<span class="tv-chip">[24]→44</span><span class="tv-chip">[24,44]→75</span><span class="tv-chip hi">[8 số]→1</span>'
    }
  ];

  // ==================== BÀI 03 ====================
  store["03_5"] = [
    {
      realLife: "Giống kẻ sẵn một bảng cờ caro khổng lồ 126 hàng × 126 cột, mọi ô đều đang ghi số 0 để đếm cặp chữ đi liền nhau.",
      liveRun: "Tensor N có kích thước (126, 126) với 15.876 ô nguyên 32-bit, toàn bộ khởi đầu bằng 0.",
      micro: '<span class="tv-chip">N: 126 × 126</span><span class="tv-chip hi">15,876 ô = 0</span>'
    },
    {
      realLife: "Giống trượt hai ngón tay song song trên dòng chữ: ngón trái chỉ chữ đứng trước (a), ngón phải chỉ chữ đứng ngay sau (b).",
      liveRun: "Vòng lặp trượt qua đúng 93.527 cặp ký tự liên tiếp trong train_data (từ cặp đầu 'T'→'r' đến hết tập train).",
      micro: '<span class="tv-chip">93,527 cặp (a, b)</span><span class="tv-chip hi">zip trượt +1</span>'
    },
    {
      realLife: "Giống mỗi lần gặp cặp (a, b) lại vạch thêm 1 nét phấn vào đúng ô hàng a, cột b trên bảng lớn.",
      liveRun: "N[a, b] tăng dần; ví dụ sau khi duyệt hết train_data, hàng chữ 't' tích lũy tổng 3.916 lần xuất hiện.",
      micro: '<span class="tv-chip">N[a, b] += 1</span><span class="tv-chip hi">Hàng \'t\': 3,916 lượt</span>'
    },
    {
      realLife: "Giống nhìn vào ô giao giữa hàng 't' và cột 'h' xem trong Truyện Kiều chữ 't' hay đi kèm 'h' nhiều cỡ nào.",
      liveRun: "Sau chữ 't', cặp 't'+' ' gặp 1.175 lần (~30%), tiếp theo là 't'+'h' (như 'thương', 'thấy') cũng rất cao.",
      micro: '<span class="tv-chip">N[t, ␣] = 1,175 (30%)</span><span class="tv-chip hi">N[t, h] cao kế tiếp</span>'
    }
  ];

  store["03_8"] = [
    {
      realLife: "Giống bỏ trước mỗi ô trong bảng đúng 1 đồng xu dự phòng (Laplace smoothing) để không cặp chữ nào bị kết án 0% tuyệt đối rồi gây lỗi log(0).",
      liveRun: "Mọi ô trong P = (N + 1).float() đều ≥ 1.0 (ví dụ ô từng bằng 0 thành 1.0; ô 't'+' ' từ 1175 thành 1176.0).",
      micro: '<span class="tv-chip">N + 1</span><span class="tv-chip hi">Không còn ô 0%</span>'
    },
    {
      realLife: "Giống cộng tổng số lượt xuất hiện trên từng hàng ngang để biết mỗi chữ cái làm điểm xuất phát tổng cộng bao nhiêu lần.",
      liveRun: "row_sums có shape (126, 1): tổng hàng chữ 't' là 3.916 + 126 = 4.042 (do cộng 1 vào 126 cột).",
      micro: '<span class="tv-chip">shape (126, 1)</span><span class="tv-chip hi">keepdim=True</span>'
    },
    {
      realLife: "Giống chia số lượt của từng ô cho tổng hàng của chính nó để quy đổi số đếm thô thành tỷ lệ xác suất 0..1.",
      liveRun: "P có shape (126, 126): P[stoi['t'], stoi[' ']] ≈ 1176 / 4042 ≈ 0.291 (~29–30%).",
      micro: '<span class="tv-chip">P[t, ␣] ≈ 0.291</span><span class="tv-chip hi">Tổng hàng = 1.0</span><span class="tv-bar"><span style="width:29%"></span></span>'
    },
    {
      realLife: "Giống cộng thử toàn bộ tỷ lệ trên hàng đầu tiên xem có khớp tròn 100% (1.0) hay không.",
      liveRun: "Colab in: 1.0 (hoặc ~0.99999994 do sai số dấu phẩy động 32-bit), xác nhận P là phân phối xác suất hợp lệ.",
      micro: '<span class="tv-chip hi">sum(P[0]) = 1.0 ✓</span>'
    }
  ];

  store["03_10"] = [
    {
      realLife: "Giống đặt mũi kim vào vạch xuống dòng '\\n' để bắt đầu viết câu mới và chuẩn bị một tờ giấy trắng 'out'.",
      liveRun: "ix = 0 (itos[0] = '\\n' trong bảng 126 ký tự) và danh sách out = [] đang rỗng.",
      micro: '<span class="tv-chip">ix = 0 (\'\\n\')</span><span class="tv-chip hi">out = []</span>'
    },
    {
      realLife: "Giống bấm nút cho máy tự động quay vòng quay may mắn đúng 100 lần để viết một đoạn văn dài 100 ký tự.",
      liveRun: "Vòng lặp chạy 100 bước; mỗi bước chỉ phụ thuộc đúng 1 ký tự ix đứng ngay trước nó (tính chất Bigram).",
      micro: '<span class="tv-chip">100 bước</span><span class="tv-chip hi">1 chữ → 1 chữ</span>'
    },
    {
      realLife: "Giống rút đúng hàng xác suất của chữ hiện tại ra để xem những chữ nào dễ nối tiếp nhất.",
      liveRun: "Nếu vừa viết chữ 't', p = P[stoi['t']] cho thấy dấu cách (30%), 'h', 'r', 'i', 'u' chiếm phần lớn bánh xe.",
      micro: '<span class="tv-chip">p = P[ix]</span><span class="tv-chip hi">(126,) tổng = 1</span>'
    },
    {
      realLife: "Giống quay chiếc nón kỳ diệu mà ô nào xác suất càng lớn thì diện tích càng rộng — chữ hợp lý có cơ hội trúng cao hơn nhưng vẫn giữ nét ngẫu nhiên.",
      liveRun: "torch.multinomial(p, 1) chọn ra 1 chỉ số ix mới từ 0..125 theo trọng số xác suất trong p.",
      micro: '<span class="tv-chip">multinomial</span><span class="tv-chip hi">ix mới ∈ [0..125]</span>'
    },
    {
      realLife: "Giống tra lại bảng chữ cái để biến con số vừa quay trúng thành chữ tiếng Việt rồi ghi vào tờ giấy 'out'.",
      liveRun: "out nối thêm itos[ix] (ví dụ sau '\\n' quay trúng 'T', rồi 'h', 'ư', 'ơ', 'n', 'g'...).",
      micro: '<span class="tv-chip">out.append</span><span class="tv-chip hi">len(out) + 1</span>'
    },
    {
      realLife: "Giống ghép cả 100 chữ cái đã quay thành một đoạn thơ Bigram hoàn chỉnh để đọc thử.",
      liveRun: "Đoạn thơ sinh ra đúng âm sắc tiếng Việt (có thanh điệu, khoảng trắng) nhưng hay lạc nghĩa vì Bigram chỉ nhớ 1 chữ trước đó.",
      micro: '<span class="tv-chip hi">100 ký tự thơ Kiều</span><span class="tv-chip">Đúng âm, còn đứt mạch</span>'
    }
  ];

  store["03_14"] = [
    {
      realLife: "Giống mở biên bản chấm thi với ô tổng điểm log ban đầu bằng 0 và bộ đếm số câu đã chấm bằng 0.",
      liveRun: "Khởi tạo log_likelihood = 0.0 và n = 0 trước khi quét qua tập kiểm định val_data.",
      micro: '<span class="tv-chip">LL = 0.0</span><span class="tv-chip">n = 0</span>'
    },
    {
      realLife: "Giống đưa từng cặp chữ liên tiếp trong 10% đề thi niêm phong ra cho mô hình đoán xem nó tự tin bao nhiêu phần trăm.",
      liveRun: "Vòng lặp chạy qua 10.391 cặp liên tiếp của val_data (tổng 10.392 token cuối Truyện Kiều).",
      micro: '<span class="tv-chip">val_data</span><span class="tv-chip hi">10,391 cặp thi</span>'
    },
    {
      realLife: "Giống xem trong bảng xác suất P, mô hình từng đặt cược bao nhiêu % cho đúng đáp án b xảy ra ngay sau chữ a.",
      liveRun: "Nếu cặp thật là ('t', ' '), prob ≈ 0.291; nếu cặp hiếm gặp, prob rất nhỏ (ví dụ ~0.0002).",
      micro: '<span class="tv-chip">prob = P[a, b]</span><span class="tv-chip hi">VD: 0.291</span>'
    },
    {
      realLife: "Giống đổi xác suất nhân nhau thành log cộng dồn: đoán đúng xác suất càng cao thì điểm log càng sát 0, đoán sai bị phạt âm rất nặng.",
      liveRun: "Cộng dồn torch.log(prob) qua n = 10.391 cặp: log_likelihood ≈ -23.588.",
      micro: '<span class="tv-chip">ln(0.291) ≈ -1.23</span><span class="tv-chip hi">Σ ≈ -23,588</span>'
    },
    {
      realLife: "Giống đổi dấu thành điểm phạt dương và chia trung bình cho 10.391 lượt thi để ra một con số NLL Loss duy nhất (càng nhỏ càng giỏi).",
      liveRun: "Val Bigram NLL Loss = -(-23588) / 10391 ≈ 2.27 — mốc chuẩn đầu tiên để MLP và GPT mini vượt qua!",
      micro: '<span class="tv-chip hi">Val Loss ≈ 2.27</span><span class="tv-chip">e^2.27 ≈ 9.7 lựa chọn</span>'
    }
  ];

  // ==================== BÀI 04 ====================
  store["04_11"] = [
    {
      realLife: "Giống học sinh làm bài kiểm tra thử bằng kiến thức hiện tại của các núm vặn trọng số trước khi xem đáp án.",
      liveRun: "Từ lô đầu vào x, mô hình Bigram Neural xuất ra bảng điểm thô logits kích thước (B*T, 126).",
      micro: '<span class="tv-chip">Forward</span><span class="tv-chip hi">logits: 126 điểm/vị trí</span>'
    },
    {
      realLife: "Giống thầy giáo chấm bài bằng thước đo Cross-Entropy: so 126 điểm đoán với chữ đáp án y để tính điểm phạt.",
      liveRun: "Lúc mới khởi tạo ngẫu nhiên, loss ≈ ln(126) ≈ 4.84; sau khi học, loss tụt dần về ~2.27.",
      micro: '<span class="tv-chip">4.84 → 2.27</span><span class="tv-chip hi">Cross-Entropy Loss</span><span class="tv-bar"><span style="width:47%"></span></span>'
    },
    {
      realLife: "Giống lau sạch bảng nháp của lượt học trước đó để mũi tên chỉ hướng chỉnh sửa không bị cộng dồn sai lệch.",
      liveRun: "Xóa sạch mọi .grad trên ma trận trọng số 126×126 trước khi tính gradient lượt mới.",
      micro: '<span class="tv-chip">zero_grad</span><span class="tv-chip hi">grad = None</span>'
    },
    {
      realLife: "Giống lên dây đàn guitar: nghe độ lệch của nốt nhạc để xác định cần vặn mỗi chốt theo chiều tăng hay giảm và vặn mạnh tới đâu.",
      liveRun: "Autograd tính đạo hàm ∂loss/∂W cho toàn bộ 15.876 tham số của bảng Embedding 126×126.",
      micro: '<span class="tv-chip">loss.backward()</span><span class="tv-chip hi">15,876 gradients</span>'
    },
    {
      realLife: "Giống thật sự đưa tay vặn nhẹ toàn bộ các chốt đàn theo đúng hướng vừa đo để tiếng đàn chuẩn hơn một chút.",
      liveRun: "Cập nhật W ← W - lr * grad; điểm loss trung bình nhích giảm sau mỗi bước tối ưu.",
      micro: '<span class="tv-chip hi">optimizer.step()</span><span class="tv-chip">Cập nhật trọng số</span>'
    }
  ];

  store["04_14"] = [
    {
      realLife: "Giống lập bản vẽ khuôn mẫu cho một máy đoán chữ có khả năng tự học trọng số trong PyTorch.",
      liveRun: "Định nghĩa lớp BigramNeuralModel kế thừa nn.Module để quản lý tham số, GPU và lưu file .pt.",
      micro: '<span class="tv-chip">class</span><span class="tv-chip hi">nn.Module</span>'
    },
    {
      realLife: "Giống phần hướng dẫn lắp đặt các ngăn linh kiện ngay khi vừa xuất xưởng chiếc máy mới.",
      liveRun: "Nhận vocab_size = 126 để dựng bảng tham số khớp đúng bộ từ điển Truyện Kiều.",
      micro: '<span class="tv-chip">__init__</span><span class="tv-chip hi">vocab_size = 126</span>'
    },
    {
      realLife: "Giống lắp một tủ bảng 126 ngăn kéo: mỗi ngăn (1 chữ cái) chứa sẵn 126 núm vặn điểm số cho chữ đứng kế tiếp.",
      liveRun: "Tạo self.token_embedding_table có đúng 126 × 126 = 15.876 tham số học được.",
      micro: '<span class="tv-chip">Embedding(126,126)</span><span class="tv-chip hi">15,876 params</span>'
    },
    {
      realLife: "Giống quy trình khi máy nhận lô đề bài idx: có thể kèm đáp án targets (lúc học) hoặc không (lúc sáng tác thơ).",
      liveRun: "idx thường có shape (32, 8); khi generate thì targets=None.",
      micro: '<span class="tv-chip">idx: (32, 8)</span><span class="tv-chip hi">targets optional</span>'
    },
    {
      realLife: "Giống mỗi chữ trong 32 đoạn thơ tự mở đúng ngăn kéo mang mã số của mình để lấy 126 điểm dự đoán.",
      liveRun: "logits nhận shape (32, 8, 126): 256 vị trí, mỗi vị trí giữ 126 điểm logits.",
      micro: '<span class="tv-chip">(32, 8)</span><span class="tv-chip hi">→ (32, 8, 126)</span>'
    },
    {
      realLife: "Giống xếp 32×8 bài đoán thành một hàng dọc 256 dòng thẳng tắp để chấm Cross-Entropy một lượt cho gọn.",
      liveRun: "logits.view(-1, 126) thành (256, 126), targets.view(-1) thành (256,); loss hội tụ về ~2.27 như bảng đếm.",
      micro: '<span class="tv-chip">(256, 126)</span><span class="tv-chip hi">loss → ~2.27</span>'
    }
  ];

  store["04_15"] = [
    {
      realLife: "Giống đặt chiếc máy BigramNeuralModel mới xuất xưởng lên bàn làm việc (GPU) chuẩn bị cho ca huấn luyện.",
      liveRun: "Khởi tạo model với 15.876 tham số ngẫu nhiên trên GPU/CPU; loss ban đầu ~4.84.",
      micro: '<span class="tv-chip">15,876 params</span><span class="tv-chip hi">loss đầu ~4.84</span>'
    },
    {
      realLife: "Giống thuê một kỹ sư trưởng AdamW phụ trách điều chỉnh tự động toàn bộ 15.876 núm vặn với tốc độ học lr=0.01.",
      liveRun: "AdamW giữ nhịp học 1e-2 (phù hợp mô hình 1 lớp đơn giản, hội tụ rất nhanh).",
      micro: '<span class="tv-chip">AdamW</span><span class="tv-chip hi">lr = 0.01</span>'
    },
    {
      realLife: "Giống mở lịch luyện tập kéo dài đúng 3.000 hiệp liên tục từ sáng tới chiều.",
      liveRun: "Vòng lặp chạy step = 0..2999 (~2–3 giây trên GPU T4 Colab cho mô hình Bigram).",
      micro: '<span class="tv-chip">3,000 steps</span><span class="tv-chip hi">~3s trên T4</span>'
    },
    {
      realLife: "Giống mỗi hiệp lại rút ngẫu nhiên 32 mảnh thơ 8 chữ từ phần sách học train_data để làm đề kiểm tra.",
      liveRun: "xb và yb đều có shape (32, 8) cắt ngẫu nhiên trong 93.528 token của train_data.",
      micro: '<span class="tv-chip">train_data</span><span class="tv-chip hi">xb, yb: (32, 8)</span>'
    },
    {
      realLife: "Giống cho máy làm cả 256 câu đoán của lô đó và ghi nhận ngay điểm phạt trung bình của hiệp này.",
      liveRun: "loss giảm dần theo tiến độ: step 0 (~4.84) → step 500 (~2.65) → step 3000 (~2.27).",
      micro: '<span class="tv-chip">4.84 → 2.65</span><span class="tv-chip hi">→ 2.27</span><span class="tv-bar"><span style="width:85%"></span></span>'
    },
    {
      realLife: "Giống thực hiện liên hoàn 3 động tác chuẩn: lau nháp cũ → đo sai số từng núm → vặn chỉnh cho hiệp sau thông minh hơn.",
      liveRun: "Sau 3.000 lượt cập nhật, bảng Embedding 126×126 tự khám phá ra quy luật xác suất giống hệt bảng đếm Bài 03!",
      micro: '<span class="tv-chip">zero_grad</span><span class="tv-chip">backward</span><span class="tv-chip hi">step ✓</span>'
    }
  ];
})(window);
