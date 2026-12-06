// FILE SINH TỰ ĐỘNG từ script (gen.py) — 6 đề mới: Câu 1 PEAS theo kịch bản, Câu 2–6 theo các dạng bài trong vd.pdf.
// Mọi bảng lời giải được tính bằng code.
export const NEW_EXAMS = [
 {
  "id": "de1",
  "title": "Đề 1: Taxi tự hành",
  "short": "Đề 1",
  "sub": "Taxi tự hành",
  "types": [
   "A*",
   "Hill-Climbing (4-Queens)",
   "Backtracking + Forward Checking",
   "Minimax & Alpha-Beta",
   "Naïve Bayes"
  ],
  "questions": [
   {
    "no": 1,
    "topic": "Tác tử thông minh — PEAS & môi trường",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "<b>Kịch bản:</b> Cho hệ thống thông minh <b>\"Xe taxi tự hành đưa đón khách trong đô thị\"</b>. Xe có nhiệm vụ tiếp nhận điểm đón và điểm đến từ hành khách, tự động điều hướng trên đường phố đông đúc, tuân thủ tín hiệu giao thông, tránh người đi bộ và phương tiện khác để đưa khách đến nơi an toàn, đúng giờ và tối ưu hóa chi phí nhiên liệu/doanh thu."
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.75 điểm)</b> Hãy mô tả chi tiết 4 thành phần trong mô hình PEAS (P, E, A, S) của hệ thống Taxi tự hành này.",
       "<b>(0.75 điểm)</b> Phân tích và chỉ rõ tính chất môi trường hoạt động theo 3 cặp đặc trưng sau (có giải thích ngắn gọn): (1) Quan sát được toàn phần (Fully Observable) hay Quan sát được một phần (Partially Observable)? (2) Cho trước (Deterministic) hay Ngẫu nhiên (Stochastic)? (3) Tĩnh (Static) hay Động (Dynamic)?"
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "1) Mô hình PEAS",
      "points": "0.75",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Thành phần",
         "Mô tả"
        ],
        "rows": [
         [
          "P — Performance Measure (Độ đo hiệu quả)",
          "An toàn (không va chạm, không gây tai nạn); đến đúng điểm và đúng giờ; tuân thủ luật giao thông; chuyến đi êm ái, thoải mái cho khách; tối thiểu chi phí nhiên liệu, tối đa doanh thu/lợi nhuận; ít ảnh hưởng tới người tham gia giao thông khác."
         ],
         [
          "E — Environment (Môi trường)",
          "Đường phố đô thị, làn đường, giao lộ; đèn và biển báo giao thông; xe cộ khác, người đi bộ; hành khách; cảnh sát giao thông; thời tiết (mưa, sương mù)."
         ],
         [
          "A — Actuators (Cơ cấu tác động)",
          "Vô lăng (bộ lái), chân ga, phanh, cần số; đèn xi-nhan, còi; màn hình/loa giao tiếp với hành khách."
         ],
         [
          "S — Sensors (Cảm biến)",
          "Camera, radar, LiDAR, cảm biến siêu âm; GPS; đồng hồ tốc độ, đồng hồ đo quãng đường; cảm biến động cơ, gia tốc kế; micro, màn hình cảm ứng để khách nhập điểm đến."
         ]
        ],
        "highlight": []
       }
      ]
     },
     {
      "t": "part",
      "label": "2) Tính chất môi trường",
      "points": "0.75",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Cặp đặc trưng",
         "Kết luận",
         "Giải thích ngắn gọn"
        ],
        "rows": [
         [
          "Fully / Partially Observable",
          "Partially Observable",
          "Cảm biến không thấy hết: góc khuất, xe phía trước che, ý định của tài xế và người đi bộ khác không quan sát được."
         ],
         [
          "Deterministic / Stochastic",
          "Stochastic",
          "Không đoán trước chính xác hành vi xe khác, người đi bộ, tình trạng kẹt xe, thời tiết; cùng một hành động có thể cho kết quả khác nhau."
         ],
         [
          "Static / Dynamic",
          "Dynamic",
          "Giao thông thay đổi liên tục ngay cả khi xe đang \"suy nghĩ\" ra quyết định."
         ]
        ],
        "highlight": []
       },
       {
        "t": "answer",
        "text": "Môi trường của Taxi tự hành: <b>Partially Observable — Stochastic — Dynamic</b>."
       }
      ]
     }
    ]
   },
   {
    "no": 2,
    "topic": "Tìm kiếm có thông tin — A*",
    "points": "2.0",
    "problem": [
     {
      "t": "p",
      "text": "Cho đồ thị có hướng biểu diễn không gian trạng thái tìm kiếm từ trạng thái xuất phát S đến trạng thái mục tiêu G. Chi phí đường đi thực tế c(u, v) và giá trị hàm ước lượng h(n) tại mỗi đỉnh được cho trong bảng dưới đây:"
     },
     {
      "t": "table",
      "columns": [
       "Đỉnh n",
       "h(n)",
       "Các cung xuất phát từ n và chi phí c(u, v)"
      ],
      "rows": [
       [
        "S",
        "7",
        "(S, A): 4, (S, B): 1"
       ],
       [
        "A",
        "5",
        "(A, C): 3"
       ],
       [
        "B",
        "6",
        "(B, A): 2, (B, D): 7"
       ],
       [
        "C",
        "3",
        "(C, G): 4, (C, D): 1"
       ],
       [
        "D",
        "2",
        "(D, G): 2"
       ],
       [
        "G",
        "0",
        "Đích"
       ]
      ],
      "highlight": []
     },
     {
      "t": "caption",
      "text": "Hình vẽ đồ thị tương ứng với bảng (số trên cung = c(u, v), số dưới đỉnh = h(n)):"
     },
     {
      "t": "graph",
      "graph": {
       "start": "S",
       "goal": "G",
       "nodes": [
        {
         "id": "S",
         "x": 60,
         "y": 125,
         "h": 7
        },
        {
         "id": "A",
         "x": 190,
         "y": 45,
         "h": 5
        },
        {
         "id": "B",
         "x": 190,
         "y": 205,
         "h": 6
        },
        {
         "id": "C",
         "x": 340,
         "y": 45,
         "h": 3
        },
        {
         "id": "D",
         "x": 340,
         "y": 205,
         "h": 2
        },
        {
         "id": "G",
         "x": 470,
         "y": 125,
         "h": 0
        }
       ],
       "edges": [
        {
         "from": "S",
         "to": "A",
         "w": 4
        },
        {
         "from": "S",
         "to": "B",
         "w": 1
        },
        {
         "from": "B",
         "to": "A",
         "w": 2
        },
        {
         "from": "A",
         "to": "C",
         "w": 3
        },
        {
         "from": "B",
         "to": "D",
         "w": 7
        },
        {
         "from": "C",
         "to": "G",
         "w": 4
        },
        {
         "from": "D",
         "to": "G",
         "w": 2
        },
        {
         "from": "C",
         "to": "D",
         "w": 1
        }
       ]
      },
      "path": [
       "S",
       "B",
       "A",
       "C",
       "D",
       "G"
      ],
      "caption": null
     },
     {
      "t": "p",
      "text": "Nếu nhiều nút có cùng giá trị đánh giá, ưu tiên nút đứng trước theo thứ tự bảng chữ cái."
     },
     {
      "t": "reqs",
      "items": [
       "<b>(1.5 điểm)</b> Áp dụng thuật toán A* Search để tìm đường đi từ S đến G. Trình bày chi tiết từng bước phát triển nút, ghi rõ trạng thái của tập OPEN (kèm giá trị g(n), h(n), f(n) = g(n) + h(n)) và tập CLOSED.",
       "<b>(0.5 điểm)</b> Cho biết đường đi tối ưu tìm được, tổng chi phí g(G) tương ứng và kiểm tra hàm h có chấp nhận được (admissible) không."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "1) Chạy A*",
      "points": "1.5",
      "blocks": [
       {
        "t": "formula",
        "text": "f(n) = g(n) + h(n) — luôn lấy ra khỏi OPEN nút có f nhỏ nhất; kiểm tra đích khi LẤY RA, không phải khi sinh; nếu gặp lại nút đang ở OPEN với g nhỏ hơn thì cập nhật."
       },
       {
        "t": "table",
        "columns": [
         "Bước",
         "Nút lấy ra (f nhỏ nhất)",
         "Sinh nút con: g, h, f",
         "OPEN sau bước — n(g, h, f)",
         "CLOSED"
        ],
        "rows": [
         [
          "0",
          "—",
          "Khởi tạo: g(S) = 0, h(S) = 7, f(S) = 7",
          "S(0, 7, 7)",
          "∅"
         ],
         [
          "1",
          "S (f = 7)",
          "A: g = 0 + 4 = 4, h = 5, f = 9; B: g = 0 + 1 = 1, h = 6, f = 7",
          "B(1, 6, 7), A(4, 5, 9)",
          "{S}"
         ],
         [
          "2",
          "B (f = 7)",
          "A: g = 1 + 2 = 3, h = 5, f = 8 (nhỏ hơn g cũ = 4 ⇒ CẬP NHẬT); D: g = 1 + 7 = 8, h = 2, f = 10",
          "A(3, 5, 8), D(8, 2, 10)",
          "{S, B}"
         ],
         [
          "3",
          "A (f = 8)",
          "C: g = 3 + 3 = 6, h = 3, f = 9",
          "C(6, 3, 9), D(8, 2, 10)",
          "{S, B, A}"
         ],
         [
          "4",
          "C (f = 9)",
          "D: g = 6 + 1 = 7, h = 2, f = 9 (nhỏ hơn g cũ = 8 ⇒ CẬP NHẬT); G: g = 6 + 4 = 10, h = 0, f = 10",
          "D(7, 2, 9), G(10, 0, 10)",
          "{S, B, A, C}"
         ],
         [
          "5",
          "D (f = 9)",
          "G: g = 7 + 2 = 9, h = 0, f = 9 (nhỏ hơn g cũ = 10 ⇒ CẬP NHẬT)",
          "G(9, 0, 9)",
          "{S, B, A, C, D}"
         ],
         [
          "6",
          "G (f = 9)",
          "G là đích ⇒ DỪNG",
          "∅",
          "{S, B, A, C, D, G}"
         ]
        ],
        "highlight": [
         6
        ]
       }
      ]
     },
     {
      "t": "part",
      "label": "2) Kết quả & kiểm tra h",
      "points": "0.5",
      "blocks": [
       {
        "t": "answer",
        "text": "Đường đi tối ưu: <b>S → B → A → C → D → G</b>, tổng chi phí <b>g(G) = 1 + 2 + 3 + 1 + 2 = 9</b>."
       },
       {
        "t": "table",
        "columns": [
         "Kiểm tra các đường đi từ S đến G",
         "Chi phí"
        ],
        "rows": [
         [
          "S → B → A → C → D → G",
          "1 + 2 + 3 + 1 + 2 = 9"
         ],
         [
          "S → A → C → D → G",
          "4 + 3 + 1 + 2 = 10"
         ],
         [
          "S → B → A → C → G",
          "1 + 2 + 3 + 4 = 10"
         ],
         [
          "S → B → D → G",
          "1 + 7 + 2 = 10"
         ],
         [
          "S → A → C → G",
          "4 + 3 + 4 = 11"
         ]
        ],
        "highlight": [
         0
        ]
       },
       {
        "t": "table",
        "columns": [
         "Đỉnh",
         "h(n)",
         "h*(n) — chi phí thật nhỏ nhất đến G",
         "h(n) ≤ h*(n)?"
        ],
        "rows": [
         [
          "S",
          "7",
          "9",
          "✔"
         ],
         [
          "A",
          "5",
          "6",
          "✔"
         ],
         [
          "B",
          "6",
          "8",
          "✔"
         ],
         [
          "C",
          "3",
          "3",
          "✔"
         ],
         [
          "D",
          "2",
          "2",
          "✔"
         ],
         [
          "G",
          "0",
          "0",
          "✔"
         ]
        ],
        "highlight": []
       },
       {
        "t": "tip",
        "text": "Mọi đỉnh đều có h(n) ≤ h*(n) ⇒ h <b>admissible</b> ⇒ A* (tìm kiếm trên cây) đảm bảo tìm được đường đi tối ưu.",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 3,
    "topic": "Tìm kiếm cục bộ — Hill-Climbing (4-Queens)",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "Cho bài toán 4-Queens với trạng thái S = (3,1,1,2), mỗi phần tử biểu diễn hàng của quân hậu tại cột tương ứng (cột 1 → 4). Hàm đánh giá h(S) là số cặp quân hậu tấn công nhau (cùng hàng hoặc cùng đường chéo). Thuật toán Hill-Climbing cực tiểu hóa h."
     },
     {
      "t": "board",
      "boards": [
       {
        "state": [
         3,
         1,
         1,
         2
        ],
        "title": "Trạng thái S = (3,1,1,2)",
        "col": 3
       }
      ]
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.5 điểm)</b> Tính h(S), liệt kê các cặp quân hậu tấn công nhau.",
       "<b>(0.75 điểm)</b> Giữ nguyên các quân hậu ở những cột khác, xét mọi vị trí hàng mới cho quân hậu tại cột 3. Tính h của từng trạng thái lân cận và chọn trạng thái tốt nhất theo Hill-Climbing.",
       "<b>(0.25 điểm)</b> Trạng thái thu được đã là lời giải chưa? Nêu hạn chế của Hill-Climbing và một cách khắc phục."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) Tính h(S)",
      "points": "0.5",
      "blocks": [
       {
        "t": "board",
        "boards": [
         {
          "state": [
           3,
           1,
           1,
           2
          ],
          "title": "S = (3,1,1,2)",
          "attacks": true
         }
        ]
       },
       {
        "t": "list",
        "items": [
         "Cặp (1,3): hàng 3 và 1, cách nhau 2 cột ⇒ cùng đường chéo.",
         "Cặp (2,3): hàng 1 và 1, cách nhau 1 cột ⇒ cùng hàng.",
         "Cặp (3,4): hàng 1 và 2, cách nhau 1 cột ⇒ cùng đường chéo.",
         "⇒ h(S) = 3."
        ]
       }
      ]
     },
     {
      "t": "part",
      "label": "b) Di chuyển quân hậu cột 3",
      "points": "0.75",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Hàng mới tại cột 3",
         "Trạng thái",
         "h",
         "Các cặp tấn công"
        ],
        "rows": [
         [
          "2",
          "(3,1,2,2)",
          "2",
          "(2,3), (3,4)"
         ],
         [
          "3",
          "(3,1,3,2)",
          "2",
          "(1,3), (3,4)"
         ],
         [
          "4",
          "(3,1,4,2)",
          "0",
          "—"
         ]
        ],
        "highlight": [
         2
        ]
       },
       {
        "t": "board",
        "boards": [
         {
          "state": [
           3,
           1,
           4,
           2
          ],
          "title": "S' = (3,1,4,2)",
          "attacks": true,
          "col": 3
         }
        ]
       },
       {
        "t": "answer",
        "text": "Chọn S' = <b>(3,1,4,2)</b> với h(S') = <b>0</b> &lt; h(S) = 3 ⇒ Hill-Climbing di chuyển sang S'."
       }
      ]
     },
     {
      "t": "part",
      "label": "c) Nhận xét",
      "points": "0.25",
      "blocks": [
       {
        "t": "list",
        "items": [
         "h(S') = 0 ⇒ S' là một lời giải của bài toán 4 hậu.",
         "Hạn chế: Hill-Climbing có thể mắc kẹt ở cực trị cục bộ, vùng bằng phẳng (plateau) hoặc sườn núi (ridge).",
         "Khắc phục: Random-Restart Hill-Climbing (khởi tạo lại ngẫu nhiên nhiều lần), cho phép bước đi ngang (sideways move), hoặc dùng Simulated Annealing."
        ]
       }
      ]
     }
    ]
   },
   {
    "no": 4,
    "topic": "CSP — Backtracking + Forward Checking",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "Một hãng taxi cần phân 4 xe A, B, C, D vào 3 khu vực đón khách được đánh số 1, 2, 3. Miền giá trị: D(A) = D(B) = D(C) = D(D) = {1, 2, 3}."
     },
     {
      "t": "p",
      "text": "Các ràng buộc: A ≠ B, A ≠ C, B ≠ C, B ≠ D, C ≠ D và A + D = 4."
     },
     {
      "t": "caption",
      "text": "Đồ thị ràng buộc:"
     },
     {
      "t": "graph",
      "graph": {
       "undirected": true,
       "nodes": [
        {
         "id": "A",
         "x": 90,
         "y": 60
        },
        {
         "id": "B",
         "x": 300,
         "y": 60
        },
        {
         "id": "C",
         "x": 90,
         "y": 200
        },
        {
         "id": "D",
         "x": 300,
         "y": 200
        }
       ],
       "edges": [
        {
         "from": "A",
         "to": "B"
        },
        {
         "from": "A",
         "to": "C"
        },
        {
         "from": "B",
         "to": "C"
        },
        {
         "from": "B",
         "to": "D"
        },
        {
         "from": "C",
         "to": "D"
        },
        {
         "from": "A",
         "to": "D"
        }
       ]
      },
      "path": [],
      "caption": null
     },
     {
      "t": "reqs",
      "items": [
       "<b>(1.5 điểm)</b> Trình bày quá trình chạy thuật toán Backtracking Search kết hợp Forward Checking để tìm một lời giải. Thứ tự chọn biến: A → B → C → D; giá trị được thử theo thứ tự trong miền (từ trái sang phải). Ghi rõ miền giá trị của các biến sau mỗi bước."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "Backtracking + Forward Checking",
      "points": "1.5",
      "blocks": [
       {
        "t": "formula",
        "text": "Forward Checking: mỗi khi gán một biến, xóa khỏi miền các biến CHƯA GÁN kề với nó những giá trị không còn thỏa ràng buộc; nếu có miền rỗng ⇒ phép gán thất bại ngay (thử giá trị khác hoặc quay lui)."
       },
       {
        "t": "table",
        "columns": [
         "Bước",
         "Hành động",
         "D(A)",
         "D(B)",
         "D(C)",
         "D(D)",
         "Ghi chú"
        ],
        "rows": [
         [
          "0",
          "Khởi tạo",
          "{1, 2, 3}",
          "{1, 2, 3}",
          "{1, 2, 3}",
          "{1, 2, 3}",
          "—"
         ],
         [
          "1",
          "Gán A = 1. FC: xóa 1 khỏi D(B); xóa 1 khỏi D(C); xóa 1, 2 khỏi D(D)",
          "= 1",
          "{2, 3}",
          "{2, 3}",
          "{3}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "2",
          "Gán B = 2. FC: xóa 2 khỏi D(C)",
          "= 1",
          "= 2",
          "{3}",
          "{3}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "3",
          "Gán C = 3. FC: xóa 3 khỏi D(D)",
          "= 1",
          "= 2",
          "= 3",
          "∅",
          "D(D) = ∅ ⇒ thất bại, thử giá trị khác / quay lui"
         ],
         [
          "4",
          "Quay lui: bỏ phép gán B = 2 (các biến sau đã thử hết giá trị)",
          "",
          "",
          "",
          "",
          "Thử giá trị tiếp theo của B"
         ],
         [
          "5",
          "Gán B = 3. FC: xóa 3 khỏi D(C); xóa 3 khỏi D(D)",
          "= 1",
          "= 3",
          "{2}",
          "∅",
          "D(D) = ∅ ⇒ thất bại, thử giá trị khác / quay lui"
         ],
         [
          "6",
          "Quay lui: bỏ phép gán A = 1 (các biến sau đã thử hết giá trị)",
          "",
          "",
          "",
          "",
          "Thử giá trị tiếp theo của A"
         ],
         [
          "7",
          "Gán A = 2. FC: xóa 2 khỏi D(B); xóa 2 khỏi D(C); xóa 1, 3 khỏi D(D)",
          "= 2",
          "{1, 3}",
          "{1, 3}",
          "{2}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "8",
          "Gán B = 1. FC: xóa 1 khỏi D(C)",
          "= 2",
          "= 1",
          "{3}",
          "{2}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "9",
          "Gán C = 3. FC: không xóa giá trị nào",
          "= 2",
          "= 1",
          "= 3",
          "{2}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "10",
          "Gán D = 2. FC: không xóa giá trị nào",
          "= 2",
          "= 1",
          "= 3",
          "= 2",
          "Đã gán đủ tất cả biến ⇒ DỪNG, tìm được lời giải"
         ]
        ],
        "highlight": [
         10
        ]
       },
       {
        "t": "answer",
        "text": "Lời giải: <b>A = 2, B = 1, C = 3, D = 2</b>."
       },
       {
        "t": "tip",
        "text": "Kiểm tra lại: A ≠ B (A = 2, B = 1) ✔; A ≠ C (A = 2, C = 3) ✔; B ≠ C (B = 1, C = 3) ✔; B ≠ D (B = 1, D = 2) ✔; C ≠ D (C = 3, D = 2) ✔; A + D = 4 (A = 2, D = 2) ✔ ⇒ thỏa mãn mọi ràng buộc.",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 5,
    "topic": "Game đối kháng — Minimax & Alpha-Beta",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "Cho cây trò chơi 2 người chơi tổng bằng 0 (gốc A là MAX, tầng 2 là MIN, tầng 3 là MAX) có cấu trúc như sau:"
     },
     {
      "t": "list",
      "items": [
       "Nút A (MAX) có các nút con: B, C.",
       "Nút B (MIN) có các nút con: D, E.",
       "Nút D (MAX) có các nút lá: H = 3, I = 5.",
       "Nút E (MAX) có các nút lá: J = 6, K = 9.",
       "Nút C (MIN) có các nút con: F, G.",
       "Nút F (MAX) có các nút lá: L = 1, M = 2.",
       "Nút G (MAX) có các nút lá: N = 0, O = -1."
      ]
     },
     {
      "t": "tree",
      "tree": {
       "root": {
        "children": [
         {
          "children": [
           {
            "children": [
             {
              "v": 3,
              "id": "H"
             },
             {
              "v": 5,
              "id": "I"
             }
            ],
            "id": "D"
           },
           {
            "children": [
             {
              "v": 6,
              "id": "J"
             },
             {
              "v": 9,
              "id": "K"
             }
            ],
            "id": "E"
           }
          ],
          "id": "B"
         },
         {
          "children": [
           {
            "children": [
             {
              "v": 1,
              "id": "L"
             },
             {
              "v": 2,
              "id": "M"
             }
            ],
            "id": "F"
           },
           {
            "children": [
             {
              "v": 0,
              "id": "N"
             },
             {
              "v": -1,
              "id": "O"
             }
            ],
            "id": "G"
           }
          ],
          "id": "C"
         }
        ],
        "id": "A"
       },
       "caption": "Hình vẽ cây trò chơi của đề",
       "gap": 64,
       "blank": true
      }
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.75 điểm)</b> Tính giá trị Minimax tại tất cả các nút trong. Cho biết người chơi MAX sẽ chọn nước đi sang nút con nào.",
       "<b>(0.75 điểm)</b> Thực hiện thuật toán Alpha-Beta Pruning duyệt các nút từ trái sang phải. Trình bày các giá trị (α, β) được cập nhật tại từng bước. Cho biết các nút/nhánh bị cắt tỉa và giải thích điều kiện cắt tỉa."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) Minimax",
      "points": "0.75",
      "blocks": [
       {
        "t": "list",
        "items": [
         "D (MAX) = max(3, 5) = 5",
         "E (MAX) = max(6, 9) = 9",
         "F (MAX) = max(1, 2) = 2",
         "G (MAX) = max(0, −1) = 0",
         "B (MIN) = min(5, 9) = 5",
         "C (MIN) = min(2, 0) = 0",
         "A (MAX) = max(5, 0) = 5"
        ]
       },
       {
        "t": "tree",
        "tree": {
         "root": {
          "children": [
           {
            "children": [
             {
              "children": [
               {
                "v": 3,
                "id": "H"
               },
               {
                "v": 5,
                "id": "I"
               }
              ],
              "id": "D"
             },
             {
              "children": [
               {
                "v": 6,
                "id": "J"
               },
               {
                "v": 9,
                "id": "K"
               }
              ],
              "id": "E"
             }
            ],
            "id": "B"
           },
           {
            "children": [
             {
              "children": [
               {
                "v": 1,
                "id": "L"
               },
               {
                "v": 2,
                "id": "M"
               }
              ],
              "id": "F"
             },
             {
              "children": [
               {
                "v": 0,
                "id": "N"
               },
               {
                "v": -1,
                "id": "O"
               }
              ],
              "id": "G"
             }
            ],
            "id": "C"
           }
          ],
          "id": "A"
         },
         "caption": "Giá trị Minimax",
         "gap": 64,
         "minimax": true
        }
       },
       {
        "t": "answer",
        "text": "Giá trị gốc A = <b>5</b> ⇒ MAX chọn nước đi sang <b>nút B</b>."
       }
      ]
     },
     {
      "t": "part",
      "label": "b) Alpha-Beta (trái → phải)",
      "points": "0.75",
      "blocks": [
       {
        "t": "formula",
        "text": "MAX cập nhật α = max(α, giá trị con); MIN cập nhật β = min(β, giá trị con); nếu α ≥ β ⇒ cắt các con còn lại. (α, β) được truyền từ cha xuống con."
       },
       {
        "t": "table",
        "columns": [
         "Bước",
         "Nút",
         "Cập nhật",
         "(α, β) tại nút"
        ],
        "rows": [
         [
          "1",
          "A (MAX)",
          "Khởi tạo",
          "(−∞, +∞)"
         ],
         [
          "2",
          "B (MIN)",
          "Nhận (α, β) từ nút cha",
          "(−∞, +∞)"
         ],
         [
          "3",
          "D (MAX)",
          "Nhận (α, β) từ nút cha",
          "(−∞, +∞)"
         ],
         [
          "4",
          "D",
          "Nhận lá H = 3: α = max(−∞, 3) = 3",
          "(3, +∞)"
         ],
         [
          "5",
          "D",
          "Nhận lá I = 5: α = max(3, 5) = 5",
          "(5, +∞)"
         ],
         [
          "6",
          "B",
          "Nhận D = 5: β = min(+∞, 5) = 5",
          "(−∞, 5)"
         ],
         [
          "7",
          "E (MAX)",
          "Nhận (α, β) từ nút cha",
          "(−∞, 5)"
         ],
         [
          "8",
          "E",
          "Nhận lá J = 6: α = max(−∞, 6) = 6 ⇒ α = 6 ≥ β = 5 ⇒ CẮT K",
          "(6, 5)"
         ],
         [
          "9",
          "B",
          "Nhận E = 6: β = min(5, 6) = 5",
          "(−∞, 5)"
         ],
         [
          "10",
          "A",
          "Nhận B = 5: α = max(−∞, 5) = 5",
          "(5, +∞)"
         ],
         [
          "11",
          "C (MIN)",
          "Nhận (α, β) từ nút cha",
          "(5, +∞)"
         ],
         [
          "12",
          "F (MAX)",
          "Nhận (α, β) từ nút cha",
          "(5, +∞)"
         ],
         [
          "13",
          "F",
          "Nhận lá L = 1: α = max(5, 1) = 5",
          "(5, +∞)"
         ],
         [
          "14",
          "F",
          "Nhận lá M = 2: α = max(5, 2) = 5",
          "(5, +∞)"
         ],
         [
          "15",
          "C",
          "Nhận F = 2: β = min(+∞, 2) = 2 ⇒ α = 5 ≥ β = 2 ⇒ CẮT G",
          "(5, 2)"
         ],
         [
          "16",
          "A",
          "Nhận C = 2: α = max(5, 2) = 5",
          "(5, +∞)"
         ]
        ],
        "highlight": [
         7,
         14
        ]
       },
       {
        "t": "tree",
        "tree": {
         "root": {
          "children": [
           {
            "children": [
             {
              "children": [
               {
                "v": 3,
                "id": "H"
               },
               {
                "v": 5,
                "id": "I"
               }
              ],
              "id": "D"
             },
             {
              "children": [
               {
                "v": 6,
                "id": "J"
               },
               {
                "v": 9,
                "id": "K"
               }
              ],
              "id": "E"
             }
            ],
            "id": "B"
           },
           {
            "children": [
             {
              "children": [
               {
                "v": 1,
                "id": "L"
               },
               {
                "v": 2,
                "id": "M"
               }
              ],
              "id": "F"
             },
             {
              "children": [
               {
                "v": 0,
                "id": "N"
               },
               {
                "v": -1,
                "id": "O"
               }
              ],
              "id": "G"
             }
            ],
            "id": "C"
           }
          ],
          "id": "A"
         },
         "caption": "Cây sau khi chạy Alpha-Beta",
         "gap": 64
        }
       },
       {
        "t": "answer",
        "text": "Các nút bị cắt tỉa: <b>K, G</b>. Giá trị gốc vẫn là A = 5, MAX chọn B — giống Minimax."
       },
       {
        "t": "tip",
        "text": "Điều kiện cắt tỉa: tại một nút, khi α ≥ β thì các con còn lại không thể làm thay đổi quyết định ở nút tổ tiên ⇒ bỏ qua. Tại nút MIN: β ≤ α nghĩa là MAX phía trên đã có lựa chọn tốt hơn; tại nút MAX: α ≥ β nghĩa là MIN phía trên đã có lựa chọn tốt hơn.",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 6,
    "topic": "Học máy — Naïve Bayes",
    "points": "2.0",
    "problem": [
     {
      "t": "p",
      "text": "Một hãng taxi tự hành ghi nhận dữ liệu 10 chuyến xe để dự đoán hành khách có để lại đánh giá 5 sao hay không, dựa trên 3 thuộc tính: Giờ (Cao điểm / Bình thường), QuãngĐường (Xa / Gần), ThờiTiết (Mưa / Nắng)."
     },
     {
      "t": "table",
      "columns": [
       "STT",
       "Giờ",
       "QuãngĐường",
       "ThờiTiết",
       "NămSao"
      ],
      "rows": [
       [
        "1",
        "Cao điểm",
        "Xa",
        "Mưa",
        "Có"
       ],
       [
        "2",
        "Bình thường",
        "Gần",
        "Nắng",
        "Có"
       ],
       [
        "3",
        "Bình thường",
        "Xa",
        "Nắng",
        "Có"
       ],
       [
        "4",
        "Cao điểm",
        "Gần",
        "Nắng",
        "Không"
       ],
       [
        "5",
        "Bình thường",
        "Xa",
        "Mưa",
        "Có"
       ],
       [
        "6",
        "Cao điểm",
        "Xa",
        "Nắng",
        "Không"
       ],
       [
        "7",
        "Cao điểm",
        "Gần",
        "Mưa",
        "Không"
       ],
       [
        "8",
        "Bình thường",
        "Gần",
        "Mưa",
        "Có"
       ],
       [
        "9",
        "Bình thường",
        "Xa",
        "Nắng",
        "Có"
       ],
       [
        "10",
        "Bình thường",
        "Gần",
        "Nắng",
        "Không"
       ]
      ],
      "highlight": []
     },
     {
      "t": "reqs",
      "items": [
       "<b>(1.0 điểm)</b> Tính các xác suất tiên nghiệm P(NămSao) và các xác suất có điều kiện cần thiết cho mẫu mới X = (Giờ = Bình thường, QuãngĐường = Xa, ThờiTiết = Mưa).",
       "<b>(1.0 điểm)</b> Tính điểm P(X | c)·P(c) cho từng lớp, chuẩn hóa thành phần trăm và kết luận lớp dự đoán cho X."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "1) Xác suất tiên nghiệm & có điều kiện",
      "points": "1.0",
      "blocks": [
       {
        "t": "formula",
        "text": "Lớp dự đoán = argmax P(c) · Π P(x_i | c) (giả thiết các thuộc tính độc lập có điều kiện khi biết lớp)"
       },
       {
        "t": "list",
        "items": [
         "Lớp Có: 6 mẫu, Lớp Không: 4 mẫu.",
         "P(Có) = 6/10 = 0.6000",
         "P(Không) = 4/10 = 0.4000"
        ]
       },
       {
        "t": "table",
        "columns": [
         "Xác suất có điều kiện",
         "Đếm",
         "Giá trị"
        ],
        "rows": [
         [
          "P(Giờ = Bình thường | Có)",
          "5/6",
          "0.8333"
         ],
         [
          "P(QuãngĐường = Xa | Có)",
          "4/6",
          "0.6667"
         ],
         [
          "P(ThờiTiết = Mưa | Có)",
          "3/6",
          "0.5000"
         ],
         [
          "P(Giờ = Bình thường | Không)",
          "1/4",
          "0.2500"
         ],
         [
          "P(QuãngĐường = Xa | Không)",
          "1/4",
          "0.2500"
         ],
         [
          "P(ThờiTiết = Mưa | Không)",
          "1/4",
          "0.2500"
         ]
        ],
        "highlight": []
       }
      ]
     },
     {
      "t": "part",
      "label": "2) Điểm hậu nghiệm & kết luận",
      "points": "1.0",
      "blocks": [
       {
        "t": "list",
        "items": [
         "P(X | Có)·P(Có) = 5/6 · 4/6 · 3/6 · 6/10 ≈ 0.1667",
         "P(X | Không)·P(Không) = 1/4 · 1/4 · 1/4 · 4/10 ≈ 0.00625",
         "Tổng = 0.1667 + 0.00625 = 0.1729",
         "P(Có | X) = 0.1667 / 0.1729 ≈ 96.39%",
         "P(Không | X) = 0.00625 / 0.1729 ≈ 3.61%"
        ]
       },
       {
        "t": "answer",
        "text": "Lớp có xác suất lớn nhất là <b>Có</b> (96.39%) ⇒ dự đoán X thuộc lớp <b>Có</b>."
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "de2",
  "title": "Đề 2: Hệ thống chẩn đoán y khoa",
  "short": "Đề 2",
  "sub": "Hệ thống chẩn đoán y khoa",
  "types": [
   "UCS",
   "Simulated Annealing",
   "Arc Consistency (AC-3)",
   "Monte Carlo Tree Search",
   "Cây quyết định ID3 (Entropy & Information Gain)"
  ],
  "questions": [
   {
    "no": 1,
    "topic": "Tác tử thông minh — PEAS & môi trường",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "<b>Kịch bản:</b> Cho hệ thống thông minh <b>\"Trợ lý AI chẩn đoán bệnh lý tại phòng khám\"</b>. Hệ thống tương tác với bệnh nhân và bác sĩ thông qua giao diện nhập triệu chứng và kết quả xét nghiệm, đưa ra các câu hỏi khai thác thêm tiền sử bệnh, đề xuất chẩn đoán sơ bộ, phác đồ điều trị phù hợp và cảnh báo tương tác thuốc nhằm hỗ trợ hồi phục sức khỏe bệnh nhân với chi phí hợp lý và hạn chế sai sót chuyên môn."
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.75 điểm)</b> Hãy mô tả chi tiết 4 thành phần trong mô hình PEAS (P, E, A, S) của hệ thống chẩn đoán y khoa này.",
       "<b>(0.75 điểm)</b> Phân tích và chỉ rõ tính chất môi trường hoạt động theo 3 cặp đặc trưng sau (có giải thích ngắn gọn): (1) Quan sát được toàn phần (Fully Observable) hay Quan sát được một phần (Partially Observable)? (2) Cho trước (Deterministic) hay Ngẫu nhiên (Stochastic)? (3) Rời rạc (Discrete) hay Liên tục (Continuous)?"
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "1) Mô hình PEAS",
      "points": "0.75",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Thành phần",
         "Mô tả"
        ],
        "rows": [
         [
          "P — Performance Measure (Độ đo hiệu quả)",
          "Bệnh nhân khỏe lại (chẩn đoán đúng, điều trị hiệu quả); giảm chi phí khám chữa; hạn chế sai sót chuyên môn và tránh kiện tụng; cảnh báo đúng tương tác thuốc; thời gian chẩn đoán nhanh."
         ],
         [
          "E — Environment (Môi trường)",
          "Bệnh nhân, bác sĩ, nhân viên y tế; phòng khám/bệnh viện; hồ sơ bệnh án, kết quả xét nghiệm."
         ],
         [
          "A — Actuators (Cơ cấu tác động)",
          "Màn hình hiển thị: câu hỏi khai thác tiền sử, yêu cầu xét nghiệm, chẩn đoán sơ bộ, phác đồ điều trị, cảnh báo tương tác thuốc."
         ],
         [
          "S — Sensors (Cảm biến)",
          "Giao diện nhập liệu: bàn phím/màn hình cảm ứng/giọng nói để nhập triệu chứng, câu trả lời của bệnh nhân và kết quả xét nghiệm (findings)."
         ]
        ],
        "highlight": []
       }
      ]
     },
     {
      "t": "part",
      "label": "2) Tính chất môi trường",
      "points": "0.75",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Cặp đặc trưng",
         "Kết luận",
         "Giải thích ngắn gọn"
        ],
        "rows": [
         [
          "Fully / Partially Observable",
          "Partially Observable",
          "Hệ thống không \"nhìn\" trực tiếp được bên trong cơ thể; chỉ biết qua triệu chứng bệnh nhân khai và kết quả xét nghiệm (có thể thiếu hoặc sai)."
         ],
         [
          "Deterministic / Stochastic",
          "Stochastic",
          "Cùng một phác đồ, mỗi bệnh nhân đáp ứng khác nhau; diễn tiến bệnh không chắc chắn."
         ],
         [
          "Discrete / Continuous",
          "Continuous",
          "Các đại lượng như nhiệt độ, huyết áp, chỉ số xét nghiệm và tình trạng sức khỏe thay đổi liên tục theo thời gian."
         ]
        ],
        "highlight": []
       },
       {
        "t": "answer",
        "text": "Môi trường của Trợ lý chẩn đoán: <b>Partially Observable — Stochastic — Continuous</b>."
       },
       {
        "t": "tip",
        "text": "Theo bảng phân loại môi trường trong bài giảng, chẩn đoán y khoa là Partially, Single-agent, Stochastic, Sequential, Dynamic, Continuous.",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 2,
    "topic": "Tìm kiếm mù có chi phí — UCS",
    "points": "2.0",
    "problem": [
     {
      "t": "p",
      "text": "Cho đồ thị có hướng có trọng số biểu diễn không gian trạng thái, trạng thái đầu S, trạng thái đích G. Chi phí các cung được cho trong bảng dưới đây:"
     },
     {
      "t": "table",
      "columns": [
       "Đỉnh n",
       "Các cung xuất phát từ n và chi phí c(u, v)"
      ],
      "rows": [
       [
        "S",
        "(S, A): 2, (S, B): 5"
       ],
       [
        "A",
        "(A, B): 2, (A, C): 6"
       ],
       [
        "B",
        "(B, D): 3"
       ],
       [
        "C",
        "(C, G): 3"
       ],
       [
        "D",
        "(D, C): 2, (D, G): 5"
       ],
       [
        "G",
        "Đích"
       ]
      ],
      "highlight": []
     },
     {
      "t": "caption",
      "text": "Hình vẽ đồ thị tương ứng với bảng (số trên cung = chi phí):"
     },
     {
      "t": "graph",
      "graph": {
       "start": "S",
       "goal": "G",
       "nodes": [
        {
         "id": "S",
         "x": 60,
         "y": 125
        },
        {
         "id": "A",
         "x": 190,
         "y": 45
        },
        {
         "id": "B",
         "x": 190,
         "y": 205
        },
        {
         "id": "C",
         "x": 340,
         "y": 45
        },
        {
         "id": "D",
         "x": 340,
         "y": 205
        },
        {
         "id": "G",
         "x": 470,
         "y": 125
        }
       ],
       "edges": [
        {
         "from": "S",
         "to": "A",
         "w": 2
        },
        {
         "from": "S",
         "to": "B",
         "w": 5
        },
        {
         "from": "A",
         "to": "B",
         "w": 2
        },
        {
         "from": "A",
         "to": "C",
         "w": 6
        },
        {
         "from": "B",
         "to": "D",
         "w": 3
        },
        {
         "from": "C",
         "to": "G",
         "w": 3
        },
        {
         "from": "D",
         "to": "C",
         "w": 2
        },
        {
         "from": "D",
         "to": "G",
         "w": 5
        }
       ]
      },
      "path": [
       "S",
       "A",
       "C",
       "G"
      ],
      "caption": null
     },
     {
      "t": "p",
      "text": "Nếu nhiều nút có cùng g(n), ưu tiên nút đứng trước theo thứ tự bảng chữ cái."
     },
     {
      "t": "reqs",
      "items": [
       "<b>(1.5 điểm)</b> Áp dụng thuật toán Uniform-Cost Search (UCS) tìm đường đi từ S đến G. Trình bày từng bước: nút được lấy ra, các nút con sinh ra, trạng thái tập OPEN (kèm g(n)) và CLOSED.",
       "<b>(0.5 điểm)</b> Cho biết đường đi tìm được, tổng chi phí và giải thích vì sao UCS cho lời giải tối ưu."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "1) Chạy UCS",
      "points": "1.5",
      "blocks": [
       {
        "t": "formula",
        "text": "UCS: f(n) = g(n) — luôn lấy ra nút có chi phí tích lũy g nhỏ nhất; kiểm tra đích khi LẤY RA; gặp lại nút ở OPEN với g nhỏ hơn thì cập nhật."
       },
       {
        "t": "table",
        "columns": [
         "Bước",
         "Nút lấy ra (g nhỏ nhất)",
         "Sinh nút con: g(v) = g(u) + c(u, v)",
         "OPEN sau bước — n(g)",
         "CLOSED"
        ],
        "rows": [
         [
          "0",
          "—",
          "Khởi tạo: g(S) = 0",
          "S(0)",
          "∅"
         ],
         [
          "1",
          "S (g = 0)",
          "A: g = 0 + 2 = 2; B: g = 0 + 5 = 5",
          "A(2), B(5)",
          "{S}"
         ],
         [
          "2",
          "A (g = 2)",
          "B: g = 2 + 2 = 4 (nhỏ hơn g cũ = 5 ⇒ CẬP NHẬT); C: g = 2 + 6 = 8",
          "B(4), C(8)",
          "{S, A}"
         ],
         [
          "3",
          "B (g = 4)",
          "D: g = 4 + 3 = 7",
          "D(7), C(8)",
          "{S, A, B}"
         ],
         [
          "4",
          "D (g = 7)",
          "C: g = 7 + 2 = 9 (không nhỏ hơn g cũ = 8 ⇒ giữ nguyên); G: g = 7 + 5 = 12",
          "C(8), G(12)",
          "{S, A, B, D}"
         ],
         [
          "5",
          "C (g = 8)",
          "G: g = 8 + 3 = 11 (nhỏ hơn g cũ = 12 ⇒ CẬP NHẬT)",
          "G(11)",
          "{S, A, B, D, C}"
         ],
         [
          "6",
          "G (g = 11)",
          "G là đích ⇒ DỪNG",
          "∅",
          "{S, A, B, D, C, G}"
         ]
        ],
        "highlight": [
         6
        ]
       }
      ]
     },
     {
      "t": "part",
      "label": "2) Kết quả",
      "points": "0.5",
      "blocks": [
       {
        "t": "answer",
        "text": "Đường đi: <b>S → A → C → G</b>, tổng chi phí <b>2 + 6 + 3 = 11</b>."
       },
       {
        "t": "table",
        "columns": [
         "Kiểm tra các đường đi từ S đến G",
         "Chi phí"
        ],
        "rows": [
         [
          "S → A → C → G",
          "2 + 6 + 3 = 11"
         ],
         [
          "S → A → B → D → C → G",
          "2 + 2 + 3 + 2 + 3 = 12"
         ],
         [
          "S → A → B → D → G",
          "2 + 2 + 3 + 5 = 12"
         ],
         [
          "S → B → D → C → G",
          "5 + 3 + 2 + 3 = 13"
         ],
         [
          "S → B → D → G",
          "5 + 3 + 5 = 13"
         ]
        ],
        "highlight": [
         0
        ]
       },
       {
        "t": "tip",
        "text": "UCS tối ưu vì luôn mở rộng nút có g nhỏ nhất và chỉ dừng khi LẤY đích ra khỏi OPEN — lúc đó mọi đường khác còn trong OPEN đều có chi phí ≥ g(G) (chi phí cung dương).",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 3,
    "topic": "Tìm kiếm cục bộ — Simulated Annealing",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "Thuật toán Simulated Annealing đang ở trạng thái S với chi phí E(S) = 20 (bài toán <b>cực tiểu hóa</b>), nhiệt độ hiện tại T = 5. Ba trạng thái lân cận có chi phí: E(S₁) = 17, E(S₂) = 26, E(S₃) = 23."
     },
     {
      "t": "p",
      "text": "Xác suất chấp nhận: P = 1 nếu ΔE ≤ 0; P = e^(−ΔE/T) nếu ΔE &gt; 0, với ΔE = E(S') − E(S)."
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.75 điểm)</b> Tính ΔE và xác suất chấp nhận của từng trạng thái lân cận S₁, S₂, S₃ tại T = 5.",
       "<b>(0.5 điểm)</b> Giả sử láng giềng được chọn ngẫu nhiên là S₂ và số ngẫu nhiên sinh ra là r = 0.25. Thuật toán có chuyển sang S₂ không? Nếu khi đó nhiệt độ đã giảm còn T = 2 (cùng r = 0.25) thì sao?",
       "<b>(0.25 điểm)</b> Nhận xét vai trò của nhiệt độ T và so sánh với Hill-Climbing."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) Xác suất chấp nhận tại T = 5",
      "points": "0.75",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Láng giềng",
         "E(S')",
         "ΔE = E(S') − E(S)",
         "Xác suất chấp nhận"
        ],
        "rows": [
         [
          "S₁",
          "17",
          "17 − 20 = -3",
          "ΔE ≤ 0 ⇒ P = 1 (luôn chấp nhận)"
         ],
         [
          "S₂",
          "26",
          "26 − 20 = 6",
          "P = e^(−6/5) = e^(−1.2) ≈ 0.3012"
         ],
         [
          "S₃",
          "23",
          "23 − 20 = 3",
          "P = e^(−3/5) = e^(−0.6) ≈ 0.5488"
         ]
        ],
        "highlight": []
       }
      ]
     },
     {
      "t": "part",
      "label": "b) Quyết định với r = 0.25",
      "points": "0.5",
      "blocks": [
       {
        "t": "list",
        "items": [
         "T = 5: P(S₂) = e^(−6/5) ≈ 0.3012; r = 0.25 &lt; 0.3012 ⇒ <b>CHẤP NHẬN</b> chuyển sang S₂ (dù S₂ tệ hơn).",
         "T = 2: P(S₂) = e^(−6/2) = e^(−3) ≈ 0.0498; r = 0.25 &gt; 0.0498 ⇒ <b>KHÔNG chấp nhận</b>, giữ nguyên S."
        ]
       },
       {
        "t": "tip",
        "text": "Quy tắc: chấp nhận trạng thái xấu hơn khi r &lt; P.",
        "warn": false
       }
      ]
     },
     {
      "t": "part",
      "label": "c) Nhận xét",
      "points": "0.25",
      "blocks": [
       {
        "t": "list",
        "items": [
         "T cao ⇒ P lớn ⇒ dễ chấp nhận trạng thái xấu (khám phá rộng, thoát cực trị cục bộ); T giảm dần ⇒ P nhỏ dần ⇒ thuật toán ổn định, gần giống Hill-Climbing.",
         "Hill-Climbing không bao giờ đi tới trạng thái xấu hơn nên dễ kẹt ở cực trị cục bộ; Simulated Annealing thì có thể."
        ]
       }
      ]
     }
    ]
   },
   {
    "no": 4,
    "topic": "CSP — Arc Consistency (AC-3)",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "Bài toán xếp lịch khám của trợ lý y khoa được mô hình hóa thành CSP gồm 3 biến X, Y, Z (khung giờ khám của 3 bệnh nhân) với miền D(X) = D(Y) = D(Z) = {1, 2, 3, 4}."
     },
     {
      "t": "p",
      "text": "Các ràng buộc: X &gt; Y và Y = Z + 1."
     },
     {
      "t": "p",
      "text": "Hàng đợi ban đầu theo thứ tự: (X, Y), (Y, X), (Y, Z), (Z, Y)."
     },
     {
      "t": "caption",
      "text": "Đồ thị ràng buộc:"
     },
     {
      "t": "graph",
      "graph": {
       "undirected": true,
       "nodes": [
        {
         "id": "X",
         "x": 80,
         "y": 125
        },
        {
         "id": "Y",
         "x": 260,
         "y": 125
        },
        {
         "id": "Z",
         "x": 440,
         "y": 125
        }
       ],
       "edges": [
        {
         "from": "X",
         "to": "Y"
        },
        {
         "from": "Y",
         "to": "Z"
        }
       ]
      },
      "path": [],
      "caption": null
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.25 điểm)</b> Liệt kê hàng đợi các cung ban đầu của thuật toán AC-3.",
       "<b>(1.0 điểm)</b> Thực hiện thuật toán AC-3: với mỗi cung được lấy ra, trình bày phép REVISE (giá trị nào bị xóa), các cung được thêm lại vào hàng đợi và trạng thái hàng đợi.",
       "<b>(0.25 điểm)</b> Cho biết miền giá trị cuối cùng của các biến."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) Hàng đợi ban đầu",
      "points": "0.25",
      "blocks": [
       {
        "t": "p",
        "text": "Mỗi ràng buộc nhị phân sinh 2 cung (hai chiều): Queue = [(X, Y), (Y, X), (Y, Z), (Z, Y)]."
       }
      ]
     },
     {
      "t": "part",
      "label": "b) Chạy AC-3",
      "points": "1.0",
      "blocks": [
       {
        "t": "formula",
        "text": "REVISE(X_i, X_j): xóa x ∈ D(X_i) nếu KHÔNG có y ∈ D(X_j) thỏa ràng buộc. Nếu D(X_i) bị thu hẹp ⇒ thêm lại các cung (X_k, X_i) với X_k là láng giềng của X_i, X_k ≠ X_j."
       },
       {
        "t": "table",
        "columns": [
         "Bước",
         "Cung lấy ra",
         "REVISE",
         "Miền sau",
         "Thêm vào hàng đợi",
         "Hàng đợi còn lại"
        ],
        "rows": [
         [
          "1",
          "(X, Y)",
          "Xóa 1 (không có giá trị hỗ trợ trong D(Y))",
          "D(X) = {2, 3, 4}",
          "—",
          "(Y, X), (Y, Z), (Z, Y)"
         ],
         [
          "2",
          "(Y, X)",
          "Xóa 4 (không có giá trị hỗ trợ trong D(X))",
          "D(Y) = {1, 2, 3}",
          "— ((Z, Y) đã có trong hàng đợi)",
          "(Y, Z), (Z, Y)"
         ],
         [
          "3",
          "(Y, Z)",
          "Xóa 1 (không có giá trị hỗ trợ trong D(Z))",
          "D(Y) = {2, 3}",
          "(X, Y)",
          "(Z, Y), (X, Y)"
         ],
         [
          "4",
          "(Z, Y)",
          "Xóa 3, 4 (không có giá trị hỗ trợ trong D(Y))",
          "D(Z) = {1, 2}",
          "—",
          "(X, Y)"
         ],
         [
          "5",
          "(X, Y)",
          "Xóa 2 (không có giá trị hỗ trợ trong D(Y))",
          "D(X) = {3, 4}",
          "—",
          "∅"
         ]
        ],
        "highlight": []
       }
      ]
     },
     {
      "t": "part",
      "label": "c) Kết quả",
      "points": "0.25",
      "blocks": [
       {
        "t": "answer",
        "text": "Miền cuối cùng: <b>D(X) = {3, 4}; D(Y) = {2, 3}; D(Z) = {1, 2}</b>. Hàng đợi rỗng, không miền nào rỗng ⇒ CSP arc-consistent."
       },
       {
        "t": "tip",
        "text": "Kiểm tra: mỗi giá trị còn lại đều có giá trị hỗ trợ, VD X = 3 có Y = 2 (3 &gt; 2); Y = 2 có Z = 1 (2 = 1 + 1); Z = 2 có Y = 3.",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 5,
    "topic": "Game đối kháng — Monte Carlo Tree Search",
    "points": "1.5",
    "problem": [
     {
      "t": "reqs",
      "items": [
       "<b>(0.75 điểm)</b> Nêu tên và giải thích ngắn gọn mục đích của <b>4 bước chính</b> trong thuật toán Tìm kiếm cây Monte Carlo (MCTS).",
       "<b>(0.75 điểm)</b> Trong giai đoạn Selection, nút cha N đã được duyệt N = 60 lần và có 3 nút con: X: n = 30, w = 18; Y: n = 20, w = 11; Z: n = 10, w = 4 (n = số lần duyệt, w = số trận thắng). Dùng công thức UCT(S_i) = w_i/n_i + c·√(ln N / n_i) với c = √2 ≈ 1.414, tính UCT của từng nút con và cho biết nút được chọn. (Cho biết ln(60) ≈ 4.0943). Nhận xét vì sao nút được chọn không phải nút có tỉ lệ thắng cao nhất (nếu có)."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) 4 bước của MCTS",
      "points": "0.75",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Bước",
         "Làm gì",
         "Mục đích"
        ],
        "rows": [
         [
          "1. Selection (Chọn)",
          "Từ gốc đi xuống, tại mỗi nút chọn con có UCT lớn nhất đến khi gặp nút chưa mở rộng hết.",
          "Cân bằng khai thác (exploitation) và khám phá (exploration)."
         ],
         [
          "2. Expansion (Mở rộng)",
          "Thêm một (hoặc vài) nút con mới vào cây.",
          "Phát triển cây sang nước đi chưa thử."
         ],
         [
          "3. Simulation / Playout (Mô phỏng)",
          "Từ nút mới chơi ngẫu nhiên đến hết ván.",
          "Ước lượng nhanh giá trị nút, không cần hàm đánh giá."
         ],
         [
          "4. Backpropagation (Lan truyền ngược)",
          "Cập nhật n (và w nếu thắng) cho mọi nút trên đường về gốc.",
          "Thống kê chính xác dần cho lần chọn sau."
         ]
        ],
        "highlight": []
       }
      ]
     },
     {
      "t": "part",
      "label": "b) Tính UCT",
      "points": "0.75",
      "blocks": [
       {
        "t": "formula",
        "text": "UCT = w/n (khai thác) + c·√(ln N / n) (khám phá)"
       },
       {
        "t": "table",
        "columns": [
         "Nút",
         "n",
         "w",
         "w/n",
         "Phần khám phá",
         "UCT"
        ],
        "rows": [
         [
          "X",
          "30",
          "18",
          "18/30 = 0.6000",
          "1.414 · √(4.0943/30) = 1.414 · 0.3694 = 0.5225",
          "1.1225"
         ],
         [
          "Y",
          "20",
          "11",
          "11/20 = 0.5500",
          "1.414 · √(4.0943/20) = 1.414 · 0.4525 = 0.6399",
          "1.1899"
         ],
         [
          "Z",
          "10",
          "4",
          "4/10 = 0.4000",
          "1.414 · √(4.0943/10) = 1.414 · 0.6399 = 0.9049",
          "1.3049"
         ]
        ],
        "highlight": [
         2
        ]
       },
       {
        "t": "answer",
        "text": "UCT lớn nhất là <b>Z</b> (≈ 1.3049) ⇒ thuật toán chọn nút <b>Z</b>."
       },
       {
        "t": "tip",
        "text": "Nút X có tỉ lệ thắng cao nhất (0.6) và Y = 0.55, Z chỉ 0.4 nhưng ít được duyệt nhất nên phần khám phá lớn nhất. Kết quả cho thấy UCT không chỉ chọn theo tỉ lệ thắng mà còn ưu tiên nút ít được thử.",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 6,
    "topic": "Học máy — Cây quyết định ID3 (Entropy & Information Gain)",
    "points": "2.0",
    "problem": [
     {
      "t": "p",
      "text": "Trợ lý chẩn đoán có dữ liệu 10 bệnh nhân với các thuộc tính Sốt (Có / Không), Ho (Có / Không), ĐauHọng (Có / Không) và nhãn Cúm (Có / Không):"
     },
     {
      "t": "table",
      "columns": [
       "STT",
       "Sốt",
       "Ho",
       "ĐauHọng",
       "Cúm"
      ],
      "rows": [
       [
        "1",
        "Có",
        "Có",
        "Có",
        "Có"
       ],
       [
        "2",
        "Có",
        "Có",
        "Không",
        "Có"
       ],
       [
        "3",
        "Có",
        "Không",
        "Có",
        "Có"
       ],
       [
        "4",
        "Không",
        "Có",
        "Có",
        "Có"
       ],
       [
        "5",
        "Có",
        "Có",
        "Không",
        "Có"
       ],
       [
        "6",
        "Có",
        "Không",
        "Có",
        "Không"
       ],
       [
        "7",
        "Không",
        "Có",
        "Không",
        "Không"
       ],
       [
        "8",
        "Không",
        "Không",
        "Có",
        "Không"
       ],
       [
        "9",
        "Không",
        "Không",
        "Không",
        "Không"
       ],
       [
        "10",
        "Có",
        "Không",
        "Không",
        "Không"
       ]
      ],
      "highlight": []
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.5 điểm)</b> Tính Entropy của tập dữ liệu theo thuộc tính phân lớp Cúm.",
       "<b>(1.25 điểm)</b> Tính Information Gain của từng thuộc tính Sốt, Ho, ĐauHọng.",
       "<b>(0.25 điểm)</b> Chọn thuộc tính làm nút gốc của cây quyết định theo thuật toán ID3. Giải thích."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) Entropy của tập dữ liệu",
      "points": "0.5",
      "blocks": [
       {
        "t": "formula",
        "text": "Entropy(S) = − Σ p_i · log₂ p_i"
       },
       {
        "t": "p",
        "text": "Có: 5, Không: 5 (tổng 10 mẫu)."
       },
       {
        "t": "answer",
        "text": "Entropy(S) = −5/10·log₂(5/10) − 5/10·log₂(5/10) = 1.0000"
       }
      ]
     },
     {
      "t": "part",
      "label": "b) Information Gain",
      "points": "1.25",
      "blocks": [
       {
        "t": "formula",
        "text": "Gain(S, A) = Entropy(S) − Σ (|S_v| / |S|) · Entropy(S_v)"
       },
       {
        "t": "part",
        "label": "Thuộc tính Sốt",
        "points": null,
        "blocks": [
         {
          "t": "list",
          "items": [
           "Sốt = Có: 6 mẫu (Có: 4, Không: 2) ⇒ H = −4/6·log₂(4/6) − 2/6·log₂(2/6) = 0.9183",
           "Sốt = Không: 4 mẫu (Có: 1, Không: 3) ⇒ H = −1/4·log₂(1/4) − 3/4·log₂(3/4) = 0.8113",
           "Gain(Sốt) = 1.0000 − (6/10·0.9183 + 4/10·0.8113) = 1.0000 − 0.8755 = <b>0.1245</b>"
          ]
         }
        ]
       },
       {
        "t": "part",
        "label": "Thuộc tính Ho",
        "points": null,
        "blocks": [
         {
          "t": "list",
          "items": [
           "Ho = Có: 5 mẫu (Có: 4, Không: 1) ⇒ H = −4/5·log₂(4/5) − 1/5·log₂(1/5) = 0.7219",
           "Ho = Không: 5 mẫu (Có: 1, Không: 4) ⇒ H = −1/5·log₂(1/5) − 4/5·log₂(4/5) = 0.7219",
           "Gain(Ho) = 1.0000 − (5/10·0.7219 + 5/10·0.7219) = 1.0000 − 0.7219 = <b>0.2781</b>"
          ]
         }
        ]
       },
       {
        "t": "part",
        "label": "Thuộc tính ĐauHọng",
        "points": null,
        "blocks": [
         {
          "t": "list",
          "items": [
           "ĐauHọng = Có: 5 mẫu (Có: 3, Không: 2) ⇒ H = −3/5·log₂(3/5) − 2/5·log₂(2/5) = 0.9710",
           "ĐauHọng = Không: 5 mẫu (Có: 2, Không: 3) ⇒ H = −2/5·log₂(2/5) − 3/5·log₂(3/5) = 0.9710",
           "Gain(ĐauHọng) = 1.0000 − (5/10·0.9710 + 5/10·0.9710) = 1.0000 − 0.9710 = <b>0.0290</b>"
          ]
         }
        ]
       }
      ]
     },
     {
      "t": "part",
      "label": "c) Chọn nút gốc",
      "points": "0.25",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Thuộc tính",
         "Information Gain"
        ],
        "rows": [
         [
          "Sốt",
          "0.1245"
         ],
         [
          "Ho",
          "0.2781"
         ],
         [
          "ĐauHọng",
          "0.0290"
         ]
        ],
        "highlight": [
         1
        ]
       },
       {
        "t": "answer",
        "text": "Gain(Ho) = 0.2781 lớn nhất ⇒ chọn <b>Ho</b> làm nút gốc (thuộc tính giảm độ hỗn loạn — Entropy — nhiều nhất)."
       },
       {
        "t": "tip",
        "text": "Nhớ: log₂(1) = 0; tập thuần nhất có Entropy = 0; tập chia đều 2 lớp (1:1) có Entropy = 1.",
        "warn": false
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "de3",
  "title": "Đề 3: Hệ thống phân tích ảnh vệ tinh",
  "short": "Đề 3",
  "sub": "Hệ thống phân tích ảnh vệ tinh",
  "types": [
   "Greedy & A*",
   "Giải thuật di truyền (GA)",
   "Backtracking + Forward Checking",
   "Minimax & Alpha-Beta",
   "Hồi quy tuyến tính (OLS, MAE, MSE)"
  ],
  "questions": [
   {
    "no": 1,
    "topic": "Tác tử thông minh — PEAS & môi trường",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "<b>Kịch bản:</b> Cho hệ thống thông minh <b>\"Phần mềm phân tích ảnh vệ tinh giám sát bề mặt Trái Đất\"</b>. Hệ thống nhận luồng dữ liệu hình ảnh chụp từ vệ tinh, tự động xử lý nhiễu, phân loại các vùng thảm thực vật, mặt nước, khu đô thị hoặc phát hiện dấu hiệu cháy rừng, sau đó xuất báo cáo và cảnh báo lên bảng điều khiển của trung tâm giám sát."
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.75 điểm)</b> Hãy mô tả chi tiết 4 thành phần trong mô hình PEAS (P, E, A, S) của hệ thống phân tích ảnh vệ tinh này.",
       "<b>(0.75 điểm)</b> Phân tích và chỉ rõ tính chất môi trường hoạt động theo 3 cặp đặc trưng sau (có giải thích ngắn gọn): (1) Quan sát được toàn phần (Fully Observable) hay Quan sát được một phần (Partially Observable)? (2) Từng giai đoạn (Episodic) hay Tuần tự (Sequential)? (3) Đơn tác tử (Single-agent) hay Đa tác tử (Multi-agent)?"
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "1) Mô hình PEAS",
      "points": "0.75",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Thành phần",
         "Mô tả"
        ],
        "rows": [
         [
          "P — Performance Measure (Độ đo hiệu quả)",
          "Phân loại đúng các vùng (thực vật, mặt nước, đô thị); phát hiện đúng và sớm dấu hiệu cháy rừng (ít báo sót, ít báo nhầm); tốc độ xử lý nhanh; báo cáo chính xác."
         ],
         [
          "E — Environment (Môi trường)",
          "Vệ tinh quay quanh quỹ đạo, đường truyền ảnh xuống trạm mặt đất (downlink); bề mặt Trái Đất được chụp; điều kiện thời tiết (mây, khói); trung tâm giám sát."
         ],
         [
          "A — Actuators (Cơ cấu tác động)",
          "Hiển thị kết quả phân loại, xuất báo cáo, phát cảnh báo lên bảng điều khiển của trung tâm giám sát."
         ],
         [
          "S — Sensors (Cảm biến)",
          "Mảng điểm ảnh màu/đa phổ từ camera số độ phân giải cao trên vệ tinh (luồng dữ liệu ảnh nhận được)."
         ]
        ],
        "highlight": []
       }
      ]
     },
     {
      "t": "part",
      "label": "2) Tính chất môi trường",
      "points": "0.75",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Cặp đặc trưng",
         "Kết luận",
         "Giải thích ngắn gọn"
        ],
        "rows": [
         [
          "Fully / Partially Observable",
          "Fully Observable",
          "Mỗi lần xử lý, hệ thống nhận trọn bức ảnh cần phân loại — toàn bộ thông tin cần cho quyết định đều có trong ảnh."
         ],
         [
          "Episodic / Sequential",
          "Episodic",
          "Mỗi bức ảnh được phân tích độc lập; kết quả phân loại ảnh này không ảnh hưởng đến việc phân loại ảnh sau."
         ],
         [
          "Single / Multi-agent",
          "Single-agent",
          "Chỉ có một tác tử là phần mềm phân tích; không có tác tử nào khác cạnh tranh hay hợp tác."
         ]
        ],
        "highlight": []
       },
       {
        "t": "answer",
        "text": "Môi trường của hệ thống phân tích ảnh vệ tinh: <b>Fully Observable — Episodic — Single-agent</b>."
       },
       {
        "t": "tip",
        "text": "Theo bảng phân loại môi trường trong bài giảng, phân tích ảnh là Fully, Single-agent, Deterministic, Episodic, Semi-dynamic, Continuous.",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 2,
    "topic": "Tìm kiếm có thông tin — Greedy & A*",
    "points": "2.0",
    "problem": [
     {
      "t": "p",
      "text": "Cho đồ thị có hướng biểu diễn không gian trạng thái, trạng thái đầu S, đích G. Chi phí c(u, v) và hàm heuristic h(n) cho trong bảng:"
     },
     {
      "t": "table",
      "columns": [
       "Đỉnh n",
       "h(n)",
       "Các cung xuất phát từ n và chi phí c(u, v)"
      ],
      "rows": [
       [
        "S",
        "6",
        "(S, A): 1, (S, B): 5"
       ],
       [
        "A",
        "5",
        "(A, C): 3"
       ],
       [
        "B",
        "2",
        "(B, G): 4"
       ],
       [
        "C",
        "4",
        "(C, D): 2"
       ],
       [
        "D",
        "2",
        "(D, G): 2"
       ],
       [
        "G",
        "0",
        "Đích"
       ]
      ],
      "highlight": []
     },
     {
      "t": "caption",
      "text": "Hình vẽ đồ thị tương ứng với bảng (số trên cung = c(u, v), số dưới đỉnh = h(n)):"
     },
     {
      "t": "graph",
      "graph": {
       "start": "S",
       "goal": "G",
       "nodes": [
        {
         "id": "S",
         "x": 60,
         "y": 140,
         "h": 6
        },
        {
         "id": "A",
         "x": 165,
         "y": 50,
         "h": 5
        },
        {
         "id": "C",
         "x": 295,
         "y": 50,
         "h": 4
        },
        {
         "id": "D",
         "x": 420,
         "y": 60,
         "h": 2
        },
        {
         "id": "B",
         "x": 250,
         "y": 200,
         "h": 2
        },
        {
         "id": "G",
         "x": 470,
         "y": 175,
         "h": 0
        }
       ],
       "edges": [
        {
         "from": "S",
         "to": "A",
         "w": 1
        },
        {
         "from": "S",
         "to": "B",
         "w": 5
        },
        {
         "from": "A",
         "to": "C",
         "w": 3
        },
        {
         "from": "B",
         "to": "G",
         "w": 4
        },
        {
         "from": "C",
         "to": "D",
         "w": 2
        },
        {
         "from": "D",
         "to": "G",
         "w": 2
        }
       ]
      },
      "path": [
       "S",
       "A",
       "C",
       "D",
       "G"
      ],
      "caption": null
     },
     {
      "t": "p",
      "text": "Nếu nhiều nút có cùng giá trị đánh giá, ưu tiên nút đứng trước theo thứ tự bảng chữ cái."
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.75 điểm)</b> Thực hiện Greedy Best-First Search (f(n) = h(n)). Trình bày các bước (OPEN, CLOSED), cho biết đường đi và chi phí.",
       "<b>(0.75 điểm)</b> Thực hiện A* (f(n) = g(n) + h(n)). Trình bày các bước (OPEN, CLOSED), cho biết đường đi và chi phí.",
       "<b>(0.5 điểm)</b> So sánh kết quả hai thuật toán; kiểm tra h có admissible không và giải thích vì sao Greedy không đảm bảo tối ưu."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) Greedy Best-First Search",
      "points": "0.75",
      "blocks": [
       {
        "t": "formula",
        "text": "f(n) = h(n) — chỉ nhìn ước lượng đến đích, bỏ qua chi phí đã đi."
       },
       {
        "t": "table",
        "columns": [
         "Bước",
         "Nút lấy ra (h nhỏ nhất)",
         "Sinh nút con: h",
         "OPEN sau bước — n(h)",
         "CLOSED"
        ],
        "rows": [
         [
          "0",
          "—",
          "Khởi tạo: h(S) = 6",
          "S(6)",
          "∅"
         ],
         [
          "1",
          "S (h = 6)",
          "A: h = 5; B: h = 2",
          "B(2), A(5)",
          "{S}"
         ],
         [
          "2",
          "B (h = 2)",
          "G: h = 0",
          "G(0), A(5)",
          "{S, B}"
         ],
         [
          "3",
          "G (h = 0)",
          "G là đích ⇒ DỪNG",
          "A(5)",
          "{S, B, G}"
         ]
        ],
        "highlight": [
         3
        ]
       },
       {
        "t": "answer",
        "text": "Greedy: đường đi <b>S → B → G</b>, chi phí <b>5 + 4 = 9</b>."
       }
      ]
     },
     {
      "t": "part",
      "label": "b) A*",
      "points": "0.75",
      "blocks": [
       {
        "t": "formula",
        "text": "f(n) = g(n) + h(n)."
       },
       {
        "t": "table",
        "columns": [
         "Bước",
         "Nút lấy ra (f nhỏ nhất)",
         "Sinh nút con: g, h, f",
         "OPEN sau bước — n(g, h, f)",
         "CLOSED"
        ],
        "rows": [
         [
          "0",
          "—",
          "Khởi tạo: g(S) = 0, h(S) = 6, f(S) = 6",
          "S(0, 6, 6)",
          "∅"
         ],
         [
          "1",
          "S (f = 6)",
          "A: g = 0 + 1 = 1, h = 5, f = 6; B: g = 0 + 5 = 5, h = 2, f = 7",
          "A(1, 5, 6), B(5, 2, 7)",
          "{S}"
         ],
         [
          "2",
          "A (f = 6)",
          "C: g = 1 + 3 = 4, h = 4, f = 8",
          "B(5, 2, 7), C(4, 4, 8)",
          "{S, A}"
         ],
         [
          "3",
          "B (f = 7)",
          "G: g = 5 + 4 = 9, h = 0, f = 9",
          "C(4, 4, 8), G(9, 0, 9)",
          "{S, A, B}"
         ],
         [
          "4",
          "C (f = 8)",
          "D: g = 4 + 2 = 6, h = 2, f = 8",
          "D(6, 2, 8), G(9, 0, 9)",
          "{S, A, B, C}"
         ],
         [
          "5",
          "D (f = 8)",
          "G: g = 6 + 2 = 8, h = 0, f = 8 (nhỏ hơn g cũ = 9 ⇒ CẬP NHẬT)",
          "G(8, 0, 8)",
          "{S, A, B, C, D}"
         ],
         [
          "6",
          "G (f = 8)",
          "G là đích ⇒ DỪNG",
          "∅",
          "{S, A, B, C, D, G}"
         ]
        ],
        "highlight": [
         6
        ]
       },
       {
        "t": "answer",
        "text": "A*: đường đi <b>S → A → C → D → G</b>, chi phí <b>1 + 3 + 2 + 2 = 8</b>."
       }
      ]
     },
     {
      "t": "part",
      "label": "c) So sánh & nhận xét",
      "points": "0.5",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Kiểm tra các đường đi từ S đến G",
         "Chi phí"
        ],
        "rows": [
         [
          "S → A → C → D → G",
          "1 + 3 + 2 + 2 = 8"
         ],
         [
          "S → B → G",
          "5 + 4 = 9"
         ]
        ],
        "highlight": [
         0
        ]
       },
       {
        "t": "table",
        "columns": [
         "Đỉnh",
         "h(n)",
         "h*(n) — chi phí thật nhỏ nhất đến G",
         "h(n) ≤ h*(n)?"
        ],
        "rows": [
         [
          "S",
          "6",
          "8",
          "✔"
         ],
         [
          "A",
          "5",
          "7",
          "✔"
         ],
         [
          "B",
          "2",
          "4",
          "✔"
         ],
         [
          "C",
          "4",
          "4",
          "✔"
         ],
         [
          "D",
          "2",
          "2",
          "✔"
         ],
         [
          "G",
          "0",
          "0",
          "✔"
         ]
        ],
        "highlight": []
       },
       {
        "t": "list",
        "items": [
         "Greedy cho chi phí 9, A* cho chi phí 8 (nhỏ nhất) ⇒ A* tối ưu, Greedy KHÔNG tối ưu ở đồ thị này.",
         "h admissible (h(n) ≤ h*(n) với mọi n) ⇒ A* đảm bảo tối ưu.",
         "Greedy chỉ dùng h(n), bỏ qua g(n) — chi phí đã đi — nên bị \"hút\" về nút trông gần đích dù đường tới đó đắt."
        ]
       }
      ]
     }
    ]
   },
   {
    "no": 3,
    "topic": "Tìm kiếm cục bộ — Giải thuật di truyền (GA)",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "Cho quần thể ban đầu gồm 4 cá thể mã hóa nhị phân 6 bit: A = 100110, B = 111010, C = 010001, D = 110111. Hàm thích nghi f(x) = số bit 1 trong chuỗi."
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.5 điểm)</b> Tính fitness và xác suất được chọn của từng cá thể theo phương pháp Roulette Wheel.",
       "<b>(0.5 điểm)</b> Chọn 2 cá thể có fitness cao nhất làm cha mẹ, thực hiện lai ghép một điểm (One-point Crossover) sau bit thứ 3.",
       "<b>(0.5 điểm)</b> Đột biến đảo bit thứ 4 của con thứ nhất C1. Tính fitness các con và nêu ý nghĩa của Crossover và Mutation."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) Fitness & xác suất chọn",
      "points": "0.5",
      "blocks": [
       {
        "t": "formula",
        "text": "P_i = f_i / Σ f_j"
       },
       {
        "t": "p",
        "text": "Tổng fitness = 3 + 4 + 2 + 5 = 14."
       },
       {
        "t": "table",
        "columns": [
         "Cá thể",
         "Chuỗi",
         "Fitness",
         "Xác suất chọn"
        ],
        "rows": [
         [
          "A",
          "100110",
          "3",
          "3/14 ≈ 21.43%"
         ],
         [
          "B",
          "111010",
          "4",
          "4/14 ≈ 28.57%"
         ],
         [
          "C",
          "010001",
          "2",
          "2/14 ≈ 14.29%"
         ],
         [
          "D",
          "110111",
          "5",
          "5/14 ≈ 35.71%"
         ]
        ],
        "highlight": []
       }
      ]
     },
     {
      "t": "part",
      "label": "b) Lai ghép sau bit 3",
      "points": "0.5",
      "blocks": [
       {
        "t": "list",
        "items": [
         "Cha mẹ: D = 110|111 (f = 5) và B = 111|010 (f = 4).",
         "C1 = 3 bit đầu của D + 3 bit cuối của B = 110 + 010 = <b>110010</b> (f = 3).",
         "C2 = 3 bit đầu của B + 3 bit cuối của D = 111 + 111 = <b>111111</b> (f = 6)."
        ]
       }
      ]
     },
     {
      "t": "part",
      "label": "c) Đột biến & nhận xét",
      "points": "0.5",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Cá thể",
         "Sau lai ghép",
         "Sau đột biến",
         "Fitness"
        ],
        "rows": [
         [
          "C1",
          "110010",
          "110110 (đảo bit 4: 0 → 1)",
          "4"
         ],
         [
          "C2",
          "111111",
          "111111 (không đột biến)",
          "6"
         ]
        ],
        "highlight": []
       },
       {
        "t": "answer",
        "text": "C2 = 111111 đạt fitness tối đa 6. C1 sau đột biến tăng từ 3 lên 4."
       },
       {
        "t": "list",
        "items": [
         "Crossover: kết hợp các đoạn gen tốt của cha mẹ để tạo con có thể tốt hơn (khai thác).",
         "Mutation: thay đổi ngẫu nhiên một bit, duy trì sự đa dạng của quần thể, tránh hội tụ sớm (khám phá)."
        ]
       }
      ]
     }
    ]
   },
   {
    "no": 4,
    "topic": "CSP — Backtracking + Forward Checking",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "Cần tô màu bản đồ gồm 5 vùng A, B, C, D, E bằng 3 màu {Đỏ, Xanh, Vàng} sao cho hai vùng kề nhau khác màu. Các cặp vùng kề nhau: (A, B), (A, C), (B, C), (B, D), (C, D), (C, E), (D, E)."
     },
     {
      "t": "caption",
      "text": "Đồ thị ràng buộc:"
     },
     {
      "t": "graph",
      "graph": {
       "undirected": true,
       "nodes": [
        {
         "id": "A",
         "x": 70,
         "y": 125
        },
        {
         "id": "B",
         "x": 190,
         "y": 45
        },
        {
         "id": "C",
         "x": 190,
         "y": 205
        },
        {
         "id": "D",
         "x": 330,
         "y": 125
        },
        {
         "id": "E",
         "x": 450,
         "y": 205
        }
       ],
       "edges": [
        {
         "from": "A",
         "to": "B"
        },
        {
         "from": "A",
         "to": "C"
        },
        {
         "from": "B",
         "to": "C"
        },
        {
         "from": "B",
         "to": "D"
        },
        {
         "from": "C",
         "to": "D"
        },
        {
         "from": "C",
         "to": "E"
        },
        {
         "from": "D",
         "to": "E"
        }
       ]
      },
      "path": [],
      "caption": null
     },
     {
      "t": "reqs",
      "items": [
       "<b>(1.5 điểm)</b> Trình bày quá trình chạy thuật toán Backtracking Search kết hợp Forward Checking để tìm một lời giải. Thứ tự chọn biến: A → E → B → C → D; giá trị được thử theo thứ tự trong miền (từ trái sang phải). Ghi rõ miền giá trị của các biến sau mỗi bước."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "Backtracking + Forward Checking",
      "points": "1.5",
      "blocks": [
       {
        "t": "formula",
        "text": "Forward Checking: mỗi khi gán một biến, xóa khỏi miền các biến CHƯA GÁN kề với nó những giá trị không còn thỏa ràng buộc; nếu có miền rỗng ⇒ phép gán thất bại ngay (thử giá trị khác hoặc quay lui)."
       },
       {
        "t": "table",
        "columns": [
         "Bước",
         "Hành động",
         "D(A)",
         "D(E)",
         "D(B)",
         "D(C)",
         "D(D)",
         "Ghi chú"
        ],
        "rows": [
         [
          "0",
          "Khởi tạo",
          "{Đỏ, Xanh, Vàng}",
          "{Đỏ, Xanh, Vàng}",
          "{Đỏ, Xanh, Vàng}",
          "{Đỏ, Xanh, Vàng}",
          "{Đỏ, Xanh, Vàng}",
          "—"
         ],
         [
          "1",
          "Gán A = Đỏ. FC: xóa Đỏ khỏi D(B); xóa Đỏ khỏi D(C)",
          "= Đỏ",
          "{Đỏ, Xanh, Vàng}",
          "{Xanh, Vàng}",
          "{Xanh, Vàng}",
          "{Đỏ, Xanh, Vàng}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "2",
          "Gán E = Đỏ. FC: xóa Đỏ khỏi D(D)",
          "= Đỏ",
          "= Đỏ",
          "{Xanh, Vàng}",
          "{Xanh, Vàng}",
          "{Xanh, Vàng}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "3",
          "Gán B = Xanh. FC: xóa Xanh khỏi D(C); xóa Xanh khỏi D(D)",
          "= Đỏ",
          "= Đỏ",
          "= Xanh",
          "{Vàng}",
          "{Vàng}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "4",
          "Gán C = Vàng. FC: xóa Vàng khỏi D(D)",
          "= Đỏ",
          "= Đỏ",
          "= Xanh",
          "= Vàng",
          "∅",
          "D(D) = ∅ ⇒ thất bại, thử giá trị khác / quay lui"
         ],
         [
          "5",
          "Quay lui: bỏ phép gán B = Xanh (các biến sau đã thử hết giá trị)",
          "",
          "",
          "",
          "",
          "",
          "Thử giá trị tiếp theo của B"
         ],
         [
          "6",
          "Gán B = Vàng. FC: xóa Vàng khỏi D(C); xóa Vàng khỏi D(D)",
          "= Đỏ",
          "= Đỏ",
          "= Vàng",
          "{Xanh}",
          "{Xanh}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "7",
          "Gán C = Xanh. FC: xóa Xanh khỏi D(D)",
          "= Đỏ",
          "= Đỏ",
          "= Vàng",
          "= Xanh",
          "∅",
          "D(D) = ∅ ⇒ thất bại, thử giá trị khác / quay lui"
         ],
         [
          "8",
          "Quay lui: bỏ phép gán B = Vàng (các biến sau đã thử hết giá trị)",
          "",
          "",
          "",
          "",
          "",
          "Thử giá trị tiếp theo của B"
         ],
         [
          "9",
          "Quay lui: bỏ phép gán E = Đỏ (các biến sau đã thử hết giá trị)",
          "",
          "",
          "",
          "",
          "",
          "Thử giá trị tiếp theo của E"
         ],
         [
          "10",
          "Gán E = Xanh. FC: xóa Xanh khỏi D(C); xóa Xanh khỏi D(D)",
          "= Đỏ",
          "= Xanh",
          "{Xanh, Vàng}",
          "{Vàng}",
          "{Đỏ, Vàng}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "11",
          "Gán B = Xanh. FC: không xóa giá trị nào",
          "= Đỏ",
          "= Xanh",
          "= Xanh",
          "{Vàng}",
          "{Đỏ, Vàng}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "12",
          "Gán C = Vàng. FC: xóa Vàng khỏi D(D)",
          "= Đỏ",
          "= Xanh",
          "= Xanh",
          "= Vàng",
          "{Đỏ}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "13",
          "Gán D = Đỏ. FC: không xóa giá trị nào",
          "= Đỏ",
          "= Xanh",
          "= Xanh",
          "= Vàng",
          "= Đỏ",
          "Đã gán đủ tất cả biến ⇒ DỪNG, tìm được lời giải"
         ]
        ],
        "highlight": [
         13
        ]
       },
       {
        "t": "answer",
        "text": "Lời giải: <b>A = Đỏ, E = Xanh, B = Xanh, C = Vàng, D = Đỏ</b>."
       },
       {
        "t": "tip",
        "text": "Kiểm tra lại: A ≠ B (A = Đỏ, B = Xanh) ✔; A ≠ C (A = Đỏ, C = Vàng) ✔; B ≠ C (B = Xanh, C = Vàng) ✔; B ≠ D (B = Xanh, D = Đỏ) ✔; C ≠ D (C = Vàng, D = Đỏ) ✔; C ≠ E (C = Vàng, E = Xanh) ✔; D ≠ E (D = Đỏ, E = Xanh) ✔ ⇒ thỏa mãn mọi ràng buộc.",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 5,
    "topic": "Game đối kháng — Minimax & Alpha-Beta",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "Cho cây trò chơi 2 người chơi tổng bằng 0 (gốc A là MAX, tầng 2 là MIN) có cấu trúc như sau:"
     },
     {
      "t": "list",
      "items": [
       "Nút A (MAX) có các nút con: B, C, D.",
       "Nút B (MIN) có các nút lá: E = 4, F = 9, G = 6.",
       "Nút C (MIN) có các nút lá: H = 3, I = 7, J = 5.",
       "Nút D (MIN) có các nút lá: K = 8, L = 2, M = 10."
      ]
     },
     {
      "t": "tree",
      "tree": {
       "root": {
        "children": [
         {
          "children": [
           {
            "v": 4,
            "id": "E"
           },
           {
            "v": 9,
            "id": "F"
           },
           {
            "v": 6,
            "id": "G"
           }
          ],
          "id": "B"
         },
         {
          "children": [
           {
            "v": 3,
            "id": "H"
           },
           {
            "v": 7,
            "id": "I"
           },
           {
            "v": 5,
            "id": "J"
           }
          ],
          "id": "C"
         },
         {
          "children": [
           {
            "v": 8,
            "id": "K"
           },
           {
            "v": 2,
            "id": "L"
           },
           {
            "v": 10,
            "id": "M"
           }
          ],
          "id": "D"
         }
        ],
        "id": "A"
       },
       "caption": "Hình vẽ cây trò chơi của đề",
       "gap": 56,
       "blank": true
      }
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.75 điểm)</b> Tính giá trị Minimax tại tất cả các nút trong. Cho biết người chơi MAX sẽ chọn nước đi sang nút con nào.",
       "<b>(0.75 điểm)</b> Thực hiện thuật toán Alpha-Beta Pruning duyệt các nút từ trái sang phải. Trình bày các giá trị (α, β) được cập nhật tại từng bước. Cho biết các nút/nhánh bị cắt tỉa và giải thích điều kiện cắt tỉa."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) Minimax",
      "points": "0.75",
      "blocks": [
       {
        "t": "list",
        "items": [
         "B (MIN) = min(4, 9, 6) = 4",
         "C (MIN) = min(3, 7, 5) = 3",
         "D (MIN) = min(8, 2, 10) = 2",
         "A (MAX) = max(4, 3, 2) = 4"
        ]
       },
       {
        "t": "tree",
        "tree": {
         "root": {
          "children": [
           {
            "children": [
             {
              "v": 4,
              "id": "E"
             },
             {
              "v": 9,
              "id": "F"
             },
             {
              "v": 6,
              "id": "G"
             }
            ],
            "id": "B"
           },
           {
            "children": [
             {
              "v": 3,
              "id": "H"
             },
             {
              "v": 7,
              "id": "I"
             },
             {
              "v": 5,
              "id": "J"
             }
            ],
            "id": "C"
           },
           {
            "children": [
             {
              "v": 8,
              "id": "K"
             },
             {
              "v": 2,
              "id": "L"
             },
             {
              "v": 10,
              "id": "M"
             }
            ],
            "id": "D"
           }
          ],
          "id": "A"
         },
         "caption": "Giá trị Minimax",
         "gap": 56,
         "minimax": true
        }
       },
       {
        "t": "answer",
        "text": "Giá trị gốc A = <b>4</b> ⇒ MAX chọn nước đi sang <b>nút B</b>."
       }
      ]
     },
     {
      "t": "part",
      "label": "b) Alpha-Beta (trái → phải)",
      "points": "0.75",
      "blocks": [
       {
        "t": "formula",
        "text": "MAX cập nhật α = max(α, giá trị con); MIN cập nhật β = min(β, giá trị con); nếu α ≥ β ⇒ cắt các con còn lại. (α, β) được truyền từ cha xuống con."
       },
       {
        "t": "table",
        "columns": [
         "Bước",
         "Nút",
         "Cập nhật",
         "(α, β) tại nút"
        ],
        "rows": [
         [
          "1",
          "A (MAX)",
          "Khởi tạo",
          "(−∞, +∞)"
         ],
         [
          "2",
          "B (MIN)",
          "Nhận (α, β) từ nút cha",
          "(−∞, +∞)"
         ],
         [
          "3",
          "B",
          "Nhận lá E = 4: β = min(+∞, 4) = 4",
          "(−∞, 4)"
         ],
         [
          "4",
          "B",
          "Nhận lá F = 9: β = min(4, 9) = 4",
          "(−∞, 4)"
         ],
         [
          "5",
          "B",
          "Nhận lá G = 6: β = min(4, 6) = 4",
          "(−∞, 4)"
         ],
         [
          "6",
          "A",
          "Nhận B = 4: α = max(−∞, 4) = 4",
          "(4, +∞)"
         ],
         [
          "7",
          "C (MIN)",
          "Nhận (α, β) từ nút cha",
          "(4, +∞)"
         ],
         [
          "8",
          "C",
          "Nhận lá H = 3: β = min(+∞, 3) = 3 ⇒ α = 4 ≥ β = 3 ⇒ CẮT I, J",
          "(4, 3)"
         ],
         [
          "9",
          "A",
          "Nhận C = 3: α = max(4, 3) = 4",
          "(4, +∞)"
         ],
         [
          "10",
          "D (MIN)",
          "Nhận (α, β) từ nút cha",
          "(4, +∞)"
         ],
         [
          "11",
          "D",
          "Nhận lá K = 8: β = min(+∞, 8) = 8",
          "(4, 8)"
         ],
         [
          "12",
          "D",
          "Nhận lá L = 2: β = min(8, 2) = 2 ⇒ α = 4 ≥ β = 2 ⇒ CẮT M",
          "(4, 2)"
         ],
         [
          "13",
          "A",
          "Nhận D = 2: α = max(4, 2) = 4",
          "(4, +∞)"
         ]
        ],
        "highlight": [
         7,
         11
        ]
       },
       {
        "t": "tree",
        "tree": {
         "root": {
          "children": [
           {
            "children": [
             {
              "v": 4,
              "id": "E"
             },
             {
              "v": 9,
              "id": "F"
             },
             {
              "v": 6,
              "id": "G"
             }
            ],
            "id": "B"
           },
           {
            "children": [
             {
              "v": 3,
              "id": "H"
             },
             {
              "v": 7,
              "id": "I"
             },
             {
              "v": 5,
              "id": "J"
             }
            ],
            "id": "C"
           },
           {
            "children": [
             {
              "v": 8,
              "id": "K"
             },
             {
              "v": 2,
              "id": "L"
             },
             {
              "v": 10,
              "id": "M"
             }
            ],
            "id": "D"
           }
          ],
          "id": "A"
         },
         "caption": "Cây sau khi chạy Alpha-Beta",
         "gap": 56
        }
       },
       {
        "t": "answer",
        "text": "Các nút bị cắt tỉa: <b>I, J, M</b>. Giá trị gốc vẫn là A = 4, MAX chọn B — giống Minimax."
       },
       {
        "t": "tip",
        "text": "Điều kiện cắt tỉa: tại một nút, khi α ≥ β thì các con còn lại không thể làm thay đổi quyết định ở nút tổ tiên ⇒ bỏ qua. Tại nút MIN: β ≤ α nghĩa là MAX phía trên đã có lựa chọn tốt hơn; tại nút MAX: α ≥ β nghĩa là MIN phía trên đã có lựa chọn tốt hơn.",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 6,
    "topic": "Học máy — Hồi quy tuyến tính (OLS, MAE, MSE)",
    "points": "2.0",
    "problem": [
     {
      "t": "p",
      "text": "Một hệ thống phân tích ảnh vệ tinh muốn dự đoán chỉ số cháy rừng y theo số ngày không mưa liên tiếp x (đơn vị: tuần). Dữ liệu được chia thành tập huấn luyện (train) và tập kiểm tra (test):"
     },
     {
      "t": "table",
      "columns": [
       "Tập",
       "x",
       "y"
      ],
      "rows": [
       [
        "Train",
        "1",
        "3"
       ],
       [
        "Train",
        "2",
        "4"
       ],
       [
        "Train",
        "3",
        "4"
       ],
       [
        "Train",
        "4",
        "6"
       ],
       [
        "Test",
        "5",
        "7"
       ],
       [
        "Test",
        "6",
        "7"
       ]
      ],
      "highlight": [
       4,
       5
      ]
     },
     {
      "t": "reqs",
      "items": [
       "<b>(1.0 điểm)</b> Dùng phương pháp bình phương tối thiểu (OLS) trên tập <b>train</b> để tìm mô hình hồi quy tuyến tính ŷ = θ₀ + θ₁x.",
       "<b>(0.75 điểm)</b> Dùng mô hình vừa tìm dự đoán cho tập <b>test</b>, tính MAE và MSE.",
       "<b>(0.25 điểm)</b> Dự đoán chỉ số cháy rừng khi x = 8 và nêu ý nghĩa của θ₁."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) Huấn luyện OLS trên tập train",
      "points": "1.0",
      "blocks": [
       {
        "t": "formula",
        "text": "θ₁ = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)²;  θ₀ = ȳ − θ₁·x̄"
       },
       {
        "t": "p",
        "text": "x̄ = (1 + 2 + 3 + 4)/4 = 2.5; ȳ = (3 + 4 + 4 + 6)/4 = 4.25."
       },
       {
        "t": "table",
        "columns": [
         "x",
         "y",
         "x − x̄",
         "y − ȳ",
         "(x − x̄)(y − ȳ)",
         "(x − x̄)²"
        ],
        "rows": [
         [
          "1",
          "3",
          "-1.5",
          "-1.25",
          "1.875",
          "2.25"
         ],
         [
          "2",
          "4",
          "-0.5",
          "-0.25",
          "0.125",
          "0.25"
         ],
         [
          "3",
          "4",
          "0.5",
          "-0.25",
          "-0.125",
          "0.25"
         ],
         [
          "4",
          "6",
          "1.5",
          "1.75",
          "2.625",
          "2.25"
         ],
         [
          "",
          "",
          "",
          "",
          "Σ = 4.5",
          "Σ = 5"
         ]
        ],
        "highlight": [
         4
        ]
       },
       {
        "t": "list",
        "items": [
         "θ₁ = 4.5 / 5 = 0.9",
         "θ₀ = 4.25 − 0.9·2.5 = 2"
        ]
       },
       {
        "t": "answer",
        "text": "Mô hình: <b>ŷ = 2 + 0.9x</b>."
       }
      ]
     },
     {
      "t": "part",
      "label": "b) Đánh giá trên tập test",
      "points": "0.75",
      "blocks": [
       {
        "t": "formula",
        "text": "MAE = (1/n) Σ |y − ŷ|;  MSE = (1/n) Σ (y − ŷ)²"
       },
       {
        "t": "table",
        "columns": [
         "x",
         "y",
         "ŷ",
         "y − ŷ",
         "|y − ŷ|",
         "(y − ŷ)²"
        ],
        "rows": [
         [
          "5",
          "7",
          "2 + 0.9·5 = 6.5",
          "0.5",
          "0.5",
          "0.25"
         ],
         [
          "6",
          "7",
          "2 + 0.9·6 = 7.4",
          "-0.4",
          "0.4",
          "0.16"
         ]
        ],
        "highlight": []
       },
       {
        "t": "answer",
        "text": "MAE = (0.5 + 0.4)/2 = <b>0.45</b>; MSE = (0.25 + 0.16)/2 = <b>0.205</b>."
       },
       {
        "t": "tip",
        "text": "θ chỉ được tính trên tập TRAIN; tập TEST chỉ dùng để đo sai số MAE/MSE.",
        "warn": true
       }
      ]
     },
     {
      "t": "part",
      "label": "c) Dự đoán & ý nghĩa",
      "points": "0.25",
      "blocks": [
       {
        "t": "list",
        "items": [
         "x = 8: ŷ = 2 + 0.9·8 = 9.2.",
         "θ₁ = 0.9: mỗi tuần không mưa tăng thêm thì chỉ số cháy rừng dự đoán tăng trung bình 0.9."
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "de4",
  "title": "Đề 4: Robot gắp linh kiện trên dây chuyền",
  "short": "Đề 4",
  "sub": "Robot gắp linh kiện trên dây chuyền",
  "types": [
   "A*",
   "Roulette Wheel & Crossover",
   "Arc Consistency (AC-3)",
   "Minimax & Alpha-Beta",
   "Phân cụm K-Means"
  ],
  "questions": [
   {
    "no": 1,
    "topic": "Tác tử thông minh — PEAS & môi trường",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "<b>Kịch bản:</b> Cho hệ thống thông minh <b>\"Cánh tay robot phân loại và gắp linh kiện điện tử trên băng chuyền\"</b>. Robot có nhiệm vụ quan sát các linh kiện di chuyển liên tục trên băng chuyền, nhận diện chủng loại và lỗi ngoại quan, điều khiển khớp nối để gắp chính xác từng linh kiện và đặt vào đúng khay chứa quy định với tốc độ cao."
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.75 điểm)</b> Hãy mô tả chi tiết 4 thành phần trong mô hình PEAS (P, E, A, S) của Robot gắp linh kiện này.",
       "<b>(0.75 điểm)</b> Phân tích và chỉ rõ tính chất môi trường hoạt động theo 3 cặp đặc trưng sau (có giải thích ngắn gọn): (1) Tĩnh (Static) hay Động (Dynamic)? (2) Từng giai đoạn (Episodic) hay Tuần tự (Sequential)? (3) Rời rạc (Discrete) hay Liên tục (Continuous)?"
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "1) Mô hình PEAS",
      "points": "0.75",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Thành phần",
         "Mô tả"
        ],
        "rows": [
         [
          "P — Performance Measure (Độ đo hiệu quả)",
          "Tỷ lệ linh kiện được gắp và đặt vào đúng khay; nhận diện đúng chủng loại và lỗi ngoại quan; tốc độ cao (số linh kiện/phút); không làm rơi, hỏng linh kiện."
         ],
         [
          "E — Environment (Môi trường)",
          "Băng chuyền chở linh kiện, các linh kiện điện tử, các khay chứa."
         ],
         [
          "A — Actuators (Cơ cấu tác động)",
          "Cánh tay robot có khớp nối, bàn kẹp (tay gắp), động cơ điều khiển các khớp."
         ],
         [
          "S — Sensors (Cảm biến)",
          "Camera (nhận diện chủng loại, lỗi ngoại quan, vị trí linh kiện), cảm biến góc khớp, cảm biến lực/xúc giác ở bàn kẹp."
         ]
        ],
        "highlight": []
       }
      ]
     },
     {
      "t": "part",
      "label": "2) Tính chất môi trường",
      "points": "0.75",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Cặp đặc trưng",
         "Kết luận",
         "Giải thích ngắn gọn"
        ],
        "rows": [
         [
          "Static / Dynamic",
          "Dynamic",
          "Linh kiện di chuyển liên tục trên băng chuyền — môi trường thay đổi cả khi robot đang tính toán."
         ],
         [
          "Episodic / Sequential",
          "Episodic",
          "Mỗi lần gắp một linh kiện là một lượt độc lập; quyết định cho linh kiện này không ảnh hưởng linh kiện sau."
         ],
         [
          "Discrete / Continuous",
          "Continuous",
          "Vị trí linh kiện, góc các khớp, tốc độ cánh tay đều là đại lượng liên tục."
         ]
        ],
        "highlight": []
       },
       {
        "t": "answer",
        "text": "Môi trường của Robot gắp linh kiện: <b>Dynamic — Episodic — Continuous</b>."
       },
       {
        "t": "tip",
        "text": "Theo bảng phân loại môi trường trong bài giảng, robot gắp linh kiện là Partially, Single-agent, Stochastic, Episodic, Dynamic, Continuous.",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 2,
    "topic": "Tìm kiếm có thông tin — A*",
    "points": "2.0",
    "problem": [
     {
      "t": "p",
      "text": "Cho đồ thị có hướng biểu diễn không gian trạng thái tìm kiếm từ trạng thái xuất phát S đến trạng thái mục tiêu G. Chi phí đường đi thực tế c(u, v) và giá trị hàm ước lượng h(n) tại mỗi đỉnh được cho trong bảng dưới đây:"
     },
     {
      "t": "table",
      "columns": [
       "Đỉnh n",
       "h(n)",
       "Các cung xuất phát từ n và chi phí c(u, v)"
      ],
      "rows": [
       [
        "S",
        "6",
        "(S, A): 2, (S, B): 3"
       ],
       [
        "A",
        "4",
        "(A, C): 3"
       ],
       [
        "B",
        "4",
        "(B, C): 1, (B, D): 3"
       ],
       [
        "C",
        "3",
        "(C, G): 4"
       ],
       [
        "D",
        "2",
        "(D, G): 3"
       ],
       [
        "G",
        "0",
        "Đích"
       ]
      ],
      "highlight": []
     },
     {
      "t": "caption",
      "text": "Hình vẽ đồ thị tương ứng với bảng (số trên cung = c(u, v), số dưới đỉnh = h(n)):"
     },
     {
      "t": "graph",
      "graph": {
       "start": "S",
       "goal": "G",
       "nodes": [
        {
         "id": "S",
         "x": 60,
         "y": 125,
         "h": 6
        },
        {
         "id": "A",
         "x": 190,
         "y": 45,
         "h": 4
        },
        {
         "id": "B",
         "x": 190,
         "y": 205,
         "h": 4
        },
        {
         "id": "C",
         "x": 340,
         "y": 45,
         "h": 3
        },
        {
         "id": "D",
         "x": 340,
         "y": 205,
         "h": 2
        },
        {
         "id": "G",
         "x": 470,
         "y": 125,
         "h": 0
        }
       ],
       "edges": [
        {
         "from": "S",
         "to": "A",
         "w": 2
        },
        {
         "from": "S",
         "to": "B",
         "w": 3
        },
        {
         "from": "A",
         "to": "C",
         "w": 3
        },
        {
         "from": "B",
         "to": "C",
         "w": 1
        },
        {
         "from": "B",
         "to": "D",
         "w": 3
        },
        {
         "from": "C",
         "to": "G",
         "w": 4
        },
        {
         "from": "D",
         "to": "G",
         "w": 3
        }
       ]
      },
      "path": [
       "S",
       "B",
       "C",
       "G"
      ],
      "caption": null
     },
     {
      "t": "p",
      "text": "Nếu các nút có cùng f(n), ưu tiên nút có h(n) nhỏ hơn."
     },
     {
      "t": "reqs",
      "items": [
       "<b>(1.5 điểm)</b> Áp dụng thuật toán A* Search để tìm đường đi từ S đến G. Trình bày chi tiết từng bước phát triển nút, ghi rõ trạng thái của tập OPEN (kèm giá trị g(n), h(n), f(n) = g(n) + h(n)) và tập CLOSED.",
       "<b>(0.5 điểm)</b> Cho biết đường đi tối ưu tìm được, tổng chi phí g(G) tương ứng và kiểm tra hàm h có chấp nhận được (admissible) không."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "1) Chạy A*",
      "points": "1.5",
      "blocks": [
       {
        "t": "formula",
        "text": "f(n) = g(n) + h(n) — luôn lấy ra khỏi OPEN nút có f nhỏ nhất; kiểm tra đích khi LẤY RA, không phải khi sinh; nếu gặp lại nút đang ở OPEN với g nhỏ hơn thì cập nhật."
       },
       {
        "t": "table",
        "columns": [
         "Bước",
         "Nút lấy ra (f nhỏ nhất)",
         "Sinh nút con: g, h, f",
         "OPEN sau bước — n(g, h, f)",
         "CLOSED"
        ],
        "rows": [
         [
          "0",
          "—",
          "Khởi tạo: g(S) = 0, h(S) = 6, f(S) = 6",
          "S(0, 6, 6)",
          "∅"
         ],
         [
          "1",
          "S (f = 6)",
          "A: g = 0 + 2 = 2, h = 4, f = 6; B: g = 0 + 3 = 3, h = 4, f = 7",
          "A(2, 4, 6), B(3, 4, 7)",
          "{S}"
         ],
         [
          "2",
          "A (f = 6)",
          "C: g = 2 + 3 = 5, h = 3, f = 8",
          "B(3, 4, 7), C(5, 3, 8)",
          "{S, A}"
         ],
         [
          "3",
          "B (f = 7)",
          "C: g = 3 + 1 = 4, h = 3, f = 7 (nhỏ hơn g cũ = 5 ⇒ CẬP NHẬT); D: g = 3 + 3 = 6, h = 2, f = 8",
          "C(4, 3, 7), D(6, 2, 8)",
          "{S, A, B}"
         ],
         [
          "4",
          "C (f = 7)",
          "G: g = 4 + 4 = 8, h = 0, f = 8",
          "G(8, 0, 8), D(6, 2, 8)",
          "{S, A, B, C}"
         ],
         [
          "5",
          "G (f = 8)",
          "G là đích ⇒ DỪNG",
          "D(6, 2, 8)",
          "{S, A, B, C, G}"
         ]
        ],
        "highlight": [
         5
        ]
       }
      ]
     },
     {
      "t": "part",
      "label": "2) Kết quả & kiểm tra h",
      "points": "0.5",
      "blocks": [
       {
        "t": "answer",
        "text": "Đường đi tối ưu: <b>S → B → C → G</b>, tổng chi phí <b>g(G) = 3 + 1 + 4 = 8</b>."
       },
       {
        "t": "table",
        "columns": [
         "Kiểm tra các đường đi từ S đến G",
         "Chi phí"
        ],
        "rows": [
         [
          "S → B → C → G",
          "3 + 1 + 4 = 8"
         ],
         [
          "S → A → C → G",
          "2 + 3 + 4 = 9"
         ],
         [
          "S → B → D → G",
          "3 + 3 + 3 = 9"
         ]
        ],
        "highlight": [
         0
        ]
       },
       {
        "t": "table",
        "columns": [
         "Đỉnh",
         "h(n)",
         "h*(n) — chi phí thật nhỏ nhất đến G",
         "h(n) ≤ h*(n)?"
        ],
        "rows": [
         [
          "S",
          "6",
          "8",
          "✔"
         ],
         [
          "A",
          "4",
          "7",
          "✔"
         ],
         [
          "B",
          "4",
          "5",
          "✔"
         ],
         [
          "C",
          "3",
          "4",
          "✔"
         ],
         [
          "D",
          "2",
          "3",
          "✔"
         ],
         [
          "G",
          "0",
          "0",
          "✔"
         ]
        ],
        "highlight": []
       },
       {
        "t": "tip",
        "text": "Mọi đỉnh đều có h(n) ≤ h*(n) ⇒ h <b>admissible</b> ⇒ A* (tìm kiếm trên cây) đảm bảo tìm được đường đi tối ưu.",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 3,
    "topic": "Tìm kiếm cục bộ — Roulette Wheel & Crossover",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "Cho quần thể gồm 5 cá thể nhị phân 5 bit: A = 10110, B = 01000, C = 11101, D = 11011, E = 00110. Hàm thích nghi f(x) = số bit 1."
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.5 điểm)</b> Tính fitness và xác suất chọn của từng cá thể theo Roulette Wheel Selection.",
       "<b>(0.5 điểm)</b> Lập bảng xác suất tích lũy (xét theo thứ tự A, B, C, D, E). Với hai số ngẫu nhiên r₁ = 0.25 và r₂ = 0.70, xác định hai cá thể được chọn làm cha mẹ.",
       "<b>(0.5 điểm)</b> Lai ghép một điểm hai cá thể vừa chọn sau bit thứ 2. Tính fitness của các con."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a + b) Bảng Roulette Wheel",
      "points": "1.0",
      "blocks": [
       {
        "t": "formula",
        "text": "P_i = f_i / Σ f_j; chọn cá thể đầu tiên có xác suất tích lũy ≥ r."
       },
       {
        "t": "p",
        "text": "Tổng fitness = 3 + 1 + 4 + 4 + 2 = 14."
       },
       {
        "t": "table",
        "columns": [
         "Cá thể",
         "Chuỗi",
         "Fitness",
         "Xác suất",
         "Tích lũy",
         "Khoảng"
        ],
        "rows": [
         [
          "A",
          "10110",
          "3",
          "3/14 ≈ 0.2143",
          "0.2143",
          "[0.0000; 0.2143)"
         ],
         [
          "B",
          "01000",
          "1",
          "1/14 ≈ 0.0714",
          "0.2857",
          "[0.2143; 0.2857)"
         ],
         [
          "C",
          "11101",
          "4",
          "4/14 ≈ 0.2857",
          "0.5714",
          "[0.2857; 0.5714)"
         ],
         [
          "D",
          "11011",
          "4",
          "4/14 ≈ 0.2857",
          "0.8571",
          "[0.5714; 0.8571)"
         ],
         [
          "E",
          "00110",
          "2",
          "2/14 ≈ 0.1429",
          "1.0000",
          "[0.8571; 1.0000)"
         ]
        ],
        "highlight": [
         1,
         3
        ]
       },
       {
        "t": "list",
        "items": [
         "r₁ = 0.25: 0.2143 &lt; 0.25 ≤ 0.2857 ⇒ chọn <b>B</b>.",
         "r₂ = 0.70: 0.5714 &lt; 0.70 ≤ 0.8571 ⇒ chọn <b>D</b>."
        ]
       }
      ]
     },
     {
      "t": "part",
      "label": "c) Lai ghép sau bit 2",
      "points": "0.5",
      "blocks": [
       {
        "t": "list",
        "items": [
         "B = 01|000, D = 11|011.",
         "C1 = 01 + 011 = <b>01011</b> ⇒ f = 3.",
         "C2 = 11 + 000 = <b>11000</b> ⇒ f = 2."
        ]
       },
       {
        "t": "tip",
        "text": "Roulette Wheel: cá thể fitness cao có \"ô\" lớn hơn nên dễ được chọn hơn, nhưng cá thể yếu (như B) vẫn có cơ hội ⇒ giữ đa dạng quần thể.",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 4,
    "topic": "CSP — Arc Consistency (AC-3)",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "Cho CSP gồm 3 biến A, B, C với miền D(A) = D(B) = D(C) = {1, 2, 3, 4}."
     },
     {
      "t": "p",
      "text": "Các ràng buộc: A = 2B và B &gt; C."
     },
     {
      "t": "p",
      "text": "Hàng đợi ban đầu theo thứ tự: (A, B), (B, A), (B, C), (C, B)."
     },
     {
      "t": "caption",
      "text": "Đồ thị ràng buộc:"
     },
     {
      "t": "graph",
      "graph": {
       "undirected": true,
       "nodes": [
        {
         "id": "A",
         "x": 80,
         "y": 125
        },
        {
         "id": "B",
         "x": 260,
         "y": 125
        },
        {
         "id": "C",
         "x": 440,
         "y": 125
        }
       ],
       "edges": [
        {
         "from": "A",
         "to": "B"
        },
        {
         "from": "B",
         "to": "C"
        }
       ]
      },
      "path": [],
      "caption": null
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.25 điểm)</b> Liệt kê hàng đợi các cung ban đầu của thuật toán AC-3.",
       "<b>(1.0 điểm)</b> Thực hiện thuật toán AC-3: với mỗi cung được lấy ra, trình bày phép REVISE (giá trị nào bị xóa), các cung được thêm lại vào hàng đợi và trạng thái hàng đợi.",
       "<b>(0.25 điểm)</b> Cho biết miền giá trị cuối cùng của các biến."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) Hàng đợi ban đầu",
      "points": "0.25",
      "blocks": [
       {
        "t": "p",
        "text": "Mỗi ràng buộc nhị phân sinh 2 cung (hai chiều): Queue = [(A, B), (B, A), (B, C), (C, B)]."
       }
      ]
     },
     {
      "t": "part",
      "label": "b) Chạy AC-3",
      "points": "1.0",
      "blocks": [
       {
        "t": "formula",
        "text": "REVISE(X_i, X_j): xóa x ∈ D(X_i) nếu KHÔNG có y ∈ D(X_j) thỏa ràng buộc. Nếu D(X_i) bị thu hẹp ⇒ thêm lại các cung (X_k, X_i) với X_k là láng giềng của X_i, X_k ≠ X_j."
       },
       {
        "t": "table",
        "columns": [
         "Bước",
         "Cung lấy ra",
         "REVISE",
         "Miền sau",
         "Thêm vào hàng đợi",
         "Hàng đợi còn lại"
        ],
        "rows": [
         [
          "1",
          "(A, B)",
          "Xóa 1, 3 (không có giá trị hỗ trợ trong D(B))",
          "D(A) = {2, 4}",
          "—",
          "(B, A), (B, C), (C, B)"
         ],
         [
          "2",
          "(B, A)",
          "Xóa 3, 4 (không có giá trị hỗ trợ trong D(A))",
          "D(B) = {1, 2}",
          "— ((C, B) đã có trong hàng đợi)",
          "(B, C), (C, B)"
         ],
         [
          "3",
          "(B, C)",
          "Xóa 1 (không có giá trị hỗ trợ trong D(C))",
          "D(B) = {2}",
          "(A, B)",
          "(C, B), (A, B)"
         ],
         [
          "4",
          "(C, B)",
          "Xóa 2, 3, 4 (không có giá trị hỗ trợ trong D(B))",
          "D(C) = {1}",
          "—",
          "(A, B)"
         ],
         [
          "5",
          "(A, B)",
          "Xóa 2 (không có giá trị hỗ trợ trong D(B))",
          "D(A) = {4}",
          "—",
          "∅"
         ]
        ],
        "highlight": []
       }
      ]
     },
     {
      "t": "part",
      "label": "c) Kết quả",
      "points": "0.25",
      "blocks": [
       {
        "t": "answer",
        "text": "Miền cuối cùng: <b>D(A) = {4}; D(B) = {2}; D(C) = {1}</b>. Hàng đợi rỗng, không miền nào rỗng ⇒ CSP arc-consistent."
       },
       {
        "t": "tip",
        "text": "Kiểm tra: A = 4 = 2·2 = 2B và B = 2 &gt; 1 = C ⇒ mỗi miền chỉ còn đúng 1 giá trị, đây cũng chính là lời giải (A, B, C) = (4, 2, 1).",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 5,
    "topic": "Game đối kháng — Minimax & Alpha-Beta",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "Cho cây trò chơi 2 người chơi tổng bằng 0 (gốc A là MAX, tầng 2 là MIN, tầng 3 là MAX) có cấu trúc như sau:"
     },
     {
      "t": "list",
      "items": [
       "Nút A (MAX) có các nút con: B, C.",
       "Nút B (MIN) có các nút con: D, E.",
       "Nút D (MAX) có các nút lá: H = 2, I = 8.",
       "Nút E (MAX) có các nút lá: J = 5, K = 1.",
       "Nút C (MIN) có các nút con: F, G.",
       "Nút F (MAX) có các nút lá: L = 6, M = 4.",
       "Nút G (MAX) có các nút lá: N = 9, O = 3."
      ]
     },
     {
      "t": "tree",
      "tree": {
       "root": {
        "children": [
         {
          "children": [
           {
            "children": [
             {
              "v": 2,
              "id": "H"
             },
             {
              "v": 8,
              "id": "I"
             }
            ],
            "id": "D"
           },
           {
            "children": [
             {
              "v": 5,
              "id": "J"
             },
             {
              "v": 1,
              "id": "K"
             }
            ],
            "id": "E"
           }
          ],
          "id": "B"
         },
         {
          "children": [
           {
            "children": [
             {
              "v": 6,
              "id": "L"
             },
             {
              "v": 4,
              "id": "M"
             }
            ],
            "id": "F"
           },
           {
            "children": [
             {
              "v": 9,
              "id": "N"
             },
             {
              "v": 3,
              "id": "O"
             }
            ],
            "id": "G"
           }
          ],
          "id": "C"
         }
        ],
        "id": "A"
       },
       "caption": "Hình vẽ cây trò chơi của đề",
       "gap": 64,
       "blank": true
      }
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.75 điểm)</b> Tính giá trị Minimax tại tất cả các nút trong. Cho biết người chơi MAX sẽ chọn nước đi sang nút con nào.",
       "<b>(0.75 điểm)</b> Thực hiện thuật toán Alpha-Beta Pruning duyệt các nút từ trái sang phải. Trình bày các giá trị (α, β) được cập nhật tại từng bước. Cho biết các nút/nhánh bị cắt tỉa và giải thích điều kiện cắt tỉa."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) Minimax",
      "points": "0.75",
      "blocks": [
       {
        "t": "list",
        "items": [
         "D (MAX) = max(2, 8) = 8",
         "E (MAX) = max(5, 1) = 5",
         "F (MAX) = max(6, 4) = 6",
         "G (MAX) = max(9, 3) = 9",
         "B (MIN) = min(8, 5) = 5",
         "C (MIN) = min(6, 9) = 6",
         "A (MAX) = max(5, 6) = 6"
        ]
       },
       {
        "t": "tree",
        "tree": {
         "root": {
          "children": [
           {
            "children": [
             {
              "children": [
               {
                "v": 2,
                "id": "H"
               },
               {
                "v": 8,
                "id": "I"
               }
              ],
              "id": "D"
             },
             {
              "children": [
               {
                "v": 5,
                "id": "J"
               },
               {
                "v": 1,
                "id": "K"
               }
              ],
              "id": "E"
             }
            ],
            "id": "B"
           },
           {
            "children": [
             {
              "children": [
               {
                "v": 6,
                "id": "L"
               },
               {
                "v": 4,
                "id": "M"
               }
              ],
              "id": "F"
             },
             {
              "children": [
               {
                "v": 9,
                "id": "N"
               },
               {
                "v": 3,
                "id": "O"
               }
              ],
              "id": "G"
             }
            ],
            "id": "C"
           }
          ],
          "id": "A"
         },
         "caption": "Giá trị Minimax",
         "gap": 64,
         "minimax": true
        }
       },
       {
        "t": "answer",
        "text": "Giá trị gốc A = <b>6</b> ⇒ MAX chọn nước đi sang <b>nút C</b>."
       }
      ]
     },
     {
      "t": "part",
      "label": "b) Alpha-Beta (trái → phải)",
      "points": "0.75",
      "blocks": [
       {
        "t": "formula",
        "text": "MAX cập nhật α = max(α, giá trị con); MIN cập nhật β = min(β, giá trị con); nếu α ≥ β ⇒ cắt các con còn lại. (α, β) được truyền từ cha xuống con."
       },
       {
        "t": "table",
        "columns": [
         "Bước",
         "Nút",
         "Cập nhật",
         "(α, β) tại nút"
        ],
        "rows": [
         [
          "1",
          "A (MAX)",
          "Khởi tạo",
          "(−∞, +∞)"
         ],
         [
          "2",
          "B (MIN)",
          "Nhận (α, β) từ nút cha",
          "(−∞, +∞)"
         ],
         [
          "3",
          "D (MAX)",
          "Nhận (α, β) từ nút cha",
          "(−∞, +∞)"
         ],
         [
          "4",
          "D",
          "Nhận lá H = 2: α = max(−∞, 2) = 2",
          "(2, +∞)"
         ],
         [
          "5",
          "D",
          "Nhận lá I = 8: α = max(2, 8) = 8",
          "(8, +∞)"
         ],
         [
          "6",
          "B",
          "Nhận D = 8: β = min(+∞, 8) = 8",
          "(−∞, 8)"
         ],
         [
          "7",
          "E (MAX)",
          "Nhận (α, β) từ nút cha",
          "(−∞, 8)"
         ],
         [
          "8",
          "E",
          "Nhận lá J = 5: α = max(−∞, 5) = 5",
          "(5, 8)"
         ],
         [
          "9",
          "E",
          "Nhận lá K = 1: α = max(5, 1) = 5",
          "(5, 8)"
         ],
         [
          "10",
          "B",
          "Nhận E = 5: β = min(8, 5) = 5",
          "(−∞, 5)"
         ],
         [
          "11",
          "A",
          "Nhận B = 5: α = max(−∞, 5) = 5",
          "(5, +∞)"
         ],
         [
          "12",
          "C (MIN)",
          "Nhận (α, β) từ nút cha",
          "(5, +∞)"
         ],
         [
          "13",
          "F (MAX)",
          "Nhận (α, β) từ nút cha",
          "(5, +∞)"
         ],
         [
          "14",
          "F",
          "Nhận lá L = 6: α = max(5, 6) = 6",
          "(6, +∞)"
         ],
         [
          "15",
          "F",
          "Nhận lá M = 4: α = max(6, 4) = 6",
          "(6, +∞)"
         ],
         [
          "16",
          "C",
          "Nhận F = 6: β = min(+∞, 6) = 6",
          "(5, 6)"
         ],
         [
          "17",
          "G (MAX)",
          "Nhận (α, β) từ nút cha",
          "(5, 6)"
         ],
         [
          "18",
          "G",
          "Nhận lá N = 9: α = max(5, 9) = 9 ⇒ α = 9 ≥ β = 6 ⇒ CẮT O",
          "(9, 6)"
         ],
         [
          "19",
          "C",
          "Nhận G = 9: β = min(6, 9) = 6",
          "(5, 6)"
         ],
         [
          "20",
          "A",
          "Nhận C = 6: α = max(5, 6) = 6",
          "(6, +∞)"
         ]
        ],
        "highlight": [
         17
        ]
       },
       {
        "t": "tree",
        "tree": {
         "root": {
          "children": [
           {
            "children": [
             {
              "children": [
               {
                "v": 2,
                "id": "H"
               },
               {
                "v": 8,
                "id": "I"
               }
              ],
              "id": "D"
             },
             {
              "children": [
               {
                "v": 5,
                "id": "J"
               },
               {
                "v": 1,
                "id": "K"
               }
              ],
              "id": "E"
             }
            ],
            "id": "B"
           },
           {
            "children": [
             {
              "children": [
               {
                "v": 6,
                "id": "L"
               },
               {
                "v": 4,
                "id": "M"
               }
              ],
              "id": "F"
             },
             {
              "children": [
               {
                "v": 9,
                "id": "N"
               },
               {
                "v": 3,
                "id": "O"
               }
              ],
              "id": "G"
             }
            ],
            "id": "C"
           }
          ],
          "id": "A"
         },
         "caption": "Cây sau khi chạy Alpha-Beta",
         "gap": 64
        }
       },
       {
        "t": "answer",
        "text": "Các nút bị cắt tỉa: <b>O</b>. Giá trị gốc vẫn là A = 6, MAX chọn C — giống Minimax."
       },
       {
        "t": "tip",
        "text": "Điều kiện cắt tỉa: tại một nút, khi α ≥ β thì các con còn lại không thể làm thay đổi quyết định ở nút tổ tiên ⇒ bỏ qua. Tại nút MIN: β ≤ α nghĩa là MAX phía trên đã có lựa chọn tốt hơn; tại nút MAX: α ≥ β nghĩa là MIN phía trên đã có lựa chọn tốt hơn.",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 6,
    "topic": "Học máy — Phân cụm K-Means",
    "points": "2.0",
    "problem": [
     {
      "t": "p",
      "text": "Robot gắp linh kiện cần phân nhóm 6 linh kiện theo 2 đặc trưng (kích thước x, khối lượng y) thành 2 cụm bằng thuật toán K-Means (K = 2), dùng khoảng cách Euclid:"
     },
     {
      "t": "table",
      "columns": [
       "Linh kiện",
       "x",
       "y"
      ],
      "rows": [
       [
        "P1",
        "1",
        "2"
       ],
       [
        "P2",
        "2",
        "1"
       ],
       [
        "P3",
        "2",
        "3"
       ],
       [
        "P4",
        "6",
        "5"
       ],
       [
        "P5",
        "7",
        "7"
       ],
       [
        "P6",
        "8",
        "6"
       ]
      ],
      "highlight": []
     },
     {
      "t": "p",
      "text": "Tâm cụm khởi tạo: C1 = (2, 2), C2 = (7, 6)."
     },
     {
      "t": "reqs",
      "items": [
       "<b>(1.0 điểm)</b> Tính khoảng cách Euclid từ mỗi điểm đến 2 tâm cụm và gán mỗi điểm vào cụm gần nhất (vòng lặp 1).",
       "<b>(0.75 điểm)</b> Cập nhật lại tâm của 2 cụm.",
       "<b>(0.25 điểm)</b> K-Means là học có giám sát hay không giám sát? Khi nào thuật toán dừng?"
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) Gán cụm (vòng lặp 1)",
      "points": "1.0",
      "blocks": [
       {
        "t": "formula",
        "text": "d(P, C) = √((x_P − x_C)² + (y_P − y_C)²)"
       },
       {
        "t": "table",
        "columns": [
         "Điểm",
         "d(·, C1)",
         "d(·, C2)",
         "Cụm"
        ],
        "rows": [
         [
          "P1(1, 2)",
          "√((1−2)² + (2−2)²) = 1",
          "√((1−7)² + (2−6)²) = √52 ≈ 7.2111",
          "C1"
         ],
         [
          "P2(2, 1)",
          "√((2−2)² + (1−2)²) = 1",
          "√((2−7)² + (1−6)²) = √50 ≈ 7.0711",
          "C1"
         ],
         [
          "P3(2, 3)",
          "√((2−2)² + (3−2)²) = 1",
          "√((2−7)² + (3−6)²) = √34 ≈ 5.8310",
          "C1"
         ],
         [
          "P4(6, 5)",
          "√((6−2)² + (5−2)²) = 5",
          "√((6−7)² + (5−6)²) = √2 ≈ 1.4142",
          "C2"
         ],
         [
          "P5(7, 7)",
          "√((7−2)² + (7−2)²) = √50 ≈ 7.0711",
          "√((7−7)² + (7−6)²) = 1",
          "C2"
         ],
         [
          "P6(8, 6)",
          "√((8−2)² + (6−2)²) = √52 ≈ 7.2111",
          "√((8−7)² + (6−6)²) = 1",
          "C2"
         ]
        ],
        "highlight": []
       },
       {
        "t": "answer",
        "text": "Cụm 1: {P1, P2, P3}; Cụm 2: {P4, P5, P6}."
       }
      ]
     },
     {
      "t": "part",
      "label": "b) Cập nhật tâm",
      "points": "0.75",
      "blocks": [
       {
        "t": "formula",
        "text": "Tâm mới = trung bình cộng tọa độ các điểm trong cụm"
       },
       {
        "t": "list",
        "items": [
         "C1' = ((1 + 2 + 2)/3, (2 + 1 + 3)/3) = (1.6667, 2)",
         "C2' = ((6 + 7 + 8)/3, (5 + 7 + 6)/3) = (7, 6)"
        ]
       },
       {
        "t": "answer",
        "text": "Tâm mới: <b>C1' = (1.6667, 2), C2' = (7, 6)</b>."
       }
      ]
     },
     {
      "t": "part",
      "label": "c) Nhận xét",
      "points": "0.25",
      "blocks": [
       {
        "t": "list",
        "items": [
         "K-Means là học KHÔNG giám sát (dữ liệu không có nhãn, bài toán phân cụm).",
         "Thuật toán dừng khi các tâm cụm không còn thay đổi (hoặc phân cụm không đổi) giữa hai vòng lặp, hoặc đạt số vòng lặp tối đa."
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "de5",
  "title": "Đề 5: Hệ thống điều khiển nhà máy lọc dầu",
  "short": "Đề 5",
  "sub": "Hệ thống điều khiển nhà máy lọc dầu",
  "types": [
   "UCS",
   "Hill-Climbing & Random-Restart",
   "Đặc tả + Backtracking + Forward Checking",
   "Monte Carlo Tree Search",
   "Naïve Bayes"
  ],
  "questions": [
   {
    "no": 1,
    "topic": "Tác tử thông minh — PEAS & môi trường",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "<b>Kịch bản:</b> Cho hệ thống thông minh <b>\"Bộ điều khiển tự động quy trình chưng cất tại nhà máy lọc dầu\"</b>. Hệ thống liên tục giám sát các thông số hóa lý bên trong tháp chưng cất, tự động điều chỉnh độ mở van, lưu lượng bơm và công suất gia nhiệt để đảm bảo độ tinh khiết của sản phẩm, tối đa hóa sản lượng và duy trì an toàn cháy nổ cho người vận hành."
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.75 điểm)</b> Hãy mô tả chi tiết 4 thành phần trong mô hình PEAS (P, E, A, S) của hệ thống điều khiển lọc dầu này.",
       "<b>(0.75 điểm)</b> Phân tích và chỉ rõ tính chất môi trường hoạt động theo 3 cặp đặc trưng sau (có giải thích ngắn gọn): (1) Quan sát được toàn phần (Fully Observable) hay Quan sát được một phần (Partially Observable)? (2) Cho trước (Deterministic) hay Ngẫu nhiên (Stochastic)? (3) Tĩnh (Static) hay Động (Dynamic)?"
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "1) Mô hình PEAS",
      "points": "0.75",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Thành phần",
         "Mô tả"
        ],
        "rows": [
         [
          "P — Performance Measure (Độ đo hiệu quả)",
          "Tối đa độ tinh khiết của sản phẩm; tối đa sản lượng; an toàn cháy nổ cho người vận hành và nhà máy; tiết kiệm năng lượng."
         ],
         [
          "E — Environment (Môi trường)",
          "Nhà máy lọc dầu, tháp chưng cất, nguyên liệu dầu thô, đường ống; người vận hành."
         ],
         [
          "A — Actuators (Cơ cấu tác động)",
          "Van (điều chỉnh độ mở), máy bơm (lưu lượng), bộ gia nhiệt (công suất), màn hình/cảnh báo cho người vận hành."
         ],
         [
          "S — Sensors (Cảm biến)",
          "Cảm biến nhiệt độ, áp suất, lưu lượng, cảm biến thành phần hóa học bên trong tháp chưng cất."
         ]
        ],
        "highlight": []
       }
      ]
     },
     {
      "t": "part",
      "label": "2) Tính chất môi trường",
      "points": "0.75",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Cặp đặc trưng",
         "Kết luận",
         "Giải thích ngắn gọn"
        ],
        "rows": [
         [
          "Fully / Partially Observable",
          "Partially Observable",
          "Chỉ đo được tại một số điểm đặt cảm biến; không quan sát được toàn bộ trạng thái hóa lý bên trong tháp; cảm biến có sai số."
         ],
         [
          "Deterministic / Stochastic",
          "Stochastic",
          "Chất lượng nguyên liệu, phản ứng hóa học và sự cố thiết bị không đoán trước chính xác."
         ],
         [
          "Static / Dynamic",
          "Dynamic",
          "Nhiệt độ, áp suất trong tháp thay đổi liên tục theo thời gian, kể cả khi hệ thống chưa ra quyết định."
         ]
        ],
        "highlight": []
       },
       {
        "t": "answer",
        "text": "Môi trường của Bộ điều khiển lọc dầu: <b>Partially Observable — Stochastic — Dynamic</b>."
       }
      ]
     }
    ]
   },
   {
    "no": 2,
    "topic": "Tìm kiếm mù có chi phí — UCS",
    "points": "2.0",
    "problem": [
     {
      "t": "p",
      "text": "Cho đồ thị có hướng có trọng số biểu diễn không gian trạng thái, trạng thái đầu S, trạng thái đích G. Chi phí các cung được cho trong bảng dưới đây:"
     },
     {
      "t": "table",
      "columns": [
       "Đỉnh n",
       "Các cung xuất phát từ n và chi phí c(u, v)"
      ],
      "rows": [
       [
        "S",
        "(S, A): 3, (S, B): 1"
       ],
       [
        "A",
        "(A, D): 2"
       ],
       [
        "B",
        "(B, C): 2"
       ],
       [
        "C",
        "(C, A): 1, (C, E): 6"
       ],
       [
        "D",
        "(D, G): 4, (D, E): 2"
       ],
       [
        "E",
        "(E, G): 1"
       ],
       [
        "G",
        "Đích"
       ]
      ],
      "highlight": []
     },
     {
      "t": "caption",
      "text": "Hình vẽ đồ thị tương ứng với bảng (số trên cung = chi phí):"
     },
     {
      "t": "graph",
      "graph": {
       "start": "S",
       "goal": "G",
       "nodes": [
        {
         "id": "S",
         "x": 50,
         "y": 125
        },
        {
         "id": "A",
         "x": 180,
         "y": 45
        },
        {
         "id": "B",
         "x": 160,
         "y": 205
        },
        {
         "id": "C",
         "x": 290,
         "y": 205
        },
        {
         "id": "D",
         "x": 330,
         "y": 45
        },
        {
         "id": "E",
         "x": 410,
         "y": 190
        },
        {
         "id": "G",
         "x": 490,
         "y": 110
        }
       ],
       "edges": [
        {
         "from": "S",
         "to": "A",
         "w": 3
        },
        {
         "from": "S",
         "to": "B",
         "w": 1
        },
        {
         "from": "B",
         "to": "C",
         "w": 2
        },
        {
         "from": "A",
         "to": "D",
         "w": 2
        },
        {
         "from": "C",
         "to": "A",
         "w": 1
        },
        {
         "from": "C",
         "to": "E",
         "w": 6
        },
        {
         "from": "D",
         "to": "G",
         "w": 4
        },
        {
         "from": "E",
         "to": "G",
         "w": 1
        },
        {
         "from": "D",
         "to": "E",
         "w": 2
        }
       ]
      },
      "path": [
       "S",
       "A",
       "D",
       "E",
       "G"
      ],
      "caption": null
     },
     {
      "t": "p",
      "text": "Nếu nhiều nút có cùng g(n), ưu tiên nút đứng trước theo thứ tự bảng chữ cái."
     },
     {
      "t": "reqs",
      "items": [
       "<b>(1.5 điểm)</b> Áp dụng thuật toán Uniform-Cost Search (UCS) tìm đường đi từ S đến G. Trình bày từng bước: nút được lấy ra, các nút con sinh ra, trạng thái tập OPEN (kèm g(n)) và CLOSED.",
       "<b>(0.5 điểm)</b> Cho biết đường đi tìm được, tổng chi phí và giải thích vì sao UCS cho lời giải tối ưu."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "1) Chạy UCS",
      "points": "1.5",
      "blocks": [
       {
        "t": "formula",
        "text": "UCS: f(n) = g(n) — luôn lấy ra nút có chi phí tích lũy g nhỏ nhất; kiểm tra đích khi LẤY RA; gặp lại nút ở OPEN với g nhỏ hơn thì cập nhật."
       },
       {
        "t": "table",
        "columns": [
         "Bước",
         "Nút lấy ra (g nhỏ nhất)",
         "Sinh nút con: g(v) = g(u) + c(u, v)",
         "OPEN sau bước — n(g)",
         "CLOSED"
        ],
        "rows": [
         [
          "0",
          "—",
          "Khởi tạo: g(S) = 0",
          "S(0)",
          "∅"
         ],
         [
          "1",
          "S (g = 0)",
          "A: g = 0 + 3 = 3; B: g = 0 + 1 = 1",
          "B(1), A(3)",
          "{S}"
         ],
         [
          "2",
          "B (g = 1)",
          "C: g = 1 + 2 = 3",
          "A(3), C(3)",
          "{S, B}"
         ],
         [
          "3",
          "A (g = 3)",
          "D: g = 3 + 2 = 5",
          "C(3), D(5)",
          "{S, B, A}"
         ],
         [
          "4",
          "C (g = 3)",
          "A: đã ở CLOSED ⇒ bỏ qua; E: g = 3 + 6 = 9",
          "D(5), E(9)",
          "{S, B, A, C}"
         ],
         [
          "5",
          "D (g = 5)",
          "E: g = 5 + 2 = 7 (nhỏ hơn g cũ = 9 ⇒ CẬP NHẬT); G: g = 5 + 4 = 9",
          "E(7), G(9)",
          "{S, B, A, C, D}"
         ],
         [
          "6",
          "E (g = 7)",
          "G: g = 7 + 1 = 8 (nhỏ hơn g cũ = 9 ⇒ CẬP NHẬT)",
          "G(8)",
          "{S, B, A, C, D, E}"
         ],
         [
          "7",
          "G (g = 8)",
          "G là đích ⇒ DỪNG",
          "∅",
          "{S, B, A, C, D, E, G}"
         ]
        ],
        "highlight": [
         7
        ]
       }
      ]
     },
     {
      "t": "part",
      "label": "2) Kết quả",
      "points": "0.5",
      "blocks": [
       {
        "t": "answer",
        "text": "Đường đi: <b>S → A → D → E → G</b>, tổng chi phí <b>3 + 2 + 2 + 1 = 8</b>."
       },
       {
        "t": "table",
        "columns": [
         "Kiểm tra các đường đi từ S đến G",
         "Chi phí"
        ],
        "rows": [
         [
          "S → A → D → E → G",
          "3 + 2 + 2 + 1 = 8"
         ],
         [
          "S → A → D → G",
          "3 + 2 + 4 = 9"
         ],
         [
          "S → B → C → A → D → E → G",
          "1 + 2 + 1 + 2 + 2 + 1 = 9"
         ],
         [
          "S → B → C → A → D → G",
          "1 + 2 + 1 + 2 + 4 = 10"
         ],
         [
          "S → B → C → E → G",
          "1 + 2 + 6 + 1 = 10"
         ]
        ],
        "highlight": [
         0
        ]
       },
       {
        "t": "tip",
        "text": "UCS tối ưu vì luôn mở rộng nút có g nhỏ nhất và chỉ dừng khi LẤY đích ra khỏi OPEN — lúc đó mọi đường khác còn trong OPEN đều có chi phí ≥ g(G) (chi phí cung dương).",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 3,
    "topic": "Tìm kiếm cục bộ — Hill-Climbing & Random-Restart",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "Cho không gian trạng thái gồm các trạng thái với giá trị hàm mục tiêu f cần <b>cực đại hóa</b>: S (f = 4), A (f = 7), B (f = 6), C (f = 5), D (f = 9), E (f = 13), F (f = 8). Các cạnh (vô hướng) nối các trạng thái láng giềng: S–A, S–B, A–C, B–D, D–E, C–F, F–E."
     },
     {
      "t": "caption",
      "text": "Hình vẽ không gian trạng thái (số dưới đỉnh = f):"
     },
     {
      "t": "graph",
      "graph": {
       "start": "S",
       "undirected": true,
       "hName": "f",
       "nodes": [
        {
         "id": "S",
         "x": 60,
         "y": 125,
         "h": 4
        },
        {
         "id": "A",
         "x": 175,
         "y": 45,
         "h": 7
        },
        {
         "id": "B",
         "x": 175,
         "y": 205,
         "h": 6
        },
        {
         "id": "C",
         "x": 305,
         "y": 45,
         "h": 5
        },
        {
         "id": "D",
         "x": 305,
         "y": 205,
         "h": 9
        },
        {
         "id": "F",
         "x": 425,
         "y": 45,
         "h": 8
        },
        {
         "id": "E",
         "x": 470,
         "y": 170,
         "h": 13
        }
       ],
       "edges": [
        {
         "from": "S",
         "to": "A"
        },
        {
         "from": "S",
         "to": "B"
        },
        {
         "from": "A",
         "to": "C"
        },
        {
         "from": "B",
         "to": "D"
        },
        {
         "from": "D",
         "to": "E"
        },
        {
         "from": "C",
         "to": "F"
        },
        {
         "from": "F",
         "to": "E"
        }
       ]
      },
      "path": [],
      "caption": null
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.75 điểm)</b> Áp dụng Hill-Climbing (luôn chọn láng giềng có f lớn nhất, chỉ đi khi tốt hơn) bắt đầu từ S. Trình bày từng bước và cho biết thuật toán dừng ở đâu.",
       "<b>(0.25 điểm)</b> Xác định cực đại cục bộ và cực đại toàn cục.",
       "<b>(0.5 điểm)</b> Giả sử Random-Restart Hill-Climbing khởi động lại tại C. Trình bày các bước và giải thích Random-Restart khắc phục hạn chế như thế nào."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) Hill-Climbing từ S",
      "points": "0.75",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Trạng thái hiện tại",
         "Các láng giềng (f)",
         "Quyết định"
        ],
        "rows": [
         [
          "S(4)",
          "A(7), B(6)",
          "A(7) > S(4) ⇒ đi sang A"
         ],
         [
          "A(7)",
          "C(5), S(4)",
          "Không có láng giềng tốt hơn ⇒ DỪNG tại A(7)"
         ]
        ],
        "highlight": [
         1
        ]
       }
      ]
     },
     {
      "t": "part",
      "label": "b) Cực trị",
      "points": "0.25",
      "blocks": [
       {
        "t": "answer",
        "text": "Thuật toán dừng tại <b>A(7)</b> — cực đại cục bộ. Cực đại toàn cục là <b>E(13)</b>."
       }
      ]
     },
     {
      "t": "part",
      "label": "c) Random-Restart từ C",
      "points": "0.5",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Trạng thái hiện tại",
         "Các láng giềng (f)",
         "Quyết định"
        ],
        "rows": [
         [
          "C(5)",
          "A(7), F(8)",
          "F(8) > C(5) ⇒ đi sang F"
         ],
         [
          "F(8)",
          "C(5), E(13)",
          "E(13) > F(8) ⇒ đi sang E"
         ],
         [
          "E(13)",
          "D(9), F(8)",
          "Không có láng giềng tốt hơn ⇒ DỪNG tại E(13)"
         ]
        ],
        "highlight": [
         2
        ]
       },
       {
        "t": "answer",
        "text": "Khởi động lại tại C, Hill-Climbing đi C → F → E và dừng tại <b>E(13)</b> — cực đại toàn cục."
       },
       {
        "t": "tip",
        "text": "Random-Restart: chạy Hill-Climbing nhiều lần từ các trạng thái đầu ngẫu nhiên khác nhau, giữ kết quả tốt nhất ⇒ tăng khả năng thoát khỏi cực đại cục bộ để tới cực đại toàn cục.",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 4,
    "topic": "CSP — Đặc tả + Backtracking + Forward Checking",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "Nhà máy lọc dầu cần xếp lịch bảo trì cho 4 thiết bị: Tháp chưng cất (T), Lò gia nhiệt (L), Hệ thống bơm (H) và Van an toàn (V) vào 3 ca bảo trì 1, 2, 3."
     },
     {
      "t": "list",
      "items": [
       "Các thiết bị T, L, H dùng chung một đội kỹ thuật nên phải ở các ca khác nhau.",
       "H và V nằm trên cùng một đường ống nên không được bảo trì cùng ca.",
       "V phải được bảo trì ở ca sớm hơn T (V &lt; T)."
      ]
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.5 điểm)</b> Đặc tả bài toán dưới dạng CSP (tập biến, miền giá trị, tập ràng buộc) và vẽ đồ thị ràng buộc.",
       "<b>(1.0 điểm)</b> Trình bày quá trình chạy thuật toán Backtracking Search kết hợp Forward Checking để tìm một lời giải. Thứ tự chọn biến: T → L → H → V; giá trị được thử theo thứ tự trong miền (từ trái sang phải). Ghi rõ miền giá trị của các biến sau mỗi bước."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) Đặc tả CSP & đồ thị ràng buộc",
      "points": "0.5",
      "blocks": [
       {
        "t": "list",
        "items": [
         "Tập biến: X = {T, L, H, V}.",
         "Miền giá trị: D(T) = D(L) = D(H) = D(V) = {1, 2, 3}.",
         "Ràng buộc: T ≠ L, T ≠ H, L ≠ H, H ≠ V, V &lt; T."
        ]
       },
       {
        "t": "graph",
        "graph": {
         "undirected": true,
         "nodes": [
          {
           "id": "T",
           "x": 90,
           "y": 60
          },
          {
           "id": "L",
           "x": 90,
           "y": 200
          },
          {
           "id": "H",
           "x": 300,
           "y": 130
          },
          {
           "id": "V",
           "x": 450,
           "y": 60
          }
         ],
         "edges": [
          {
           "from": "T",
           "to": "L"
          },
          {
           "from": "T",
           "to": "H"
          },
          {
           "from": "L",
           "to": "H"
          },
          {
           "from": "H",
           "to": "V"
          },
          {
           "from": "T",
           "to": "V"
          }
         ]
        },
        "path": [],
        "caption": null
       }
      ]
     },
     {
      "t": "part",
      "label": "b) Backtracking + Forward Checking",
      "points": "1.0",
      "blocks": [
       {
        "t": "formula",
        "text": "Forward Checking: mỗi khi gán một biến, xóa khỏi miền các biến CHƯA GÁN kề với nó những giá trị không còn thỏa ràng buộc; nếu có miền rỗng ⇒ phép gán thất bại ngay (thử giá trị khác hoặc quay lui)."
       },
       {
        "t": "table",
        "columns": [
         "Bước",
         "Hành động",
         "D(T)",
         "D(L)",
         "D(H)",
         "D(V)",
         "Ghi chú"
        ],
        "rows": [
         [
          "0",
          "Khởi tạo",
          "{1, 2, 3}",
          "{1, 2, 3}",
          "{1, 2, 3}",
          "{1, 2, 3}",
          "—"
         ],
         [
          "1",
          "Gán T = 1. FC: xóa 1 khỏi D(L); xóa 1 khỏi D(H); xóa 1, 2, 3 khỏi D(V)",
          "= 1",
          "{2, 3}",
          "{2, 3}",
          "∅",
          "D(V) = ∅ ⇒ thất bại, thử giá trị khác / quay lui"
         ],
         [
          "2",
          "Gán T = 2. FC: xóa 2 khỏi D(L); xóa 2 khỏi D(H); xóa 2, 3 khỏi D(V)",
          "= 2",
          "{1, 3}",
          "{1, 3}",
          "{1}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "3",
          "Gán L = 1. FC: xóa 1 khỏi D(H)",
          "= 2",
          "= 1",
          "{3}",
          "{1}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "4",
          "Gán H = 3. FC: không xóa giá trị nào",
          "= 2",
          "= 1",
          "= 3",
          "{1}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "5",
          "Gán V = 1. FC: không xóa giá trị nào",
          "= 2",
          "= 1",
          "= 3",
          "= 1",
          "Đã gán đủ tất cả biến ⇒ DỪNG, tìm được lời giải"
         ]
        ],
        "highlight": [
         5
        ]
       },
       {
        "t": "answer",
        "text": "Lời giải: <b>T = 2, L = 1, H = 3, V = 1</b>."
       },
       {
        "t": "tip",
        "text": "Kiểm tra lại: T ≠ L (T = 2, L = 1) ✔; T ≠ H (T = 2, H = 3) ✔; L ≠ H (L = 1, H = 3) ✔; H ≠ V (H = 3, V = 1) ✔; V &lt; T (T = 2, V = 1) ✔ ⇒ thỏa mãn mọi ràng buộc.",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 5,
    "topic": "Game đối kháng — Monte Carlo Tree Search",
    "points": "1.5",
    "problem": [
     {
      "t": "reqs",
      "items": [
       "<b>(0.75 điểm)</b> Nêu tên và giải thích ngắn gọn mục đích của <b>4 bước chính</b> trong thuật toán Tìm kiếm cây Monte Carlo (MCTS).",
       "<b>(0.75 điểm)</b> Trong giai đoạn Selection, nút cha N đã được duyệt N = 45 lần và có 3 nút con: A: n = 20, w = 12; B: n = 15, w = 10; C: n = 10, w = 4 (n = số lần duyệt, w = số trận thắng). Dùng công thức UCT(S_i) = w_i/n_i + c·√(ln N / n_i) với c = √2 ≈ 1.414, tính UCT của từng nút con và cho biết nút được chọn. (Cho biết ln(45) ≈ 3.8067). Giả sử sau khi chọn, bước Simulation từ nút được chọn cho kết quả THẮNG; hãy cho biết các giá trị N, n, w được cập nhật thế nào ở bước Backpropagation."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) 4 bước của MCTS",
      "points": "0.75",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Bước",
         "Làm gì",
         "Mục đích"
        ],
        "rows": [
         [
          "1. Selection (Chọn)",
          "Từ gốc đi xuống, tại mỗi nút chọn con có UCT lớn nhất đến khi gặp nút chưa mở rộng hết.",
          "Cân bằng khai thác (exploitation) và khám phá (exploration)."
         ],
         [
          "2. Expansion (Mở rộng)",
          "Thêm một (hoặc vài) nút con mới vào cây.",
          "Phát triển cây sang nước đi chưa thử."
         ],
         [
          "3. Simulation / Playout (Mô phỏng)",
          "Từ nút mới chơi ngẫu nhiên đến hết ván.",
          "Ước lượng nhanh giá trị nút, không cần hàm đánh giá."
         ],
         [
          "4. Backpropagation (Lan truyền ngược)",
          "Cập nhật n (và w nếu thắng) cho mọi nút trên đường về gốc.",
          "Thống kê chính xác dần cho lần chọn sau."
         ]
        ],
        "highlight": []
       }
      ]
     },
     {
      "t": "part",
      "label": "b) Tính UCT",
      "points": "0.75",
      "blocks": [
       {
        "t": "formula",
        "text": "UCT = w/n (khai thác) + c·√(ln N / n) (khám phá)"
       },
       {
        "t": "table",
        "columns": [
         "Nút",
         "n",
         "w",
         "w/n",
         "Phần khám phá",
         "UCT"
        ],
        "rows": [
         [
          "A",
          "20",
          "12",
          "12/20 = 0.6000",
          "1.414 · √(3.8067/20) = 1.414 · 0.4363 = 0.6170",
          "1.2170"
         ],
         [
          "B",
          "15",
          "10",
          "10/15 = 0.6667",
          "1.414 · √(3.8067/15) = 1.414 · 0.5038 = 0.7124",
          "1.3791"
         ],
         [
          "C",
          "10",
          "4",
          "4/10 = 0.4000",
          "1.414 · √(3.8067/10) = 1.414 · 0.6170 = 0.8725",
          "1.2725"
         ]
        ],
        "highlight": [
         1
        ]
       },
       {
        "t": "answer",
        "text": "UCT lớn nhất là <b>B</b> (≈ 1.3791) ⇒ thuật toán chọn nút <b>B</b>."
       },
       {
        "t": "list",
        "items": [
         "Backpropagation khi THẮNG: N (nút cha) = 45 + 1 = 46; nút được chọn B: n = 15 + 1 = 16, w = 10 + 1 = 11 (và nút mới mở rộng dưới B: n = 1, w = 1).",
         "Các nút A, C không nằm trên đường đi nên giữ nguyên."
        ]
       }
      ]
     }
    ]
   },
   {
    "no": 6,
    "topic": "Học máy — Naïve Bayes",
    "points": "2.0",
    "problem": [
     {
      "t": "p",
      "text": "Bộ điều khiển nhà máy lọc dầu ghi nhận 10 lần đo để dự đoán có xảy ra sự cố hay không, dựa trên 2 thuộc tính: NhiệtĐộ (Cao / Bình thường) và ÁpSuất (Cao / Thấp)."
     },
     {
      "t": "table",
      "columns": [
       "STT",
       "NhiệtĐộ",
       "ÁpSuất",
       "SựCố"
      ],
      "rows": [
       [
        "1",
        "Cao",
        "Cao",
        "Có"
       ],
       [
        "2",
        "Cao",
        "Thấp",
        "Có"
       ],
       [
        "3",
        "Bình thường",
        "Cao",
        "Có"
       ],
       [
        "4",
        "Cao",
        "Cao",
        "Có"
       ],
       [
        "5",
        "Cao",
        "Thấp",
        "Có"
       ],
       [
        "6",
        "Bình thường",
        "Thấp",
        "Không"
       ],
       [
        "7",
        "Bình thường",
        "Cao",
        "Không"
       ],
       [
        "8",
        "Cao",
        "Thấp",
        "Không"
       ],
       [
        "9",
        "Bình thường",
        "Thấp",
        "Không"
       ],
       [
        "10",
        "Cao",
        "Cao",
        "Không"
       ]
      ],
      "highlight": []
     },
     {
      "t": "reqs",
      "items": [
       "<b>(1.0 điểm)</b> Tính các xác suất tiên nghiệm P(SựCố) và các xác suất có điều kiện cần thiết cho mẫu mới X = (NhiệtĐộ = Cao, ÁpSuất = Cao).",
       "<b>(1.0 điểm)</b> Tính điểm P(X | c)·P(c) cho từng lớp, chuẩn hóa thành phần trăm và kết luận lớp dự đoán cho X."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "1) Xác suất tiên nghiệm & có điều kiện",
      "points": "1.0",
      "blocks": [
       {
        "t": "formula",
        "text": "Lớp dự đoán = argmax P(c) · Π P(x_i | c) (giả thiết các thuộc tính độc lập có điều kiện khi biết lớp)"
       },
       {
        "t": "list",
        "items": [
         "Lớp Có: 5 mẫu, Lớp Không: 5 mẫu.",
         "P(Có) = 5/10 = 0.5000",
         "P(Không) = 5/10 = 0.5000"
        ]
       },
       {
        "t": "table",
        "columns": [
         "Xác suất có điều kiện",
         "Đếm",
         "Giá trị"
        ],
        "rows": [
         [
          "P(NhiệtĐộ = Cao | Có)",
          "4/5",
          "0.8000"
         ],
         [
          "P(ÁpSuất = Cao | Có)",
          "3/5",
          "0.6000"
         ],
         [
          "P(NhiệtĐộ = Cao | Không)",
          "2/5",
          "0.4000"
         ],
         [
          "P(ÁpSuất = Cao | Không)",
          "2/5",
          "0.4000"
         ]
        ],
        "highlight": []
       }
      ]
     },
     {
      "t": "part",
      "label": "2) Điểm hậu nghiệm & kết luận",
      "points": "1.0",
      "blocks": [
       {
        "t": "list",
        "items": [
         "P(X | Có)·P(Có) = 4/5 · 3/5 · 5/10 ≈ 0.2400",
         "P(X | Không)·P(Không) = 2/5 · 2/5 · 5/10 ≈ 0.0800",
         "Tổng = 0.2400 + 0.0800 = 0.3200",
         "P(Có | X) = 0.2400 / 0.3200 ≈ 75.00%",
         "P(Không | X) = 0.0800 / 0.3200 ≈ 25.00%"
        ]
       },
       {
        "t": "answer",
        "text": "Lớp có xác suất lớn nhất là <b>Có</b> (75.00%) ⇒ dự đoán X thuộc lớp <b>Có</b>."
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "de6",
  "title": "Đề 6: Gia sư tiếng Anh tương tác",
  "short": "Đề 6",
  "sub": "Gia sư tiếng Anh tương tác",
  "types": [
   "Greedy & A*",
   "Simulated Annealing",
   "Backtracking + Forward Checking",
   "Minimax & Alpha-Beta",
   "Cây quyết định ID3 (Entropy & Information Gain)"
  ],
  "questions": [
   {
    "no": 1,
    "topic": "Tác tử thông minh — PEAS & môi trường",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "<b>Kịch bản:</b> Cho hệ thống thông minh <b>\"Ứng dụng gia sư tiếng Anh thích ứng trực tuyến\"</b>. Hệ thống giao bài tập ngữ pháp và từ vựng cho học viên, thu nhận câu trả lời của người học, chấm điểm, phân tích lỗi sai thường gặp để hiển thị gợi ý sửa lỗi và tự động điều chỉnh độ khó bài học tiếp theo nhằm giúp học viên đạt điểm tối đa trong kỳ thi."
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.75 điểm)</b> Hãy mô tả chi tiết 4 thành phần trong mô hình PEAS (P, E, A, S) của hệ thống Gia sư tiếng Anh này.",
       "<b>(0.75 điểm)</b> Phân tích và chỉ rõ tính chất môi trường hoạt động theo 3 cặp đặc trưng sau (có giải thích ngắn gọn): (1) Quan sát được toàn phần (Fully Observable) hay Quan sát được một phần (Partially Observable)? (2) Từng giai đoạn (Episodic) hay Tuần tự (Sequential)? (3) Rời rạc (Discrete) hay Liên tục (Continuous)?"
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "1) Mô hình PEAS",
      "points": "0.75",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Thành phần",
         "Mô tả"
        ],
        "rows": [
         [
          "P — Performance Measure (Độ đo hiệu quả)",
          "Tối đa điểm số của học viên trong kỳ thi; mức độ tiến bộ; tỷ lệ lỗi sai giảm dần; học viên duy trì việc học."
         ],
         [
          "E — Environment (Môi trường)",
          "Nhóm học viên, đơn vị kiểm tra/kỳ thi; ngân hàng bài tập."
         ],
         [
          "A — Actuators (Cơ cấu tác động)",
          "Màn hình hiển thị bài tập, điểm, gợi ý sửa lỗi, đề xuất bài học tiếp theo."
         ],
         [
          "S — Sensors (Cảm biến)",
          "Bàn phím/giao diện nhập câu trả lời của học viên (thu nhận bài làm)."
         ]
        ],
        "highlight": []
       }
      ]
     },
     {
      "t": "part",
      "label": "2) Tính chất môi trường",
      "points": "0.75",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Cặp đặc trưng",
         "Kết luận",
         "Giải thích ngắn gọn"
        ],
        "rows": [
         [
          "Fully / Partially Observable",
          "Partially Observable",
          "Hệ thống chỉ thấy câu trả lời học viên nhập vào, không quan sát được mức hiểu bài thật sự trong đầu người học."
         ],
         [
          "Episodic / Sequential",
          "Sequential",
          "Bài tập và độ khó giao hôm nay ảnh hưởng đến kiến thức và kết quả các bài sau."
         ],
         [
          "Discrete / Continuous",
          "Discrete",
          "Bài tập, câu trả lời, điểm số và các mức độ khó là hữu hạn, rời rạc."
         ]
        ],
        "highlight": []
       },
       {
        "t": "answer",
        "text": "Môi trường của Gia sư tiếng Anh: <b>Partially Observable — Sequential — Discrete</b>."
       },
       {
        "t": "tip",
        "text": "Theo bảng phân loại môi trường trong bài giảng, gia sư tiếng Anh là Partially, Multi-agent, Stochastic, Sequential, Dynamic, Discrete.",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 2,
    "topic": "Tìm kiếm có thông tin — Greedy & A*",
    "points": "2.0",
    "problem": [
     {
      "t": "p",
      "text": "Cho đồ thị có hướng biểu diễn không gian trạng thái, trạng thái đầu S, đích G. Chi phí c(u, v) và hàm heuristic h(n) cho trong bảng:"
     },
     {
      "t": "table",
      "columns": [
       "Đỉnh n",
       "h(n)",
       "Các cung xuất phát từ n và chi phí c(u, v)"
      ],
      "rows": [
       [
        "S",
        "6",
        "(S, A): 3, (S, B): 2"
       ],
       [
        "A",
        "2",
        "(A, E): 6"
       ],
       [
        "B",
        "5",
        "(B, C): 2, (B, D): 4"
       ],
       [
        "C",
        "4",
        "(C, D): 1"
       ],
       [
        "D",
        "3",
        "(D, G): 3"
       ],
       [
        "E",
        "1",
        "(E, G): 2"
       ],
       [
        "G",
        "0",
        "Đích"
       ]
      ],
      "highlight": []
     },
     {
      "t": "caption",
      "text": "Hình vẽ đồ thị tương ứng với bảng (số trên cung = c(u, v), số dưới đỉnh = h(n)):"
     },
     {
      "t": "graph",
      "graph": {
       "start": "S",
       "goal": "G",
       "nodes": [
        {
         "id": "S",
         "x": 50,
         "y": 125,
         "h": 6
        },
        {
         "id": "A",
         "x": 170,
         "y": 40,
         "h": 2
        },
        {
         "id": "E",
         "x": 360,
         "y": 40,
         "h": 1
        },
        {
         "id": "B",
         "x": 150,
         "y": 205,
         "h": 5
        },
        {
         "id": "C",
         "x": 250,
         "y": 140,
         "h": 4
        },
        {
         "id": "D",
         "x": 370,
         "y": 205,
         "h": 3
        },
        {
         "id": "G",
         "x": 485,
         "y": 115,
         "h": 0
        }
       ],
       "edges": [
        {
         "from": "S",
         "to": "A",
         "w": 3
        },
        {
         "from": "S",
         "to": "B",
         "w": 2
        },
        {
         "from": "A",
         "to": "E",
         "w": 6
        },
        {
         "from": "B",
         "to": "C",
         "w": 2
        },
        {
         "from": "B",
         "to": "D",
         "w": 4
        },
        {
         "from": "C",
         "to": "D",
         "w": 1
        },
        {
         "from": "D",
         "to": "G",
         "w": 3
        },
        {
         "from": "E",
         "to": "G",
         "w": 2
        }
       ]
      },
      "path": [
       "S",
       "B",
       "C",
       "D",
       "G"
      ],
      "caption": null
     },
     {
      "t": "p",
      "text": "Nếu nhiều nút có cùng giá trị đánh giá, ưu tiên nút đứng trước theo thứ tự bảng chữ cái."
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.75 điểm)</b> Thực hiện Greedy Best-First Search (f(n) = h(n)). Trình bày các bước (OPEN, CLOSED), cho biết đường đi và chi phí.",
       "<b>(0.75 điểm)</b> Thực hiện A* (f(n) = g(n) + h(n)). Trình bày các bước (OPEN, CLOSED), cho biết đường đi và chi phí.",
       "<b>(0.5 điểm)</b> So sánh kết quả hai thuật toán; kiểm tra h có admissible không và giải thích vì sao Greedy không đảm bảo tối ưu."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) Greedy Best-First Search",
      "points": "0.75",
      "blocks": [
       {
        "t": "formula",
        "text": "f(n) = h(n) — chỉ nhìn ước lượng đến đích, bỏ qua chi phí đã đi."
       },
       {
        "t": "table",
        "columns": [
         "Bước",
         "Nút lấy ra (h nhỏ nhất)",
         "Sinh nút con: h",
         "OPEN sau bước — n(h)",
         "CLOSED"
        ],
        "rows": [
         [
          "0",
          "—",
          "Khởi tạo: h(S) = 6",
          "S(6)",
          "∅"
         ],
         [
          "1",
          "S (h = 6)",
          "A: h = 2; B: h = 5",
          "A(2), B(5)",
          "{S}"
         ],
         [
          "2",
          "A (h = 2)",
          "E: h = 1",
          "E(1), B(5)",
          "{S, A}"
         ],
         [
          "3",
          "E (h = 1)",
          "G: h = 0",
          "G(0), B(5)",
          "{S, A, E}"
         ],
         [
          "4",
          "G (h = 0)",
          "G là đích ⇒ DỪNG",
          "B(5)",
          "{S, A, E, G}"
         ]
        ],
        "highlight": [
         4
        ]
       },
       {
        "t": "answer",
        "text": "Greedy: đường đi <b>S → A → E → G</b>, chi phí <b>3 + 6 + 2 = 11</b>."
       }
      ]
     },
     {
      "t": "part",
      "label": "b) A*",
      "points": "0.75",
      "blocks": [
       {
        "t": "formula",
        "text": "f(n) = g(n) + h(n)."
       },
       {
        "t": "table",
        "columns": [
         "Bước",
         "Nút lấy ra (f nhỏ nhất)",
         "Sinh nút con: g, h, f",
         "OPEN sau bước — n(g, h, f)",
         "CLOSED"
        ],
        "rows": [
         [
          "0",
          "—",
          "Khởi tạo: g(S) = 0, h(S) = 6, f(S) = 6",
          "S(0, 6, 6)",
          "∅"
         ],
         [
          "1",
          "S (f = 6)",
          "A: g = 0 + 3 = 3, h = 2, f = 5; B: g = 0 + 2 = 2, h = 5, f = 7",
          "A(3, 2, 5), B(2, 5, 7)",
          "{S}"
         ],
         [
          "2",
          "A (f = 5)",
          "E: g = 3 + 6 = 9, h = 1, f = 10",
          "B(2, 5, 7), E(9, 1, 10)",
          "{S, A}"
         ],
         [
          "3",
          "B (f = 7)",
          "C: g = 2 + 2 = 4, h = 4, f = 8; D: g = 2 + 4 = 6, h = 3, f = 9",
          "C(4, 4, 8), D(6, 3, 9), E(9, 1, 10)",
          "{S, A, B}"
         ],
         [
          "4",
          "C (f = 8)",
          "D: g = 4 + 1 = 5, h = 3, f = 8 (nhỏ hơn g cũ = 6 ⇒ CẬP NHẬT)",
          "D(5, 3, 8), E(9, 1, 10)",
          "{S, A, B, C}"
         ],
         [
          "5",
          "D (f = 8)",
          "G: g = 5 + 3 = 8, h = 0, f = 8",
          "G(8, 0, 8), E(9, 1, 10)",
          "{S, A, B, C, D}"
         ],
         [
          "6",
          "G (f = 8)",
          "G là đích ⇒ DỪNG",
          "E(9, 1, 10)",
          "{S, A, B, C, D, G}"
         ]
        ],
        "highlight": [
         6
        ]
       },
       {
        "t": "answer",
        "text": "A*: đường đi <b>S → B → C → D → G</b>, chi phí <b>2 + 2 + 1 + 3 = 8</b>."
       }
      ]
     },
     {
      "t": "part",
      "label": "c) So sánh & nhận xét",
      "points": "0.5",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Kiểm tra các đường đi từ S đến G",
         "Chi phí"
        ],
        "rows": [
         [
          "S → B → C → D → G",
          "2 + 2 + 1 + 3 = 8"
         ],
         [
          "S → B → D → G",
          "2 + 4 + 3 = 9"
         ],
         [
          "S → A → E → G",
          "3 + 6 + 2 = 11"
         ]
        ],
        "highlight": [
         0
        ]
       },
       {
        "t": "table",
        "columns": [
         "Đỉnh",
         "h(n)",
         "h*(n) — chi phí thật nhỏ nhất đến G",
         "h(n) ≤ h*(n)?"
        ],
        "rows": [
         [
          "S",
          "6",
          "8",
          "✔"
         ],
         [
          "A",
          "2",
          "8",
          "✔"
         ],
         [
          "B",
          "5",
          "6",
          "✔"
         ],
         [
          "C",
          "4",
          "4",
          "✔"
         ],
         [
          "D",
          "3",
          "3",
          "✔"
         ],
         [
          "E",
          "1",
          "2",
          "✔"
         ],
         [
          "G",
          "0",
          "0",
          "✔"
         ]
        ],
        "highlight": []
       },
       {
        "t": "list",
        "items": [
         "Greedy cho chi phí 11, A* cho chi phí 8 (nhỏ nhất) ⇒ A* tối ưu, Greedy KHÔNG tối ưu ở đồ thị này.",
         "h admissible (h(n) ≤ h*(n) với mọi n) ⇒ A* đảm bảo tối ưu.",
         "Greedy chỉ dùng h(n), bỏ qua g(n) — chi phí đã đi — nên bị \"hút\" về nút trông gần đích dù đường tới đó đắt."
        ]
       }
      ]
     }
    ]
   },
   {
    "no": 3,
    "topic": "Tìm kiếm cục bộ — Simulated Annealing",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "Xét bài toán <b>cực tiểu hóa</b> chi phí bằng Simulated Annealing. Trạng thái hiện tại S có E(S) = 8. Thuật toán sinh ra trạng thái lân cận S' có E(S') = 11 và trạng thái lân cận S'' có E(S'') = 6."
     },
     {
      "t": "p",
      "text": "Xác suất chấp nhận: P = 1 nếu ΔE ≤ 0; P = e^(−ΔE/T) nếu ΔE &gt; 0, với ΔE = E(mới) − E(S)."
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.75 điểm)</b> Tính xác suất chấp nhận S' khi nhiệt độ lần lượt là T = 6, T = 3 và T = 1.",
       "<b>(0.5 điểm)</b> Tại T = 3, số ngẫu nhiên r = 0.3: thuật toán có chấp nhận S' không? Xác suất chấp nhận S'' là bao nhiêu?",
       "<b>(0.25 điểm)</b> Giải thích vì sao Simulated Annealing có khả năng thoát khỏi cực tiểu cục bộ."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) Xác suất chấp nhận S'",
      "points": "0.75",
      "blocks": [
       {
        "t": "p",
        "text": "ΔE = E(S') − E(S) = 11 − 8 = 3 &gt; 0 ⇒ S' tệ hơn, P = e^(−ΔE/T)."
       },
       {
        "t": "table",
        "columns": [
         "T",
         "Công thức",
         "P(S')"
        ],
        "rows": [
         [
          "6",
          "e^(−3/6) = e^(−0.5)",
          "0.6065"
         ],
         [
          "3",
          "e^(−3/3) = e^(−1)",
          "0.3679"
         ],
         [
          "1",
          "e^(−3/1) = e^(−3)",
          "0.0498"
         ]
        ],
        "highlight": []
       }
      ]
     },
     {
      "t": "part",
      "label": "b) Quyết định tại T = 3",
      "points": "0.5",
      "blocks": [
       {
        "t": "list",
        "items": [
         "P(S') = e^(−1) ≈ 0.3679; r = 0.3 &lt; 0.3679 ⇒ <b>CHẤP NHẬN</b> S'.",
         "S'': ΔE = 6 − 8 = −2 ≤ 0 ⇒ P(S'') = 1 ⇒ luôn chấp nhận (trạng thái tốt hơn)."
        ]
       }
      ]
     },
     {
      "t": "part",
      "label": "c) Giải thích",
      "points": "0.25",
      "blocks": [
       {
        "t": "list",
        "items": [
         "Simulated Annealing cho phép đi tới trạng thái xấu hơn với xác suất e^(−ΔE/T) &gt; 0 ⇒ có thể \"leo ra\" khỏi thung lũng cực tiểu cục bộ.",
         "Nhiệt độ giảm dần (T: 6 → 3 → 1 làm P giảm 0.6065 → 0.3679 → 0.0498) ⇒ ban đầu khám phá rộng, về sau hội tụ."
        ]
       }
      ]
     }
    ]
   },
   {
    "no": 4,
    "topic": "CSP — Backtracking + Forward Checking",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "Cho CSP gồm 4 biến X, Y, Z, W với miền giá trị D(X) = {1, 2, 3}, D(Y) = {1, 2, 3}, D(Z) = {1, 2}, D(W) = {2, 3}."
     },
     {
      "t": "p",
      "text": "Các ràng buộc: X + Y = 4, X ≠ Z, Y ≠ Z, Y ≠ W, Z &lt; W."
     },
     {
      "t": "caption",
      "text": "Đồ thị ràng buộc:"
     },
     {
      "t": "graph",
      "graph": {
       "undirected": true,
       "nodes": [
        {
         "id": "X",
         "x": 90,
         "y": 60
        },
        {
         "id": "Y",
         "x": 300,
         "y": 60
        },
        {
         "id": "Z",
         "x": 90,
         "y": 200
        },
        {
         "id": "W",
         "x": 300,
         "y": 200
        }
       ],
       "edges": [
        {
         "from": "X",
         "to": "Y"
        },
        {
         "from": "X",
         "to": "Z"
        },
        {
         "from": "Y",
         "to": "Z"
        },
        {
         "from": "Y",
         "to": "W"
        },
        {
         "from": "Z",
         "to": "W"
        }
       ]
      },
      "path": [],
      "caption": null
     },
     {
      "t": "reqs",
      "items": [
       "<b>(1.5 điểm)</b> Trình bày quá trình chạy thuật toán Backtracking Search kết hợp Forward Checking để tìm một lời giải. Thứ tự chọn biến: X → Y → Z → W; giá trị được thử theo thứ tự trong miền (từ trái sang phải). Ghi rõ miền giá trị của các biến sau mỗi bước."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "Backtracking + Forward Checking",
      "points": "1.5",
      "blocks": [
       {
        "t": "formula",
        "text": "Forward Checking: mỗi khi gán một biến, xóa khỏi miền các biến CHƯA GÁN kề với nó những giá trị không còn thỏa ràng buộc; nếu có miền rỗng ⇒ phép gán thất bại ngay (thử giá trị khác hoặc quay lui)."
       },
       {
        "t": "table",
        "columns": [
         "Bước",
         "Hành động",
         "D(X)",
         "D(Y)",
         "D(Z)",
         "D(W)",
         "Ghi chú"
        ],
        "rows": [
         [
          "0",
          "Khởi tạo",
          "{1, 2, 3}",
          "{1, 2, 3}",
          "{1, 2}",
          "{2, 3}",
          "—"
         ],
         [
          "1",
          "Gán X = 1. FC: xóa 1, 2 khỏi D(Y); xóa 1 khỏi D(Z)",
          "= 1",
          "{3}",
          "{2}",
          "{2, 3}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "2",
          "Gán Y = 3. FC: xóa 3 khỏi D(W)",
          "= 1",
          "= 3",
          "{2}",
          "{2}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "3",
          "Gán Z = 2. FC: xóa 2 khỏi D(W)",
          "= 1",
          "= 3",
          "= 2",
          "∅",
          "D(W) = ∅ ⇒ thất bại, thử giá trị khác / quay lui"
         ],
         [
          "4",
          "Quay lui: bỏ phép gán Y = 3 (các biến sau đã thử hết giá trị)",
          "",
          "",
          "",
          "",
          "Thử giá trị tiếp theo của Y"
         ],
         [
          "5",
          "Quay lui: bỏ phép gán X = 1 (các biến sau đã thử hết giá trị)",
          "",
          "",
          "",
          "",
          "Thử giá trị tiếp theo của X"
         ],
         [
          "6",
          "Gán X = 2. FC: xóa 1, 3 khỏi D(Y); xóa 2 khỏi D(Z)",
          "= 2",
          "{2}",
          "{1}",
          "{2, 3}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "7",
          "Gán Y = 2. FC: xóa 2 khỏi D(W)",
          "= 2",
          "= 2",
          "{1}",
          "{3}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "8",
          "Gán Z = 1. FC: không xóa giá trị nào",
          "= 2",
          "= 2",
          "= 1",
          "{3}",
          "Hợp lệ, tiếp tục"
         ],
         [
          "9",
          "Gán W = 3. FC: không xóa giá trị nào",
          "= 2",
          "= 2",
          "= 1",
          "= 3",
          "Đã gán đủ tất cả biến ⇒ DỪNG, tìm được lời giải"
         ]
        ],
        "highlight": [
         9
        ]
       },
       {
        "t": "answer",
        "text": "Lời giải: <b>X = 2, Y = 2, Z = 1, W = 3</b>."
       },
       {
        "t": "tip",
        "text": "Kiểm tra lại: X + Y = 4 (X = 2, Y = 2) ✔; Y ≠ Z (Y = 2, Z = 1) ✔; X ≠ Z (X = 2, Z = 1) ✔; Z &lt; W (Z = 1, W = 3) ✔; Y ≠ W (Y = 2, W = 3) ✔ ⇒ thỏa mãn mọi ràng buộc.",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 5,
    "topic": "Game đối kháng — Minimax & Alpha-Beta",
    "points": "1.5",
    "problem": [
     {
      "t": "p",
      "text": "Cho cây trò chơi 2 người chơi tổng bằng 0 (gốc A là MAX, tầng 2 là MIN) có cấu trúc như sau:"
     },
     {
      "t": "list",
      "items": [
       "Nút A (MAX) có các nút con: B, C, D.",
       "Nút B (MIN) có các nút lá: E = 5, F = 2, G = 7.",
       "Nút C (MIN) có các nút lá: H = 6, I = 8, J = 4.",
       "Nút D (MIN) có các nút lá: K = 1, L = 9, M = 3."
      ]
     },
     {
      "t": "tree",
      "tree": {
       "root": {
        "children": [
         {
          "children": [
           {
            "v": 5,
            "id": "E"
           },
           {
            "v": 2,
            "id": "F"
           },
           {
            "v": 7,
            "id": "G"
           }
          ],
          "id": "B"
         },
         {
          "children": [
           {
            "v": 6,
            "id": "H"
           },
           {
            "v": 8,
            "id": "I"
           },
           {
            "v": 4,
            "id": "J"
           }
          ],
          "id": "C"
         },
         {
          "children": [
           {
            "v": 1,
            "id": "K"
           },
           {
            "v": 9,
            "id": "L"
           },
           {
            "v": 3,
            "id": "M"
           }
          ],
          "id": "D"
         }
        ],
        "id": "A"
       },
       "caption": "Hình vẽ cây trò chơi của đề",
       "gap": 56,
       "blank": true
      }
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.75 điểm)</b> Tính giá trị Minimax tại tất cả các nút trong. Cho biết người chơi MAX sẽ chọn nước đi sang nút con nào.",
       "<b>(0.75 điểm)</b> Thực hiện thuật toán Alpha-Beta Pruning duyệt các nút từ trái sang phải. Trình bày các giá trị (α, β) được cập nhật tại từng bước. Cho biết các nút/nhánh bị cắt tỉa và giải thích điều kiện cắt tỉa."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) Minimax",
      "points": "0.75",
      "blocks": [
       {
        "t": "list",
        "items": [
         "B (MIN) = min(5, 2, 7) = 2",
         "C (MIN) = min(6, 8, 4) = 4",
         "D (MIN) = min(1, 9, 3) = 1",
         "A (MAX) = max(2, 4, 1) = 4"
        ]
       },
       {
        "t": "tree",
        "tree": {
         "root": {
          "children": [
           {
            "children": [
             {
              "v": 5,
              "id": "E"
             },
             {
              "v": 2,
              "id": "F"
             },
             {
              "v": 7,
              "id": "G"
             }
            ],
            "id": "B"
           },
           {
            "children": [
             {
              "v": 6,
              "id": "H"
             },
             {
              "v": 8,
              "id": "I"
             },
             {
              "v": 4,
              "id": "J"
             }
            ],
            "id": "C"
           },
           {
            "children": [
             {
              "v": 1,
              "id": "K"
             },
             {
              "v": 9,
              "id": "L"
             },
             {
              "v": 3,
              "id": "M"
             }
            ],
            "id": "D"
           }
          ],
          "id": "A"
         },
         "caption": "Giá trị Minimax",
         "gap": 56,
         "minimax": true
        }
       },
       {
        "t": "answer",
        "text": "Giá trị gốc A = <b>4</b> ⇒ MAX chọn nước đi sang <b>nút C</b>."
       }
      ]
     },
     {
      "t": "part",
      "label": "b) Alpha-Beta (trái → phải)",
      "points": "0.75",
      "blocks": [
       {
        "t": "formula",
        "text": "MAX cập nhật α = max(α, giá trị con); MIN cập nhật β = min(β, giá trị con); nếu α ≥ β ⇒ cắt các con còn lại. (α, β) được truyền từ cha xuống con."
       },
       {
        "t": "table",
        "columns": [
         "Bước",
         "Nút",
         "Cập nhật",
         "(α, β) tại nút"
        ],
        "rows": [
         [
          "1",
          "A (MAX)",
          "Khởi tạo",
          "(−∞, +∞)"
         ],
         [
          "2",
          "B (MIN)",
          "Nhận (α, β) từ nút cha",
          "(−∞, +∞)"
         ],
         [
          "3",
          "B",
          "Nhận lá E = 5: β = min(+∞, 5) = 5",
          "(−∞, 5)"
         ],
         [
          "4",
          "B",
          "Nhận lá F = 2: β = min(5, 2) = 2",
          "(−∞, 2)"
         ],
         [
          "5",
          "B",
          "Nhận lá G = 7: β = min(2, 7) = 2",
          "(−∞, 2)"
         ],
         [
          "6",
          "A",
          "Nhận B = 2: α = max(−∞, 2) = 2",
          "(2, +∞)"
         ],
         [
          "7",
          "C (MIN)",
          "Nhận (α, β) từ nút cha",
          "(2, +∞)"
         ],
         [
          "8",
          "C",
          "Nhận lá H = 6: β = min(+∞, 6) = 6",
          "(2, 6)"
         ],
         [
          "9",
          "C",
          "Nhận lá I = 8: β = min(6, 8) = 6",
          "(2, 6)"
         ],
         [
          "10",
          "C",
          "Nhận lá J = 4: β = min(6, 4) = 4",
          "(2, 4)"
         ],
         [
          "11",
          "A",
          "Nhận C = 4: α = max(2, 4) = 4",
          "(4, +∞)"
         ],
         [
          "12",
          "D (MIN)",
          "Nhận (α, β) từ nút cha",
          "(4, +∞)"
         ],
         [
          "13",
          "D",
          "Nhận lá K = 1: β = min(+∞, 1) = 1 ⇒ α = 4 ≥ β = 1 ⇒ CẮT L, M",
          "(4, 1)"
         ],
         [
          "14",
          "A",
          "Nhận D = 1: α = max(4, 1) = 4",
          "(4, +∞)"
         ]
        ],
        "highlight": [
         12
        ]
       },
       {
        "t": "tree",
        "tree": {
         "root": {
          "children": [
           {
            "children": [
             {
              "v": 5,
              "id": "E"
             },
             {
              "v": 2,
              "id": "F"
             },
             {
              "v": 7,
              "id": "G"
             }
            ],
            "id": "B"
           },
           {
            "children": [
             {
              "v": 6,
              "id": "H"
             },
             {
              "v": 8,
              "id": "I"
             },
             {
              "v": 4,
              "id": "J"
             }
            ],
            "id": "C"
           },
           {
            "children": [
             {
              "v": 1,
              "id": "K"
             },
             {
              "v": 9,
              "id": "L"
             },
             {
              "v": 3,
              "id": "M"
             }
            ],
            "id": "D"
           }
          ],
          "id": "A"
         },
         "caption": "Cây sau khi chạy Alpha-Beta",
         "gap": 56
        }
       },
       {
        "t": "answer",
        "text": "Các nút bị cắt tỉa: <b>L, M</b>. Giá trị gốc vẫn là A = 4, MAX chọn C — giống Minimax."
       },
       {
        "t": "tip",
        "text": "Điều kiện cắt tỉa: tại một nút, khi α ≥ β thì các con còn lại không thể làm thay đổi quyết định ở nút tổ tiên ⇒ bỏ qua. Tại nút MIN: β ≤ α nghĩa là MAX phía trên đã có lựa chọn tốt hơn; tại nút MAX: α ≥ β nghĩa là MIN phía trên đã có lựa chọn tốt hơn.",
        "warn": false
       }
      ]
     }
    ]
   },
   {
    "no": 6,
    "topic": "Học máy — Cây quyết định ID3 (Entropy & Information Gain)",
    "points": "2.0",
    "problem": [
     {
      "t": "p",
      "text": "Ứng dụng gia sư tiếng Anh có dữ liệu 8 học viên với các thuộc tính BàiTập (Đủ / Thiếu), ThờiGian (Nhiều / Ít) và nhãn KếtQuả (Đạt / Trượt):"
     },
     {
      "t": "table",
      "columns": [
       "STT",
       "BàiTập",
       "ThờiGian",
       "KếtQuả"
      ],
      "rows": [
       [
        "1",
        "Đủ",
        "Nhiều",
        "Đạt"
       ],
       [
        "2",
        "Đủ",
        "Ít",
        "Đạt"
       ],
       [
        "3",
        "Đủ",
        "Nhiều",
        "Đạt"
       ],
       [
        "4",
        "Thiếu",
        "Ít",
        "Đạt"
       ],
       [
        "5",
        "Đủ",
        "Ít",
        "Đạt"
       ],
       [
        "6",
        "Đủ",
        "Nhiều",
        "Trượt"
       ],
       [
        "7",
        "Thiếu",
        "Ít",
        "Trượt"
       ],
       [
        "8",
        "Thiếu",
        "Nhiều",
        "Trượt"
       ]
      ],
      "highlight": []
     },
     {
      "t": "reqs",
      "items": [
       "<b>(0.5 điểm)</b> Tính Entropy của tập dữ liệu theo thuộc tính phân lớp KếtQuả.",
       "<b>(1.25 điểm)</b> Tính Information Gain của từng thuộc tính BàiTập, ThờiGian.",
       "<b>(0.25 điểm)</b> Chọn thuộc tính làm nút gốc của cây quyết định theo thuật toán ID3. Giải thích."
      ]
     }
    ],
    "solution": [
     {
      "t": "part",
      "label": "a) Entropy của tập dữ liệu",
      "points": "0.5",
      "blocks": [
       {
        "t": "formula",
        "text": "Entropy(S) = − Σ p_i · log₂ p_i"
       },
       {
        "t": "p",
        "text": "Đạt: 5, Trượt: 3 (tổng 8 mẫu)."
       },
       {
        "t": "answer",
        "text": "Entropy(S) = −5/8·log₂(5/8) − 3/8·log₂(3/8) = 0.9544"
       }
      ]
     },
     {
      "t": "part",
      "label": "b) Information Gain",
      "points": "1.25",
      "blocks": [
       {
        "t": "formula",
        "text": "Gain(S, A) = Entropy(S) − Σ (|S_v| / |S|) · Entropy(S_v)"
       },
       {
        "t": "part",
        "label": "Thuộc tính BàiTập",
        "points": null,
        "blocks": [
         {
          "t": "list",
          "items": [
           "BàiTập = Đủ: 5 mẫu (Đạt: 4, Trượt: 1) ⇒ H = −4/5·log₂(4/5) − 1/5·log₂(1/5) = 0.7219",
           "BàiTập = Thiếu: 3 mẫu (Đạt: 1, Trượt: 2) ⇒ H = −1/3·log₂(1/3) − 2/3·log₂(2/3) = 0.9183",
           "Gain(BàiTập) = 0.9544 − (5/8·0.7219 + 3/8·0.9183) = 0.9544 − 0.7956 = <b>0.1589</b>"
          ]
         }
        ]
       },
       {
        "t": "part",
        "label": "Thuộc tính ThờiGian",
        "points": null,
        "blocks": [
         {
          "t": "list",
          "items": [
           "ThờiGian = Nhiều: 4 mẫu (Đạt: 2, Trượt: 2) ⇒ H = −2/4·log₂(2/4) − 2/4·log₂(2/4) = 1.0000",
           "ThờiGian = Ít: 4 mẫu (Đạt: 3, Trượt: 1) ⇒ H = −3/4·log₂(3/4) − 1/4·log₂(1/4) = 0.8113",
           "Gain(ThờiGian) = 0.9544 − (4/8·1.0000 + 4/8·0.8113) = 0.9544 − 0.9056 = <b>0.0488</b>"
          ]
         }
        ]
       }
      ]
     },
     {
      "t": "part",
      "label": "c) Chọn nút gốc",
      "points": "0.25",
      "blocks": [
       {
        "t": "table",
        "columns": [
         "Thuộc tính",
         "Information Gain"
        ],
        "rows": [
         [
          "BàiTập",
          "0.1589"
         ],
         [
          "ThờiGian",
          "0.0488"
         ]
        ],
        "highlight": [
         0
        ]
       },
       {
        "t": "answer",
        "text": "Gain(BàiTập) = 0.1589 lớn nhất ⇒ chọn <b>BàiTập</b> làm nút gốc (thuộc tính giảm độ hỗn loạn — Entropy — nhiều nhất)."
       },
       {
        "t": "tip",
        "text": "Nhớ: log₂(1) = 0; tập thuần nhất có Entropy = 0; tập chia đều 2 lớp (1:1) có Entropy = 1.",
        "warn": false
       }
      ]
     }
    ]
   }
  ]
 }
];
