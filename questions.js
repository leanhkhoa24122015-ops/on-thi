
/* =====================================================
   STUDYHUB 6 - QUESTION BANK
   KHTN 6 + LỊCH SỬ 6
   Tổng số câu trắc nghiệm chính: 45
   Câu hỏi tự tạo: 12
   ===================================================== */

const QUESTION_BANK = {

  /* =====================================================
     KHOA HỌC TỰ NHIÊN 6
     ===================================================== */

  biology: {

    name: "Khoa học tự nhiên 6",
    icon: "🔬",

    // CÂU HỎI CHÍNH - ĐỀ CƯƠNG
    main: [

      {
        id: "BIO-M01",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Tế bào lớn lên chủ yếu nhờ quá trình nào?",
        options: [
          "Tăng kích thước và khối lượng các thành phần tế bào.",
          "Giảm số lượng các thành phần tế bào.",
          "Làm mất đi tế bào chất.",
          "Ngừng trao đổi chất."
        ],
        answer: 0,
        explanation: "Tế bào lớn lên nhờ quá trình trao đổi chất, làm tăng kích thước và khối lượng các thành phần tế bào."
      },

      {
        id: "BIO-M02",
        type: "mcq",
        difficulty: "Thông hiểu",
        question: "Tế bào phân chia tạo ra các tế bào mới có ý nghĩa gì đối với cơ thể?",
        options: [
          "Làm cơ thể ngừng phát triển.",
          "Giúp cơ thể sinh trưởng và thay thế tế bào già, chết.",
          "Làm giảm số lượng tế bào.",
          "Làm tế bào mất khả năng hoạt động."
        ],
        answer: 1,
        explanation: "Sự phân chia tế bào làm tăng số lượng tế bào, giúp cơ thể sinh trưởng và thay thế tế bào già hoặc bị tổn thương."
      },

      {
        id: "BIO-M03",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Cơ thể đơn bào là cơ thể được cấu tạo từ:",
        options: [
          "Một tế bào.",
          "Hai tế bào.",
          "Nhiều tế bào.",
          "Nhiều mô."
        ],
        answer: 0,
        explanation: "Sinh vật đơn bào chỉ có một tế bào nhưng tế bào đó vẫn thực hiện đầy đủ các hoạt động sống."
      },

      {
        id: "BIO-M04",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Sinh vật nào dưới đây là cơ thể đơn bào?",
        options: [
          "Con mèo.",
          "Cây lúa.",
          "Trùng roi.",
          "Con cá."
        ],
        answer: 2,
        explanation: "Trùng roi là sinh vật đơn bào, cơ thể chỉ gồm một tế bào."
      },

      {
        id: "BIO-M05",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Sinh vật nào dưới đây là cơ thể đa bào?",
        options: [
          "Vi khuẩn.",
          "Trùng giày.",
          "Trùng biến hình.",
          "Cây cam."
        ],
        answer: 3,
        explanation: "Cây cam có cơ thể gồm nhiều tế bào nên là sinh vật đa bào."
      },

      {
        id: "BIO-M06",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Cơ thể đa bào được cấu tạo từ:",
        options: [
          "Một tế bào duy nhất.",
          "Nhiều tế bào.",
          "Một mô duy nhất.",
          "Một cơ quan duy nhất."
        ],
        answer: 1,
        explanation: "Cơ thể đa bào được cấu tạo từ nhiều tế bào."
      },

      {
        id: "BIO-M07",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Trong cơ thể đa bào, các tế bào có cấu tạo và chức năng giống nhau thường tập hợp thành:",
        options: [
          "Mô.",
          "Cơ quan.",
          "Hệ cơ quan.",
          "Cơ thể."
        ],
        answer: 0,
        explanation: "Mô là tập hợp các tế bào có cấu tạo tương tự nhau và cùng thực hiện một chức năng nhất định."
      },

      {
        id: "BIO-M08",
        type: "mcq",
        difficulty: "Thông hiểu",
        question: "Thứ tự đúng các cấp tổ chức trong cơ thể đa bào là:",
        options: [
          "Tế bào → Cơ quan → Mô → Cơ thể.",
          "Mô → Tế bào → Cơ quan → Hệ cơ quan.",
          "Tế bào → Mô → Cơ quan → Hệ cơ quan → Cơ thể.",
          "Cơ quan → Mô → Tế bào → Cơ thể."
        ],
        answer: 2,
        explanation: "Thứ tự tổ chức từ nhỏ đến lớn là tế bào, mô, cơ quan, hệ cơ quan và cơ thể."
      },

      {
        id: "BIO-M09",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Tập hợp nhiều mô cùng thực hiện một chức năng nhất định tạo thành:",
        options: [
          "Tế bào.",
          "Cơ quan.",
          "Hệ cơ quan.",
          "Cơ thể."
        ],
        answer: 1,
        explanation: "Nhiều mô phối hợp với nhau để tạo thành một cơ quan."
      },

      {
        id: "BIO-M10",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Hệ cơ quan là tập hợp của:",
        options: [
          "Nhiều tế bào.",
          "Nhiều mô.",
          "Nhiều cơ quan cùng phối hợp thực hiện một chức năng.",
          "Nhiều cơ thể."
        ],
        answer: 2,
        explanation: "Hệ cơ quan gồm nhiều cơ quan phối hợp hoạt động để thực hiện một chức năng nhất định."
      },

      {
        id: "BIO-M11",
        type: "mcq",
        difficulty: "Thông hiểu",
        question: "Mục đích của việc phân loại sinh vật là gì?",
        options: [
          "Làm tăng số lượng sinh vật.",
          "Giúp nhận biết, gọi tên và sắp xếp sinh vật vào các nhóm.",
          "Làm thay đổi đặc điểm của sinh vật.",
          "Làm sinh vật phát triển nhanh hơn."
        ],
        answer: 1,
        explanation: "Phân loại giúp con người nhận biết, gọi tên và sắp xếp sinh vật theo những đặc điểm chung."
      },

      {
        id: "BIO-M12",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Các bậc phân loại sinh vật từ thấp đến cao là:",
        options: [
          "Loài → Chi → Họ → Bộ → Lớp → Ngành → Giới.",
          "Giới → Ngành → Lớp → Bộ → Họ → Chi → Loài.",
          "Loài → Họ → Chi → Bộ → Lớp → Giới → Ngành.",
          "Chi → Loài → Họ → Bộ → Ngành → Lớp → Giới."
        ],
        answer: 0,
        explanation: "Loài là bậc phân loại nhỏ nhất, giới là bậc phân loại cao nhất trong hệ thống này."
      },

      {
        id: "BIO-M13",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Bậc phân loại cơ bản và nhỏ nhất trong hệ thống phân loại là:",
        options: [
          "Giới.",
          "Ngành.",
          "Loài.",
          "Lớp."
        ],
        answer: 2,
        explanation: "Loài là đơn vị phân loại cơ bản và nhỏ nhất."
      },

      {
        id: "BIO-M14",
        type: "mcq",
        difficulty: "Thông hiểu",
        question: "Khóa lưỡng phân được sử dụng để:",
        options: [
          "Quan sát kích thước tế bào.",
          "Xác định và phân loại sinh vật dựa vào các cặp đặc điểm đối lập.",
          "Đo khối lượng sinh vật.",
          "Xác định tuổi của sinh vật."
        ],
        answer: 1,
        explanation: "Khóa lưỡng phân giúp xác định sinh vật thông qua việc lựa chọn giữa hai đặc điểm đối lập ở mỗi bước."
      },

      {
        id: "BIO-M15",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Đặc điểm của khóa lưỡng phân là mỗi bước phân chia có:",
        options: [
          "Một lựa chọn.",
          "Hai lựa chọn đối lập nhau.",
          "Ba lựa chọn.",
          "Bốn lựa chọn."
        ],
        answer: 1,
        explanation: "Mỗi bước của khóa lưỡng phân chia sinh vật thành hai nhóm dựa trên hai đặc điểm đối lập."
      },

      {
        id: "BIO-M16",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Vi khuẩn thuộc nhóm sinh vật:",
        options: [
          "Nhân thực, đa bào.",
          "Nhân sơ, đơn bào.",
          "Nhân thực, đơn bào.",
          "Đa bào, không có tế bào."
        ],
        answer: 1,
        explanation: "Vi khuẩn là sinh vật đơn bào có cấu tạo tế bào nhân sơ, chưa có nhân hoàn chỉnh."
      },

      {
        id: "BIO-M17",
        type: "mcq",
        difficulty: "Thông hiểu",
        question: "Vi khuẩn có đặc điểm nào sau đây?",
        options: [
          "Có kích thước rất lớn.",
          "Có nhân hoàn chỉnh.",
          "Có kích thước rất nhỏ, thường chỉ quan sát được bằng kính hiển vi.",
          "Tất cả đều có khả năng quang hợp."
        ],
        answer: 2,
        explanation: "Phần lớn vi khuẩn có kích thước rất nhỏ và cần kính hiển vi để quan sát."
      },

      {
        id: "BIO-M18",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Vi khuẩn có những hình dạng phổ biến nào?",
        options: [
          "Hình cầu, hình que, hình xoắn, hình dấu phẩy.",
          "Hình vuông, hình tam giác, hình chữ nhật.",
          "Hình sao, hình thoi, hình trụ.",
          "Chỉ có hình cầu."
        ],
        answer: 0,
        explanation: "Các dạng phổ biến của vi khuẩn gồm hình cầu, hình que, hình xoắn và hình dấu phẩy."
      },

      {
        id: "BIO-M19",
        type: "mcq",
        difficulty: "Thông hiểu",
        question: "Vai trò có ích của một số vi khuẩn là:",
        options: [
          "Gây bệnh cho người.",
          "Làm hỏng thức ăn.",
          "Phân hủy xác sinh vật và chất thải hữu cơ.",
          "Gây ô nhiễm môi trường."
        ],
        answer: 2,
        explanation: "Một số vi khuẩn phân hủy chất hữu cơ, góp phần làm sạch môi trường và tuần hoàn vật chất."
      },

      {
        id: "BIO-M20",
        type: "mcq",
        difficulty: "Vận dụng",
        question: "Biện pháp nào sau đây giúp hạn chế tác hại của vi khuẩn gây bệnh?",
        options: [
          "Ăn thức ăn chưa nấu chín.",
          "Không rửa tay trước khi ăn.",
          "Ăn chín, uống sôi và giữ vệ sinh cá nhân.",
          "Sử dụng thực phẩm không rõ nguồn gốc."
        ],
        answer: 2,
        explanation: "Ăn chín, uống sôi, rửa tay và giữ vệ sinh giúp hạn chế nguy cơ mắc bệnh do vi khuẩn."
      }
    ],

    // CÂU HỎI TỰ TẠO
    created: [

      {
        id: "BIO-C01",
        type: "mcq",
        difficulty: "Thông hiểu",
        question: "Một tế bào mẹ phân chia một lần tạo ra bao nhiêu tế bào con?",
        options: ["Một tế bào.", "Hai tế bào.", "Ba tế bào.", "Bốn tế bào."],
        answer: 1,
        explanation: "Thông thường, một tế bào mẹ phân chia tạo thành hai tế bào con."
      },

      {
        id: "BIO-C02",
        type: "mcq",
        difficulty: "Vận dụng",
        question: "Một sinh vật chỉ gồm một tế bào nhưng vẫn có thể trao đổi chất và sinh sản. Sinh vật đó thuộc nhóm nào?",
        options: ["Sinh vật đa bào.", "Sinh vật đơn bào.", "Động vật có xương sống.", "Thực vật có hoa."],
        answer: 1,
        explanation: "Sinh vật đơn bào chỉ có một tế bào nhưng tế bào đó vẫn thực hiện các hoạt động sống."
      },

      {
        id: "BIO-C03",
        type: "mcq",
        difficulty: "Vận dụng",
        question: "Trong cơ thể người, tim thuộc cấp tổ chức nào?",
        options: ["Tế bào.", "Mô.", "Cơ quan.", "Hệ cơ quan."],
        answer: 2,
        explanation: "Tim được cấu tạo từ nhiều mô phối hợp thực hiện chức năng bơm máu nên là một cơ quan."
      },

      {
        id: "BIO-C04",
        type: "mcq",
        difficulty: "Vận dụng",
        question: "Nếu một sinh vật có tế bào nhân sơ thì sinh vật đó có thể thuộc nhóm nào?",
        options: ["Vi khuẩn.", "Động vật có vú.", "Thực vật có hoa.", "Nấm lớn."],
        answer: 0,
        explanation: "Vi khuẩn là nhóm sinh vật có cấu tạo tế bào nhân sơ."
      },

      {
        id: "BIO-C05",
        type: "mcq",
        difficulty: "Thông hiểu",
        question: "Vì sao cần phân loại sinh vật?",
        options: [
          "Để làm sinh vật biến đổi.",
          "Để thuận tiện nhận biết và nghiên cứu sinh vật.",
          "Để tạo ra sinh vật mới.",
          "Để làm tăng kích thước sinh vật."
        ],
        answer: 1,
        explanation: "Phân loại giúp sắp xếp sinh vật có hệ thống, thuận tiện cho việc nhận biết và nghiên cứu."
      },

      {
        id: "BIO-C06",
        type: "mcq",
        difficulty: "Vận dụng cao",
        question: "Một học sinh muốn phân loại cá, chim và thú. Đặc điểm nào phù hợp nhất để bắt đầu chia nhóm?",
        options: [
          "Màu sắc cơ thể.",
          "Kích thước cơ thể.",
          "Đặc điểm cấu tạo và cách hô hấp.",
          "Nơi tìm thấy sinh vật vào một ngày cụ thể."
        ],
        answer: 2,
        explanation: "Đặc điểm cấu tạo và hô hấp có tính ổn định, giúp phân biệt các nhóm sinh vật rõ ràng hơn."
      }
    ],

    // CÂU HỎI ĐÚNG - SAI
    trueFalse: [

      {
        id: "BIO-TF01",
        question: "Về cơ thể đơn bào và cơ thể đa bào:",
        statements: [
          { text: "Cơ thể đơn bào chỉ được cấu tạo từ một tế bào.", answer: true, explanation: "Đây là đặc điểm cơ bản của sinh vật đơn bào." },
          { text: "Vi khuẩn là sinh vật đơn bào.", answer: true, explanation: "Vi khuẩn thường có cấu tạo đơn bào." },
          { text: "Cây lúa là cơ thể đơn bào.", answer: false, explanation: "Cây lúa là sinh vật đa bào." },
          { text: "Cơ thể đa bào được cấu tạo từ nhiều tế bào.", answer: true, explanation: "Cơ thể đa bào gồm nhiều tế bào." }
        ]
      },

      {
        id: "BIO-TF02",
        question: "Về phân loại sinh vật:",
        statements: [
          { text: "Phân loại sinh vật giúp sắp xếp sinh vật vào các nhóm theo đặc điểm chung.", answer: true, explanation: "Đây là một mục đích của phân loại sinh vật." },
          { text: "Loài là bậc phân loại thấp nhất.", answer: true, explanation: "Loài là bậc phân loại cơ bản và nhỏ nhất." },
          { text: "Giới là bậc phân loại thấp nhất.", answer: false, explanation: "Giới là bậc phân loại cao nhất trong hệ thống đang học." },
          { text: "Khóa lưỡng phân gồm các cặp đặc điểm đối lập để phân loại sinh vật.", answer: true, explanation: "Mỗi bước của khóa lưỡng phân đưa ra hai lựa chọn đối lập." }
        ]
      },

      {
        id: "BIO-TF03",
        question: "Về vi khuẩn:",
        statements: [
          { text: "Vi khuẩn là sinh vật nhân sơ, thường có cấu tạo đơn bào.", answer: true, explanation: "Vi khuẩn có cấu tạo tế bào nhân sơ." },
          { text: "Vi khuẩn có nhân hoàn chỉnh giống tế bào động vật.", answer: false, explanation: "Vi khuẩn không có nhân hoàn chỉnh." },
          { text: "Một số vi khuẩn có ích trong đời sống và sản xuất.", answer: true, explanation: "Một số vi khuẩn được dùng để lên men thực phẩm và sản xuất các chế phẩm sinh học." },
          { text: "Tất cả vi khuẩn đều gây bệnh cho con người.", answer: false, explanation: "Có nhiều vi khuẩn có lợi hoặc không gây bệnh." }
        ]
      }
    ],

    // TRẢ LỜI NGẮN
    shortAnswer: [

      {
        id: "BIO-SA01",
        question: "Tế bào lớn lên và phân chia có ý nghĩa gì đối với cơ thể sinh vật?",
        answer: "Tế bào lớn lên nhờ trao đổi chất. Khi đạt kích thước nhất định, tế bào phân chia tạo thành hai tế bào con. Quá trình này giúp cơ thể sinh trưởng và phát triển.",
        keywords: ["trao đổi chất", "phân chia", "hai tế bào con", "sinh trưởng", "phát triển"],
        explanation: "Cần nêu được quá trình lớn lên, phân chia và ý nghĩa của chúng."
      },

      {
        id: "BIO-SA02",
        question: "Khóa lưỡng phân là gì?",
        answer: "Khóa lưỡng phân là cách phân loại sinh vật dựa trên các cặp đặc điểm đối lập. Qua mỗi bước, sinh vật được chia thành hai nhóm cho đến khi xác định được tên sinh vật.",
        keywords: ["đặc điểm đối lập", "hai nhóm", "phân loại sinh vật"],
        explanation: "Điểm quan trọng là mỗi bước chia thành hai nhóm dựa trên đặc điểm đối lập."
      },

      {
        id: "BIO-SA03",
        question: "Vi khuẩn thuộc giới nào trong hệ thống 5 giới?",
        answer: "Vi khuẩn thuộc giới Khởi sinh.",
        keywords: ["giới Khởi sinh"],
        explanation: "Theo hệ thống phân loại 5 giới được học, vi khuẩn thuộc giới Khởi sinh."
      },

      {
        id: "BIO-SA04",
        question: "Theo nguyên tắc xây dựng khóa lưỡng phân, một tập hợp sinh vật ban đầu được tách thành bao nhiêu nhóm và các nhóm có đặc điểm như thế nào?",
        answer: "Được tách thành hai nhóm có đặc điểm đối lập nhau.",
        keywords: ["hai nhóm", "đối lập"],
        explanation: "Khóa lưỡng phân luôn chia thành hai nhóm dựa trên các đặc điểm đối lập."
      }
    ],

    // TỰ LUẬN
    essay: [

      {
        id: "BIO-E01",
        question: "Cho các loài sinh vật: chó, thỏ, chim sơn ca, ếch, cá trắm. Hãy xây dựng khóa lưỡng phân cho nhóm sinh vật trên.",
        answer: "Có thể phân loại theo các đặc điểm: sinh vật có vây, thở bằng mang là cá trắm; da trần, ẩm là ếch; có lông vũ, có cánh là chim sơn ca; có lông mao và nuôi con bằng sữa thì phân biệt thỏ và chó dựa vào đặc điểm tai và chân.",
        rubric: [
          "Chia nhóm sinh vật thành hai nhóm ở mỗi bước.",
          "Xác định được cá trắm dựa vào vây và mang.",
          "Xác định được ếch dựa vào da trần, ẩm.",
          "Xác định được chim sơn ca dựa vào lông vũ và cánh.",
          "Phân biệt được thỏ và chó."
        ]
      },

      {
        id: "BIO-E02",
        question: "Trình bày vai trò có lợi và tác hại của vi khuẩn đối với con người và môi trường.",
        answer: "Vi khuẩn có lợi: phân hủy xác sinh vật và chất thải hữu cơ, lên men thực phẩm, hỗ trợ tiêu hóa và được ứng dụng trong sản xuất. Tác hại: một số vi khuẩn gây bệnh, làm hỏng thực phẩm và gây ô nhiễm môi trường. Cần giữ vệ sinh, rửa tay, ăn chín uống sôi và bảo quản thực phẩm đúng cách.",
        rubric: [
          "Nêu được ít nhất hai lợi ích.",
          "Nêu được ít nhất hai tác hại.",
          "Đề xuất được biện pháp phòng tránh phù hợp."
        ]
      }
    ]
  },


  /* =====================================================
     LỊCH SỬ 6
     ===================================================== */

  history: {

    name: "Lịch sử 6",
    icon: "🏛️",

    // CÂU HỎI CHÍNH - ĐỀ CƯƠNG
    main: [

      {
        id: "HIS-M01",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Hệ đếm lấy số 60 làm cơ sở là thành tựu văn hóa của cư dân:",
        options: ["Ai Cập cổ đại.", "Ấn Độ cổ đại.", "Trung Quốc cổ đại.", "Lưỡng Hà cổ đại."],
        answer: 3,
        explanation: "Cư dân Lưỡng Hà sử dụng hệ đếm lấy 60 làm cơ sở."
      },

      {
        id: "HIS-M02",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Nhà nước Ai Cập cổ đại được hình thành tại lưu vực dòng sông nào?",
        options: ["Sông Nin.", "Sông Ấn.", "Sông Hằng.", "Sông Ti-grơ."],
        answer: 0,
        explanation: "Nền văn minh Ai Cập cổ đại hình thành và phát triển bên lưu vực sông Nin."
      },

      {
        id: "HIS-M03",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Lưỡng Hà là tên gọi vùng đất giữa hai con sông nào?",
        options: [
          "Hoàng Hà và Trường Giang.",
          "Sông Ơ-phơ-rát và Ti-grơ.",
          "Sông Ấn và sông Hằng.",
          "Sông Hồng và sông Đà."
        ],
        answer: 1,
        explanation: "Lưỡng Hà nằm giữa hai dòng sông Ti-grơ và Ơ-phơ-rát."
      },

      {
        id: "HIS-M04",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Khoảng 3500 TCN, người nguyên thủy đã phát hiện ra:",
        options: ["Đồng đỏ.", "Đồng thau.", "Sắt.", "Nhựa."],
        answer: 0,
        explanation: "Khoảng 3500 TCN, con người đã phát hiện và sử dụng đồng đỏ."
      },

      {
        id: "HIS-M05",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Khoảng 2000 năm TCN, người nguyên thủy đã biết dùng nguyên liệu nào để chế tạo công cụ lao động?",
        options: ["Thép.", "Đồng thau.", "Sắt.", "Nhựa."],
        answer: 1,
        explanation: "Theo đáp án tổng hợp của đề cương, khoảng 2000 TCN con người đã biết sử dụng đồng thau."
      },

      {
        id: "HIS-M06",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Ấn Độ cổ đại nằm chủ yếu ở khu vực nào?",
        options: ["Đông Bắc Á.", "Nam Á.", "Tây Á.", "Đông Nam Á."],
        answer: 1,
        explanation: "Ấn Độ cổ đại nằm chủ yếu ở khu vực Nam Á."
      },

      {
        id: "HIS-M07",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Hai con sông lớn gắn với sự hình thành văn minh Ấn Độ cổ đại là:",
        options: [
          "Sông Nin và sông Ti-grơ.",
          "Sông Hoàng Hà và sông Trường Giang.",
          "Sông Ấn và sông Hằng.",
          "Sông Ơ-phơ-rát và sông Nin."
        ],
        answer: 2,
        explanation: "Văn minh Ấn Độ cổ đại gắn liền với hai con sông lớn là sông Ấn và sông Hằng."
      },

      {
        id: "HIS-M08",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Người bản địa Đra-vi-đa đã xây dựng những thành thị đầu tiên dọc theo hai bên bờ sông nào?",
        options: ["Sông Hằng.", "Sông Ấn.", "Sông Nin.", "Sông Hoàng Hà."],
        answer: 1,
        explanation: "Người Đra-vi-đa xây dựng những thành thị đầu tiên bên lưu vực sông Ấn."
      },

      {
        id: "HIS-M09",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Đẳng cấp cao nhất trong xã hội Ấn Độ cổ đại là:",
        options: ["Su-đra.", "Vai-si-a.", "Ksa-tri-a.", "Bra-man."],
        answer: 3,
        explanation: "Bra-man là đẳng cấp tăng lữ, có địa vị cao nhất trong xã hội Ấn Độ cổ đại."
      },

      {
        id: "HIS-M10",
        type: "mcq",
        difficulty: "Thông hiểu",
        question: "Lễ hội tắm nước sông Hằng thể hiện rõ yếu tố nào trong đời sống của người Ấn Độ?",
        options: ["Tôn giáo và tín ngưỡng.", "Quân sự.", "Luật pháp.", "Kĩ thuật luyện kim."],
        answer: 0,
        explanation: "Lễ hội tắm sông Hằng gắn với đời sống tôn giáo và tín ngưỡng của người Ấn Độ."
      },

      {
        id: "HIS-M11",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Chữ viết thời kì cổ đại của Trung Quốc là chữ gì?",
        options: ["Chữ giáp cốt.", "Tiếng Việt.", "Chữ Phạn.", "Chữ La-tinh."],
        answer: 0,
        explanation: "Chữ giáp cốt là một dạng chữ viết cổ của Trung Quốc."
      },

      {
        id: "HIS-M12",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Một trong những bộ sử nổi tiếng của Trung Quốc thời cổ đại là:",
        options: ["I-li-át.", "Sử kí.", "Hồng lâu mộng.", "Tây du kí."],
        answer: 1,
        explanation: "Sử kí là bộ sử nổi tiếng do Tư Mã Thiên biên soạn."
      },

      {
        id: "HIS-M13",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Một trong những thầy thuốc nổi tiếng của Trung Quốc thời cổ đại là:",
        options: ["Lữ Bố.", "Lưu Bị.", "Hoa Đà.", "Tào Tháo."],
        answer: 2,
        explanation: "Hoa Đà là thầy thuốc nổi tiếng trong lịch sử Trung Quốc."
      },

      {
        id: "HIS-M14",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Một trong những công trình kiến trúc nổi tiếng của Trung Quốc là:",
        options: ["Tử Cấm Thành.", "Thiên An Môn.", "Di Hòa Viên.", "Vạn Lí Trường Thành."],
        answer: 3,
        explanation: "Vạn Lí Trường Thành là công trình kiến trúc nổi tiếng của Trung Quốc."
      },

      {
        id: "HIS-M15",
        type: "mcq",
        difficulty: "Thông hiểu",
        question: "Nền tảng kinh tế của các quốc gia Hy Lạp và La Mã cổ đại là:",
        options: [
          "Nông nghiệp trồng lúa nước.",
          "Thủ công nghiệp.",
          "Thương nghiệp.",
          "Thủ công nghiệp và thương nghiệp."
        ],
        answer: 3,
        explanation: "Thủ công nghiệp và thương nghiệp là nền tảng quan trọng của kinh tế Hy Lạp và La Mã cổ đại."
      },

      {
        id: "HIS-M16",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "I-ta-li-a là nơi khởi sinh nền văn minh nào?",
        options: ["Ai Cập.", "Hy Lạp.", "Lưỡng Hà.", "La Mã."],
        answer: 3,
        explanation: "Bán đảo I-ta-li-a là nơi khởi sinh nền văn minh La Mã."
      },

      {
        id: "HIS-M17",
        type: "mcq",
        difficulty: "Thông hiểu",
        question: "Yếu tố tự nhiên có ý nghĩa quan trọng đối với sự phát triển của nền văn minh Hy Lạp – La Mã là:",
        options: ["Đồng bằng rộng lớn.", "Khí hậu ấm áp trong lành.", "Biển Địa Trung Hải.", "Hệ thống các sông lớn."],
        answer: 2,
        explanation: "Biển Địa Trung Hải tạo điều kiện thuận lợi cho giao thông và buôn bán."
      },

      {
        id: "HIS-M18",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Người Hy Lạp và La Mã đã đưa các sản phẩm thủ công nghiệp bán ở đâu?",
        options: [
          "Khắp thế giới.",
          "Khắp các nước phương Đông.",
          "Khắp mọi miền ven biển Địa Trung Hải.",
          "Khắp Trung Quốc và Ấn Độ."
        ],
        answer: 2,
        explanation: "Các sản phẩm thủ công nghiệp được trao đổi tại nhiều vùng ven biển Địa Trung Hải."
      },

      {
        id: "HIS-M19",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Ở A-ten, những ai có quyền tham gia Đại hội nhân dân?",
        options: [
          "Công dân nam từ 18 tuổi trở lên.",
          "Công dân nữ từ 21 tuổi trở lên.",
          "Mọi công dân từ 18 tuổi trở lên.",
          "Mọi công dân không phân biệt tuổi tác."
        ],
        answer: 0,
        explanation: "Theo nội dung đề cương, công dân nam trưởng thành từ 18 tuổi trở lên có quyền tham gia Đại hội nhân dân A-ten."
      },

      {
        id: "HIS-M20",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Đứng đầu nhà nước đế chế La Mã cổ đại là:",
        options: ["Hoàng đế.", "Chấp chính quan.", "Tể tướng.", "Pha-ra-ông."],
        answer: 0,
        explanation: "Hoàng đế là người đứng đầu nhà nước đế chế La Mã cổ đại."
      },

      {
        id: "HIS-M21",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Đông Nam Á nằm trên con đường hàng hải nối liền giữa:",
        options: [
          "Đại Tây Dương và Thái Bình Dương.",
          "Đại Tây Dương và Ấn Độ Dương.",
          "Ấn Độ Dương và Bắc Băng Dương.",
          "Ấn Độ Dương và Thái Bình Dương."
        ],
        answer: 3,
        explanation: "Đông Nam Á nằm trên tuyến hàng hải quan trọng nối Ấn Độ Dương với Thái Bình Dương."
      },

      {
        id: "HIS-M22",
        type: "mcq",
        difficulty: "Thông hiểu",
        question: "Khí hậu nhiệt đới gió mùa ở Đông Nam Á thuận lợi cho việc trồng loại cây nào?",
        options: ["Cây ô liu.", "Lúa mạch.", "Lúa nước.", "Các loại cây ôn đới."],
        answer: 2,
        explanation: "Nhiệt độ cao và lượng mưa tương đối lớn tạo điều kiện thuận lợi cho nghề trồng lúa nước."
      },

      {
        id: "HIS-M23",
        type: "mcq",
        difficulty: "Nhận biết",
        question: "Quốc gia phong kiến nào ở Đông Nam Á phát triển mạnh về buôn bán đường biển?",
        options: ["Chân Lạp.", "Căm-pu-chia.", "Sri Vi-giay-a.", "Pa-gan."],
        answer: 2,
        explanation: "Sri Vi-giay-a là vương quốc phát triển mạnh về thương mại đường biển."
      },

      {
        id: "HIS-M24",
        type: "mcq",
        difficulty: "Thông hiểu",
        question: "Thương nhân nước ngoài bị hấp dẫn bởi điều gì từ vương quốc Sri Vi-giay-a?",
        options: [
          "Nhà vua rất thân thiện.",
          "Đất nước có nhiều cây gỗ.",
          "Đất nước có nhiều cây thuốc quý và dầu thơm.",
          "Đất nước có nhiều cây cà phê."
        ],
        answer: 2,
        explanation: "Cây thuốc quý và dầu thơm là những mặt hàng có giá trị, thu hút thương nhân nước ngoài."
      },

      {
        id: "HIS-M25",
        type: "mcq",
        difficulty: "Thông hiểu",
        question: "Nhận định nào sau đây là đúng?",
        options: [
          "Nền kinh tế các vương quốc Đông Nam Á phụ thuộc hoàn toàn vào giao lưu bên ngoài.",
          "Các vương quốc Đông Nam Á chỉ buôn bán với thương nhân Ấn Độ.",
          "Tất cả thương cảng Đông Nam Á đều thuộc các quốc gia hải đảo.",
          "Giao lưu thương mại với nước ngoài thúc đẩy kinh tế và văn hóa các vương quốc Đông Nam Á."
        ],
        answer: 3,
        explanation: "Giao lưu thương mại góp phần thúc đẩy kinh tế, văn hóa và sự phát triển của các vương quốc Đông Nam Á."
      }
    ],

    // CÂU HỎI TỰ TẠO
    created: [

      {
        id: "HIS-C01",
        type: "mcq",
        difficulty: "Thông hiểu",
        question: "Vì sao các nền văn minh phương Đông cổ đại thường hình thành bên những dòng sông lớn?",
        options: [
          "Vì sông ngòi ngăn cản mọi hoạt động sản xuất.",
          "Vì có nguồn nước, đất phù sa và điều kiện thuận lợi cho nông nghiệp.",
          "Vì các dòng sông không bao giờ thay đổi.",
          "Vì không cần lao động để sản xuất."
        ],
        answer: 1,
        explanation: "Sông lớn cung cấp nước, phù sa và điều kiện thuận lợi cho trồng trọt, sinh sống."
      },

      {
        id: "HIS-C02",
        type: "mcq",
        difficulty: "Vận dụng",
        question: "Một nhà nghiên cứu tìm thấy dấu tích của một nền văn minh cổ đại bên sông Nin. Nền văn minh đó có khả năng là:",
        options: ["Ai Cập.", "Lưỡng Hà.", "Trung Quốc.", "La Mã."],
        answer: 0,
        explanation: "Ai Cập cổ đại hình thành bên lưu vực sông Nin."
      },

      {
        id: "HIS-C03",
        type: "mcq",
        difficulty: "Thông hiểu",
        question: "Trong xã hội Ấn Độ cổ đại, đẳng cấp nào chủ yếu gồm nông dân, thương nhân và thợ thủ công?",
        options: ["Bra-man.", "Ksa-tri-a.", "Vai-si-a.", "Su-đra."],
        answer: 2,
        explanation: "Vai-si-a gồm nông dân, thương nhân và thợ thủ công."
      },

      {
        id: "HIS-C04",
        type: "mcq",
        difficulty: "Vận dụng",
        question: "Một di sản văn hóa Việt Nam có nhiều đền tháp gạch và chịu ảnh hưởng của Ấn Độ giáo là:",
        options: ["Thánh địa Mỹ Sơn.", "Hoàng thành Thăng Long.", "Văn Miếu – Quốc Tử Giám.", "Thành nhà Hồ."],
        answer: 0,
        explanation: "Thánh địa Mỹ Sơn thể hiện rõ sự giao lưu văn hóa giữa Ấn Độ và người Chăm."
      },

      {
        id: "HIS-C05",
        type: "mcq",
        difficulty: "Thông hiểu",
        question: "Bộ Sử kí nổi tiếng của Trung Quốc gắn với tên tuổi nhà sử học nào?",
        options: ["Hoa Đà.", "Tư Mã Thiên.", "Ác-si-mét.", "Pi-ta-go."],
        answer: 1,
        explanation: "Tư Mã Thiên là tác giả của bộ Sử kí nổi tiếng."
      },

      {
        id: "HIS-C06",
        type: "mcq",
        difficulty: "Vận dụng cao",
        question: "Nếu không có vị trí thuận lợi trên tuyến hàng hải quốc tế, hoạt động buôn bán đường biển của nhiều vương quốc Đông Nam Á có thể sẽ:",
        options: [
          "Có ít điều kiện thuận lợi hơn.",
          "Chắc chắn phát triển nhanh hơn.",
          "Không cần giao lưu với bên ngoài.",
          "Không chịu ảnh hưởng của địa lí."
        ],
        answer: 0,
        explanation: "Vị trí địa lí thuận lợi giúp Đông Nam Á phát triển giao thương đường biển."
      }
    ],

    // CÂU HỎI ĐÚNG - SAI TỰ TẠO
    trueFalse: [

      {
        id: "HIS-TF01",
        question: "Về các nền văn minh cổ đại:",
        statements: [
          { text: "Ai Cập cổ đại hình thành bên lưu vực sông Nin.", answer: true, explanation: "Sông Nin có vai trò quan trọng đối với sự hình thành nền văn minh Ai Cập." },
          { text: "Lưỡng Hà nằm giữa sông Ấn và sông Hằng.", answer: false, explanation: "Lưỡng Hà nằm giữa sông Ti-grơ và Ơ-phơ-rát." },
          { text: "Cư dân Lưỡng Hà sử dụng hệ đếm cơ số 60.", answer: true, explanation: "Đây là một thành tựu quan trọng của cư dân Lưỡng Hà." },
          { text: "Ấn Độ cổ đại nằm chủ yếu ở Nam Á.", answer: true, explanation: "Ấn Độ cổ đại thuộc khu vực Nam Á." }
        ]
      },

      {
        id: "HIS-TF02",
        question: "Về văn hóa Trung Quốc, Hy Lạp và La Mã:",
        statements: [
          { text: "Chữ giáp cốt là chữ viết cổ của Trung Quốc.", answer: true, explanation: "Chữ giáp cốt là một dạng chữ viết cổ của Trung Quốc." },
          { text: "Hoa Đà là nhà sử học nổi tiếng.", answer: false, explanation: "Hoa Đà là thầy thuốc nổi tiếng; Tư Mã Thiên là nhà sử học." },
          { text: "I-ta-li-a là nơi khởi sinh nền văn minh La Mã.", answer: true, explanation: "Văn minh La Mã khởi sinh trên bán đảo I-ta-li-a." },
          { text: "Biển Địa Trung Hải không có vai trò đối với thương mại Hy Lạp và La Mã.", answer: false, explanation: "Biển Địa Trung Hải có vai trò rất quan trọng đối với giao thông và buôn bán." }
        ]
      }
    ],

    // TRẢ LỜI NGẮN
    shortAnswer: [

      {
        id: "HIS-SA01",
        question: "Kể tên bốn đẳng cấp trong xã hội Ấn Độ cổ đại.",
        answer: "Bra-man, Ksa-tri-a, Vai-si-a và Su-đra.",
        keywords: ["Bra-man", "Ksa-tri-a", "Vai-si-a", "Su-đra"],
        explanation: "Cần kể đủ bốn đẳng cấp."
      },

      {
        id: "HIS-SA02",
        question: "Kể tên hai con sông lớn gắn với sự hình thành văn minh Ấn Độ cổ đại.",
        answer: "Sông Ấn và sông Hằng.",
        keywords: ["sông Ấn", "sông Hằng"],
        explanation: "Hai dòng sông này có vai trò quan trọng đối với văn minh Ấn Độ."
      },

      {
        id: "HIS-SA03",
        question: "Nêu tên một công trình kiến trúc nổi tiếng của Trung Quốc thời cổ đại.",
        answer: "Vạn Lí Trường Thành.",
        keywords: ["Vạn Lí Trường Thành"],
        explanation: "Đây là công trình kiến trúc nổi tiếng của Trung Quốc."
      },

      {
        id: "HIS-SA04",
        question: "Vương quốc nào ở Đông Nam Á phát triển mạnh về buôn bán đường biển?",
        answer: "Sri Vi-giay-a.",
        keywords: ["Sri Vi-giay-a"],
        explanation: "Sri Vi-giay-a có vị trí thuận lợi cho hoạt động thương mại đường biển."
      }
    ],

    // TỰ LUẬN
    essay: [

      {
        id: "HIS-E01",
        question: "Trình bày chế độ xã hội của Ấn Độ cổ đại.",
        answer: "Xã hội Ấn Độ cổ đại được chia thành bốn đẳng cấp: Bra-man là tăng lữ, có địa vị cao nhất; Ksa-tri-a gồm quý tộc, vua chúa và chiến binh; Vai-si-a gồm nông dân, thương nhân và thợ thủ công; Su-đra là đẳng cấp thấp nhất. Chế độ đẳng cấp quy định chặt chẽ địa vị và quyền lợi, tạo nên sự bất bình đẳng trong xã hội.",
        rubric: [
          "Nêu được bốn đẳng cấp.",
          "Trình bày đúng đặc điểm từng đẳng cấp.",
          "Nêu được tính chất bất bình đẳng của chế độ đẳng cấp."
        ]
      },

      {
        id: "HIS-E02",
        question: "Lựa chọn một di sản văn hóa Việt Nam chịu ảnh hưởng từ nền văn minh Ấn Độ và trình bày những giá trị đặc sắc của di sản đó.",
        answer: "Có thể chọn Thánh địa Mỹ Sơn. Di sản này có kiến trúc đền tháp gạch độc đáo, thể hiện ảnh hưởng của Ấn Độ giáo, đặc biệt là tín ngưỡng thờ thần Shiva. Các hoa văn, tượng và phù điêu được chạm khắc tinh xảo, giúp tìm hiểu đời sống văn hóa và tín ngưỡng của người Chăm xưa.",
        rubric: [
          "Nêu được tên một di sản phù hợp.",
          "Trình bày giá trị kiến trúc.",
          "Trình bày giá trị tôn giáo hoặc nghệ thuật.",
          "Nêu được giá trị lịch sử, văn hóa."
        ]
      },

      {
        id: "HIS-E03",
        question: "Trình bày những thành tựu văn hóa của Trung Quốc thời cổ đại.",
        answer: "Trung Quốc cổ đại có nhiều thành tựu văn hóa: chữ viết có chữ giáp cốt; văn học có Kinh Thi; sử học có Sử kí của Tư Mã Thiên; y học có thầy thuốc Hoa Đà; kiến trúc có Vạn Lí Trường Thành.",
        rubric: [
          "Nêu được thành tựu chữ viết.",
          "Nêu được thành tựu văn học và sử học.",
          "Nêu được thành tựu y học.",
          "Nêu được thành tựu kiến trúc."
        ]
      },

      {
        id: "HIS-E04",
        question: "Trình bày những thành tựu văn hóa tiêu biểu của Hy Lạp và La Mã cổ đại. Những thành tựu nào còn ảnh hưởng đến ngày nay?",
        answer: "Hy Lạp và La Mã có nhiều thành tựu về chữ viết, văn học với sử thi I-li-át và Ô-đi-xê, sử học với Hê-rô-đốt, toán học và khoa học với Pi-ta-go và Ác-si-mét, kiến trúc với đền Pác-tê-nông và đấu trường Cô-li-dê, cùng luật pháp La Mã. Ngày nay, chữ cái La-tinh, kiến thức khoa học, luật pháp và kiến trúc cổ đại vẫn có ảnh hưởng rộng rãi.",
        rubric: [
          "Nêu được thành tựu chữ viết và văn học.",
          "Nêu được thành tựu sử học, khoa học.",
          "Nêu được thành tựu kiến trúc và luật pháp.",
          "Chỉ ra được những ảnh hưởng còn tồn tại ngày nay."
        ]
      }
    ]
  }
};


