// TRỌNG TÂM CÔ DẶN — lấy từ video buổi ôn tập cuối kỳ (Google Meet, 05/12/2026):
//   • Thang điểm từng chương trong đề thi.
//   • Bài tập mẫu cô chiếu (file vd.pdf, 11 trang) — chép nguyên văn đề + hướng dẫn của cô.
//   • Bài nào cô KHÔNG ghi hướng dẫn thì có "Lời giải tham khảo" (đã tính lại bằng code).
// Mỗi bài mẫu gắn vào đúng ý đề cương: TEACHER_EXAMPLES[topicId][chỉ số ý] = [...]
// Cấu trúc 1 bài: { heading, blocks: [{ title?, items?, table?, tree? }], note?, conclusion? }

export const TOPIC_POINTS = {
  agents: 1.5,
  search: 2,
  local: 1.5,
  csp: 1.5,
  games: 1.5,
  ml: 2
};

export const TEACHER_NOTE =
  'Đề thi có 6 câu, trải từ chương 2 đến chương 7 (chương 1 Giới thiệu không thi). Điểm từng phần (tổng 10 điểm): Intelligent Agents 1.5đ · Solving Problems by Searching 2đ · Search in Complex Environments 1.5đ · CSP 1.5đ · Adversarial Search 1.5đ · Machine Learning 2đ. Mỗi phần có bài mẫu cô cho (đánh dấu "Bài mẫu cô cho") — đề thi sẽ ra dạng tương tự.';

// Lời cô dặn khi giảng (chép từ phần lời nói trong video)
export const TEACHER_FOCUS = {
  agents: [
    'Cho một tác tử (bài toán thực tế) ⇒ mô tả môi trường nhiệm vụ theo 4 thành phần PEAS: Performance, Environment, Actuators, Sensors.',
    'Phân loại xem môi trường của tác tử thuộc loại gì (quan sát được hết hay không, tĩnh hay động, đơn hay đa tác tử, tuần tự, ngẫu nhiên…) và giải thích theo chi tiết trong đề.'
  ],
  search: [
    'Quan trọng nhất là 3 thuật toán UCS, Greedy và A* — giống bài tập cô đã sửa ở lớp. Greedy và A* là 2 thuật toán dùng heuristic.',
    'Dạng bài: (1) trình bày thuật toán; (2) tìm đường đi từ điểm bắt đầu tới đích và tính tổng chi phí.',
    'Khi các nút có f bằng nhau: hôm trước cô nói ưu tiên theo thứ tự chữ cái (alphabet), nhưng đề có thể quy định khác, ví dụ ưu tiên h nhỏ hơn ⇒ đọc kỹ đề để chọn đúng.',
    'So sánh qua hàm đánh giá: A* có f = g + h; UCS có f = g; Greedy có f = h. Về tối ưu: UCS luôn tối ưu, A* tối ưu nếu heuristic thiết kế tốt (admissible/consistent), Greedy thì "hên xui" (không đảm bảo).'
  ],
  local: [
    'Tập trung 3 thuật toán: Leo đồi (Hill-Climbing), Mô phỏng luyện kim (Simulated Annealing), Giải thuật di truyền (GA).',
    'Leo đồi dễ kẹt ở cực trị cục bộ; Random-Restart khởi tạo ngẫu nhiên nhiều điểm bắt đầu để hy vọng tới được cực trị toàn cục.',
    'Simulated Annealing chấp nhận trạng thái xấu hơn theo xác suất: ΔE ≤ 0 thì P = 1, ΔE > 0 thì P = e^(−ΔE/T); nhiệt độ càng thấp thì xác suất chấp nhận trạng thái xấu càng nhỏ; dùng ngưỡng (số ngẫu nhiên r) để quyết định chấp nhận.',
    'GA gồm các bước: khởi tạo quần thể ngẫu nhiên → tính fitness (độ khỏe) → chọn lọc (Roulette Wheel: P_i = f_i/Σf_j) → lai ghép → đột biến. Mục đích: vượt qua cực trị cục bộ để tới cực trị toàn cục.'
  ],
  csp: [
    'Đặc tả bài toán = xác định 3 yếu tố: biến (Variables), miền giá trị (Domains), ràng buộc (Constraints).',
    'Mô tả biến và ràng buộc bằng đồ thị ràng buộc (ví dụ bài tô màu bản đồ).',
    'Áp dụng kỹ thuật tìm kiếm (Backtracking) và kiểm tra ràng buộc (Forward Checking, kiểm tra cung — AC-3) để giải.'
  ],
  games: [
    'Minimax để đưa ra nước đi tối ưu; Alpha-Beta để tối ưu cây trò chơi — cắt bỏ những nhánh không cần dùng.',
    'MCTS: tạo các nước đi giả định (mô phỏng) để xem nước nào tốt hơn thì theo; dùng công thức UCT với c = √2 (thường dùng √2).'
  ],
  ml: [
    'Phân biệt học có giám sát và học không giám sát.',
    'Hồi quy chủ yếu là hồi quy TUYẾN TÍNH: tìm θ_0, θ_1 bằng phương pháp bình phương tối thiểu (hàm mất mát MSE); đánh giá mô hình bằng MAE và MSE. Đề thường cho ít mẫu.',
    'Lưu ý của cô: θ_0, θ_1 tính trên TẬP HUẤN LUYỆN (s = số mẫu huấn luyện); MAE, MSE tính trên TẬP KIỂM TRA (m = số mẫu kiểm tra). VD 4 mẫu đầu huấn luyện ⇒ s = 4; 2 mẫu cuối kiểm tra ⇒ m = 2.',
    'Phân lớp: nắm công thức Naïve Bayes; cây quyết định: hiểu công thức Entropy (log cơ số 2) và Information Gain = Entropy trước khi chia − tổng có trọng số Entropy sau khi chia.',
    'K-Means: dùng khoảng cách Euclid để đo độ gần; gán mỗi điểm vào tâm gần nhất, tâm mới = trung bình cộng tọa độ các điểm trong cụm; lặp tới khi tâm không đổi — đề thường chỉ yêu cầu 1 vòng lặp.'
  ]
};

const GEN = 'Hướng dẫn của cô';
const REF = 'Lời giải tham khảo (cô không ghi hướng dẫn — đã tự giải và kiểm tra lại)';

