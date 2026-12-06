export const SLIDE_CHAPTERS = [
  {
    id: 'ch1-2',
    code: 'AI.1,2',
    title: 'Nhập môn AI & Tác tử thông minh (AI Agents)',
    sourceFile: 'AI.1,2 -Introduction to AI - AI Agent [1-4].pdf (58 slides)',
    examWeight: 'Nền tảng',
    summary: 'Trình bày 4 hướng tiếp cận định nghĩa AI, tính hợp lý (Rationality), lịch sử phát triển (1943 đến nay), các lĩnh vực ứng dụng cốt lõi, cấu trúc tác tử (Agent = Architecture + Program), hàm tác tử, khung mô tả môi trường PEAS, các tính chất của môi trường và các loại chương trình tác tử.',
    keyPoints: [
      {
        heading: '1. 4 hướng tiếp cận định nghĩa AI',
        items: [
          'Bảng 2×2: hàng trên là SUY NGHĨ (Thinking), hàng dưới là HÀNH ĐỘNG (Acting); cột trái so với CON NGƯỜI, cột phải so với LÝ TRÍ (Rationally).',
          'Hướng tiếp cận chính của môn học: Act rationally — xây dựng Tác tử hợp lý (Rational Agent).',
          'AI có 2 vai trò chính: (1) Nghiên cứu phần trí tuệ liên quan đến con người; (2) Biểu diễn các hành động đó bằng máy tính.',
          'Định nghĩa AI tổng quát: AI là ngành nghiên cứu các ý tưởng giúp máy tính trở nên thông minh; AI là một phần của khoa học máy tính liên quan đến thiết kế các hệ thống máy tính thể hiện trí tuệ con người (Concise Oxford Dictionary).',
          'Các cách hiểu khác về AI: làm cho máy tính biết suy nghĩ; tự động hóa các hoạt động gắn với tư duy con người (ra quyết định, học…); nghệ thuật tạo máy thực hiện chức năng cần trí tuệ khi do người làm; ngành giải thích và mô phỏng hành vi thông minh bằng các quá trình tính toán; nhánh của khoa học máy tính về tự động hóa hành vi thông minh (Nilsson: hành vi thông minh trong các vật nhân tạo — artifacts).',
          'Nội dung các định nghĩa trích dẫn: Charniak & McDermott (1985) — nghiên cứu các năng lực trí tuệ (mental faculties) thông qua các mô hình tính toán; Winston (1992) — nghiên cứu các phép tính giúp có thể nhận thức (perceive), suy luận (reason) và hành động (act); Poole et al. (1998) — Trí tuệ tính toán (Computational Intelligence) là ngành nghiên cứu thiết kế các tác tử thông minh (intelligent agents).'
        ],
        table: {
          columns: ['Hướng tiếp cận', 'Ý tưởng', 'Đại diện (định nghĩa)'],
          rows: [
            [
              'Thinking Humanly — Suy nghĩ như người',
              'Khoa học nhận thức: mô phỏng cách con người suy nghĩ',
              'Haugeland (1985) "machines with minds"; Bellman (1978) tự động hóa ra quyết định, giải quyết vấn đề, học'
            ],
            [
              'Thinking Rationally — Suy nghĩ có lý trí',
              'Quy luật tư duy, logic',
              'Charniak & McDermott (1985); Winston (1992) tính toán giúp nhận thức, suy luận, hành động'
            ],
            [
              'Acting Humanly — Hành động như người',
              'Phép thử Turing; máy cần NLP, Biểu diễn tri thức, Suy luận tự động, Học máy',
              'Kurzweil (1990); Rich & Knight (1991) làm việc mà hiện con người làm tốt hơn'
            ],
            [
              'Acting Rationally — Hành động có lý trí',
              'Tác tử hợp lý: hành động để đạt kết quả tốt nhất (kỳ vọng)',
              'Poole et al. (1998) Computational Intelligence; Nilsson (1998)'
            ]
          ]
        }
      },
      {
        heading: '2. Tính hợp lý (Rational Decisions) — "Maximize Your Expected Utility"',
        items: [
          'Rational = đạt được tối đa các mục tiêu đã định trước. Tính hợp lý chỉ quan tâm QUYẾT ĐỊNH được đưa ra, không quan tâm quá trình suy nghĩ phía sau.',
          'Mục tiêu được biểu diễn bằng độ hữu dụng (utility) của kết quả. Hợp lý = tối đa hóa độ hữu dụng KỲ VỌNG.',
          'Maximize: xét hệ quả của hành động, bối cảnh, các tác tử khác. Utility: thế nào là hữu dụng. Expected: hợp lý không có nghĩa là luôn thành công mà là làm đúng "trung bình". Your: hữu dụng của ai?',
          'Bộ não người ra quyết định hợp lý rất tốt nhưng không hoàn hảo; không mô-đun hóa như phần mềm nên khó "dịch ngược". Bài học: trí nhớ và mô phỏng là chìa khóa của việc ra quyết định.',
          'Frame of AI (khung của AI): Representation (Biểu diễn) — Reasoning (Lập luận) — Learning (Học) — Interaction (Tương tác).',
          'Computational Rationality (Tính hợp lý tính toán): cách dùng thuật ngữ "rational" theo nghĩa kỹ thuật chặt chẽ — đạt tối đa mục tiêu định trước, biểu diễn qua utility của kết quả ⇒ dẫn tới bài toán Thiết kế tác tử hợp lý (Designing Rational Agents).',
          'Designing Rational Agents: tác tử là thực thể cảm nhận (perceives) và hành động (acts); tác tử hợp lý chọn hành động tối đa hóa độ hữu dụng (kỳ vọng); đặc điểm của cảm nhận (percepts), môi trường và không gian hành động (action space) quyết định kỹ thuật dùng để chọn hành động hợp lý.',
          'Tác tử hợp lý có thể được mô tả qua mục tiêu và chi phí (goal & cost): VD đạt mục tiêu với chi phí thấp nhất.',
          'Sơ đồ Frame of AI: với MỘT tác tử (One Agent) — Representation ở tâm, bao quanh bởi Learning và Reasoning; với NHIỀU tác tử (Multi-Agents) — các tác tử cùng tồn tại và tương tác với nhau trong môi trường (Environment) ⇒ thành phần Interaction.'
        ]
      },
      {
        heading: '3. Lịch sử AI',
        items: [
          '1940–1950 (Early days): 1943 McCulloch & Pitts — mô hình mạch Boolean của não; 1950 Turing — bài báo "Computing Machinery and Intelligence".',
          '1950–1970 (Excitement): Chương trình cờ đam của Samuel, Logic Theorist (Newell & Simon), Geometry Engine (Gelernter); 1956 Hội nghị Dartmouth — thuật ngữ "Artificial Intelligence" ra đời; 1965 Robinson — thuật toán suy luận logic đầy đủ (Resolution).',
          '1970–1990 (Knowledge-based): 1969–79 phát triển hệ dựa trên tri thức; 1980–88 ngành hệ chuyên gia bùng nổ; 1988–93 hệ chuyên gia sụp đổ → "AI Winter" (Mùa đông AI).',
          '1990– (Statistical approaches): Hồi sinh xác suất, tập trung vào sự bất định; tác tử và hệ thống học → "AI Spring".',
          '2000– nay: Tính toán với nơ-ron nhân tạo; hầu hết đột phá của AI dựa vào Học máy (Machine Learning) và Deep Learning.',
          '1990– (Statistical approaches) còn đặc trưng bởi sự gia tăng chung về chiều sâu kỹ thuật (general increase in technical depth); 2000– tính toán với nơ-ron nhân tạo, coi bộ não như một tập hợp các nơ-ron thật.',
          'Mốc lịch sử (timeline tiếng Việt): Alan Turing (1912–1954); 1941 máy tính đầu tiên; 1949 máy tính thương mại đầu tiên; 1956 Trí tuệ nhân tạo (TTNT) ra đời; 1958 ngôn ngữ LISP; sau đó ngôn ngữ PROLOG, hệ chuyên gia đầu tiên, Đề án máy tính thế hệ 5; 1997 hệ TTNT hạ vô địch cờ vua; các hướng mới: sự sống nhân tạo, AI phân tán, tác tử thông minh, Data mining, học máy thống kê, Web ngữ nghĩa, tin sinh học, mạng xã hội; 2005 Thách thức DARPA.',
          'Trí tuệ nhân tạo dựa vào học máy: AI = Cơ sở tri thức (knowledge base) + Động cơ suy diễn (inference engine) + Internet (dữ liệu); nhận định (Jordan & Mitchell, Science 2015): với nhiều ứng dụng, huấn luyện hệ thống bằng các ví dụ input-output mong muốn dễ hơn nhiều so với lập trình thủ công bằng cách dự đoán phản hồi cho mọi input ⇒ hầu hết đột phá AI dựa vào Machine Learning.',
          'Quá trình chuyển sang trí tuệ dựa trên dữ liệu (6 bước): (1) Muốn máy thông minh → (2) Đưa tri thức con người vào máy → (3) Thường thất bại → (4) Tri thức tường minh vs tri thức ngầm (Explicit vs Tacit knowledge) → (5) Tri thức hành động ẩn trong dữ liệu → (6) Trí tuệ dựa trên dữ liệu (Data-driven intelligence: Big data, Analytics, Decisions).',
          'First AI Summer (1950–1966), dựa trên thuật toán tìm kiếm (search algorithms): Logic Theorist (Newell, Simon, Shaw, 1956) chứng minh 38/52 định lý trong Principia Mathematica; chương trình cờ vua máy tính đầu tiên (Bernstein, 1957) thắng người chơi thiếu kinh nghiệm; SAINT — Symbolic Automatic INTegrator (Slagle, 1961) tính tích phân ký hiệu, giải 52/54 bài thi cuối kỳ năm nhất MIT.',
          'First AI Winter (1967–1977): báo cáo ALPAC (1966) — AI thất bại trong dịch máy Anh–Nga; báo cáo Lighthill (1973) — AI không giải quyết được bùng nổ tổ hợp (combinatorial explosion) trong bài toán thực tế; DARPA và National Research Council cắt tài trợ.',
          'Second AI Summer (1978–1987) — Expert Systems: biểu diễn tri thức chuyên gia dưới dạng luật "If [premises] then [conclusion]"; kiến trúc: Knowledge Base (tri thức lấy từ chuyên gia) — Inference Engine (động cơ suy diễn) — User Interface (người dùng không chuyên gửi Query, nhận Advice). Second AI Winter (1988–): hệ chuyên gia khó xây dựng & bảo trì cho miền phức tạp (không xử lý tốt bất định — uncertainty, không học được từ dữ liệu); các công ty sụp đổ vì không đạt được những hứa hẹn quá mức.',
          'Third AI Summer (2012–nay) — Deep Learning: ImageNet (Fei-Fei Li et al., 2009) — 14 triệu ảnh, ~20000 lớp, cuộc thi ILSVRC từ 2010; AlexNet (Krizhevsky, Sutskever, Hinton, 2012) thắng ILSVRC với cách biệt >10% ⇒ cách mạng thị giác máy tính, mở đầu deep learning; AlphaGo (DeepMind, 2016) thắng Lee Sedol 4/5 ván cờ vây; Transformer (Google, 2017) ⇒ cách mạng NLP, nền tảng GPT (Generative Pre-trained Transformer).',
          'AI Milestones: 1950 Turing Test (máy được coi là thông minh nếu đánh lừa được con người rằng nó là người); 1956 thuật ngữ AI ra đời (John McCarthy, đề xuất Dartmouth); 1957 Perceptron đầu tiên; 1965 chatbot ELIZA; 1st Winter (~1973–1980); 1986 Backpropagation; 2nd Winter (~1987–1993); 1997 Deep Blue thắng Kasparov, LSTM; 2006 Deep Belief Network; 2012 AlexNet; 2013 DeepMind; 2014 Generative AN (GAN); 2016 AlphaGo; 2017 Transformers ("Attention Is All You Need"); 2020 GPT-3, DALL-E; 2022 ChatGPT; 2024 EU AI Act; 2025 DeepSeek; tương lai: AGI, ASI, Singularity.',
          'Mốc năm trên timeline tiếng Việt: 1970 hệ chuyên gia đầu tiên; 1972 ngôn ngữ PROLOG; 1982 Đề án máy tính thế hệ 5.',
          'AI Milestones (bổ sung): 1920 robot đầu tiên (first ever robot); 1938 logic số (Digital Logic); 1948 điều khiển học (Cybernetics); 1957 chương trình AI đầu tiên (First AI program); 1965 robot công nghiệp đầu tiên (First Industrial Robot); 1980 WABOT-2; 1982 mạng Hopfield (Hopfield ANN); 1986 xử lý song song (Parallel Processing); 1989 mạng nơ-ron tích chập (Convolutional NN); 1994 RoboCup; 1999 Sony AIBO; 2000 robot Kismet; 2003–2005 DARPA Challenges; 2008 IBM Blue Brain; 2010 Apple Siri; 2015 TensorFlow; 2017 WaveNet; 2020 BERT LM, xe tự lái Tesla (Tesla Self drive); 2021 Quy định & Đạo đức AI (Regulation & Ethics); 2024 Sora (LVM).',
          'AI Milestones — chú thích: Backpropagation (1986) ⇒ mạng nhiều lớp (multi-layer networks) có thể học các ánh xạ phi tuyến (non-linear mappings), đóng góp lớn cho sự phát triển của ngành; ChatGPT (2022) trở thành ứng dụng tiêu dùng tăng trưởng nhanh nhất lịch sử chỉ sau 2 tháng; DALL-E (2020) tạo ảnh từ mô tả văn bản ⇒ cho thấy sức mạnh AI trong tác vụ đa phương thức (cross-modal) và sinh nội dung sáng tạo.',
          'AI Milestones (chú thích thêm): 1956 — Dartmouth Proposal là bài viết lần đầu tiên dùng định nghĩa/thuật ngữ AI; tương lai (+2025): AGI, ASI, Singularity, SuperHumans & Beyond.'
        ]
      },
      {
        heading: '4. Ứng dụng & các lĩnh vực chính của AI',
        items: [
          'Các chủ đề chính: Search (bao gồm Game Playing), Biểu diễn tri thức & Lập luận, Planning (Lập kế hoạch), Learning, Expert Systems, NLP, Tương tác với môi trường (Vision, Speech recognition, Robotics).',
          'Natural Language: Speech (ASR — nhận dạng tiếng nói, TTS — tổng hợp tiếng nói, Dialog systems — Siri); Language processing (hỏi đáp — IBM Watson thắng Jeopardy, dịch máy, tìm kiếm web, phân loại văn bản, lọc spam).',
          'Computer Vision (xe tự hành, nhận diện tuổi, nhận dạng mống mắt), Expert Systems (công cụ dự đoán & ra quyết định, Game agents), Robotics (một phần cơ khí, một phần AI — thực tế khó hơn mô phỏng rất nhiều).',
          'Các công nghệ lõi của AI xoay quanh Rational Agents: Machine Learning, Robots, Computer Vision, NLP, Human-AI Interaction.',
          'Các lĩnh vực của AI và sự phụ thuộc (Areas of AI): Search, Logic, Knowledge Representation, Machine Learning, Planning, NLP, Vision, Robotics, Expert Systems — các lĩnh vực ứng dụng (NLP, Vision, Robotics, Expert Systems) dựa trên các lĩnh vực nền tảng (Search, Logic, Biểu diễn tri thức, Học máy, Lập kế hoạch).',
          'Robotics — các công nghệ ứng dụng: phương tiện (Vehicles), cứu hộ (Rescue), hỗ trợ trong gia đình (Help in the home), nhiều loại tự động hóa; Computer Vision còn dùng cho xe tự hành thám hiểm (autonomous rovers).',
          'Vai trò các công nghệ lõi quanh Rational Agents [ra quyết định — decisions]: Machine Learning [học cách ra quyết định; đôi khi độc lập]; Robots [có thân thể vật lý — physically embodied]; Computer Vision, NLP, Human-AI Interaction; tất cả hướng tới "maximize your expected utility".',
          'Quiz "AI hiện nay làm được gì?": LÀM ĐƯỢC — chơi Jeopardy, thắng mọi người chơi cờ vua, thắng người giỏi nhất cờ vây, chơi tennis tạm được, gắp một cái cốc đặt lên kệ, mua hàng tạp hóa trên web, dịch tiếng Việt nói sang tiếng Anh nói theo thời gian thực; CHƯA CHẮC (?) — lái xe an toàn trên cao tốc, khám phá & chứng minh định lý toán mới; CHƯA LÀM ĐƯỢC — dỡ bất kỳ máy rửa bát trong bất kỳ nhà nào, lái xe an toàn trên phố đông (Telegraph Avenue), mua hàng ở chợ thật (Berkeley Bowl), phẫu thuật, phối hợp với người dỡ máy rửa bát, viết truyện cố ý gây cười.',
          'AI core technologies (các công nghệ lõi): Suy diễn và lập luận (inference, reasoning); Biểu diễn tri thức (knowledge representation); Hiểu ngôn ngữ tự nhiên (NLP); Nhận dạng và tổng hợp tiếng nói (speech recognition and synthesis); Thị giác máy (computer vision), xử lý ảnh (image processing); Đa tác tử (multi agents); Robot thông minh; Học máy (Machine learning); Khai phá dữ liệu (data mining). Vòng tròn quanh AI: Neural Networks, Planning, Robotics, Machine Learning, NLP, Perception, Knowledge, Cognitive System.',
          'Ví dụ AI trong đời sống: xe tự hành (autonomous car); robot giúp y tá vận chuyển đồ đến các phòng trong bệnh viện; drone tự bay quay video người dùng khi hoạt động ngoài trời; ngoài ra AI xuất hiện nhiều trong khoa học viễn tưởng (science fiction).'
        ]
      },
      {
        heading: '5. Tác tử (Agent), Hàm tác tử & Khung PEAS',
        items: [
          'Agent: Thực thể cảm nhận (perceives) môi trường qua Sensors (cảm biến) và tác động (acts) lên môi trường qua Actuators (bộ chấp hành). VD xe: Sensors = camera, lidar, đồng hồ tốc độ; Actuators = chân ga, vô lăng, phanh. VD website/chương trình: Sensors = input, Actuators = output.',
          'Agent function (Hàm tác tử): ánh xạ từ chuỗi cảm nhận (percept sequence) sang hành động. VD robot hút bụi 2 ô A, B: [A, Dirty] → Suck; [A, Clean] → Right; [B, Dirty] → Suck; [B, Clean] → Left.',
          'Agent program (Chương trình tác tử): cài đặt cụ thể của hàm tác tử, chạy trên Architecture (thiết bị tính toán có cảm biến & bộ chấp hành vật lý) ⇒ agent = architecture + program.',
          'Autonomous agent (Tác tử tự trị): dùng kinh nghiệm của chính nó thay vì chỉ dựa vào tri thức có sẵn do người thiết kế cài đặt.',
          'PEAS: Performance measure (tiêu chí đánh giá) — Environment (môi trường xung quanh) — Actuators (bộ phận hành động) — Sensors (bộ phận cảm biến).',
          'Quy tắc thiết kế: BƯỚC ĐẦU TIÊN luôn là xác định PEAS đầy đủ nhất có thể. VD Taxi — P: an toàn, nhanh, đúng luật, chuyến đi thoải mái, tối đa lợi nhuận, tối thiểu tác động tới người tham gia giao thông khác; E: đường sá, xe cộ khác, cảnh sát, người đi bộ, khách hàng, thời tiết; A: vô lăng, chân ga, phanh, xi-nhan, còi, màn hình, giọng nói (speech); S: camera, radar, đồng hồ tốc độ, GPS, cảm biến động cơ, gia tốc kế (accelerometer), micro (microphones), màn hình cảm ứng (touchscreen).',
          'Với website/chương trình: Actuators là output tác động lên môi trường, môi trường đó lại ảnh hưởng đến input ⇒ vòng lặp cảm nhận – hành động.',
          'Nhiệm vụ của AI: thiết kế chương trình tác tử (agent program) cài đặt hàm tác tử — ánh xạ từ cảm nhận (percepts) sang hành động; chương trình tác tử ánh xạ cảm nhận → hành động và cập nhật trạng thái bên trong (internal state).',
          'Bảng hàm tác tử robot hút bụi theo CHUỖI cảm nhận (percept sequence): [A, Clean] → Right; [A, Dirty] → Suck; [B, Clean] → Left; [B, Dirty] → Suck; [A, Clean], [A, Clean] → Right; [A, Clean], [A, Dirty] → Suck; [A, Clean], [A, Clean], [A, Clean] → Right; [A, Clean], [A, Clean], [A, Dirty] → Suck; … ⇒ bảng tra theo chuỗi cảm nhận dài vô hạn.',
          'Pseudo-code REFLEX-VACUUM-AGENT([location, status]) returns an action: if status = Dirty then return Suck; else if location = A then return Right; else if location = B then return Left ⇒ hàm tác tử của simple reflex agent trong môi trường hút bụi 2 ô.'
        ]
      },
      {
        heading: '6. Tính chất của môi trường (Task Environment Properties)',
        items: [
          'Fully observable (quan sát đầy đủ) vs Partially observable (quan sát một phần): cảm biến có thấy toàn bộ trạng thái liên quan hay không.',
          'Single-agent vs Multi-agent: một tác tử hay nhiều tác tử (cạnh tranh / hợp tác).',
          'Deterministic (tất định) vs Stochastic (ngẫu nhiên): trạng thái kế tiếp có được xác định hoàn toàn bởi trạng thái hiện tại + hành động hay không.',
          'Episodic (từng đoạn) vs Sequential (tuần tự): quyết định hiện tại có ảnh hưởng đến quyết định tương lai hay không.',
          'Static (tĩnh) vs Dynamic (động): môi trường có thay đổi trong lúc tác tử đang suy nghĩ hay không. Semi-dynamic: môi trường không đổi nhưng điểm hiệu năng thay đổi theo thời gian (cờ có đồng hồ).',
          'Discrete (rời rạc) vs Continuous (liên tục): trạng thái, thời gian, cảm nhận và hành động là hữu hạn/đếm được hay liên tục.',
          'Môi trường KHÓ NHẤT: Partially observable, Stochastic, Sequential, Dynamic, Continuous và Multi-agent (VD: Taxi tự hành).'
        ]
      },
      {
        heading: '7. Các loại chương trình tác tử (Agent Programs)',
        items: [
          'Có 4 loại tác tử cơ bản và tất cả đều có thể chuyển thành Learning agent.',
          'Simple Reflex Agent: a = f(p) — chọn hành động chỉ dựa trên cảm nhận HIỆN TẠI bằng luật if-then; rất nhanh; không cần bộ nhớ, bỏ qua lịch sử; không biết thước đo hiệu năng. Chuỗi tương tác: p_0, a_0, p_1, a_1, ... VD: robot hút bụi đơn giản.',
          'Model-based Reflex Agent: duy trì biến trạng thái (state) để theo dõi phần môi trường không quan sát được (có bộ nhớ), biết môi trường biến đổi thế nào qua hàm chuyển (transition function). Chuỗi: p_0, s_0, a_0, p_1, s_1, a_1, ... VD: robot hút bụi nhớ ô nào đã dọn.',
          'Goal-based Agent: có nhiệm vụ đạt trạng thái đích; 2 dạng con: Greedy/heuristic goal-seeking và Planning agent (dùng thuật toán tìm kiếm để lập chuỗi hành động). Thước đo hiệu năng: chi phí để đạt đích. VD: giải puzzle.',
          'Utility-based Agent: dùng hàm hữu dụng U(s) để chọn hành động tối đa hóa độ hữu dụng kỳ vọng khi có nhiều mục tiêu xung đột hoặc bất định.',
          'Learning Agent: Learning element (sửa đổi chương trình tác tử), Performance element (chọn hành động), Critic (đánh giá tác tử đang hoạt động tốt thế nào), Problem generator (sinh hành động để khám phá).',
          'Simple Reflex Agent: chỉ dùng tri thức cài sẵn (built-in knowledge) dưới dạng luật; tuy không biết thước đo hiệu năng nhưng các luật được thiết kế tốt vẫn có thể đạt hiệu năng tốt.',
          'Model-based Reflex Agent: trạng thái giúp các luật có nhiều thông tin hơn để ra quyết định tốt hơn; thước đo hiệu năng không được dùng trực tiếp trong luật nhưng có thể ảnh hưởng đến thiết kế luật và việc cập nhật trạng thái.',
          'Goal-based Agent: đạt trạng thái đích là xong (then it is done); Greedy/heuristic goal-seeking: chọn hành động KẾ TIẾP đưa tác tử tới gần đích hơn; chuỗi tương tác kết thúc bằng chi phí (cost); thuộc nhóm Planning/Search.',
          'Learning Agent: Learning element sửa đổi chương trình tác tử (reflex-based, goal-based hoặc utility-based) để cải thiện hiệu năng, bằng cách cập nhật cách Performance element chọn hành động dựa trên phản hồi của Critic ("tác tử đang hoạt động thế nào?").',
          'Tóm tắt hành vi: Reflex agents (simple / model-based) phản ứng ngay lập tức với cảm nhận; Goal-based agents hành động để đạt mục tiêu, có thể qua một chuỗi bước; Utility-based agents tối đa hóa hàm hữu dụng của chính chúng; Learning agents cải thiện hiệu năng nhờ học. Tên gọi khác của Model-based: Reflex agent with state/model.',
          'Pseudo-code SIMPLE-REFLEX-AGENT(percept) returns an action; persistent: rules (tập luật điều kiện–hành động, condition–action rules): state ← INTERPRET-INPUT(percept); rule ← RULE-MATCH(state, rules); action ← rule.ACTION; return action ⇒ hành động theo luật có điều kiện khớp trạng thái hiện tại do cảm nhận xác định. Sơ đồ: Sensors → "What the world is like now" → Condition-action rules → "What action I should do now" → Actuators.',
          'Pseudo-code MODEL-BASED-REFLEX-AGENT(percept) returns an action; persistent: state (quan niệm hiện tại về trạng thái thế giới), transition_model (trạng thái kế tiếp phụ thuộc trạng thái hiện tại và hành động thế nào), sensor_model (trạng thái thế giới phản ánh vào cảm nhận thế nào), rules, action (hành động gần nhất, ban đầu rỗng): state ← UPDATE-STATE(state, action, percept, transition_model, sensor_model); rule ← RULE-MATCH(state, rules); action ← rule.ACTION; return action.',
          'Model-based Reflex Agent — mô hình môi trường (Environment model): s\' = T(s, a) ("How the world evolves", "What my actions do"); chọn hành động a = f(p, s).',
          'Goal-based Agent — chọn hành động: a = argmin_{a_0∈A} [Σ_{t=0}^{T} c_t | s_T ∈ S^goal] — tổng chi phí của chuỗi hành động được lập kế hoạch dẫn tới trạng thái đích; sơ đồ thêm khối "What it will be like if I do action A" + Goals ⇒ Planning/Search; chuỗi tương tác p_0, s_0, a_0, p_1, s_1, a_1, …, s^goal kết thúc bằng cost.',
          'Utility-based Agent — chọn hành động: a = argmax_{a_0∈A} E[Σ_{t=0}^{∞} γ^t r_t | a_0] ⇒ hành vi hợp lý: Utility là phần thưởng tương lai có chiết khấu kỳ vọng (expected future discounted reward); sơ đồ thêm khối Utility "How happy I will be in such a state"; kỹ thuật: Markov decision processes, reinforcement learning; chuỗi tương tác p_0, s_0, a_0, p_1, s_1, a_1, … kèm reward.',
          'Sơ đồ Learning Agent: Performance standard (chuẩn hiệu năng) đưa vào Critic; Critic nhận Sensors, gửi feedback cho Learning element; Learning element gửi changes cho Performance element và nhận knowledge từ nó; Learning element đặt learning goals cho Problem generator (sinh hành động để khám phá); Performance element điều khiển Actuators.',
          'Tên tiếng Việt các loại tác tử: Simple reflex agent — tác tử phản xạ đơn giản; Model-based reflex agent — tác tử phản xạ dựa trên mô hình; Goal-based agent — tác tử dựa trên mục tiêu; Utility-based agent — tác tử dựa trên lợi ích; Learning agent — tác tử có khả năng học.',
          'Utility-based Agent: cũng duy trì biến trạng thái (state variable) để theo dõi phần môi trường hiện không quan sát được (có bộ nhớ); biết môi trường biến đổi theo thời gian và tác động của hành động (hàm chuyển — transition function) để cập nhật trạng thái; có nhiều thông tin hơn cho các luật ⇒ quyết định tốt hơn; VD: robot hút bụi nhớ những ô đã dọn.',
          'Model-based Reflex Agent (Figure 2.12): theo dõi trạng thái hiện tại của thế giới bằng mô hình bên trong (internal model), sau đó chọn hành động giống hệt simple reflex agent (khớp luật điều kiện–hành động).'
        ]
      },
      {
        heading: '8. Bảng PEAS cho các loại tác tử (dạng bài: "Đặc tả PEAS cho tác tử X")',
        items: [
          'Cách làm bài: kẻ bảng 4 cột P – E – A – S; mỗi ô liệt kê 3–5 ý CỤ THỂ cho đúng tác tử đề cho. P là tiêu chí đo được (an toàn, chi phí, thời gian, độ chính xác…), E là những gì tác tử tương tác, A là thứ tác tử dùng để TÁC ĐỘNG, S là thứ tác tử dùng để CẢM NHẬN.',
          'Lỗi hay gặp: nhầm Actuators với Sensors (màn hình hiển thị là Actuator; bàn phím/camera là Sensor); ghi P chung chung ("tốt", "hiệu quả") thay vì tiêu chí đo được.',
          'PEAS taxi (bảng gốc) bổ sung: P còn có tối thiểu tác động tới người tham gia giao thông khác (minimize impact on other road users); E còn có cảnh sát (police), thời tiết; A còn có giọng nói (speech); S còn có gia tốc kế (accelerometer), micro (microphones), màn hình cảm ứng (touchscreen).',
          'PEAS bảng gốc các tác tử khác: Chẩn đoán y khoa — S: nhập triệu chứng & kết quả qua màn hình cảm ứng/giọng nói (touchscreen/voice entry); Ảnh vệ tinh — E: vệ tinh quỹ đạo, đường truyền xuống (downlink), thời tiết; P: phân loại đúng đối tượng, địa hình; S: camera số độ phân giải cao; Robot gắp linh kiện — S: camera, cảm biến xúc giác (tactile) và góc khớp; Bộ điều khiển lọc dầu — A: van, bơm, bộ gia nhiệt, máy khuấy (stirrers), màn hình; S: nhiệt độ, áp suất, lưu lượng (flow), hóa chất; Gia sư tiếng Anh — A: hiển thị bài tập, phản hồi, giọng nói (speech); S: bàn phím, giọng nói (voice).'
        ],
        table: {
          columns: ['Tác tử', 'P — Performance', 'E — Environment', 'A — Actuators', 'S — Sensors'],
          rows: [
            [
              'Taxi tự hành',
              'An toàn, nhanh, đúng luật, êm ái, tối đa lợi nhuận',
              'Đường sá, xe cộ khác, người đi bộ, khách hàng, thời tiết',
              'Vô lăng, chân ga, phanh, xi-nhan, còi, màn hình',
              'Camera, radar, đồng hồ tốc độ, GPS, cảm biến động cơ, gia tốc kế, micro, màn hình cảm ứng'
            ],
            [
              'Hệ chẩn đoán y khoa',
              'Bệnh nhân khỏe, giảm chi phí, tránh kiện tụng',
              'Bệnh nhân, bệnh viện, nhân viên y tế',
              'Hiển thị câu hỏi, xét nghiệm, chẩn đoán, phác đồ điều trị',
              'Nhập triệu chứng và kết quả (findings) qua màn hình cảm ứng/giọng nói (touchscreen/voice entry)'
            ],
            [
              'Phân tích ảnh vệ tinh',
              'Phân loại đúng ảnh',
              'Đường truyền ảnh từ vệ tinh quay quanh Trái Đất',
              'Hiển thị kết quả phân loại cảnh',
              'Mảng điểm ảnh màu (camera)'
            ],
            [
              'Robot gắp linh kiện',
              'Tỷ lệ linh kiện xếp đúng thùng',
              'Băng chuyền có linh kiện, các thùng chứa',
              'Cánh tay khớp nối và bàn kẹp',
              'Camera, cảm biến góc khớp'
            ],
            [
              'Bộ điều khiển nhà máy lọc dầu',
              'Tối đa độ tinh khiết, sản lượng, an toàn',
              'Nhà máy lọc dầu, nguyên liệu, người vận hành',
              'Van, máy bơm, bộ gia nhiệt, màn hình',
              'Cảm biến nhiệt độ, áp suất, hóa chất'
            ],
            [
              'Gia sư tiếng Anh tương tác',
              'Tối đa điểm số của học viên',
              'Nhóm học viên, đơn vị kiểm tra',
              'Hiển thị bài tập, gợi ý, sửa lỗi',
              'Bàn phím nhập bài làm'
            ],
            [
              'Robot hút bụi',
              'Diện tích sạch, thời gian, mức tiêu thụ pin, không va chạm',
              'Phòng, sàn nhà, đồ đạc, bụi bẩn, người/vật nuôi',
              'Bánh xe, chổi, máy hút, âm báo',
              'Cảm biến bụi, cảm biến va chạm, cảm biến hồng ngoại/LiDAR, mức pin'
            ]
          ]
        }
      },
      {
        heading: '9. Phân loại môi trường cho các tác tử điển hình (dạng bài: "Xác định đặc tính môi trường")',
        items: [
          'Cách làm bài: với mỗi tác tử trả lời lần lượt 6 câu hỏi — (1) cảm biến thấy toàn bộ trạng thái chưa? (2) có tác tử khác ảnh hưởng điểm số không? (3) hành động có cho kết quả chắc chắn không? (4) quyết định hiện tại có ảnh hưởng về sau không? (5) môi trường có thay đổi khi tác tử đang suy nghĩ không? (6) trạng thái/thời gian/hành động là hữu hạn rời rạc hay liên tục? — và GIẢI THÍCH ngắn 1 câu cho mỗi đặc tính.',
          'Thêm 1 cặp đặc tính: Known (đã biết luật/kết quả của hành động) vs Unknown (tác tử phải học cách môi trường vận hành). Known ≠ Fully observable: solitaire biết luật nhưng không thấy hết bài; game mới biết hết màn hình nhưng chưa biết luật.',
          'Semi-dynamic: môi trường không đổi nhưng điểm hiệu năng đổi theo thời gian (cờ có đồng hồ). Stochastic do yếu tố ngẫu nhiên (xúc xắc, chia bài) hoặc do không quan sát hết.'
        ],
        table: {
          columns: ['Môi trường', 'Observable', 'Agents', 'Deterministic', 'Episodic', 'Static', 'Discrete'],
          rows: [
            ['Giải ô chữ', 'Fully', 'Single', 'Deterministic', 'Sequential', 'Static', 'Discrete'],
            [
              'Cờ vua có đồng hồ',
              'Fully',
              'Multi',
              'Deterministic',
              'Sequential',
              'Semi',
              'Discrete'
            ],
            ['Poker', 'Partially', 'Multi', 'Stochastic', 'Sequential', 'Static', 'Discrete'],
            [
              'Cờ cá ngựa / Backgammon',
              'Fully',
              'Multi',
              'Stochastic',
              'Sequential',
              'Static',
              'Discrete'
            ],
            ['Lái taxi', 'Partially', 'Multi', 'Stochastic', 'Sequential', 'Dynamic', 'Continuous'],
            [
              'Chẩn đoán y khoa',
              'Partially',
              'Single',
              'Stochastic',
              'Sequential',
              'Dynamic',
              'Continuous'
            ],
            ['Phân tích ảnh', 'Fully', 'Single', 'Deterministic', 'Episodic', 'Semi', 'Continuous'],
            [
              'Robot gắp linh kiện',
              'Partially',
              'Single',
              'Stochastic',
              'Episodic',
              'Dynamic',
              'Continuous'
            ],
            [
              'Điều khiển nhà máy lọc dầu',
              'Partially',
              'Single',
              'Stochastic',
              'Sequential',
              'Dynamic',
              'Continuous'
            ],
            [
              'Gia sư tiếng Anh',
              'Partially',
              'Multi',
              'Stochastic',
              'Sequential',
              'Dynamic',
              'Discrete'
            ],
            [
              'Robot hút bụi 2 ô (A, B)',
              'Partially*',
              'Single',
              'Deterministic',
              'Sequential',
              'Static',
              'Discrete'
            ]
          ]
        },
        note: '* Robot hút bụi chỉ cảm nhận được ô đang đứng ⇒ Partially observable; nếu đề cho cảm biến thấy cả 2 ô thì là Fully observable.'
      }
    ],
    formulas: [
      'Agent = Architecture + Agent Program',
      'Agent function: f : P* → A (chuỗi cảm nhận → hành động)',
      'Simple reflex: a = f(p) ; Rational Agent: argmax_a E[Utility(Outcome(a))]',
      'PEAS = Performance + Environment + Actuators + Sensors',
      'Model-based reflex: s\' = T(s, a) ; a = f(p, s)',
      'Goal-based: a = argmin_{a_0∈A} [Σ_{t=0}^{T} c_t | s_T ∈ S^goal]',
      'Utility-based: a = argmax_{a_0∈A} E[Σ_{t=0}^{∞} γ^t r_t | a_0]'
    ],
    flashcards: [
      {
        q: 'Tác tử hợp lý (Rational Agent) là gì?',
        a: 'Là thực thể cảm nhận môi trường qua Sensors và hành động qua Actuators nhằm tối đa hóa thước đo hiệu năng / độ hữu dụng kỳ vọng (Expected Utility), dựa trên chuỗi cảm nhận đến hiện tại.'
      },
      {
        q: 'Sự khác biệt giữa Goal-based Agent và Utility-based Agent?',
        a: 'Goal-based chỉ phân biệt đạt mục tiêu hay chưa; Utility-based đo lường mức độ "tốt/hài lòng" bằng hàm hữu dụng để chọn phương án tối ưu nhất.'
      },
      {
        q: 'Agent function khác Agent program thế nào?',
        a: 'Agent function là ánh xạ trừu tượng từ chuỗi cảm nhận sang hành động; Agent program là cài đặt cụ thể của ánh xạ đó, chạy trên Architecture.'
      },
      {
        q: 'Môi trường nào là khó nhất cho tác tử?',
        a: 'Partially observable, Stochastic, Sequential, Dynamic, Continuous và Multi-agent (VD: lái taxi tự động).'
      },
      {
        q: '"AI Winter" xảy ra khi nào và vì sao?',
        a: 'Khoảng 1988–1993, khi ngành công nghiệp hệ chuyên gia (bùng nổ 1980–88) sụp đổ.'
      },
      {
        q: 'Màn hình hiển thị của hệ chẩn đoán y khoa là Sensor hay Actuator?',
        a: 'Actuator — đó là cách tác tử tác động ra môi trường (hiển thị câu hỏi, chẩn đoán). Sensor là màn hình cảm ứng / giọng nói để nhập triệu chứng và kết quả xét nghiệm (thứ tác tử nhận vào).'
      },
      {
        q: 'Vì sao cờ vua có đồng hồ là Semi-dynamic chứ không phải Static?',
        a: 'Bàn cờ không tự thay đổi khi tác tử suy nghĩ, nhưng thời gian trôi làm điểm hiệu năng thay đổi ⇒ Semi-dynamic.'
      },
      {
        q: 'Episodic khác Sequential thế nào? Cho ví dụ.',
        a: 'Episodic: mỗi quyết định độc lập, không ảnh hưởng tương lai (phân tích ảnh, robot gắp linh kiện). Sequential: quyết định hiện tại ảnh hưởng các quyết định sau (cờ vua, lái taxi).'
      },
      {
        q: 'Known environment có đồng nghĩa với Fully observable không?',
        a: 'Không. Known là biết luật/kết quả của hành động; Fully observable là thấy toàn bộ trạng thái. VD solitaire: known nhưng partially observable.'
      },
      {
        q: 'Điều gì quyết định kỹ thuật dùng để chọn hành động hợp lý của tác tử?',
        a: 'Đặc điểm của cảm nhận (percepts), môi trường (environment) và không gian hành động (action space).'
      },
      {
        q: 'Nhiệm vụ (job) của AI theo góc nhìn tác tử là gì?',
        a: 'Thiết kế chương trình tác tử (agent program) cài đặt hàm tác tử — ánh xạ từ cảm nhận sang hành động; chương trình chạy trên architecture (agent = architecture + program).'
      },
      {
        q: 'Simple Reflex Agent không biết thước đo hiệu năng thì có hoạt động tốt được không?',
        a: 'Có — nếu các luật (built-in rules) được thiết kế tốt thì vẫn đạt hiệu năng tốt.'
      },
      {
        q: 'Learning element trong Learning Agent làm gì?',
        a: 'Sửa đổi chương trình tác tử (reflex/goal/utility-based) để cải thiện hiệu năng — cập nhật cách Performance element chọn hành động dựa trên phản hồi của Critic.'
      },
      {
        q: 'Viết pseudo-code của SIMPLE-REFLEX-AGENT.',
        a: 'state ← INTERPRET-INPUT(percept); rule ← RULE-MATCH(state, rules); action ← rule.ACTION; return action (rules = tập luật điều kiện–hành động, persistent).'
      },
      {
        q: 'MODEL-BASED-REFLEX-AGENT khác SIMPLE-REFLEX-AGENT ở bước nào?',
        a: 'Thay INTERPRET-INPUT(percept) bằng state ← UPDATE-STATE(state, action, percept, transition_model, sensor_model); lưu persistent state, transition_model, sensor_model, rules và action gần nhất.'
      },
      {
        q: 'Công thức chọn hành động của Goal-based và Utility-based Agent?',
        a: 'Goal-based: a = argmin_{a_0∈A} [Σ_{t=0}^{T} c_t | s_T ∈ S^goal] (tổng chi phí tới đích); Utility-based: a = argmax_{a_0∈A} E[Σ γ^t r_t | a_0] (phần thưởng tương lai chiết khấu kỳ vọng).'
      },
      {
        q: 'Ba "mùa hè" và hai "mùa đông" AI?',
        a: 'Summer 1 (1950–1966): search algorithms; Winter 1 (1967–1977): ALPAC 1966, Lighthill 1973, cắt tài trợ; Summer 2 (1978–1987): Expert Systems; Winter 2 (1988–): hệ chuyên gia khó bảo trì, không học từ dữ liệu; Summer 3 (2012–nay): Deep Learning (ImageNet, AlexNet, AlphaGo, Transformer).'
      },
      {
        q: 'Kiến trúc của một hệ chuyên gia (Expert System)?',
        a: 'Knowledge Base (tri thức chuyên gia dạng luật If [premises] then [conclusion]) + Inference Engine + User Interface (người dùng gửi Query, nhận Advice).'
      },
      {
        q: 'Vì sao xảy ra AI Winter thứ hai (1988–)?',
        a: 'Hệ chuyên gia khó xây dựng/bảo trì cho miền phức tạp: không xử lý được bất định, không học từ dữ liệu; các công ty thất bại vì không đạt các hứa hẹn quá mức.'
      },
      {
        q: 'Định nghĩa AI của Poole et al. (1998) thuộc hướng tiếp cận nào và nói gì?',
        a: 'Acting Rationally — Computational Intelligence là ngành nghiên cứu thiết kế các tác tử thông minh (intelligent agents).'
      },
      {
        q: 'Định nghĩa của Charniak & McDermott (1985) thuộc hướng tiếp cận nào?',
        a: 'Thinking Rationally — nghiên cứu các năng lực trí tuệ (mental faculties) thông qua các mô hình tính toán.'
      }
    ]
  },
  {
    id: 'ch3',
    code: 'AI.3',
    title: 'Giải quyết vấn đề bằng Tìm kiếm (Search & A*)',
    sourceFile: 'AI.3-Solving Problems by Searching [5-10].pdf (96 slides)',
    examWeight: 'RẤT CAO (Câu 1 Đề 2 & Đề 3)',
    summary: 'Problem-solving agent (tác tử dựa trên mục tiêu), định nghĩa bài toán tìm kiếm, đồ thị không gian trạng thái vs cây tìm kiếm, các thuật toán tìm kiếm mù (DFS, BFS, IDS, UCS) và tìm kiếm có thông tin / Heuristic (Greedy Best-First, A*). Trọng tâm thi VKU: Giải thuật toán A* trên đồ thị có trọng số.',
    keyPoints: [
      {
        heading: '1. Cấu trúc bài toán tìm kiếm (Search Problem)',
        items: [
          'Problem-solving agent là một Goal-based agent, tập trung vào mục tiêu, dùng thuật toán để giải bài toán được định nghĩa rõ ràng.',
          '4 thành phần của bài toán tìm kiếm: (1) State space — tập trạng thái; (2) Successor function (kèm actions, costs) — mỗi hành động làm gì và tốn bao nhiêu; (3) Start state — trạng thái bắt đầu; (4) Goal test — kiểm tra trạng thái đích.',
          'Theo AIMA (5 thành phần): Initial state, Actions, Transition model Result(s,a), Goal test, Path cost g(n). Khi đi thi nên trình bày theo 4 thành phần ở trên.',
          'Solution (lời giải) = chuỗi hành động dẫn từ start đến goal. Chất lượng đo bằng chi phí; optimal solution có chi phí nhỏ nhất.'
        ]
      },
      {
        heading: '2. Ví dụ mô hình hóa bài toán',
        items: [
          'Du lịch Romania: State = các thành phố; Successor = đi đến thành phố kề, chi phí = khoảng cách; Start = Arad; Goal = state == Bucharest.',
          'Pac-Man (ăn hết chấm): State = {(x,y), dot booleans}; Successor = cập nhật vị trí và có thể cập nhật dot boolean ("N", 1.0; "E", 1.0); Goal = ăn hết các chấm.',
          'Vacuum world: State = vị trí robot & vị trí bụi; Successor = Left, Right, Suck; Start = bất kỳ; Goal = mọi ô sạch.',
          '8-puzzle: State = vị trí từng ô; Successor = di chuyển ô trống Left/Right/Up/Down; Start = bất kỳ; Goal = khớp trạng thái đích.',
          '8-queens: State = mọi cách đặt 0..8 quân hậu; Successor = thêm 1 quân hậu vào ô trống; Start = bàn cờ rỗng; Goal = 8 quân hậu trên bàn, không quân nào bị tấn công.',
          'Bảy cây cầu Königsberg (The Seven Bridges of Königsberg): ví dụ mở đầu — Euler biểu diễn bài toán dưới dạng đồ thị (graphical representation), nền tảng cho việc mô hình hóa bài toán tìm kiếm bằng đồ thị.',
          '8-queens: mục tiêu là đặt 8 quân hậu lên bàn cờ sao cho không quân nào tấn công quân khác; VD lời giải thất bại: quân hậu ở cột phải cùng bị quân hậu ở góc trên-trái tấn công.',
          'Vacuum world (2 ô): đồ thị không gian trạng thái có 8 trạng thái, mỗi trạng thái có 3 hành động L (Left), R (Right), S (Suck).',
          '8-puzzle — cây tìm kiếm: từ một trạng thái, mỗi hành động di chuyển ô trống (Up, Left, Down, Right) sinh một nút con; ô trống ở giữa có 4 con, ở cạnh có 3, ở góc có 2.',
          'Bản đồ Romania — khoảng cách một số cạnh: Arad–Zerind 75, Arad–Sibiu 140, Arad–Timisoara 118, Sibiu–Fagaras 99, Sibiu–Rimnicu Vilcea 80, Rimnicu Vilcea–Pitesti 97, Rimnicu Vilcea–Craiova 146, Pitesti–Craiova 138, Pitesti–Bucharest 101, Fagaras–Bucharest 211, Bucharest–Giurgiu 90, Bucharest–Urziceni 85.',
          'Bản đồ Romania — các cạnh còn lại: Oradea–Zerind 71, Oradea–Sibiu 151, Timisoara–Lugoj 111, Lugoj–Mehadia 70, Mehadia–Drobeta 75, Drobeta–Craiova 120, Urziceni–Hirsova 98, Hirsova–Eforie 86, Urziceni–Vaslui 142, Vaslui–Iasi 92, Iasi–Neamt 87.',
          '8-puzzle — VD trạng thái: Start state = 7 2 4 / 5 _ 6 / 8 3 1; Goal state = _ 1 2 / 3 4 5 / 6 7 8 (_ = ô trống) ⇒ với cặp này h₁ = 8 (cả 8 ô đều sai vị trí), h₂ = 18.',
          'Đồ thị Königsberg (Euler\'s graphical representation): 4 đỉnh = 2 đảo (i1, i2) + 2 bờ sông (rb1, rb2); 7 cạnh = 7 cây cầu (b1…b7).',
          '8-puzzle — cây tìm kiếm VD: gốc = 1 4 3 / 7 _ 6 / 5 8 2 (ô trống ở giữa) ⇒ 4 con theo Up, Left, Down, Right; tầng kế chỉ vẽ các nước không quay lui: sau Up → Left, Right; sau Left → Up, Down; sau Down → Left, Right; sau Right → Up, Down.'
        ]
      },
      {
        heading: '3. State Space Graph vs Search Tree',
        items: [
          'State space graph: mỗi trạng thái xuất hiện ĐÚNG MỘT lần; đỉnh = trạng thái, cung = successor.',
          'Search tree: gốc là start state; MỖI NÚT của cây tìm kiếm là cả một ĐƯỜNG ĐI trong đồ thị không gian trạng thái ⇒ một trạng thái có thể xuất hiện nhiều lần.',
          'Cả hai đều được xây dựng theo nhu cầu (on demand) và càng ít càng tốt. Fringe (biên) = tập các nút đang chờ mở rộng.',
          'VD cây tìm kiếm Romania: gốc Arad → mở rộng sinh Sibiu, Timisoara, Zerind; mở rộng Sibiu sinh Arad, Fagaras, Oradea, Rimnicu Vilcea ⇒ Arad xuất hiện lại trong cây (trạng thái lặp) dù chỉ có 1 lần trong đồ thị.',
          'VD đồ thị S…G: cây tìm kiếm duy trì danh sách các kế hoạch một phần (partial plans) như s→d, s→e, s→p, s→d→b, s→d→c, s→d→e→h, …; nút được mở rộng thì bị gạch khỏi danh sách và thay bằng các đường đi con, đến khi thu được s→d→e→r→f→G.',
          'Cây tìm kiếm Romania (mức 2): Sibiu → Arad, Fagaras, Oradea, Rimnicu Vilcea; Timisoara → Arad, Lugoj; Zerind → Arad, Oradea.'
        ]
      },
      {
        heading: '4. Tìm kiếm không có thông tin (Uninformed Search)',
        items: [
          'Ký hiệu: b = hệ số rẽ nhánh, m = độ sâu tối đa, s (hay d) = độ sâu lời giải nông nhất, C* = chi phí lời giải tối ưu, ε = chi phí cung nhỏ nhất. Số nút cả cây: 1 + b + b² + ... + b^m = O(b^m).',
          'DFS: mở rộng nút SÂU nhất trước, Fringe là Stack (LIFO). Thời gian O(b^m), Không gian O(b·m). Complete: chỉ khi m hữu hạn / chặn chu trình. Optimal: KHÔNG (tìm lời giải "bên trái nhất").',
          'BFS: mở rộng nút NÔNG nhất trước, Fringe là Queue (FIFO). Thời gian O(b^s), Không gian O(b^s) (giữ tầng cuối). Complete: Có. Optimal: chỉ khi mọi bước có chi phí bằng 1.',
          'DFS vs BFS: DFS khi bộ nhớ hạn chế / cần đi đến đáy; BFS khi lời giải không quá sâu.',
          'IDS: chạy DFS với giới hạn độ sâu 0, 1, 2, ... ⇒ ưu điểm bộ nhớ của DFS + ưu điểm lời giải nông của BFS. Thời gian: (d+1)·b⁰ + d·b¹ + (d−1)·b² + ... + b^d = O(b^d); Không gian O(b·d); Complete: Có; Optimal: Có nếu chi phí mỗi bước = 1. Lặp lại không quá lãng phí vì phần lớn công việc ở tầng sâu nhất.',
          'UCS (Dijkstra): mở rộng nút RẺ nhất trước, Fringe là Priority Queue theo chi phí tích lũy g(n). Thời gian & Không gian O(b^(C*/ε)) (C*/ε là "độ sâu hiệu dụng"). Complete & Optimal: Có (nếu C* hữu hạn và ε > 0). Nhược điểm: lan đều mọi hướng (cost contours), không có thông tin về vị trí đích.',
          '4 tiêu chí đánh giá thuật toán tìm kiếm (Properties): Complete (đầy đủ) — đảm bảo tìm được lời giải nếu lời giải tồn tại; Optimal (tối ưu) — đảm bảo tìm được đường đi chi phí nhỏ nhất; Time complexity (độ phức tạp thời gian); Space complexity (độ phức tạp không gian).',
          'DFS mở rộng những nút nào: một "tiền tố bên trái" (some left prefix) của cây ⇒ có thể phải duyệt toàn bộ cây; không gian O(b·m) vì chỉ lưu các nút anh em (siblings) trên đường đi về gốc.',
          'BFS mở rộng những nút nào: xử lý mọi nút nằm phía trên lời giải nông nhất (độ sâu s); Complete vì s phải hữu hạn nếu lời giải tồn tại.',
          'IDS: chi phí thời gian chỉ nhiều hơn một chút so với các phương pháp khác; chi phí không gian bộ nhớ ở mức hàm tuyến tính.',
          'UCS: giống BFS nhưng có chi phí (Like breadth first, but with costs) — gán nhãn mỗi nút bằng chi phí tích lũy; mở rộng mọi nút có chi phí nhỏ hơn lời giải rẻ nhất; khám phá theo các đường đồng mức chi phí tăng dần (contours = các vùng cùng chi phí); tính tối ưu được chứng minh qua A*.',
          'VD BFS trên đồ thị A, B, C, D, E, F, G, J, K (bắt đầu A, dùng QUEUE): A → hàng đợi [B, G]; lấy B → thêm C; lấy G → thêm E, J; lấy C; lấy E → thêm K; lấy J → thêm D, F; ⇒ thứ tự phát hiện (order of discovery): A, B, G, C, E, J, K, D, F.',
          'VD IDS: lần lượt d = 0 (chỉ gốc), d = 1, d = 2, d = 3; với cây ví dụ, đến d = 3 mới tìm thấy đích M (đường A → C → F → M).',
          'VD UCS trên Romania (gốc A = Arad, S = Sibiu 140, T = Timisoara 118, Z = Zerind 75): mở rộng A → Z(75) → T(118) sinh L = Lugoj 229 → S(140) sinh F = Fagaras 239, R = Rimnicu Vilcea 220 → R(220) sinh C = Craiova 336, P = Pitesti 317 → L(229) sinh M = Mehadia 299; Explored set = {A, Z, T, S, R, L}; đường T qua Z (146) bị loại vì T đã có chi phí 118 nhỏ hơn.',
          'VD UCS trên đồ thị S…G có trọng số: chi phí tích lũy S 0, p 1, d 3, b 4, e 5 (qua d), a 6, r 7, f 8, G 10 ⇒ đích G đạt chi phí 10 theo đường S–d–e–r–f–G; các đường đồng mức (cost contours) bao các nút cùng mức chi phí.',
          'Depth-Limited Search (DLS): DFS với giới hạn độ sâu l; nút ở độ sâu > l thì trả về cutoff; Complete: Không; Thời gian O(b^l); Không gian O(b·l); Optimal: Không.',
          'Bảng so sánh (AIMA, kiểm tra đích khi mở rộng): BFS thời gian & không gian O(b^(d+1)); UCS O(b^(1+⌊C*/ε⌋)) hay O(b^(⌈C*/ε⌉)); DFS O(b^m) / O(b·m); DLS O(b^l) / O(b·l); IDS O(b^d) / O(b·d). Complete: BFS, UCS, IDS = Có; DFS, DLS = Không. Optimal: BFS, UCS, IDS = Có; DFS, DLS = Không.',
          'Tên tiếng Việt: Depth-First Search = Tìm kiếm theo chiều sâu; Breadth-First Search = Tìm kiếm theo chiều rộng; Iterative-Deepening Search = Tìm kiếm sâu dần; Uniform-Cost Search = Tìm kiếm với chi phí cực tiểu; Informed search còn gọi là Heuristic search (gồm Heuristic Function, Greedy Search, A* Search).',
          'Đồ thị VD BFS (vô hướng) — các cạnh: A–B, A–G, B–G, B–C, C–E, G–E, G–J, J–E, J–D, J–F, D–F, D–K, F–K, E–K.',
          'Đồ thị VD UCS S…G — trọng số cung: S→d 3, S→e 9, S→p 1, d→b 1, b→a 2, d→c 8, d→e 2, e→h 8, e→r 2, r→f 1, f→G 2, p→q 15; các nút khác trên cây: c 11 (qua d), e 9 (trực tiếp từ S), h 13 (qua d–e), h 17 (qua e trực tiếp), r 11, q 16, c 11 (qua f) ⇒ "Contours show equal cost".'
        ]
      },
      {
        heading: '5. Hàm Heuristic',
        items: [
          'Heuristic h(n): hàm ƯỚC LƯỢNG trạng thái gần đích đến đâu, thiết kế riêng cho từng bài toán. VD: khoảng cách Manhattan, khoảng cách Euclid (đường chim bay) cho bài toán tìm đường.',
          '8-puzzle: h₁ = số ô đặt sai vị trí (VD: h₁ = 8); h₂ = tổng khoảng cách Manhattan của các ô đến vị trí đích (VD: h₂ = 3+1+2+2+2+3+3+2 = 18).',
          'Thiết kế heuristic: thường dùng bài toán nới lỏng (relaxed problem) — chi phí lời giải tối ưu của bài toán nới lỏng là heuristic admissible.',
          'VD heuristic Pac-Man: từ Pac-Man đến chấm đích, khoảng cách Manhattan = 10 + 5 = 15, khoảng cách Euclid (đường chim bay) ≈ 11.2 ⇒ cả hai đều ước lượng ≤ chi phí thật.',
          'Heuristic h_SLD (Straight-line distance to Bucharest) trên Romania: Arad 366, Bucharest 0, Craiova 160, Dobreta 242, Eforie 161, Giurgiu 77, Hirsova 151, Iasi 226, Lugoj 244, Mehadia 241, Neamt 234, Oradea 380, Rimnicu Vilcea 193, Sibiu 253, Timisoara 329, Urziceni 80, Vaslui 199, Zerind 374.',
          'h_SLD (bảng): Fagaras 178, Pitesti 98; lưu ý: trong cây ví dụ Greedy/A* lại dùng Fagaras 176 và Pitesti 100 (VD f(Fagaras) = 239 + 176, f(Pitesti) = 317 + 100).'
        ]
      },
      {
        heading: '6. Greedy Best-First & A*',
        items: [
          'Greedy: mở rộng nút có h(n) nhỏ nhất (nghĩ là gần đích nhất) ⇒ nhanh nhưng KHÔNG tối ưu. VD Romania: Greedy đi Arad–Sibiu–Fagaras–Bucharest = 140 + 99 + 211 = 450; đường tốt hơn Arad–Sibiu–Rimnicu Vilcea–Pitesti–Bucharest = 140 + 80 + 97 + 101 = 418. Trường hợp xấu nhất: heuristic sai ⇒ đi thẳng tới đích sai.',
          'A*: kết hợp UCS (backward cost g(n)) và Greedy (forward cost h(n)) ⇒ f(n) = g(n) + h(n). VD: đường đi ngắn nhất S – a – d – G.',
          'Admissible: 0 ≤ h(n) ≤ h*(n) ⇒ A* Tree Search tối ưu. Consistent: h(n) ≤ c(n, a, n\') + h(n\') ⇒ A* Graph Search tối ưu (consistent ⇒ admissible).',
          'A* vs UCS: UCS mở rộng đều mọi "hướng"; A* mở rộng chủ yếu về phía đích nhưng vẫn "rào trước" để đảm bảo tối ưu.',
          'Ứng dụng A*: video game, tìm đường / định tuyến, lập kế hoạch tài nguyên, robot motion planning, phân tích ngôn ngữ, dịch máy, nhận dạng tiếng nói.',
          'VD Romania với A*: A* tìm được đường Arad–Sibiu–Rimnicu Vilcea–Pitesti–Bucharest = 140 + 80 + 97 + 101 = 418 (tối ưu), trong khi Greedy cho 450.',
          'Đường đồng mức (contours): UCS lan "lởm chởm" đều theo chi phí (ragged based on cost); A* thu hẹp dần về phía đích nhờ heuristic (narrows when near goal).',
          'Greedy — trường hợp thường gặp: Best-first đưa thẳng đến đích (có thể là đích sai); heuristic h(n) = ước lượng khoảng cách đến đích gần nhất cho mỗi trạng thái.',
          'VD Greedy (h_SLD) Arad → Bucharest: (a) Arad 366; (b) mở rộng Arad: Sibiu 253, Timisoara 329, Zerind 374 ⇒ chọn Sibiu; (c) mở rộng Sibiu: Arad 366, Fagaras (h nhỏ nhất), Oradea 380, Rimnicu Vilcea 193 ⇒ chọn Fagaras; (d) mở rộng Fagaras: Sibiu 253, Bucharest 0 ⇒ đến đích, đường đi 450 không phải ngắn nhất.',
          'VD A* Arad → Bucharest (f = g + h): Arad 366 = 0 + 366; mở rộng Arad: Sibiu 393 = 140 + 253, Timisoara 447 = 118 + 329, Zerind 449 = 75 + 374; mở rộng Sibiu: Arad 646, Fagaras 415 = 239 + 176, Oradea 671, Rimnicu Vilcea 413 = 220 + 193; mở rộng Rimnicu Vilcea: Craiova 526 = 366 + 160, Pitesti 417 = 317 + 100, Sibiu 553; mở rộng Fagaras: Sibiu 591, Bucharest 450 = 450 + 0; mở rộng Pitesti: Bucharest 418 = 418 + 0, Craiova 615, Rimnicu Vilcea 607 ⇒ chọn Bucharest 418 (tối ưu).',
          'Điểm mấu chốt VD A* Romania: Bucharest (f = 450, qua Fagaras) đã được SINH ra trước nhưng chưa được chọn vì Pitesti có f = 417 < 450 ⇒ minh họa quy tắc chỉ dừng khi đích được lấy ra khỏi fringe.',
          'VD A* đồ thị S, a, b, c, d, e, G (cạnh S–a 1, a–b 1, b–c 1, a–d 3, a–e 8, e–d 1, d–G 2; h: S 6, a 5, b 6, c 7, d 2, e 1, G 0): cây tìm kiếm S(g0,h6) → a(g1,h5) → b(g2,h6), d(g4,h2), e(g9,h1); d → G(g6,h0); ⇒ đường ngắn nhất S–a–d–G chi phí 6 (đường S–a–e–d–G có g = 12).',
          'Đường đồng mức f của A* trên Romania (xuất phát Arad): contour f = 380, f = 400, f = 420; các nút bên trong một contour có f = g + h ≤ giá trị contour.',
          'So sánh trên Pac-Man (mê cung): UCS khám phá rộng nhiều ô nhất; Greedy đi thẳng theo heuristic; A* khám phá ít ô nhưng vẫn tìm được đường tối ưu.',
          'Chi tiết f = g + h các nút không được chọn trong VD A* Romania: Arad 646 = 280 + 366; Oradea 671 = 291 + 380; Sibiu (từ Rimnicu Vilcea) 553 = 300 + 253; Sibiu (từ Fagaras) 591 = 338 + 253; Craiova (từ Pitesti) 615 = 455 + 160; Rimnicu Vilcea (từ Pitesti) 607 = 414 + 193.',
          'VD Greedy: sau khi mở rộng Sibiu, Fagaras có h = 176 (nhỏ nhất so với Arad 366, Oradea 380, Rimnicu Vilcea 193) ⇒ được chọn.',
          'VD A* đồ thị S…G — các nút còn lại trên cây: b → c(g = 3, h = 7); e(g = 9, h = 1) → d(g = 10, h = 2) → G(g = 12, h = 0).'
        ]
      },
      {
        heading: '7. Quy trình giải bài A* (từng bước)',
        items: [
          'Bước 1: Khởi tạo nút gốc (g=0, h=h(gốc), f=h(gốc)).',
          'Bước 2: Ở mỗi bước, chọn nút có f(n) nhỏ nhất trong tập biên (Open) để mở rộng.',
          'Bước 3: Sinh các nút con, tính g = g_cha + w, h = h(con), f = g + h.',
          'Bước 4: Chỉ dừng khi nút ĐÍCH được lấy ra khỏi tập biên để mở rộng (có f nhỏ nhất). Kết luận đường đi và tổng chi phí.'
        ]
      },
      {
        heading: '8. Quy trình giải UCS và Greedy Best-First (trình bày dạng bảng)',
        items: [
          'Bảng trình bày chung: Bước | Nút mở rộng | Tập biên (Open) sau khi mở rộng | Tập đã duyệt (Closed). Mỗi nút trong Open ghi kèm giá trị dùng để chọn và nút cha, VD B(7, từ A).',
          'UCS: khóa sắp xếp = g(n) = tổng trọng số cạnh từ gốc. Khởi tạo Open = {S(0)}. Mỗi bước lấy nút có g NHỎ NHẤT; sinh con với g_con = g_cha + w(cha, con); nếu con đã có trong Open với g lớn hơn thì cập nhật g nhỏ hơn và đổi cha; bỏ qua nút đã ở Closed. Dừng khi LẤY RA nút đích.',
          'Greedy: khóa sắp xếp = h(n) (chỉ heuristic, bỏ qua chi phí đã đi). Mỗi bước lấy nút có h NHỎ NHẤT. Thường dừng khi lấy ra nút đích (một số bài cho dừng ngay khi sinh ra đích — ghi rõ quy ước). Kết quả nhanh nhưng có thể KHÔNG tối ưu.',
          'Hòa (bằng giá trị): ưu tiên theo thứ tự chữ cái hoặc nút vào Open trước — ghi rõ quy ước dùng trong bài.',
          'Truy vết đường đi: từ đích lần ngược theo con trỏ cha về gốc. TỔNG CHI PHÍ = tổng trọng số các cạnh trên đường đi tìm được (KHÔNG phải giá trị h hay f của nút đích, trừ A*/UCS khi f(G) = g(G) vì h(G) = 0).',
          'Khi đề hỏi "so sánh kết quả": nêu đường đi + chi phí của từng thuật toán, số nút đã mở rộng, thuật toán nào cho đường tối ưu và giải thích (Greedy bỏ qua g(n) nên bị heuristic dẫn sai; UCS và A* (h admissible) luôn tối ưu; A* thường mở rộng ít nút hơn UCS nhờ h).'
        ]
      },
      {
        heading: '9. Bảng so sánh các thuật toán tìm kiếm',
        items: [
          'b: hệ số rẽ nhánh; d: độ sâu lời giải nông nhất; m: độ sâu tối đa; C*: chi phí tối ưu; ε: chi phí cạnh nhỏ nhất.',
          'Nhớ nhanh: Mù (Uninformed) = BFS, DFS, IDS, UCS — không dùng thông tin về đích. Có thông tin (Informed) = Greedy, A* — dùng heuristic h(n).'
        ],
        table: {
          columns: [
            'Thuật toán',
            'Chọn nút theo',
            'Cấu trúc Open',
            'Đầy đủ?',
            'Tối ưu?',
            'Thời gian',
            'Bộ nhớ'
          ],
          rows: [
            [
              'BFS',
              'Nông nhất',
              'Queue (FIFO)',
              'Có (b hữu hạn)',
              'Có nếu chi phí bước bằng nhau',
              'O(b^d)',
              'O(b^d)'
            ],
            [
              'DFS',
              'Sâu nhất',
              'Stack (LIFO)',
              'Không (nhánh vô hạn / chu trình)',
              'Không',
              'O(b^m)',
              'O(b·m)'
            ],
            [
              'IDS',
              'DFS giới hạn độ sâu 0,1,2…',
              'Stack',
              'Có',
              'Có nếu chi phí bước bằng nhau',
              'O(b^d)',
              'O(b·d)'
            ],
            [
              'UCS',
              'g(n) nhỏ nhất',
              'Priority Queue',
              'Có (ε > 0)',
              'Có',
              'O(b^(C*/ε))',
              'O(b^(C*/ε))'
            ],
            [
              'Greedy Best-First',
              'h(n) nhỏ nhất',
              'Priority Queue',
              'Không (tree search có thể lặp)',
              'Không',
              'O(b^m) xấu nhất',
              'O(b^m)'
            ],
            [
              'A*',
              'f(n) = g(n) + h(n) nhỏ nhất',
              'Priority Queue',
              'Có',
              'Có nếu h admissible (tree) / consistent (graph)',
              'Hàm mũ (phụ thuộc chất lượng h)',
              'Lưu mọi nút — hàm mũ'
            ]
          ]
        }
      },
      {
        heading: '10. Mã giả (pseudo-code) các thuật toán tìm kiếm',
        items: [
          'SIMPLE-PROBLEM-SOLVING-AGENT(percept): persistent seq (chuỗi hành động, ban đầu rỗng), state, goal, problem; state ← UPDATE-STATE(state, percept); nếu seq rỗng: goal ← FORMULATE-GOAL(state); problem ← FORMULATE-PROBLEM(state, goal); seq ← SEARCH(problem); nếu seq = failure thì trả về hành động rỗng; action ← FIRST(seq); seq ← REST(seq); return action ⇒ quy trình: xây dựng mục tiêu (formulate goal) → xây dựng bài toán (formulate problem) → tìm kiếm (search) → thực thi (execute).',
          'TREE-SEARCH(problem, fringe): fringe ← INSERT(MAKE-NODE(INITIAL-STATE)); lặp: nếu fringe rỗng ⇒ failure; node ← REMOVE-FRONT(fringe); nếu GOAL-TEST(STATE(node)) ⇒ return node; fringe ← INSERTALL(EXPAND(node), fringe) ⇒ chiến lược tìm kiếm chỉ khác nhau ở cách chọn nút lấy ra khỏi fringe.',
          'BREADTH-FIRST-SEARCH(problem): node ← NODE(INITIAL); nếu node là đích ⇒ return; frontier = FIFO queue chứa node; reached = {INITIAL}; while frontier không rỗng: node ← POP(frontier); với mỗi child trong EXPAND(node): s ← child.STATE; nếu IS-GOAL(s) ⇒ return child (kiểm tra đích sớm khi SINH nút); nếu s chưa có trong reached ⇒ thêm s vào reached, thêm child vào frontier; return failure.',
          'ITERATIVE-DEEPENING-SEARCH(problem): for depth = 0 → ∞: result ← DEPTH-LIMITED-SEARCH(problem, depth); nếu result ≠ cutoff ⇒ return result.',
          'DEPTH-LIMITED-SEARCH(problem, l): frontier = LIFO stack chứa NODE(INITIAL); result ← failure; while frontier không rỗng: node ← POP(frontier); nếu IS-GOAL(node.STATE) ⇒ return node; nếu DEPTH(node) > l ⇒ result ← cutoff; ngược lại nếu không IS-CYCLE(node) ⇒ thêm mọi child của EXPAND(node) vào frontier; return result (failure = chắc chắn không có lời giải; cutoff = có thể có lời giải sâu hơn l).',
          'UNIFORM-COST-SEARCH(problem): node có PATH-COST = 0; frontier = priority queue theo PATH-COST; explored = ∅; loop: nếu frontier rỗng ⇒ failure; node ← POP(frontier) (nút chi phí thấp nhất); nếu GOAL-TEST(node.STATE) ⇒ return SOLUTION(node) (kiểm tra đích khi LẤY RA); thêm node.STATE vào explored; với mỗi action: child ← CHILD-NODE(problem, node, action); nếu child.STATE không ở explored và frontier ⇒ INSERT vào frontier; ngược lại nếu child.STATE đã ở frontier với PATH-COST cao hơn ⇒ thay nút đó bằng child.',
          'SIMPLE-PROBLEM-SOLVING-AGENT — biến persistent: seq (chuỗi hành động, ban đầu rỗng); state (mô tả trạng thái hiện tại của thế giới); goal (mục tiêu, ban đầu null); problem (mô hình hóa bài toán); nếu seq = failure ⇒ trả về null action.'
        ]
      }
    ],
    formulas: [
      'UCS: f(n) = g(n) ; Greedy: f(n) = h(n) ; A*: f(n) = g(n) + h(n)',
      'Admissible: 0 ≤ h(n) ≤ h*(n) ; Consistent: h(n) ≤ c(n, a, n\') + h(n\')',
      'DFS: O(b^m) / O(b·m) ; BFS: O(b^s) / O(b^s) ; IDS: O(b^d) / O(b·d) ; UCS: O(b^(C*/ε))',
      'IDS: (d+1)·b⁰ + d·b¹ + (d−1)·b² + ... + 1·b^d',
      'BFS (AIMA): O(b^(d+1)) thời gian & không gian ; DLS: O(b^l) / O(b·l) ; UCS: O(b^(⌈C*/ε⌉))',
      'A* Romania: f(Pitesti) = 317 + 100 = 417 ; f(Bucharest qua Fagaras) = 450 + 0 = 450 ; f(Bucharest qua Pitesti) = 418 + 0 = 418',
      'Pac-Man: Manhattan = 10 + 5 = 15 ; Euclid ≈ 11.2',
      '8-puzzle (7 2 4 / 5 _ 6 / 8 3 1 → _ 1 2 / 3 4 5 / 6 7 8): h₁ = 8 ; h₂ = 3+1+2+2+2+3+3+2 = 18',
      'A* Romania: f(Arad lặp) = 280 + 366 = 646 ; f(Oradea) = 291 + 380 = 671 ; f(Craiova qua Pitesti) = 455 + 160 = 615'
    ],
    flashcards: [
      {
        q: 'Sự khác biệt cốt lõi giữa UCS, Greedy và A*?',
        a: 'UCS dùng f(n)=g(n); Greedy dùng f(n)=h(n); A* dùng f(n)=g(n)+h(n).'
      },
      {
        q: 'Tại sao không dừng A* ngay khi vừa sinh ra nút đích D?',
        a: 'Vì có thể còn đường đi khác qua nút chưa mở rộng có tổng f(n) nhỏ hơn. Chỉ dừng khi D được chọn mở rộng (f nhỏ nhất trong tập biên).'
      },
      {
        q: 'Mỗi nút của cây tìm kiếm tương ứng với gì trong đồ thị không gian trạng thái?',
        a: 'Một ĐƯỜNG ĐI hoàn chỉnh từ trạng thái bắt đầu đến trạng thái đó.'
      },
      {
        q: 'h₁ và h₂ của 8-puzzle là gì?',
        a: 'h₁ = số ô sai vị trí; h₂ = tổng khoảng cách Manhattan của các ô đến vị trí đích. Cả hai đều admissible, h₂ ≥ h₁ (h₂ trội hơn).'
      },
      {
        q: 'Độ phức tạp của UCS?',
        a: 'O(b^(C*/ε)) cả thời gian lẫn không gian, với C* là chi phí lời giải tối ưu và ε là chi phí cung nhỏ nhất.'
      },
      {
        q: 'Phân biệt tính Complete và Optimal của một thuật toán tìm kiếm?',
        a: 'Complete: đảm bảo tìm được lời giải nếu lời giải tồn tại; Optimal: đảm bảo tìm được đường đi có chi phí nhỏ nhất.'
      },
      {
        q: 'Trên bản đồ Romania (Arad → Bucharest), Greedy và A* cho kết quả gì?',
        a: 'Greedy: Arad–Sibiu–Fagaras–Bucharest = 140 + 99 + 211 = 450 (không tối ưu); A*: Arad–Sibiu–Rimnicu Vilcea–Pitesti–Bucharest = 140 + 80 + 97 + 101 = 418 (tối ưu).'
      },
      {
        q: 'Vì sao không gian của DFS chỉ là O(b·m)?',
        a: 'Vì DFS chỉ lưu các nút anh em (siblings) trên đường đi từ nút hiện tại về gốc: tối đa b nút mỗi tầng × m tầng.'
      },
      {
        q: 'UCS mở rộng những nút nào?',
        a: 'Mọi nút có chi phí nhỏ hơn chi phí lời giải rẻ nhất C*; độ sâu hiệu dụng ≈ C*/ε ⇒ O(b^(C*/ε)).'
      },
      {
        q: 'Thứ tự phát hiện BFS trong VD đồ thị bắt đầu từ A?',
        a: 'A, B, G, C, E, J, K, D, F (hàng đợi FIFO: lấy B thêm C; lấy G thêm E, J; lấy E thêm K; lấy J thêm D, F).'
      },
      {
        q: 'Trong VD A* Romania, vì sao Bucharest với f = 450 (qua Fagaras) không được chọn?',
        a: 'Vì khi đó fringe còn Pitesti có f = 417 < 450; mở rộng Pitesti sinh Bucharest f = 418 ⇒ chọn 418 (tối ưu).'
      },
      {
        q: 'DEPTH-LIMITED-SEARCH trả về cutoff và failure khác nhau thế nào?',
        a: 'cutoff: có nút vượt giới hạn độ sâu l nên có thể còn lời giải sâu hơn; failure: không có lời giải. IDS tăng depth khi nhận cutoff.'
      },
      {
        q: 'Bốn bước của SIMPLE-PROBLEM-SOLVING-AGENT?',
        a: 'Formulate goal → Formulate problem → SEARCH(problem) tạo chuỗi hành động seq → thực thi lần lượt FIRST(seq), seq ← REST(seq).'
      },
      {
        q: 'Thời điểm kiểm tra đích trong BFS và UCS theo mã giả?',
        a: 'BFS: kiểm tra khi SINH nút con (early goal test); UCS: kiểm tra khi LẤY nút ra khỏi frontier (đảm bảo tối ưu).'
      },
      {
        q: 'Thuộc tính của Depth-Limited Search (giới hạn l)?',
        a: 'Complete: Không; Optimal: Không; Thời gian O(b^l); Không gian O(b·l).'
      },
      {
        q: 'Kết quả UCS trên Romania từ Arad: thứ tự mở rộng?',
        a: 'A(0) → Z(75) → T(118) → S(140) → R(220) → L(229); explored = {A, Z, T, S, R, L}.'
      },
      {
        q: 'Trong VD 8-puzzle Start = 7 2 4 / 5 _ 6 / 8 3 1, Goal = _ 1 2 / 3 4 5 / 6 7 8, h₁ và h₂ bằng bao nhiêu?',
        a: 'h₁ = 8 (cả 8 ô sai vị trí); h₂ = 3+1+2+2+2+3+3+2 = 18 (tổng khoảng cách Manhattan).'
      },
      {
        q: 'Trong VD Greedy Romania, sau khi mở rộng Sibiu vì sao chọn Fagaras?',
        a: 'Vì h(Fagaras) = 176 nhỏ nhất trong fringe (Rimnicu Vilcea 193, Timisoara 329, Arad 366, Zerind 374, Oradea 380).'
      }
    ]
  },
  {
    id: 'ch3a',
    code: 'AI.3a',
    title: 'Giải thuật Di truyền (Genetic Algorithms)',
    sourceFile: 'AI.3a-Genetic Algorithms.pptx (12 slides)',
    examWeight: 'Trung bình (Ghi chú ôn Đề 2)',
    summary: 'Thuật toán tiến hóa mô phỏng chọn lọc tự nhiên (Darwin), giải thích đầy đủ biểu đồ 5 pha, sơ đồ chu trình quần thể và ví dụ bài toán tìm mật khẩu 8 ký tự / chuỗi nhị phân.',
    keyPoints: [
      {
        heading: '1. 5 pha trong chu trình Genetic Algorithm',
        items: [
          '1. Initialization (Khởi tạo): Sinh ngẫu nhiên quần thể ban đầu gồm N cá thể (VD: các chuỗi 8 ký tự ngẫu nhiên cho bài toán mật khẩu "hoilamgi", hoặc chuỗi bit 0/1).',
          '2. Evaluation (Đánh giá Fitness): Tính hàm thích nghi f(x) cho từng cá thể (VD: hệ thống báo số ký tự đúng so với mật khẩu).',
          '3. Selection (Chọn lọc): Giữ lại N giả thuyết tốt nhất (hoặc chọn theo xác suất tỷ lệ Fitness) làm bố mẹ (Parents), loại bỏ (discard) cá thể yếu.',
          '4. Crossover / Recombination / Reproduction (Lai ghép): Chọn cặp bố mẹ và trao đổi đoạn gen tại điểm cắt (VD: 1111111 + 0000000 → 1110000 & 0001111) để tạo con (Offspring). Con có thể thích nghi tốt hơn hoặc kém hơn.',
          '5. Mutation (Đột biến): Đảo ngẫu nhiên một vài bit/ký tự với xác suất nhỏ (VD: 1110111 → 1111111) để tạo đa dạng. Cá thể đột biến có thể tốt hơn (1 → 2) hoặc kém hơn (4 → 3). Lặp lại đến khi tìm được đáp án phù hợp.',
          'VD tìm mật khẩu "hoilamgi" (8 ký tự): quần thể đầu 5 chuỗi ax5_azbw, haikx6tg, ro1kanhi, 61hksagu, hy7_9fqe; fitness (số ký tự đúng vị trí): ro1kanhi = 3 (o, a, i), haikx6tg = 2 (h, i), hy7_9fqe = 1, 61hksagu = 1, ax5_azbw = 0; chọn 2 cá thể tốt nhất ro1kanhi, haikx6tg; lai ghép 1 điểm (cắt sau ký tự 4) ⇒ ro1kx6tg (fitness 1) và haikanhi (fitness 4); đột biến ⇒ ro1kxmtg (6 → m, fitness tăng 1 → 2) và haikbnhi (a → b, fitness giảm 4 → 3).',
          'Bài toán tìm mật khẩu: mật khẩu 8 ký tự gồm chữ cái, chữ số và khoảng trống (space); mỗi lần thử hệ thống báo số ký tự đúng; ký tự \'_\' trong ax5_azbw, hy7_9fqe biểu thị khoảng trống.',
          'Sơ đồ vòng đời GA: new generation (thế hệ mới) → evaluation of each individual (đánh giá từng cá thể) → selection (chọn lọc; cá thể kém bị loại) → reproduction (sinh sản/lai ghép) → mutation (đột biến) → new generation; vòng lặp tiếp diễn.'
        ]
      },
      {
        heading: '2. Sơ đồ chu trình quần thể',
        items: [
          'Sơ đồ chu trình quần thể: population →(parents)→ reproduction →(children)→ modification →(modified children)→ evaluation →(evaluated children)→ quay lại population; population →(deleted members)→ discard (loại bỏ cá thể yếu).',
          'GA dùng ẩn dụ chọn lọc tự nhiên: giữ N giả thuyết tốt nhất mỗi bước dựa trên hàm fitness, dùng toán tử lai ghép theo cặp, đột biến tùy chọn để tăng sự đa dạng.',
          'Sơ đồ tiến hóa tự nhiên: quần thể (Population) qua Chọn lọc tự nhiên (Natural Selection) chỉ còn cá thể thích nghi (Adaptive individual); Đột biến (Mutation) tạo biến thể mới trong quần thể; chọn lọc tự nhiên giữ lại biến thể thích nghi ⇒ qua tiến hóa (Evolution) biến thể đó chiếm ưu thế trong quần thể.',
          'Pseudo-code GENETIC-ALGORITHM(population, fitness) returns an individual (AIMA Figure 4.7): repeat: weights ← WEIGHTED-BY(population, fitness); population2 ← empty list; for i = 1 to SIZE(population): parent1, parent2 ← WEIGHTED-RANDOM-CHOICES(population, weights, 2); child ← REPRODUCE(parent1, parent2); if (small random probability) then child ← MUTATE(child); add child to population2; population ← population2; until có cá thể đủ tốt (fit enough) hoặc hết thời gian; return cá thể tốt nhất theo fitness. (population = danh sách có thứ tự các cá thể; weights = fitness tương ứng.)',
          'Pseudo-code REPRODUCE(parent1, parent2): n ← LENGTH(parent1); c ← số ngẫu nhiên từ 1 đến n; return APPEND(SUBSTRING(parent1, 1, c), SUBSTRING(parent2, c + 1, n)) ⇒ lai ghép 1 điểm cắt, sinh MỘT con.'
        ]
      },
      {
        heading: '3. Hàm thích nghi (Fitness Function)',
        items: [
          'Fitness f(x) đo mức "tốt" của một cá thể (lời giải ứng viên); fitness càng CAO càng dễ được chọn làm bố mẹ.',
          'Thiết kế theo bài toán: chuỗi bit ⇒ số bit đúng / số bit 1; tìm mật khẩu ⇒ số ký tự đúng vị trí; 8-queens ⇒ số cặp hậu KHÔNG tấn công nhau (tối đa C(8,2) = 28); cực đại hàm g(x) ⇒ f(x) = g(x); bài toán cực tiểu chi phí ⇒ đổi thành f = 1/(1 + cost) hoặc f = C_max − cost để fitness luôn dương.',
          'Mã hóa cá thể (nhiễm sắc thể): chuỗi bit (giải mã x nhị phân → thập phân), chuỗi ký tự, hoán vị (TSP), dãy số (8-queens: hàng của hậu ở từng cột).',
          'VD GA cho 8-queens (AIMA Figure 4.5, chuỗi số = hàng của quân hậu mỗi cột): (a) quần thể đầu 24748552, 32752411, 24415124, 32543213; (b) fitness 24, 23, 20, 11 (Σ = 78) ⇒ xác suất chọn 31%, 29%, 26%, 14%; (c) chọn lọc ghép cặp (32752411, 24748552) và (32752411, 24415124) — 32543213 bị loại; (d) lai ghép: cặp 1 cắt sau gen 3 ⇒ 32748552, 24752411; cặp 2 cắt sau gen 5 ⇒ 32752124, 24415411; (e) đột biến 1 gen ⇒ 32748152, 24752411, 32252124, 24415417.'
        ]
      },
      {
        heading: '4. Chọn lọc Bánh xe Roulette (Roulette Wheel Selection)',
        items: [
          'Mỗi cá thể chiếm một "múi" trên bánh xe tỷ lệ với fitness: p_i = f_i / Σf_j. Quay bánh xe = sinh số ngẫu nhiên r ∈ [0, 1).',
          'Các bước: (1) Tính tổng fitness Σf; (2) Tính p_i cho từng cá thể; (3) Tính xác suất tích lũy q_i = p_1 + ... + p_i; (4) Với mỗi số r, chọn cá thể đầu tiên có q_i ≥ r (tức q_{i−1} < r ≤ q_i). Lặp N lần để chọn N bố mẹ (một cá thể có thể được chọn nhiều lần).',
          'VD: 4 cá thể A, B, C, D có fitness 12, 5, 8, 15 ⇒ Σf = 40 (bảng bên dưới). r = 0.52 ⇒ 0.425 < 0.52 ≤ 0.625 ⇒ chọn C; r = 0.81 ⇒ chọn D; r = 0.10 ⇒ chọn A.',
          'Số lần kỳ vọng được chọn khi quay N lần = N·p_i (VD quay 4 lần: D được chọn kỳ vọng 4 × 0.375 = 1.5 lần).',
          'Nhược điểm: cá thể fitness rất lớn chiếm gần hết bánh xe ⇒ hội tụ sớm; fitness âm thì không dùng được (phải dịch fitness). Biến thể khác: Tournament selection (chọn k cá thể ngẫu nhiên, lấy con tốt nhất), Elitism (giữ nguyên vài cá thể tốt nhất sang thế hệ sau).'
        ],
        table: {
          columns: ['Cá thể', 'Fitness f_i', 'p_i = f_i/Σf', 'Tích lũy q_i', 'Khoảng r'],
          rows: [
            ['A', '12', '12/40 = 0.300', '0.300', '[0, 0.300]'],
            ['B', '5', '5/40 = 0.125', '0.425', '(0.300, 0.425]'],
            ['C', '8', '8/40 = 0.200', '0.625', '(0.425, 0.625]'],
            ['D', '15', '15/40 = 0.375', '1.000', '(0.625, 1.000]']
          ]
        }
      },
      {
        heading: '5. Lai ghép (Crossover) & Đột biến (Mutation) — cách trình bày',
        items: [
          'Lai ghép 1 điểm cắt: chọn vị trí cắt k, con 1 = đầu của P1 + đuôi của P2, con 2 = đầu của P2 + đuôi của P1. VD cắt sau bit 5: P1 = 10110|010, P2 = 01001|111 ⇒ C1 = 10110|111, C2 = 01001|010.',
          'Lai ghép 2 điểm cắt: hoán đổi đoạn GIỮA 2 điểm cắt. VD P1 = 11|0011|01, P2 = 00|1100|10 ⇒ C1 = 11|1100|01, C2 = 00|0011|10. Lai đồng nhất (uniform): mỗi gen lấy ngẫu nhiên từ P1 hoặc P2.',
          'Xác suất lai ghép p_c (thường 0.6–0.9): với mỗi cặp bố mẹ sinh r, nếu r < p_c thì lai ghép, ngược lại con = bản sao bố mẹ.',
          'Đột biến: với MỖI gen sinh r, nếu r < p_m (rất nhỏ, ≈ 0.001–0.05 hoặc 1/độ dài chuỗi) thì lật bit 0 ↔ 1 (hoặc đổi ký tự/giá trị ngẫu nhiên). VD C1 = 10110111, đột biến bit thứ 3 ⇒ 10010111.',
          'Sau mỗi thế hệ: tính lại fitness của con, so sánh với thế hệ trước (fitness trung bình / tốt nhất) để thấy quần thể có tiến bộ không. Dừng khi đạt fitness mục tiêu, hết số thế hệ, hoặc fitness không cải thiện.',
          'Vai trò: Selection = khai thác (giữ gen tốt); Crossover = kết hợp các khối gen tốt của bố mẹ; Mutation = khám phá, giữ đa dạng, tránh kẹt cực trị cục bộ.'
        ]
      }
    ],
    formulas: [
      'Chu trình: Initialization → Evaluation → Selection → Crossover → Mutation → (lặp lại đến khi đạt ngưỡng Fitness)',
      'Lai ghép 1 điểm cắt: (A1|A2) + (B1|B2) → (A1|B2) & (B1|A2)',
      'Roulette Wheel: p_i = f_i / Σf_j ; q_i = p_1 + ... + p_i ; chọn i khi q_{i−1} < r ≤ q_i',
      'Số lần kỳ vọng được chọn = N·p_i ; 8-queens: fitness tối đa = C(8,2) = 28',
      'REPRODUCE: c ~ U{1..n}; child = parent1[1..c] + parent2[c+1..n]',
      '8-queens: fitness 24, 23, 20, 11 ⇒ Σ = 78 ⇒ p ≈ 31%, 29%, 26%, 14%'
    ],
    flashcards: [
      {
        q: 'Kể tên 5 bước trong biểu đồ của Genetic Algorithm?',
        a: 'Initialization (Khởi tạo) → Evaluation (Đánh giá Fitness) → Selection (Chọn lọc) → Crossover (Lai ghép) → Mutation (Đột biến).'
      },
      {
        q: 'Vai trò của Đột biến (Mutation) trong GA là gì?',
        a: 'Tạo sự đa dạng di truyền, giúp quần thể không bị hội tụ sớm vào cực trị cục bộ.'
      },
      {
        q: 'Quần thể có fitness 10, 30, 20, 40. Xác suất chọn từng cá thể theo Roulette Wheel?',
        a: 'Σf = 100 ⇒ p = 0.1, 0.3, 0.2, 0.4; tích lũy q = 0.1, 0.4, 0.6, 1.0.'
      },
      {
        q: 'Lai ghép 1 điểm cắt sau bit 3: P1 = 110|0101, P2 = 001|1010. Kết quả?',
        a: 'C1 = 110|1010 = 1101010; C2 = 001|0101 = 0010101.'
      },
      {
        q: 'Vì sao xác suất đột biến p_m phải nhỏ?',
        a: 'p_m lớn làm GA thành tìm kiếm ngẫu nhiên, phá hủy các gen tốt đã chọn lọc; p_m nhỏ vừa đủ để giữ đa dạng và thoát cực trị cục bộ.'
      },
      {
        q: 'Viết pseudo-code GENETIC-ALGORITHM (AIMA).',
        a: 'repeat: weights ← WEIGHTED-BY(population, fitness); population2 ← rỗng; lặp SIZE(population) lần: chọn parent1, parent2 bằng WEIGHTED-RANDOM-CHOICES; child ← REPRODUCE(parent1, parent2); với xác suất nhỏ child ← MUTATE(child); thêm vào population2; population ← population2; until đủ tốt hoặc hết thời gian; return cá thể tốt nhất.'
      },
      {
        q: 'Hàm REPRODUCE(parent1, parent2) làm gì?',
        a: 'Chọn ngẫu nhiên c ∈ [1, n], trả về SUBSTRING(parent1, 1, c) nối SUBSTRING(parent2, c+1, n) — lai ghép 1 điểm cắt sinh một con.'
      },
      {
        q: 'Mật khẩu "hoilamgi": lai ro1kanhi (3) với haikx6tg (2) cắt sau ký tự 4 được gì?',
        a: 'ro1kx6tg (fitness 1) và haikanhi (fitness 4); đột biến tiếp có thể cho ro1kxmtg (2) hoặc haikbnhi (3) ⇒ đột biến có thể làm tốt hơn hoặc kém hơn.'
      }
    ]
  },
  {
    id: 'ch4',
    code: 'AI.4',
    title: 'Tìm kiếm trong Môi trường Phức tạp (Local Search)',
    sourceFile: 'AI.4-Search in Complex Environments [6-7].pdf (36 slides)',
    examWeight: 'Trung bình',
    summary: 'Tìm kiếm cục bộ (Local Search) cho các bài toán tối ưu hóa (n-Queens, TSP) khi chỉ cần trạng thái đích tốt nhất: định nghĩa bài toán local search, Hill-Climbing và các biến thể, Simulated Annealing và lịch làm nguội, Evolutionary Algorithms, tìm kiếm trong không gian liên tục (Discretization, Gradient Descent, Newton-Raphson, SGD).',
    keyPoints: [
      {
        heading: '1. Local Search là gì? Khác gì Tree Search?',
        items: [
          'Bài toán tối ưu: biết độ hữu dụng U = u(s) của mỗi trạng thái (biểu diễn factored, VD s = (x, y)); tìm s* = argmax_{s∈S} u(s).',
          'Ý tưởng: bắt đầu từ một lời giải (trạng thái) hiện tại và cải thiện dần bằng cách di chuyển sang trạng thái "láng giềng" tốt hơn (chuỗi các local moves).',
          'Khác Tree Search: (1) không biết trước trạng thái đích nhưng tính được utility; (2) thường không có trạng thái đầu rõ ràng, đường đi và chi phí đường đi KHÔNG quan trọng; (3) không có cây tìm kiếm, chỉ lưu trạng thái hiện tại ⇒ tốn rất ít bộ nhớ, code đơn giản.',
          'Ứng dụng: Goal-based agent (tìm trạng thái đích tốt trước khi lập kế hoạch đường đi); Utility-based agent (luôn đi sang trạng thái kề có utility cao hơn — dùng cho không gian lớn / online search); Tối ưu tổng quát (VD: SGD huấn luyện mạng nơ-ron).',
          'Nhắc lại Uninformed/Informed Search: lập kế hoạch đường đi tốt nhất từ trạng thái đầu cho trước đến trạng thái đích cho trước; thường có đảm bảo đầy đủ và tối ưu (BFS, A*, IDS); nhược điểm: thường phải duyệt phần lớn không gian tìm kiếm ⇒ tốn nhiều thời gian và bộ nhớ.',
          'Tối ưu tổng quát (General optimization): u(s) có thể thay bằng một hàm mục tiêu (objective function) tổng quát; local search là heuristic hiệu quả để tìm lời giải tốt trong không gian tìm kiếm phức tạp (VD SGD huấn luyện mạng nơ-ron = cực tiểu hóa sai số dự đoán).'
        ]
      },
      {
        heading: '2. Định nghĩa một bài toán Local Search (4 yếu tố)',
        items: [
          'State space (Không gian trạng thái lớn cỡ nào?) — State representation (biểu diễn factored) — Objective function (thay cho goal state) — Local neighborhood (thay cho hàm chuyển trạng thái).',
          'n-Queens: đặt n quân hậu không cùng hàng, cột, đường chéo. 4-Queens bất kỳ: C(16,4) = 1820 trạng thái; giới hạn mỗi cột 1 quân: 4⁴ = 256 trạng thái. Biểu diễn: hàng của quân hậu ở mỗi cột, VD (2, 3, 2, 3). Hàm mục tiêu: tối thiểu số cặp xung đột (utility = −conflicts). Láng giềng: di chuyển 1 quân hậu trong cột của nó.',
          'VD 8-Queens: trạng thái hiện tại h = 17, nước đi cục bộ tốt nhất có h = 12 (nhiều lựa chọn h = 12 thì chọn ngẫu nhiên). Hàm mục tiêu giống heuristic của A* nhưng KHÔNG cần admissible.',
          'TSP: tìm chu trình ngắn nhất qua n thành phố. Trạng thái = cả chu trình (không phải từng thành phố!) — một hoán vị, có n! hoán vị. Hàm mục tiêu: độ dài tour. Láng giềng: đảo ngược thứ tự thăm vài thành phố (VD ABDEC → ABCED: đảo thứ tự C, E, D).',
          'Vai trò: Objective function thay cho goal state; Local neighborhood thay cho transition function. Hàm mục tiêu đạt tối ưu tại trạng thái đích.',
          'Phát biểu tối ưu n-Queens: q* = argmax_q −conflicts(q) với ràng buộc (subject to) q có đúng một quân hậu mỗi cột ⇒ ràng buộc này làm bài toán dễ hơn rất nhiều.',
          'Phát biểu tối ưu TSP: π* = argmin_π tourLength(π) s.t. π là hoán vị hợp lệ (sub-tour elimination).',
          'Lưu ý TSP: với uninformed/informed search ta giải bài toán KHÁC — mỗi thành phố là một trạng thái và đường đi là lời giải; trong local search trạng thái là cả tour.',
          'Tìm nước đi tốt nhất 8-Queens: đánh giá hàm mục tiêu cho MỌI láng giềng (di chuyển 1 quân trong cột, giữ nguyên các quân khác) ⇒ tính tất cả giá trị mục tiêu có thể tốn kém.',
          'VD 4-Queens (biểu diễn vị trí bất kỳ trên bàn cờ): trạng thái (a2, b3, b4, c1) có 2 cặp xung đột ⇒ utility = −2; lời giải 0 xung đột ⇒ utility = 0 (tối ưu tại trạng thái đích).',
          'VD 4-Queens chiến lược cải thiện (mỗi bước di chuyển 1 quân hậu trong cột để giảm xung đột): h = 5 → h = 2 → h = 0 (lời giải).',
          'VD nước đi cục bộ TSP (đảo thứ tự thăm C, E, D): ABDEC → ABCED; tour cũ có 2 cạnh cắt nhau (B–D và C–A), tour mới thay bằng B–C và D–A không cắt nhau ⇒ tour ngắn hơn.'
        ]
      },
      {
        heading: '3. Hill-Climbing Search (Greedy Local Search)',
        items: [
          'Giữ một trạng thái "hiện tại" duy nhất, đi sang láng giềng tốt hơn; dừng khi không có láng giềng nào tốt hơn. Thường bắt đầu từ trạng thái ngẫu nhiên. Cực tiểu hóa: chọn láng giềng có giá trị thấp nhất.',
          'a. Steepest-ascent hill climbing: xét TẤT CẢ láng giềng, chọn láng giềng tốt nhất.',
          'b. Stochastic hill climbing: chọn NGẪU NHIÊN trong các nước đi cải thiện (uphill).',
          'c. First-choice stochastic hill climbing: sinh ngẫu nhiên từng láng giềng một, đi ngay khi gặp láng giềng tốt hơn — tương đương (b) nhưng rẻ hơn nhiều (không phải tính h cho mọi láng giềng).',
          'Random-restart hill climbing: chạy lại nhiều lần với trạng thái đầu ngẫu nhiên, trả về lời giải tốt nhất (áp dụng được cho mọi thuật toán ngẫu nhiên: randomized DFS, k-means...).',
          'Complete/Optimal? KHÔNG — với local search, tối ưu và đầy đủ là một; có thể kẹt tại Local optima (VD 8-queens h = 1 không cải thiện được). Shoulder (vai) / Ridge (sườn, trong không gian nhiều chiều) / Plateau ⇒ dùng sideways moves và momentum.',
          'Hill-climbing là tìm kiếm tham lam (giống greedy best-first search) với hàm mục tiêu đóng vai heuristic thường không admissible; chỉ lưu trạng thái hiện tại (không có cấu trúc dữ liệu frontier) và dừng ngay tại ngõ cụt (dead end).',
          'First-choice stochastic hill climbing chính là điều người ta thường ngụ ý khi nói "stochastic hill climbing".',
          'State space landscape: trục ngang là các trạng thái (láng giềng đặt cạnh nhau), trục dọc là u(s); thoát local maxima ⇒ random-restart; shoulder ⇒ sideways moves + momentum.',
          'Pseudo-code HILL-CLIMBING(problem) returns a state that is a local maximum: current ← problem.INITIAL (thường là trạng thái ngẫu nhiên); while true do: neighbor ← successor có giá trị CAO NHẤT của current; if VALUE(neighbor) ≤ VALUE(current) then return current; current ← neighbor. Cực tiểu hóa: dùng successor có giá trị THẤP NHẤT và điều kiện ≥.'
        ]
      },
      {
        heading: '4. Cực tiểu hóa vs Cực đại hóa, Lồi vs Không lồi',
        items: [
          'Hill climbing ngụ ý cực đại hóa utility; trong tối ưu hóa thường phát biểu bài toán cực tiểu (cost/loss) và gọi là gradient descent. max f(x) ⇔ min −f(x).',
          'Convex problem: một cực trị toàn cục, hàm liên tục trơn ⇒ giải bằng giải tích (f\'(x) = 0). Non-convex: nhiều cực trị địa phương ⇒ khó; nhiều bài toán AI còn rời rạc (hàm mục tiêu không khả vi) ⇒ thường phải chấp nhận cực trị địa phương.'
        ]
      },
      {
        heading: '5. Simulated Annealing (Tôi luyện mô phỏng)',
        items: [
          'Ý tưởng: First-choice stochastic hill climbing + cho phép một số bước đi "xấu" nhưng giảm dần tần suất. Lấy cảm hứng từ quá trình làm nguội có kiểm soát của thủy tinh / kim loại.',
          'Quy ước bài toán CỰC TIỂU (năng lượng): ΔE = VALUE(next) − VALUE(current). Nếu ΔE ≤ 0 (tốt hơn) ⇒ luôn chấp nhận; nếu ΔE > 0 (xấu hơn) ⇒ chấp nhận với xác suất P = e^(−ΔE/T) (tiêu chuẩn Metropolis–Hastings).',
          'Bài toán CỰC ĐẠI (pseudo-code trong bài): ΔE = VALUE(current) − VALUE(next) ⇒ bước xấu có ΔE > 0, P = e^(−ΔE/T) (cùng dạng với cực tiểu); sách AIMA gốc định nghĩa ngược ΔE = VALUE(next) − VALUE(current) ⇒ bước xấu ΔE < 0, P = e^(ΔE/T). Hai cách viết tương đương — khi làm bài ghi rõ ΔE định nghĩa thế nào.',
          'Lịch làm nguội (Cooling schedule): Classic: T_t = T₀ / log(1 + t); Exponential (Kirkpatrick, Gelatt & Vecchi 1983 — phổ biến nhất): T_t = T₀·α^t với 0.8 < α < 1; Fast (Szu & Hartley 1987): T_t = T₀ / (1 + t).',
          'Chọn T₀ sao cho xác suất chấp nhận một bước trung bình ở t = 0 là p₀ = e^(−ΔE/T₀) ≈ 0.8–0.9 (thận trọng: dùng ΔE của bước tệ nhất). Dừng khi T < ε. Lịch tốt nhất thường tìm bằng thử-sai.',
          'Đảm bảo: nếu T giảm đủ chậm (lịch classic) thì SA tìm được tối ưu toàn cục với xác suất tiến tới 1 — nhưng quá chậm, không thực tế.',
          'Annealing hướng tới trạng thái năng lượng thấp: ΔE âm nghĩa là lời giải tốt hơn; giảm nhiệt độ ⇒ giảm cơ hội chấp nhận bước xấu (tần suất giảm dần khi tiến gần lời giải).',
          'Tiêu chí chấp nhận dùng phần âm của hàm mũ: biến thay đổi do bước xấu thành xác suất chấp nhận exp(−ΔE/T) phụ thuộc nhiệt độ.',
          'Dừng: T không bao giờ về đúng 0 mà chỉ rất nhỏ ⇒ dừng khi T < ε (ε là hằng số rất nhỏ). Mục tiêu chọn lịch: xác suất kẹt cực trị địa phương thấp. Cách chọn T₀ (p₀ ≈ 0.8–0.9) chỉ là quy tắc kinh nghiệm (rule of thumb).',
          'Giải pháp thực tế: chấp nhận kết quả gần tối ưu (suboptimal) và xác định lịch làm nguội cùng kiểu nước đi cục bộ tốt nhất bằng thực nghiệm.',
          'Pseudo-code SIMULATED-ANNEALING(problem, schedule) returns a solution state (bản cực đại): current ← problem.INITIAL (thường ngẫu nhiên); for t = 1 to ∞ do: T ← schedule(t); if T = 0 then return current; next ← một successor chọn NGẪU NHIÊN của current; ΔE ← VALUE(current) − VALUE(next); if ΔE ≤ 0 then current ← next (luôn nhận bước tốt — giảm năng lượng); else current ← next chỉ với xác suất e^(−ΔE/T). Bài toán cực tiểu: dùng ΔE = VALUE(next) − VALUE(current).',
          'Đồ thị xác suất chấp nhận trạng thái xấu exp(−ΔE/T) theo −ΔE (từ −100 đến 0) với T = 100, 50, 10, 1: mọi đường đều bằng 1 khi ΔE = 0 và giảm khi bước xấu hơn; T càng lớn đường càng cao (tại −ΔE = −100: T = 100 ⇒ e^(−1) ≈ 0.37; T = 50 ⇒ e^(−2) ≈ 0.14; T = 10 ≈ 0), T = 1 gần như bằng 0 ngay khi ΔE > 0.',
          'Đồ thị so sánh lịch làm nguội T(t)/T₀ với t = 0–100: Classic giảm CHẬM nhất (vẫn ≈ 0.2 tại t = 100); Fast và Exponential α = 0.8 giảm nhanh nhất, gần 0 sau khoảng 20 bước; Exponential α = 0.9 giảm về ≈ 0 sau khoảng 40 bước.',
          'Minh họa (cực tiểu): một bước "xấu" ban đầu (initial bad local move) đi lên dốc giúp thoát khỏi cực tiểu địa phương, sau đó các bước tốt dẫn xuống cực tiểu sâu hơn.'
        ]
      },
      {
        heading: '6. Evolutionary Algorithms (Thuật toán tiến hóa)',
        items: [
          'Metaheuristic tối ưu dựa trên QUẦN THỂ, mô phỏng tiến hóa sinh học: Reproduction (chọn ngẫu nhiên theo xác suất tỷ lệ fitness), Random recombination (crossover), Random mutation, lặp qua nhiều thế hệ.',
          'VD 8-queens: cá thể = nhiễm sắc thể ghi hàng của quân hậu ở mỗi cột (VD 16257483); fitness = số cặp quân hậu KHÔNG tấn công nhau (tối đa 28).',
          'Cá thể (Individual) = biểu diễn trạng thái dưới dạng nhiễm sắc thể (chromosome); các cá thể sau chọn lọc, lai ghép, đột biến tạo thành thế hệ kế tiếp (next generation).',
          'VD GA cho 8-queens (AIMA Figure 4.5): (a) quần thể đầu 24748552, 32752411, 24415124, 32543213; (b) fitness 24, 23, 20, 11 (Σ = 78) ⇒ xác suất chọn 31%, 29%, 26%, 14%; (c) chọn lọc ghép cặp (32752411, 24748552) và (32752411, 24415124) — 32543213 không được chọn; (d) lai ghép 1 điểm: cặp 1 cắt sau gen 3 ⇒ 32748552, 24752411; cặp 2 cắt sau gen 5 ⇒ 32752124, 24415411; (e) đột biến 1 gen: 32748152, 24752411 (không đổi), 32252124, 24415417 ⇒ thế hệ kế tiếp.',
          'Minh họa lai ghép trên bàn cờ 8-queens: bố mẹ 32752411 và 24748552 cắt sau gen 3 ⇒ con 32748552 (3 cột đầu lấy từ 32752411, 5 cột sau lấy từ 24748552); mỗi chữ số = hàng của quân hậu trong cột tương ứng.'
        ]
      },
      {
        heading: '7. Tìm kiếm trong không gian liên tục',
        items: [
          'Discretization (Rời rạc hóa): dùng lưới khoảng cách δ để biến không gian liên tục thành đồ thị trạng thái nguyên tử, rồi tìm kiếm như bình thường (thường cần lưới mịn hơn).',
          'Gradient: ∇f(x) = (∂f/∂x₁, ∂f/∂x₂, ..., ∂f/∂x_k). Tìm cực trị bằng cách giải ∇f(x) = 0.',
          'Gradient Descent (= steepest-ascent hill climbing cho bài toán cực tiểu) với bước nhảy α (thường giảm dần): lặp x ← x − α·∇f(x).',
          'Newton-Raphson: dùng nghịch đảo ma trận Hessian H_ij = ∂²f/∂x_i∂x_j làm bước nhảy tối ưu: x ← x − H_f⁻¹(x)·∇f(x).',
          'Có thể kẹt ở cực tiểu địa phương nếu không gian không lồi ⇒ dùng simulated annealing, momentum...',
          'Stochastic Gradient Descent (SGD): khi không biết công thức hàm mục tiêu, dùng mẫu ngẫu nhiên từ dữ liệu huấn luyện để xấp xỉ gradient.',
          'Các nội dung thuyết trình nhóm: Tối ưu GD — Momentum, Nesterov Accelerated Gradient (NAG); Biến thể GD — Batch GD (toàn bộ dữ liệu mỗi bước), Stochastic GD (1 mẫu mỗi bước), Mini-batch GD (một nhóm nhỏ mỗi bước); Stopping criteria (số vòng lặp tối đa, gradient đủ nhỏ, hàm mất mát không giảm nữa).',
          'Bài toán local search trong không gian liên tục: State space kích thước VÔ HẠN; State representation x = (x_1, x_2, ..., x_k); Objective function min f(x); Local neighborhood: thay đổi nhỏ của x_1, ..., x_k.',
          'Gradient ∇f(x) = đánh giá ma trận Jacobian tại x. Ma trận Hessian = đạo hàm riêng bậc hai của f.',
          'SGD: nếu chỉ biết giá trị hàm mục tiêu tại các điểm cố định (training data) là mẫu ngẫu nhiên ⇒ dùng một phần chúng để xấp xỉ gradient (giống stochastic hill climbing dùng nước đi ngẫu nhiên); gọi là "stochastic" vì dùng mẫu ngẫu nhiên để quyết định nước đi cục bộ tiếp theo.',
          'Rời rạc hóa bằng đồ thị: dùng trạng thái nguyên tử (atomic states) và tạo đồ thị làm hàm chuyển trạng thái; VD bản đồ Romania → đồ thị các thành phố (đỉnh = thành phố, cạnh = đường đi).',
          'VD rời rạc hóa mê cung: phủ lưới rời rạc (discretization grid) lên mê cung, mỗi ô là một trạng thái ⇒ tìm đường từ trạng thái đầu (initial state) đến trạng thái đích (goal state) bằng tìm kiếm trên lưới.',
          'Tìm kiếm trong không gian liên tục với hàm mất mát (loss function) bằng gradient descent sẽ được học lại ở phần học tham số (parameter learning) trong học từ ví dụ (machine learning).'
        ]
      },
      {
        heading: '8. Cực trị cục bộ (Local) và Cực trị toàn cục (Global)',
        items: [
          'Cực đại toàn cục (global maximum): trạng thái có giá trị hàm mục tiêu tốt nhất trong TOÀN BỘ không gian trạng thái — đây là lời giải tối ưu.',
          'Cực đại cục bộ (local maximum): tốt hơn MỌI láng giềng của nó nhưng kém cực đại toàn cục. Hill-Climbing dừng tại đây vì không còn bước đi cải thiện (VD 8-queens: trạng thái h = 1, mọi nước đi đều làm h ≥ 1).',
          'Plateau (cao nguyên): vùng phẳng, các láng giềng có giá trị BẰNG nhau ⇒ không biết đi hướng nào. Flat local maximum: không có lối ra; Shoulder (vai): phẳng nhưng còn đường đi lên ⇒ cho phép sideways moves (giới hạn số bước đi ngang, VD 100).',
          'Ridge (sườn núi): chuỗi cực đại cục bộ nằm xen kẽ, mỗi bước đơn lẻ đều đi xuống ⇒ khó leo trong không gian nhiều chiều.',
          'Với bài toán cực tiểu (cost/h) thì đổi vai: local minimum / global minimum. Hàm lồi (convex) chỉ có 1 cực trị ⇒ cực trị cục bộ cũng là toàn cục.',
          'Cách thoát cực trị cục bộ: Random-restart (khởi động lại từ trạng thái ngẫu nhiên), Simulated Annealing (chấp nhận bước xấu theo xác suất), Sideways moves (đi ngang trên plateau), GA (đột biến + quần thể đa dạng), Momentum (trong Gradient Descent).'
        ],
        table: {
          columns: ['Thuật toán', 'Có thể kẹt cực trị cục bộ?', 'Lý do / Cách thoát'],
          rows: [
            [
              'Steepest-ascent Hill-Climbing',
              'Có',
              'Chỉ đi lên, dừng khi không có láng giềng tốt hơn'
            ],
            [
              'Random-restart Hill-Climbing',
              'Giảm mạnh',
              'Nhiều điểm xuất phát; xác suất thành công mỗi lần p ⇒ kỳ vọng cần 1/p lần chạy'
            ],
            [
              'Simulated Annealing',
              'Có thể thoát',
              'Chấp nhận bước xấu với P = e^(−ΔE/T); T giảm đủ chậm ⇒ tiến tới tối ưu toàn cục'
            ],
            [
              'Genetic Algorithm',
              'Có thể thoát',
              'Tìm song song nhiều cá thể, đột biến tạo đa dạng'
            ],
            [
              'Gradient Descent',
              'Có (hàm không lồi)',
              'Dừng khi ∇f = 0; dùng momentum / SGD / khởi tạo lại'
            ]
          ]
        }
      },
      {
        heading: '9. Random-Restart Hill-Climbing',
        items: [
          'Ý tưởng: "Nếu lần đầu không thành công, thử lại": thực hiện một loạt Hill-Climbing từ các trạng thái đầu NGẪU NHIÊN, giữ lại kết quả tốt nhất, dừng khi tìm thấy đích (hoặc hết số lần chạy).',
          'Đầy đủ với xác suất tiến tới 1 (cuối cùng sẽ sinh ra chính trạng thái đích làm điểm xuất phát).',
          'Nếu mỗi lần Hill-Climbing thành công với xác suất p thì số lần khởi động lại kỳ vọng = 1/p. VD p = 0.14 ⇒ cần khoảng 1/0.14 ≈ 7 lần chạy (6 lần thất bại + 1 lần thành công).',
          'Cách trình bày bài tập: mỗi lần restart ghi trạng thái đầu → các bước leo (bảng láng giềng + h) → trạng thái dừng và giá trị; cuối cùng so sánh và chọn kết quả tốt nhất.'
        ]
      },
      {
        heading: '10. Simulated Annealing — Xác suất chấp nhận & Vai trò của nhiệt độ T',
        items: [
          'Các bước 1 vòng lặp: (1) Tính T theo lịch làm nguội; nếu T ≈ 0 thì dừng; (2) Chọn NGẪU NHIÊN một láng giềng next; (3) Tính ΔE; (4) Nếu tốt hơn ⇒ đi luôn; nếu xấu hơn ⇒ sinh r ∈ [0,1), đi khi r < P = e^(−ΔE/T), ngược lại ở yên.',
          'T CAO ⇒ −ΔE/T ≈ 0 ⇒ P ≈ 1: chấp nhận gần như mọi bước xấu ⇒ đi ngẫu nhiên, KHÁM PHÁ rộng không gian (exploration), dễ thoát cực trị cục bộ.',
          'T THẤP ⇒ P → 0: hầu như chỉ nhận bước tốt hơn ⇒ hành xử như Hill-Climbing, KHAI THÁC (exploitation) vùng hiện tại để hội tụ.',
          'ΔE càng lớn (bước càng xấu) ⇒ P càng nhỏ. Tức P phụ thuộc cả "độ xấu" của bước đi và nhiệt độ.',
          'Vì vậy T phải giảm DẦN: đầu quá trình khám phá, cuối quá trình hội tụ. Giảm quá nhanh ⇒ giống Hill-Climbing, dễ kẹt; giảm quá chậm ⇒ tốn thời gian.',
          'VD cùng bước xấu ΔE = 4 (bảng bên dưới): T = 100 ⇒ gần như luôn nhận; T = 1 ⇒ gần như luôn từ chối.'
        ],
        table: {
          columns: ['Nhiệt độ T', '−ΔE/T (ΔE = 4)', 'P = e^(−ΔE/T)', 'Ý nghĩa'],
          rows: [
            ['100', '−0.04', '≈ 0.961', 'Nhận 96% bước xấu — khám phá'],
            ['10', '−0.4', '≈ 0.670', 'Nhận 67% — cân bằng'],
            ['1', '−4', '≈ 0.018', 'Nhận 1.8% — gần như Hill-Climbing']
          ]
        }
      }
    ],
    formulas: [
      's* = argmax_{s∈S} u(s) ; max f(x) ⇔ min −f(x)',
      'SA: nếu ΔE = VALUE(next) − VALUE(current) cho cực tiểu, hoặc ΔE = VALUE(current) − VALUE(next) cho cực đại (pseudo-code) ⇒ bước xấu có ΔE > 0, P(accept) = e^(−ΔE/T); nếu định nghĩa ngược (AIMA gốc, cực đại: ΔE = VALUE(next) − VALUE(current)) ⇒ bước xấu ΔE < 0, P = e^(ΔE/T)',
      'Cooling: T_t = T₀/log(1+t) ; T_t = T₀·α^t (0.8<α<1) ; T_t = T₀/(1+t)',
      'Gradient Descent: x ← x − α·∇f(x) ; Newton-Raphson: x ← x − H⁻¹·∇f(x)',
      '4-Queens: C(16,4) = 1820 → 4⁴ = 256 (mỗi cột 1 quân)',
      'n-Queens: q* = argmax_q −conflicts(q) s.t. mỗi cột một quân hậu',
      'TSP: π* = argmin_π tourLength(π) s.t. π là hoán vị hợp lệ',
      'Gradient: ∇f(x) = (∂f/∂x_1, ..., ∂f/∂x_k) ; Hessian H_ij = ∂²f/∂x_i∂x_j',
      'SA (bản cực đại trong pseudo-code): ΔE = VALUE(current) − VALUE(next); nhận nếu ΔE ≤ 0, ngược lại nhận với xác suất e^(−ΔE/T)',
      'GA 8-queens: p_i = f_i/Σf, VD 24/78 ≈ 31%',
      'TSP local move: ABDEC → ABCED (đảo thứ tự C, E, D)'
    ],
    flashcards: [
      {
        q: 'Simulated Annealing khắc phục nhược điểm gì của Hill-Climbing?',
        a: 'Cho phép chấp nhận bước đi xấu hơn với xác suất e^(−ΔE/T) giảm dần theo nhiệt độ T, giúp thoát khỏi cực trị cục bộ.'
      },
      {
        q: 'Ba biến thể của Hill-Climbing?',
        a: 'Steepest-ascent (chọn láng giềng tốt nhất), Stochastic (chọn ngẫu nhiên trong các bước cải thiện), First-choice stochastic (sinh ngẫu nhiên từng láng giềng, đi ngay khi tốt hơn). Thêm Random-restart để thoát cực trị địa phương.'
      },
      {
        q: 'Lịch làm nguội phổ biến nhất?',
        a: 'Exponential cooling: T_t = T₀·α^t với 0.8 < α < 1 (Kirkpatrick, Gelatt & Vecchi, 1983).'
      },
      {
        q: 'Batch, Stochastic và Mini-batch Gradient Descent khác nhau ở đâu?',
        a: 'Số mẫu dùng để tính gradient mỗi bước: toàn bộ dữ liệu / 1 mẫu ngẫu nhiên / một nhóm nhỏ mẫu.'
      },
      {
        q: 'Phân biệt cực đại cục bộ và cực đại toàn cục?',
        a: 'Cực đại cục bộ tốt hơn mọi láng giềng nhưng không phải tốt nhất cả không gian; cực đại toàn cục là trạng thái tốt nhất trong toàn bộ không gian trạng thái.'
      },
      {
        q: 'SA đang ở T = 5, gặp bước xấu ΔE = 2. Xác suất chấp nhận? Nếu T = 0.5?',
        a: 'T = 5: P = e^(−2/5) = e^(−0.4) ≈ 0.670. T = 0.5: P = e^(−4) ≈ 0.018 ⇒ nhiệt độ thấp gần như không nhận bước xấu.'
      },
      {
        q: 'Mỗi lần Hill-Climbing thành công với xác suất 0.25. Random-restart cần trung bình bao nhiêu lần chạy?',
        a: '1/p = 1/0.25 = 4 lần.'
      },
      {
        q: 'Vì sao Hill-Climbing được gọi là greedy local search? Nó lưu gì trong bộ nhớ?',
        a: 'Vì luôn đi sang láng giềng tốt nhất/tốt hơn như greedy best-first search, dùng hàm mục tiêu như heuristic (thường không admissible); chỉ lưu trạng thái hiện tại, không có frontier, dừng tại ngõ cụt.'
      },
      {
        q: 'Trong TSP, trạng thái của local search khác gì so với uninformed/informed search?',
        a: 'Local search: trạng thái là cả tour (một hoán vị, n! trạng thái). Uninformed/informed search: mỗi thành phố là một trạng thái và đường đi là lời giải.'
      },
      {
        q: 'Định nghĩa bài toán local search trong không gian liên tục (4 yếu tố)?',
        a: 'State space vô hạn; biểu diễn x = (x_1, ..., x_k); hàm mục tiêu min f(x); láng giềng = thay đổi nhỏ của x_1, ..., x_k.'
      },
      {
        q: 'Khi nào dừng Simulated Annealing?',
        a: 'Khi T < ε (hằng số rất nhỏ), vì T không bao giờ giảm về đúng 0.'
      },
      {
        q: 'Viết pseudo-code HILL-CLIMBING (bài toán cực đại).',
        a: 'current ← problem.INITIAL; lặp: neighbor ← successor giá trị cao nhất; if VALUE(neighbor) ≤ VALUE(current) return current; current ← neighbor. (Cực tiểu: successor thấp nhất, điều kiện ≥.)'
      },
      {
        q: 'Trong pseudo-code SIMULATED-ANNEALING, khi nào thuật toán dừng và next được chọn thế nào?',
        a: 'Dừng khi T = schedule(t) = 0 (trả về current); next là một successor chọn NGẪU NHIÊN của current (không phải tốt nhất).'
      },
      {
        q: 'Trong lịch làm nguội Classic, Fast, Exponential (α = 0.8, 0.9), lịch nào giảm nhiệt chậm nhất?',
        a: 'Classic T_t = T₀/log(1+t) — vẫn khoảng 0.2·T₀ sau 100 bước; Fast và Exponential giảm gần về 0 sau vài chục bước.'
      },
      {
        q: 'Quần thể GA 8-queens có fitness 24, 23, 20, 11. Xác suất chọn từng cá thể?',
        a: 'Σ = 78 ⇒ 24/78 ≈ 31%, 23/78 ≈ 29%, 20/78 ≈ 26%, 11/78 ≈ 14%.'
      },
      {
        q: 'Hai cách rời rạc hóa không gian liên tục để dùng thuật toán tìm kiếm thông thường?',
        a: '(1) Dùng trạng thái nguyên tử và tạo đồ thị làm hàm chuyển trạng thái (VD bản đồ → đồ thị thành phố); (2) phủ lưới khoảng cách δ (thường cần lưới mịn hơn nhiều), VD mê cung: mỗi ô lưới là một trạng thái.'
      },
      {
        q: 'Trong TSP, đảo thứ tự thăm C, E, D của tour ABDEC cho tour nào và vì sao tốt hơn?',
        a: 'ABCED; loại bỏ 2 cạnh cắt nhau (B–D, C–A) thay bằng B–C, D–A ⇒ tour ngắn hơn.'
      }
    ]
  },
  {
    id: 'ch5',
    code: 'AI.5',
    title: 'Bài toán Thỏa mãn Ràng buộc (CSP)',
    sourceFile: 'AI.5-Constraint Satisfaction Problems [9-10].pdf (52 slides)',
    examWeight: 'Trung bình',
    summary: 'Biểu diễn bài toán bằng bộ ba (X, D, C), đồ thị ràng buộc, phân loại miền & ràng buộc, lan truyền ràng buộc (Node/Arc/Path/k-Consistency, AC-3, Alldiff), Backtracking với MRV/Degree/LCV/Forward Checking/MAC, Backjumping & Constraint Learning, Local Search Min-Conflicts và khai thác cấu trúc bài toán (Tree-CSP, Cutset Conditioning, Tree Decomposition, Symmetry Breaking).',
    keyPoints: [
      {
        heading: '1. Định nghĩa CSP',
        items: [
          'Tìm kiếm truyền thống: trạng thái là "hộp đen" (biểu diễn nguyên tử). CSP: biểu diễn factored — tập biến, mỗi biến nhận giá trị từ miền của nó. Mục tiêu: phép gán ĐẦY ĐỦ và NHẤT QUÁN.',
          'CSP = (X, D, C): X = {X_1, ..., X_n} tập biến; D = {D_1, ..., D_n} miền giá trị; C tập ràng buộc chỉ ra các tổ hợp giá trị được phép.',
          'Assignment {X_i = v_i}; Consistent (legal) assignment: không vi phạm ràng buộc nào; Complete assignment: mọi biến đều được gán; Partial assignment: còn biến chưa gán; Solution = phép gán đầy đủ VÀ nhất quán.',
          'VD Tô màu bản đồ Úc: X = {WA, NT, Q, NSW, V, SA, T}; D_i = {red, green, blue}; C: các vùng kề nhau khác màu (SA ≠ WA, SA ≠ NT, SA ≠ Q, SA ≠ NSW, SA ≠ V, WA ≠ NT, NT ≠ Q, Q ≠ NSW, NSW ≠ V). T (Tasmania) không kề vùng nào.',
          'Constraint graph: nút = biến, cạnh nối 2 biến cùng tham gia một ràng buộc nhị phân ⇒ giúp phân tích cấu trúc và chia để trị.',
          'Mỗi miền D_i là tập các giá trị cho phép {v_1, ..., v_k}.',
          'CSP biểu diễn trạng thái bằng cặp biến/giá trị với ràng buộc tường minh ⇒ cho phép dùng các heuristic độc lập miền (domain-independent heuristics).'
        ]
      },
      {
        heading: '2. Phân loại miền và ràng buộc',
        items: [
          'Miền rời rạc hữu hạn: tô màu bản đồ, 8-queens, Sudoku (kích thước miền lớn nhất ký hiệu d). Rời rạc vô hạn: lập lịch công việc không có deadline — cần ngôn ngữ ràng buộc ngầm (VD T_1 + d_1 ≤ T_2). Liên tục: lập lịch quan sát kính thiên văn — giải bằng quy hoạch tuyến tính / tối ưu lồi.',
          'Unary constraint (1 biến, VD SA ≠ green); Binary constraint (2 biến, VD SA ≠ WA); Global / Higher-order constraint (số biến bất kỳ, VD Alldiff — mọi biến nhận giá trị khác nhau).',
          'VD ràng buộc toàn cục — bài toán mật mã số học (cryptarithmetic) TWO + TWO = FOUR: biến F, T, U, W, R, O cùng ràng buộc Alldiff; thêm các biến phụ C_1, C_2, C_3 (biến nhớ — carry) cho từng cột cộng; biểu diễn bằng constraint hypergraph: nút tròn = biến, nút vuông = ràng buộc n-ngôi nối tới mọi biến tham gia.'
        ]
      },
      {
        heading: '3. Lan truyền ràng buộc (Constraint Propagation / Inference)',
        items: [
          'Dùng ràng buộc để GIẢM số giá trị hợp lệ của biến, tạo tính nhất quán cục bộ: Node, Arc, Path, k-consistency.',
          'Node Consistency (1-consistency): mọi giá trị trong miền X_i thỏa ràng buộc đơn (VD SA ≠ green ⇒ xóa green khỏi D(SA)).',
          'Arc Consistency (2-consistency): X_i arc-consistent với X_j nếu ∀x ∈ D_i, ∃y ∈ D_j thỏa ràng buộc trên cung (X_i, X_j). CÓ HƯỚNG — phải kiểm tra cả (X_i, X_j) và (X_j, X_i). Giới hạn: không phát hiện được xung đột như tô tam giác bằng 2 màu.',
          'AC-3: hàng đợi chứa mọi cung; lấy cung (X_i, X_j) gọi REVISE; nếu D_i bị thu hẹp thì đẩy lại mọi cung (X_k, X_i) vào hàng đợi; dừng khi hàng đợi rỗng hoặc có miền rỗng (vô nghiệm). Độ phức tạp: mỗi cung được chèn tối đa d lần, mỗi lần kiểm tra O(d²) ⇒ O(c·d³) (c = số cung).',
          'Path Consistency (3-consistency): {X_i, X_j} path-consistent với X_m nếu mọi phép gán nhất quán {X_i = a, X_j = b} đều có giá trị X_m thỏa ràng buộc trên {X_i, X_m} và {X_m, X_j}.',
          'k-Consistency: với mọi tập k−1 biến và mọi phép gán nhất quán, luôn gán được giá trị nhất quán cho biến thứ k. Strong k-consistency: nhất quán với k, k−1, ..., 1. CSP strongly n-consistent giải được trong O(n²d), nhưng thiết lập n-consistency tốn hàm mũ cả thời gian và bộ nhớ.',
          'Alldiff: nếu m biến tham gia mà chỉ có tổng cộng n giá trị khác nhau và m > n ⇒ không thể thỏa. Kỹ thuật: lần lượt loại biến có miền đơn (singleton) và xóa giá trị đó khỏi miền các biến còn lại.',
          'Sudoku: 81 biến (A1..I9), miền {1..9} (ô đã điền có miền đơn), 27 ràng buộc Alldiff (9 hàng, 9 cột, 9 ô 3x3). AC-3 có thể giải trọn Sudoku dễ mà không cần tìm kiếm.',
          'Cách truyền thống chỉ kiểm tra ràng buộc TRONG lúc tìm kiếm; Inference (lan truyền ràng buộc) nhằm thiết lập tính nhất quán cục bộ ở các phần khác nhau của đồ thị ràng buộc ⇒ giảm mạnh không gian tìm kiếm, áp dụng TRƯỚC hoặc TRONG lúc backtracking.',
          'Đồ thị node-consistent nếu MỌI biến đều node-consistent.',
          'Phân tích AC-3: n = số biến, d = kích thước miền lớn nhất, c = số ràng buộc nhị phân (cung); mỗi cung (X_k, X_i) được chèn vào hàng đợi tối đa d lần vì X_i chỉ có tối đa d giá trị để xóa.',
          'Giới hạn Arc Consistency (động lực cho Path Consistency): không phát hiện được mâu thuẫn nhiều biến (VD tô đồ thị tam giác chỉ bằng 2 màu).'
        ]
      },
      {
        heading: '4. Backtracking Search & Heuristics',
        items: [
          'Backtracking = DFS + thứ tự biến + fail-on-violation. CSP có tính GIAO HOÁN (thứ tự gán không quan trọng) ⇒ mỗi nút chỉ gán 1 biến ⇒ hệ số rẽ nhánh giảm từ n·d (ở gốc) xuống d.',
          'MRV (Minimum Remaining Values / "fail-first"): chọn biến có ít giá trị hợp lệ còn lại nhất.',
          'Degree Heuristic (phá hòa cho MRV): chọn biến tham gia nhiều ràng buộc nhất với các biến CHƯA gán (VD bản đồ Úc: SA có bậc 5 ⇒ chọn đầu tiên).',
          'LCV (Least-Constraining Value / "fail-last"): chọn GIÁ TRỊ loại bỏ ít lựa chọn nhất của các biến lân cận.',
          'Forward Checking: khi gán X, xóa khỏi miền các biến Y chưa gán kề X những giá trị không nhất quán. Hạn chế: không phát hiện mâu thuẫn giữa các biến chưa gán với nhau.',
          'MAC (Maintaining Arc Consistency): sau khi gán X_i, chạy AC-3 với hàng đợi khởi tạo bằng các cung (X_j, X_i) cho mọi X_j chưa gán kề X_i, lan truyền đệ quy ⇒ phát hiện mâu thuẫn sớm hơn Forward Checking.',
          'Commutativity: thứ tự áp dụng một tập hành động không quan trọng (VD gán WA = red rồi SA = blue giống gán ngược lại).',
          'Cải tiến backtracking: (1) "fail on violation" tốt hơn ⇒ lọc (filtering) miền; (2) chọn thứ tự biến (SELECT-UNASSIGNED-VARIABLE) và thứ tự giá trị (ORDER-DOMAIN-VALUES) tốt hơn.',
          'Trực giác MRV: tỉa nhánh sớm bằng cách nhận diện biến bị ràng buộc chặt nhất. Degree heuristic dùng phá hòa vì MRV có thể trả về nhiều biến cùng số giá trị (đặc biệt lúc bắt đầu); mục tiêu: giảm hệ số rẽ nhánh cho các lựa chọn sau bằng cách ràng buộc sớm các biến lân cận.',
          'Lý do LCV "fail-last": chỉ cần MỘT lời giải nên thử trước các giá trị có khả năng thành công cao nhất.',
          'MRV, LCV, Degree cùng MAC và Conflict-Directed Backjumping là những trụ cột của các solver hiện đại.',
          'Pseudo-code BACKTRACKING-SEARCH(csp) = BACKTRACK(csp, {}). BACKTRACK(csp, assignment): nếu assignment đầy đủ ⇒ trả về assignment; var ← SELECT-UNASSIGNED-VARIABLE(csp, assignment); với mỗi value trong ORDER-DOMAIN-VALUES(csp, var, assignment): nếu value nhất quán với assignment ⇒ thêm {var = value}; inferences ← INFERENCE(csp, var, assignment); nếu inferences ≠ failure ⇒ thêm inferences vào csp, result ← BACKTRACK(csp, assignment), nếu result ≠ failure ⇒ trả về result; gỡ inferences khỏi csp; gỡ {var = value}; hết giá trị ⇒ trả về failure.',
          'Ba điểm cắm heuristic trong BACKTRACK: SELECT-UNASSIGNED-VARIABLE (MRV, Degree); ORDER-DOMAIN-VALUES (LCV); INFERENCE (Forward Checking, MAC) ⇒ lọc miền ngay sau mỗi phép gán.',
          'VD Forward Checking trên bản đồ Úc (thứ tự WA, NT, Q, NSW, V, SA, T; miền ban đầu {R, G, B}): sau WA = red ⇒ xóa red khỏi NT, SA; sau Q = green ⇒ xóa green khỏi NT, SA, NSW ⇒ NT = {B}, SA = {B}, NSW = {R, B}; sau V = blue ⇒ xóa blue khỏi NSW, SA ⇒ NSW = {R}, D(SA) RỖNG ⇒ phát hiện thất bại, phải quay lui (dù NT và SA đều chỉ còn blue và kề nhau — FC không phát hiện sớm hơn).',
          'Cây tìm kiếm backtracking trên bản đồ Úc: gốc = phép gán rỗng; mức 1 gán WA (red / green / blue — 3 nhánh); mức 2 (dưới WA = red) gán NT (green / blue — red bị loại vì vi phạm WA ≠ NT); mức 3 (dưới NT = green) gán Q (red / blue) ⇒ mỗi mức chỉ gán 1 biến, nhánh vi phạm ràng buộc bị cắt ngay (fail-on-violation).',
          'Forward Checking vs MAC: FC là phương pháp lan truyền ràng buộc ĐƠN GIẢN áp dụng TRONG lúc tìm kiếm (kiểm tra arc consistency cho mọi biến chưa gán nối với X vừa gán); MAC là phương án MẠNH HƠN thay thế FC — chạy kiểm tra arc consistency đầy đủ (như AC-3).'
        ]
      },
      {
        heading: '5. Intelligent Backtracking & Constraint Learning',
        items: [
          'Chronological backtracking: quay lui về biến ngay trước đó — có thể lãng phí (VD tô lại Tasmania khi SA thất bại).',
          'Intelligent backtracking: quay lui thẳng về biến GÂY RA thất bại. Conflict set: tập biến đã gán trực tiếp làm miền của một biến trở thành rỗng.',
          'Backjumping: nhảy về biến gần nhất trong conflict set. Conflict-Directed Backjumping (CBJ): khi X_j thất bại, quay về biến gần nhất X_i trong conf(X_j) và cập nhật conf(X_i) ← conf(X_i) ∪ conf(X_j) − {X_i}.',
          'Constraint learning: lưu lại nguyên nhân mâu thuẫn để không lặp lại. No-good: tập biến/giá trị tối thiểu từ conflict set gây ra thất bại — được thêm thành ràng buộc mới hoặc lưu cache. Là kỹ thuật quan trọng nhất của các CSP solver hiện đại.',
          'Conflict set sâu hơn trong CBJ: tập các biến ĐỨNG TRƯỚC đã khiến biến hiện tại (cùng mọi biến phía sau) không có lời giải nhất quán.'
        ]
      },
      {
        heading: '6. Local Search cho CSP — Min-Conflicts',
        items: [
          'Complete-state formulation: mọi biến đều được gán (kể cả vi phạm ràng buộc); mỗi bước đổi giá trị 1 biến.',
          'Min-conflicts: chọn một biến đang xung đột → xét mọi giá trị trong miền → chọn giá trị làm số xung đột với các biến khác nhỏ nhất → lặp đến khi có lời giải hoặc đạt số bước tối đa.',
          'Hiệu năng: giải bài toán 1 triệu quân hậu trung bình chỉ ~50 bước (backtracking gặp khó khi N > 100); lập lịch kính thiên văn Hubble giảm từ 3 tuần xuống 10 phút. Landscape có nhiều plateau ⇒ dùng sideways moves.',
          'Ưu điểm local search cho CSP: yêu cầu bộ nhớ thấp và rất nhanh trên bài toán cực lớn; heuristic cốt lõi là Min-conflicts. Lập lịch Hubble: thời gian lập lịch cho công việc của một tuần giảm từ 3 tuần xuống 10 phút.',
          'VD 8-queens: min-conflicts tìm ra lời giải chỉ trong 2 bước.',
          'Pseudo-code MIN-CONFLICTS(csp, max_steps): current ← một phép gán ĐẦY ĐỦ ban đầu; for i = 1 to max_steps: nếu current là lời giải ⇒ trả về current; var ← một biến đang xung đột chọn NGẪU NHIÊN trong csp.VARIABLES; value ← giá trị v làm CONFLICTS(csp, var, v, current) nhỏ nhất; gán var = value trong current; hết vòng lặp ⇒ trả về failure.',
          'VD 8-queens bằng min-conflicts: mỗi bước chọn một quân hậu (cột) đang xung đột; số ghi trên từng ô của cột = số xung đột nếu đặt hậu vào ô đó; dời hậu tới ô có số xung đột nhỏ nhất (hòa ⇒ chọn ngẫu nhiên); sau bước 2 hậu được đặt vào ô có 0 xung đột ⇒ lời giải.',
          'Chi tiết VD 8-queens 2 bước (min-conflicts): bước 1 — hậu xung đột ở cột 8, số xung đột theo hàng là 2, 2, 1, 2, 3, 1, 2 ⇒ có 2 ô hòa cùng 1 xung đột, chọn một ô (phá hòa); bước 2 — hậu ở cột 6, các ô có 3, 3, 2, 3, 2, 3, 0 ⇒ dời tới ô 0 xung đột (hàng cuối) ⇒ lời giải.'
        ]
      },
      {
        heading: '7. Cấu trúc bài toán (The Structure of Problems)',
        items: [
          'Independent subproblems: các thành phần liên thông rời nhau (VD Tasmania). Với n biến, miền d, mỗi bài toán con c biến: độ phức tạp giảm từ O(d^n) xuống O((n/c)·d^c) — từ hàm mũ thành tuyến tính theo n.',
          'Tree-structured CSP: đồ thị ràng buộc không chu trình (giữa 2 biến chỉ có 1 đường) ⇒ giải trong O(n·d²) bằng sắp xếp topo + Directional Arc Consistency (DAC).',
          'Cutset Conditioning: tìm cycle cutset S (bỏ S thì đồ thị thành cây); với mỗi phép gán nhất quán cho S, tỉa miền láng giềng rồi giải cây còn lại bằng TREE-CSP-SOLVER. Độ phức tạp O(d^c·(n−c)·d²) với c = |S|; tốt khi đồ thị "gần là cây"; tìm cutset nhỏ nhất là NP-hard; bộ nhớ tuyến tính.',
          'Tree Decomposition: gộp các biến liên kết chặt thành meganode tạo cây các bài toán con. Điều kiện: mỗi biến xuất hiện trong ít nhất 1 meganode; 2 biến có ràng buộc phải cùng xuất hiện trong ít nhất 1 meganode; biến xuất hiện ở 2 meganode thì phải có mặt ở mọi meganode trên đường nối chúng.',
          'Tree width w = kích thước meganode lớn nhất − 1 ⇒ O(n·d^(w+1)). Tree Decomposition thường nhanh hơn (w < c + 1); Cutset Conditioning tiết kiệm bộ nhớ hơn nhiều (tuyến tính so với hàm mũ theo w).',
          'Value symmetry: hoán vị màu cho d! lời giải tương đương. Symmetry-breaking constraint (VD NT < SA < WA) giảm không gian tìm kiếm d! lần.',
          'Mục tiêu: phân tích cấu trúc đồ thị ràng buộc để tăng tốc tìm kiếm (như con người phân rã thế giới thực thành bài toán con độc lập). Phương pháp: tìm thành phần liên thông; biến đổi cấu trúc đồ thị (cây, cutset, phân rã). Cấu trúc bài toán quyết định tính giải được (tractability).',
          'Cycle cutset: bỏ S thì phần còn lại là cây HOẶC rừng cây (forest of trees); Cutset Conditioning cực mạnh khi c nhỏ.',
          'Symmetry-breaking constraint: ràng buộc thứ tự tùy ý thêm vào để loại các đường tìm kiếm đối xứng (NT < SA < WA ép thứ tự theo bảng chữ cái).',
          'Pseudo-code TREE-CSP-SOLVER(csp): n ← số biến; root ← một biến bất kỳ; X ← TOPOLOGICALSORT(X, root); for j = n down to 2: MAKE-ARC-CONSISTENT(PARENT(X_j), X_j), không làm được ⇒ failure; for i = 1 to n: assignment[X_i] ← giá trị bất kỳ nhất quán trong D_i, không có ⇒ failure; trả về assignment.',
          'Hình minh họa Tree-CSP: (a) cây ràng buộc A–B, C–B, B–D, D–E, D–F; (b) sắp xếp topo A, B, C, D, E, F — mỗi biến đứng SAU nút cha của nó, các cạnh chỉ nối về phía trước.',
          'VD Cutset Conditioning bản đồ Úc: chọn cycle cutset S = {SA}; bỏ SA khỏi đồ thị thì phần còn lại (chuỗi WA–NT–Q–NSW–V và T rời) là rừng cây ⇒ gán SA từng màu, xóa màu đó khỏi miền láng giềng rồi giải cây bằng TREE-CSP-SOLVER.',
          'TREE-CSP-SOLVER — đầu vào (inputs): csp với các thành phần X, D, C; khởi tạo assignment ← phép gán rỗng (empty assignment) trước khi chọn root và sắp xếp topo.'
        ]
      },
      {
        heading: '8. Dạng bài: Đặc tả CSP và vẽ đồ thị ràng buộc',
        items: [
          'Trình bày đủ 3 phần: Variables X = {...} (mỗi đối tượng cần quyết định là 1 biến); Domains D_i = {...} (ghi rõ cho từng biến nếu khác nhau, kể cả ràng buộc đơn đã thu hẹp miền); Constraints C — liệt kê TỪNG ràng buộc dưới dạng biểu thức (A ≠ B, X < Y, Alldiff(...), X + Y = 10...).',
          'Đồ thị ràng buộc: mỗi biến là 1 nút; mỗi ràng buộc NHỊ PHÂN là 1 cạnh nối 2 biến; ràng buộc đơn không vẽ cạnh (ghi vào miền); ràng buộc toàn cục (Alldiff nhiều biến) vẽ thành nút vuông nối tới các biến (constraint hypergraph) hoặc tách thành các cạnh ≠ từng cặp.',
          'Từ đồ thị suy ra: bậc (degree) của mỗi nút ⇒ dùng cho Degree heuristic; các thành phần liên thông ⇒ bài toán con độc lập; đồ thị có phải cây không ⇒ Tree-CSP O(n·d²); cutset nhỏ nhất.',
          'Số cung (arc) cho AC-3 = 2 × số cạnh (mỗi cạnh có 2 chiều).'
        ]
      },
      {
        heading: '9. Dạng bài: Backtracking + Forward Checking (trình bày dạng bảng)',
        items: [
          'Backtracking: (1) Nếu phép gán đầy đủ ⇒ trả về lời giải; (2) chọn biến chưa gán (theo thứ tự đề cho hoặc MRV → Degree); (3) lần lượt thử từng giá trị (theo thứ tự đề cho hoặc LCV); (4) nếu giá trị nhất quán với các biến đã gán ⇒ gán và đệ quy; nếu đệ quy thất bại ⇒ gỡ gán, thử giá trị kế; (5) hết giá trị ⇒ QUAY LUI (backtrack) về biến trước.',
          'Forward Checking: sau mỗi phép gán X = v, với mọi biến Y CHƯA gán kề X, xóa khỏi D(Y) các giá trị mâu thuẫn với X = v. Nếu một miền bị RỖNG ⇒ thất bại ngay, gỡ phép gán X = v (không cần đi sâu thêm).',
          'Bảng trình bày: Bước | Biến được gán = giá trị | Miền còn lại của từng biến chưa gán (sau FC) | Ghi chú (miền rỗng ⇒ quay lui). Gạch các giá trị bị xóa để người chấm dễ thấy.',
          'Kết hợp MRV: sau FC, chọn biến có miền còn ít giá trị nhất làm biến kế tiếp; hòa thì dùng Degree (nhiều ràng buộc với biến chưa gán nhất), còn hòa thì theo thứ tự chữ cái.',
          'Kết luận: ghi phép gán đầy đủ cuối cùng và kiểm tra lại mọi ràng buộc; nêu số lần quay lui (nếu đề hỏi).'
        ]
      },
      {
        heading: '10. Dạng bài: Chạy tay thuật toán AC-3',
        items: [
          'REVISE(X_i, X_j): với mỗi x trong D_i, nếu KHÔNG có y ∈ D_j thỏa ràng buộc (x, y) thì xóa x khỏi D_i; trả về true nếu có xóa.',
          'AC-3: Queue = tất cả các cung (2 chiều mỗi ràng buộc). Lặp: lấy (X_i, X_j) ra; nếu REVISE xóa giá trị: nếu D_i rỗng ⇒ trả về FALSE (vô nghiệm); ngược lại thêm mọi cung (X_k, X_i) với X_k là láng giềng của X_i, X_k ≠ X_j (nếu chưa có trong hàng đợi). Hàng đợi rỗng ⇒ TRUE.',
          'VD: X, Y, Z có miền {1, 2, 3}, ràng buộc X < Y, Y < Z. Queue ban đầu: (X,Y), (Y,X), (Y,Z), (Z,Y). Bảng bên dưới cho kết quả X = 1, Y = 2, Z = 3 mà không cần tìm kiếm.',
          'Lưu ý: AC-3 chỉ đảm bảo arc consistency — mọi miền còn ≥ 1 giá trị KHÔNG có nghĩa là chắc chắn có nghiệm (VD tô 3 vùng kề nhau bằng 2 màu vẫn arc-consistent).'
        ],
        table: {
          columns: ['Bước', 'Cung xét', 'Giá trị bị xóa', 'Miền sau REVISE', 'Cung thêm vào Queue'],
          rows: [
            ['1', '(X, Y)', 'X = 3 (không có Y > 3)', 'D(X) = {1, 2}', 'Không (X chỉ kề Y)'],
            [
              '2',
              '(Y, X)',
              'Y = 1 (không có X < 1)',
              'D(Y) = {2, 3}',
              '(Z, Y) — đã có trong Queue'
            ],
            ['3', '(Y, Z)', 'Y = 3 (không có Z > 3)', 'D(Y) = {2}', '(X, Y)'],
            ['4', '(Z, Y)', 'Z = 1, Z = 2 (cần Z > 2)', 'D(Z) = {3}', 'Không (Z chỉ kề Y)'],
            ['5', '(X, Y)', 'X = 2 (cần X < 2)', 'D(X) = {1}', 'Không'],
            ['—', 'Queue rỗng', '—', 'X = {1}, Y = {2}, Z = {3}', 'Kết thúc: TRUE']
          ]
        }
      }
    ],
    formulas: [
      'CSP = (X, D, C) ; Solution = complete + consistent assignment',
      'AC-3: O(c·d³) ; Strongly n-consistent: O(n²d)',
      'Independent subproblems: O(d^n) → O((n/c)·d^c)',
      'Tree-CSP: O(n·d²) ; Cutset: O(d^c·(n−c)·d²) ; Tree decomposition: O(n·d^(w+1))',
      'CBJ: conf(X_i) ← conf(X_i) ∪ conf(X_j) − {X_i}',
      'MIN-CONFLICTS: value = argmin_v CONFLICTS(csp, var, v, current)',
      'TREE-CSP-SOLVER: for j = n..2: MAKE-ARC-CONSISTENT(PARENT(X_j), X_j); for i = 1..n: gán X_i giá trị nhất quán'
    ],
    flashcards: [
      {
        q: 'MRV và LCV khác nhau thế nào?',
        a: 'MRV chọn BIẾN tiếp theo (ít giá trị hợp lệ nhất — fail-first); LCV chọn GIÁ TRỊ cho biến đó (ít ràng buộc các biến khác nhất — fail-last).'
      },
      {
        q: 'Forward Checking khác MAC thế nào?',
        a: 'FC chỉ xóa giá trị ở các biến chưa gán KỀ biến vừa gán; MAC chạy AC-3 lan truyền đệ quy nên phát hiện được cả mâu thuẫn giữa các biến chưa gán với nhau.'
      },
      {
        q: 'Vì sao CSP dạng cây giải được trong thời gian tuyến tính?',
        a: 'Sắp xếp topo các biến, thiết lập directional arc consistency từ lá lên gốc rồi gán từ gốc xuống — không bao giờ phải quay lui ⇒ O(n·d²).'
      },
      {
        q: 'No-good là gì?',
        a: 'Tập tối thiểu các biến và giá trị (lấy từ conflict set) gây ra thất bại; được ghi lại thành ràng buộc mới để tìm kiếm không lặp lại sai lầm.'
      },
      {
        q: 'Trong AC-3, khi REVISE(X_i, X_j) xóa giá trị thì thêm cung nào vào hàng đợi? Vì sao?',
        a: 'Thêm mọi cung (X_k, X_i) với X_k là láng giềng của X_i, trừ X_j — vì D_i bị thu hẹp có thể làm các giá trị của X_k mất "chỗ dựa" trong D_i.'
      },
      {
        q: 'Đồ thị ràng buộc có 6 cạnh. Hàng đợi ban đầu của AC-3 có bao nhiêu cung?',
        a: '12 cung (mỗi ràng buộc nhị phân sinh 2 cung có hướng).'
      },
      {
        q: 'Forward Checking phát hiện thất bại khi nào?',
        a: 'Khi sau một phép gán, miền của một biến chưa gán kề biến vừa gán bị xóa hết (miền rỗng) ⇒ gỡ phép gán đó và thử giá trị khác ngay.'
      },
      {
        q: 'Vì sao trong AC-3 mỗi cung (X_k, X_i) được chèn vào hàng đợi tối đa d lần?',
        a: 'Cung chỉ được chèn lại khi D_i bị thu hẹp, mà X_i có tối đa d giá trị để xóa ⇒ tối đa d lần; mỗi lần REVISE O(d²) ⇒ tổng O(c·d³).'
      },
      {
        q: 'Vì sao cần Degree heuristic khi đã có MRV?',
        a: 'MRV có thể trả về nhiều biến cùng số giá trị còn lại (nhất là lúc bắt đầu) ⇒ Degree phá hòa bằng cách chọn biến tham gia nhiều ràng buộc nhất với biến chưa gán, giảm hệ số rẽ nhánh về sau.'
      },
      {
        q: 'Vì sao LCV được gọi là "fail-last"?',
        a: 'Vì chỉ cần một lời giải nên ưu tiên thử giá trị có khả năng thành công cao nhất (loại ít lựa chọn của láng giềng nhất).'
      },
      {
        q: 'Ưu điểm của local search (min-conflicts) cho CSP?',
        a: 'Bộ nhớ thấp, rất nhanh trên bài toán cực lớn (VD 1 triệu quân hậu ~50 bước; lập lịch Hubble từ 3 tuần còn 10 phút).'
      },
      {
        q: 'Trong pseudo-code BACKTRACK, bước INFERENCE nằm ở đâu và xử lý thế nào khi thất bại?',
        a: 'Ngay sau khi thêm {var = value}: inferences ← INFERENCE(csp, var, assignment); nếu ≠ failure thì thêm vào csp và đệ quy; nếu đệ quy thất bại thì gỡ inferences rồi gỡ {var = value} và thử giá trị kế.'
      },
      {
        q: 'Bản đồ Úc, FC với thứ tự WA = red, Q = green, V = blue: biến nào có miền rỗng?',
        a: 'SA — sau WA = red mất red, sau Q = green mất green, sau V = blue mất blue ⇒ D(SA) rỗng ⇒ quay lui.'
      },
      {
        q: 'Min-conflicts chọn biến nào để sửa ở mỗi bước?',
        a: 'Một biến đang xung đột được chọn NGẪU NHIÊN; sau đó gán giá trị làm số xung đột nhỏ nhất. Dừng khi có lời giải hoặc hết max_steps (trả về failure).'
      },
      {
        q: 'Cycle cutset nhỏ nhất của bản đồ Úc là gì?',
        a: '{SA} — bỏ SA thì đồ thị còn lại là cây/rừng cây (chuỗi WA–NT–Q–NSW–V và T).'
      },
      {
        q: 'Thứ tự hai vòng lặp trong TREE-CSP-SOLVER?',
        a: 'Vòng 1 từ j = n xuống 2: làm arc-consistent cung (PARENT(X_j), X_j) (từ lá lên gốc); vòng 2 từ i = 1 đến n: gán giá trị nhất quán (từ gốc xuống) — không cần quay lui.'
      },
      {
        q: 'Trong cây backtracking tô màu bản đồ Úc, sau WA = red thì nút NT có mấy nhánh con? Vì sao?',
        a: '2 nhánh (NT = green, NT = blue); NT = red bị loại ngay vì vi phạm WA ≠ NT (fail-on-violation).'
      }
    ]
  },
  {
    id: 'ch6',
    code: 'AI.6',
    title: 'Tìm kiếm Đối kháng & Trò chơi (Minimax & Alpha-Beta)',
    sourceFile: 'AI.6 - Adversarial Search and Games [11-12].pdf (45 slides)',
    examWeight: 'RẤT CAO (Câu 1 Đề 1 & Câu 2 Đề 3)',
    summary: 'Nền tảng tìm kiếm đối kháng (định nghĩa hình thức trò chơi, zero-sum), Minimax, trò chơi nhiều người (Maxⁿ), Cắt tỉa Alpha-Beta, Heuristic Minimax với hàm đánh giá (Shannon), Monte Carlo Tree Search và Game AI hiện đại (AlphaGo).',
    keyPoints: [
      {
        heading: '1. Nền tảng tìm kiếm đối kháng',
        items: [
          'Trò chơi là lĩnh vực nghiên cứu AI sớm nhất (Turing, Shannon, Wiener, Zuse — thập niên 1950). Lý do: dễ định nghĩa, khó giải, mang tính chiến lược, cạnh tranh, đòi hỏi tính toán lớn.',
          'Hai tác tử cạnh tranh: MAX muốn cực đại utility; MIN muốn cực tiểu utility của MAX. Zero-sum: một bên được thì bên kia mất (VD cờ vua: Trắng muốn thắng, Đen muốn Trắng thua).',
          'Đặc điểm: 2 người chơi; Deterministic (không ngẫu nhiên sau nước đi); Perfect Information (thấy toàn bộ thông tin); Turn-taking (luân phiên).',
          'Định nghĩa hình thức (6 thành phần): S₀ (trạng thái đầu), PLAYER(s) (ai đi), ACTIONS(s) (nước đi hợp lệ), RESULT(s, a) (trạng thái kế tiếp), TERMINAL(s) (kết thúc ván?), UTILITY(s, p) (điểm thưởng cho người chơi p).',
          'Cây trò chơi tăng theo hàm mũ: cờ vua b ≈ 35, m ≈ 80 ⇒ 35⁸⁰ ≈ 10¹²³ chuỗi nước đi.',
          'Trò chơi là thước đo chuẩn (benchmark) quan trọng của AI vì có luật chơi xác định rõ (well-defined rules), hiệu năng đo được (measurable performance) và thách thức chiến lược ⇒ môi trường lý tưởng để nghiên cứu ra quyết định thông minh.',
          '6 thành phần (S₀, PLAYER, ACTIONS, RESULT, TERMINAL, UTILITY) tạo thành mô hình trò chơi hoàn chỉnh (complete game model) — nền tảng cho Minimax.',
          'Các mốc Game AI: 1951 chương trình chơi game đầu tiên (Christopher Strachey — cờ đam/checkers); 1957 chương trình cờ đam của Arthur Samuel — chương trình đầu tiên học từ kinh nghiệm; 1997 Deep Blue (IBM) thắng vua cờ Garry Kasparov; 2011 IBM Watson thắng Jeopardy! (xử lý ngôn ngữ tự nhiên); 2016 AlphaGo (DeepMind) thắng Lee Sedol — Deep Learning + MCTS; 2017 AlphaZero tự học cờ vua, shogi, cờ vây từ đầu không cần dữ liệu người; 2022+ hướng tới AGI.',
          'Số nút theo độ sâu của cây trò chơi: độ sâu 0 có 1, độ sâu 1 có b, độ sâu 2 có b², độ sâu 3 có b³, …, độ sâu d có b^d. VD cờ vua b ≈ 35: 1; 35; ≈ 1 225; ≈ 42 875; …; 35^d ⇒ máy tính mạnh nhất cũng không duyệt hết ⇒ cần thuật toán tìm kiếm thông minh (Minimax, Alpha-Beta, MCTS).',
          'Classical Search vs Adversarial Search: Classical — MỘT tác tử tìm đường tới đích trong môi trường không chủ động chống lại (môi trường thụ động), VD tìm đường, giải đố, lập kế hoạch đường đi robot, mục tiêu: đạt trạng thái đích; Adversarial — HAI (hoặc nhiều) tác tử có hành động ảnh hưởng đến thành công của nhau, đối thủ CHỦ ĐỘNG ngăn ta đạt mục tiêu, VD cờ vua, cờ vây, tic-tac-toe, mục tiêu: đạt kết quả tốt nhất trước đối thủ.',
          'Zero-sum: U_MAX(s) + U_MIN(s) = 0; MAX thắng: MAX +1, MIN −1; Hòa: 0, 0; MIN thắng: MAX −1, MIN +1 ⇒ phần được của bên này đúng bằng phần mất của bên kia.',
          'VD Tic-Tac-Toe như bài toán tìm kiếm: trạng thái hiện tại đến lượt X (MAX); 3 nước hợp lệ (Bottom-Left, Bottom-Center, Middle-Right); chưa phải trạng thái cuối (bàn chưa đầy, chưa ai thắng) ⇒ utility chưa xác định; từ trạng thái hiện tại sinh mọi nước hợp lệ và trạng thái kế tiếp để dựng cây trò chơi.',
          'Cây trò chơi Tic-Tac-Toe (một phần): các tầng luân phiên MAX (x) – MIN (o) – MAX (x) – …; tầng gốc MAX có 9 nước đi; các lá TERMINAL mang Utility −1 (thua), 0 (hòa), +1 (thắng) theo góc nhìn MAX.',
          'Các trò chơi tiêu biểu trong tìm kiếm đối kháng: Cờ vua (Chess) — chuẩn đánh giá kinh điển (classical benchmark), nền tảng của Minimax và Alpha-Beta; Cờ vây (Go) — không gian tìm kiếm cực lớn (b ≈ 361), truyền cảm hứng cho MCTS và Game AI hiện đại; AlphaGo — hệ thống kết hợp Deep Learning với MCTS, thắng nhà vô địch thế giới cờ vây; Tic-Tac-Toe — ví dụ đơn giản, trực quan để hiểu cây trò chơi, giá trị utility và tìm kiếm đối kháng.',
          'Ý tưởng chính (Key Idea): các trò chơi này có hai tác tử với mục tiêu đối nghịch ⇒ thuật toán tìm kiếm đối kháng giúp tác tử chọn hành động tốt nhất bằng cách dự đoán phản ứng của đối thủ (anticipating the opponent\'s responses).',
          'Mốc Game AI (bổ sung): 2017 AlphaZero tự học cờ vua, shogi, cờ vây từ đầu và vượt qua các chương trình AI tốt nhất hiện có ⇒ học không cần dữ liệu người — mô hình mới; 2022+ Beyond Games: kỹ thuật từ game AI (search, học tăng cường (RL), mạng nơ-ron) thúc đẩy tiến tới AGI ⇒ game AI là bước đệm tới trí tuệ tổng quát hơn; Key Takeaway: từ chương trình dựa trên luật (rule-based) đến hệ thống tự học (self-learning), ý tưởng từ trò chơi thúc đẩy đổi mới về thuật toán, học và suy luận.'
        ]
      },
      {
        heading: '2. Thuật toán Minimax',
        items: [
          'Giá trị Minimax định nghĩa đệ quy: Utility(s) nếu s là trạng thái cuối; max các con nếu đến lượt MAX; min các con nếu đến lượt MIN.',
          'Các bước: duyệt các con → đánh giá đệ quy → áp dụng max/min → trả về giá trị (cài bằng đệ quy).',
          'Độ phức tạp: Thời gian O(b^m), Không gian O(m) nếu sinh lần lượt từng con, O(b·m) nếu sinh tất cả các con cùng lúc. Không khả thi cho cờ vua, cờ vây.',
          'Minimax đảm bảo quyết định tối ưu (guarantees optimal decisions) nhưng thời gian O(b^m) rất tốn kém ⇒ động lực cho Alpha-Beta: duyệt ít nút hơn mà vẫn cùng quyết định.',
          'Pseudo-code MINIMAX-SEARCH(game, state) trả về một action: player ← game.TO-MOVE(state); value, move ← MAX-VALUE(game, state); return move. MAX-VALUE: nếu IS-TERMINAL(state) ⇒ trả về (UTILITY(state, player), null); v ← −∞; với mỗi a trong ACTIONS(state): v2, a2 ← MIN-VALUE(game, RESULT(state, a)); nếu v2 > v ⇒ v, move ← v2, a; trả về (v, move). MIN-VALUE đối xứng: v ← +∞, gọi MAX-VALUE, cập nhật khi v2 < v.',
          'VD cây Minimax 2 tầng: gốc A (MAX) với 3 nước a_1, a_2, a_3 dẫn tới B, C, D (MIN); lá B = (3, 12, 8), C = (2, 4, 6), D = (14, 5, 2) ⇒ B = 3, C = 2, D = 2 ⇒ A = max(3, 2, 2) = 3 ⇒ MAX chọn a_1.'
        ]
      },
      {
        heading: '3. Trò chơi nhiều người (Multiplayer — Maxⁿ)',
        items: [
          'Minimax cổ điển giả định: 2 người, zero-sum, cạnh tranh hoàn toàn. Thực tế: Poker, Diplomacy, MOBA/MMORPG, board game 3+ người.',
          'Mỗi trạng thái cuối gắn VECTOR lợi ích U(s) = (u_1, u_2, ..., u_n). VD 3 người A, B, C: (u_A, u_B, u_C).',
          'Quy tắc Maxⁿ: tại nút của người chơi nào, người đó chọn nút con có vector làm TỐI ĐA lợi ích của chính mình (A max u_A, B max u_B, C max u_C) và đẩy NGUYÊN vector lên. VD: kết quả gốc (1, 2, 6).',
          'Không còn một MAX và một MIN duy nhất; mỗi người chơi hành động ích kỷ.',
          'VD Maxⁿ 3 người (thứ tự tầng A – B – C – A): lá (1,2,6), (4,2,3), (6,1,2), (7,4,1), (5,1,1), (0,5,2), (7,7,1), (5,4,5); tầng C chọn u_C lớn nhất ⇒ (1,2,6), (6,1,2), (0,5,2), (5,4,5); tầng B chọn u_B lớn nhất ⇒ (1,2,6) [2 > 1], (0,5,2) [5 > 4]; gốc A chọn u_A lớn nhất ⇒ (1,2,6) [1 > 0] ⇒ quyết định tối ưu của A cho payoff (1,2,6).'
        ]
      },
      {
        heading: '4. Cắt tỉa Alpha-Beta (Alpha-Beta Pruning)',
        items: [
          'Mục tiêu: duyệt ít nút hơn nhưng cho CÙNG quyết định với Minimax. VD: MINIMAX(root) = max(min(3,12,8), min(2,x,y), min(14,5,2)) = max(3, z, 2) = 3 với z ≤ 2 ⇒ không cần biết x, y.',
          'α: giá trị tốt nhất (lớn nhất) cho MAX dọc đường đi; β: giá trị tốt nhất (nhỏ nhất) cho MIN dọc đường đi. Cắt tỉa khi α ≥ β.',
          'Trường hợp tổng quát: nếu người chơi đã có lựa chọn m (hoặc m\') tốt hơn n thì sẽ không bao giờ đi tới n trong thực tế ⇒ tỉa n.',
          'Độ phức tạp: thứ tự nước đi tệ O(b^m) (như Minimax); thứ tự hoàn hảo O(b^(m/2)) ⇒ độ sâu tìm kiếm hiệu dụng tăng gấp đôi.',
          'Lưu ý thi VKU: Duyệt từ TRÁI sang PHẢI. Ghi rõ nút/nhánh nào bị cắt tỉa và điều kiện α ≥ β.',
          'Hai trường hợp cắt: (1) Alpha cut-off (β ≤ α) tại nút MIN: gốc A (MAX) đã có B = 4 ⇒ α = 4; tại nút C (MIN) sau khi xét D = 1 ⇒ β = 1 ≤ α = 4 ⇒ MIN ép được giá trị ≤ 1 trong khi MAX đã chắc 4 ⇒ tỉa các con còn lại E, F; (2) Beta cut-off (α ≥ β) tại nút MAX: gốc (MIN) đã có D = 1 ⇒ β = 1; tại nút E (MAX) sau F = 0, G = 5 ⇒ α = 5 ≥ β = 1 ⇒ MAX đảm bảo ≥ 5 trong khi MIN đã có lựa chọn ≤ 1 ⇒ tỉa con H.',
          'VD Alpha-Beta từng bước trên cây [B = (3,12,8), C = (2,x,y), D = (14,5,2)], ghi [α, β]: (a) lá 3 ⇒ B [−∞, 3]; (b) lá 12 ⇒ B vẫn [−∞, 3]; (c) lá 8 ⇒ B = [3, 3], gốc [3, +∞]; (d) lá đầu của C = 2 ⇒ C [−∞, 2] ≤ 3 ⇒ tỉa 2 con còn lại của C; (e) lá đầu của D = 14 ⇒ D [−∞, 14], gốc [3, 14]; (f) lá 5 rồi 2 ⇒ D = [2, 2], gốc = [3, 3] ⇒ giá trị gốc 3, cùng kết quả Minimax.',
          'Pseudo-code ALPHA-BETA-SEARCH(game, state): player ← game.TO-MOVE(state); value, move ← MAX-VALUE(game, state, −∞, +∞); return move. MAX-VALUE(game, state, α, β): nếu terminal ⇒ (UTILITY, null); v ← −∞; với mỗi a: v2, a2 ← MIN-VALUE(game, RESULT(state, a), α, β); nếu v2 > v ⇒ v, move ← v2, a; α ← MAX(α, v); nếu v ≥ β ⇒ trả về (v, move); cuối cùng trả về (v, move). MIN-VALUE: v ← +∞; nếu v2 < v ⇒ v, move ← v2, a; β ← MIN(β, v); nếu v ≤ α ⇒ trả về (v, move).'
        ]
      },
      {
        heading: '5. Heuristic Minimax & Hàm đánh giá',
        items: [
          'Heuristic Minimax: như Minimax nhưng dừng ở độ sâu cắt d (Cutoff state) và dùng Eval(s) thay cho Utility(s).',
          'Hàm đánh giá ước lượng utility kỳ vọng của trạng thái chưa kết thúc: EVAL(s, p) ≈ UTILITY(s, p). Yêu cầu: (1) tính NHANH; (2) tương quan với cơ hội thắng; (3) CHÍNH XÁC ở trạng thái cuối: EVAL = UTILITY khi s là terminal.',
          'Dựa trên đặc trưng: Game state → Feature extraction → Evaluation score. VD cờ vua: số tốt, số hậu, độ cơ động của quân, an toàn của vua.',
          'Theo kỳ vọng: loại thế cờ có Thắng 82%, Hòa 16%, Thua 2%, utility Thắng = 1, Hòa = 0.5, Thua = 0 ⇒ EVAL = 0.82·1 + 0.16·0.5 + 0.02·0 = 0.90.',
          'Hàm đánh giá cờ vua của Shannon (1950): Eval(s) = Σ wᵢ·fᵢ(s) (fᵢ = đặc trưng, wᵢ = trọng số). Giá trị quân: Tốt 1, Mã 3, Tượng 3, Xe 5, Hậu 9. VD: Trắng 1Q + 2R + 5P = 9 + 10 + 5 = 24; Đen 1Q + 1R + 4P = 9 + 5 + 4 = 18 ⇒ Eval = +6 > 0 ⇒ Trắng đang hơn (Eval < 0: Đen hơn).',
          'Công thức Heuristic Minimax tại độ sâu d: H-MINIMAX(s, d) = EVAL(s, MAX) nếu IS-CUTOFF(s, d); max_a H-MINIMAX(RESULT(s, a), d + 1) nếu lượt MAX; min_a H-MINIMAX(RESULT(s, a), d + 1) nếu lượt MIN. So sánh: Minimax: Terminal state → Utility(s); Heuristic Minimax: Cutoff state → Eval(s).',
          'Hàm đánh giá tốt ước lượng xác suất thắng (probability of winning) và cho xấp xỉ NHANH của giá trị utility thật.',
          'Pipeline tìm kiếm heuristic hiện đại (6 bước): Current Position (thế cờ hiện tại) → Minimax Search Tree (xen kẽ tầng MAX/MIN) → Alpha-Beta Pruning (tỉa nhánh không ảnh hưởng quyết định) → Cutoff Depth (dừng ở độ sâu cắt thay vì đi tiếp) → Evaluation Function (chấm điểm thế cờ chưa kết thúc bằng đặc trưng: vật chất/material, độ cơ động/mobility, an toàn vua, kiểm soát trung tâm) → Best Move (nước có giá trị đánh giá cao nhất ở gốc) ⇒ ra quyết định mạnh trong thời gian tính toán giới hạn.',
          'Pipeline heuristic — thành phần & mục tiêu: Minimax Search Tree dựng cây bằng cách duyệt các nước đi có thể, xen kẽ tầng MAX (nước của ta) và MIN (nước đối thủ); Alpha-Beta loại nhánh không ảnh hưởng kết quả ⇒ tăng hiệu quả tìm kiếm; Cutoff Depth giới hạn độ sâu để kiểm soát chi phí tính toán (computational cost), tiết kiệm thời gian; Best Move chọn nước có điểm đánh giá cao nhất ở gốc; Key Insight: kết hợp tìm kiếm thông minh (Minimax + Alpha-Beta) với đánh giá heuristic ⇒ quyết định mạnh trong thời gian giới hạn; Goal: tìm nước tối đa hóa cơ hội thắng chính xác nhất có thể trong thời gian cho phép.'
        ]
      },
      {
        heading: '6. Monte Carlo Tree Search (MCTS)',
        items: [
          'Vì sao cần MCTS: Alpha-Beta tốt khi hệ số rẽ nhánh nhỏ, có hàm đánh giá tốt, tìm được đủ sâu. Cờ vây: b ≈ 361 ở đầu ván, khó thiết kế hàm đánh giá (giá trị quân không phản ánh chất lượng thế cờ) ⇒ Alpha-Beta kém hấp dẫn.',
          'Playout: ván cờ mô phỏng từ một vị trí đến trạng thái cuối. VD: nước A thắng 58/100 playout (58%), nước B thắng 67/100 (67%) ⇒ B tốt hơn. Cần playout policy phù hợp (chơi hoàn toàn ngẫu nhiên chỉ trả lời "nếu cả hai chơi ngẫu nhiên thì sao?").',
          'Pure Monte Carlo: chạy N mô phỏng, chia đều cho các nước đi, chọn nước có tỷ lệ thắng cao nhất — nhược điểm: không tập trung vào phần hứa hẹn của cây.',
          'Exploitation (khai thác — chọn nút đã cho kết quả tốt, VD 60/79 = 75.9%) vs Exploration (khám phá — chọn nút ít được thử, VD 2/11 = 18.2% nhưng còn bất định). Selection policy cân bằng hai yếu tố này.',
          '4 bước mỗi vòng lặp: (1) Selection — từ gốc đi xuống theo selection policy đến lá/nút mở rộng được; (2) Expansion — thêm nút con mới (0/0); (3) Simulation — playout từ nút mới đến trạng thái cuối theo playout policy; (4) Back-propagation — cập nhật thống kê các nút trên đường đi.',
          'VD (Đen thắng): các nút của Đen tăng cả số thắng và số playout (27/35 → 28/36, 60/79 → 61/80); các nút của Trắng chỉ tăng số playout (16/53 → 16/54, 37/100 → 37/101); nút mới 0/0 → 0/1.',
          'Kết thúc khi hết thời gian, trả về nước đi dẫn tới nút có SỐ PLAYOUT nhiều nhất.',
          'Hạn chế của Alpha-Beta với cờ vây: b lớn ⇒ không thể tìm đủ sâu; nhiều thế cờ khó đánh giá cho đến rất muộn trong ván. Ý tưởng Monte Carlo: nếu không đánh giá chính xác được một thế cờ, ước lượng giá trị bằng cách chơi thử (mô phỏng) từ thế cờ đó NHIỀU lần.',
          'Quy trình playout: Vị trí xuất phát → Nước 1 → Nước 2 → ... → Vị trí kết thúc → Kết quả ván. WinRate(nước) = số mô phỏng thắng / tổng số mô phỏng. Playout ngẫu nhiên trả lời "nếu cả hai chơi ngẫu nhiên thì sao?" trong khi điều ta cần là "nếu cả hai chơi tốt thì sao?" ⇒ cần playout policy phù hợp.',
          'Pure Monte Carlo phân bổ mô phỏng khá trực tiếp/đồng đều giữa các nước đi, trong khi một số phần của cây hứa hẹn hơn hẳn ⇒ cần cơ chế: khám phá trạng thái hứa hẹn; khám phá trạng thái còn bất định; dồn nhiều tính toán hơn vào phần quan trọng của cây ⇒ Monte Carlo Tree Search.',
          'Câu hỏi trung tâm của MCTS: nên khám phá nút nào tiếp theo? Exploration hỏi "Cái gì ta chưa điều tra đủ?"; Exploitation hỏi "Cái gì hiện trông tốt nhất?".',
          'Chu trình 4 bước (Selection → Expansion → Simulation → Back-propagation, rồi lặp lại) là cấu trúc thuật toán trung tâm của MCTS. VD Selection: từ gốc 37/100 chọn nhánh 60/79 vì tỷ lệ thắng cao nhất (exploitation), đi tiếp xuống nút lá 27/35; Expansion thêm nút con mới 0/0 vào 27/35; Simulation: playout ⇒ Đen thắng ⇒ nút mới 0/1.',
          'Tóm tắt một vòng lặp MCTS: chọn nút hứa hẹn → thêm nút mới → mô phỏng ván chơi → cập nhật cây bằng kết quả. Thuật toán: khởi tạo cây trò chơi, lặp SELECT / EXPAND / SIMULATE / BACK-PROPAGATE cho đến khi hết thời gian.',
          'Hai cách ước lượng giá trị thế cờ: Traditional Heuristic Search — dựng cây (Minimax, Alpha-Beta), đánh giá các vị trí không kết thúc bằng hàm heuristic, nhạy với chất lượng hàm đánh giá, hiệu quả khi b nhỏ và đánh giá tốt ("suy nghĩ" trên cây); Monte Carlo — chơi thử nhiều ván ngẫu nhiên/có hướng dẫn tới cuối, lấy trung bình kết quả (VD 100 mô phỏng: 63 thắng, 37 thua ⇒ win rate 63%), không cần hàm đánh giá heuristic, hợp với b lớn ("chơi thử" nhiều tương lai).',
          'VD Pure Monte Carlo: từ trạng thái hiện tại, mỗi nước chơi 100 ván: Move A 52%, Move B 67%, Move C 45% ⇒ chọn Move B (giá trị ước lượng tốt nhất).',
          'Pseudo-code MONTE-CARLO-TREE-SEARCH(state): tree ← NODE(state); while IS-TIME-REMAINING(): leaf ← SELECT(tree); child ← EXPAND(leaf); result ← SIMULATE(child); BACK-PROPAGATE(result, child); return nước đi trong ACTIONS(state) có nút con với SỐ PLAYOUT lớn nhất.',
          'Hai cách ra quyết định theo từng bước: Traditional Heuristic Search — Game Position → Tree Search (Minimax, Alpha-Beta) → Evaluation Function (ước lượng giá trị các vị trí lá/không kết thúc) → Estimated Value & Best Move; mục tiêu: tìm nước làm cực đại (hoặc cực tiểu) giá trị đánh giá theo heuristic. Monte Carlo Approach — Game Position → Simulation/Playout (chơi đến cuối ván bằng policy ngẫu nhiên hoặc có hướng dẫn) → Outcome (thắng/thua hoặc điểm tại trạng thái cuối) → Average Over Many Simulations (Win Rate = số ván thắng / số mô phỏng); mục tiêu: tìm nước có cơ hội thắng ước lượng cao nhất dựa trên mô phỏng.',
          'Đặc điểm Monte Carlo: không cần hàm đánh giá heuristic; dùng ngẫu nhiên (hoặc policy) để mô phỏng nhiều ván; giá trị được ước lượng thống kê (VD win rate); hiệu quả với b lớn và trò chơi phức tạp. Traditional: dựa vào hàm đánh giá heuristic; tìm trên cây tới một độ sâu nhất định; nhạy với chất lượng hàm đánh giá; hiệu quả khi b nhỏ và đánh giá tốt.',
          'Chi tiết chu trình MCTS: Selection — từ gốc chọn nút con theo selection policy (VD UCT), cân bằng exploration và exploitation, đến khi gặp nút lá hoặc nút còn mở rộng được; Expansion — thêm MỘT hoặc NHIỀU nút con mới ứng với nước đi chưa thử (untried move); Simulation (rollout) — chơi một ván hoàn chỉnh từ nút mới theo playout policy, lấy kết quả (thắng/thua/điểm); Back-propagation — cập nhật mọi nút trên đường về gốc: tăng số lần thăm (visit count) và cập nhật tổng reward/số thắng; lặp lại nhiều lần.',
          'Quyết định cuối (Final Decision): sau nhiều vòng lặp (hoặc hết giới hạn thời gian) ⇒ chọn nước tương ứng với con của gốc có visit count cao nhất (được mô phỏng nhiều nhất).',
          'Exploitation — câu hỏi minh họa: vì sao không tiếp tục khám phá nút 60/79 (75.9%)? Vì nó đã trông tốt ⇒ khai thác; còn nút 2/11 (18.2%) ước lượng kém nhưng mới chỉ có 11 mô phỏng ⇒ còn bất định lớn ⇒ đáng khám phá.',
          'Final Decision (VD visit count): các con của gốc có visit count 120, 85, 230, 95 ⇒ chọn nước ứng với con có 230 lượt thăm (mô phỏng nhiều nhất), sau nhiều vòng lặp hoặc hết giới hạn thời gian.',
          'Cây VD MCTS (ghi thắng/số playout): gốc 37/100 → con 60/79, 1/10, 2/11; 60/79 → 3/26, 16/53; 1/10 → 6/6, 3/4; 16/53 → 27/35, 10/18; 6/6 → 0/3, 0/3; đường Selection: 37/100 → 60/79 → 16/53 → 27/35; sau back-propagation: 37/101 → 61/80 → 16/54 → 28/36 → 0/1 (Đen thắng: nút Đen 60/79, 27/35 tăng cả thắng lẫn playout; nút Trắng 37/100, 16/53 chỉ tăng playout).'
        ]
      },
      {
        heading: '7. MCTS vs Alpha-Beta & Game AI hiện đại',
        items: [
          'Alpha-Beta: dựa trên minimax, dùng hàm đánh giá heuristic, duyệt cây có hệ thống, nhạy cảm với lỗi hàm đánh giá, khó khi b rất lớn, mạnh khi có hàm đánh giá tốt.',
          'MCTS: dựa trên mô phỏng lặp lại, ước lượng giá trị từ kết quả mô phỏng, phát triển cây có chọn lọc, dùng kết quả tổng hợp của nhiều playout, hợp với trò chơi có b lớn, hữu ích khi khó đánh giá thế cờ.',
          'Cải tiến: (1) Playout policy thủ công (cờ vua: xét nước ăn quân; Othello: ưu tiên góc); (2) Playout policy học được qua Self-Play bằng mạng nơ-ron; (3) Kết hợp MCTS với hàm đánh giá (playout giới hạn rồi Eval); (4) Search + Simulation + Learning: MCTS → Evaluation → Neural Network → Self-Play. VD AlphaGo.',
          'Lựa chọn tiếp cận tốt nhất (Alpha-Beta hay MCTS) phụ thuộc vào: độ chính xác của hàm đánh giá heuristic; chất lượng selection policy; chất lượng playout policy.',
          'Playout policy thủ công dùng tri thức miền (domain knowledge) ⇒ mô phỏng có nhiều thông tin hơn chơi hoàn toàn ngẫu nhiên. Policy tốt có thể học bằng mạng nơ-ron chỉ thông qua self-play.',
          'Vai trò từng thành phần trong Game AI hiện đại: Tree Search → quyết định tìm kiếm ở đâu; Simulation → ước lượng các kết quả có thể; Evaluation → ước lượng thế cờ chưa kết thúc; Neural Networks / Learned Policies → dẫn hướng tìm kiếm và mô phỏng; Self-Play → học policy tốt hơn.',
          'AlphaGo: ví dụ kết hợp phương pháp Monte Carlo với kết thúc playout sớm (early playout termination) và hàm đánh giá. Playout giới hạn: State → vài nước đi → Cutoff → Evaluation function (thay vì mô phỏng đến cuối ván).'
        ]
      },
      {
        heading: '8. Quy trình giải Minimax & Alpha-Beta (cách trình bày)',
        items: [
          'Minimax: tính TỪ LÁ LÊN GỐC. Tầng MIN lấy giá trị nhỏ nhất của các con, tầng MAX lấy giá trị lớn nhất. Ghi giá trị cạnh mỗi nút, tô đậm nhánh được chọn ở gốc ⇒ nước đi tối ưu của MAX.',
          'Alpha-Beta: duyệt DFS từ TRÁI sang PHẢI, gốc bắt đầu với α = −∞, β = +∞; truyền (α, β) của cha xuống con.',
          'Tại nút MAX: sau mỗi con trả về giá trị v ⇒ α = max(α, v). Tại nút MIN: β = min(β, v). Giá trị của nút trả về cho cha cập nhật α/β của cha.',
          'Điều kiện cắt: ngay khi α ≥ β tại một nút ⇒ bỏ qua các con CÒN LẠI của nút đó. Alpha cut-off (β ≤ α) xảy ra ở nút MIN: MAX phía trên đã có lựa chọn ≥ α nên bỏ các con còn lại; Beta cut-off (α ≥ β) xảy ra ở nút MAX: MIN phía trên đã có lựa chọn ≤ β.',
          'Bảng trình bày: Nút | Loại (MAX/MIN) | α, β khi vào | Giá trị các con đã xét | α, β sau cập nhật | Cắt tỉa? (nhánh nào, vì α ≥ β). Cuối cùng: giá trị gốc (= kết quả Minimax), nước đi tốt nhất, danh sách lá/nhánh bị cắt.',
          'Kiểm tra: giá trị gốc của Alpha-Beta phải BẰNG giá trị Minimax. Thứ tự nước đi tốt (con tốt nhất đứng trước) ⇒ cắt được nhiều hơn.'
        ]
      },
      {
        heading: '9. MCTS — Công thức UCT (Upper Confidence bounds applied to Trees) & chọn nút',
        items: [
          'Selection policy phổ biến nhất là UCT (dựa trên UCB1): tại mỗi nút, chọn con n có UCT(n) LỚN NHẤT, rồi đi tiếp xuống cho đến nút lá / nút còn mở rộng được.',
          'UCT(n) = U(n)/N(n) + C·√(ln N(Parent(n)) / N(n)). U(n): tổng số lần thắng (utility) của các playout qua n; N(n): số playout qua n; N(Parent(n)): số playout của nút cha; C: hằng số cân bằng, lý thuyết C = √2 ≈ 1.414 (đề có thể cho C khác).',
          'Thành phần thứ 1 U(n)/N(n) = tỷ lệ thắng ⇒ KHAI THÁC (exploitation). Thành phần thứ 2 = độ bất định ⇒ KHÁM PHÁ (exploration): N(n) nhỏ thì lớn. C lớn ⇒ thiên về khám phá; C nhỏ ⇒ thiên về khai thác.',
          'Nút chưa được thử (N(n) = 0) có UCT = +∞ ⇒ luôn được chọn trước. Tổng N các con ≤ N(cha).',
          'Thắng/thua tính theo góc nhìn người chơi ĐI VÀO nút đó (người chọn nước dẫn đến nút) ⇒ ở mỗi tầng, người chơi đến lượt chọn con có UCT lớn nhất theo góc nhìn của mình.',
          'VD: gốc có N = 50 playout, 3 con A = 20/30, B = 6/12, C = 3/8, C = √2, ln 50 ≈ 3.912 (bảng bên dưới) ⇒ chọn C dù tỷ lệ thắng thấp nhất, vì C mới thử 8 lần (khám phá).',
          'Back-propagation: cập nhật mọi nút trên đường đi: N(n) += 1 cho tất cả; U(n) += 1 cho các nút thuộc phe THẮNG ván playout (hòa có thể cộng 0.5).',
          'Khi hết thời gian, nước đi trả về là con của gốc có N (số playout) LỚN NHẤT — không phải UCT lớn nhất.'
        ],
        table: {
          columns: ['Nút con', 'U/N (khai thác)', '√2·√(ln 50 / N) (khám phá)', 'UCT', 'Chọn'],
          rows: [
            ['A (20/30)', '20/30 = 0.667', '1.414 × √(3.912/30) = 0.511', '1.177', ''],
            ['B (6/12)', '6/12 = 0.500', '1.414 × √(3.912/12) = 0.807', '1.307', ''],
            ['C (3/8)', '3/8 = 0.375', '1.414 × √(3.912/8) = 0.989', '1.364', '✔ lớn nhất']
          ]
        }
      }
    ],
    formulas: [
      'Game = (S₀, PLAYER, ACTIONS, RESULT, TERMINAL, UTILITY)',
      'Minimax(s) = Utility(s) nếu terminal; max_a Minimax(Result(s, a)) nếu lượt MAX; min_a Minimax(Result(s, a)) nếu lượt MIN',
      'Minimax: Thời gian O(b^m), Không gian O(m) ; Alpha-Beta best case O(b^(m/2)), cắt khi α ≥ β',
      'Maxⁿ: U(s) = (u_1, ..., u_n), người chơi i chọn nút con có u_i lớn nhất',
      'Eval(s) = Σ wᵢ·fᵢ(s) ; Shannon: P=1, N=B=3, R=5, Q=9',
      'MCTS: Selection → Expansion → Simulation → Back-propagation',
      'UCT(n) = U(n)/N(n) + C·√(ln N(Parent(n)) / N(n)) ; C = √2 ; N(n) = 0 ⇒ UCT = +∞ ; nước đi cuối = con có N lớn nhất',
      'Alpha-Beta: MAX: α = max(α, v) ; MIN: β = min(β, v) ; cắt khi α ≥ β',
      'H-MINIMAX(s, d) = EVAL(s, MAX) nếu IS-CUTOFF(s, d); max_a H-MINIMAX(RESULT(s, a), d + 1) nếu lượt MAX; min_a H-MINIMAX(RESULT(s, a), d + 1) nếu lượt MIN',
      'EVAL (kỳ vọng) = Σ P(kết quả)·Utility(kết quả) ; VD 0.82·1 + 0.16·0.5 + 0.02·0 = 0.90',
      'WinRate(nước) = số playout thắng / tổng số playout ; VD 58/100 = 58%',
      'Zero-sum: U_MAX(s) + U_MIN(s) = 0',
      'Số nút ở độ sâu d: b^d ; cờ vua: 35, 35² ≈ 1 225, 35³ ≈ 42 875',
      'Alpha-Beta MAX-VALUE: α ← MAX(α, v), nếu v ≥ β thì cắt ; MIN-VALUE: β ← MIN(β, v), nếu v ≤ α thì cắt'
    ],
    flashcards: [
      {
        q: 'Alpha và Beta đại diện cho cái gì trong Alpha-Beta Pruning?',
        a: 'α là giá trị tốt nhất (lớn nhất) đã tìm được cho MAX; β là giá trị tốt nhất (nhỏ nhất) đã tìm được cho MIN. Cắt tỉa khi α ≥ β.'
      },
      {
        q: 'Cắt tỉa Alpha-Beta có làm thay đổi quyết định tối ưu so với Minimax không?',
        a: 'KHÔNG. Nó luôn cho ra cùng kết quả với Minimax nhưng duyệt ít nút hơn.'
      },
      {
        q: '3 yêu cầu của một hàm đánh giá tốt?',
        a: 'Tính nhanh; tương quan với cơ hội thắng; chính xác (bằng Utility) ở trạng thái kết thúc.'
      },
      {
        q: 'Trong back-propagation của MCTS, nút nào được tăng số thắng?',
        a: 'Chỉ các nút thuộc phe THẮNG ván mô phỏng được tăng cả số thắng lẫn số playout; nút của phe thua chỉ tăng số playout.'
      },
      {
        q: 'Vì sao MCTS phù hợp với cờ vây hơn Alpha-Beta?',
        a: 'Cờ vây có hệ số rẽ nhánh rất lớn (~361) và khó thiết kế hàm đánh giá; MCTS ước lượng giá trị bằng mô phỏng và chỉ phát triển các nhánh hứa hẹn.'
      },
      {
        q: 'Nút cha có 100 playout, nút con có 30/40. Tính UCT với C = √2.',
        a: 'UCT = 30/40 + √2·√(ln 100 / 40) = 0.75 + 1.414 × √(4.605/40) = 0.75 + 0.480 = 1.230.'
      },
      {
        q: 'Trong UCT, nút chưa được thử lần nào có giá trị bao nhiêu?',
        a: '+∞ (vì chia cho N(n) = 0) ⇒ luôn được ưu tiên mở rộng trước.'
      },
      {
        q: 'Kết thúc MCTS, chọn nước đi theo tiêu chí nào?',
        a: 'Chọn con của gốc có SỐ PLAYOUT N lớn nhất (đáng tin cậy nhất), không chọn theo UCT.'
      },
      {
        q: 'Heuristic Minimax khác Minimax ở điểm nào?',
        a: 'Dừng ở trạng thái cắt (cutoff, độ sâu d) và dùng Eval(s) thay cho Utility(s) ở trạng thái cuối: H-MINIMAX(s, d) = EVAL(s, MAX) nếu IS-CUTOFF(s, d), ngược lại max/min của H-MINIMAX(RESULT(s, a), d + 1).'
      },
      {
        q: 'Pure Monte Carlo Search có nhược điểm gì và MCTS khắc phục ra sao?',
        a: 'Phân bổ mô phỏng trực tiếp/đều giữa các nước đi dù một số phần cây hứa hẹn hơn; MCTS dùng selection policy để khám phá nút hứa hẹn và nút còn bất định, dồn tính toán vào phần quan trọng của cây.'
      },
      {
        q: 'Chọn Alpha-Beta hay MCTS phụ thuộc vào những yếu tố nào?',
        a: 'Độ chính xác của hàm đánh giá heuristic; chất lượng selection policy; chất lượng playout policy.'
      },
      {
        q: 'Vai trò của Tree Search, Simulation, Evaluation, Neural Network, Self-Play trong Game AI hiện đại?',
        a: 'Tree Search: quyết định tìm ở đâu; Simulation: ước lượng kết quả có thể; Evaluation: ước lượng thế cờ chưa kết thúc; Neural Network/Learned Policies: dẫn hướng tìm kiếm và mô phỏng; Self-Play: học policy tốt hơn.'
      },
      {
        q: 'Exploration và Exploitation trong MCTS lần lượt trả lời câu hỏi gì?',
        a: 'Exploration: "Cái gì ta chưa điều tra đủ?"; Exploitation: "Cái gì hiện trông tốt nhất?".'
      },
      {
        q: 'Cây Minimax: B = (3,12,8), C = (2,4,6), D = (14,5,2). Giá trị gốc MAX và nước đi?',
        a: 'B = 3, C = 2, D = 2 ⇒ gốc = 3, chọn a_1 (đi tới B).'
      },
      {
        q: 'Trong Alpha-Beta trên cây B = (3,12,8), C = (2,x,y), D = (14,5,2), lá nào bị tỉa?',
        a: 'Hai con còn lại x, y của C (vì C ≤ 2 < α = 3). D không bị tỉa vì lá 14, 5 đều > 3; chỉ đến lá 2 mới biết D = 2. Gốc = 3.'
      },
      {
        q: 'Trong pseudo-code Alpha-Beta, điều kiện return sớm ở MAX-VALUE và MIN-VALUE?',
        a: 'MAX-VALUE: sau α ← MAX(α, v), nếu v ≥ β thì trả về ngay; MIN-VALUE: sau β ← MIN(β, v), nếu v ≤ α thì trả về ngay.'
      },
      {
        q: 'VD Maxⁿ: tầng B chọn giữa (1,2,6) và (6,1,2) thế nào?',
        a: 'B tối đa u_B: 2 > 1 ⇒ chọn (1,2,6) và đẩy nguyên vector lên.'
      },
      {
        q: 'Classical Search khác Adversarial Search ở điểm cốt lõi nào?',
        a: 'Classical: một tác tử, môi trường thụ động, mục tiêu đạt trạng thái đích; Adversarial: ≥ 2 tác tử, đối thủ chủ động ngăn ta, mục tiêu đạt kết quả tốt nhất trước đối thủ.'
      },
      {
        q: 'Pure Monte Carlo: Move A 52%, Move B 67%, Move C 45% (mỗi nước 100 ván). Chọn nước nào?',
        a: 'Move B — tỷ lệ thắng ước lượng cao nhất (67%).'
      },
      {
        q: '6 bước của pipeline tìm kiếm heuristic hiện đại?',
        a: 'Current Position → Minimax Search Tree → Alpha-Beta Pruning → Cutoff Depth → Evaluation Function → Best Move.'
      },
      {
        q: 'Monte Carlo Approach ước lượng giá trị một thế cờ qua những bước nào?',
        a: 'Game Position → Simulation/Playout (chơi đến cuối bằng policy ngẫu nhiên hoặc có hướng dẫn) → Outcome (thắng/thua/điểm) → lấy trung bình nhiều mô phỏng (Win Rate = số thắng / số mô phỏng); không cần hàm đánh giá heuristic.'
      },
      {
        q: 'Trong bước Expansion của MCTS, nút mới đại diện cho gì?',
        a: 'Một hoặc nhiều nút con mới ứng với nước đi chưa được thử (untried move) từ nút được chọn; nút mới khởi tạo 0/0.'
      }
    ]
  },
  {
    id: 'ch7',
    code: 'AI.7',
    title: 'Học máy (Machine Learning: Naive Bayes, Decision Tree, K-Means, NN)',
    sourceFile: 'AI.7-Machine Learning [21-26].pdf (196 slides)',
    examWeight: 'RẤT CAO (Câu 3 cả 3 Đề)',
    summary: 'Toàn bộ kiến thức Machine Learning: bản đồ ML (Classical, Reinforcement, Ensemble, Neural Networks), Supervised vs Unsupervised, Linear Regression (đơn & bội), Naïve Bayes, Decision Trees (ID3, Entropy, Information Gain), Training/Testing & đánh giá mô hình (MAE, MSE, RMSE, R², Accuracy, F1, Jaccard, Log Loss, Confusion Matrix), k-Means Clustering, Perceptron & Neural Networks.',
    keyPoints: [
      {
        heading: '1. Tổng quan Machine Learning',
        items: [
          'Ứng dụng: dự đoán (tế bào lành/ác tính, chọn thuốc phù hợp), ra quyết định, phân khúc khách hàng, hệ thống gợi ý.',
          'ML là một nhánh của AI; hầu hết đột phá AI hiện nay dựa vào ML.',
          '(1) Classical ML: Supervised & Unsupervised.',
          '(2) Reinforcement Learning — "thả robot vào mê cung để nó tự tìm lối ra": xe tự lái, robot hút bụi, game, giao dịch tự động, quản lý tài nguyên doanh nghiệp. Thuật toán: Q-Learning, SARSA, DQN, A3C, Genetic algorithm.',
          '(3) Ensemble Methods (Học máy tích hợp) — "nhiều cây yếu học sửa lỗi của nhau": Random Forest, Gradient Boosting (cùng Bagging, Boosting, Stacking); dùng cho hệ thống tìm kiếm, thị giác máy tính, phát hiện đối tượng.',
          '(4) Neural Networks & Deep Learning: nhận diện ảnh/video, nhận dạng & tổng hợp tiếng nói, xử lý ảnh, dịch máy. Kiến trúc: Perceptron, CNN (Convolutional), RNN (Recurrent), Autoencoders.',
          'Ensemble Methods dùng cho mọi bài toán hợp với cách tiếp cận cổ điển nhưng cho kết quả tốt hơn; Neural Networks & Deep Learning ngày nay còn được dùng để thay thế các thuật toán kể trên và cho chuyển đổi phong cách ảnh (style transfer).',
          'Định nghĩa ML (What is ML?): máy có thể "học" bằng cách phân tích lượng lớn dữ liệu; VD thay vì lập trình để nhận ra con mèo hay khuôn mặt, máy được huấn luyện bằng ảnh để tổng quát hóa và nhận ra đối tượng cụ thể.',
          'Quan hệ ML và AI: AI ⊃ Machine Learning ⊃ Neural Nets ⊃ Deep Learning (ML còn gồm hàng chục phương pháp ML khác). Ba thành phần của ML: Data (dữ liệu), Features (đặc trưng), Algorithms (thuật toán); vùng giao nhau liên quan Data Science, Data Mining, Classical Programming.',
          'Các kỹ thuật ML chính (Major ML techniques): Regression/Estimation (dự đoán giá trị liên tục); Classification (dự đoán lớp/danh mục của một mẫu); Clustering (tìm cấu trúc dữ liệu, tóm tắt); Associations (kết hợp các mục/sự kiện thường xuất hiện cùng nhau); Anomaly detection (phát hiện trường hợp bất thường); Sequence mining (dự đoán sự kiện kế tiếp, click-stream — Markov Model, HMM); Dimension Reduction (giảm kích thước dữ liệu — PCA); Recommendation systems (gợi ý sản phẩm).',
          'Ứng dụng xây dựng mô hình ML: phát hiện ung thư (cancer detection), dự đoán xu hướng kinh tế, dự đoán khách hàng rời bỏ (customer churn), hệ gợi ý (recommendation engines).',
          'Lập trình truyền thống vs ML: cách truyền thống = trích chọn đặc trưng (Feature Extraction) + một tập luật IF–THEN viết tay (VD if f1 = YES và f2 < 2 thì Bird...) ⇒ phân loại Dog/Cat/Bird/Fish; cách ML = Feature Extraction + mô hình ML (mạng nơ-ron) tự học để phân loại.',
          'VD ứng dụng: dự đoán tế bào lành/ác tính (benign/malignant) từ các đặc trưng Clump, UnifSize, UnifShape, MargAdh, SingEpiSize, BareNuc, BlandChrom, NormNucl, Mit ⇒ Modeling → Prediction (mẫu 1000015 dự đoán Benign), Accuracy = 89%, đánh giá bằng Confusion matrix; chọn thuốc (Age, Sex, BP, Cholesterol, Na_to_K → drugY/drugC...) bằng cây quyết định; duyệt khoản vay (dự đoán default 0/1 bằng classifier); phân khúc khách hàng thành 3 cụm: AFFLUENT AND MIDDLE AGED, YOUNG EDUCATED AND MIDDLE INCOME, YOUNG AND LOW INCOME.',
          'Bản đồ thế giới ML (map of ML world): Classical Learning — Supervised (Classification: Naive Bayes, K-NN, SVM, Decision Trees, Logistic Regression; Regression: Linear, Polynomial, Ridge/Lasso) và Unsupervised (Clustering: K-Means, DBSCAN, Mean-Shift, Fuzzy C-Means, Agglomerative; Pattern search: Apriori, FP-Growth, Euclat; Dimension Reduction (generalization): t-SNE, PCA, LSA, SVD, LDA); Ensemble Methods: Stacking, Bagging (Random Forest), Boosting (AdaBoost, XGBoost, LightGBM, CatBoost); Reinforcement Learning: Genetic Algorithm, Q-Learning, SARSA, Deep Q-Network (DQN), A3C; Neural Nets & Deep Learning: CNN (DCNN), RNN (LSM, LSTM, GRU), GAN (Generative Adversarial Networks), Autoencoders (seq2seq), Perceptrons (MLP).',
          'Chọn loại ML (main types): dữ liệu đơn giản, đặc trưng rõ ràng (simple data, clear features) ⇒ Classical ML; chất lượng là vấn đề thực sự (when quality is a real problem) ⇒ Ensembles; dữ liệu phức tạp, đặc trưng không rõ (complicated data, unclear features, "belief in a miracle") ⇒ Neural Networks & Deep Learning; không có dữ liệu nhưng có môi trường để tương tác (no data, but an environment to interact with) ⇒ Reinforcement Learning.',
          'Reinforcement Learning: vòng lặp tác tử thực hiện Action lên môi trường và nhận Reward. Neural Networks & Deep Learning: "We have a thousand-layer network, dozens of video cards, but still no idea where to use it. Let\'s generate cat pics!"; quy trình nhận diện ảnh: Original image → Preliminary processing → Hand-crafted features → Neural network → Result ("cat").',
          'VD tế bào lành/ác tính (benign/malignant): đặc trưng hình ảnh Shape (hình dạng), Boundary (đường biên), Attenuation (độ suy giảm); mẫu ID 1000015: Clump 6, UnifSize 1, UnifShape 1, MargAdh 1, SingEpiSize 7, BareNuc 1, BlandChrom 3, NormNucl 1, Mit 1 ⇒ cần dự đoán Benign hay Malignant.',
          'Confusion matrix VD tế bào (lớp Benign(2), Malignant(4); hàng = True label, cột = Predicted label): Benign→Benign 85; Benign→Malignant 5; Malignant→Benign 0; Malignant→Malignant 47.',
          'VD chọn thuốc (predicting the right drug): bảng Age, Sex, BP, Cholesterol, Na_to_K → Drug; (23, F, HIGH, HIGH, 25.355) → drugY; (47, M, LOW, HIGH, 13.093) → drugC; (47, M, LOW, HIGH, 10.114) → drugC ⇒ mô hình hóa bằng cây quyết định (Decision Tree).',
          'VD ra quyết định duyệt vay (Use ML to make decisions — loan application): đặc trưng age, ed, employ, address, income, debtinc, creddebt, othdebt; nhãn default là biến phân loại (Categorical Variable, 0/1) ⇒ Modeling → Classifier ⇒ nhãn dự đoán (Predicted Labels) cho khách mới: default = No ⇒ duyệt (approved).',
          'Hệ gợi ý (recommendation systems): gợi ý phim/chương trình dựa trên những gì người dùng đã xem (VD Netflix "Because you watched …").',
          'VD Build ML models (CO2): huấn luyện LinearRegression trên đặc trưng đa thức (train_x_poly) ⇒ Coefficients = [0, 49.4672631, −1.42012197], Intercept = 108.74553748 ⇒ ŷ ≈ 108.75 + 49.47x − 1.42x² (x = Engine size).'
        ]
      },
      {
        heading: '2. Supervised vs Unsupervised Learning',
        items: [
          'Supervised Learning (Học có giám sát): học mô hình từ dữ liệu ĐÃ GÁN NHÃN. Gồm 2 bài toán: Regression (dự đoán giá trị liên tục trên trục số; y ∈ R; f: R^d → R gọi là regressor) và Classification (dự đoán nhãn/danh mục rời rạc; VD y ∈ {−1, +1}; f gọi là binary classifier).',
          'Unsupervised Learning (Học không giám sát): học mô hình từ dữ liệu CHƯA GÁN NHÃN. Bài toán: Clustering (Phân cụm — nhóm các điểm dữ liệu tương tự, VD k-Means), Association rule learning, Dimensionality Reduction (giảm chiều).',
          'Classical ML theo ví dụ quần áo: Supervised — dữ liệu đã phân loại sẵn hoặc là số (pre-categorized or numerical): Classification dự đoán một danh mục ("chia tất theo màu"), Regression dự đoán một con số ("chia cà vạt theo độ dài"); Unsupervised — dữ liệu không được gán nhãn theo cách nào: Clustering chia theo độ tương tự ("chia quần áo thành các chồng"), Association xác định chuỗi/tìm điều thường đi cùng ("quần áo hay mặc cùng nhau"), Dimension Reduction (generalization) tìm phụ thuộc ẩn ("tạo bộ trang phục đẹp nhất từ quần áo có sẵn").',
          'Kỹ thuật Unsupervised learning: Dimension reduction, Density estimation (ước lượng mật độ), Market basket analysis (phân tích giỏ hàng), Clustering; mô hình tự làm việc để khám phá thông tin (the model works on its own to discover information).',
          'So sánh: Supervised có NHIỀU phương pháp đánh giá hơn và môi trường được kiểm soát (controlled environment); Unsupervised có ÍT phương pháp đánh giá hơn và môi trường ít được kiểm soát hơn (less controlled environment). Classification phân lớp dữ liệu có nhãn; Regression dự đoán xu hướng dựa trên dữ liệu có nhãn trước đó; Clustering tìm mẫu hình và nhóm từ dữ liệu không nhãn.',
          'Hình minh họa: Regression = đường thẳng khớp đám điểm (prediction of a specific point on a numeric axis); Classification = đường phân tách 2 lớp điểm (dự đoán danh mục của đối tượng); biên quyết định có thể tuyến tính hoặc phi tuyến, nhiều lớp.'
        ]
      },
      {
        heading: '3. Linear Regression (Hồi quy tuyến tính)',
        items: [
          'Cho tập huấn luyện (x_1, y_1), ..., (x_n, y_n) với x_i ∈ R^d, y_i ∈ R; học hàm h: R^d → R sao cho h(x) ≈ y. Mô hình tuyến tính nếu h là hàm tuyến tính; học mô hình = học các trọng số w.',
          'Simple (Univariate) Linear Regression: ŷ = w₀ + w₁·x (đường thẳng trong R²). Ước lượng tham số bằng bình phương tối thiểu (OLS): w₁ = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)², w₀ = ȳ − w₁·x̄.',
          'Multiple Linear Regression: ŷ = w₀ + w₁x₁ + w₂x₂ + ... + w_d·x_d (siêu phẳng trong R³ trở lên). VD: thu nhập theo tuổi, khối lượng quả theo chiều dài.',
          'Các thuật toán hồi quy khác: Polynomial, Ridge/Lasso, Decision/Random Forest regression, SVR, Neural network regression.',
          'Mô hình hồi quy (Regression model): dữ liệu lịch sử của các xe cũ (cylinder, engine size, consumption, CO2) → Model; xe mới → Model → CO2 dự kiến. X = biến độc lập (Independent variable, VD ENGINESIZE, CYLINDERS, FUELCONSUMPTION_COMB); Y = biến phụ thuộc (Dependent variable, CO2EMISSIONS — giá trị liên tục).',
          'Simple Linear Regression: dự đoán co2emission theo EngineSize (x: EngineSize; y: co2emission). Multiple Linear Regression: dự đoán co2emission theo EngineSize VÀ Cylinders... (x: EngineSize, Cylinders, etc.).',
          'Ký hiệu: ŷ = θ_0 + θ_1·x_1, trong đó ŷ là biến đáp ứng (response variable), x_1 là một biến dự báo (a single predictor); dạng h_w(x) = w_1·x + w_0; đa biến h_w(x_j) = w_0 + Σ_i w_i·x_{j,i}; w là vector ⟨w_0, w_1⟩ (trọng số).',
          'Sai số (Error / residual error) = y − ŷ; tìm đường khớp tốt nhất (best fit) = cực tiểu MSE = (1/n)·Σ(y_i − ŷ_i)². VD x_1 = 5.4, y thực = 250, ŷ = 340 ⇒ Error = 250 − 340 = −90.',
          'VD CO2 (9 xe, x = ENGINESIZE: 2.0, 2.4, 1.5, 3.5, 3.5, 3.5, 3.5, 3.7, 3.7; y = CO2EMISSIONS: 196, 221, 136, 255, 244, 230, 232, 255, 267): x̄ = 27.3/9 ≈ 3.03; ȳ = 2036/9 ≈ 226.22; Σ(x_i − x̄)(y_i − ȳ) ≈ 245.43; Σ(x_i − x̄)² = 5.58 ⇒ θ_1 ≈ 245.43/5.58 ≈ 43.98; θ_0 = ȳ − θ_1·x̄ ≈ 226.22 − 43.98×3.03 ≈ 92.80 ⇒ ŷ ≈ 92.80 + 43.98x_1; dự đoán EngineSize 2.4 ⇒ ŷ ≈ 198.4. Lưu ý: bài giảng minh họa với θ_1 = 39, θ_0 = 125.74 (ŷ = 125.74 + 39x_1, dự đoán 125 + 39×2.4 = 218.6) — đây là số minh họa, không khớp phép tính trên 9 dòng dữ liệu (226.22 − 39×3.03 ≈ 108.05) ⇒ khi làm bài phải tự tính lại theo công thức.',
          'Multiple Linear Regression dạng vector: ŷ = θ_0 + θ_1x_1 + θ_2x_2 + ... + θ_nx_n = θ^T·X, với θ^T = [θ_0, θ_1, θ_2, ...], X = [1, x_1, x_2, ...]^T. VD Co2Em = θ_0 + θ_1·EngineSize + θ_2·Cylinders + ...',
          'VD Multiple: θ^T = [125, 6.2, 14, ...] ⇒ ŷ = 125 + 6.2x_1 + 14x_2 + ...; xe EngineSize 2.4, Cylinders 4: Co2Em = 125 + 6.2×2.4 + 14×4 + ... = 214.1. Residual error VD: y_i = 196, ŷ_i = 140 ⇒ y_i − ŷ_i = 56.',
          'Ứng dụng hồi quy: dự báo doanh số (sales forecasting), phân tích mức độ hài lòng (satisfaction analysis), ước lượng giá (price estimation), thu nhập việc làm (employment income). Thuật toán hồi quy bổ sung: Ordinal regression, Poisson regression, Fast forest quantile regression, Stepwise, Bayesian linear regression, Decision forest regression, Boosted decision tree regression, KNN (K-nearest neighbors).',
          'Hồi quy tuyến tính vs đa thức (Linear vs Polynomial) VD dự đoán kẹt xe (predict traffic jams): travel time theo current hour — đường thẳng vs đường cong.',
          'Bảng dữ liệu CO2 (ENGINESIZE, CYLINDERS, FUELCONSUMPTION_COMB → CO2EMISSIONS): (2.0, 4, 8.5) → 196; (2.4, 4, 9.6) → 221; (1.5, 4, 5.9) → 136; (3.5, 6, 11.1) → 255; (3.5, 6, 10.6) → 244; (3.5, 6, 10.0) → 230; (3.5, 6, 10.1) → 232; (3.7, 6, 11.1) → 255; (3.7, 6, 11.6) → 267; dòng 9 cần dự đoán (2.4, 4, 9.2) → ? (giá trị liên tục — Continuous Values).',
          'Đồ thị Emission theo Engine size: đường hồi quy khớp đám điểm; xe EngineSize = 2.4 ⇒ CO2 dự đoán ≈ 214 (đọc trên đường hồi quy).'
        ]
      },
      {
        heading: '4. Mô hình phân lớp Naïve Bayes',
        items: [
          'Định lý Bayes: P(y|X) = P(X|y)·P(y) / P(X), trong đó P(y|X) là posterior (hậu nghiệm), P(X|y) là likelihood (khả năng), P(y) là prior của nhãn, P(X) là prior của đặc trưng.',
          'Mô hình SINH (Generative): xây dựng mô hình cho từng lớp (p(x|y) và p(y)), dự đoán bằng cách xem mẫu mới khớp với mô hình nào nhất.',
          'P(y) dễ ước lượng (đếm tần suất); P(a_1, ..., a_d | y) khó ước lượng ⇒ giả định NGÂY THƠ: các đặc trưng độc lập có điều kiện khi biết nhãn ⇒ P(a_1, ..., a_d | y) = ∏_j P(a_j | y).',
          'Thuật toán: Học — ước lượng mọi P(y) và P(a_j | y) bằng đếm tần suất (không có siêu phẳng, chỉ đếm). Phân lớp — y_new = argmax_y P(y)·∏ P(a_j | y).',
          'Làm trơn Laplace khi có xác suất 0: P(xi|c) = (count(xi, c) + 1) / (count(c) + |V|).',
          'Bài toán phân lớp (Classification): cho tập huấn luyện (x_1, y_1), ..., (x_n, y_n), học hàm f: X → Y; Naive Bayes tìm ánh xạ f(x) = y thông qua xác suất có điều kiện p(y|x).',
          'VD phân loại văn bản (document classification): mỗi mẫu là một văn bản, mỗi đặc trưng biểu diễn sự có mặt hay vắng mặt của một từ cụ thể trong văn bản.',
          'Lý do cần giả định ngây thơ: ước lượng trực tiếp P(a_1, a_2, ..., a_d | y) đòi hỏi mẫu rất lớn (phải thấy mỗi tổ hợp giá trị nhiều lần mới ước lượng tin cậy) ⇒ thay bằng tích các xác suất của từng đặc trưng.',
          'Bayes với X = (x_1, x_2, ..., x_n) dạng đầy đủ: P(y | x_1, ..., x_n) = P(x_1|y)·P(x_2|y)·...·P(x_n|y)·P(y) / (P(x_1)·P(x_2)·...·P(x_n)). Dự đoán: argmax_y p(y|x) = argmax_y p(x|y)·p(y)/p(x) ≈ argmax_y p(x|y)·p(y).',
          'Ký hiệu bài toán: dữ liệu huấn luyện (x_i, y_i) với x_i là vector đặc trưng, y_i là nhãn rời rạc; d đặc trưng, n mẫu; mẫu mới x_new = (a_1, a_2, ..., a_d), cần dự đoán y_new = argmax_{y∈Y} p(y | a_1, ..., a_d).',
          'VD Naive Bayes tuyển dụng (Hire, 14 mẫu; thuộc tính Highest Degree, Work Experience, Favorite Language, Needs Work Visa); mẫu mới (Masters, UX Design, Java, TRUE): p(yes) = 8/14 = 0.572, p(no) = 6/14 = 0.428; p(Masters|yes) = 4/8, p(Masters|no) = 1/6; p(UX Design|yes) = 2/8, p(UX Design|no) = 2/6; p(Java|yes) = 6/8, p(Java|no) = 1/6; p(TRUE|yes) = 4/8, p(TRUE|no) = 3/6 ⇒ Score(yes) = 0.026, Score(no) = 0.002 ⇒ y_new = yes.',
          'Bảng dữ liệu tuyển dụng Hire (Highest Degree, Work Experience, Favorite Language, Needs Work Visa → Hire): 1 Bachelors, Mobile Dev, Objective-C, TRUE → yes; 2 Masters, Web Dev, Java, FALSE → yes; 3 Masters, Mobile Dev, Java, TRUE → yes; 4 PhD, Mobile Dev, Objective-C, TRUE → yes; 5 PhD, Web Dev, Objective-C, TRUE → no; 6 Bachelors, UX Design, Objective-C, TRUE → no; 7 Bachelors, Mobile Dev, Java, FALSE → yes; 8 PhD, Web Dev, Objective-C, FALSE → no; 9 Bachelors, UX Design, Java, FALSE → yes; 10 Masters, UX Design, Objective-C, TRUE → no; 11 Masters, UX Design, Java, FALSE → yes; 12 PhD, Mobile Dev, Java, FALSE → no; 13 Masters, Mobile Dev, Java, TRUE → yes; 14 Bachelors, Web Dev, Objective-C, FALSE → no ⇒ 8 yes / 6 no; mẫu mới (Masters, UX Design, Java, TRUE) → ?. Cùng bảng này dùng cho VD cây quyết định ID3.'
        ]
      },
      {
        heading: '5. Cây quyết định ID3',
        items: [
          'Lịch sử: CART (Friedman 1977); ID3 và C4.5 (Quinlan 1979–1983); cải tiến giữa thập niên 1990 (pruning, đặc trưng số). Ứng dụng: thực vật học, y học (chẩn đoán tiểu đường Pima, nhồi máu cơ tim), sinh học tính toán.',
          'Không cần biến đặc trưng phân loại thành số; mô hình là một cây, phát triển từ GỐC xuống.',
          'Các bước: (1) Bắt đầu với nút gốc chứa mọi mẫu; (2) Tham lam chọn đặc trưng tốt nhất để phân nhánh — tiêu chí là độ thuần (purity) của nút; (3) Gán nhãn chiếm đa số cho lá.',
          'Entropy E(S) = −Σ p_i·log_2(p_i): lớn nhất khi các lớp cân bằng (2 lớp 50-50 ⇒ E = 1), nhỏ nhất khi nút thuần nhất (E = 0).',
          'Information Gain IG(S, A) = E(S) − Σ (|S_v|/|S|)·E(S_v): độ giảm entropy kỳ vọng. Chọn thuộc tính có IG lớn nhất tại gốc rồi lặp lại tại các nút con chưa thuần.',
          'Ưu điểm: trực quan, dễ diễn giải, chuyển được thành luật, hợp với dữ liệu phân loại, dễ xây dựng. Nhược điểm: KHÔNG ỔN ĐỊNH (đổi một mẫu có thể ra cây khác), đơn biến (mỗi lần tách theo 1 thuộc tính), lựa chọn ở nút sau phụ thuộc nút trước, cần cân bằng dữ liệu.',
          'Tree Classifiers: phương pháp phân lớp phổ biến; dễ hiểu, thuật toán đơn giản; KHÔNG giả định về tính tuyến tính (no assumption about linearity).',
          'Ý tưởng: đưa các mẫu đi xuống cây (send the examples down the tree) dựa trên khái niệm entropy thông tin (information entropy).',
          'Tiêu chí tách (splitting criteria): lựa chọn trung tâm là chọn thuộc tính tiếp theo để tách; cần độ đo tính đồng nhất / hỗn tạp (homogeneity / impurity) của mẫu trong nút — định lượng mức trộn lẫn các lớp, LỚN NHẤT khi số mẫu các lớp bằng nhau, NHỎ NHẤT khi nút thuần ⇒ dùng Entropy (Lý thuyết thông tin) cho c lớp.',
          'Trực giác cơ bản của cây quyết định: ánh xạ tất cả các đường quyết định có thể có dưới dạng một cây (map out all possible decision paths in the form of a tree).',
          'Cấu trúc cây: mỗi nút trong (internal node) ứng với một phép kiểm tra (test); mỗi nhánh (branch) ứng với một kết quả của phép kiểm tra; mỗi nút lá (leaf node) gán một phân lớp.',
          'Thuật toán học cây (decision tree learning algorithm): (1) Chọn một thuộc tính; (2) Tính mức ý nghĩa (significance) của thuộc tính trong việc chia dữ liệu; (3) Chia dữ liệu theo giá trị của thuộc tính tốt nhất; (4) Quay lại bước 1.',
          'Thuộc tính tốt = tách ra các nút có độ dự đoán cao hơn, ít hỗn tạp hơn, Entropy thấp hơn (more predictiveness, less impurity, lower entropy); VD Cholesterol là lựa chọn tách kém (bad attribute selection) vì 2 nhánh vẫn trộn lẫn Drug A/B, Sex tốt hơn. Nút thuần (pure node): mọi mẫu cùng một lớp.',
          'Entropy = độ đo tính ngẫu nhiên / bất định (measure of randomness or uncertainty); Entropy càng thấp ⇒ phân bố càng kém đồng đều ⇒ nút càng thuần. VD 1 Drug A/7 Drug B ⇒ entropy thấp; 3A/5B ⇒ cao; 0A/8B ⇒ 0; 4A/4B ⇒ 1. Đồ thị Entropy theo p⊕ có dạng vòm, cực đại 1.0 tại p⊕ = 0.5.',
          'Entropy 2 lớp: Entropy(S) = −p⊕·log_2 p⊕ − p⊖·log_2 p⊖ (p⊕: tỉ lệ mẫu dương, p⊖: tỉ lệ mẫu âm). Information Gain là lượng thông tin làm tăng mức chắc chắn sau khi tách: IG = Entropy trước khi tách − Entropy có trọng số sau khi tách ⇒ Weighted entropy giảm thì Information Gain tăng.',
          'VD chọn thuốc (14 bệnh nhân, Age/Sex/BP/Cholesterol → Drug A/B), S: [9B, 5A], E = 0.940. Tách Sex: F [3B, 4A] E = 0.985, M [6B, 1A] E = 0.592 ⇒ Gain(S, Sex) = 0.940 − [(7/14)·0.985 + (7/14)·0.592] = 0.151. Tách Cholesterol: Normal [6B, 2A] E = 0.811, High [3B, 3A] E = 1.00 ⇒ Gain(S, Cholesterol) = 0.940 − [(8/14)·0.811 + (6/14)·1.0] = 0.048 ⇒ chọn Sex (IG cao hơn).',
          'VD cây thuốc hoàn chỉnh: gốc Age — Young → Sex (F → Drug A, M → Drug B); Middle-age → Drug B; Senior → Cholesterol (High → Drug A, Normal → Drug B). Bệnh nhân p15 (Middle-age, F, BP Low, Cholesterol Normal) ⇒ Drug B.',
          'VD cây Hire (Yes 8/No 6): Entropy(8, 6) = −(8/14)log(8/14) − (6/14)log(6/14) = 0.985. Tách Highest Degree: Bachelors Yes 3/No 2 (E = 0.971), Masters Yes 4/No 1 (E = 0.722), PhD Yes 1/No 3 (E = 0.811) ⇒ Gain(S, Highest Degree) = 0.985 − (5/14)·0.971 − (5/14)·0.722 − (4/14)·0.811 = 0.149.',
          'VD cây Hire kết quả: gốc Favorite Language — Java (Yes 6/No 1) → Highest Degree: Bachelors ⇒ Yes (2), Masters ⇒ Yes (4), PhD ⇒ No (1); Objective-C (Yes 2/No 5) → Work Experience: Web Dev ⇒ No (3), Mobile Dev ⇒ Yes (2), UX Design ⇒ No (2). Mẫu mới (Masters, UX Design, Java, TRUE) ⇒ Java → Masters ⇒ Yes.',
          'Ứng dụng cụ thể của cây phân lớp: Botany (thực vật học — New Flora of the British Isles, Stace 1991); Medical research (chẩn đoán tiểu đường Pima Indian, chẩn đoán sớm nhồi máu cơ tim cấp — acute myocardial infarction); Computational biology (tương tác giữa các gen — interaction between genes).',
          'Bảng dữ liệu chọn thuốc (Patient ID: Age, Sex, BP, Cholesterol → Drug): p1 Young, F, High, Normal → A; p2 Young, F, High, High → A; p3 Middle-age, F, High, Normal → B; p4 Senior, F, Normal, Normal → B; p5 Senior, M, Low, Normal → B; p6 Senior, M, Low, High → A; p7 Middle-age, M, Low, High → B; p8 Young, F, Normal, Normal → A; p9 Young, M, Low, Normal → B; p10 Senior, M, Normal, Normal → B; p11 Young, M, Normal, High → B; p12 Middle-age, F, Normal, High → B; p13 Middle-age, M, High, Normal → B; p14 Senior, F, Normal, High → A; cần dự đoán p15 Middle-age, F, Low, Normal ⇒ tổng 9 Drug B / 5 Drug A.',
          'Bài toán cây quyết định: tập (x_1, y_1), ..., (x_n, y_n) với x_i ∈ R^d, y_i rời rạc (categorical/qualitative), y_i ∈ Y, VD Y = {−1, +1} hoặc Y = {0, 1}; học hàm phân lớp f: R^d → Y; với Tree Classifiers không cần x_i ∈ R^d ⇒ không phải đổi đặc trưng phân loại thành số; mô hình là một cây.'
        ]
      },
      {
        heading: '6. Training/Testing & Đánh giá mô hình',
        items: [
          'E_train (in-sample / empirical error) — sai số trên tập huấn luyện, cần nhỏ; E_test (out-of-sample / true error) — sai số trên dữ liệu mới, hy vọng cũng nhỏ. Hàm mất mát: classification error (0-1 loss) 1[f(x) ≠ y]; squared error (f(x) − y)².',
          'Cách đánh giá: Train & test trên cùng tập dữ liệu (độ chính xác cao giả tạo, dễ overfitting) vs Train/Test split (chia tách rời — đánh giá out-of-sample chính xác hơn).',
          'Regression metrics: MAE = (1/n)Σ|y − ŷ|; MSE = (1/n)Σ(y − ŷ)²; RMSE = √MSE; RAE, RSE; R² = 1 − RSE (càng gần 1 càng tốt).',
          'Classification: Confusion Matrix (TP, FP, FN, TN); Accuracy = (TP + TN)/N; Precision = TP/(TP + FP); Recall = TP/(TP + FN); F1 = 2·P·R/(P + R).',
          'Jaccard index: J(y, ŷ) = |y ∩ ŷ| / |y ∪ ŷ| = |y ∩ ŷ| / (|y| + |ŷ| − |y ∩ ŷ|) (càng gần 1 càng tốt).',
          'Log loss (khi mô hình xuất xác suất p): LogLoss = −(1/n)·Σ [y·ln(p) + (1 − y)·ln(1 − p)] (càng nhỏ càng tốt).',
          'Sai số huấn luyện (training / empirical error, risk): E^train(f) = Σ_{i=1..n} loss(y_i, f(x_i)); mục tiêu: cực tiểu E^train(f) và hy vọng E^test(f) (out-of-sample / true error) cũng nhỏ.',
          'Classification error dạng dấu: loss(y_i, f(x_i)) = 1 nếu sign(y_i) ≠ sign(f(x_i)), 0 nếu ngược lại.',
          'Training accuracy cao chưa chắc tốt ⇒ có thể do Over-fit: mô hình học quá khớp tập huấn luyện, bắt cả nhiễu (noise) ⇒ mô hình không tổng quát hóa (non-generalized); điều quan trọng là Out-of-sample accuracy cao.',
          'Test trên một phần của tập huấn luyện: training accuracy cao, out-of-sample accuracy thấp. Train/Test split: hai tập loại trừ nhau (mutually exclusive) ⇒ đánh giá out-of-sample chính xác hơn; nhược điểm: kết quả phụ thuộc nhiều vào việc dữ liệu nào được chia vào train/test.',
          'K-fold cross-validation: chia dữ liệu thành K phần (fold), mỗi lần dùng 1 fold làm test, phần còn lại làm train; độ chính xác = trung bình các lần. VD 4 fold: Accuracy = avg(80% + 84% + 82% + 86%) = 83%.',
          'Error (độ sai) của hồi quy: thước đo dữ liệu nằm cách đường hồi quy khớp (fitted regression line) bao xa — khoảng cách giữa giá trị thật y và giá trị dự đoán ŷ.',
          'VD dự đoán CO2EMISSIONS (đặc trưng ENGINESIZE, CYLINDERS, FUELCONSUMPTION_COMB): 4 mẫu test có y = 232, 255, 267, 212; ŷ = 234, 256, 267, 210 ⇒ MAE = (|232−234| + |255−256| + |267−267| + |212−210|)/4 = 5/4 = 1.25.',
          'RAE (Relative Absolute Error) = Σ|y_j − ŷ_j| / Σ|y_j − ȳ|; RSE (Relative Squared Error) = Σ(y_j − ŷ_j)² / Σ(y_j − ȳ)²; R² = 1 − RSE.',
          'Specificity = TN/(TN + FP): tỷ lệ mẫu âm được dự đoán đúng là âm; Sensitivity (= Recall) = TP/(TP + FN): tỷ lệ mẫu dương được dự đoán là dương; Precision: tỷ lệ dự đoán dương là đúng; Accuracy: tỷ lệ dự đoán đúng.',
          'Thang đo: F1-score, Jaccard ∈ [0, 1], càng gần 1 càng chính xác (J = 0: y và ŷ không giao nhau; J = 1: trùng hoàn toàn); LogLoss càng gần 0 càng chính xác.',
          'VD Jaccard: y và ŷ đều 10 nhãn, khớp 8 ⇒ J = 8/(10 + 10 − 8) = 0.66.',
          'VD dự đoán khách rời bỏ (churn), confusion matrix: TP = 6, FN = 9, FP = 1, TN = 24 ⇒ churn = 1: Precision 0.86, Recall 0.40, F1 0.55; churn = 0: Precision 0.73, Recall 0.96, F1 0.83; F1 trung bình (Avg Accuracy) = 0.72.',
          'VD LogLoss: nhãn thật churn = 1, 1, 0, 0, 0; xác suất dự đoán 0.91, 0.13, 0.04, 0.23, 0.43 ⇒ LogLoss từng mẫu 0.11, 2.04, 0.04, 0.26, 0.56 (mẫu nhãn 1 mà dự đoán 0.13 bị phạt nặng nhất) ⇒ LogLoss = 0.60.',
          'Hai pha (Training phase / Testing phase): pha huấn luyện — dữ liệu huấn luyện (training data) gồm cả input và output (nhãn, VD ảnh Cats/Dogs) dùng để dạy (used to teach) mô hình ML; pha kiểm tra — mô hình ra quyết định (make decision, VD Cat or Dog?) trên dữ liệu kiểm tra (testing data ≠ training data).',
          'Quy trình học: Training set → ML Algorithm → Model (f); VD đầu vào Income, gender, age, family status, zipcode ⇒ mô hình f dự đoán Credit amount $ (hồi quy) hoặc Credit yes/no (phân loại); câu hỏi đặt ra: làm sao tin cậy được f (How can we be confident about f?) ⇒ đo E_train và E_test.',
          'VD Classification accuracy (dự đoán churn): Train set → mô hình; Test set với đặc trưng tenure, age, address, income, ed, employ, equip, callcard, wireless; nhãn thật y = 1, 1, 0, 0, 0; nhãn dự đoán ŷ = 1, 1, 0, 1, 0 ⇒ đúng 4/5 mẫu (sai ở mẫu thứ 4).',
          'Bảng dữ liệu đánh giá hồi quy (ENGINESIZE, CYLINDERS, FUELCONSUMPTION_COMB → CO2EMISSIONS): dòng 0–5 làm Train: (2.0, 4, 8.5 → 196), (2.4, 4, 9.6 → 221), (1.5, 4, 5.9 → 136), (3.5, 6, 11.1 → 255), (3.5, 6, 10.6 → 244), (3.5, 6, 10.0 → 230); dòng 6–9 làm Test: (3.5, 6, 10.1 → 232), (3.7, 6, 11.1 → 255), (3.7, 6, 11.6 → 267), (2.4, 4, 9.2 → 212) ⇒ Actual values y so với Predicted values ŷ = 234, 256, 267, 210.',
          'Câu hỏi: làm sao cải thiện out-of-sample accuracy (How can we improve out-of-sample accuracy?) ⇒ thay train/test trên cùng tập bằng Train/Test split (tập test là dữ liệu mô hình chưa thấy) hoặc K-fold cross-validation.',
          'VD Jaccard chi tiết: y = [0, 0, 0, 0, 0, 1, 1, 1, 1, 1], ŷ = [1, 1, 0, 0, 0, 1, 1, 1, 1, 1] ⇒ khớp 8/10 vị trí (sai 2 vị trí đầu) ⇒ J(y, ŷ) = 8/(10 + 10 − 8) = 0.66; J = 0.0 khi hai tập rời nhau, J = 1.0 khi trùng nhau.'
        ]
      },
      {
        heading: '7. k-Means Clustering',
        items: [
          'Clustering: nhóm các điểm/đối tượng tương tự nhau. Ứng dụng: phân khúc khách hàng, gợi ý, phát hiện bất thường...',
          'Khoảng cách: 1 chiều |x_1 − x_2|; nhiều chiều Euclid d = √(Σ(x_i − y_i)²); Cosine similarity = (x·y)/(‖x‖·‖y‖).',
          'Thuật toán: (1) Chọn ngẫu nhiên k tâm ban đầu → (2) Gán mỗi điểm vào cụm có tâm GẦN nhất → (3) Tính lại mỗi tâm bằng TRUNG BÌNH các điểm thuộc cụm → (4) Lặp 2–3 đến khi tâm không đổi.',
          'Chọn k: thử nhiều giá trị k, đo khoảng cách trung bình từ điểm đến tâm cụm; chọn tại "khuỷu tay" (Elbow method) nơi mức giảm chậm lại rõ rệt.',
          'Cluster (cụm): nhóm đối tượng TƯƠNG TỰ các đối tượng khác trong cùng cụm và KHÁC BIỆT với điểm dữ liệu ở các cụm khác.',
          'k-Means là phân cụm phân hoạch (Partitioning Clustering): chia dữ liệu thành các tập con KHÔNG chồng lấn (non-overlapping), không có cấu trúc bên trong cụm; khoảng cách trong cụm (intra-cluster) được cực tiểu, khoảng cách giữa các cụm (inter-cluster) được cực đại.',
          'VD khoảng cách nhiều chiều: Customer 1 (Age 54, Income 190, Education 3), Customer 2 (50, 200, 8) ⇒ Dis = √((54−50)² + (190−200)² + (3−8)²) = √141 ≈ 11.87.',
          'Dữ liệu có nhãn (VD cột Defaulted) ⇒ mô hình hóa bằng Decision Tree để dự đoán; dữ liệu không nhãn ⇒ dùng k-Means để phân đoạn (segmentation). VD phân khúc khách hàng k = 3: Affluent and middle aged; Young educated and middle income; Young and low income.',
          'Ứng dụng phân cụm theo lĩnh vực: Retail/Marketing (mẫu mua hàng, gợi ý sách/phim cho khách mới); Banking (phát hiện gian lận thẻ tín dụng, nhóm khách hàng trung thành); Insurance (gian lận bồi thường, rủi ro khách hàng); Publication (tự phân loại & gợi ý tin tức); Medicine (đặc trưng hành vi bệnh nhân); Biology (phân cụm marker di truyền để xác định quan hệ họ hàng).',
          'Thuật toán k-Means 5 bước: (1) Đặt ngẫu nhiên k tâm; (2) Tính khoảng cách mỗi điểm tới từng tâm (ma trận d(p_i, c_j)); (3) Gán điểm vào tâm gần nhất; (4) Tính lại vị trí k tâm; (5) Lặp 2–4 đến khi tâm không còn di chuyển.',
          'VD cập nhật tâm: cụm gồm A(7.4, 3.6) và B(7.8, 3.8) ⇒ tâm mới C₂ = (7.6, 3.7).',
          'VD Elbow: trục tung là khoảng cách trung bình từ điểm tới tâm cụm, giảm dần khi K tăng từ 1 đến 9; điểm khuỷu tay tại k = 5.',
          'Dữ liệu khách hàng minh họa gồm các cột Customer Id, Age, Edu, Years Employed, Income, Card Debt, Other Debt, Address, DebtIncomeRatio, Defaulted (cột nhãn) ⇒ có nhãn: Modeling bằng Decision Tree → Prediction; không nhãn: Modeling bằng K-Means → Segmentation.',
          'Cách k-Means hoạt động (How does k-Means work?): mỗi khách hàng là một điểm trên mặt phẳng Age–Income (VD bảng Customer ID 1: Age 3, Income 4; 2: (2, 6); 3: (3.5, 2)) ⇒ k-Means gom các điểm gần nhau thành cụm.',
          'Khởi tạo (initialize k): VD k = 3, chọn ngẫu nhiên 3 tâm tại [8, 5], [5, 5], [6, 3]; sau đó lặp tính khoảng cách → gán tâm gần nhất → tính lại tâm cho đến khi không còn thay đổi (no more changes).',
          'Khoảng cách tổng quát N chiều: Euclidean D(x, y) = √((x_1 − y_1)² + ... + (x_N − y_N)²); Cosine D(x, y) = (x·y)/(‖x‖·‖y‖) = (x_1y_1 + ... + x_Ny_N)/(√(Σ_n x_n²)·√(Σ_n y_n²)).',
          'VD khoảng cách 1 chiều (1-dimensional similarity/distance): Customer 1 Age 54, Customer 2 Age 50; Dis(x_1, x_2) = √(Σ_i (x_{1i} − x_{2i})²) ⇒ √((54 − 50)²) = 4.',
          'VD bảng phân khúc (Customer ID → Segment) sau k-Means: khách 1, 4, 7, 8 → Young and low income; khách 2, 3, 5, 6, 9 → Affluent and middle aged.'
        ]
      },
      {
        heading: '8. Perceptron & Neural Networks',
        items: [
          'Lịch sử: 1957 Perceptron (Rosenblatt); 1969 "Perceptrons" (Minsky & Papert); 1986 Back-propagation (Hinton); 1990s mô hình đồ thị; 2000s SVM; 2010s Deep Network. Deep learning = thuật toán đã biết + sức mạnh tính toán + dữ liệu lớn.',
          'Mạng nơ-ron lấy cảm hứng LỎNG LẺO từ sinh học, không phải mô hình của não.',
          'Perceptron: ŷ = sign(w·x) với sign(0) = +1; khởi tạo w = 0; nếu dự đoán SAI thì cập nhật w ← w + y·x (y ∈ {−1, +1}), đúng thì giữ nguyên; lặp lại. VD: w = (0, 0), mẫu (1,−1) nhãn −1 ⇒ ŷ = +1 sai ⇒ w = (−1, 1); mẫu (−1,1) nhãn +1 ⇒ w·x = 2 ⇒ đúng.',
          'Dạng tổng quát với tốc độ học η: w ← w + η(y − ŷ)·x.',
          'Hàm kích hoạt Sigmoid (logistic): f(a) = 1 / (1 + e^(−a)), a = Σ wⱼ·xⱼ ⇒ perceptron + sigmoid = logistic regression.',
          'Mạng nơ-ron = nhiều perceptron kết nối; Input layer — Hidden layer — Output layer (MLP). Fully connected: mọi cặp nơ-ron giữa 2 tầng đều nối. VD 3-4-2: số nơ-ron = 4 + 2 = 6; số trọng số = 3×4 + 4×2 = 20; tổng tham số = 20 + 6 bias = 26. Mạng > 2 tầng = deep network (CNN, RNN...).',
          'MNIST: 60.000 ảnh huấn luyện, 10.000 ảnh kiểm tra, vector R^784 (28×28). Tỷ lệ lỗi: Linear 7–12%; KNN 0.5–5%; Neural networks 0.35–4.7%; CNN 0.23–1.7%.',
          'Cách vẽ gọn perceptron: (1) gộp phép tổng có trọng số và hàm kích hoạt (activation function) thành một nút; (2) lược bỏ số hạng bias (bias term) cho đỡ rối; output = f(Σ wⱼ·xⱼ), VD f là Sigmoid.',
          'Lan truyền xuôi (forward pass) của perceptron: a = dot(x, w) (tích vô hướng) rồi trả về f(a) với f(a) = 1/(1 + exp(−a)) ⇒ perceptron với sigmoid chính là logistic regression.',
          'Đếm perceptron trong mạng: mỗi nơ-ron ở tầng ẩn và tầng ra là một perceptron (tầng vào không tính); VD mạng 1 nơ-ron ra = 1 perceptron, 4 nơ-ron ẩn = 4 perceptron, 4 ẩn + 2 ra = 6 perceptron.',
          'Demo TensorFlow Playground ("Tinker With a Neural Network Right Here in Your Browser"): phần mềm mã nguồn mở thử mạng nơ-ron trên trình duyệt; điểm màu cam/xanh là mẫu dương/âm; có thể chọn hàm kích hoạt, kiến trúc, tốc độ học (rate).',
          'Mô hình nơ-ron sinh học ↔ toán học: tín hiệu x_i từ sợi trục (axon) nơ-ron khác qua khớp thần kinh (synapse, trọng số w_i) vào sợi nhánh (dendrite) ⇒ thân tế bào (cell body) tính Σ w_i·x_i + b ⇒ hàm kích hoạt (activation function) f ⇒ đầu ra (output axon) f(Σ w_i·x_i + b).',
          'Thuật toán Perceptron (dạng giả mã): w^(0) ← 0; với t = 1..T: nhận x^(t) (VD x ∈ {0,1}^N); ŷ^(t) = sign(⟨w^(t−1), x^(t)⟩) (sign(0) = +1); nhận nhãn y_t ∈ {1, −1}; cập nhật w_n^(t) = w_n^(t−1) + y_t·x_n^(t)·1[y^(t) ≠ ŷ^(t)] ⇒ chỉ cập nhật khi dự đoán sai ("perceptron chỉ là một dòng code").',
          'Ý nghĩa hình học: vector trọng số w vuông góc với đường phân tách (decision boundary) qua gốc; mỗi lần cập nhật w xoay đường phân tách để phân loại đúng mẫu vừa sai.',
          'Lược bỏ bias (suppress the bias term): thêm đầu vào hằng x_N = 1 với trọng số w_N = b ⇒ bias trở thành một trọng số thường.',
          'VD mạng sâu nhiều lớp ẩn: 3 đầu vào, 2 tầng ẩn, tầng ra 3 nơ-ron (Object 1, 2, 3) cho phân loại nhiều lớp.',
          'Nơ-ron sinh học (biological neuron): dendrites (sợi nhánh) nhận xung truyền VÀO thân tế bào (impulses carried toward cell body); cell body chứa nucleus (nhân); axon dẫn xung RA khỏi thân tế bào (impulses carried away from cell body) tới branches of axon và axon terminals (đầu tận cùng sợi trục) ⇒ nối synapse với nơ-ron khác.',
          'MNIST (Experiments with the MNIST database): cơ sở dữ liệu chữ số viết tay (handwritten digits); nhãn là chữ số mà ảnh biểu diễn (0–9); nhiều phương pháp được thử trên cùng tập train/test này để so sánh tỷ lệ lỗi.',
          'Các thời kỳ (ages): 1950s Age of the Perceptron (Thời kỳ Perceptron — 1957 Rosenblatt, 1969 Minsky & Papert); 1980s Age of the Neural Network (Thời kỳ mạng nơ-ron — 1986 Back propagation); 1990s Age of the Graphical Model; 2000s Age of the Support Vector Machine; 2010s Age of the Deep Network.'
        ]
      },
      {
        heading: '9. So sánh Supervised và Unsupervised Learning',
        items: [
          'Câu hỏi nhận diện: dữ liệu huấn luyện CÓ cột nhãn/đáp án (y) không? Có ⇒ Supervised; không ⇒ Unsupervised. Nhãn là số liên tục ⇒ Regression; nhãn là lớp rời rạc ⇒ Classification.',
          'VD Supervised: dự đoán giá nhà theo diện tích (regression), lọc thư rác spam/không spam (classification), chẩn đoán bệnh. VD Unsupervised: phân khúc khách hàng theo hành vi mua (clustering), gom nhóm tin tức, giảm chiều dữ liệu, phát hiện bất thường.'
        ],
        table: {
          columns: ['Tiêu chí', 'Supervised (có giám sát)', 'Unsupervised (không giám sát)'],
          rows: [
            ['Dữ liệu', 'Có nhãn (x, y)', 'Chỉ có x, không nhãn'],
            [
              'Mục tiêu',
              'Học ánh xạ f: x → y để dự đoán nhãn mẫu mới',
              'Tìm cấu trúc / nhóm ẩn trong dữ liệu'
            ],
            [
              'Bài toán',
              'Regression, Classification',
              'Clustering, Association rule, Dimensionality reduction'
            ],
            [
              'Thuật toán',
              'Linear Regression, Naïve Bayes, Decision Tree (ID3), Perceptron/NN',
              'k-Means'
            ],
            [
              'Đánh giá',
              'So với nhãn thật: MAE, MSE, Accuracy, F1…',
              'Khó hơn, không có đáp án: khoảng cách trong cụm, Elbow'
            ],
            ['Chi phí dữ liệu', 'Cao (phải gán nhãn)', 'Thấp']
          ]
        }
      },
      {
        heading: '10. Linear Regression bằng bình phương tối thiểu — cách giải từng bước',
        items: [
          'Bước 1: Tính trung bình x̄ = Σx/n, ȳ = Σy/n.',
          'Bước 2: Lập bảng x − x̄, y − ȳ, (x − x̄)(y − ȳ), (x − x̄)²; cộng cột.',
          'Bước 3: w₁ = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)²; w₀ = ȳ − w₁·x̄. Công thức tương đương: w₁ = (nΣxy − ΣxΣy) / (nΣx² − (Σx)²).',
          'Bước 4: Viết phương trình ŷ = w₀ + w₁x, thay x mới để dự đoán. Bước 5 (nếu đề hỏi): lập bảng ŷ, sai số e = y − ŷ, |e|, e² ⇒ MAE, MSE, RMSE.',
          'Ý nghĩa: OLS chọn đường thẳng làm TỔNG BÌNH PHƯƠNG sai số Σ(y − ŷ)² nhỏ nhất. w₁ là độ dốc: x tăng 1 đơn vị thì ŷ tăng w₁.',
          'VD: x = 1, 2, 4, 5; y = 3, 4, 8, 9 ⇒ x̄ = 3, ȳ = 6; Σ(x − x̄)(y − ȳ) = 6 + 2 + 2 + 6 = 16; Σ(x − x̄)² = 4 + 1 + 1 + 4 = 10 ⇒ w₁ = 1.6; w₀ = 6 − 1.6 × 3 = 1.2 ⇒ ŷ = 1.2 + 1.6x.',
          'MAE = (0.2 + 0.4 + 0.4 + 0.2)/4 = 0.3; MSE = (0.04 + 0.16 + 0.16 + 0.04)/4 = 0.1; RMSE = √0.1 ≈ 0.316. MSE phạt nặng sai số lớn hơn MAE (do bình phương).'
        ],
        table: {
          columns: [
            'x',
            'y',
            'x − x̄',
            'y − ȳ',
            '(x − x̄)(y − ȳ)',
            '(x − x̄)²',
            'ŷ = 1.2 + 1.6x',
            '|y − ŷ|',
            '(y − ŷ)²'
          ],
          rows: [
            ['1', '3', '−2', '−3', '6', '4', '2.8', '0.2', '0.04'],
            ['2', '4', '−1', '−2', '2', '1', '4.4', '0.4', '0.16'],
            ['4', '8', '1', '2', '2', '1', '7.6', '0.4', '0.16'],
            ['5', '9', '2', '3', '6', '4', '9.2', '0.2', '0.04'],
            ['Σ', '', '0', '0', '16', '10', '', '1.2', '0.40']
          ]
        }
      },
      {
        heading: '11. Naïve Bayes — cách giải từng bước',
        items: [
          'Bước 1 — Prior: đếm số mẫu mỗi lớp ⇒ P(y = c) = count(c)/N.',
          'Bước 2 — Likelihood: với từng thuộc tính của mẫu cần dự đoán, P(a_j | c) = số mẫu lớp c có thuộc tính a_j / count(c). Lập bảng tần suất theo từng lớp cho gọn.',
          'Bước 3 — Tính điểm mỗi lớp: Score(c) = P(c) × ∏ P(a_j | c) (bỏ qua mẫu số P(X) vì giống nhau cho mọi lớp).',
          'Bước 4 — Kết luận lớp có Score lớn nhất. Nếu đề hỏi xác suất thật: P(c | X) = Score(c) / Σ Score (chuẩn hóa).',
          'Nếu có P(a_j | c) = 0 ⇒ cả tích bằng 0 ⇒ dùng làm trơn Laplace: (count + 1)/(count(c) + số giá trị khác nhau của thuộc tính đó).',
          'Giả định "ngây thơ": các thuộc tính ĐỘC LẬP có điều kiện khi biết lớp — ít đúng trong thực tế nhưng mô hình vẫn hiệu quả, nhanh, cần ít dữ liệu.'
        ]
      },
      {
        heading: '12. Decision Tree ID3 — cách giải từng bước',
        items: [
          'Bước 1: Tính Entropy của toàn tập S theo nhãn: E(S) = −Σ p_i·log₂ p_i. VD 9 Yes / 5 No: E = −(9/14)log₂(9/14) − (5/14)log₂(5/14) ≈ 0.940.',
          'Bước 2: Với MỖI thuộc tính A, chia S theo từng giá trị v, tính E(S_v) của từng nhóm (nhóm thuần nhất E = 0; nhóm 50/50 E = 1).',
          'Bước 3: Entropy có trọng số: E(S, A) = Σ (|S_v|/|S|)·E(S_v); Information Gain IG(S, A) = E(S) − E(S, A).',
          'Bước 4: Chọn thuộc tính có IG LỚN NHẤT làm nút gốc; mỗi giá trị v là một nhánh.',
          'Bước 5: Lặp lại bước 1–4 trên từng nhánh chưa thuần (chỉ dùng các mẫu của nhánh đó và các thuộc tính chưa dùng). Dừng khi nhánh thuần nhất (gán nhãn lá), hoặc hết thuộc tính (gán nhãn đa số).',
          'Bước 6: Vẽ cây và đọc luật IF–THEN từ gốc đến lá; dự đoán mẫu mới bằng cách đi theo nhánh.',
          'Mẹo tính nhanh: log₂(1/2) = −1; E(1:1) = 1; E(1:3) ≈ 0.811; E(1:2) ≈ 0.918; E(2:3) ≈ 0.971; E(3:4) ≈ 0.985.',
          'Mẹo tính nhanh bổ sung: E(4:1) ≈ 0.722; E(6:1) ≈ 0.592; E(8:6) ≈ 0.985.',
          'VD tuyển dụng lập trình viên (14 mẫu, Yes 8 / No 6): E(S) = −(8/14)log₂(8/14) − (6/14)log₂(6/14) = 0.985.',
          'VD Work Experience: Web Dev 1 Yes/3 No (E = 0.811), Mobile Dev 5/1 (E = 0.650), UX Design 2/2 (E = 1.000) ⇒ Gain = 0.985 − (4/14)·0.811 − (6/14)·0.650 − (4/14)·1.000 = 0.189.',
          'VD Favorite Language: Java 6 Yes/1 No (E = 0.592), Objective-C 2/5 (E = 0.863) ⇒ Gain = 0.985 − (7/14)·0.592 − (7/14)·0.863 = 0.258.',
          'VD Needs Work Visa: TRUE 4/3, FALSE 4/3 (đều E = 0.985, cùng tỷ lệ với tập gốc) ⇒ Gain = 0.000 — thuộc tính không mang thông tin.',
          'VD bảng Information Gain: Highest Degree 0.149; Work Experience 0.189; Favorite Language 0.258 (lớn nhất ⇒ chọn làm nút gốc); Needs Work Visa 0.000.'
        ]
      },
      {
        heading: '13. k-Means — cách giải từng bước (khoảng cách Euclidean)',
        items: [
          'Khoảng cách Euclidean 2 chiều: d(P, C) = √((x_P − x_C)² + (y_P − y_C)²). Có thể so sánh bằng d² (bỏ căn) vì không đổi thứ tự.',
          'Bước 1: Lấy k tâm ban đầu theo đề. Bước 2: Lập bảng khoảng cách từ mỗi điểm tới từng tâm ⇒ gán điểm vào cụm có tâm GẦN NHẤT. Bước 3: Cập nhật tâm = trung bình tọa độ các điểm trong cụm. Bước 4: Lặp lại bước 2–3 đến khi phân cụm (hoặc tâm) không đổi ⇒ hội tụ.',
          'VD: A(1,1), B(2,1), C(4,3), D(5,4), E(1,2); k = 2, tâm ban đầu c₁ = A(1,1), c₂ = C(4,3) (bảng bên dưới).',
          'Cập nhật: c₁ = ((1+2+1)/3, (1+1+2)/3) = (1.33, 1.33); c₂ = ((4+5)/2, (3+4)/2) = (4.5, 3.5). Lần lặp 2 phân cụm không đổi ⇒ hội tụ: Cụm 1 = {A, B, E}, Cụm 2 = {C, D}.',
          'Hàm mục tiêu: SSE = Σ khoảng cách² từ mỗi điểm đến tâm cụm của nó (k-Means giảm SSE sau mỗi vòng). Kết quả phụ thuộc tâm ban đầu ⇒ có thể kẹt cực trị cục bộ, chạy nhiều lần chọn SSE nhỏ nhất. Chọn k bằng Elbow method.'
        ],
        table: {
          columns: ['Điểm', 'd(·, c₁ = (1,1))', 'd(·, c₂ = (4,3))', 'Cụm'],
          rows: [
            ['A(1,1)', '0', '√13 ≈ 3.606', '1'],
            ['B(2,1)', '1', '√8 ≈ 2.828', '1'],
            ['C(4,3)', '√13 ≈ 3.606', '0', '2'],
            ['D(5,4)', '5', '√2 ≈ 1.414', '2'],
            ['E(1,2)', '1', '√10 ≈ 3.162', '1']
          ]
        }
      }
    ],
    formulas: [
      'Naive Bayes: y_pred = argmax_y [ P(y) · ∏ P(x_j | y) ] ; Laplace: (count + 1)/(count(c) + |V|)',
      'Entropy: E(S) = −Σ p_i · log_2(p_i) ; IG(S, A) = E(S) − Σ (|S_v| / |S|) · E(S_v)',
      'Linear regression: ŷ = w₀ + w₁x₁ + ... + w_d·x_d ; OLS: w₁ = Σ(x−x̄)(y−ȳ)/Σ(x−x̄)², w₀ = ȳ − w₁x̄',
      'MAE = (1/n)Σ|y−ŷ| ; MSE = (1/n)Σ(y−ŷ)² ; RMSE = √MSE',
      'F1 = 2PR/(P+R) ; Jaccard = |y∩ŷ|/(|y|+|ŷ|−|y∩ŷ|) ; LogLoss = −(1/n)Σ[y·ln p + (1−y)·ln(1−p)]',
      'Perceptron: ŷ = sign(w·x), sai thì w ← w + y·x ; Sigmoid: f(a) = 1/(1 + e^(−a))',
      'Cosine similarity = (x·y)/(‖x‖·‖y‖)',
      'OLS: w₁ = (nΣxy − ΣxΣy)/(nΣx² − (Σx)²) ; Euclid: d = √((x₁ − x₂)² + (y₁ − y₂)²) ; tâm mới = trung bình các điểm trong cụm',
      'Naive Bayes: Score(c) = P(c)·∏ P(a_j|c) ; P(c|X) = Score(c)/Σ Score',
      'Forward pass perceptron: a = w·x = Σ wⱼ·xⱼ ; output = f(a) = 1/(1 + e^(−a))',
      'Multiple linear regression dạng vector: ŷ = θ^T·X, θ^T = [θ_0, θ_1, ..., θ_n], X = [1, x_1, ..., x_n]^T',
      'Residual error: e_i = y_i − ŷ_i ; best fit ⇔ min MSE = (1/n)Σ(y_i − ŷ_i)²',
      'Entropy 2 lớp: Entropy(S) = −p⊕·log_2 p⊕ − p⊖·log_2 p⊖ ; c lớp: Entropy(S) = −Σ_{i=1..c} p_i·log_2 p_i',
      'Bayes nhiều đặc trưng: P(y|x_1, ..., x_n) = P(x_1|y)·...·P(x_n|y)·P(y) / P(x_1, ..., x_n) ; argmax_y p(y|x) ≈ argmax_y p(x|y)·p(y)',
      'E^train(f) = Σ_{i=1..n} loss(y_i, f(x_i)) ; classification loss = 1[sign(y_i) ≠ sign(f(x_i))] ; squared loss = (y_i − f(x_i))²',
      'RAE = Σ|y_j − ŷ_j| / Σ|y_j − ȳ| ; RSE = Σ(y_j − ŷ_j)² / Σ(y_j − ȳ)² ; R² = 1 − RSE',
      'Specificity = TN/(TN + FP) ; Sensitivity = Recall = TP/(TP + FN)',
      'Perceptron update: w_n^(t) = w_n^(t−1) + y_t·x_n^(t)·1[y^(t) ≠ ŷ^(t)] ; bias: x_N = 1, w_N = b',
      'Euclidean N chiều: D(x, y) = √((x_1 − y_1)² + ... + (x_N − y_N)²) ; Cosine: D(x, y) = (x_1y_1 + ... + x_Ny_N)/(√(Σ_n x_n²)·√(Σ_n y_n²))'
    ],
    flashcards: [
      {
        q: 'Nêu 2 bài toán thuộc Supervised Learning và 2 bài toán thuộc Unsupervised Learning?',
        a: 'Supervised: Regression (Hồi quy) & Classification (Phân loại). Unsupervised: Clustering (Phân cụm) & Association / Dimensionality Reduction.'
      },
      {
        q: 'Tiêu chí chọn thuộc tính làm nút gốc trong cây quyết định ID3?',
        a: 'Chọn thuộc tính có Information Gain (độ lợi thông tin) lớn nhất, tức là làm giảm Entropy nhiều nhất.'
      },
      {
        q: 'Kể tên 4 thuật toán Reinforcement Learning và 2 phương pháp Ensemble?',
        a: 'RL: Q-Learning, SARSA, DQN, A3C (và Genetic algorithm). Ensemble: Random Forest, Gradient Boosting.'
      },
      {
        q: 'E_train và E_test khác nhau thế nào?',
        a: 'E_train là sai số trên dữ liệu huấn luyện (in-sample); E_test là sai số trên dữ liệu chưa thấy (out-of-sample) — mới phản ánh khả năng tổng quát hóa.'
      },
      {
        q: 'Nhược điểm chính của cây quyết định?',
        a: 'Không ổn định, chỉ tách theo 1 thuộc tính mỗi lần, lựa chọn sau phụ thuộc lựa chọn trước, cần dữ liệu cân bằng.'
      },
      {
        q: 'Mạng 3-4-2 fully connected có bao nhiêu nơ-ron, trọng số, tham số?',
        a: '6 nơ-ron (4 + 2), 20 trọng số (3×4 + 4×2), 26 tham số (thêm 6 bias).'
      },
      {
        q: 'Cho x = 1, 2, 3 và y = 2, 4, 9. Tìm đường hồi quy bình phương tối thiểu.',
        a: 'x̄ = 2, ȳ = 5; Σ(x−x̄)(y−ȳ) = 3 + 0 + 4 = 7; Σ(x−x̄)² = 2 ⇒ w₁ = 3.5; w₀ = 5 − 3.5×2 = −2 ⇒ ŷ = −2 + 3.5x.'
      },
      {
        q: 'Giá trị thật y = (3, 5, 2), dự đoán ŷ = (4, 5, 0). Tính MAE và MSE.',
        a: 'Sai số |e| = 1, 0, 2 ⇒ MAE = 3/3 = 1; e² = 1, 0, 4 ⇒ MSE = 5/3 ≈ 1.667.'
      },
      {
        q: 'Tập có 4 mẫu Yes, 4 mẫu No. Entropy bằng bao nhiêu? Nếu 8 Yes, 0 No?',
        a: 'E(4:4) = 1 (lớn nhất, cân bằng); E(8:0) = 0 (thuần nhất).'
      },
      {
        q: 'Khoảng cách Euclid giữa P(2, 5) và Q(5, 1)?',
        a: 'd = √((2−5)² + (5−1)²) = √(9 + 16) = √25 = 5.'
      },
      {
        q: 'Cụm gồm (1,2), (3,4), (5,3). Tâm cụm mới?',
        a: '((1+3+5)/3, (2+4+3)/3) = (3, 3).'
      },
      {
        q: 'Khi nào k-Means dừng?',
        a: 'Khi phép gán điểm vào cụm (hoặc vị trí các tâm) không thay đổi giữa 2 vòng lặp liên tiếp, hoặc đạt số vòng lặp tối đa.'
      },
      {
        q: 'Vì sao Naive Bayes cần giả định các đặc trưng độc lập có điều kiện?',
        a: 'Vì ước lượng trực tiếp P(a_1, ..., a_d | y) cần mẫu rất lớn (mỗi tổ hợp phải xuất hiện nhiều lần); với giả định độc lập, P(a_1, ..., a_d | y) = ∏ P(a_j | y) ước lượng dễ bằng đếm tần suất.'
      },
      {
        q: 'Tiêu chí tách nút trong cây quyết định cần thỏa tính chất gì?',
        a: 'Đo mức hỗn tạp (impurity) của các lớp trong nút: lớn nhất khi số mẫu các lớp bằng nhau, nhỏ nhất (bằng 0) khi nút thuần ⇒ dùng Entropy, chọn thuộc tính có Information Gain lớn nhất.'
      },
      {
        q: 'Forward pass của một perceptron với hàm sigmoid gồm những bước nào?',
        a: 'Tính a = dot(x, w) (tổng có trọng số), rồi output = f(a) = 1/(1 + e^(−a)); đây chính là logistic regression.'
      },
      {
        q: 'VD CO2 (9 xe): x̄ ≈ 3.03, ȳ ≈ 226.22, Σ(x−x̄)(y−ȳ) ≈ 245.43, Σ(x−x̄)² = 5.58. Tính θ_1, θ_0 và dự đoán CO2 khi EngineSize = 2.4?',
        a: 'θ_1 ≈ 245.43/5.58 ≈ 43.98; θ_0 ≈ 226.22 − 43.98×3.03 ≈ 92.80 ⇒ ŷ ≈ 92.80 + 43.98×2.4 ≈ 198.4.'
      },
      {
        q: 'Gain(S, Sex) và Gain(S, Cholesterol) trong VD chọn thuốc (S: [9B, 5A], E = 0.940)? Chọn thuộc tính nào?',
        a: 'Sex: F [3B,4A] E = 0.985, M [6B,1A] E = 0.592 ⇒ Gain = 0.940 − [(7/14)0.985 + (7/14)0.592] = 0.151. Cholesterol: Normal [6B,2A] E = 0.811, High [3B,3A] E = 1.0 ⇒ Gain = 0.940 − [(8/14)0.811 + (6/14)1.0] = 0.048 ⇒ chọn Sex.'
      },
      {
        q: 'Naive Bayes Hire: mẫu (Masters, UX Design, Java, TRUE) được dự đoán lớp nào?',
        a: 'Score(yes) = 8/14 × 4/8 × 2/8 × 6/8 × 4/8 ≈ 0.026; Score(no) = 6/14 × 1/6 × 2/6 × 1/6 × 3/6 ≈ 0.002 ⇒ yes.'
      },
      {
        q: 'Trong cây quyết định, nút trong, nhánh và nút lá tương ứng với gì?',
        a: 'Nút trong = một phép kiểm tra (test) trên thuộc tính; nhánh = một kết quả của phép kiểm tra; nút lá = nhãn phân lớp.'
      },
      {
        q: 'Khi nào chọn Classical ML, Ensembles, Neural Networks/DL hay Reinforcement Learning?',
        a: 'Dữ liệu đơn giản, đặc trưng rõ ⇒ Classical ML; chất lượng là vấn đề thực sự ⇒ Ensembles; dữ liệu phức tạp, đặc trưng không rõ ⇒ NN & DL; không có dữ liệu nhưng có môi trường để tương tác ⇒ RL.'
      },
      {
        q: 'Quan hệ bao hàm giữa AI, ML, Neural Nets, Deep Learning? Ba thành phần của ML?',
        a: 'AI ⊃ ML ⊃ Neural Nets ⊃ Deep Learning. Ba thành phần: Data, Features, Algorithms.'
      },
      {
        q: 'Kể 8 kỹ thuật ML chính (Major ML techniques).',
        a: 'Regression/Estimation, Classification, Clustering, Associations, Anomaly detection, Sequence mining (Markov Model, HMM), Dimension Reduction (PCA), Recommendation systems.'
      },
      {
        q: 'Information Gain của Highest Degree trong VD Hire (Yes 8/No 6)?',
        a: 'E(S) = 0.985; Bachelors 3/2 E = 0.971, Masters 4/1 E = 0.722, PhD 1/3 E = 0.811 ⇒ Gain = 0.985 − (5/14)0.971 − (5/14)0.722 − (4/14)0.811 = 0.149.'
      },
      {
        q: 'Trong VD cây quyết định 14 mẫu (8 Yes/6 No), Information Gain của các thuộc tính là bao nhiêu và chọn gốc nào?',
        a: 'Highest Degree 0.149; Work Experience 0.189; Favorite Language 0.258; Needs Work Visa 0.000 ⇒ chọn Favorite Language làm nút gốc (IG lớn nhất).'
      },
      {
        q: 'Vì sao Gain(Needs Work Visa) = 0?',
        a: 'Cả hai nhánh TRUE và FALSE đều 4 Yes/3 No, cùng tỷ lệ với tập gốc 8/6 ⇒ entropy mỗi nhánh = 0.985 = E(S) ⇒ không giảm entropy.'
      },
      {
        q: 'Overfitting là gì và dấu hiệu?',
        a: 'Mô hình học quá khớp tập huấn luyện, bắt cả nhiễu ⇒ training accuracy cao nhưng out-of-sample accuracy thấp, không tổng quát hóa.'
      },
      {
        q: 'Ưu và nhược điểm của Train/Test split?',
        a: 'Ưu: tập train và test loại trừ nhau ⇒ đánh giá out-of-sample chính xác hơn. Nhược: kết quả phụ thuộc nhiều vào cách chia dữ liệu ⇒ khắc phục bằng K-fold cross-validation (VD 4 fold: 80, 84, 82, 86% ⇒ 83%).'
      },
      {
        q: 'Specificity khác Sensitivity (Recall) thế nào?',
        a: 'Specificity = TN/(TN + FP): tỷ lệ mẫu âm đoán đúng là âm; Sensitivity = TP/(TP + FN): tỷ lệ mẫu dương đoán đúng là dương.'
      },
      {
        q: 'Confusion matrix TP = 6, FN = 9, FP = 1, TN = 24. Precision và Recall của lớp dương?',
        a: 'Precision = 6/7 ≈ 0.86; Recall = 6/15 = 0.40; F1 ≈ 0.55.'
      },
      {
        q: 'Khoảng cách Euclid giữa khách hàng (54, 190, 3) và (50, 200, 8)?',
        a: '√(4² + 10² + 5²) = √141 ≈ 11.87.'
      },
      {
        q: 'Mục tiêu của k-Means về khoảng cách trong cụm và giữa các cụm?',
        a: 'Cực tiểu khoảng cách trong cụm (intra-cluster), cực đại khoảng cách giữa các cụm (inter-cluster); các cụm không chồng lấn.'
      },
      {
        q: 'Làm sao gộp bias vào trọng số perceptron?',
        a: 'Thêm đầu vào hằng x_N = 1 với trọng số w_N = b.'
      },
      {
        q: 'Trong bảng 14 bệnh nhân chọn thuốc, đếm số Drug A/B theo Cholesterol và theo Sex?',
        a: 'Cholesterol Normal: 6B/2A (p1, p3, p4, p5, p8, p9, p10, p13); High: 3B/3A (p2, p6, p7, p11, p12, p14). Sex F: 3B/4A (p1, p2, p3, p4, p8, p12, p14); M: 6B/1A ⇒ Sex tách tốt hơn.'
      },
      {
        q: 'Nêu các mốc lịch sử và ứng dụng của cây phân lớp (tree classifiers)?',
        a: 'CART (Classification And Regression Trees): Friedman 1977; họ ID3 và C4.5: Quinlan 1979–1983; cải tiến giữa thập niên 1990 (pruning, đặc trưng số). Ứng dụng: thực vật học (Stace 1991), y học (tiểu đường Pima Indian, nhồi máu cơ tim cấp), sinh học tính toán (tương tác gen).'
      },
      {
        q: 'Trong sơ đồ Training set → ML Algorithm → Model (f) với đầu vào Income, gender, age, family status, zipcode, mô hình f có thể dự đoán gì?',
        a: 'Credit amount $ (giá trị liên tục ⇒ hồi quy) hoặc Credit yes/no (nhãn rời rạc ⇒ phân loại); độ tin cậy của f được đánh giá qua E_train và E_test.'
      },
      {
        q: 'Testing data khác training data thế nào trong pha kiểm tra?',
        a: 'Testing data ≠ training data: mô hình đã học từ training data (có input và output) phải ra quyết định trên dữ liệu chưa thấy để đánh giá khả năng tổng quát hóa.'
      },
      {
        q: 'Viết công thức khoảng cách Cosine dạng khai triển N chiều.',
        a: 'D(x, y) = (x·y)/(‖x‖·‖y‖) = (x_1y_1 + ... + x_Ny_N)/(√(Σ_n x_n²)·√(Σ_n y_n²)).'
      },
      {
        q: 'MNIST là gì?',
        a: 'CSDL chữ số viết tay: 60.000 ảnh train, 10.000 ảnh test, vector R^784 (ảnh 28×28), nhãn là chữ số; lỗi: Linear 7–12%, KNN 0.5–5%, NN 0.35–4.7%, CNN 0.23–1.7%.'
      }
    ]
  }
];


export const SYLLABUS_CHAPTER_IDS = ['ch1-2', 'ch3', 'ch3a', 'ch4', 'ch5', 'ch6', 'ch7'];