/* =====================================================
   HÀM HỖ TRỢ CHO SCRIPT.JS
   ===================================================== */

// Lấy danh sách môn học
function getSubjects() {
  return Object.keys(QUESTION_BANK);
}

// Lấy toàn bộ câu hỏi trắc nghiệm của một môn
function getAllMCQ(subject) {
  const bank = QUESTION_BANK[subject];

  if (!bank) return [];

  return [
    ...bank.main,
    ...bank.created
  ].filter(q => q.type === "mcq");
}

// Lấy riêng câu hỏi chính
function getMainQuestions(subject) {
  return QUESTION_BANK[subject]?.main || [];
}

// Lấy riêng câu hỏi tự tạo
function getCreatedQuestions(subject) {
  return QUESTION_BANK[subject]?.created || [];
}

// Lấy câu hỏi theo độ khó
function getQuestionsByDifficulty(subject, difficulty) {
  return getAllMCQ(subject).filter(
    q => q.difficulty === difficulty
  );
}

// Tạo đề theo số câu chính và số câu tự tạo
function generateExam(subject, mainCount, createdCount, difficulty = "Tất cả") {

  const bank = QUESTION_BANK[subject];

  if (!bank) {
    throw new Error("Không tìm thấy môn học.");
  }

  mainCount = Math.max(0, Math.floor(Number(mainCount) || 0));
  createdCount = Math.max(0, Math.floor(Number(createdCount) || 0));

  // Giới hạn tổng số câu là 20
  if (mainCount + createdCount > 20) {
    throw new Error("Tổng số câu không được vượt quá 20.");
  }

  let mainPool = [...bank.main];
  let createdPool = [...bank.created];

  if (difficulty !== "Tất cả") {
    mainPool = mainPool.filter(
      q => q.difficulty === difficulty
    );

    createdPool = createdPool.filter(
      q => q.difficulty === difficulty
    );
  }

  if (mainCount > mainPool.length) {
    throw new Error("Không đủ câu hỏi chính ở mức độ đã chọn.");
  }

  if (createdCount > createdPool.length) {
    throw new Error("Không đủ câu hỏi tự tạo ở mức độ đã chọn.");
  }

  // Trộn ngẫu nhiên
  function shuffle(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
  }

  const selectedMain = shuffle(mainPool).slice(0, mainCount);
  const selectedCreated = shuffle(createdPool).slice(0, createdCount);

  return shuffle([
    ...selectedMain,
    ...selectedCreated
  ]);
}