export const TEACHER_EXAMPLES = {
  agents: {
    0: [
      {
        heading: 'Bài mẫu cô cho — PEAS: Hệ thống tưới cây thông minh',
        blocks: [
          {
            title: 'Đề',
            items: [
              'Một hệ thống tự động theo dõi độ ẩm đất, nhiệt độ và điều kiện thời tiết để điều chỉnh lượng nước tưới phù hợp.',
              'Đặc tả môi trường nhiệm vụ theo mô hình PEAS.'
            ]
          },
          {
            title: GEN,
            table: {
              columns: ['Thành phần', 'Nội dung'],
              rows: [
                ['Performance Measure', 'Đảm bảo độ ẩm phù hợp, tiết kiệm nước và điện'],
                ['Environment', 'Vườn cây, đất, nguồn nước, thời tiết'],
                ['Actuators', 'Máy bơm, van nước, hệ thống tưới'],
                ['Sensors', 'Cảm biến độ ẩm, nhiệt độ, lượng mưa']
              ]
            }
          }
        ]
      }
    ],
    1: [
      {
        heading: 'Bài mẫu cô cho — Phân loại môi trường: Robot vệ sinh tòa nhà',
        blocks: [
          {
            title: 'Đề',
            items: [
              'Robot sử dụng cảm biến có phạm vi giới hạn để di chuyển và làm sạch sàn. Trong quá trình hoạt động, con người và các vật thể có thể thay đổi vị trí.',
              'Xác định đặc tính của môi trường theo hai tiêu chí: Fully Observable hay Partially Observable? Static hay Dynamic?'
            ]
          },
          {
            title: GEN,
            items: [
              'Partially Observable: Robot không quan sát được toàn bộ môi trường.',
              'Dynamic: Môi trường có thể thay đổi trong khi robot đang xử lý thông tin.'
            ]
          }
        ]
      },
      {
        heading: 'Bài mẫu cô cho — Phân loại môi trường: Hệ thống quản lý giao thông thông minh',
        blocks: [
          {
            title: 'Đề',
            items: [
              'Nhiều bộ điều khiển đèn giao thông phối hợp với nhau tại các giao lộ. Quyết định điều chỉnh đèn tại một thời điểm ảnh hưởng đến tình trạng giao thông tiếp theo. Lưu lượng phương tiện có thể thay đổi khó dự đoán.',
              'Phân loại môi trường theo các tiêu chí Single-agent/Multi-agent, Episodic/Sequential và Deterministic/Stochastic.'
            ]
          },
          {
            title: GEN,
            items: [
              'Multi-agent: Nhiều tác tử cùng phối hợp điều khiển giao thông.',
              'Sequential: Quyết định hiện tại ảnh hưởng đến trạng thái tương lai.',
              'Stochastic: Kết quả hành động chịu ảnh hưởng của các yếu tố khó dự đoán.'
            ]
          }
        ],
        note: 'Cách trình bày cô dùng: mỗi tiêu chí ghi KẾT LUẬN + 1 câu GIẢI THÍCH bám vào chi tiết trong đề.'
      }
    ]
  },

  search: {
    0: [
      {
        heading: 'Bài mẫu cô cho — Câu a: Trình bày thuật toán A*',
        blocks: [
          {
            title: REF,
            items: [
              'Hàm đánh giá: f(n) = g(n) + h(n); g(n) = chi phí thực từ nút gốc tới n, h(n) = ước lượng chi phí từ n tới đích.',
              'Bước 1: Đưa nút bắt đầu S vào hàng đợi ưu tiên (frontier) với f(S) = h(S).',
              'Bước 2: Lấy ra nút n có f(n) NHỎ NHẤT (cùng f thì ưu tiên h nhỏ hơn — theo đề). Nếu n là đích ⇒ dừng, trả về đường đi.',
              'Bước 3: Mở rộng n: với mỗi nút con m, tính g(m) = g(n) + c(n, m), f(m) = g(m) + h(m); thêm m vào frontier (nếu m đã có với g lớn hơn thì cập nhật g nhỏ hơn).',
              'Bước 4: Lặp lại bước 2–3 cho tới khi gặp đích hoặc frontier rỗng (thất bại).',
              'Tính chất: A* tối ưu nếu h chấp nhận được (admissible: h(n) ≤ chi phí thật tới đích; với tìm kiếm trên đồ thị cần h nhất quán — consistent).'
            ]
          }
        ]
      }
    ],
    1: [
      {
        heading: 'Bài mẫu cô cho — So sánh A* với UCS và Greedy (hàm đánh giá, heuristic, tính tối ưu)',
        blocks: [
          {
            title: REF,
            table: {
              columns: ['Tiêu chí', 'UCS', 'Greedy Best-First', 'A*'],
              rows: [
                ['Hàm đánh giá', 'f(n) = g(n)', 'f(n) = h(n)', 'f(n) = g(n) + h(n)'],
                ['Dùng heuristic', 'Không', 'Có (chỉ dùng h)', 'Có (kết hợp g và h)'],
                ['Tối ưu', 'Có (chi phí cạnh > 0)', 'Không', 'Có, nếu h admissible / consistent'],
                ['Đầy đủ', 'Có', 'Không (có thể kẹt vòng lặp)', 'Có'],
                ['Đặc điểm', 'Mở rộng đều theo chi phí, chậm', 'Nhanh nhưng có thể chọn đường đắt', 'Cân bằng: vừa nhanh vừa tối ưu']
              ]
            }
          }
        ]
      }
    ],
    2: [
      {
        heading: 'Bài mẫu cô cho — Tìm đường từ S đến G (UCS, Greedy, A*) trên đồ thị có hướng',
        blocks: [
          {
            title: 'Đề',
            items: [
              'Cho đồ thị có hướng: S→A (2), S→B (5), A→C (3), B→C (2), B→D (4), C→G (2), D→G (5).',
              'Heuristic: h(S) = 6, h(A) = 4, h(B) = 2, h(C) = 1, h(D) = 3, h(G) = 0.',
              'a. Trình bày thuật toán A* (xem mục "Câu a" ở ý 2.1). b. Tìm đường đi từ S đến G. Nếu các nút có cùng f(n), ưu tiên nút có h(n) nhỏ hơn.'
            ],
            graph: {
              start: 'S',
              goal: 'G',
              nodes: [
                { id: 'S', h: 6, x: 60, y: 125 },
                { id: 'A', h: 4, x: 190, y: 50 },
                { id: 'B', h: 2, x: 190, y: 190 },
                { id: 'C', h: 1, x: 340, y: 50 },
                { id: 'D', h: 3, x: 340, y: 190 },
                { id: 'G', h: 0, x: 470, y: 125 }
              ],
              edges: [
                { from: 'S', to: 'A', w: 2 },
                { from: 'S', to: 'B', w: 5 },
                { from: 'A', to: 'C', w: 3 },
                { from: 'B', to: 'C', w: 2 },
                { from: 'B', to: 'D', w: 4 },
                { from: 'C', to: 'G', w: 2 },
                { from: 'D', to: 'G', w: 5 }
              ]
            }
          },
          {
            title: REF + ' — A*',
            table: {
              columns: ['Bước', 'Mở rộng', 'Sinh nút (g, h, f)', 'Frontier sau bước'],
              rows: [
                ['1', 'S (f = 0 + 6 = 6)', 'A: g = 2, f = 2 + 4 = 6; B: g = 5, f = 5 + 2 = 7', 'A(6), B(7)'],
                ['2', 'A (f = 6)', 'C: g = 2 + 3 = 5, f = 5 + 1 = 6', 'C(6), B(7)'],
                ['3', 'C (f = 6)', 'G: g = 5 + 2 = 7, f = 7 + 0 = 7', 'B(7, h = 2), G(7, h = 0)'],
                ['4', 'G (f = 7) — cùng f với B, chọn G vì h(G) = 0 < h(B) = 2', 'Gặp đích ⇒ dừng', '—']
              ]
            }
          },
          {
            title: 'So sánh với UCS và Greedy trên cùng đồ thị',
            items: [
              'UCS (chọn g nhỏ nhất): S(0) → A(2) → B(5), C(5) → C(5) sinh G(7); B(5) sinh D(9) → lấy G(7) ⇒ đường S → A → C → G, chi phí 7 (tối ưu).',
              'Greedy (chọn h nhỏ nhất): S → B (h = 2 < 4) → C (h = 1 < 3) → G ⇒ đường S → B → C → G, chi phí 5 + 2 + 2 = 9 (KHÔNG tối ưu).'
            ]
          }
        ],
        conclusion: 'A*: đường đi S → A → C → G, tổng chi phí 2 + 3 + 2 = 7 (tối ưu, giống UCS); Greedy cho S → B → C → G với chi phí 9.'
      }
    ]
  },

  local: {
    0: [
      {
        heading: 'Bài mẫu cô cho — Hill-Climbing 4-Queens, S = (1,3,2,4)',
        blocks: [
          {
            title: 'Đề',
            items: [
              'Cho bài toán 4-Queens với trạng thái S = (1,3,2,4), mỗi phần tử biểu diễn hàng của quân hậu tại cột tương ứng. Hàm đánh giá h(S) là số cặp quân hậu tấn công nhau.',
              'a. Tính h(S). b. Giữ nguyên các quân hậu tại cột 1, 3, 4; xác định vị trí hàng mới tốt nhất cho quân hậu tại cột 2.'
            ],
            queens: [1, 3, 2, 4]
          },
          {
            title: GEN,
            items: ['Các cặp quân hậu tấn công nhau ban đầu: (1,4), (2,3) (cùng đường chéo) ⇒ h(S) = 2.'],
            table: {
              columns: ['Hàng mới tại cột 2', 'Trạng thái', 'h'],
              rows: [
                ['1', '(1,1,2,4)', '3'],
                ['2', '(1,2,2,4)', '4'],
                ['4', '(1,4,2,4)', '2']
              ]
            }
          }
        ],
        note: 'Lưu ý: (1,4,2,4) có h = 2 BẰNG h(S) = 2 — không tốt hơn. Hill-Climbing chuẩn chỉ đi khi tốt hơn hẳn ⇒ S đang ở cực tiểu cục bộ/vùng bằng phẳng; nếu cho phép bước đi ngang (sideways move) thì mới chuyển sang (1,4,2,4).',
        conclusion: 'h(S) = 2; trạng thái lân cận tốt nhất trong các lựa chọn là (1,4,2,4), với h = 2.'
      },
      {
        heading: 'Bài mẫu cô cho — Hill-Climbing 4-Queens, S = (2,4,1,4)',
        blocks: [
          {
            title: 'Đề',
            items: [
              'Cho trạng thái 4-Queens S = (2,4,1,4).',
              'a. Tính số cặp quân hậu tấn công nhau. b. Thay đổi vị trí hàng của quân hậu tại cột 4 để cực tiểu hóa h(S).'
            ],
            queens: [2, 4, 1, 4]
          },
          {
            title: GEN,
            items: ['Ban đầu, hai quân hậu tại cột 2 và 4 nằm cùng hàng, do đó h(S) = 1.'],
            table: {
              columns: ['Hàng mới tại cột 4', 'Trạng thái', 'h'],
              rows: [
                ['1', '(2,4,1,1)', '1'],
                ['2', '(2,4,1,2)', '3'],
                ['3', '(2,4,1,3)', '0']
              ]
            }
          }
        ],
        conclusion: 'Chọn trạng thái S\' = (2,4,1,3), với h(S\') = 0 (lời giải của bài 4 hậu).'
      },
      {
        heading: 'Bài mẫu cô cho — Hill-Climbing và Random-Restart (bảng giá trị f)',
        blocks: [
          {
            title: 'Đề',
            items: [
              'Cho các trạng thái có giá trị f: S = 3, A = 7, B = 4, C = 5, D = 9, E = 15.',
              'Các cạnh vô hướng: (S,A), (S,B), (A,C), (B,D), (C,E), (D,E).',
              'a. Áp dụng Hill-Climbing từ S để cực đại hóa f. b. Giải thích cách Random-Restart Hill-Climbing khắc phục hạn chế.'
            ]
          },
          {
            title: GEN,
            items: [
              'Hill-Climbing đi theo S → A và dừng tại A(7), mặc dù E(15) là cực đại toàn cục.',
              'Random-Restart Hill-Climbing có thể khởi động lại từ B, sau đó đi theo B → D → E để tìm được lời giải tốt hơn.'
            ]
          }
        ],
        note: 'Giải thích thêm: từ S, láng giềng A(7) > B(4) ⇒ chọn A; láng giềng của A là S(3), C(5) đều nhỏ hơn 7 ⇒ dừng tại cực đại cục bộ A. Từ B(4): D(9) > S(3) ⇒ D; từ D: E(15) > 9 ⇒ E; E không còn láng giềng tốt hơn ⇒ cực đại toàn cục.'
      }
    ],
    1: [
      {
        heading: 'Bài mẫu cô cho — Simulated Annealing: E(S) = 10, E(S\') = 14, T = 4 và T = 2',
        blocks: [
          {
            title: 'Công thức cô dùng (bài toán CỰC TIỂU hóa)',
            items: ['P = 1 nếu ΔE ≤ 0; P = e^(−ΔE/T) nếu ΔE > 0, trong đó ΔE = E(S\') − E(S).']
          },
          {
            title: 'Đề',
            items: [
              'Cho trạng thái hiện tại có chi phí E(S) = 10, trạng thái lân cận có E(S\') = 14.',
              'a. Tính xác suất chấp nhận tại T = 4 và T = 2. b. Nhận xét ảnh hưởng của nhiệt độ.'
            ]
          },
          {
            title: GEN,
            items: [
              'ΔE = 14 − 10 = 4.',
              'Tại T = 4: P = e^(−4/4) = e^(−1) ≈ 0.3679.',
              'Tại T = 2: P = e^(−4/2) = e^(−2) ≈ 0.1353.',
              'Nhiệt độ càng thấp, xác suất chấp nhận trạng thái xấu hơn càng nhỏ.'
            ]
          }
        ],
        note: 'Trong tài liệu của cô dòng T = 2 ghi nhầm "e^(−1)"; đúng là e^(−4/2) = e^(−2) ≈ 0.1353 (con số 0.1353 của cô là đúng).'
      },
      {
        heading: 'Bài mẫu cô cho — Simulated Annealing: E(S) = 15, E(S₁) = 12, E(S₂) = 21, T = 3, r = 0.2',
        blocks: [
          {
            title: 'Đề',
            items: [
              'Cho E(S) = 15, E(S₁) = 12, E(S₂) = 21, nhiệt độ T = 3.',
              'a. Tính xác suất chấp nhận S₁ và S₂. b. Nếu S₂ được chọn và số ngẫu nhiên r = 0.2, thuật toán có chấp nhận không?'
            ]
          },
          {
            title: GEN,
            items: [
              'Với S₁: ΔE₁ = 12 − 15 = −3 ≤ 0. Do đó P₁ = 1 (luôn chấp nhận).',
              'Với S₂: ΔE₂ = 21 − 15 = 6 > 0. Do đó P₂ = e^(−6/3) = e^(−2) ≈ 0.1353.',
              'Vì r = 0.2 > 0.1353, không chấp nhận S₂.'
            ]
          }
        ],
        note: 'Quy tắc dùng số ngẫu nhiên: chấp nhận khi r < P (hoặc r ≤ P); r lớn hơn P thì từ chối.'
      }
    ],
    2: [
      {
        heading: 'Bài mẫu cô cho — GA: Crossover & Mutation, P1 = 101100, P2 = 011011',
        blocks: [
          {
            title: 'Đề',
            items: [
              'Cho hai cá thể cha mẹ: P1 = 101100, P2 = 011011. Hàm fitness là số bit 1.',
              'a. Lai ghép một điểm sau bit thứ ba. b. Đột biến đảo bit thứ hai của C1 và bit thứ năm của C2. c. Tính fitness và xác định cá thể tốt hơn.'
            ]
          },
          {
            title: GEN,
            items: ['Lai ghép sau bit 3: P1 = 101|100, P2 = 011|011 ⇒ C1 = 101 + 011 = 101011, C2 = 011 + 100 = 011100.'],
            table: {
              columns: ['Cá thể', 'Sau lai ghép', 'Sau đột biến', 'Fitness'],
              rows: [
                ['C1', '101011', '111011 (đảo bit 2: 0 → 1)', '5'],
                ['C2', '011100', '011110 (đảo bit 5: 0 → 1)', '4']
              ]
            }
          }
        ],
        conclusion: 'C1 là cá thể tốt hơn (fitness 5 > 4).'
      },
      {
        heading: 'Bài mẫu cô cho — GA: One-point Crossover sau bit 4, P1 = 110101, P2 = 001110',
        blocks: [
          {
            title: 'Đề',
            items: [
              'Cho P1 = 110101 và P2 = 001110. Hàm fitness là số bit 1.',
              'a. Thực hiện One-point Crossover sau bit thứ tư. b. Đảo bit thứ ba của C1 và bit thứ sáu của C2. c. Tính fitness sau đột biến.'
            ]
          },
          {
            title: GEN,
            items: ['Lai ghép sau bit 4: P1 = 1101|01, P2 = 0011|10 ⇒ C1 = 110110, C2 = 001101.'],
            table: {
              columns: ['Cá thể', 'Sau lai ghép', 'Sau đột biến', 'Fitness'],
              rows: [
                ['C1', '110110', '111110 (đảo bit 3: 0 → 1)', '5'],
                ['C2', '001101', '001100 (đảo bit 6: 1 → 0)', '2']
              ]
            }
          }
        ],
        conclusion: 'C1 có fitness lớn hơn nên tốt hơn. Mutation giúp duy trì sự đa dạng của quần thể và giảm nguy cơ hội tụ sớm.'
      },
      {
        heading: 'Bài mẫu cô cho — Roulette Wheel: quần thể A = 11001, B = 11110, C = 00100, D = 11111',
        blocks: [
          {
            title: 'Đề',
            items: ['Cho quần thể A = 11001, B = 11110, C = 00100, D = 11111. Hàm fitness là số bit 1. Tính fitness và xác suất lựa chọn từng cá thể.']
          },
          {
            title: GEN,
            items: ['Công thức: P_i = f_i / Σ_j f_j.', 'Tổng fitness: 3 + 4 + 1 + 5 = 13.'],
            table: {
              columns: ['Cá thể', 'Chuỗi', 'Fitness', 'Xác suất chọn'],
              rows: [
                ['A', '11001', '3', '3/13 ≈ 23.08%'],
                ['B', '11110', '4', '4/13 ≈ 30.77%'],
                ['C', '00100', '1', '1/13 ≈ 7.69%'],
                ['D', '11111', '5', '5/13 ≈ 38.46%']
              ]
            }
          }
        ]
      },
      {
        heading: 'Bài mẫu cô cho — Roulette Wheel với số ngẫu nhiên r = 0.65',
        blocks: [
          {
            title: 'Đề',
            items: [
              'Cho các cá thể A = 1010, B = 1110, C = 1000 và D = 1111. Hàm fitness là số bit 1.',
              'a. Tính xác suất lựa chọn từng cá thể. b. Xác định cá thể được chọn nếu số ngẫu nhiên r = 0.65, xét theo thứ tự A, B, C, D.'
            ]
          },
          {
            title: GEN,
            items: ['Tổng fitness: 2 + 3 + 1 + 4 = 10.'],
            table: {
              columns: ['Cá thể', 'Fitness', 'Xác suất', 'Xác suất tích lũy'],
              rows: [
                ['A', '2', '0.2', '0.2'],
                ['B', '3', '0.3', '0.5'],
                ['C', '1', '0.1', '0.6'],
                ['D', '4', '0.4', '1.0']
              ]
            }
          }
        ],
        conclusion: 'Vì 0.6 ≤ 0.65 < 1.0, chọn cá thể D.'
      }
    ],
    3: [
      {
        heading: 'Bài mẫu cô cho — Hill-Climbing và cực trị cục bộ (đồ thị lục giác)',
        blocks: [
          {
            title: 'Đề',
            items: [
              'Cho không gian trạng thái với mục tiêu cực đại hóa f: S (f = 2), A (f = 8), B (f = 5), C (f = 6), D (f = 9), E (f = 12).',
              'Các cạnh: S–A, S–B, A–C, B–D, C–E, D–E.',
              'a. Áp dụng Hill-Climbing bắt đầu từ S. b. Xác định cực đại cục bộ và cực đại toàn cục.'
            ]
          },
          {
            title: GEN,
            items: [
              'Từ S, chọn A vì f(A) = 8 > f(B) = 5.',
              'Tại A, không có trạng thái lân cận tốt hơn (S = 2, C = 6 đều < 8).',
              'Thuật toán dừng tại A.',
              'Cực đại cục bộ: A(8).',
              'Cực đại toàn cục: E(12).'
            ]
          }
        ],
        conclusion: 'Hill-Climbing dừng tại cực đại cục bộ A(8), không tới được cực đại toàn cục E(12) ⇒ đây là hạn chế cần Random-Restart / Simulated Annealing để khắc phục.'
      }
    ]
  },

  csp: {
    0: [
      {
        heading: 'Bài mẫu cô cho — Đặc tả CSP: Xếp lịch học',
        blocks: [
          {
            title: 'Đề',
            items: [
              'Bốn học phần A, B, C, D được bố trí vào ba ca học 1, 2, 3. Các cặp không được xếp cùng ca gồm (A,B), (A,C), (B,D), (C,D). Học phần A phải học ca 1.',
              'Đặc tả bài toán CSP.'
            ]
          },
          {
            title: GEN,
            items: [
              'Variables: X = {A, B, C, D}.',
              'Domains: D(A) = {1}; D(B) = D(C) = D(D) = {1, 2, 3}.',
              'Constraints: A ≠ B, A ≠ C, B ≠ D, C ≠ D.',
              'Một lời giải hợp lệ: (A, B, C, D) = (1, 2, 2, 1).'
            ]
          }
        ]
      }
    ],
    1: [
      {
        heading: 'Bài mẫu cô cho — Đặc tả CSP và vẽ đồ thị ràng buộc: Phân công công việc',
        blocks: [
          {
            title: 'Đề',
            items: [
              'Ba công việc A, B, C được phân công cho ba nhân viên X, Y, Z. Mỗi nhân viên chỉ thực hiện tối đa một công việc.',
              'Biết: D(A) = {X, Y}, D(B) = {Y, Z}, D(C) = {X, Z}. Đặc tả CSP và vẽ đồ thị ràng buộc.'
            ]
          },
          {
            title: GEN,
            items: [
              'Variables: {A, B, C}.',
              'Domains: như đề bài.',
              'Constraints: A ≠ B, B ≠ C, A ≠ C.',
              'Đồ thị ràng buộc: tam giác 3 nút A, B, C; 3 cạnh A–B, B–C, A–C, mỗi cạnh ghi "≠".',
              'Một lời giải: A = X, B = Y, C = Z.'
            ]
          }
        ]
      }
    ],
    2: [
      {
        heading: 'Bài mẫu cô cho — Backtracking Search: D(A) = D(B) = {1,2}, D(C) = {1}',
        blocks: [
          {
            title: 'Đề',
            items: [
              'Cho CSP gồm ba biến A, B, C: D(A) = D(B) = {1, 2}, D(C) = {1}. Các ràng buộc: A ≠ B, A ≠ C.',
              'Áp dụng Backtracking Search theo thứ tự biến A, B, C và giá trị tăng dần.'
            ]
          },
          {
            title: GEN,
            table: {
              columns: ['Bước', 'Phép gán', 'Kết quả'],
              rows: [
                ['1', 'A = 1', 'Hợp lệ'],
                ['2', 'B = 2', 'Hợp lệ'],
                ['3', 'C = 1', 'Vi phạm A ≠ C'],
                ['4', 'Quay lui, A = 2', 'Hợp lệ'],
                ['5', 'B = 1', 'Hợp lệ'],
                ['6', 'C = 1', 'Hợp lệ']
              ]
            }
          }
        ],
        conclusion: 'Lời giải: (A, B, C) = (2, 1, 1).'
      },
      {
        heading: 'Bài mẫu cô cho — Backtracking Search: giao việc cho nhân viên khác nhau',
        blocks: [
          {
            title: 'Đề',
            items: [
              'Cho ba công việc với miền giá trị: D(A) = {X, Y}, D(B) = {X, Z}, D(C) = {X}. Các công việc phải được giao cho những nhân viên khác nhau.',
              'Áp dụng Backtracking Search theo thứ tự A, B, C và X, Y, Z.'
            ]
          },
          {
            title: GEN,
            items: [
              'A = X, B = Z, C = X: xung đột.',
              'Quay lui và chọn A = Y.',
              'B = X, C = X: xung đột.',
              'Quay lui và chọn B = Z.',
              'C = X: hợp lệ.'
            ]
          }
        ],
        note: 'Chi tiết: với A = X thì B không được X ⇒ B = Z; C chỉ có X nhưng X đã giao cho A ⇒ xung đột, hết giá trị ⇒ quay lui về A.',
        conclusion: 'Lời giải: (A, B, C) = (Y, Z, X).'
      },
      {
        heading: 'Bài mẫu cô cho — Backtracking + Forward Checking: Tô màu bản đồ 4 vùng',
        blocks: [
          {
            title: 'Đề',
            items: [
              'Cho bốn vùng A, B, C, D với các cặp liền kề (A,B), (A,C), (B,C), (C,D), (B,D). Mỗi vùng có thể nhận một trong ba màu R, G, B.',
              'Áp dụng Backtracking kết hợp Forward Checking theo thứ tự biến A, B, C, D và màu R, G, B.'
            ]
          },
          {
            title: GEN,
            table: {
              columns: ['Phép gán', 'D(A)', 'D(B)', 'D(C)', 'D(D)'],
              rows: [
                ['Ban đầu', 'RGB', 'RGB', 'RGB', 'RGB'],
                ['A = R', 'R', 'GB', 'GB', 'RGB'],
                ['B = G', 'R', 'G', 'B', 'RB'],
                ['C = B', 'R', 'G', 'B', 'R'],
                ['D = R', 'R', 'G', 'B', 'R']
              ]
            }
          }
        ],
        note: 'Mỗi lần gán, xóa giá trị vừa gán khỏi miền của các láng giềng CHƯA gán (A kề B, C; B kề C, D; C kề D).',
        conclusion: 'Lời giải: (A, B, C, D) = (R, G, B, R).'
      },
      {
        heading: 'Bài mẫu cô cho — Backtracking + Forward Checking: D(A) = {1,2}, D(B) = {1,2,3}, D(C) = {1}',
        blocks: [
          {
            title: 'Đề',
            items: [
              'Cho ba biến A, B, C với D(A) = {1, 2}, D(B) = {1, 2, 3}, D(C) = {1}. Các ràng buộc: A ≠ B, A ≠ C, B ≠ C.',
              'Áp dụng Backtracking kết hợp Forward Checking.'
            ]
          },
          {
            title: GEN,
            table: {
              columns: ['Phép gán', 'D(A)', 'D(B)', 'D(C)'],
              rows: [
                ['A = 1', '1', '23', '∅'],
                ['Quay lui, A = 2', '2', '13', '1'],
                ['B = 1', '2', '1', '∅'],
                ['Quay lui, B = 3', '2', '3', '1'],
                ['C = 1', '2', '3', '1']
              ]
            }
          }
        ],
        conclusion: 'Lời giải: (A, B, C) = (2, 3, 1). Forward Checking giúp phát hiện sớm miền giá trị rỗng và thực hiện quay lui.'
      }
    ],
    3: [
      {
        heading: 'Bài mẫu cô cho — AC-3: A + 1 = B, B + 1 = C, miền {1,…,5}',
        blocks: [
          {
            title: 'Đề',
            items: [
              'Cho CSP gồm ba biến A, B, C: D(A) = D(B) = D(C) = {1, 2, 3, 4, 5}. Các ràng buộc: A + 1 = B, B + 1 = C.',
              'Áp dụng AC-3 với hàng đợi ban đầu (A,B), (B,A), (B,C), (C,B).'
            ]
          },
          {
            title: GEN + ' (các lần REVISE làm thay đổi miền)',
            items: ['Đồ thị ràng buộc: A —(A+1=B)— B —(B+1=C)— C.'],
            table: {
              columns: ['Cung', 'Cô ghi', 'Miền sau khi rút gọn (đầy đủ)', 'Lý do'],
              rows: [
                ['(A,B)', 'D(A) = 4', 'D(A) = {1, 2, 3, 4}', 'A = 5 cần B = 6 ∉ D(B)'],
                ['(B,A)', 'D(B) = 5', 'D(B) = {2, 3, 4, 5}', 'B = 1 cần A = 0 ∉ D(A)'],
                ['(B,C)', 'D(B) = 4', 'D(B) = {2, 3, 4}', 'B = 5 cần C = 6 ∉ D(C)'],
                ['(C,B)', 'D(C) = 5', 'D(C) = {3, 4, 5}', 'C = 1, 2 không có B tương ứng'],
                ['(A,B)', 'D(A) = 3', 'D(A) = {1, 2, 3}', 'D(B) đổi ⇒ kiểm tra lại; A = 4 cần B = 5 ∉ D(B)']
              ]
            }
          }
        ],
        note: 'Cô ghi gọn "D(A) = 4" nghĩa là giá trị lớn nhất còn lại của miền (miền là {1,…,4}); khi làm bài nên ghi cả tập hợp như cột "đầy đủ".',
        conclusion: 'Kết quả cuối cùng: D(A) = {1, 2, 3}, D(B) = {2, 3, 4}, D(C) = {3, 4, 5}.'
      },
      {
        heading: 'Bài mẫu cô cho — AC-3: X < Y, Y < Z, miền {1,2,3,4}',
        blocks: [
          {
            title: 'Đề',
            items: ['Cho CSP gồm ba biến X, Y, Z: D(X) = D(Y) = D(Z) = {1, 2, 3, 4}. Các ràng buộc: X < Y, Y < Z. Áp dụng AC-3 để rút gọn miền giá trị.']
          },
          {
            title: GEN,
            table: {
              columns: ['Cung', 'Cô ghi', 'Miền sau khi rút gọn (đầy đủ)', 'Lý do'],
              rows: [
                ['(X,Y)', 'D(X) = 3', 'D(X) = {1, 2, 3}', 'X = 4 không có Y > 4'],
                ['(Y,X)', 'D(Y) = 4', 'D(Y) = {2, 3, 4}', 'Y = 1 không có X < 1'],
                ['(Y,Z)', 'D(Y) = 3', 'D(Y) = {2, 3}', 'Y = 4 không có Z > 4'],
                ['(Z,Y)', 'D(Z) = 4', 'D(Z) = {3, 4}', 'Z = 1, 2 không có Y < Z'],
                ['(X,Y)', 'D(X) = 2', 'D(X) = {1, 2}', 'D(Y) đổi ⇒ kiểm tra lại; X = 3 không có Y > 3']
              ]
            }
          }
        ],
        conclusion: 'Kết quả: D(X) = {1, 2}, D(Y) = {2, 3}, D(Z) = {3, 4}. Mỗi giá trị còn lại đều có giá trị hỗ trợ tương ứng trên các cung ràng buộc.'
      }
    ]
  },

  games: {
    0: [
      {
        heading: 'Bài mẫu cô cho — Minimax: tính giá trị nút và nước đi tối ưu của MAX',
        blocks: [
          {
            title: 'Đề',
            items: ['Cho cây trò chơi: gốc A (MAX); B, C (MIN); D, E là con của B, F, G là con của C (MAX); lá từ trái sang phải: D(3, 6), E(8, 2), F(4, 1), G(9, 5). Tính giá trị các nút trung gian và xác định nước đi tối ưu của MAX.'],
            tree: {
              minimax: true,
              caption: 'Cây trò chơi của cô (giá trị Minimax)',
              root: {
                id: 'A',
                children: [
                  { id: 'B', children: [{ id: 'D', children: [3, 6] }, { id: 'E', children: [8, 2] }] },
                  { id: 'C', children: [{ id: 'F', children: [4, 1] }, { id: 'G', children: [9, 5] }] }
                ]
              }
            }
          },
          {
            title: GEN,
            items: [
              'D = max(3, 6) = 6, E = max(8, 2) = 8, F = max(4, 1) = 4, G = max(9, 5) = 9.',
              'B = min(6, 8) = 6, C = min(4, 9) = 4.',
              'A = max(6, 4) = 6.'
            ]
          }
        ],
        conclusion: 'A = 6 ⇒ MAX chọn nhánh B (đường A → B → D).'
      }
    ],
    1: [
      {
        heading: 'Bài mẫu cô cho — Alpha-Beta Pruning: xác định các nút bị cắt tỉa',
        blocks: [
          {
            title: 'Đề',
            items: ['Cho cây trò chơi: gốc A (MAX); B, C (MIN); D, E con của B, F, G con của C (MAX); lá từ trái sang phải: D(5, 7), E(9, 3), F(2, 4), G(8, 6). Áp dụng Alpha-Beta Pruning, xác định các nút bị cắt tỉa.'],
            tree: {
              caption: 'Cây trò chơi của cô sau khi chạy Alpha-Beta',
              root: {
                id: 'A',
                children: [
                  { id: 'B', children: [{ id: 'D', children: [5, 7] }, { id: 'E', children: [9, 3] }] },
                  { id: 'C', children: [{ id: 'F', children: [2, 4] }, { id: 'G', children: [8, 6] }] }
                ]
              }
            }
          },
          {
            title: GEN,
            items: [
              'D = max(5, 7) = 7, tại B có beta = 7.',
              'Tại E, xét lá 9: alpha = 9, beta = 7 ⇒ alpha ≥ beta. Cắt lá 3.',
              'B trả về giá trị 7, tại A có alpha = 7.',
              'Xét F = max(2, 4) = 4, tại C có beta = 4.',
              'Vì beta = 4 ≤ alpha = 7, cắt toàn bộ nhánh G.'
            ]
          }
        ],
        conclusion: 'A = 7, MAX chọn B. Các lá bị cắt: 3, 8, 6 (lá 3 của E và cả nhánh G).'
      }
    ],
    2: [
      {
        heading: 'Bài mẫu cô cho — MCTS: tính UCT (N = 40; X: n = 25, w = 15; Y: n = 15, w = 9)',
        blocks: [
          {
            title: 'Công thức cô dùng (hệ số khám phá c = √2)',
            items: ['UCT_i = w_i/n_i + √(2·ln N / n_i).']
          },
          {
            title: 'Đề',
            items: ['Một nút cha được duyệt N = 40 lần, có hai nút con X (n = 25, w = 15) và Y (n = 15, w = 9). Tính UCT và xác định nút được chọn trong giai đoạn Selection.']
          },
          {
            title: GEN,
            items: [
              'UCT_X = 15/25 + √(2·ln 40 / 25) = 0.6 + 0.5432 ≈ 1.1432.',
              'UCT_Y = 9/15 + √(2·ln 40 / 15) = 0.6 + 0.7013 ≈ 1.3013.'
            ]
          }
        ],
        conclusion: 'Vì UCT_Y > UCT_X nên chọn Y (cùng tỉ lệ thắng 0.6 nhưng Y được duyệt ít hơn ⇒ phần khám phá lớn hơn).'
      },
      {
        heading: 'Bài mẫu cô cho — MCTS: tính UCT (N = 60; A: n = 40, w = 30; B: n = 20, w = 10)',
        blocks: [
          {
            title: 'Đề',
            items: ['Một nút cha được duyệt N = 60 lần, có hai nút con A (n = 40, w = 30) và B (n = 20, w = 10). Tính UCT và xác định nút được chọn.']
          },
          {
            title: GEN,
            items: [
              'UCT_A = 30/40 + √(2·ln 60 / 40) = 0.75 + 0.4525 ≈ 1.2025.',
              'UCT_B = 10/20 + √(2·ln 60 / 20) = 0.5 + 0.6399 ≈ 1.1399.'
            ]
          }
        ],
        conclusion: 'Chọn nút A vì có giá trị UCT lớn hơn. UCT cân bằng giữa khai thác (Exploitation) và khám phá (Exploration).'
      }
    ]
  },

  ml: {
    1: [
      {
        heading: 'Bài mẫu cô cho — Hồi quy tuyến tính: thời gian học và điểm số (train 4 mẫu, test 2 mẫu)',
        blocks: [
          {
            title: 'Công thức cô dùng',
            items: [
              'Mô hình: ŷ = θ_0 + θ_1·x.',
              'θ_1 = Σ(x_i − x̄)(y_i − ȳ) / Σ(x_i − x̄)²; θ_0 = ȳ − θ_1·x̄; x̄ = (1/s)Σx_i, ȳ = (1/s)Σy_i (s là số mẫu huấn luyện).',
              'MAE = (1/m)Σ|y_i − ŷ_i|; MSE = (1/m)Σ(y_i − ŷ_i)².'
            ]
          },
          {
            title: 'Đề',
            items: ['Sử dụng 4 mẫu đầu làm tập huấn luyện và 2 mẫu cuối làm tập kiểm tra. a. Xây dựng mô hình hồi quy tuyến tính. b. Dự đoán hai mẫu kiểm tra. c. Tính MAE và MSE.'],
            table: {
              columns: ['Mẫu', 'Thời gian học (x)', 'Điểm số (y)'],
              rows: [
                ['1', '1', '3'],
                ['2', '2', '4'],
                ['3', '3', '6'],
                ['4', '4', '7'],
                ['5', '5', '9'],
                ['6', '6', '10']
              ]
            }
          },
          {
            title: 'Các bước tính (cô chỉ ghi kết quả — đây là phần tính chi tiết)',
            items: [
              'x̄ = (1 + 2 + 3 + 4)/4 = 2.5; ȳ = (3 + 4 + 6 + 7)/4 = 5.',
              'Σ(x_i − x̄)(y_i − ȳ) = (−1.5)(−2) + (−0.5)(−1) + (0.5)(1) + (1.5)(2) = 3 + 0.5 + 0.5 + 3 = 7.',
              'Σ(x_i − x̄)² = 2.25 + 0.25 + 0.25 + 2.25 = 5.',
              'θ_1 = 7/5 = 1.4; θ_0 = 5 − 1.4 × 2.5 = 1.5.'
            ]
          },
          {
            title: GEN,
            items: ['Mô hình: ŷ = 1.5 + 1.4x.'],
            table: {
              columns: ['x', 'y thực tế', 'Dự đoán', 'Sai số tuyệt đối'],
              rows: [
                ['5', '9', '1.5 + 1.4×5 = 8.5', '0.5'],
                ['6', '10', '1.5 + 1.4×6 = 9.9', '0.1']
              ]
            }
          }
        ],
        conclusion: 'MAE = (0.5 + 0.1)/2 = 0.3; MSE = (0.5² + 0.1²)/2 = (0.25 + 0.01)/2 = 0.13.'
      }
    ],
    2: [
      {
        heading: 'Bài mẫu cô cho — Naïve Bayes: dự đoán khách hàng mua hàng (Khuyến mãi = Có, Thành viên = Có)',
        blocks: [
          {
            title: 'Đề',
            items: ['Cho tập dữ liệu dự đoán khả năng khách hàng mua sản phẩm. Dự đoán khách hàng có mua hàng không khi Khuyến mãi = Có, Thành viên = Có.'],
            table: {
              columns: ['TT', 'Khuyến mãi', 'Thành viên', 'Mua hàng'],
              rows: [
                ['1', 'Có', 'Có', 'Có'],
                ['2', 'Có', 'Không', 'Có'],
                ['3', 'Không', 'Có', 'Có'],
                ['4', 'Có', 'Có', 'Có'],
                ['5', 'Không', 'Không', 'Không'],
                ['6', 'Không', 'Có', 'Không'],
                ['7', 'Có', 'Không', 'Không'],
                ['8', 'Không', 'Không', 'Không']
              ]
            }
          },
          {
            title: REF,
            items: [
              'Xác suất tiên nghiệm: P(Mua = Có) = 4/8 = 0.5; P(Mua = Không) = 4/8 = 0.5.',
              'Lớp Có (dòng 1–4): P(KM = Có | Có) = 3/4 (dòng 1, 2, 4); P(TV = Có | Có) = 3/4 (dòng 1, 3, 4).',
              'Lớp Không (dòng 5–8): P(KM = Có | Không) = 1/4 (dòng 7); P(TV = Có | Không) = 1/4 (dòng 6).',
              'Điểm lớp Có = 0.5 × 3/4 × 3/4 = 0.28125.',
              'Điểm lớp Không = 0.5 × 1/4 × 1/4 = 0.03125.',
              'Chuẩn hóa: P(Có | x) = 0.28125 / (0.28125 + 0.03125) = 0.9.'
            ]
          }
        ],
        conclusion: '0.28125 > 0.03125 ⇒ dự đoán khách hàng MUA HÀNG (Có), xác suất ≈ 90%.'
      },
      {
        heading: 'Bài mẫu cô cho — Decision Tree (ID3): chọn nút gốc cho dữ liệu kết quả học tập',
        blocks: [
          {
            title: 'Công thức cô dùng',
            items: [
              'Entropy(S) = −Σ_i p_i·log_2 p_i.',
              'Gain(S, A) = Entropy(S) − Σ_v (|S_v|/|S|)·Entropy(S_v).'
            ]
          },
          {
            title: 'Đề',
            items: ['Cho tập dữ liệu dự đoán kết quả học tập. Xác định thuộc tính phù hợp nhất để chọn làm nút gốc theo ID3.'],
            table: {
              columns: ['TT', 'Chăm học', 'Làm bài tập', 'Kết quả'],
              rows: [
                ['1', 'Có', 'Có', 'Đậu'],
                ['2', 'Có', 'Có', 'Đậu'],
                ['3', 'Có', 'Không', 'Đậu'],
                ['4', 'Có', 'Không', 'Đậu'],
                ['5', 'Không', 'Có', 'Đậu'],
                ['6', 'Không', 'Có', 'Rớt'],
                ['7', 'Không', 'Không', 'Rớt'],
                ['8', 'Không', 'Không', 'Rớt']
              ]
            }
          },
          {
            title: REF,
            items: [
              'Entropy(S): 5 Đậu, 3 Rớt ⇒ −(5/8)·log_2(5/8) − (3/8)·log_2(3/8) ≈ 0.954.',
              'Chăm học = Có (dòng 1–4): 4 Đậu, 0 Rớt ⇒ Entropy = 0. Chăm học = Không (dòng 5–8): 1 Đậu, 3 Rớt ⇒ Entropy ≈ 0.811.',
              'Gain(Chăm học) = 0.954 − (4/8)·0 − (4/8)·0.811 ≈ 0.954 − 0.406 = 0.549.',
              'Làm bài tập = Có (dòng 1, 2, 5, 6): 3 Đậu, 1 Rớt ⇒ Entropy ≈ 0.811. Làm bài tập = Không (dòng 3, 4, 7, 8): 2 Đậu, 2 Rớt ⇒ Entropy = 1.',
              'Gain(Làm bài tập) = 0.954 − (4/8)·0.811 − (4/8)·1 ≈ 0.954 − 0.906 = 0.049.'
            ]
          }
        ],
        conclusion: 'Gain(Chăm học) ≈ 0.549 > Gain(Làm bài tập) ≈ 0.049 ⇒ chọn "Chăm học" làm nút gốc.'
      },
      {
        heading: 'Bài mẫu cô cho — Decision Tree (ID3): dữ liệu mua sản phẩm (hai thuộc tính Gain bằng nhau)',
        blocks: [
          {
            title: 'Đề',
            items: ['Cho tập dữ liệu dự đoán mua sản phẩm. Tính Entropy và Information Gain của từng thuộc tính. Chọn nút gốc.'],
            table: {
              columns: ['TT', 'Giá thấp', 'Đánh giá tốt', 'Mua'],
              rows: [
                ['1', 'Có', 'Có', 'Có'],
                ['2', 'Có', 'Có', 'Có'],
                ['3', 'Có', 'Không', 'Không'],
                ['4', 'Có', 'Không', 'Có'],
                ['5', 'Không', 'Có', 'Có'],
                ['6', 'Không', 'Có', 'Không'],
                ['7', 'Không', 'Không', 'Không'],
                ['8', 'Không', 'Không', 'Không']
              ]
            }
          },
          {
            title: 'Tính chi tiết (cô chỉ ghi kết luận)',
            items: [
              'Entropy(S): 4 Có, 4 Không ⇒ Entropy = 1.',
              'Giá thấp = Có (dòng 1–4): 3 Có, 1 Không ⇒ 0.811; Giá thấp = Không (dòng 5–8): 1 Có, 3 Không ⇒ 0.811 ⇒ Gain(Giá thấp) = 1 − 0.811 = 0.189.',
              'Đánh giá tốt = Có (dòng 1, 2, 5, 6): 3 Có, 1 Không ⇒ 0.811; Đánh giá tốt = Không (dòng 3, 4, 7, 8): 1 Có, 3 Không ⇒ 0.811 ⇒ Gain(Đánh giá tốt) = 1 − 0.811 = 0.189.'
            ]
          },
          {
            title: GEN,
            items: ['Hai thuộc tính có Information Gain bằng nhau. Có thể chọn một trong hai làm nút gốc; nếu ưu tiên theo thứ tự thuộc tính thì chọn Giá thấp.']
          }
        ],
        conclusion: 'Gain(Giá thấp) = Gain(Đánh giá tốt) ≈ 0.189 ⇒ chọn Giá thấp làm nút gốc (ưu tiên theo thứ tự thuộc tính).'
      }
    ],
    3: [
      {
        heading: 'Bài mẫu cô cho — K-Means: 6 điểm, C1 = (1,1), C2 = (6,5)',
        blocks: [
          {
            title: 'Đề',
            items: ['Cho sáu điểm A(1,1), B(2,1), C(2,3), D(6,5), E(7,5), F(7,7). Sử dụng K-Means với K = 2, hai tâm cụm ban đầu C1 = (1,1), C2 = (6,5). a. Gán mỗi điểm vào cụm gần nhất. b. Tính tâm cụm mới sau một vòng lặp.']
          },
          {
            title: GEN + ' (khoảng cách Euclid d = √((x − x_C)² + (y − y_C)²))',
            table: {
              columns: ['Điểm', 'd(P, C1)', 'd(P, C2)', 'Cụm'],
              rows: [
                ['A(1,1)', '0.00', '6.40', '1'],
                ['B(2,1)', '1.00', '5.66', '1'],
                ['C(2,3)', '2.24', '4.47', '1'],
                ['D(6,5)', '6.40', '0.00', '2'],
                ['E(7,5)', '7.21', '1.00', '2'],
                ['F(7,7)', '8.49', '2.24', '2']
              ]
            }
          }
        ],
        conclusion: 'Cụm 1 = {A, B, C}, Cụm 2 = {D, E, F}. Tâm mới: C1\' = ((1+2+2)/3, (1+1+3)/3) = (1.67, 1.67); C2\' = ((6+7+7)/3, (5+5+7)/3) = (6.67, 5.67).'
      },
      {
        heading: 'Bài mẫu cô cho — K-Means: 6 khách hàng, C1 = (2,2), C2 = (7,6)',
        blocks: [
          {
            title: 'Đề',
            items: ['Cho sáu khách hàng với hai thuộc tính đã được đưa về cùng thang đo: A(1,2), B(2,2), C(3,3), D(6,6), E(7,6), F(8,7). Sử dụng K = 2, tâm cụm ban đầu C1 = (2,2), C2 = (7,6). Thực hiện một vòng lặp của K-Means.']
          },
          {
            title: GEN,
            table: {
              columns: ['Điểm', 'd(P, C1)', 'd(P, C2)', 'Cụm'],
              rows: [
                ['A(1,2)', '1.00', '7.21', '1'],
                ['B(2,2)', '0.00', '6.40', '1'],
                ['C(3,3)', '1.41', '5.00', '1'],
                ['D(6,6)', '5.66', '1.00', '2'],
                ['E(7,6)', '6.40', '0.00', '2'],
                ['F(8,7)', '7.81', '1.41', '2']
              ]
            }
          }
        ],
        conclusion: 'Cụm 1 = {A, B, C}, cụm 2 = {D, E, F}. Tâm mới: C1\' = ((1+2+3)/3, (2+2+3)/3) = (2, 2.33); C2\' = ((6+7+8)/3, (6+6+7)/3) = (7, 6.33).'
      }
    ]
  }
};
