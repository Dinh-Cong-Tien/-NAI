// Kiến thức sắp xếp THEO ĐỀ CƯƠNG giảng viên dặn.
// Mỗi ý trong đề cương gồm: các phần kiến thức lấy từ slide (refs: [mã chương, số mục]) + ví dụ vận dụng giải sẵn (examples).
// Mọi số liệu trong ví dụ đã được kiểm tra lại bằng code.

export const SYLLABUS_REQUIREMENT =
  'Nắm vững khái niệm, nguyên lý hoạt động, công thức tính toán và vận dụng các thuật toán để giải quyết bài tập cụ thể.';

export const SYLLABUS_TOPICS = [
  {
    id: 'agents',
    title: '1. Intelligent Agents',
    chapters: ['ch1-2'],
    items: [
      {
        title: 'Đặc tả môi trường nhiệm vụ theo mô hình PEAS',
        refs: [['ch1-2', 5], ['ch1-2', 8]]
      },
      {
        title: 'Phân loại và giải thích các đặc tính của môi trường tác tử (Task Environment)',
        refs: [['ch1-2', 6], ['ch1-2', 9]],
        examples: [
          {
            heading: 'Ví dụ vận dụng: Phân loại môi trường của tác tử "Taxi tự hành" (có giải thích)',
            table: {
              columns: ['Đặc tính', 'Kết luận', 'Giải thích'],
              rows: [
                ['Observable', 'Partially', 'Camera/radar không thấy hết (điểm mù, ý định của tài xế khác)'],
                ['Agents', 'Multi', 'Có xe khác, người đi bộ ảnh hưởng tới kết quả'],
                ['Deterministic', 'Stochastic', 'Không đoán chắc được hành vi xe khác, trơn trượt, hỏng hóc'],
                ['Episodic', 'Sequential', 'Quyết định đổi làn/tốc độ hiện tại ảnh hưởng các tình huống sau'],
                ['Static', 'Dynamic', 'Giao thông thay đổi cả khi tác tử đang suy nghĩ'],
                ['Discrete', 'Continuous', 'Vị trí, tốc độ, góc lái là đại lượng liên tục']
              ]
            }
          }
        ]
      }
    ],
    support: { title: 'Kiến thức nền liên quan', refs: [['ch1-2', 1], ['ch1-2', 2], ['ch1-2', 7], ['ch1-2', 3], ['ch1-2', 4]] }
  },
  {
    id: 'search',
    title: '2. Solving Problems by Searching',
    chapters: ['ch3'],
    items: [
      {
        title: 'Các thuật toán tìm kiếm: UCS, Greedy Best-First Search, A*',
        refs: [['ch3', 1], ['ch3', 4], ['ch3', 5], ['ch3', 6], ['ch3', 10]]
      },
      {
        title: 'So sánh các thuật toán tìm kiếm',
        refs: [['ch3', 9]]
      },
      {
        title: 'Áp dụng thuật toán tìm đường đi và xác định tổng chi phí trên đồ thị',
        refs: [['ch3', 7], ['ch3', 8]],
        examples: [
          {
            heading: 'Ví dụ vận dụng — Đồ thị có hướng, tìm đường từ S đến G',
            items: [
              'Cạnh (chi phí): S→A 2, S→B 5, A→B 2, A→C 3, B→D 6, B→G 9, C→D 2, C→G 7, D→G 3.',
              'Heuristic: h(S) = 7, h(A) = 5, h(B) = 3, h(C) = 4, h(D) = 3, h(G) = 0 (h admissible và consistent).',
              'Quy ước: chọn nút có giá trị nhỏ nhất trong Open; dừng khi LẤY RA G; X(g, cha).'
            ]
          },
          {
            heading: 'a) UCS — chọn theo g(n)',
            table: {
              columns: ['Bước', 'Mở rộng', 'Open sau khi mở rộng (g, cha)'],
              rows: [
                ['1', 'S (0)', 'A(2, S), B(5, S)'],
                ['2', 'A (2)', 'B(4, A) — cập nhật 5 → 4, C(5, A)'],
                ['3', 'B (4)', 'C(5, A), D(10, B), G(13, B)'],
                ['4', 'C (5)', 'D(7, C) — cập nhật 10 → 7, G(12, C) — cập nhật 13 → 12'],
                ['5', 'D (7)', 'G(10, D) — cập nhật 12 → 10'],
                ['6', 'G (10)', 'Lấy ra đích ⇒ dừng']
              ]
            },
            conclusion: 'Đường đi S → A → C → D → G, tổng chi phí = 2 + 3 + 2 + 3 = 10 (tối ưu).'
          },
          {
            heading: 'b) Greedy Best-First — chọn theo h(n)',
            table: {
              columns: ['Bước', 'Mở rộng', 'Open sau khi mở rộng (h)'],
              rows: [
                ['1', 'S (h = 7)', 'A(5), B(3)'],
                ['2', 'B (h = 3)', 'A(5), D(3), G(0)'],
                ['3', 'G (h = 0)', 'Lấy ra đích ⇒ dừng']
              ]
            },
            conclusion: 'Đường đi S → B → G, tổng chi phí = 5 + 9 = 14 ⇒ KHÔNG tối ưu (Greedy bỏ qua chi phí đã đi).'
          },
          {
            heading: 'c) A* — chọn theo f(n) = g(n) + h(n)',
            table: {
              columns: ['Bước', 'Mở rộng (f)', 'Open sau khi mở rộng: X(g + h = f)'],
              rows: [
                ['1', 'S (0 + 7 = 7)', 'A(2 + 5 = 7), B(5 + 3 = 8)'],
                ['2', 'A (7)', 'B(4 + 3 = 7) — cập nhật, C(5 + 4 = 9)'],
                ['3', 'B (7)', 'C(9), D(10 + 3 = 13), G(13 + 0 = 13)'],
                ['4', 'C (9)', 'D(7 + 3 = 10) — cập nhật, G(12 + 0 = 12) — cập nhật'],
                ['5', 'D (10)', 'G(10 + 0 = 10) — cập nhật'],
                ['6', 'G (10)', 'Lấy ra đích ⇒ dừng']
              ]
            },
            conclusion: 'Đường đi S → A → C → D → G, tổng chi phí = 10 (tối ưu, giống UCS). So sánh: UCS và A* tối ưu (chi phí 10); Greedy nhanh (3 bước) nhưng chi phí 14.'
          }
        ]
      }
    ],
    support: { title: 'Kiến thức nền liên quan', refs: [['ch3', 2], ['ch3', 3]] }
  },
  {
    id: 'local',
    title: '3. Search in Complex Environments',
    chapters: ['ch4', 'ch3a'],
    items: [
      {
        title: 'Hill-Climbing, Random-Restart Hill-Climbing',
        refs: [['ch4', 1], ['ch4', 2], ['ch4', 3], ['ch4', 9]],
        examples: [
          {
            heading: 'Ví dụ vận dụng — Cực đại hóa f(x), x ∈ {0, 1, ..., 7}, láng giềng của x là x − 1 và x + 1',
            table: {
              columns: ['x', '0', '1', '2', '3', '4', '5', '6', '7'],
              rows: [['f(x)', '1', '3', '5', '4', '2', '6', '9', '7']]
            },
            items: [
              'Lần 1 (bắt đầu x = 1, f = 3): láng giềng f(0) = 1, f(2) = 5 ⇒ đi tới x = 2 (f = 5). Láng giềng f(1) = 3, f(3) = 4 đều < 5 ⇒ DỪNG tại x = 2 — cực đại CỤC BỘ.',
              'Lần 2 — Random-restart (bắt đầu x = 4, f = 2): láng giềng f(3) = 4, f(5) = 6 ⇒ x = 5 (f = 6); láng giềng f(4) = 2, f(6) = 9 ⇒ x = 6 (f = 9); láng giềng f(5) = 6, f(7) = 7 < 9 ⇒ DỪNG tại x = 6.'
            ],
            conclusion: 'Random-restart giữ kết quả tốt nhất: x = 6, f = 9 — cực đại TOÀN CỤC.'
          }
        ]
      },
      {
        title: 'Simulated Annealing: xác suất chấp nhận trạng thái, vai trò của nhiệt độ',
        refs: [['ch4', 5], ['ch4', 10]],
        examples: [
          {
            heading: 'Ví dụ vận dụng — Bài toán cực tiểu, E(current) = 10, láng giềng ngẫu nhiên có E(next) = 13, T = 5',
            items: [
              'ΔE = E(next) − E(current) = 13 − 10 = 3 > 0 ⇒ bước đi xấu hơn.',
              'P = e^(−ΔE/T) = e^(−3/5) = e^(−0.6) ≈ 0.549.',
              'Nếu số ngẫu nhiên r = 0.42 < 0.549 ⇒ CHẤP NHẬN đi sang next; nếu r = 0.70 > 0.549 ⇒ TỪ CHỐI, giữ current.',
              'Lịch làm nguội Exponential T₀ = 100, α = 0.9: T₁ = 90, T₂ = 81, T₃ = 72.9 ⇒ cùng ΔE = 3 nhưng T giảm thì P giảm dần.'
            ]
          }
        ]
      },
      {
        title: 'Genetic Algorithm: Fitness, Roulette Wheel Selection, Crossover, Mutation',
        refs: [['ch3a', 1], ['ch3a', 2], ['ch3a', 3], ['ch3a', 4], ['ch3a', 5], ['ch4', 6]]
      },
      {
        title: 'Cực trị cục bộ và cực trị toàn cục',
        refs: [['ch4', 8], ['ch4', 4]]
      }
    ],
    support: { title: 'Kiến thức nền liên quan (tìm kiếm trong không gian liên tục)', refs: [['ch4', 7]] }
  },
  {
    id: 'csp',
    title: '4. Constraint Satisfaction Problems',
    chapters: ['ch5'],
    items: [
      {
        title: 'Đặc tả bài toán CSP: Variables, Domains, Constraints',
        refs: [['ch5', 1], ['ch5', 2]]
      },
      {
        title: 'Đồ thị ràng buộc (Constraint Graph)',
        refs: [['ch5', 8]]
      },
      {
        title: 'Backtracking Search, Forward Checking',
        refs: [['ch5', 4], ['ch5', 9]],
        examples: [
          {
            heading: 'Ví dụ vận dụng — Biến A, B, C ∈ {1, 2, 3}, D ∈ {2, 3}; ràng buộc A ≠ B, A ≠ C, B ≠ C, B ≠ D, C ≠ D. Gán theo thứ tự A, B, C, D, giá trị tăng dần, có Forward Checking',
            table: {
              columns: ['Bước', 'Phép gán', 'D(B)', 'D(C)', 'D(D)', 'Ghi chú'],
              rows: [
                ['1', 'A = 1', '{2, 3}', '{2, 3}', '{2, 3}', 'FC xóa 1 khỏi B, C'],
                ['2', 'B = 2', '—', '{3}', '{3}', 'FC xóa 2 khỏi C, D'],
                ['3', 'C = 3', '—', '—', '{ }', 'D rỗng ⇒ thất bại, C hết giá trị ⇒ quay lui về B'],
                ['4', 'B = 3', '—', '{2}', '{2}', 'FC xóa 3 khỏi C, D'],
                ['5', 'C = 2', '—', '—', '{ }', 'D rỗng ⇒ thất bại, B hết giá trị ⇒ quay lui về A'],
                ['6', 'A = 2', '{1, 3}', '{1, 3}', '{2, 3}', 'FC xóa 2 khỏi B, C'],
                ['7', 'B = 1', '—', '{3}', '{2, 3}', 'FC xóa 1 khỏi C (D không có 1)'],
                ['8', 'C = 3', '—', '—', '{2}', 'FC xóa 3 khỏi D'],
                ['9', 'D = 2', '—', '—', '—', 'Gán đầy đủ ⇒ lời giải']
              ]
            },
            conclusion: 'A = 2, B = 1, C = 3, D = 2 (kiểm tra: A≠B, A≠C, B≠C, B≠D, C≠D đều đúng).'
          }
        ]
      },
      {
        title: 'Arc Consistency, thuật toán AC-3',
        refs: [['ch5', 3], ['ch5', 10]]
      }
    ],
    support: {
      title: 'Kiến thức nền liên quan',
      refs: [['ch5', 5], ['ch5', 6], ['ch5', 7]]
    }
  },
  {
    id: 'games',
    title: '5. Adversarial Search and Games',
    chapters: ['ch6'],
    items: [
      {
        title: 'Thuật toán Minimax',
        refs: [['ch6', 1], ['ch6', 2], ['ch6', 5]]
      },
      {
        title: 'Thuật toán Alpha-Beta Pruning',
        refs: [['ch6', 4], ['ch6', 8]],
        examples: [
          {
            heading: 'Ví dụ vận dụng — Gốc MAX có 3 con MIN: B có lá (5, 9, 7), C có lá (4, 8, 10), D có lá (6, 3, 11)',
            items: ['Minimax: B = min(5, 9, 7) = 5; C = min(4, 8, 10) = 4; D = min(6, 3, 11) = 3 ⇒ Gốc = max(5, 4, 3) = 5.'],
            tree: {
              caption: 'Cây trò chơi sau khi chạy Alpha-Beta (duyệt từ trái sang phải)',
              root: { id: 'A', children: [{ id: 'B', children: [5, 9, 7] }, { id: 'C', children: [4, 8, 10] }, { id: 'D', children: [6, 3, 11] }] }
            },
            table: {
              columns: ['Nút', 'α, β khi vào', 'Các lá đã xét', 'Cập nhật', 'Cắt tỉa'],
              rows: [
                ['B (MIN)', 'α = −∞, β = +∞', '5, 9, 7', 'β = 5 ⇒ B = 5; gốc α = 5', 'Không'],
                ['C (MIN)', 'α = 5, β = +∞', '4', 'β = 4 ≤ α = 5', 'Cắt lá 8, 10 ⇒ C ≤ 4'],
                ['D (MIN)', 'α = 5, β = +∞', '6, 3', 'β = 6 rồi β = 3 ≤ α = 5', 'Cắt lá 11 ⇒ D ≤ 3']
              ]
            },
            conclusion: 'Giá trị gốc = 5 (bằng Minimax), MAX chọn nhánh B; cắt tỉa 3 lá: 8, 10, 11.'
          },
          {
            heading: 'Ví dụ vận dụng 2 — Cây 3 tầng MAX – MIN – MAX: cắt một lá và cắt cả một nhánh con',
            items: [
              'Đề: gốc A (MAX) có 2 con MIN là B, C; B có 2 con MAX là D (lá 3, 5) và E (lá 6, 9); C có 2 con MAX là F (lá 1, 2) và G (lá 0, −1). Duyệt từ trái sang phải.',
              'Quy tắc: nút MAX cập nhật α = max(α, v), nút MIN cập nhật β = min(β, v); α, β được truyền từ cha xuống con; khi α ≥ β thì cắt các con còn lại của nút đó.'
            ],
            tree: {
              caption: 'Cây 3 tầng sau khi chạy Alpha-Beta',
              gap: 66,
              root: {
                id: 'A',
                children: [
                  { id: 'B', children: [{ id: 'D', children: [3, 5] }, { id: 'E', children: [6, 9] }] },
                  { id: 'C', children: [{ id: 'F', children: [1, 2] }, { id: 'G', children: [0, -1] }] }
                ]
              }
            },
            table: {
              columns: ['Bước', 'Nút', 'α, β khi vào', 'Xử lý', 'Kết quả'],
              rows: [
                ['1', 'D (MAX)', 'α = −∞, β = +∞', 'Lá 3 ⇒ α = 3; lá 5 ⇒ α = 5', 'D = 5 ⇒ tại B: β = 5'],
                ['2', 'E (MAX)', 'α = −∞, β = 5', 'Lá 6 ⇒ α = 6 ≥ β = 5', 'Cắt lá 9 ⇒ E ≥ 6'],
                ['3', 'B (MIN)', '—', 'B = min(5, ≥ 6) = 5', 'Tại gốc A: α = 5'],
                ['4', 'F (MAX)', 'α = 5, β = +∞', 'Lá 1, lá 2 ⇒ F = 2 (α vẫn = 5)', 'Tại C: β = 2'],
                ['5', 'C (MIN)', 'α = 5, β = +∞', 'β = 2 ≤ α = 5', 'Cắt CẢ nhánh G (lá 0, −1) ⇒ C ≤ 2'],
                ['6', 'A (MAX)', '—', 'A = max(5, ≤ 2) = 5', 'MAX chọn nhánh B']
              ]
            },
            conclusion: 'Giá trị gốc = 5 (giống Minimax), nước đi tốt nhất A → B → D; cắt tỉa lá 9 và toàn bộ nhánh G (2 lá) — chỉ duyệt 5/8 lá.'
          }
        ]
      },
      {
        title: 'Monte Carlo Tree Search (MCTS): tính UCT và lựa chọn nút',
        refs: [['ch6', 6], ['ch6', 9], ['ch6', 7]]
      }
    ],
    support: { title: 'Kiến thức nền liên quan', refs: [['ch6', 3]] }
  },
  {
    id: 'ml',
    title: '6. Machine Learning',
    chapters: ['ch7'],
    items: [
      {
        title: 'Supervised Learning và Unsupervised Learning',
        refs: [['ch7', 1], ['ch7', 2], ['ch7', 9]]
      },
      {
        title: 'Linear Regression: phương pháp bình phương tối thiểu, MAE, MSE',
        refs: [['ch7', 3], ['ch7', 10], ['ch7', 6]]
      },
      {
        title: 'Classification: Naïve Bayes, Decision Tree (ID3): Entropy, Information Gain',
        refs: [['ch7', 4], ['ch7', 11], ['ch7', 5], ['ch7', 12]],
        examples: [
          {
            heading: 'Dữ liệu dùng chung cho 2 ví dụ (8 mẫu, nhãn "Đi chơi")',
            table: {
              columns: ['#', 'Trời', 'Gió', 'Đi chơi'],
              rows: [
                ['1', 'Nắng', 'Mạnh', 'Không'],
                ['2', 'Nắng', 'Nhẹ', 'Có'],
                ['3', 'Mưa', 'Mạnh', 'Không'],
                ['4', 'Nắng', 'Nhẹ', 'Có'],
                ['5', 'Mưa', 'Nhẹ', 'Có'],
                ['6', 'Mưa', 'Mạnh', 'Không'],
                ['7', 'Nắng', 'Mạnh', 'Có'],
                ['8', 'Mưa', 'Mạnh', 'Không']
              ]
            }
          },
          {
            heading: 'a) Naïve Bayes — dự đoán mẫu mới (Trời = Nắng, Gió = Mạnh)',
            items: [
              'Prior: P(Có) = 4/8 = 0.5; P(Không) = 4/8 = 0.5.',
              'Likelihood: P(Nắng|Có) = 3/4, P(Mạnh|Có) = 1/4; P(Nắng|Không) = 1/4, P(Mạnh|Không) = 4/4 = 1.',
              'Score(Có) = 0.5 × 3/4 × 1/4 = 0.09375; Score(Không) = 0.5 × 1/4 × 1 = 0.125.',
              'Chuẩn hóa: P(Không | X) = 0.125 / (0.125 + 0.09375) ≈ 0.571.'
            ],
            conclusion: 'Score(Không) > Score(Có) ⇒ dự đoán "Không".'
          },
          {
            heading: 'b) ID3 — chọn thuộc tính gốc',
            items: [
              'E(S) với 4 Có / 4 Không = 1.',
              'Trời: Nắng (3 Có, 1 Không) ⇒ E = 0.811; Mưa (1 Có, 3 Không) ⇒ E = 0.811. E(S, Trời) = 4/8 × 0.811 + 4/8 × 0.811 = 0.811 ⇒ IG(Trời) = 1 − 0.811 = 0.189.',
              'Gió: Nhẹ (3 Có, 0 Không) ⇒ E = 0; Mạnh (1 Có, 4 Không) ⇒ E = 0.722. E(S, Gió) = 3/8 × 0 + 5/8 × 0.722 = 0.451 ⇒ IG(Gió) = 1 − 0.451 = 0.549.',
              'Nhánh Gió = Nhẹ thuần nhất ⇒ lá "Có". Nhánh Gió = Mạnh (5 mẫu) tiếp tục tách theo Trời: Mưa ⇒ 3 Không (lá "Không"); Nắng ⇒ 1 Có, 1 Không, hết thuộc tính ⇒ gán nhãn đa số (hòa thì theo đa số của nút cha: "Không").'
            ],
            conclusion: 'IG(Gió) = 0.549 > IG(Trời) = 0.189 ⇒ chọn Gió làm nút gốc.'
          }
        ]
      },
      {
        title: 'K-Means: khoảng cách Euclidean, phân cụm và cập nhật tâm cụm',
        refs: [['ch7', 7], ['ch7', 13]]
      }
    ],
    support: { title: 'Kiến thức nền liên quan', refs: [['ch7', 8]] }
  }
];