// Lấy câu hỏi đúng - sai
function getTrueFalseQuestions(subject) {
  return QUESTION_BANK[subject]?.trueFalse || [];
}

// Lấy câu hỏi trả lời ngắn
function getShortAnswerQuestions(subject) {
  return QUESTION_BANK[subject]?.shortAnswer || [];
}

// Lấy câu hỏi tự luận
function getEssayQuestions(subject) {
  return QUESTION_BANK[subject]?.essay || [];
}

// Thống kê ngân hàng câu hỏi
function getQuestionStats(subject) {
  const bank = QUESTION_BANK[subject];

  if (!bank) return null;

  return {
    main: bank.main.length,
    created: bank.created.length,
    trueFalse: bank.trueFalse.length,
    shortAnswer: bank.shortAnswer.length,
    essay: bank.essay.length,
    totalMCQ: bank.main.length + bank.created.length
  };
}

// Xuất dữ liệu để script.js sử dụng
window.QUESTION_BANK = QUESTION_BANK;
window.getSubjects = getSubjects;
window.getAllMCQ = getAllMCQ;
window.getMainQuestions = getMainQuestions;
window.getCreatedQuestions = getCreatedQuestions;
window.getQuestionsByDifficulty = getQuestionsByDifficulty;
window.generateExam = generateExam;
window.getTrueFalseQuestions = getTrueFalseQuestions;
window.getShortAnswerQuestions = getShortAnswerQuestions;
window.getEssayQuestions = getEssayQuestions;
window.getQuestionStats = getQuestionStats;
