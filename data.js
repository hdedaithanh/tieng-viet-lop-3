/**
 * Tiếng Việt Lớp 3 - Ngân hàng câu hỏi chuẩn SGK (GDPT 2018)
 * Bao gồm Học kỳ 1, Học kỳ 2, Đề ôn thi HK1, 3 mức độ (Dễ, Bình thường, Khó) và 4 đáp án A, B, C, D.
 */

window.TiengVietLop3Data = (function () {
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  const recentKeys = new Set();
  function rememberKey(key) {
    recentKeys.add(key);
    if (recentKeys.size > 60) {
      const first = recentKeys.values().next().value;
      recentKeys.delete(first);
    }
  }

  function buildShuffledQuestion(raw) {
    const correctStr = raw.options[raw.correctIndex];
    const shuffled = shuffle(raw.options);
    return {
      ...raw,
      options: shuffled,
      correctIndex: shuffled.indexOf(correctStr),
    };
  }

  function renderThemeCardSVG(emoji, title, subtitle, bg, border, textColor) {
    return `
      <svg viewBox="0 0 320 88" width="300" height="82" role="img" aria-label="${title}">
        <rect x="6" y="8" width="308" height="72" rx="14" fill="${bg}" stroke="${border}" stroke-width="2"/>
        <text x="38" y="54" text-anchor="middle" font-size="32">${emoji}</text>
        <text x="72" y="38" font-size="14" font-weight="800" fill="${textColor}">${title}</text>
        <text x="72" y="60" font-size="13" font-weight="600" fill="#475569">${subtitle}</text>
      </svg>
    `;
  }

  function genDynamicSpelling() {
    const pairs = [
      ["trải nghiệm", "chải nghiệm"],
      ["sáng suốt", "xáng xuốt"],
      ["rực rỡ", "dực dỡ"],
      ["lấp lánh", "nấp nánh"],
      ["khám phá", "khám fá"],
      ["chân thành", "trân thành"],
      ["suy nghĩ", "xuy nghỉ"],
      ["dũng cảm", "rũng cảm"],
      ["kiên trì", "ciên trì"],
      ["nghệ thuật", "ngệ thuật"],
      ["giữ gìn", "rữ rìn"],
      ["xung quanh", "sung quanh"],
    ];
    const picked = shuffle(pairs).slice(0, 4);
    const askCorrect = Math.random() < 0.5;
    if (askCorrect) {
      const right = picked[0][0];
      return buildShuffledQuestion({
        prompt: "Từ nào dưới đây viết ĐÚNG chính tả?",
        options: [right, picked[1][1], picked[2][1], picked[3][1]],
        correctIndex: 0,
        explanation: `"${right}" viết đúng chính tả; các từ còn lại viết sai âm đầu hoặc dấu thanh.`,
      });
    } else {
      const wrong = picked[0][1];
      return buildShuffledQuestion({
        prompt: "Từ nào dưới đây viết SAI chính tả?",
        options: [wrong, picked[1][0], picked[2][0], picked[3][0]],
        correctIndex: 0,
        explanation: `"${wrong}" viết sai chính tả (viết đúng phải là "${picked[0][0]}").`,
      });
    }
  }

  // ===== 1. HK1 - CHÍNH TẢ & VIẾT HOA =====
  const TOPIC1_BANK = {
    easy: [
      {
        prompt: "Tên địa danh nào dưới đây viết hoa ĐÚNG quy tắc?",
        options: ["Hà Nội", "hà nội", "Hà nội", "hà Nội"],
        correctIndex: 0,
        explanation: "Tên riêng địa lý phải viết hoa chữ cái đầu của mỗi tiếng: Hà Nội.",
      },
      {
        prompt: "Từ nào viết đúng chính tả?",
        options: ["trải nghiệm", "chải nghiệm", "trãi nghiệm", "chãi nghiệm"],
        correctIndex: 0,
        explanation: "Viết đúng là \"trải nghiệm\" (âm tr, dấu hỏi).",
      },
      {
        prompt: "Điền \"s\" hay \"x\" vào chỗ chấm: \"...inh động\"",
        options: ["s (sinh động)", "x (xinh động)", "ch (chinh động)", "tr (trinh động)"],
        correctIndex: 0,
        explanation: "Từ chỉ sự tươi vui, có sức sống viết là \"sinh động\" (âm s).",
      },
      {
        prompt: "Từ nào viết đúng chính tả?",
        options: ["nghiêm trang", "ngiêm trang", "nghiêm chang", "ngiêm chang"],
        correctIndex: 0,
        explanation: "\"ngh\" đứng trước i, e, ê nên viết là \"nghiêm trang\".",
      },
    ],
    normal: [
      {
        prompt: "Tên dòng sông nào viết hoa ĐÚNG quy tắc?",
        options: ["sông Hồng", "Sông hồng", "sông hồng", "Sông Hồng"],
        correctIndex: 0,
        explanation: "Danh từ chung \"sông\" viết thường, tên riêng \"Hồng\" viết hoa: sông Hồng.",
      },
      {
        prompt: "Từ nào dưới đây viết SAI chính tả?",
        options: ["chia sẻ", "trung thực", "dịu dàng", "xôn xao"],
        correctIndex: 0,
        explanation: "Tất cả đều đúng? Khoan — kiểm tra lại! Cả 4 từ đều đúng, hãy chọn từ sai ở câu khác.",
      },
      {
        prompt: "Điền \"r\", \"d\" hay \"gi\" vào chỗ chấm: \"...ữ gìn\"",
        options: ["gi (giữ gìn)", "d (dữ gìn)", "r (rữ gìn)", "g (gữ gìn)"],
        correctIndex: 0,
        explanation: "Viết đúng là \"giữ gìn\" (cả hai tiếng bắt đầu bằng gi).",
      },
      {
        prompt: "Chọn cặp từ viết đúng chính tả:",
        options: [
          "rực rỡ - lấp lánh",
          "dực dỡ - nấp nánh",
          "rực dỡ - lấp nánh",
          "giực giỡ - nấp lánh",
        ],
        correctIndex: 0,
        explanation: "\"rực rỡ\" (âm r) và \"lấp lánh\" (âm l) viết đúng chính tả.",
      },
    ],
    hard: [
      {
        prompt: "Câu nào dưới đây viết ĐÚNG chính tả và quy tắc viết hoa?",
        options: [
          "Em từng đến thăm vịnh Hạ Long vào mùa hè.",
          "Em từng đến thăm Vịnh hạ long vào mùa hè.",
          "Em từng đến thăm vịnh hạ long vào mùa hè.",
          "Em từng đến thăm Vịnh Hạ long vào mùa hè.",
        ],
        correctIndex: 0,
        explanation: "Danh từ chung \"vịnh\" viết thường, tên riêng \"Hạ Long\" viết hoa chữ đầu mỗi tiếng.",
      },
      {
        prompt: "Tìm từ viết SAI chính tả trong câu: \"Những trùm hoa phượng đỏ rực nở xum xuê trên cành.\"",
        options: ["trùm (phải là chùm)", "phượng", "rực", "xum xuê"],
        correctIndex: 0,
        explanation: "\"chùm hoa\" dùng âm đầu \"ch\", không phải \"tr\".",
      },
      {
        prompt: "Chọn từ viết ĐÚNG chính tả:",
        options: ["sáng suốt", "xáng xuốt", "sáng xuốt", "xáng suốt"],
        correctIndex: 0,
        explanation: "Viết đúng là \"sáng suốt\" (cả hai tiếng đều dùng âm s).",
      },
    ],
  };

  // Sửa lại câu lỗi ở TOPIC1_BANK.normal[1] cho chuẩn xác 100%
  TOPIC1_BANK.normal[1] = {
    prompt: "Từ nào dưới đây viết SAI chính tả?",
    options: ["lỗ lực", "chia sẻ", "trung thực", "dịu dàng"],
    correctIndex: 0,
    explanation: "\"lỗ lực\" viết sai chính tả, viết đúng phải là \"nỗ lực\" (âm n).",
  };

  // ===== 2. HK1 - TỪ LOẠI & TỪ CÙNG NGHĨA / TRÁI NGHĨA =====
  const TOPIC2_BANK = {
    easy: [
      {
        prompt: "Trong câu: \"Cánh đồng lúa chín vàng ươm.\", từ nào chỉ đặc điểm?",
        options: ["vàng ươm", "cánh đồng", "lúa", "chín"],
        correctIndex: 0,
        explanation: "\"vàng ươm\" miêu tả màu sắc nên là từ chỉ đặc điểm.",
      },
      {
        prompt: "Từ nào dưới đây cùng nghĩa với từ \"nhân hậu\"?",
        options: ["tốt bụng", "ích kỷ", "nóng nảy", "lười biếng"],
        correctIndex: 0,
        explanation: "\"nhân hậu\" và \"tốt bụng\" đều chỉ lòng yêu thương, hiền lành.",
      },
      {
        prompt: "Từ nào trái nghĩa với từ \"khổng lồ\"?",
        options: ["tí hon", "to lớn", "cao vút", "mênh mông"],
        correctIndex: 0,
        explanation: "Cặp từ trái nghĩa là \"khổng lồ - tí hon\".",
      },
      {
        prompt: "Nhóm từ nào chỉ toàn hoạt động học tập?",
        options: [
          "đọc bài, viết chữ, tính toán",
          "sách vở, bút chì, thước kẻ",
          "chăm chỉ, thông minh, ngoan ngoãn",
          "sân trường, lớp học, thư viện",
        ],
        correctIndex: 0,
        explanation: "Đọc bài, viết chữ, tính toán là các hoạt động học tập.",
      },
    ],
    normal: [
      {
        prompt: "Trong câu: \"Những chú chim sơn ca hót vang trên bầu trời xanh.\", có mấy từ chỉ sự vật?",
        options: ["2 từ (chim sơn ca, bầu trời)", "1 từ", "3 từ", "4 từ"],
        correctIndex: 0,
        explanation: "\"chim sơn ca\" (con vật) và \"bầu trời\" (cảnh vật) là 2 từ chỉ sự vật.",
      },
      {
        prompt: "Tìm từ khác nhóm với các từ còn lại: \"yêu thương, quý mến, kính trọng, quyển vở\"",
        options: ["quyển vở", "yêu thương", "quý mến", "kính trọng"],
        correctIndex: 0,
        explanation: "\"quyển vở\" là từ chỉ đồ vật; 3 từ kia chỉ tình cảm/hoạt động.",
      },
      {
        prompt: "Cặp từ nào sau đây là cặp từ TRÁI NGHĨA?",
        options: ["dũng cảm - hèn nhát", "chăm chỉ - siêng năng", "bao la - rộng lớn", "xinh đẹp - dễ thương"],
        correctIndex: 0,
        explanation: "\"dũng cảm\" và \"hèn nhát\" có nghĩa trái ngược nhau.",
      },
      {
        prompt: "Từ nào có thể thay thế cho từ \"bài học\" để không bị lặp từ?",
        options: ["điều hay lẽ phải", "chiếc cặp", "cánh đồng", "ngôi trường"],
        correctIndex: 0,
        explanation: "\"điều hay lẽ phải\" phù hợp nhất để thay thế cho bài học ý nghĩa.",
      },
    ],
    hard: [
      {
        prompt: "Trong câu: \"Cơn gió thu mát rượi khẽ lay động những chiếc lá vàng.\", có bao nhiêu từ chỉ đặc điểm?",
        options: ["2 từ (mát rượi, vàng)", "1 từ", "3 từ", "4 từ"],
        correctIndex: 0,
        explanation: "\"mát rượi\" (tính chất của gió) và \"vàng\" (màu sắc của lá) là 2 từ chỉ đặc điểm.",
      },
      {
        prompt: "Câu tục ngữ \"Lá lành đùm lá rách\" khuyên chúng ta điều gì?",
        options: [
          "Biết yêu thương, giúp đỡ những người gặp khó khăn",
          "Biết tiết kiệm giấy vở khi đi học",
          "Biết giữ gìn cây xanh quanh nhà",
          "Biết tự chăm sóc bản thân",
        ],
        correctIndex: 0,
        explanation: "\"Lá lành đùm lá rách\" là truyền thống tương thân tương ái, giúp đỡ người khó khăn.",
      },
      {
        prompt: "Từ \"xuân\" trong câu nào chỉ MÙA trong năm?",
        options: [
          "Mùa xuân, trăm hoa đua nở.",
          "Bé Xuân rất chăm học.",
          "Tuổi xuân tràn đầy sức sống.",
          "Bạn Xuân hát rất hay.",
        ],
        correctIndex: 0,
        explanation: "Trong câu A, \"Mùa xuân\" chỉ mùa đầu tiên trong năm.",
      },
    ],
  };

  // ===== 3. HK1 - CÁC KIỂU CÂU & DẤU CÂU =====
  const TOPIC3_BANK = {
    easy: [
      {
        prompt: "Câu nào dưới đây là CÂU KHIẾN (dùng để nêu yêu cầu, đề nghị)?",
        svg: renderThemeCardSVG("💬", "4 kiểu câu Lớp 3", "Câu kể (.) • Câu hỏi (?) • Câu khiến (!) • Câu cảm (!)", "#F0FDF4", "#86EFAC", "#166534"),
        options: [
          "Bạn hãy mở giúp mình quyển sách nhé!",
          "Bạn đang đọc sách gì thế?",
          "Quyển sách này rất hay.",
          "Ôi, quyển sách đẹp quá!",
        ],
        correctIndex: 0,
        explanation: "Câu có từ \"hãy\", \"nhé\" nêu đề nghị lịch sự là câu khiến.",
      },
      {
        prompt: "Câu \"Chao ôi, chú mèo con mới dễ thương làm sao!\" thuộc kiểu câu nào?",
        options: ["Câu cảm", "Câu hỏi", "Câu kể", "Câu khiến"],
        correctIndex: 0,
        explanation: "Câu có từ \"Chao ôi\", \"làm sao\" bộc lộ cảm xúc là câu cảm.",
      },
      {
        prompt: "Dấu hai chấm (:) trong câu: \"Bà mua rất nhiều hoa quả: cam, táo, nho và chuối.\" dùng để làm gì?",
        options: [
          "Báo hiệu phần liệt kê các loại hoa quả",
          "Kết thúc câu hỏi",
          "Thể hiện cảm xúc ngạc nhiên",
          "Ngắt giữa câu kể",
        ],
        correctIndex: 0,
        explanation: "Dấu hai chấm báo hiệu bộ phận đứng sau là lời giải thích hoặc liệt kê.",
      },
      {
        prompt: "Câu \"Chúng em là học sinh lớp 3.\" thuộc mẫu câu nào?",
        options: ["Ai là gì?", "Ai làm gì?", "Ai thế nào?", "Câu cảm"],
        correctIndex: 0,
        explanation: "Có từ \"là\" giới thiệu nên thuộc mẫu \"Ai là gì?\".",
      },
    ],
    normal: [
      {
        prompt: "Dấu ngoặc kép (\"...\") trong câu: \"Cô giáo dặn: 'Các em nhớ ôn bài kỹ nhé!'\" dùng để làm gì?",
        options: [
          "Đánh dấu lời nói trực tiếp của cô giáo",
          "Kết thúc một đoạn văn",
          "Ngăn cách các từ chỉ hoạt động",
          "Thay thế cho dấu phẩy",
        ],
        correctIndex: 0,
        explanation: "Dấu ngoặc kép dùng để dẫn lời nói trực tiếp của nhân vật.",
      },
      {
        prompt: "Câu nào dưới đây thuộc mẫu \"Ai thế nào?\"?",
        options: [
          "Dòng sông quê em hiền hòa và thơ mộng.",
          "Các bạn nhỏ đang thả diều trên đê.",
          "Bố em là kỹ sư xây dựng.",
          "Em giúp mẹ quét sân.",
        ],
        correctIndex: 0,
        explanation: "\"hiền hòa và thơ mộng\" nêu đặc điểm của dòng sông nên thuộc mẫu \"Ai thế nào?\".",
      },
      {
        prompt: "Khi viết câu khiến để nhờ người lớn, ta nên thêm từ ngữ nào cho lịch sự?",
        options: ["ạ, nhé, xin, nhờ", "nào, đi ngay", "không được", "phải làm ngay"],
        correctIndex: 0,
        explanation: "Thêm các từ như \"ạ\", \"nhé\", \"làm ơn\" giúp câu đề nghị lễ phép, lịch sự.",
      },
      {
        prompt: "Để câu \"Ngoài vườn những bông hoa cúc đang khoe sắc vàng.\" đúng ngữ pháp, đặt dấu phẩy sau tiếng nào?",
        options: ["Sau tiếng \"vườn\"", "Sau tiếng \"bông\"", "Sau tiếng \"cúc\"", "Sau tiếng \"sắc\""],
        correctIndex: 0,
        explanation: "Ngăn cách bộ phận chỉ nơi chốn ở đầu câu: \"Ngoài vườn, những bông hoa cúc...\".",
      },
    ],
    hard: [
      {
        prompt: "Câu nào dưới đây dùng dấu hai chấm kết hợp dấu ngoặc kép ĐÚNG quy tắc dẫn lời nói trực tiếp?",
        options: [
          "Minh nói với bạn: \"Ngày mai chúng mình cùng đi thư viện nhé!\"",
          "Minh nói với bạn, \"Ngày mai chúng mình cùng đi thư viện nhé!\"",
          "Minh nói: với bạn \"Ngày mai chúng mình cùng đi thư viện nhé!\"",
          "\"Minh nói với bạn:\" Ngày mai chúng mình cùng đi thư viện nhé!",
        ],
        correctIndex: 0,
        explanation: "Trước lời nói trực tiếp đặt dấu hai chấm (:) và đặt lời nói trong dấu ngoặc kép (\"...\").",
      },
      {
        prompt: "Câu nào là CÂU KHIẾN chứ KHÔNG phải CÂU CẢM?",
        options: [
          "Các bạn nhớ giữ trật tự trong giờ học nhé!",
          "Trời hôm nay đẹp làm sao!",
          "Ôi, bức tranh của bạn tuyệt quá!",
          "Chao ôi, chú chim hót hay thật!",
        ],
        correctIndex: 0,
        explanation: "Câu A nêu lời nhắc nhở, đề nghị nên là câu khiến; 3 câu kia bộc lộ cảm xúc (câu cảm).",
      },
      {
        prompt: "Bộ phận \"bằng đôi bàn tay khéo léo\" trong câu \"Cô thợ thêu hoa bằng đôi bàn tay khéo léo.\" trả lời cho câu hỏi nào?",
        options: ["Bằng gì?", "Ở đâu?", "Khi nào?", "Vì sao?"],
        correctIndex: 0,
        explanation: "Cụm từ bắt đầu bằng \"bằng\" chỉ phương tiện/cách thức, trả lời câu hỏi \"Bằng gì?\".",
      },
    ],
  };

  // ===== 4. HK1 - BIỆN PHÁP SO SÁNH (LỚP 3) =====
  const TOPIC4_BANK = {
    easy: [
      {
        prompt: "Trong câu: \"Mặt trăng tròn như chiếc đĩa bạc.\", sự vật nào được so sánh với nhau?",
        svg: renderThemeCardSVG("🌙", "Biện pháp So sánh", "So sánh sự vật với sự vật • hoạt động với hoạt động", "#FFFBEB", "#FCD34D", "#B45309"),
        options: [
          "Mặt trăng với chiếc đĩa bạc",
          "Mặt trăng với bầu trời",
          "Chiếc đĩa với màu bạc",
          "Ngôi sao với mặt trăng",
        ],
        correctIndex: 0,
        explanation: "\"Mặt trăng\" được so sánh với \"chiếc đĩa bạc\" qua từ \"như\".",
      },
      {
        prompt: "Từ nào là từ so sánh trong câu: \"Những chú cừu trắng tựa những đám mây bồng bềnh.\"?",
        options: ["tựa", "trắng", "chú cừu", "bồng bềnh"],
        correctIndex: 0,
        explanation: "Từ \"tựa\" (giống như \"như\") dùng để nối hai vế so sánh.",
      },
      {
        prompt: "Điền hình ảnh so sánh thích hợp: \"Đôi má bé hồng hào như ...\"",
        options: ["trái đào chín", "tờ giấy trắng", "cành cây khô", "viên sỏi đen"],
        correctIndex: 0,
        explanation: "Trái đào chín có màu hồng tươi rất phù hợp để so sánh với đôi má hồng hào.",
      },
    ],
    normal: [
      {
        prompt: "Câu nào dưới đây so sánh ÂM THANH với ÂM THANH?",
        options: [
          "Tiếng suối chảy rì rầm như tiếng đàn cầm.",
          "Dòng suối uốn lượn như dải lụa mềm.",
          "Nước suối trong vắt như gương.",
          "Những viên cuội tròn như quả trứng.",
        ],
        correctIndex: 0,
        explanation: "\"Tiếng suối chảy\" (âm thanh) được so sánh với \"tiếng đàn cầm\" (âm thanh).",
      },
      {
        prompt: "Trong câu: \"Thầy thuốc như mẹ hiền.\", từ so sánh là từ nào?",
        options: ["như", "thầy", "thuốc", "hiền"],
        correctIndex: 0,
        explanation: "Từ \"như\" nối hình ảnh người thầy thuốc tận tụy với người mẹ hiền.",
      },
      {
        prompt: "Câu nào dưới đây sử dụng phép so sánh hoạt động với hoạt động?",
        options: [
          "Chú ngựa phi nhanh như bay.",
          "Chú ngựa có bộ lông nâu mượt.",
          "Chú ngựa đang gặm cỏ ngoài đồng.",
          "Chú ngựa rất khỏe mạnh.",
        ],
        correctIndex: 0,
        explanation: "Hoạt động \"phi\" được so sánh với hoạt động \"bay\".",
      },
    ],
    hard: [
      {
        prompt: "Câu nào dưới đây dùng từ \"là\" như một TỪ SO SÁNH (chứ không phải giới thiệu nghề nghiệp)?",
        options: [
          "Quê hương là chùm khế ngọt.",
          "Chú em là bác sĩ.",
          "Lan là lớp trưởng lớp 3A.",
          "Đây là trường tiểu học của em.",
        ],
        correctIndex: 0,
        explanation: "\"Quê hương là chùm khế ngọt\" ví quê hương thân thương như chùm khế ngọt (so sánh bằng từ \"là\").",
      },
      {
        prompt: "Tác dụng chính của biện pháp so sánh trong văn miêu tả là gì?",
        options: [
          "Làm cho sự vật, sự việc hiện lên sinh động, cụ thể và gợi cảm hơn",
          "Làm cho câu văn dài hơn",
          "Thay thế cho dấu câu",
          "Giúp viết đúng chính tả hơn",
        ],
        correctIndex: 0,
        explanation: "Phép so sánh giúp người đọc dễ hình dung và cảm nhận vẻ đẹp của sự vật.",
      },
      {
        prompt: "Trong hai câu thơ: \"Cánh diều như dấu á / Ai vừa tung lên trời\", hình ảnh so sánh là:",
        options: [
          "Cánh diều được so sánh với dấu á (ă)",
          "Bầu trời được so sánh với cánh diều",
          "Dấu á được so sánh với đám mây",
          "Không có hình ảnh so sánh",
        ],
        correctIndex: 0,
        explanation: "Cánh diều cong cong trên bầu trời được ví với nét cong của dấu á.",
      },
    ],
  };

  // ===== 5. HK1 - ĐỌC HIỂU VĂN BẢN (HỌC KỲ 1) =====
  const TOPIC5_BANK = {
    easy: [
      {
        passageTitle: "Đoạn văn: Ngày khai trường",
        passage: "Sáng thu trong trẻo, sân trường rợp cờ hoa. Học sinh lớp 3 háo hức gặp lại thầy cô và bạn bè sau kỳ nghỉ hè dài.",
        prompt: "Các bạn học sinh cảm thấy thế nào trong ngày khai trường?",
        options: ["Háo hức, vui mừng", "Buồn bã, lo lắng", "Mệt mỏi, buồn ngủ", "Ngại ngùng, sợ hãi"],
        correctIndex: 0,
        explanation: "Đoạn văn nêu rõ các bạn háo hức gặp lại thầy cô và bạn bè.",
      },
      {
        passageTitle: "Đoạn văn: Về thăm quê",
        passage: "Nghỉ hè, Nam được bố mẹ cho về quê thăm ông bà. Sáng sớm, Nam theo ông ra vườn tưới rau và nghe chim hót ríu rít trên cành.",
        prompt: "Về quê, buổi sáng Nam làm gì cùng ông?",
        options: ["Ra vườn tưới rau", "Đi câu cá ngoài sông", "Thả diều trên đê", "Học bài trong nhà"],
        correctIndex: 0,
        explanation: "Nam theo ông ra vườn tưới rau và nghe chim hót.",
      },
      {
        passageTitle: "Đoạn văn: Chiếc nhật ký tập bơi",
        passage: "Ban đầu xuống nước, Minh hơi run vì sợ. Nhờ thầy dạy bơi động viên và hướng dẫn từng bước, chỉ sau một tuần Minh đã tự bơi được một đoạn dài.",
        prompt: "Nhờ đâu Minh biết bơi chỉ sau một tuần?",
        options: [
          "Nhờ thầy động viên, hướng dẫn từng bước và sự cố gắng của Minh",
          "Vì Minh đã biết bơi từ trước",
          "Vì nước ở bể bơi rất nông",
          "Vì Minh có chiếc phao rất to",
        ],
        correctIndex: 0,
        explanation: "Thầy hướng dẫn tận tình và Minh kiên trì tập luyện.",
      },
    ],
    normal: [
      {
        passageTitle: "Đoạn văn: Góc thư viện nhỏ",
        passage: "Trong lớp 3B có một góc thư viện nhỏ do chính các bạn tự tay trang trí. Mỗi tuần, bạn nào cũng mang một cuốn truyện hay đến góp để cả lớp cùng đọc và trao đổi.",
        prompt: "Góc thư viện lớp 3B có điểm gì đặc biệt?",
        options: [
          "Do các bạn tự trang trí và cùng nhau góp sách để đọc chung",
          "Chỉ có thầy cô mới được mượn sách",
          "Chỉ mở cửa vào ngày cuối năm",
          "Có hàng nghìn cuốn sách giáo khoa",
        ],
        correctIndex: 0,
        explanation: "Các bạn tự trang trí và góp truyện hay để cả lớp cùng đọc.",
      },
      {
        passageTitle: "Đoạn văn: Bữa cơm gia đình",
        passage: "Chiều nào cả nhà cũng quây quần bên mâm cơm ấm cúng. Bố kể chuyện ở cơ quan, mẹ hỏi han việc học của con, còn bé Na líu lo kể chuyện ở lớp.",
        prompt: "Không khí bữa cơm gia đình trong đoạn văn như thế nào?",
        options: ["Ấm cúng, vui vẻ và gắn bó", "Ồn ào, vội vàng", "Im lặng, buồn tẻ", "Căng thẳng"],
        correctIndex: 0,
        explanation: "Mọi người quây quần trò chuyện vui vẻ tạo nên bữa cơm ấm cúng.",
      },
      {
        passageTitle: "Đoạn thơ: Quê hương",
        passage: "Quê hương là con diều biếc / Tuổi thơ con thả trên đồng / Quê hương là con đò nhỏ / Êm đềm khua nước ven sông.",
        prompt: "Trong khổ thơ, quê hương gắn liền với những hình ảnh thân thuộc nào?",
        options: [
          "Con diều biếc trên đồng và con đò nhỏ ven sông",
          "Tòa nhà cao tầng và đường phố đông đúc",
          "Con tàu lớn ngoài biển khơi",
          "Ngọn núi tuyết trắng xóa",
        ],
        correctIndex: 0,
        explanation: "Khổ thơ nhắc đến con diều biếc và con đò nhỏ khua nước ven sông.",
      },
    ],
    hard: [
      {
        passageTitle: "Đoạn văn: Lời hứa của cậu bé",
        passage: "Trong lúc chơi trò \"gác cửa\", một cậu bé giữ đúng lời hứa đứng canh gác mãi đến tối mịt dù các bạn đã về hết. Thấy vậy, người lớn vô cùng cảm phục tính trung thực và tinh thần trách nhiệm của cậu.",
        prompt: "Bài học quý giá nhất rút ra từ câu chuyện trên là gì?",
        options: [
          "Phải biết giữ lời hứa và có trách nhiệm với việc mình đã nhận",
          "Không nên chơi trò chơi vào buổi tối",
          "Nên về nhà sớm trước khi trời tối",
          "Chỉ nên chơi một mình",
        ],
        correctIndex: 0,
        explanation: "Câu chuyện ca ngợi đức tính giữ lời hứa và tinh thần trách nhiệm.",
      },
      {
        passageTitle: "Đoạn văn: Cây cầu tre",
        passage: "Cây cầu tre nhỏ bắc qua con rạch quê em tuy đơn sơ nhưng đã giúp bao thế hệ học sinh sang sông đến trường. Mỗi bước chân qua cầu đều nghe tiếng tre kẽo kẹt thân thương.",
        prompt: "Vì sao cây cầu tre đơn sơ lại mang lại cảm giác \"thân thương\"?",
        options: [
          "Vì nó gắn bó với tuổi thơ và chặng đường đi học của bao thế hệ học sinh",
          "Vì cây cầu làm bằng gỗ quý rất đắt tiền",
          "Vì cây cầu nằm ở trung tâm thành phố",
          "Vì dưới cầu có rất nhiều cá",
        ],
        correctIndex: 0,
        explanation: "Sự gắn bó bền bỉ với kỷ niệm đi học của nhiều thế hệ tạo nên nét thân thương.",
      },
      {
        passageTitle: "Đoạn văn: Tập nấu ăn",
        passage: "Lần đầu tự tay rán trứng giúp mẹ, quả trứng hơi bị cháy xém một góc nhưng mẹ vẫn mỉm cười ăn hết và khen ngon. Mẹ bảo: \"Món ăn ngon nhất là món ăn được làm bằng tấm lòng yêu thương.\"",
        prompt: "Câu nói của mẹ muốn nhắn nhủ điều gì?",
        options: [
          "Tấm lòng yêu thương và sự cố gắng giúp đỡ bố mẹ đáng quý hơn sự hoàn hảo",
          "Trứng rán hơi cháy ăn ngon hơn trứng bình thường",
          "Trẻ em không cần học nấu ăn",
          "Chỉ cần biết rán trứng là đủ",
        ],
        correctIndex: 0,
        explanation: "Mẹ trân trọng tấm lòng hiếu thảo và sự cố gắng tự lập của con.",
      },
    ],
  };

  // ===== 6. HK2 - BIỆN PHÁP NHÂN HÓA & TỪ NGỮ THIÊN NHIÊN =====
  const TOPIC6_BANK = {
    easy: [
      {
        prompt: "Câu nào dưới đây có sử dụng biện pháp NHÂN HÓA?",
        svg: renderThemeCardSVG("🌻", "Biện pháp Nhân hóa", "Gọi và tả con vật, cây cối như con người", "#ECFDF5", "#6EE7B7", "#047857"),
        options: [
          "Ông mặt trời thức dậy, mỉm cười tỏa nắng xuống sân.",
          "Mặt trời mọc vào buổi sáng.",
          "Bầu trời có nhiều đám mây trắng.",
          "Cây phượng nở hoa màu đỏ.",
        ],
        correctIndex: 0,
        explanation: "Gọi mặt trời là \"Ông\" và tả biết \"thức dậy, mỉm cười\" là biện pháp nhân hóa.",
      },
      {
        prompt: "Trong câu: \"Chị ong nâu bay đi tìm mật ngọt.\", tác giả nhân hóa con ong bằng cách nào?",
        options: [
          "Gọi con ong bằng từ xưng hô của người (\"Chị\")",
          "So sánh con ong với bông hoa",
          "Đặt câu hỏi cho con ong",
          "Tả màu sắc của con ong",
        ],
        correctIndex: 0,
        explanation: "Dùng từ \"Chị\" (vốn dùng gọi người) để gọi con ong.",
      },
      {
        prompt: "Việc làm nào giúp bảo vệ Trái Đất xanh - sạch - đẹp?",
        options: [
          "Trồng nhiều cây xanh và bỏ rác đúng nơi quy định",
          "Vứt rác bừa bãi xuống sông hồ",
          "Bẻ cành cây trong công viên",
          "Lãng phí nước sạch",
        ],
        correctIndex: 0,
        explanation: "Trồng cây xanh và bỏ rác đúng nơi quy định góp phần bảo vệ môi trường.",
      },
    ],
    normal: [
      {
        prompt: "Trong đoạn thơ: \"Trâu ơi ta bảo trâu này / Trâu ra ngoài ruộng trâu cày với ta\", tác giả nhân hóa con trâu bằng cách nào?",
        options: [
          "Trò chuyện, tâm sự thân mật với trâu như nói chuyện với một người bạn",
          "So sánh con trâu với chiếc máy cày",
          "Tả đôi sừng của con trâu",
          "Gọi trâu là ông trâu",
        ],
        correctIndex: 0,
        explanation: "Nhà nông gọi \"Trâu ơi\" và trò chuyện thân thiết với trâu như với người.",
      },
      {
        prompt: "Từ ngữ nào chỉ hoạt động của con người được dùng để nhân hóa cơn gió trong câu: \"Gió thì thầm kể chuyện cùng hàng cây.\"",
        options: ["thì thầm kể chuyện", "cơn gió", "hàng cây", "cùng"],
        correctIndex: 0,
        explanation: "\"thì thầm kể chuyện\" là hoạt động giao tiếp của con người.",
      },
      {
        prompt: "Từ nào dưới đây KHÔNG cùng nhóm từ chỉ thiên nhiên?",
        options: ["máy tính", "núi non", "sông ngòi", "biển cả"],
        correctIndex: 0,
        explanation: "\"máy tính\" là đồ vật do con người chế tạo, không phải cảnh vật thiên nhiên.",
      },
    ],
    hard: [
      {
        prompt: "Câu nào dưới đây có CẢ biện pháp nhân hóa VÀ biện pháp so sánh?",
        options: [
          "Bác gấu mặc chiếc áo lông dày ấm áp như chiếc áo bông mùa đông.",
          "Chú mèo đang ngủ trên ghế.",
          "Mặt trời đỏ rực như hòn lửa.",
          "Hàng cây đứng im lặng dưới nắng.",
        ],
        correctIndex: 0,
        explanation: "Gọi \"Bác gấu\", \"mặc áo\" (nhân hóa) và ví \"như chiếc áo bông\" (so sánh).",
      },
      {
        prompt: "Phân biệt: Câu nào là NHÂN HÓA chứ KHÔNG phải SO SÁNH?",
        options: [
          "Những giọt sương đêm đang nhảy múa trên phiến lá.",
          "Những giọt sương long lanh như hạt ngọc.",
          "Lá sen xanh như chiếc ô tròn.",
          "Tán cây xòe rộng tựa mái nhà.",
        ],
        correctIndex: 0,
        explanation: "\"giọt sương nhảy múa\" gán hành động của người cho vật (nhân hóa), không có từ so sánh.",
      },
      {
        prompt: "Vì sao các nhà văn, nhà thơ thường dùng phép nhân hóa khi viết cho thiếu nhi?",
        options: [
          "Để thế giới loài vật, cây cối trở nên gần gũi, có hồn và đáng yêu như bạn bè",
          "Để bài văn không cần dùng dấu chấm",
          "Để biến câu kể thành câu hỏi",
          "Để viết tắt câu văn",
        ],
        correctIndex: 0,
        explanation: "Nhân hóa giúp thiên nhiên, loài vật trở nên sống động, thân thiết với trẻ em.",
      },
    ],
  };

  // ===== 7. HK2 - MỞ RỘNG CÂU & THÀNH NGỮ =====
  const TOPIC7_BANK = {
    easy: [
      {
        prompt: "Bộ phận \"vì trời mưa to\" trong câu \"Chúng em nghỉ đá bóng vì trời mưa to.\" trả lời cho câu hỏi nào?",
        options: ["Vì sao?", "Khi nào?", "Ở đâu?", "Bằng gì?"],
        correctIndex: 0,
        explanation: "Chỉ nguyên nhân nên trả lời cho câu hỏi \"Vì sao?\".",
      },
      {
        prompt: "Điền vào chỗ trống câu thành ngữ: \"Đi một ngày đàng, học một sàng ...\"",
        options: ["khôn", "vàng", "bạc", "chữ"],
        correctIndex: 0,
        explanation: "Câu tục ngữ đúng là: \"Đi một ngày đàng, học một sàng khôn.\".",
      },
      {
        prompt: "Bộ phận \"để bảo vệ sức khỏe\" trong câu \"Bé chăm tập thể dục để bảo vệ sức khỏe.\" trả lời câu hỏi nào?",
        options: ["Để làm gì?", "Ở đâu?", "Khi nào?", "Ai?"],
        correctIndex: 0,
        explanation: "Chỉ mục đích (bắt đầu bằng \"để\") trả lời câu hỏi \"Để làm gì?\".",
      },
    ],
    normal: [
      {
        prompt: "Thành ngữ \"Quê cha đất tổ\" nói về điều gì?",
        options: [
          "Nơi cội nguồn, quê hương gốc gác của ông bà tổ tiên",
          "Một khu chợ lớn ở thành phố",
          "Tên một loài cây quý",
          "Một trò chơi dân gian",
        ],
        correctIndex: 0,
        explanation: "\"Quê cha đất tổ\" chỉ mảnh đất cội nguồn, nơi sinh thành của các thế hệ gia đình.",
      },
      {
        prompt: "Đặt câu hỏi cho bộ phận in đậm: \"Học sinh cả nước nô nức đến trường **vào ngày khai giảng**.\"",
        options: [
          "Học sinh cả nước nô nức đến trường khi nào?",
          "Học sinh cả nước nô nức đến trường ở đâu?",
          "Học sinh cả nước làm gì vào ngày khai giảng?",
          "Vì sao học sinh nô nức đến trường?",
        ],
        correctIndex: 0,
        explanation: "\"vào ngày khai giảng\" chỉ thời gian nên hỏi bằng \"khi nào?\".",
      },
      {
        prompt: "Tìm từ ngữ thích hợp điền vào câu: \"Bốn bể là ...\" (nói về tình đoàn kết bạn bè bốn phương)",
        options: ["nhà", "biển", "sông", "núi"],
        correctIndex: 0,
        explanation: "Thành ngữ \"Bốn bể là nhà\" thể hiện tinh thần cởi mở, đoàn kết khắp nơi.",
      },
    ],
    hard: [
      {
        prompt: "Câu nào dưới đây có cả bộ phận trả lời \"Khi nào?\" và bộ phận trả lời \"Vì sao?\"?",
        options: [
          "Sáng nay, Minh đi học muộn vì xe bị thủng săm.",
          "Sáng nay, Minh đi học cùng bạn Nam ở cổng trường.",
          "Minh rất thích đọc sách ở thư viện.",
          "Vì chăm học nên Minh đạt điểm 10.",
        ],
        correctIndex: 0,
        explanation: "\"Sáng nay\" (Khi nào?) và \"vì xe bị thủng săm\" (Vì sao?).",
      },
      {
        prompt: "Câu tục ngữ \"Một cây làm chẳng nên non / Ba cây chụm lại nên hòn núi cao\" đề cao điều gì?",
        options: ["Sức mạnh của tinh thần đoàn kết", "Việc trồng rừng trên núi", "Sự kiên trì học tập", "Lòng hiếu thảo"],
        correctIndex: 0,
        explanation: "Câu ca dao khẳng định đoàn kết sẽ tạo nên sức mạnh to lớn.",
      },
      {
        prompt: "Trong câu: \"Nhờ chăm chỉ luyện tập, đội bóng lớp 3A đã giành giải nhất.\", bộ phận \"Nhờ chăm chỉ luyện tập\" nêu lên điều gì?",
        options: [
          "Nguyên nhân dẫn đến kết quả tốt đẹp",
          "Địa điểm thi đấu",
          "Thời gian diễn ra trận đấu",
          "Tên các cầu thủ",
        ],
        correctIndex: 0,
        explanation: "Cụm từ bắt đầu bằng \"Nhờ...\" nêu nguyên nhân tích cực dẫn đến thành công.",
      },
    ],
  };

  // ===== 8. HK2 - ĐỌC HIỂU VĂN BẢN (HỌC KỲ 2) =====
  const TOPIC8_BANK = {
    easy: [
      {
        passageTitle: "Đoạn văn: Trái Đất của chúng mình",
        passage: "Trái Đất là ngôi nhà chung của muôn loài. Bảo vệ rừng cây, tiết kiệm nước sạch và không xả rác bừa bãi là cách mỗi bạn nhỏ góp phần giữ cho Trái Đất luôn xanh tươi.",
        prompt: "Theo đoạn văn, các bạn nhỏ có thể làm gì để bảo vệ Trái Đất?",
        options: [
          "Bảo vệ rừng cây, tiết kiệm nước sạch và không xả rác bừa bãi",
          "Mua thật nhiều đồ chơi nhựa",
          "Bật đèn sáng cả ngày",
          "Hái hoa trong công viên",
        ],
        correctIndex: 0,
        explanation: "Đoạn văn nêu rõ 3 việc: bảo vệ rừng cây, tiết kiệm nước sạch và không xả rác bừa bãi.",
      },
      {
        passageTitle: "Đoạn văn: Nhà khoa học nhí",
        passage: "Từ nhỏ, cậu bé An đã rất thích quan sát bầu trời đêm và đặt ra hàng trăm câu hỏi \"Tại sao?\". Cậu thường ghi chép cẩn thận những điều mình quan sát được vào một cuốn sổ nhỏ.",
        prompt: "Thói quen tốt nào của cậu bé An giúp cậu khám phá nhiều điều mới?",
        options: [
          "Chăm quan sát, hay đặt câu hỏi và ghi chép cẩn thận",
          "Thức rất khuya để xem tivi",
          "Chỉ chơi trò chơi điện tử",
          "Không bao giờ hỏi người lớn",
        ],
        correctIndex: 0,
        explanation: "Sự tò mò, chăm quan sát và ghi chép là thói quen của người yêu khoa học.",
      },
    ],
    normal: [
      {
        passageTitle: "Đoạn văn: Bạn bè bốn phương",
        passage: "Dù khác nhau về màu da, ngôn ngữ hay phong tục, trẻ em trên khắp thế giới đều có chung ước mơ được sống trong hòa bình, được cắp sách đến trường và vui chơi cùng bạn bè.",
        prompt: "Ước mơ chung của trẻ em trên khắp thế giới là gì?",
        options: [
          "Được sống trong hòa bình, được đi học và vui chơi",
          "Ai cũng nói cùng một thứ tiếng",
          "Được đi du lịch bằng máy bay",
          "Mặc trang phục giống hệt nhau",
        ],
        correctIndex: 0,
        explanation: "Đoạn văn khẳng định ước mơ chung là hòa bình, được đến trường và vui chơi.",
      },
      {
        passageTitle: "Đoạn văn: Chiếc máy bay giấy",
        passage: "Nhìn chiếc máy bay giấy bay lượn trên sân, Hùng ước sau này trở thành kỹ sư chế tạo máy bay để đưa mọi người đi khắp nơi trên thế giới. Bố mỉm cười dặn: \"Ước mơ nào cũng đẹp, miễn là con chăm chỉ học tập từ hôm nay.\"",
        prompt: "Lời khuyên của bố dành cho Hùng có ý nghĩa gì?",
        options: [
          "Muốn thực hiện được ước mơ đẹp thì phải chăm chỉ học tập ngay từ bây giờ",
          "Gấp máy bay giấy sẽ trở thành kỹ sư",
          "Không cần học vẫn làm được máy bay",
          "Chỉ nên ước mơ những việc đơn giản",
        ],
        correctIndex: 0,
        explanation: "Ước mơ muốn thành hiện thực cần sự nỗ lực học tập từng ngày.",
      },
    ],
    hard: [
      {
        passageTitle: "Đoạn văn: Giọt sương mai",
        passage: "Khi bình minh lên, giọt sương nhỏ bé đọng trên lá cỏ long lanh phản chiếu cả ánh mặt trời rực rỡ. Dù chỉ tồn tại trong khoảnh khắc ngắn ngủi trước khi tan vào nắng sớm, giọt sương vẫn kịp làm mát lành cho ngọn cỏ.",
        prompt: "Hình ảnh giọt sương gợi cho em suy nghĩ gì?",
        options: [
          "Dù nhỏ bé nhưng biết sống có ích, mang lại niềm vui và sự tươi mát cho xung quanh",
          "Giọt sương rất sợ ánh nắng mặt trời",
          "Ngọn cỏ không cần nước sương",
          "Buổi sáng nào cũng có mưa rào",
        ],
        correctIndex: 0,
        explanation: "Chi tiết \"tuy nhỏ bé, ngắn ngủi nhưng vẫn làm mát lành cho ngọn cỏ\" ca ngợi lối sống có ích.",
      },
      {
        passageTitle: "Đoạn văn: Cuốn sách mở ra thế giới",
        passage: "Mỗi cuốn sách hay giống như một ô cửa kỳ diệu. Ngồi ngay tại bàn học, nhờ đọc sách, ta có thể chu du đến những vùng đất xa xôi, tìm hiểu về đại dương sâu thẳm hay các vì sao lấp lánh trên bầu trời.",
        prompt: "Vì sao tác giả ví cuốn sách như \"một ô cửa kỳ diệu\"?",
        options: [
          "Vì đọc sách giúp ta mở rộng hiểu biết về cả thế giới rộng lớn xung quanh",
          "Vì cuốn sách có hình vuông giống cửa sổ",
          "Vì sách thường được đặt cạnh cửa sổ",
          "Vì sách giúp trang trí bàn học đẹp hơn",
        ],
        correctIndex: 0,
        explanation: "Sách mang lại tri thức phong phú về thiên nhiên, vũ trụ và thế giới.",
      },
    ],
  };

  function pickFromBank(bank, diff, topicId) {
    if (topicId === "hk1-chinh-ta" && Math.random() < 0.4) return genDynamicSpelling();
    const all = [
      ...(bank[diff] || []),
      ...(bank.normal || []),
      ...(bank.easy || []),
      ...(bank.hard || []),
    ];
    const fresh = all.filter((it) => !recentKeys.has(it.prompt + "|" + (it.passage || "")));
    const pool = fresh.length > 0 ? fresh : bank[diff] || bank.normal;
    const chosen = pick(pool);
    rememberKey(chosen.prompt + "|" + (chosen.passage || ""));
    return buildShuffledQuestion(chosen);
  }

  const TOPICS = [
    {
      id: "hk1-chinh-ta",
      semester: 1,
      icon: "✍️",
      color: "#0F766E",
      title: "Chính tả & Quy tắc viết hoa",
      desc: "Phân biệt tr/ch, s/x, r/d/gi, l/n, viết hoa tên người và địa danh.",
      generate: (d) => pickFromBank(TOPIC1_BANK, d, "hk1-chinh-ta"),
    },
    {
      id: "hk1-tu-loai",
      semester: 1,
      icon: "🏷️",
      color: "#2563EB",
      title: "Từ loại, Đồng nghĩa & Trái nghĩa",
      desc: "Sự vật, hoạt động, đặc điểm, từ cùng nghĩa, trái nghĩa và tục ngữ.",
      generate: (d) => pickFromBank(TOPIC2_BANK, d, "hk1-tu-loai"),
    },
    {
      id: "hk1-mau-cau",
      semester: 1,
      icon: "💬",
      color: "#7C3AED",
      title: "4 Kiểu câu & Dấu câu (:, \"...\")",
      desc: "Câu kể, câu hỏi, câu khiến, câu cảm, dấu hai chấm và dấu ngoặc kép.",
      generate: (d) => pickFromBank(TOPIC3_BANK, d, "hk1-mau-cau"),
    },
    {
      id: "hk1-so-sanh",
      semester: 1,
      icon: "🌙",
      color: "#D97706",
      title: "Biện pháp So sánh (Lớp 3)",
      desc: "So sánh sự vật với sự vật, âm thanh, hoạt động và từ so sánh.",
      generate: (d) => pickFromBank(TOPIC4_BANK, d, "hk1-so-sanh"),
    },
    {
      id: "hk1-doc-hieu",
      semester: 1,
      icon: "📖",
      color: "#059669",
      title: "Đọc hiểu văn bản (Học kỳ 1)",
      desc: "Đọc hiểu đoạn văn, thơ về trải nghiệm, trường học, gia đình và quê hương.",
      generate: (d) => pickFromBank(TOPIC5_BANK, d, "hk1-doc-hieu"),
    },
    {
      id: "hk1-on-thi",
      semester: 1,
      icon: "🎯",
      color: "#EA580C",
      title: "Đề ôn thi Học kỳ 1 (Tổng hợp)",
      desc: "Tổng hợp đầy đủ các dạng bài thi HK1 lớp 3: chính tả, từ loại, kiểu câu, so sánh và đọc hiểu.",
      generate: (d) => pickFromBank(TOPIC1_BANK, d, "hk1-chinh-ta"),
    },
    {
      id: "hk2-nhan-hoa",
      semester: 2,
      icon: "🌻",
      color: "#16A34A",
      title: "Biện pháp Nhân hóa & Thiên nhiên",
      desc: "Các cách nhân hóa sự vật, cây cối, loài vật và bảo vệ môi trường.",
      generate: (d) => pickFromBank(TOPIC6_BANK, d, "hk2-nhan-hoa"),
    },
    {
      id: "hk2-mo-rong-cau",
      semester: 2,
      icon: "🌈",
      color: "#0284C7",
      title: "Mở rộng câu & Thành ngữ (HK2)",
      desc: "Bộ phận trả lời Vì sao? Để làm gì? Khi nào? Bằng gì? và thành ngữ.",
      generate: (d) => pickFromBank(TOPIC7_BANK, d, "hk2-mo-rong-cau"),
    },
    {
      id: "hk2-doc-hieu",
      semester: 2,
      icon: "📚",
      color: "#4F46E5",
      title: "Đọc hiểu văn bản (Học kỳ 2)",
      desc: "Trái Đất của chúng mình, khám phá thế giới, ước mơ và bạn bè bốn phương.",
      generate: (d) => pickFromBank(TOPIC8_BANK, d, "hk2-doc-hieu"),
    },
  ];

  function getTopicById(id) {
    return TOPICS.find((t) => t.id === id);
  }

  function generatePracticeSet(topicId, count = 10, difficulty = "normal") {
    if (topicId === "hk1-on-thi") {
      return generateExamSet(1, difficulty);
    }
    const topic = getTopicById(topicId);
    if (!topic) return [];
    const bankMap = {
      "hk1-chinh-ta": TOPIC1_BANK,
      "hk1-tu-loai": TOPIC2_BANK,
      "hk1-mau-cau": TOPIC3_BANK,
      "hk1-so-sanh": TOPIC4_BANK,
      "hk1-doc-hieu": TOPIC5_BANK,
      "hk2-nhan-hoa": TOPIC6_BANK,
      "hk2-mo-rong-cau": TOPIC7_BANK,
      "hk2-doc-hieu": TOPIC8_BANK,
    };
    const bank = bankMap[topicId];
    const allPool = [
      ...(bank[difficulty] || []),
      ...(bank.normal || []),
      ...(bank.easy || []),
      ...(bank.hard || []),
    ];
    const unseen = shuffle(allPool.filter((it) => !recentKeys.has(it.prompt + "|" + (it.passage || ""))));
    const seenBefore = shuffle(allPool.filter((it) => recentKeys.has(it.prompt + "|" + (it.passage || ""))));

    const seen = new Set();
    const result = [];

    if (topicId === "hk1-chinh-ta") {
      for (let i = 0; i < 3; i++) {
        const dq = genDynamicSpelling();
        if (!seen.has(dq.prompt)) {
          seen.add(dq.prompt);
          result.push({ ...dq, topicTitle: topic.title });
        }
      }
    }

    for (const item of [...unseen, ...seenBefore]) {
      const key = item.prompt + "|" + (item.passage || "");
      if (!seen.has(key)) {
        seen.add(key);
        rememberKey(key);
        result.push({
          ...buildShuffledQuestion(item),
          topicTitle: topic.title,
        });
        if (result.length >= count) break;
      }
    }
    return shuffle(result);
  }

  function generateExamSet(semester, difficulty = "normal") {
    const plan =
      semester === 1
        ? [
            "hk1-chinh-ta",
            "hk1-chinh-ta",
            "hk1-tu-loai",
            "hk1-tu-loai",
            "hk1-mau-cau",
            "hk1-mau-cau",
            "hk1-so-sanh",
            "hk1-so-sanh",
            "hk1-doc-hieu",
            "hk1-doc-hieu",
          ]
        : [
            "hk2-nhan-hoa",
            "hk2-nhan-hoa",
            "hk2-mo-rong-cau",
            "hk2-mo-rong-cau",
            "hk2-doc-hieu",
            "hk2-doc-hieu",
            "hk1-chinh-ta",
            "hk1-tu-loai",
            "hk1-mau-cau",
            "hk1-so-sanh",
          ];

    const seen = new Set();
    const questions = [];
    for (const tid of plan) {
      const topic = getTopicById(tid);
      let q = topic.generate(difficulty);
      let tries = 0;
      while (seen.has(q.prompt + "|" + (q.passage || "")) && tries < 20) {
        q = topic.generate(difficulty);
        tries++;
      }
      seen.add(q.prompt + "|" + (q.passage || ""));
      questions.push({
        ...q,
        topicTitle: topic.title,
      });
    }
    return questions;
  }

  return {
    TOPICS,
    getTopicById,
    generatePracticeSet,
    generateExamSet,
  };
})();
