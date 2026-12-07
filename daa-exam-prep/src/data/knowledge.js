import { P, H, L, OL, CODE, TB, F, ANS, TIP, WARN, PART, TREE, bQuickSort, QS_COMPLEXITY, bStrassen, bBlockMul, MATMUL_COMPLEXITY, bMatrixChain, bLCS, bBinom, bKnap01, bKruskal, bDijkstra, bHuffman, bCoin, bGreedyKnap, bTruck, bActivity, bBinaryStrings, bStrings, bKSubsets, bPerm, bQueens, bMaze, bSubsetSum, bExperiment, BT_TEMPLATE } from '../lib/build';
import { countQueens, fmt } from '../lib/algo';
import { G_K1, G_K2, G_D1, G_D2, MAZE1, MAZE2 } from './graphs';

// Đếm số phép toán cho các ví dụ thực nghiệm
const fibCalls = (n) => (n <= 1 ? 1 : 1 + fibCalls(n - 1) + fibCalls(n - 2));
const fib = (n) => (n <= 1 ? n : fib(n - 1) + fib(n - 2));

export const CPP_TIMING = `#include <bits/stdc++.h>
using namespace std;
using namespace std::chrono;

long long dem = 0;                 // đếm số phép toán cơ bản
void thuatToan(vector<int>& A) {   // thay bằng thuật toán cần đo
    int n = A.size();
    for (int i = 0; i < n; i++)
        for (int j = 0; j <= i; j++) { A[i] += A[j]; dem++; }
}

int main() {
    for (int n = 1000; n <= 16000; n *= 2) {
        vector<int> A(n, 1);
        dem = 0;
        auto t1 = high_resolution_clock::now();
        thuatToan(A);
        auto t2 = high_resolution_clock::now();
        double ms = duration<double, milli>(t2 - t1).count();
        printf("n = %6d | so phep toan = %12lld | thoi gian = %8.3f ms\\n", n, dem, ms);
    }
    // Nhận xét: n tăng gấp đôi mà thời gian tăng ~4 lần ⇒ T(n) = Θ(n²)
}`;

export const PY_TIMING = `import time

def thuat_toan(A):                 # thay bằng thuật toán cần đo
    dem = 0
    n = len(A)
    for i in range(n):
        for j in range(i + 1):
            A[i] += A[j]; dem += 1
    return dem

for n in [500, 1000, 2000, 4000]:
    A = [1] * n
    t1 = time.perf_counter()
    dem = thuat_toan(A)
    t2 = time.perf_counter()
    print(f"n = {n:5d} | phep toan = {dem:10d} | thoi gian = {(t2 - t1) * 1000:8.2f} ms")`;

export const CHAPTERS = [
  // =====================================================================
  {
    id: 'c1',
    no: 1,
    title: 'Độ phức tạp thuật toán',
    exam: 'Câu 1 (2 điểm)',
    summary: 'Đếm phép toán cơ bản, ký hiệu O – Ω – Θ, chứng minh theo định nghĩa, so sánh và sắp xếp các lớp độ phức tạp, ước lượng lý thuyết và thực nghiệm.',
    sections: [
      {
        title: '1. Thời gian chạy và phép toán cơ bản',
        blocks: [
          L([
            '<b>Kích thước dữ liệu vào</b> n: số phần tử mảng, số đỉnh/cạnh, số chữ số...',
            '<b>Phép toán cơ bản</b>: phép được thực hiện nhiều nhất (so sánh, gán, cộng, nhân...). Thời gian chạy T(n) = số lần thực hiện phép toán cơ bản.',
            '<b>Tốt nhất</b> T<sub>best</sub>(n): dữ liệu thuận lợi nhất; <b>xấu nhất</b> T<sub>worst</sub>(n): bất lợi nhất; <b>trung bình</b> T<sub>avg</sub>(n): kỳ vọng trên mọi bộ dữ liệu.',
          ]),
          TB(
            ['Cấu trúc', 'Cách tính'],
            [
              ['Lệnh đơn (gán, so sánh, đọc/ghi)', 'O(1)'],
              ['Dãy lệnh S1; S2', 'T1 + T2 ⇒ O(max(f1, f2)) (quy tắc cộng)'],
              ['if C then S1 else S2', 'T(C) + max(T(S1), T(S2))'],
              ['Vòng lặp k lần, thân tốn T(thân)', 'k × T(thân) (quy tắc nhân)'],
              ['Vòng lặp lồng phụ thuộc', 'Dùng tổng Σ: Σ<sub>i=1..n</sub> i = n(n+1)/2, Σ i² = n(n+1)(2n+1)/6'],
              ['Biến chạy nhân/chia 2 (i ← 2i, i ← i/2)', '⌊log₂n⌋ + 1 lần ⇒ O(log n)'],
            ],
          ),
        ],
      },
      {
        title: '2. Ký hiệu O, Ω, Θ (định nghĩa để chứng minh)',
        blocks: [
          F('f(n) = O(g(n)) ⇔ ∃ c &gt; 0, n₀: 0 ≤ f(n) ≤ c·g(n) ∀ n ≥ n₀ &nbsp;&nbsp;(chặn trên)'),
          F('f(n) = Ω(g(n)) ⇔ ∃ c &gt; 0, n₀: f(n) ≥ c·g(n) ≥ 0 ∀ n ≥ n₀ &nbsp;&nbsp;(chặn dưới)'),
          F('f(n) = Θ(g(n)) ⇔ ∃ c₁, c₂ &gt; 0, n₀: c₁·g(n) ≤ f(n) ≤ c₂·g(n) ∀ n ≥ n₀ &nbsp;&nbsp;(chặn chặt)'),
          P('<b>Dùng giới hạn</b> (nhanh khi so sánh 2 hàm): đặt L = lim<sub>n→∞</sub> f(n)/g(n).'),
          L([
            'L = 0 ⇒ f = O(g) nhưng f ≠ Θ(g) (f tăng chậm hơn hẳn).',
            '0 &lt; L &lt; ∞ ⇒ f = Θ(g).',
            'L = ∞ ⇒ f = Ω(g) nhưng f ≠ O(g).',
          ]),
          TIP('Đa thức bậc k: a<sub>k</sub>n<sup>k</sup> + … + a₀ = Θ(n<sup>k</sup>) (a<sub>k</sub> &gt; 0). log<sub>a</sub>n = Θ(log<sub>b</sub>n) với mọi cơ số a, b &gt; 1 nên thường bỏ cơ số.'),
        ],
      },
      {
        title: '3. Thứ tự các lớp độ phức tạp',
        blocks: [
          F('1 &lt; log n &lt; √n &lt; n &lt; n log n &lt; n² &lt; n³ &lt; 2ⁿ &lt; n! &lt; nⁿ'),
          TB(
            ['Tên', 'Ký hiệu', 'n = 8', 'n = 16', 'Ví dụ'],
            [
              ['Hằng (constant)', 'O(1)', '1', '1', 'Truy cập a[i]'],
              ['Logarit (logarithmic)', 'O(log n)', '3', '4', 'Tìm kiếm nhị phân'],
              ['Tuyến tính (linear)', 'O(n)', '8', '16', 'Tìm kiếm tuần tự, tìm max'],
              ['n log n (linearithmic)', 'O(n log n)', '24', '64', 'MergeSort, QuickSort (TB), Heapsort'],
              ['Bình phương (quadratic)', 'O(n²)', '64', '256', 'Sắp xếp chọn, nổi bọt, chèn'],
              ['Lập phương (cubic)', 'O(n³)', '512', '4096', 'Nhân ma trận thường, Floyd'],
              ['Mũ (exponential)', 'O(2ⁿ)', '256', '65 536', 'Liệt kê tập con, Tháp Hà Nội'],
              ['Giai thừa (factorial)', 'O(n!)', '40 320', '≈ 2.1·10¹³', 'Liệt kê hoán vị, TSP vét cạn'],
            ],
          ),
        ],
      },
      {
        title: '4. Ước lượng bằng thực nghiệm',
        blocks: [
          OL([
            'Cài đặt thuật toán, thêm <b>biến đếm</b> phép toán cơ bản (hoặc đo thời gian bằng đồng hồ).',
            'Cho chạy với n = 1, 2, …, 8 (hoặc n tăng gấp đôi: 1000, 2000, 4000...). Ghi lại kết quả vào bảng.',
            'Nhận xét tỉ số T(2n)/T(n): ≈ 2 ⇒ O(n); ≈ 4 ⇒ O(n²); ≈ 8 ⇒ O(n³); tăng thêm 1 lượng hằng ⇒ O(log n); bình phương ⇒ O(2ⁿ).',
            'So khớp bảng với hàm dự đoán (ví dụ n(n+1)/2) để kết luận.',
          ]),
          CODE(CPP_TIMING, 'Code C++ đo thời gian chạy và đếm phép toán'),
          CODE(PY_TIMING, 'Code Python tương đương'),
        ],
      },
    ],
    examples: [
      {
        title: 'Ví dụ 1 — Đánh giá thuật toán có vòng lặp lồng (dạng đề thi)',
        prompt: [
          CODE(`List ← {A[1], A[2], ..., A[n]}
for i = 1 to n do
   if A[i] > max then
       max ← A[i]
   for j = 1 to i do
       A[i] ← A[i] + A[j]
return A`),
          P('a) Tính độ phức tạp trong trường hợp tốt nhất. b) Dùng ký hiệu Θ xác định lớp độ phức tạp.'),
        ],
        solution: [
          PART('a) Trường hợp tốt nhất', [
            L([
              'Phép so sánh <code>A[i] &gt; max</code>: thực hiện đúng <b>n</b> lần (mỗi vòng i một lần).',
              'Phép gán <code>max ← A[i]</code>: tốt nhất là <b>0</b> lần (khi điều kiện luôn sai), xấu nhất n lần.',
              'Vòng j chạy i lần với mỗi i ⇒ phép cộng/gán <code>A[i] ← A[i] + A[j]</code> thực hiện Σ<sub>i=1..n</sub> i = <b>n(n+1)/2</b> lần — không phụ thuộc dữ liệu.',
            ]),
            F('T<sub>best</sub>(n) = n + 0 + n(n+1)/2 = n²/2 + 3n/2'),
            ANS('T<sub>best</sub>(n) = n²/2 + 3n/2 = O(n²). (Trường hợp xấu nhất chỉ thêm n phép gán: n²/2 + 5n/2 — cùng bậc n².)'),
          ]),
          PART('b) Lớp Θ', [
            P('Cần tìm c₁, c₂, n₀ sao cho c₁n² ≤ n²/2 + 3n/2 ≤ c₂n² với mọi n ≥ n₀.'),
            L([
              'Chặn dưới: n²/2 + 3n/2 ≥ n²/2 ⇒ chọn c₁ = 1/2.',
              'Chặn trên: với n ≥ 1 thì 3n/2 ≤ 3n²/2 ⇒ n²/2 + 3n/2 ≤ n²/2 + 3n²/2 = 2n² ⇒ chọn c₂ = 2.',
            ]),
            ANS('Với c₁ = 1/2, c₂ = 2, n₀ = 1: (1/2)n² ≤ T(n) ≤ 2n² ⇒ <b>T(n) = Θ(n²)</b>.'),
            bExperiment((n) => n + (n * (n + 1)) / 2, 'T(n) đếm được', undefined, { label: 'n²/2 + 3n/2', f: (n) => n * n / 2 + 1.5 * n }),
          ]),
        ],
      },
      {
        title: 'Ví dụ 2 — So sánh với O(n² log₂n) (dạng đề thi)',
        prompt: [
          CODE(`Sắp xếp công việc theo thời điểm kết thúc f1 ≤ f2 ≤ ... ≤ fn
A ← ∅
for i = 1 to n do
   for j = 1 to |A| do          // kiểm tra job i với từng job trong A
      if (job i tương thích với job j) ...
   if (job i tương thích với A) then A ← A ∪ {i}
return A`),
          P('So sánh độ phức tạp của thuật toán trên với O(n² log₂n).'),
        ],
        solution: [
          L([
            'Bước sắp xếp n công việc (MergeSort/HeapSort): <b>O(n log n)</b>.',
            'Vòng i chạy n lần; vòng j chạy |A| lần, mà |A| ≤ i − 1 ⇒ số phép kiểm tra ≤ Σ<sub>i=1..n</sub>(i − 1) = n(n−1)/2 = <b>O(n²)</b>.',
            'Tổng: T(n) = O(n log n) + O(n²) = <b>O(n²)</b> (quy tắc cộng, lấy hạng tử lớn).',
          ]),
          P('So sánh: lim<sub>n→∞</sub> n² / (n² log₂n) = lim 1/log₂n = 0 ⇒ n² tăng chậm hơn hẳn n² log₂n.'),
          ANS('T(n) = O(n²) ⊂ O(n² log₂n): thuật toán <b>thuộc</b> O(n² log₂n) nhưng <b>tốt hơn</b> (không phải Θ(n² log₂n)). Nếu chỉ so job i với job cuối cùng trong A thì vòng j còn O(1) ⇒ T(n) = O(n log n).'),
        ],
      },
      {
        title: 'Ví dụ 3 — Vòng lặp nhân đôi lồng trong vòng lặp tuyến tính',
        prompt: [
          CODE(`dem ← 0
for i = 1 to n do
   j ← 1
   while j < n do
      dem ← dem + 1
      j ← j * 2`),
          P('Tính số lần thực hiện lệnh dem ← dem + 1 và xác định độ phức tạp.'),
        ],
        solution: [
          L([
            'Vòng while: j nhận các giá trị 1, 2, 4, …, 2<sup>k</sup> &lt; n ⇒ số lần lặp = ⌈log₂n⌉ (với n ≥ 2).',
            'Vòng for chạy n lần, mỗi lần while chạy ⌈log₂n⌉ lần (không phụ thuộc i).',
          ]),
          F('T(n) = n · ⌈log₂n⌉'),
          bExperiment((n) => n * (n <= 1 ? 0 : Math.ceil(Math.log2(n))), 'dem', [1, 2, 3, 4, 5, 6, 7, 8]),
          ANS('T(n) = n⌈log₂n⌉ = <b>Θ(n log n)</b>.'),
        ],
      },
      {
        title: 'Ví dụ 4 — Chứng minh theo định nghĩa O, Θ',
        prompt: [P('a) Chứng minh 3n² + 5n + 2 = Θ(n²). b) Chứng minh n³ ≠ O(n²). c) So sánh 2ⁿ và n!.')],
        solution: [
          PART('a) 3n² + 5n + 2 = Θ(n²)', [
            L([
              'Chặn trên: với n ≥ 1: 5n ≤ 5n², 2 ≤ 2n² ⇒ 3n² + 5n + 2 ≤ 10n² ⇒ c₂ = 10.',
              'Chặn dưới: 3n² + 5n + 2 ≥ 3n² ⇒ c₁ = 3.',
            ]),
            ANS('Với c₁ = 3, c₂ = 10, n₀ = 1 ⇒ 3n² + 5n + 2 = Θ(n²).'),
          ]),
          PART('b) n³ ≠ O(n²) — phản chứng', [
            P('Giả sử n³ = O(n²) ⇒ ∃ c, n₀: n³ ≤ c·n² ∀ n ≥ n₀ ⇒ n ≤ c ∀ n ≥ n₀. Vô lý vì chọn n = max(n₀, ⌈c⌉ + 1) &gt; c.'),
            ANS('Vậy n³ ≠ O(n²).'),
          ]),
          PART('c) 2ⁿ và n!', [
            P('Với n ≥ 4: n! = 1·2·3·4·…·n ≥ 2·2·2·…·2 (từ 4 trở đi mỗi thừa số ≥ 2) ⇒ n! ≥ 2ⁿ. Hơn nữa lim 2ⁿ/n! = 0.'),
            ANS('2ⁿ = O(n!) nhưng n! ≠ O(2ⁿ) ⇒ exponential &lt; factorial.'),
          ]),
        ],
      },
      {
        title: 'Ví dụ 5 — Sắp xếp các lớp độ phức tạp và tìm kiếm nhị phân (dạng đề thi)',
        prompt: [
          P('Sắp xếp theo thứ tự không giảm: <i>Linear; logarithmic; linearithmic; factorial; quadratic; exponential; cubic</i>. Sau đó cho biết độ phức tạp của tìm kiếm nhị phân.'),
        ],
        solution: [
          ANS('logarithmic O(log n) &lt; linear O(n) &lt; linearithmic O(n log n) &lt; quadratic O(n²) &lt; cubic O(n³) &lt; exponential O(2ⁿ) &lt; factorial O(n!).'),
          CODE(`function BinarySearch(a[1..n], x)
  l ← 1 ; r ← n
  while l <= r do
    m ← (l + r) div 2
    if a[m] = x then return m
    else if a[m] < x then l ← m + 1
    else r ← m − 1
  return 0`),
          L([
            'Mỗi vòng lặp, đoạn tìm kiếm giảm còn một nửa: n → n/2 → n/4 → … → 1 ⇒ tối đa ⌊log₂n⌋ + 1 vòng.',
            'Hệ thức truy hồi: T(n) = T(n/2) + 1, T(1) = 1 ⇒ T(n) = log₂n + 1.',
            'Tốt nhất: O(1) (x nằm ngay giữa). Xấu nhất và trung bình: <b>O(log n)</b>.',
          ]),
        ],
      },
    ],
  },
  // =====================================================================
  {
    id: 'c2',
    no: 2,
    title: 'Đệ quy & độ phức tạp đệ quy',
    exam: 'Câu 2 (2 điểm)',
    summary: 'Thiết kế thuật toán đệ quy, lập và giải hệ thức truy hồi (thế lặp, cây đệ quy, định lý Master), khử đệ quy, ước lượng thực nghiệm.',
    sections: [
      {
        title: '1. Cấu trúc một thuật toán đệ quy',
        blocks: [
          L([
            '<b>Phần neo (điểm dừng)</b>: trường hợp nhỏ giải trực tiếp (n = 0, n = 1, mảng rỗng...).',
            '<b>Phần đệ quy</b>: đưa bài toán kích thước n về bài toán cùng dạng nhỏ hơn (n − 1, n/2...).',
            'Thiết kế: (1) tham số hóa bài toán theo n; (2) tìm trường hợp suy biến; (3) tìm cách tách bài toán kích thước n thành bài toán nhỏ hơn rồi ghép kết quả.',
          ]),
          CODE(`function GiaiThua(n)
  if n = 0 then return 1             // phần neo
  return n * GiaiThua(n − 1)         // phần đệ quy
// T(n) = T(n − 1) + 1, T(0) = 1 ⇒ T(n) = n + 1 = Θ(n)`),
        ],
      },
      {
        title: '2. Giải hệ thức truy hồi',
        blocks: [
          H('a) Phương pháp thế (lặp)'),
          P('Thay liên tiếp T(n − 1), T(n − 2)... cho đến điểm dừng rồi cộng lại. Ví dụ T(n) = T(n − 1) + n, T(1) = 1:'),
          F('T(n) = T(n−1) + n = T(n−2) + (n−1) + n = … = T(1) + 2 + 3 + … + n = n(n+1)/2 = Θ(n²)'),
          H('b) Định lý thợ (Master) — cho T(n) = a·T(n/b) + f(n), a ≥ 1, b &gt; 1'),
          TB(
            ['Trường hợp', 'Điều kiện', 'Kết quả'],
            [
              ['1', 'f(n) = O(n<sup>log<sub>b</sub>a − ε</sup>)', 'T(n) = Θ(n<sup>log<sub>b</sub>a</sup>)'],
              ['2', 'f(n) = Θ(n<sup>log<sub>b</sub>a</sup>)', 'T(n) = Θ(n<sup>log<sub>b</sub>a</sup> · log n)'],
              ['3', 'f(n) = Ω(n<sup>log<sub>b</sub>a + ε</sup>) và a·f(n/b) ≤ c·f(n), c &lt; 1', 'T(n) = Θ(f(n))'],
            ],
          ),
          TB(
            ['Hệ thức', 'a, b, n<sup>log<sub>b</sub>a</sup>', 'Kết quả', 'Thuật toán'],
            [
              ['T(n) = T(n/2) + 1', '1, 2, n⁰ = 1 (TH2)', 'Θ(log n)', 'Tìm kiếm nhị phân'],
              ['T(n) = 2T(n/2) + 1', '2, 2, n (TH1)', 'Θ(n)', 'Tìm max chia đôi'],
              ['T(n) = 2T(n/2) + n', '2, 2, n (TH2)', 'Θ(n log n)', 'MergeSort, QuickSort tốt nhất'],
              ['T(n) = 7T(n/2) + n²', '7, 2, n^2.81 (TH1)', 'Θ(n^2.81)', 'Strassen'],
              ['T(n) = 8T(n/2) + n²', '8, 2, n³ (TH1)', 'Θ(n³)', 'Nhân ma trận chia khối'],
              ['T(n) = 2T(n/2) + n²', '2, 2, n (TH3)', 'Θ(n²)', ''],
            ],
          ),
          H('c) Các hệ thức không chia đôi (thuộc lòng)'),
          TB(
            ['Hệ thức', 'Nghiệm', 'Ví dụ'],
            [
              ['T(n) = T(n − 1) + c', 'Θ(n)', 'Giai thừa, tổng mảng, tổng số lẻ'],
              ['T(n) = T(n − 1) + n', 'Θ(n²)', 'Sắp xếp chọn đệ quy, QuickSort xấu nhất'],
              ['T(n) = 2T(n − 1) + 1', '2ⁿ − 1 = Θ(2ⁿ)', 'Tháp Hà Nội'],
              ['T(n) = T(n − 1) + T(n − 2) + 1', 'Θ(φⁿ) ≈ Θ(1.618ⁿ)', 'Fibonacci đệ quy thường'],
            ],
          ),
        ],
      },
      {
        title: '3. Khử đệ quy',
        blocks: [
          L([
            '<b>Đệ quy đuôi</b> (lời gọi đệ quy là lệnh cuối) ⇒ thay bằng vòng lặp while, cập nhật tham số.',
            '<b>Đệ quy tuyến tính</b> (tính từ dưới lên được) ⇒ dùng vòng for và biến tích lũy (giai thừa, Fibonacci, tổng).',
            '<b>Đệ quy tổng quát</b> (nhiều lời gọi: QuickSort, duyệt cây) ⇒ dùng <b>ngăn xếp (stack)</b> tự quản lý để lưu các tham số chờ xử lý.',
          ]),
          CODE(`procedure QuickSortKhuDeQuy(a, n)          // dùng stack lưu cặp (l, r)
  Push(S, (1, n))
  while S ≠ ∅ do
    (l, r) ← Pop(S)
    if l < r then
      phân hoạch đoạn [l..r] với chốt x như bản đệ quy → được i, j
      Push(S, (l, j)) ; Push(S, (i, r))`, 'Khử đệ quy bằng ngăn xếp (QuickSort)'),
        ],
      },
    ],
    examples: [
      {
        title: 'Ví dụ 1 — Tổng các số lẻ của mảng bằng đệ quy (dạng đề thi)',
        prompt: [P('Thiết kế thuật toán đệ quy tính tổng các số lẻ trong mảng A[1..n]. Ước lượng thời gian chạy. Khử đệ quy thuật toán.')],
        solution: [
          P('Ý tưởng: Tổng lẻ của A[1..n] = (A[n] nếu A[n] lẻ, ngược lại 0) + Tổng lẻ của A[1..n−1]. Điểm dừng n = 0 ⇒ tổng = 0.'),
          CODE(`function SumOdd(A, n)
  if n = 0 then return 0                        // phần neo
  if A[n] mod 2 ≠ 0 then return A[n] + SumOdd(A, n − 1)
  else return SumOdd(A, n − 1)`),
          L([
            'Mỗi lời gọi tốn hằng số c phép toán (1 so sánh n = 0, 1 phép mod + so sánh, ≤ 1 phép cộng) và gọi 1 lần với n − 1.',
            'Hệ thức: T(0) = c₀; T(n) = T(n − 1) + c.',
          ]),
          F('T(n) = T(n−1) + c = T(n−2) + 2c = … = T(0) + n·c = c₀ + c·n'),
          ANS('T(n) = c·n + c₀ = <b>Θ(n)</b>; bộ nhớ ngăn xếp đệ quy cũng Θ(n).'),
          CODE(`function SumOddLap(A, n)          // khử đệ quy
  s ← 0
  for i ← 1 to n do
    if A[i] mod 2 ≠ 0 then s ← s + A[i]
  return s                        // Θ(n) thời gian, O(1) bộ nhớ`, 'Phiên bản khử đệ quy'),
          bExperiment((n) => n + 1, 'Số lời gọi SumOdd'),
        ],
      },
      {
        title: 'Ví dụ 2 — Tìm kiếm nhị phân đệ quy và khử đệ quy',
        prompt: [P('Viết thuật toán tìm kiếm nhị phân đệ quy, lập hệ thức truy hồi và giải. Khử đệ quy.')],
        solution: [
          CODE(`function BS(a, l, r, x)
  if l > r then return 0                    // không tìm thấy
  m ← (l + r) div 2
  if a[m] = x then return m
  if x < a[m] then return BS(a, l, m − 1, x)
  else return BS(a, m + 1, r, x)`),
          F('T(1) = 1;  T(n) = T(n/2) + 1'),
          P('Thế lặp với n = 2<sup>k</sup>: T(n) = T(n/2) + 1 = T(n/4) + 2 = … = T(n/2<sup>k</sup>) + k = T(1) + k = 1 + log₂n.'),
          ANS('T(n) = log₂n + 1 = <b>Θ(log n)</b> (xấu nhất).'),
          P('Lời gọi đệ quy là lệnh cuối cùng (đệ quy đuôi) ⇒ khử bằng vòng lặp: thay "return BS(a, l, m−1, x)" bằng "r ← m − 1" và lặp lại — chính là bản lặp ở chương 1.'),
        ],
      },
      {
        title: 'Ví dụ 3 — Tháp Hà Nội: hệ thức T(n) = 2T(n−1) + 1',
        prompt: [P('Cho thuật toán chuyển n đĩa. Lập hệ thức truy hồi số lần chuyển đĩa, giải và kiểm tra thực nghiệm với n = 1..8.')],
        solution: [
          CODE(`procedure HaNoi(n, A, B, C)      // chuyển n đĩa từ A sang C qua B
  if n = 1 then chuyển 1 đĩa A → C ; return
  HaNoi(n − 1, A, C, B)
  chuyển 1 đĩa A → C
  HaNoi(n − 1, B, A, C)`),
          F('T(1) = 1;  T(n) = 2T(n−1) + 1'),
          P('Thế lặp: T(n) = 2T(n−1) + 1 = 4T(n−2) + 2 + 1 = … = 2<sup>n−1</sup>T(1) + 2<sup>n−2</sup> + … + 2 + 1 = 2<sup>n</sup> − 1.'),
          bExperiment((n) => 2 ** n - 1, 'Số lần chuyển', undefined),
          ANS('T(n) = 2ⁿ − 1 = <b>Θ(2ⁿ)</b>: n tăng 1 thì số lần chuyển tăng gấp đôi (khớp bảng thực nghiệm).'),
        ],
      },
      {
        title: 'Ví dụ 4 — Fibonacci: đệ quy thường vs khử đệ quy',
        prompt: [P('So sánh độ phức tạp của Fibonacci đệ quy và Fibonacci dùng vòng lặp. Lập bảng số lời gọi với n = 1..8.')],
        solution: [
          CODE(`function Fib(n)                       // đệ quy thường
  if n <= 1 then return n
  return Fib(n − 1) + Fib(n − 2)

function FibLap(n)                    // khử đệ quy
  if n <= 1 then return n
  a ← 0 ; b ← 1
  for i ← 2 to n do
    c ← a + b ; a ← b ; b ← c
  return b`),
          bExperiment(fibCalls, 'Số lời gọi Fib(n)', undefined, { label: 'Giá trị Fib(n)', f: fib }),
          L([
            'Đệ quy thường: C(n) = C(n−1) + C(n−2) + 1 ⇒ số lời gọi tăng theo cấp số ≈ 1.618ⁿ ⇒ <b>Θ(φⁿ)</b> (hàm mũ) do tính lặp các bài toán con.',
            'Khử đệ quy: một vòng for n − 1 lần ⇒ <b>Θ(n)</b>, bộ nhớ O(1).',
          ]),
          TIP('Đây cũng là ý tưởng của Quy hoạch động: lưu kết quả bài toán con để không tính lại.'),
        ],
      },
      {
        title: 'Ví dụ 5 — Tìm max bằng chia đôi: T(n) = 2T(n/2) + 1',
        prompt: [P('Thiết kế thuật toán đệ quy tìm phần tử lớn nhất của mảng bằng cách chia đôi; giải hệ thức truy hồi.')],
        solution: [
          CODE(`function MaxDQ(a, l, r)
  if l = r then return a[l]
  m ← (l + r) div 2
  u ← MaxDQ(a, l, m) ; v ← MaxDQ(a, m + 1, r)
  if u > v then return u else return v`),
          F('T(1) = 0;  T(n) = 2T(n/2) + 1 (1 phép so sánh để ghép)'),
          P('Thế lặp (n = 2<sup>k</sup>): T(n) = 2T(n/2) + 1 = 4T(n/4) + 2 + 1 = … = 2<sup>k</sup>T(1) + (2<sup>k−1</sup> + … + 1) = 0 + 2<sup>k</sup> − 1 = n − 1.'),
          ANS('T(n) = n − 1 = Θ(n) (cũng khớp định lý Master trường hợp 1: a = 2, b = 2, f(n) = 1 = O(n<sup>1−ε</sup>)).'),
        ],
      },
    ],
  },
  // =====================================================================
  {
    id: 'c3',
    no: 3,
    title: 'Chia để trị',
    exam: 'Câu 4 (4 điểm) — 1 trong 2: Chia để trị / Quay lui',
    summary: 'Lược đồ chia – trị – kết hợp; QuickSort (vết từng bước, phân tích tốt/xấu/trung bình); nhân ma trận chia khối và Strassen.',
    sections: [
      {
        title: '1. Lược đồ chia để trị',
        blocks: [
          CODE(`procedure DivideConquer(P)
  if P đủ nhỏ then return GiảiTrựcTiếp(P)
  Chia P thành các bài toán con P1, P2, ..., Pa (kích thước n/b)
  for i ← 1 to a do Si ← DivideConquer(Pi)
  return KếtHợp(S1, ..., Sa)
// T(n) = a·T(n/b) + D(n) + C(n)  (D: chi phí chia, C: chi phí kết hợp)`),
          L([
            '<b>Chia (Divide)</b>: tách bài toán thành các bài toán con độc lập, cùng dạng, nhỏ hơn.',
            '<b>Trị (Conquer)</b>: giải đệ quy các bài toán con (đủ nhỏ thì giải trực tiếp).',
            '<b>Kết hợp (Combine)</b>: ghép lời giải con thành lời giải bài toán lớn.',
            'Ví dụ: tìm kiếm nhị phân, MergeSort, QuickSort, nhân ma trận (Strassen), tìm max-min, lũy thừa nhanh xⁿ.',
          ]),
        ],
      },
      { title: '2. QuickSort', blocks: [...QS_COMPLEXITY] },
      { title: '3. Nhân ma trận', blocks: [...MATMUL_COMPLEXITY] },
    ],
    examples: [
      { title: 'Ví dụ 1 — QuickSort mảng 8 phần tử', prompt: [P('Trình bày thuật toán QuickSort và thực hiện từng bước sắp xếp mảng a = [6, 3, 9, 1, 7, 2, 8, 5].')], solution: bQuickSort([6, 3, 9, 1, 7, 2, 8, 5]) },
      { title: 'Ví dụ 2 — QuickSort mảng có phần tử trùng', prompt: [P('Sắp xếp tăng dần mảng a = [4, 8, 2, 4, 9, 1, 7] bằng QuickSort. Vẽ cây lời gọi đệ quy.')], solution: bQuickSort([4, 8, 2, 4, 9, 1, 7], { showCode: false }) },
      {
        title: 'Ví dụ 3 — Nhân ma trận 4×4 bằng chia để trị (chia khối)',
        prompt: [P('Dùng chia để trị (chia mỗi ma trận thành 4 khối) tính tích C = A·B.')],
        solution: [
          CODE(`function MatMulDQ(A, B, n)
  if n = 1 then return [A11·B11]
  Chia A, B thành 4 khối n/2 × n/2: A11, A12, A21, A22 ; B11, B12, B21, B22
  C11 ← MatMulDQ(A11, B11) + MatMulDQ(A12, B21)
  C12 ← MatMulDQ(A11, B12) + MatMulDQ(A12, B22)
  C21 ← MatMulDQ(A21, B11) + MatMulDQ(A22, B21)
  C22 ← MatMulDQ(A21, B12) + MatMulDQ(A22, B22)
  return ghép(C11, C12, C21, C22)          // T(n) = 8T(n/2) + Θ(n²) = Θ(n³)`),
          ...bBlockMul(
            [
              [1, 2, 0, 1],
              [3, 1, 2, 0],
              [0, 1, 1, 2],
              [2, 0, 1, 1],
            ],
            [
              [2, 1, 0, 1],
              [1, 0, 2, 1],
              [0, 3, 1, 0],
              [1, 2, 0, 2],
            ],
          ),
        ],
      },
      {
        title: 'Ví dụ 4 — Strassen cho ma trận 2×2',
        prompt: [P('Dùng thuật toán Strassen tính A·B với A = [[1, 3], [7, 5]], B = [[6, 8], [4, 2]].')],
        solution: [
          CODE(`function Strassen(A, B, n)
  if n = 1 then return A·B
  chia A, B thành các khối n/2 × n/2
  M1 ← Strassen(A11 + A22, B11 + B22)     M5 ← Strassen(A11 + A12, B22)
  M2 ← Strassen(A21 + A22, B11)           M6 ← Strassen(A21 − A11, B11 + B12)
  M3 ← Strassen(A11, B12 − B22)           M7 ← Strassen(A12 − A22, B21 + B22)
  M4 ← Strassen(A22, B21 − B11)
  C11 ← M1 + M4 − M5 + M7 ;  C12 ← M3 + M5
  C21 ← M2 + M4           ;  C22 ← M1 − M2 + M3 + M6
// T(n) = 7T(n/2) + Θ(n²) = Θ(n^log₂7) ≈ Θ(n^2.81)`),
          ...bStrassen(
            [
              [1, 3],
              [7, 5],
            ],
            [
              [6, 8],
              [4, 2],
            ],
          ),
        ],
      },
      {
        title: 'Ví dụ 5 — Strassen với số âm',
        prompt: [P('Tính A·B bằng Strassen với A = [[2, −1], [3, 4]], B = [[5, 2], [−3, 1]].')],
        solution: bStrassen(
          [
            [2, -1],
            [3, 4],
          ],
          [
            [5, 2],
            [-3, 1],
          ],
        ),
      },
    ],
  },
  // =====================================================================
  {
    id: 'c4',
    no: 4,
    title: 'Quy hoạch động',
    exam: 'Câu 3 (2 điểm) — 1 trong 2: Tham lam / QHĐ',
    summary: 'Cấu trúc con tối ưu + bài toán con gối nhau; lập công thức truy hồi, lập bảng, truy vết. Tích n ma trận, dãy con chung dài nhất, hệ số nhị thức, ba lô 0/1.',
    sections: [
      {
        title: '1. Nguyên lý và các bước giải',
        blocks: [
          L([
            '<b>Cấu trúc con tối ưu</b>: lời giải tối ưu của bài toán chứa lời giải tối ưu của các bài toán con.',
            '<b>Bài toán con gối nhau</b>: cùng một bài toán con được dùng nhiều lần ⇒ lưu vào bảng để chỉ tính một lần.',
          ]),
          OL([
            'Xác định bài toán con và ý nghĩa ô bảng (ví dụ c[i][j] = độ dài LCS của X[1..i] và Y[1..j]).',
            'Lập <b>công thức truy hồi</b> và giá trị cơ sở.',
            'Lập <b>bảng phương án</b> theo thứ tự bài toán nhỏ → lớn.',
            '<b>Truy vết</b> từ ô kết quả để tìm nghiệm.',
          ]),
          TB(
            ['', 'Chia để trị', 'Quy hoạch động'],
            [
              ['Bài toán con', 'Độc lập', 'Gối nhau (dùng lại)'],
              ['Hướng giải', 'Trên xuống (đệ quy)', 'Dưới lên (lập bảng)'],
              ['Ví dụ', 'QuickSort, MergeSort', 'LCS, nhân dãy ma trận, ba lô'],
            ],
          ),
        ],
      },
    ],
    examples: [
      { title: 'Ví dụ 1 — Nhân dãy 4 ma trận', prompt: [P('Cho A1: 10×20, A2: 20×5, A3: 5×15, A4: 15×30. Tìm thứ tự nhân để số phép nhân vô hướng ít nhất.')], solution: bMatrixChain([10, 20, 5, 15, 30]) },
      { title: 'Ví dụ 2 — Nhân dãy 5 ma trận', prompt: [P('Cho p = (30, 35, 15, 5, 10, 20): A1: 30×35, A2: 35×15, A3: 15×5, A4: 5×10, A5: 10×20. Lập bảng m, s và tìm cách đặt ngoặc tối ưu.')], solution: bMatrixChain([30, 35, 15, 5, 10, 20], { showCode: false }) },
      { title: 'Ví dụ 3 — Dãy con chung dài nhất', prompt: [P('Tìm dãy con chung dài nhất của X = "ABCBDAB" và Y = "BDCABA".')], solution: bLCS('ABCBDAB', 'BDCABA') },
      { title: 'Ví dụ 4 — LCS hai chuỗi ADN', prompt: [P('Tìm LCS của X = "ACCGGTA" và Y = "GTCGTTA".')], solution: bLCS('ACCGGTA', 'GTCGTTA', { showCode: false }) },
      { title: 'Ví dụ 5 — Hệ số nhị thức C(5, 2)', prompt: [P('Dùng QHĐ tính C(5, 2). So sánh với cách đệ quy thường.')], solution: bBinom(5, 2) },
      { title: 'Ví dụ 6 — Hệ số nhị thức C(6, 3)', prompt: [P('Lập bảng tam giác Pascal tính C(6, 3).')], solution: bBinom(6, 3, { showCode: false }) },
      {
        title: 'Ví dụ 7 — Ba lô 0/1',
        prompt: [P('Ba lô sức chứa W = 5. Đồ vật (trọng lượng, giá trị): 1 (2, 3), 2 (3, 4), 3 (4, 5), 4 (5, 6). Chọn đồ vật để tổng giá trị lớn nhất.')],
        solution: bKnap01(
          [
            { w: 2, v: 3 },
            { w: 3, v: 4 },
            { w: 4, v: 5 },
            { w: 5, v: 6 },
          ],
          5,
        ),
      },
    ],
  },
  // =====================================================================
  {
    id: 'c5',
    no: 5,
    title: 'Tham lam (Greedy)',
    exam: 'Câu 3 (2 điểm) — 1 trong 2: Tham lam / QHĐ',
    summary: 'Chọn phương án tốt nhất tại mỗi bước. Kruskal, ba lô / thuê xe, đổi tiền, mã Huffman, Dijkstra, xếp lịch công việc.',
    sections: [
      {
        title: '1. Lược đồ tham lam',
        blocks: [
          CODE(`procedure Greedy(C)               // C: tập ứng cử viên
  S ← ∅
  while C ≠ ∅ and chưa có lời giải do
    x ← Select(C)                   // chọn ứng viên tốt nhất theo tiêu chí
    C ← C − {x}
    if S ∪ {x} chấp nhận được then S ← S ∪ {x}
  return S`),
          L([
            '<b>Tính chất lựa chọn tham lam</b>: lựa chọn tốt nhất cục bộ dẫn tới lời giải tối ưu toàn cục.',
            '<b>Cấu trúc con tối ưu</b>: sau khi chọn, phần còn lại là bài toán con cùng dạng.',
            'Tham lam <b>không phải lúc nào cũng tối ưu</b> (đổi tiền {1, 3, 4}, ba lô 0/1) ⇒ cần chứng minh (thường bằng lập luận hoán đổi) hoặc chỉ ra phản ví dụ.',
            'Độ phức tạp thường bị chi phối bởi bước sắp xếp: O(n log n).',
          ]),
        ],
      },
    ],
    examples: [
      { title: 'Ví dụ 1 — Kruskal (6 đỉnh)', prompt: [P('Dùng thuật toán Kruskal tìm cây khung nhỏ nhất của đồ thị sau.'), { t: 'graph', g: G_K1, hl: [] }], solution: bKruskal(G_K1) },
      { title: 'Ví dụ 2 — Kruskal (7 đỉnh)', prompt: [P('Tìm cây khung nhỏ nhất bằng Kruskal.'), { t: 'graph', g: G_K2, hl: [] }], solution: bKruskal(G_K2, { showCode: false }) },
      {
        title: 'Ví dụ 3 — Ba lô / thuê xe (lấy được từng phần)',
        prompt: [P('Xe tải chở tối đa W = 50 kg. Hàng: A (10 kg, 60 nghìn), B (20 kg, 100 nghìn), C (30 kg, 120 nghìn). Hàng có thể chia nhỏ. Chọn hàng để thu nhiều tiền nhất.')],
        solution: [
          CODE(`procedure FractionalKnapsack(w[1..n], v[1..n], W)
  sắp đồ vật giảm dần theo v[i]/w[i]
  for i ← 1 to n do
    if w[i] <= W then lấy hết đồ vật i ; W ← W − w[i]
    else lấy W/w[i] phần đồ vật i ; break
// O(n log n) — tối ưu với bài toán lấy được từng phần`),
          ...bGreedyKnap(
            [
              { name: 'A', w: 10, v: 60 },
              { name: 'B', w: 20, v: 100 },
              { name: 'C', w: 30, v: 120 },
            ],
            50,
            { fractional: true, unitW: ' kg', unitV: ' nghìn' },
          ).blocks,
          WARN('Nếu hàng KHÔNG chia được (ba lô 0/1): tham lam lấy A + B = 160 nghìn, còn phương án tối ưu là B + C = 220 nghìn ⇒ ba lô 0/1 phải dùng QHĐ.'),
        ],
      },
      { title: 'Ví dụ 4 — Xe tải chở nhiều thùng nhất (dạng đề thi)', prompt: [P('Xe tải trọng w = 15 tấn, có 6 thùng nặng 5, 3, 8, 2, 7, 4 tấn. Thiết kế thuật toán tham lam chở được nhiều thùng nhất.')], solution: [CODE(`function MaxBoxes(w[1..m], W)
  sắp w tăng dần
  dem ← 0 ; tong ← 0
  for i ← 1 to m do
    if tong + w[i] <= W then tong ← tong + w[i] ; dem ← dem + 1
    else break                     // các thùng sau còn nặng hơn
  return dem                       // O(m log m)`), ...bTruck([5, 3, 8, 2, 7, 4], 15), TIP('Chứng minh tối ưu (hoán đổi): nếu phương án tối ưu chứa thùng nặng hơn thay vì một thùng nhẹ chưa chọn, thay thùng nặng bằng thùng nhẹ vẫn không vượt tải và số thùng không đổi ⇒ luôn có phương án tối ưu gồm k thùng nhẹ nhất.')] },
      { title: 'Ví dụ 5 — Đổi tiền (tham lam tối ưu)', prompt: [P('Đổi 93 nghìn đồng với các mệnh giá 1, 2, 5, 10, 20, 50 nghìn sao cho số tờ ít nhất.')], solution: bCoin([1, 2, 5, 10, 20, 50], 93, { unit: '' }) },
      { title: 'Ví dụ 6 — Đổi tiền (tham lam không tối ưu)', prompt: [P('Đổi S = 6 với các mệnh giá {1, 3, 4}.')], solution: bCoin([1, 3, 4], 6) },
      { title: 'Ví dụ 7 — Mã Huffman (6 ký tự)', prompt: [P('Xây dựng mã Huffman cho: a:45, b:13, c:12, d:16, e:9, f:5.')], solution: bHuffman([['a', 45], ['b', 13], ['c', 12], ['d', 16], ['e', 9], ['f', 5]]) },
      { title: 'Ví dụ 8 — Mã Huffman (5 ký tự)', prompt: [P('Xây dựng mã Huffman cho: A:15, B:7, C:6, D:6, E:5. Tính tổng số bit.')], solution: bHuffman([['A', 15], ['B', 7], ['C', 6], ['D', 6], ['E', 5]], { showCode: false }) },
      { title: 'Ví dụ 9 — Dijkstra (đồ thị vô hướng)', prompt: [P('Tìm đường đi ngắn nhất từ A đến các đỉnh còn lại.'), { t: 'graph', g: G_D1, hl: [] }], solution: bDijkstra(G_D1, 'A') },
      { title: 'Ví dụ 10 — Dijkstra (đồ thị có hướng)', prompt: [P('Tìm đường đi ngắn nhất từ A.'), { t: 'graph', g: G_D2, hl: [] }], solution: bDijkstra(G_D2, 'A', { showCode: false }) },
      {
        title: 'Ví dụ 11 — Xếp lịch công việc (chọn nhiều việc nhất)',
        prompt: [P('Có 6 công việc (bắt đầu, kết thúc): J1 (1, 4), J2 (3, 5), J3 (0, 6), J4 (5, 7), J5 (3, 9), J6 (6, 10). Chọn nhiều việc nhất không trùng giờ.')],
        solution: bActivity([
          { name: 'J1', s: 1, f: 4 },
          { name: 'J2', s: 3, f: 5 },
          { name: 'J3', s: 0, f: 6 },
          { name: 'J4', s: 5, f: 7 },
          { name: 'J5', s: 3, f: 9 },
          { name: 'J6', s: 6, f: 10 },
        ]),
      },
    ],
  },
  // =====================================================================
  {
    id: 'c6',
    no: 6,
    title: 'Quay lui (Backtracking)',
    exam: 'Câu 4 (4 điểm) — 1 trong 2: Chia để trị / Quay lui',
    summary: '4 bước phân tích, thủ tục Try(i), cây không gian trạng thái. Liệt kê dãy nhị phân, n hậu, tập con k phần tử, mê cung, chuỗi ký tự, hoán vị.',
    sections: [
      {
        title: '1. Bốn bước phân tích một bài toán quay lui',
        blocks: [
          OL([
            '<b>Biểu diễn nghiệm</b> dưới dạng vector x = (x₁, x₂, …, xₙ) (độ dài cố định hoặc thay đổi).',
            '<b>Xác định tập ứng cử viên</b> S<sub>i</sub> cho từng thành phần x<sub>i</sub>.',
            '<b>Điều kiện chấp nhận</b> giá trị v ∈ S<sub>i</sub> cho x<sub>i</sub> (ràng buộc với x₁…x<sub>i−1</sub>); các biến/mảng phụ để kiểm tra nhanh.',
            '<b>Điều kiện ghi nhận nghiệm</b> (i = n ⇒ in nghiệm) / gọi tiếp Try(i + 1), và <b>thao tác quay lui</b> (trả lại trạng thái).',
          ]),
          CODE(BT_TEMPLATE, 'Thủ tục quay lui tổng quát'),
          L([
            '<b>Cây không gian trạng thái</b>: gốc = chưa chọn gì; tầng i = chọn x<sub>i</sub>; lá = nghiệm hoặc ngõ cụt.',
            'Độ phức tạp xấu nhất = số nút của cây: dãy nhị phân O(2ⁿ), hoán vị O(n!), n hậu O(n!) (nhờ cắt nhánh nhỏ hơn nhiều).',
          ]),
          TB(
            ['Bài toán', 'x<sub>i</sub>', 'S<sub>i</sub>', 'Điều kiện chấp nhận', 'Số nghiệm'],
            [
              ['Dãy nhị phân độ dài n', 'bit thứ i', '{0, 1}', 'luôn đúng', '2ⁿ'],
              ['Chuỗi n ký tự từ {a, b, c, d}', 'ký tự thứ i', '{a, b, c, d}', 'luôn đúng (hoặc theo ràng buộc)', '4ⁿ'],
              ['Tập con k phần tử của {1..n}', 'phần tử thứ i (tăng dần)', 'x<sub>i−1</sub>+1 … n−k+i', 'tự thỏa nhờ cận', 'C(n, k)'],
              ['Hoán vị', 'phần tử thứ i', '{1..n}', 'chưa dùng (used[v] = false)', 'n!'],
              ['n quân hậu', 'cột hậu ở hàng i', '{1..n}', 'cột, 2 đường chéo còn trống', '4 hậu: 2; 8 hậu: 92'],
              ['Mê cung', 'ô thứ i trên đường', '4 ô kề', 'trong bảng, không phải tường, chưa đi', '—'],
            ],
          ),
        ],
      },
    ],
    examples: [
      { title: 'Ví dụ 1 — Liệt kê dãy nhị phân độ dài 3', prompt: [P('Trình bày thuật toán quay lui liệt kê các dãy nhị phân độ dài n. Vẽ cây với n = 3.')], solution: bBinaryStrings(3) },
      (() => {
        const q = bQueens(4);
        return {
          title: 'Ví dụ 2 — Bài toán 4 quân hậu: cây trạng thái (dạng đề thi)',
          prompt: [P('Trình bày thuật toán quay lui cho bài toán n hậu. Vẽ cây trạng thái với n = 4 (liệt kê các trạng thái trên bàn cờ 4×4).')],
          solution: [
            PART('Phân tích 4 bước', [
              OL([
                'Nghiệm x = (x₁, …, xₙ), x<sub>i</sub> là cột của hậu ở hàng i (mỗi hàng đúng 1 hậu).',
                'S<sub>i</sub> = {1, 2, …, n}.',
                'Chấp nhận x<sub>i</sub> = j nếu cột j trống, đường chéo i + j trống và đường chéo i − j trống (3 mảng logic cot[], cheo1[], cheo2[]).',
                'i = n ⇒ in nghiệm; ngược lại Try(i + 1); khi quay lui trả lại cot[j], cheo1[i+j], cheo2[i−j+n] = true.',
              ]),
            ]),
            ...q.blocks,
            { t: 'boards', items: q.r.sols.map((s, k) => ({ n: 4, cols: s, title: `Nghiệm ${k + 1}: (${s.join(', ')})` })) },
            TIP(`Số nghiệm: 4 hậu có 2, 5 hậu có ${countQueens(5)}, 6 hậu có ${countQueens(6)}, 8 hậu có ${countQueens(8)} nghiệm.`),
          ],
        };
      })(),
      { title: 'Ví dụ 3 — 4 hậu có vẽ cả nút bị cắt (dừng ở nghiệm đầu)', prompt: [P('Vẽ cây quay lui 4 hậu, thể hiện cả các vị trí bị tấn công (bị cắt), dừng khi gặp nghiệm đầu tiên.')], solution: bQueens(4, { withDead: true, firstOnly: true, showCode: false }).blocks },
      { title: 'Ví dụ 4 — Tập con 2 phần tử của {1, 2, 3, 4}', prompt: [P('Liệt kê các tập con k = 2 phần tử của {1, 2, 3, 4} bằng quay lui.')], solution: bKSubsets(4, 2) },
      { title: 'Ví dụ 5 — Tập con 3 phần tử của {1..5}', prompt: [P('Liệt kê các tập con 3 phần tử của {1, 2, 3, 4, 5}.')], solution: bKSubsets(5, 3, { showCode: false }) },
      { title: 'Ví dụ 6 — Mê cung 5×5', prompt: [P('Tìm đường từ S đến E trong mê cung (0 = đường, 1 = tường). Thứ tự thử: Xuống, Phải, Lên, Trái.'), { t: 'maze', ...MAZE1 }], solution: bMaze(MAZE1.grid, MAZE1.start, MAZE1.end) },
      { title: 'Ví dụ 7 — Mê cung 6×6', prompt: [P('Tìm đường đi từ S đến E.'), { t: 'maze', ...MAZE2 }], solution: bMaze(MAZE2.grid, MAZE2.start, MAZE2.end) },
      {
        title: 'Ví dụ 8 — Chuỗi gồm 4 chữ a, b, c, d (dạng đề thi)',
        prompt: [P('a) Phân tích 4 bước của thuật toán quay lui sinh mọi chuỗi độ dài n (n &gt; 0) từ 4 chữ a, b, c, d. b) Thiết kế thuật toán. Minh họa với n = 2.')],
        solution: [
          PART('a) Bốn bước', [
            OL([
              'Nghiệm: x = (x₁, x₂, …, xₙ), x<sub>i</sub> là ký tự thứ i.',
              'Tập ứng cử viên: S<sub>i</sub> = {a, b, c, d} với mọi i.',
              'Điều kiện chấp nhận: mọi ký tự đều được nhận (không ràng buộc).',
              'Ghi nhận: i = n ⇒ in chuỗi x₁…xₙ; ngược lại gọi Try(i + 1). Không cần thao tác hủy vì không có mảng trạng thái.',
            ]),
          ]),
          PART('b) Thuật toán', bStrings(['a', 'b', 'c', 'd'], 2)),
          TIP('Có 4ⁿ chuỗi, mỗi chuỗi in mất O(n) ⇒ độ phức tạp O(n·4ⁿ).'),
        ],
      },
      { title: 'Ví dụ 9 — Hoán vị của {1, 2, 3}', prompt: [P('Liệt kê các hoán vị của {1, 2, 3} bằng quay lui, vẽ cây trạng thái.')], solution: bPerm(3) },
      { title: 'Ví dụ 10 — Tập con có tổng bằng S', prompt: [P('Cho a = {2, 3, 5, 6}, S = 8. Tìm mọi tập con có tổng bằng S.')], solution: bSubsetSum([2, 3, 5, 6], 8) },
    ],
  },
];

export { fmt };
