import { P, H, L, OL, CODE, TB, F, ANS, TIP, WARN, PART, TREE, bQuickSort, QS_COMPLEXITY, bStrassen, bBlockMul, MATMUL_COMPLEXITY, bMatrixChain, bLCS, bBinom, bKnap01, bKruskal, bDijkstra, bHuffman, bCoin, bGreedyKnap, bTruck, bActivity, bBinaryStrings, bStrings, bKSubsets, bPerm, bQueens, bMaze, bSubsetSum, bExperiment, BT_TEMPLATE, bLIS, bCoinDP, bBinPacking, bKnapBT, DP4, bFibDP, bCatalan, bMaxSub, bEditDist, bSubsetSumDP, bUnboundedKnap, bCoinWays, bGridPath } from '../lib/build';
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
    id: 'c0',
    no: '★',
    title: 'Trọng tâm ôn thi',
    exam: 'Cả 4 câu',
    summary: 'Ba yêu cầu của giảng viên: (1) nắm vững bản chất lý thuyết độ phức tạp; (2) nắm khái niệm, hiểu ý tưởng các giải thuật Đệ quy, Chia để trị, Quy hoạch động, Quay lui; (3) nắm các problem: Bin Packing, Knapsack, Coin Change, Activity selection, Binary sequences, LIS, LCS…',
    sections: [
      {
        title: '1. Bản chất lý thuyết độ phức tạp',
        blocks: [
          L([
            '<b>Độ phức tạp</b> T(n) = số lần thực hiện <b>phép toán cơ bản</b>, tính theo kích thước dữ liệu n (không đo bằng giây vì phụ thuộc máy).',
            '<b>Ba trường hợp</b>: tốt nhất, trung bình, xấu nhất; không nói gì thì xét <b>xấu nhất</b>.',
            'Chỉ quan tâm <b>tốc độ tăng</b> khi n lớn: bỏ hằng số và số hạng bậc thấp. Lặp thì cộng Σ; đệ quy thì lập <b>hệ thức truy hồi</b>.',
          ]),
          TB(
            ['Ký hiệu', 'Ý nghĩa'],
            [
              ['f = O(g)', 'cận trên: f tăng <b>không nhanh hơn</b> g'],
              ['f = Ω(g)', 'cận dưới: f tăng <b>không chậm hơn</b> g'],
              ['f = Θ(g)', 'f và g <b>cùng bậc</b> (vừa O vừa Ω)'],
            ],
          ),
          F('O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(n³) &lt; O(2ⁿ) &lt; O(n!)'),
        ],
      },
      {
        title: '2. Khái niệm và các bước của từng giải thuật',
        blocks: [
          PART('Đệ quy (slide 3)', [
            P('<b>Khái niệm</b>: thuật toán được xây dựng dựa trên <b>chính nó</b> (gọi lại chính nó với dữ liệu nhỏ hơn).'),
            P('<b>Các bước thiết kế</b>:'),
            OL([
              'Xác định <b>trường hợp cơ sở</b> (điểm dừng).',
              'Xác định <b>bước đệ quy</b>: đưa bài toán về bài toán cùng dạng nhỏ hơn.',
              'Bảo đảm tham số <b>giảm dần</b> và đạt tới điểm dừng.',
            ]),
            P('<b>Độ phức tạp</b>: lập hệ thức truy hồi rồi thế liên tiếp (ví dụ T(n) = T(n − 1) + 1 ⇒ O(n)).'),
          ]),
          PART('Chia để trị (slide 4)', [
            P('<b>Khái niệm</b>: giải một bài toán bằng cách (1) chia bài toán thành các bài toán con nhỏ hơn; (2) giải đệ quy từng bài toán con; sau đó (3) kết hợp các lời giải con để được lời giải của bài toán hiện tại.'),
            P('<b>Các bước</b>:'),
            OL([
              '<b>Chia (Divide)</b>: tách bài toán thành nhiều bài toán con có dữ liệu đầu vào nhỏ hơn.',
              '<b>Trị (Conquer)</b>: giải từng bài toán con bằng lời gọi hàm (đệ quy).',
              '<b>Kết hợp (Combine)</b>: kết hợp lời giải của các bài toán con để được lời giải của bài toán ban đầu.',
            ]),
            P('<b>Ví dụ</b>: Merge Sort (chia đôi mảng → merge_sort mỗi nửa → trộn hai nửa đã sắp); Min–Max (chia đôi → tìm min, max mỗi nửa → min = min(min trái, min phải), max = max(max trái, max phải)).'),
          ]),
          PART('Quy hoạch động (slide 5)', [
            P('<b>Khái niệm</b>: quy hoạch động dựa trên nguyên lý <b>chia để trị</b>, dùng kỹ thuật <b>ghi nhớ</b> (memoization) để lưu giá trị của các <b>trạng thái đã tính</b>, không phải tính lại. Quy hoạch động giải <b>từ dưới lên</b>: xây dựng dần từ lời giải của các bài toán con kích thước nhỏ để được lời giải của bài toán ban đầu.'),
            P('<b>Các bước</b>:'),
            OL([
              '<b>Xác định trạng thái</b> (các tham số) và phát biểu bài toán theo trạng thái đó.',
              '<b>Xác định trường hợp cơ sở</b> (base case).',
              '<b>Xác định công thức truy hồi</b> để tính giá trị tối ưu của một bài toán từ các bài toán con của nó.',
              '(Không bắt buộc) Dùng kỹ thuật <b>truy vết</b> để lấy lời giải cụ thể.',
            ]),
            P('<b>Ví dụ</b>: LCS — trạng thái c[i][j]; cơ sở c[i][0] = c[0][j] = 0; công thức c[i][j] = c[i−1][j−1] + 1 nếu x<sub>i</sub> = y<sub>j</sub>, ngược lại max(c[i−1][j], c[i][j−1]); truy vết từ c[m][n].'),
          ]),
          PART('Tham lam (slide 6)', [
            P('<b>Khái niệm</b>: xây dựng lời giải <b>từng bước</b>; ở mỗi bước chọn phương án <b>tốt nhất tại thời điểm đó</b> (tối ưu cục bộ), <b>không quay lại</b> xem xét quyết định đã chọn, với hy vọng thu được lời giải tối ưu toàn cục.'),
            P('<b>Các bước</b>:'),
            OL([
              '<b>Xác định</b> tập ứng viên, ràng buộc và mục tiêu của bài toán.',
              '<b>Chọn tiêu chí tham lam</b>: cách chọn ứng viên tốt nhất ở mỗi bước.',
              '<b>Lần lượt chọn</b> ứng viên tốt nhất; nếu thỏa ràng buộc thì đưa vào lời giải, không thì bỏ qua.',
              '<b>Dừng</b> khi đã có lời giải hoặc hết ứng viên.',
            ]),
            P('<b>Ví dụ</b>: Thuê xe (Activity selection) — sắp theo giờ kết thúc tăng dần, nhận yêu cầu bắt đầu sau khi yêu cầu vừa chọn kết thúc ⇒ tối ưu.'),
          ]),
          PART('Quay lui (slide 7)', [
            P('<b>Khái niệm</b>: vét cạn có hệ thống trên cây trạng thái; xây nghiệm <b>từng thành phần</b>, không hợp lệ thì <b>cắt nhánh</b>, thử hết giá trị thì <b>quay lui</b> về bước trước.'),
            P('<b>Các bước thiết kế</b>:'),
            OL([
              '<b>Biểu diễn nghiệm</b>: vector s = (s₁, s₂, …, sₙ).',
              '<b>Tập ứng cử viên A<sub>k</sub></b> và thứ tự thử.',
              '<b>Điều kiện tiếp tục</b> (hợp lệ) cho nghiệm bộ phận.',
              '<b>Điều kiện nghiệm</b> (thường k = n) ⇒ ghi nhận.',
            ]),
            P('<b>Ví dụ</b>: hoán vị {1..n} — s<sub>k</sub> là phần tử thứ k; A<sub>k</sub> = {1..n}; hợp lệ khi s<sub>k</sub> chưa dùng; nghiệm khi k = n.'),
          ]),
          TIP('Phân biệt nhanh: bài toán con <b>độc lập</b> → chia để trị; bài toán con <b>trùng nhau</b> + tối ưu → quy hoạch động; mỗi bước có tiêu chí chọn rõ, cần nhanh → tham lam; cần <b>liệt kê tất cả</b> nghiệm → quay lui.'),
        ],
      },
      {
        title: '3. Các problem cần nắm',
        blocks: [
          TB(
            ['Problem', 'Phát biểu', 'Phương pháp & ý tưởng', 'Độ phức tạp', 'Xem bài mẫu'],
            [
              ['<b>Bin Packing</b>', 'Xếp n vật kích thước a<sub>i</sub> vào ít thùng sức chứa C nhất.', 'Tham lam: Next Fit, First Fit, <b>First Fit Decreasing</b> (sắp giảm dần rồi bỏ vào thùng đầu tiên còn chỗ). NP-khó ⇒ tham lam chỉ gần đúng; cận dưới ⌈Σa<sub>i</sub>/C⌉.', 'NF O(n), FF O(n²), FFD O(n log n) + FF', 'Chương 5'],
              ['<b>Knapsack 0/1</b>', 'Chọn đồ vật (lấy hoặc không) để tổng giá trị lớn nhất, tổng trọng lượng ≤ W.', '<b>QHĐ</b>: V[i][c] = max(V[i−1][c], V[i−1][c−w<sub>i</sub>] + v<sub>i</sub>). <b>Quay lui</b>: s<sub>i</sub> ∈ {0, 1}, cắt khi vượt W. Tham lam theo v/w <b>không</b> tối ưu.', 'QHĐ Θ(nW); quay lui O(2ⁿ)', 'Chương 4, 6'],
              ['<b>Knapsack từng phần</b>', 'Được lấy một phần đồ vật.', '<b>Tham lam</b> theo tỉ số v/w giảm dần ⇒ <b>tối ưu</b>.', 'O(n log n)', 'Chương 5'],
              ['<b>Coin Change</b>', 'Đổi số tiền S bằng ít đồng nhất.', '<b>Tham lam</b>: lấy nhiều đồng mệnh giá lớn nhất trước (đúng với hệ tiền chuẩn, sai với {1, 3, 4}). <b>QHĐ</b>: dp[i] = min(dp[i − c] + 1).', 'Tham lam O(k log k); QHĐ O(k·S)', 'Chương 4, 5'],
              ['<b>Activity selection</b>', 'Chọn nhiều công việc nhất không trùng giờ (thuê xe).', '<b>Tham lam</b>: sắp theo thời điểm <b>kết thúc</b> tăng dần, chọn việc bắt đầu sau việc vừa chọn kết thúc ⇒ tối ưu.', 'O(n log n)', 'Chương 5'],
              ['<b>Binary sequences</b>', 'Liệt kê mọi dãy nhị phân độ dài n.', '<b>Quay lui</b>: s<sub>k</sub> ∈ {0, 1}, mọi nghiệm bộ phận đều hứa hẹn, in khi k = n.', 'O(2ⁿ) (in: O(n·2ⁿ))', 'Chương 6'],
              ['<b>LIS</b>', 'Dãy con <b>tăng</b> dài nhất của dãy a.', '<b>QHĐ</b>: L[i] = 1 + max{L[j] : j &lt; i, a[j] &lt; a[i]}; đáp án max L[i].', 'Θ(n²)', 'Chương 4'],
              ['<b>LCS</b>', 'Dãy con <b>chung</b> dài nhất của X và Y.', '<b>QHĐ</b>: c[i][j] = c[i−1][j−1] + 1 nếu x<sub>i</sub> = y<sub>j</sub>, ngược lại max(c[i−1][j], c[i][j−1]).', 'Θ(m·n)', 'Chương 4'],
            ],
          ),
        ],
      },
    ],
    examples: [],
  },
  // =====================================================================
  {
    id: 'c1',
    no: 1,
    title: 'Độ phức tạp thuật toán',
    exam: 'Câu 1 (2 điểm)',
    summary: 'Đếm phép toán cơ bản, ký hiệu O – Ω – Θ, chứng minh theo định nghĩa, so sánh và sắp xếp các lớp độ phức tạp, ước lượng lý thuyết và thực nghiệm.',
    sections: [
      {
        title: '1. Khái niệm và cách tính',
        blocks: [
          L([
            '<b>Độ phức tạp</b> T(n) = số lần thực hiện <b>phép toán cơ bản</b> (so sánh, gán, cộng, nhân…), tính theo kích thước dữ liệu n.',
            '<b>Ba trường hợp</b>: tốt nhất (dữ liệu thuận lợi nhất), xấu nhất (bất lợi nhất), trung bình. Không nói gì thì xét <b>xấu nhất</b>.',
          ]),
          TB(
            ['Cấu trúc', 'Cách tính'],
            [
              ['Lệnh đơn', 'O(1)'],
              ['Các lệnh nối tiếp', 'Cộng lại, lấy bậc lớn nhất'],
              ['if C then S1 else S2', 'T(C) + max(T(S1), T(S2))'],
              ['Vòng lặp', 'Cộng số phép toán của từng lần lặp: Σ (Σi = n(n+1)/2, Σi² = n(n+1)(2n+1)/6)'],
              ['Biến lặp nhân/chia 2', '⌊log₂n⌋ + 1 lần ⇒ O(log n)'],
            ],
          ),
        ],
      },
      {
        title: '2. Ký hiệu O, Ω, Θ',
        blocks: [
          F('f = O(g) ⇔ ∃ c &gt; 0, n₀: f(n) ≤ c·g(n) ∀ n ≥ n₀ &nbsp;(cận trên)'),
          F('f = Ω(g) ⇔ ∃ c &gt; 0, n₀: f(n) ≥ c·g(n) ∀ n ≥ n₀ &nbsp;(cận dưới)'),
          F('f = Θ(g) ⇔ ∃ c₁, c₂ &gt; 0, n₀: c₁·g(n) ≤ f(n) ≤ c₂·g(n) ∀ n ≥ n₀ &nbsp;(cùng bậc)'),
          P('<b>So sánh nhanh</b> bằng L = lim f(n)/g(n): L = 0 ⇒ f nhỏ hơn hẳn g; 0 &lt; L &lt; ∞ ⇒ f = Θ(g); L = ∞ ⇒ f lớn hơn hẳn g.'),
        ],
      },
      {
        title: '3. Thứ tự các lớp độ phức tạp',
        blocks: [
          F('O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(n³) &lt; O(2ⁿ) &lt; O(n!)'),
          TB(
            ['Lớp', 'Ví dụ'],
            [
              ['Logarithmic O(log n)', 'Tìm kiếm nhị phân'],
              ['Linear O(n)', 'Tìm kiếm tuần tự, tìm max'],
              ['Linearithmic O(n log n)', 'MergeSort, QuickSort (trung bình)'],
              ['Quadratic O(n²)', 'Sắp xếp chọn, nổi bọt, chèn'],
              ['Cubic O(n³)', 'Nhân ma trận thường'],
              ['Exponential O(2ⁿ)', 'Liệt kê tập con, tháp Hà Nội'],
              ['Factorial O(n!)', 'Liệt kê hoán vị'],
            ],
          ),
        ],
      },
      {
        title: '4. Ước lượng bằng thực nghiệm',
        blocks: [
          OL([
            'Cài đặt thuật toán, thêm biến <b>đếm</b> phép toán cơ bản (hoặc đo thời gian).',
            'Chạy với n tăng dần (1, 2, …, 8 hoặc 1000, 2000, 4000…), ghi kết quả vào bảng.',
            'Xem tỉ số T(2n)/T(n): ≈ 2 ⇒ O(n); ≈ 4 ⇒ O(n²); ≈ 8 ⇒ O(n³).',
          ]),
          CODE(CPP_TIMING, 'Code C++ đo thời gian và đếm phép toán'),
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
    summary: 'Khái niệm, các bước thiết kế đệ quy, 4 loại đệ quy, lập và giải hệ thức truy hồi, khử đệ quy.',
    sections: [
      {
        title: '1. Khái niệm và thiết kế',
        blocks: [
          P('<b>Đệ quy</b>: thuật toán được xây dựng dựa trên <b>chính nó</b> (gọi lại chính nó với dữ liệu nhỏ hơn).'),
          P('<b>Các bước thiết kế</b>:'),
          OL([
            'Xác định <b>trường hợp cơ sở</b> (điểm dừng): đã biết lời giải, ví dụ n = 0, mảng rỗng.',
            'Xác định <b>bước đệ quy</b>: đưa bài toán kích thước n về bài toán cùng dạng nhỏ hơn (n − 1, n/2…).',
            'Bảo đảm tham số <b>giảm dần</b> và đạt tới điểm dừng ⇒ thuật toán luôn dừng.',
          ]),
          TB(
            ['Loại', 'Ví dụ'],
            [
              ['Đệ quy đơn (1 lời gọi)', 'xⁿ = x·xⁿ⁻¹, giai thừa'],
              ['Đệ quy nhiều nhánh', 'Fibonacci: F(n) = F(n−1) + F(n−2)'],
              ['Đệ quy tương hỗ', 'even(n) = odd(n−1), odd(n) = even(n−1)'],
              ['Đệ quy lồng', 'Ackermann: A(m−1, A(m, n−1))'],
            ],
          ),
        ],
      },
      {
        title: '2. Đánh giá thời gian chạy',
        blocks: [
          P('Lập <b>hệ thức truy hồi</b> T(n) = (số lời gọi con)·T(kích thước con) + chi phí còn lại, rồi <b>thế liên tiếp</b> đến điểm dừng. Ví dụ T(n) = T(n − 1) + n:'),
          F('T(n) = T(n−1) + n = T(n−2) + (n−1) + n = … = 1 + 2 + … + n = n(n+1)/2 = Θ(n²)'),
          TB(
            ['Hệ thức', 'Kết quả', 'Ví dụ'],
            [
              ['T(n) = T(n − 1) + 1', 'Θ(n)', 'Giai thừa, tổng mảng, tổng số lẻ'],
              ['T(n) = T(n − 1) + n', 'Θ(n²)', 'QuickSort xấu nhất'],
              ['T(n) = 2T(n − 1) + 1', 'Θ(2ⁿ)', 'Tháp Hà Nội'],
              ['T(n) = T(n − 1) + T(n − 2) + 1', 'Θ(1.618ⁿ)', 'Fibonacci đệ quy'],
              ['T(n) = T(n/2) + 1', 'Θ(log n)', 'Tìm kiếm nhị phân'],
              ['T(n) = 2T(n/2) + 1', 'Θ(n)', 'Tìm max chia đôi'],
              ['T(n) = 2T(n/2) + n', 'Θ(n log n)', 'MergeSort'],
            ],
          ),
        ],
      },
      {
        title: '3. Khử đệ quy',
        blocks: [
          L([
            '<b>Đệ quy đuôi</b> (lời gọi là lệnh cuối) ⇒ thay bằng vòng lặp while.',
            '<b>Tính được từ dưới lên</b> (giai thừa, Fibonacci, tổng) ⇒ dùng vòng for và biến tích lũy.',
            '<b>Nhiều lời gọi</b> (QuickSort, duyệt cây) ⇒ dùng <b>ngăn xếp (stack)</b> lưu các tham số chờ xử lý.',
          ]),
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
        title: '1. Giải thích thuật toán chia để trị',
        blocks: [
          PART('a) Khái niệm', [
            P('<b>Thuật toán chia để trị</b>: giải một bài toán bằng cách (1) chia bài toán thành các bài toán con nhỏ hơn; (2) giải đệ quy từng bài toán con; sau đó (3) kết hợp các lời giải con để được lời giải của bài toán hiện tại.'),
          ]),
          PART('b) Các bước', [
            OL([
              '<b>Chia (Divide)</b>: tách bài toán thành nhiều bài toán con có dữ liệu đầu vào nhỏ hơn.',
              '<b>Trị (Conquer)</b>: giải từng bài toán con bằng lời gọi hàm (đệ quy).',
              '<b>Kết hợp (Combine)</b>: kết hợp lời giải của các bài toán con để được lời giải của bài toán ban đầu.',
            ]),
          ]),
          PART('Ví dụ', [
            P('<b>Merge Sort</b> (sắp xếp trộn):'),
            L([
              '<b>Chia</b>: mảng a được chia thành hai nửa.',
              '<b>Trị</b>: gọi merge_sort trên mỗi nửa.',
              '<b>Kết hợp</b>: trộn hai nửa đã sắp xếp để được mảng a đã sắp xếp.',
            ]),
            P('<b>Min–Max</b> (tìm giá trị nhỏ nhất và lớn nhất):'),
            L([
              '<b>Chia</b>: mảng a được chia thành hai nửa.',
              '<b>Trị</b>: tìm min và max ở nửa trái và nửa phải.',
              '<b>Kết hợp</b>: min a = min(min nửa trái, min nửa phải); max a = max(max nửa trái, max nửa phải).',
            ]),
          ]),
          PART('c) Điều kiện áp dụng', [
            OL([
              'Bài toán <b>chia được</b> thành các bài toán con <b>cùng dạng</b> với bài toán ban đầu, kích thước nhỏ hơn (tốt nhất là chia đều).',
              'Các bài toán con <b>độc lập</b> với nhau (không gối nhau). Nếu các bài toán con trùng lặp nhiều (như Fibonacci) thì nên dùng <b>quy hoạch động</b>.',
              'Có <b>trường hợp cơ sở</b> đủ nhỏ để giải trực tiếp, và việc chia luôn đưa về trường hợp đó.',
              'Có cách <b>kết hợp</b> lời giải con thành lời giải bài toán lớn, với chi phí chia và kết hợp đủ nhỏ để tổng chi phí tốt hơn cách giải trực tiếp.',
            ]),
          ]),
          PART('d) Đánh giá độ phức tạp', [
            F('T(n) = a·T(n/b) + f(n)    (a bài toán con, mỗi bài kích thước n/b; f(n) = chi phí chia + kết hợp)'),
            TB(
              ['Thuật toán', 'Chia', 'Kết hợp', 'Hệ thức', 'Độ phức tạp'],
              [
                ['Tìm kiếm nhị phân', 'so x với phần tử giữa, chọn 1 nửa', 'không cần', 'T(n) = T(n/2) + 1', 'O(log n)'],
                ['Max–Min', 'chia đôi mảng', 'so 2 max, 2 min', 'C(n) = 2C(n/2) + 2', '3n/2 − 2 phép so sánh'],
                ['MergeSort', 'chia đôi mảng', 'trộn 2 nửa đã sắp', 'T(n) = 2T(n/2) + n', 'O(n log n)'],
                ['QuickSort', 'phân hoạch quanh chốt', 'không cần', 'tốt nhất T(n) = 2T(n/2) + n', 'TB O(n log n), xấu O(n²)'],
                ['Karatsuba', 'tách mỗi số làm 2 nửa', 'cộng/dịch', 'T(n) = 3T(n/2) + n', 'O(n<sup>log₂3</sup>) ≈ O(n<sup>1.585</sup>)'],
                ['Strassen', 'chia ma trận 4 khối', 'cộng khối', 'T(n) = 7T(n/2) + n²', 'O(n<sup>log₂7</sup>) ≈ O(n<sup>2.81</sup>)'],
              ],
            ),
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
    summary: 'Cấu trúc con tối ưu + bài toán con gối nhau; lập công thức truy hồi, lập bảng, truy vết. 7 dạng bài: dãy số 1 chiều (Fibonacci, Catalan, C(n, k)), dãy con (LIS, đoạn con tổng lớn nhất), hai chuỗi (LCS, edit distance), ba lô (0/1, không giới hạn, subset sum), đổi tiền (ít đồng, số cách), lưới, trên đoạn (nhân dãy ma trận).',
    sections: [
      {
        title: '1. Giải thích thuật toán quy hoạch động',
        blocks: [
          PART('a) Khái niệm', [
            P('<b>Quy hoạch động</b> dựa trên nguyên lý <b>chia để trị</b>, dùng kỹ thuật <b>ghi nhớ</b> (memoization) để lưu giá trị của các <b>trạng thái đã tính</b>, không phải tính lại.'),
            P('Quy hoạch động giải <b>từ dưới lên</b> (bottom-up): xây dựng dần từ lời giải của các bài toán con kích thước nhỏ để được lời giải của bài toán ban đầu.'),
          ]),
          PART('b) Các bước', [
            OL([
              '<b>Xác định trạng thái</b> (các tham số) và phát biểu bài toán theo trạng thái đó.',
              '<b>Xác định trường hợp cơ sở</b> (base case).',
              '<b>Xác định công thức truy hồi</b> để tính giá trị tối ưu của một bài toán từ các bài toán con của nó.',
              '(Không bắt buộc) Dùng kỹ thuật <b>truy vết</b> để lấy lời giải cụ thể.',
            ]),
          ]),
          PART('Ví dụ', [
            P('<b>Hệ số nhị thức C(n, k)</b>:'),
            L([
              '<b>Trạng thái</b>: C(i, j) = số tổ hợp chập j của i, với i ≤ n, j ≤ k.',
              '<b>Cơ sở</b>: C(i, 0) = C(i, i) = 1.',
              '<b>Công thức</b>: C(i, j) = C(i−1, j−1) + C(i−1, j) ⇒ lập tam giác Pascal, O(n·k).',
            ]),
            P('<b>Dãy con chung dài nhất (LCS)</b> của X[1..m] và Y[1..n]:'),
            L([
              '<b>Trạng thái</b>: c[i][j] = độ dài LCS của X[1..i] và Y[1..j].',
              '<b>Cơ sở</b>: c[i][0] = c[0][j] = 0.',
              '<b>Công thức</b>: nếu x<sub>i</sub> = y<sub>j</sub> thì c[i][j] = c[i−1][j−1] + 1, ngược lại c[i][j] = max(c[i−1][j], c[i][j−1]) ⇒ O(m·n).',
              '<b>Truy vết</b> từ c[m][n] để lấy dãy con chung.',
            ]),
            P('<b>Ba lô 0/1</b> (sức chứa W):'),
            L([
              '<b>Trạng thái</b>: V[i][c] = giá trị lớn nhất khi chỉ dùng i đồ vật đầu, sức chứa c.',
              '<b>Cơ sở</b>: V[0][c] = 0.',
              '<b>Công thức</b>: V[i][c] = V[i−1][c] nếu w<sub>i</sub> &gt; c; ngược lại V[i][c] = max(V[i−1][c], V[i−1][c − w<sub>i</sub>] + v<sub>i</sub>) ⇒ O(n·W).',
              '<b>Truy vết</b>: V[i][c] ≠ V[i−1][c] thì chọn đồ vật i, c ← c − w<sub>i</sub>.',
            ]),
          ]),
          PART('c) Điều kiện áp dụng', [
            OL([
              '<b>Cấu trúc con tối ưu</b>: lời giải tối ưu của bài toán chứa lời giải tối ưu của các bài toán con.',
              '<b>Bài toán con trùng nhau</b>: cùng một bài toán con được dùng nhiều lần (nếu các bài toán con độc lập thì dùng chia để trị là đủ).',
              'Thường dùng cho <b>bài toán tối ưu</b> (tìm lớn nhất / nhỏ nhất), số bài toán con khác nhau không quá lớn để lưu được vào bảng.',
            ]),
          ]),
          PART('d) So sánh với chia để trị', [
            TB(
              ['', 'Chia để trị', 'Quy hoạch động'],
              [
                ['Bài toán con', 'Độc lập', 'Trùng nhau (dùng lại)'],
                ['Hướng giải', 'Trên xuống (top-down): giải bài lớn trước, bài con sau', 'Dưới lên (bottom-up): giải bài con trước, bài lớn sau'],
                ['Bộ nhớ', 'Không lưu kết quả con', 'Lưu kết quả con vào bảng'],
                ['Ví dụ', 'QuickSort, MergeSort, Min–Max', 'C(n, k), LCS, LIS, ba lô 0/1, nhân dãy ma trận'],
              ],
            ),
          ]),
        ],
      },
      {
        title: '2. Các dạng bài quy hoạch động thường gặp',
        blocks: [
          P('Mọi bài QHĐ đều giải theo cùng khuôn 4 bước (trạng thái → cơ sở → công thức → truy vết). Điểm khác nhau giữa các dạng là <b>cách chọn trạng thái</b>. Nhận ra dạng bài là viết được ngay trạng thái và công thức:'),
          TB(
            ['Dạng', 'Bài toán tiêu biểu', 'Trạng thái', 'Công thức truy hồi', 'Độ phức tạp'],
            [
              ['<b>1. Dãy số 1 chiều</b>', 'Fibonacci, Catalan, C(n, k)', 'F[i] = giá trị thứ i', 'F[i] = F[i−1] + F[i−2]; T[n] = Σ T[i]·T[n−i]; C[i][j] = C[i−1][j−1] + C[i−1][j]', 'O(n), O(n²), O(n·k)'],
              ['<b>2. Dãy con trên 1 dãy</b>', 'LIS, đoạn con tổng lớn nhất', 'L[i] = kết quả tốt nhất <b>kết thúc tại a[i]</b>', 'L[i] = 1 + max{L[j] : j &lt; i, a[j] &lt; a[i]}; d[i] = max(a[i], d[i−1] + a[i])', 'O(n²), O(n)'],
              ['<b>3. Hai chuỗi</b>', 'LCS, Edit distance', 'c[i][j] = kết quả cho X[1..i] và Y[1..j]', 'x<sub>i</sub> = y<sub>j</sub> ⇒ dùng ô chéo [i−1][j−1]; khác ⇒ min/max của ô trên, trái (, chéo)', 'O(m·n)'],
              ['<b>4. Ba lô</b>', 'Ba lô 0/1, không giới hạn, subset sum', 'V[i][c] = tốt nhất với i vật đầu, sức chứa c', 'V[i][c] = max(V[i−1][c], V[i−1][c−w<sub>i</sub>] + v<sub>i</sub>); không giới hạn: V[c] = max(V[c−w<sub>i</sub>] + v<sub>i</sub>)', 'O(n·W)'],
              ['<b>5. Đổi tiền</b>', 'Ít đồng nhất, đếm số cách', 'dp[i] = kết quả cho số tiền i', 'ít nhất: dp[i] = min(dp[i−c] + 1); số cách: ways[i] += ways[i−c]', 'O(k·S)'],
              ['<b>6. Lưới 2 chiều</b>', 'Đường đi tổng nhỏ nhất / số đường đi', 'D[i][j] = kết quả tới ô (i, j)', 'D[i][j] = a[i][j] + min(D[i−1][j], D[i][j−1]); đếm: D[i][j] = D[i−1][j] + D[i][j−1]', 'O(m·n)'],
              ['<b>7. Trên đoạn</b>', 'Nhân dãy ma trận', 'm[i][j] = tốt nhất cho đoạn [i, j]', 'm[i][j] = min<sub>k</sub>(m[i][k] + m[k+1][j] + chi phí ghép)', 'O(n³)'],
            ],
          ),
          L([
            '<b>Đề hỏi "lớn nhất / nhỏ nhất / ít nhất"</b> ⇒ công thức dùng <b>max / min</b>; <b>"bao nhiêu cách"</b> ⇒ dùng <b>tổng</b>; <b>"có hay không"</b> ⇒ dùng <b>or</b> (true/false).',
            '<b>Có 1 dãy</b> ⇒ thường trạng thái 1 chiều theo vị trí i; <b>có 2 dãy/chuỗi</b> ⇒ bảng 2 chiều [i][j]; <b>có giới hạn sức chứa / số tiền</b> ⇒ thêm chiều c (hoặc dùng mảng theo c); <b>ghép các đoạn</b> ⇒ trạng thái [i][j] là đoạn, thử điểm chia k.',
            '<b>Thứ tự lập bảng</b>: ô cần dùng phải được tính trước (từ nhỏ đến lớn: i tăng, c tăng, độ dài đoạn tăng).',
            '<b>Độ phức tạp</b> = (số trạng thái) × (chi phí tính một trạng thái).',
          ]),
          TIP('<b>Trình bày bài thi QHĐ</b>: (1) nêu 4 bước: trạng thái, cơ sở, công thức, truy vết; (2) viết thuật toán (lập bảng bằng vòng lặp); (3) lập bảng trên dữ liệu của đề; (4) truy vết lấy nghiệm; (5) nêu độ phức tạp. Bấm vào các bài giải mẫu bên dưới — mỗi dạng có ít nhất 1 bài làm đầy đủ.'),
        ],
      },
    ],
    examples: [
      // ---- Dạng 1: dãy số / công thức truy hồi 1 chiều
      { title: 'Dạng 1 · Ví dụ 1 — Fibonacci bằng QHĐ (slide 5, Problem 1)', prompt: [P('Xây dựng thuật toán QHĐ tính F<sub>n</sub> với F₀ = F₁ = 1, F<sub>n</sub> = F<sub>n−1</sub> + F<sub>n−2</sub>. Tính F₁₀.')], solution: bFibDP(10) },
      (() => {
        const n = 6;
        const W = [1, 1];
        for (let i = 2; i <= n; i++) W[i] = W[i - 1] + W[i - 2];
        const Z = [1, 2];
        for (let i = 2; i <= n; i++) Z[i] = Z[i - 1] + Z[i - 2];
        return {
          title: 'Dạng 1 · Ví dụ 1b — Các bài "dạng Fibonacci": leo cầu thang, dãy nhị phân không chứa "00"',
          prompt: [P(`a) Leo cầu thang n = ${n} bậc, mỗi bước đi 1 hoặc 2 bậc. Có bao nhiêu cách? b) Có bao nhiêu dãy nhị phân độ dài n = ${n} không chứa hai số 0 liền nhau (bài tập slide 7, đếm bằng QHĐ)?`)],
          solution: [
            PART('a) Leo cầu thang', [
              DP4('W[i] = số cách lên tới bậc i.', 'W[0] = 1 (đứng yên), W[1] = 1.', 'bước cuối cùng là 1 bậc (từ bậc i − 1) hoặc 2 bậc (từ bậc i − 2) ⇒ <b>W[i] = W[i − 1] + W[i − 2]</b>.', 'không cần.'),
              TB(['i', ...W.map((_, i) => String(i))], [['W[i]', ...W.map((v, i) => (i === n ? { v: `<b>${v}</b>`, hl: 'ans' } : String(v)))]], { center: true }),
              ANS(`Có <b>${W[n]}</b> cách. Độ phức tạp O(n).`),
            ]),
            PART('b) Dãy nhị phân không chứa "00"', [
              DP4('Z[i] = số dãy độ dài i không có hai số 0 liền nhau.', 'Z[1] = 2 ("0", "1"); Z[2] = 3 ("01", "10", "11"); quy ước Z[0] = 1.', 'nếu bit cuối là 1 thì phần trước là dãy hợp lệ độ dài i − 1; nếu bit cuối là 0 thì bit trước phải là 1, phần trước nữa là dãy hợp lệ độ dài i − 2 ⇒ <b>Z[i] = Z[i − 1] + Z[i − 2]</b>.', 'không cần (muốn liệt kê từng dãy thì dùng quay lui).'),
              TB(['i', ...Z.map((_, i) => String(i))], [['Z[i]', ...Z.map((v, i) => (i === n ? { v: `<b>${v}</b>`, hl: 'ans' } : String(v)))]], { center: true }),
              ANS(`Có <b>${Z[n]}</b> dãy. Độ phức tạp O(n).`),
            ]),
            TIP('<b>Nhận dạng "dạng Fibonacci"</b>: kết quả ở bước i chỉ phụ thuộc <b>hai bước ngay trước</b> (xét phần tử/bước cuối cùng có 2 khả năng) ⇒ công thức F[i] = F[i − 1] + F[i − 2], chỉ khác nhau ở <b>giá trị cơ sở</b>. Lập bảng 1 chiều O(n), hoặc chỉ giữ 2 biến để bộ nhớ O(1).'),
          ],
        };
      })(),
      { title: 'Dạng 1 · Ví dụ 2 — Số Catalan (slide 5, Problem 2)', prompt: [P('T(1) = 1, T(n) = Σ<sub>i=1..n−1</sub> T(i)·T(n − i). Xây dựng thuật toán QHĐ tính T(n), minh họa với n = 6.')], solution: bCatalan(6) },
      { title: 'Dạng 1 · Ví dụ 3 — Hệ số nhị thức C(5, 2)', prompt: [P('Dùng QHĐ tính C(5, 2). So sánh với cách đệ quy thường.')], solution: [DP4('C[i][j] = số tổ hợp chập j của i.', 'C[i][0] = C[i][i] = 1.', 'C[i][j] = C[i−1][j−1] + C[i−1][j].', 'không cần.'), ...bBinom(5, 2)] },
      { title: 'Dạng 1 · Ví dụ 4 — Hệ số nhị thức C(6, 3)', prompt: [P('Lập bảng tam giác Pascal tính C(6, 3).')], solution: bBinom(6, 3, { showCode: false }) },
      // ---- Dạng 2: dãy con trên một dãy
      { title: 'Dạng 2 · Ví dụ 5 — Dãy con tăng dài nhất (LIS)', prompt: [P('Tìm dãy con tăng dài nhất của a = (10, 22, 9, 33, 21, 50, 41, 60).')], solution: bLIS([10, 22, 9, 33, 21, 50, 41, 60]) },
      { title: 'Dạng 2 · Ví dụ 6 — LIS dãy 9 phần tử', prompt: [P('Tìm dãy con tăng dài nhất của a = (3, 1, 8, 2, 5, 9, 4, 7, 6).')], solution: bLIS([3, 1, 8, 2, 5, 9, 4, 7, 6], { showCode: false }) },
      { title: 'Dạng 2 · Ví dụ 7 — Đoạn con có tổng lớn nhất', prompt: [P('Tìm đoạn con liên tiếp có tổng lớn nhất của a = (−2, 1, −3, 4, −1, 2, 1, −5, 4).')], solution: bMaxSub([-2, 1, -3, 4, -1, 2, 1, -5, 4]) },
      // ---- Dạng 3: hai chuỗi
      { title: 'Dạng 3 · Ví dụ 8 — Dãy con chung dài nhất (LCS)', prompt: [P('Tìm dãy con chung dài nhất của X = "ABCBDAB" và Y = "BDCABA".')], solution: [DP4('c[i][j] = độ dài LCS của X[1..i] và Y[1..j].', 'c[i][0] = c[0][j] = 0.', 'x<sub>i</sub> = y<sub>j</sub> ⇒ c[i][j] = c[i−1][j−1] + 1; ngược lại c[i][j] = max(c[i−1][j], c[i][j−1]).', 'từ c[m][n]: ký tự bằng nhau thì lấy và đi chéo, ngược lại đi về ô lớn hơn.'), ...bLCS('ABCBDAB', 'BDCABA')] },
      { title: 'Dạng 3 · Ví dụ 9 — LCS hai chuỗi ADN', prompt: [P('Tìm LCS của X = "ACCGGTA" và Y = "GTCGTTA".')], solution: bLCS('ACCGGTA', 'GTCGTTA', { showCode: false }) },
      { title: 'Dạng 3 · Ví dụ 10 — Khoảng cách chỉnh sửa (Edit distance)', prompt: [P('Tìm số phép biến đổi ít nhất (chèn, xóa, thay 1 ký tự) để biến X = "KITTEN" thành Y = "SITTING".')], solution: bEditDist('KITTEN', 'SITTING') },
      // ---- Dạng 4: ba lô
      {
        title: 'Dạng 4 · Ví dụ 11 — Ba lô 0/1 (slide 5)',
        prompt: [P('Ba lô sức chứa W = 5. Đồ vật (trọng lượng, giá trị): 1 (2, 3), 2 (3, 4), 3 (4, 5), 4 (5, 6). Mỗi đồ vật lấy tối đa 1 lần. Chọn để tổng giá trị lớn nhất.')],
        solution: [
          DP4('V[i][c] = giá trị lớn nhất khi chỉ dùng i đồ vật đầu, sức chứa c.', 'V[0][c] = 0.', 'w<sub>i</sub> &gt; c ⇒ V[i][c] = V[i−1][c]; ngược lại V[i][c] = max(V[i−1][c], V[i−1][c − w<sub>i</sub>] + v<sub>i</sub>).', 'V[i][c] ≠ V[i−1][c] ⇒ chọn đồ vật i, c ← c − w<sub>i</sub>.'),
          ...bKnap01([{ w: 2, v: 3 }, { w: 3, v: 4 }, { w: 4, v: 5 }, { w: 5, v: 6 }], 5),
        ],
      },
      { title: 'Dạng 4 · Ví dụ 12 — Ba lô không giới hạn số lượng', prompt: [P('Sức chứa W = 7; các loại đồ vật (w, v): A (1, 1), B (3, 4), C (4, 5), D (5, 7). Mỗi loại lấy bao nhiêu cái cũng được.')], solution: bUnboundedKnap([{ name: 'A', w: 1, v: 1 }, { name: 'B', w: 3, v: 4 }, { name: 'C', w: 4, v: 5 }, { name: 'D', w: 5, v: 7 }], 7) },
      { title: 'Dạng 4 · Ví dụ 13 — Tập con có tổng bằng S (Subset sum)', prompt: [P('Cho a = (3, 4, 5, 2), S = 9. Có chọn được tập con có tổng đúng bằng S không?')], solution: bSubsetSumDP([3, 4, 5, 2], 9) },
      // ---- Dạng 5: đổi tiền
      { title: 'Dạng 5 · Ví dụ 14 — Đổi tiền ít đồng nhất (slide 5, Problem 3)', prompt: [P('Mệnh giá {1, 3, 4}, số tiền S = 6. Tìm số đồng ít nhất (không đổi được thì trả về −1).')], solution: bCoinDP([1, 3, 4], 6) },
      { title: 'Dạng 5 · Ví dụ 15 — Đổi tiền: tham lam sai, QHĐ đúng', prompt: [P('Mệnh giá {1, 5, 6, 9}, S = 11. Tham lam lấy 9 + 1 + 1 = 3 đồng; QHĐ cho kết quả bao nhiêu?')], solution: bCoinDP([1, 5, 6, 9], 11, { showCode: false }) },
      { title: 'Dạng 5 · Ví dụ 16 — Đếm số cách đổi tiền', prompt: [P('Có bao nhiêu cách đổi S = 5 bằng các mệnh giá {1, 2, 5} (không tính thứ tự)?')], solution: bCoinWays([1, 2, 5], 5) },
      // ---- Dạng 6: lưới
      { title: 'Dạng 6 · Ví dụ 17 — Đường đi tổng nhỏ nhất trên lưới', prompt: [P('Lưới 4×4 dưới đây; đi từ ô trái trên đến ô phải dưới, mỗi bước sang phải hoặc xuống. Tìm đường đi có tổng nhỏ nhất.'), TB(['', '1', '2', '3', '4'], [['1', '1', '3', '1', '2'], ['2', '1', '5', '1', '4'], ['3', '4', '2', '1', '3'], ['4', '2', '6', '2', '1']], { center: true })], solution: bGridPath([[1, 3, 1, 2], [1, 5, 1, 4], [4, 2, 1, 3], [2, 6, 2, 1]]) },
      // ---- Dạng 7: QHĐ trên đoạn
      { title: 'Dạng 7 · Ví dụ 18 — Nhân dãy 4 ma trận', prompt: [P('Cho A1: 10×20, A2: 20×5, A3: 5×15, A4: 15×30. Tìm thứ tự nhân để số phép nhân vô hướng ít nhất.')], solution: [DP4('m[i][j] = số phép nhân ít nhất để tính A<sub>i</sub>…A<sub>j</sub> (một <b>đoạn</b> [i, j]).', 'm[i][i] = 0.', 'm[i][j] = min<sub>i ≤ k &lt; j</sub> (m[i][k] + m[k+1][j] + p<sub>i−1</sub>·p<sub>k</sub>·p<sub>j</sub>); tính theo độ dài đoạn tăng dần.', 's[i][j] = k cho min ⇒ đặt ngoặc đệ quy theo s.'), ...bMatrixChain([10, 20, 5, 15, 30])] },
      { title: 'Dạng 7 · Ví dụ 19 — Nhân dãy 5 ma trận', prompt: [P('Cho p = (30, 35, 15, 5, 10, 20): A1: 30×35, A2: 35×15, A3: 15×5, A4: 5×10, A5: 10×20. Lập bảng m, s và tìm cách đặt ngoặc tối ưu.')], solution: bMatrixChain([30, 35, 15, 5, 10, 20], { showCode: false }) },
    ],
  },
  // =====================================================================
  {
    id: 'c5',
    no: 5,
    title: 'Tham lam (Greedy)',
    exam: 'Câu 3 (2 điểm) — 1 trong 2: Tham lam / QHĐ',
    summary: 'Khái niệm, 4 bước, điều kiện áp dụng. Kruskal, ba lô từng phần, đổi tiền, mã Huffman, Dijkstra, Activity selection (thuê xe), Bin Packing.',
    sections: [
      {
        title: '1. Giải thích thuật toán tham lam',
        blocks: [
          PART('a) Khái niệm', [
            P('<b>Tham lam</b>: xây dựng lời giải <b>từng bước</b>; mỗi bước chọn phương án <b>tốt nhất tại thời điểm đó</b> và <b>không quay lại</b> xem xét, với hy vọng thu được lời giải tối ưu.'),
          ]),
          PART('b) Các bước', [
            OL([
              '<b>Xác định</b> tập ứng viên, ràng buộc và mục tiêu của bài toán.',
              '<b>Chọn tiêu chí tham lam</b>: cách chọn ứng viên tốt nhất ở mỗi bước.',
              '<b>Lần lượt chọn</b> ứng viên tốt nhất; nếu thỏa ràng buộc thì đưa vào lời giải, không thì bỏ qua.',
              '<b>Dừng</b> khi đã có lời giải hoặc hết ứng viên.',
            ]),
          ]),
          PART('Ví dụ', [
            TB(
              ['Bài toán', 'Ứng viên', 'Tiêu chí tham lam', 'Ràng buộc', 'Tối ưu?'],
              [
                ['Thuê xe (Activity selection)', 'yêu cầu thuê', 'kết thúc <b>sớm nhất</b>', 'không trùng giờ', '<b class="ok">Có</b>'],
                ['Ba lô từng phần', 'đồ vật', 'v/w <b>lớn nhất</b>', 'không vượt W', '<b class="ok">Có</b>'],
                ['Ba lô 0/1', 'đồ vật', 'v/w lớn nhất', 'không vượt W', '<span class="bad">Không</span> (dùng QHĐ)'],
                ['Đổi tiền', 'mệnh giá', 'mệnh giá <b>lớn nhất</b>', 'không vượt S', 'Tùy hệ tiền ({1, 3, 4}, S = 6: sai)'],
                ['Xe tải chở nhiều thùng', 'thùng hàng', 'thùng <b>nhẹ nhất</b>', 'không vượt tải', '<b class="ok">Có</b>'],
                ['Kruskal', 'cạnh', 'trọng số <b>nhỏ nhất</b>', 'không tạo chu trình', '<b class="ok">Có</b>'],
              ],
            ),
          ]),
          PART('c) Điều kiện áp dụng', [
            L([
              '<b>Tính chất lựa chọn tham lam</b>: chọn tốt nhất ở từng bước dẫn tới tối ưu toàn cục.',
              '<b>Cấu trúc con tối ưu</b>: sau khi chọn, phần còn lại là bài toán con cùng dạng.',
              'Không thỏa thì tham lam chỉ cho lời giải <b>gần đúng</b>.',
            ]),
          ]),
          PART('d) Ưu, nhược điểm', [
            L([
              '<b>Ưu</b>: dễ thiết kế, dễ cài đặt, nhanh (thường O(n log n) do sắp xếp).',
              '<b>Nhược</b>: không phải lúc nào cũng tối ưu; khó chứng minh tối ưu.',
              'Chứng minh <b>không tối ưu</b>: chỉ cần 1 phản ví dụ. Chứng minh <b>tối ưu</b>: thay dần lời giải tối ưu bằng lựa chọn tham lam mà không làm kết quả xấu đi (kỹ thuật hoán đổi).',
            ]),
          ]),
        ],
      },
    ],
    examples: [
      { title: 'Ví dụ 1 — Kruskal (6 đỉnh)', prompt: [P('Dùng thuật toán Kruskal tìm cây khung nhỏ nhất của đồ thị sau.'), { t: 'graph', g: G_K1, hl: [] }], solution: bKruskal(G_K1) },
      { title: 'Ví dụ 2 — Kruskal (7 đỉnh)', prompt: [P('Tìm cây khung nhỏ nhất bằng Kruskal.'), { t: 'graph', g: G_K2, hl: [] }], solution: bKruskal(G_K2, { showCode: false }) },
      {
        title: 'Ví dụ 3 — Ba lô từng phần (partial backpacking)',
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
        title: 'Ví dụ 11 — Activity selection / Thuê xe (Car rental): phục vụ nhiều khách nhất',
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
      { title: 'Ví dụ 12 — Bin Packing: 6 vật, thùng sức chứa 10', prompt: [P('Xếp các vật có kích thước 4, 8, 1, 4, 2, 1 vào ít thùng nhất, mỗi thùng chứa tối đa C = 10. So sánh Next Fit, First Fit, First Fit Decreasing.')], solution: bBinPacking([4, 8, 1, 4, 2, 1], 10) },
      { title: 'Ví dụ 13 — Bin Packing: 9 vật (FFD tốt hơn FF)', prompt: [P('Kích thước các vật: 2, 5, 4, 7, 1, 3, 8, 6, 4; sức chứa thùng C = 10.')], solution: bBinPacking([2, 5, 4, 7, 1, 3, 8, 6, 4], 10, { showCode: false }) },
    ],
  },
  // =====================================================================
  {
    id: 'c6',
    no: 6,
    title: 'Quay lui (Backtracking)',
    exam: 'Câu 4 (4 điểm) — 1 trong 2: Chia để trị / Quay lui',
    summary: 'Khái niệm, 4 bước thiết kế, các bước thực hiện, cây trạng thái. Liệt kê dãy nhị phân, n hậu, tập con k phần tử, mê cung, chuỗi ký tự, hoán vị, ba lô 0/1.',
    sections: [
      {
        title: '1. Giải thích thuật toán quay lui',
        blocks: [
          PART('a) Khái niệm', [
            P('<b>Quay lui</b>: vét cạn có hệ thống trên cây trạng thái. Nghiệm được xây dựng <b>từng thành phần</b> s₁, s₂, …; thành phần nào hợp lệ thì đi tiếp, không hợp lệ thì <b>cắt nhánh</b>; thử hết giá trị ở bước k thì <b>quay lui</b> về bước k − 1 để thử giá trị khác.'),
          ]),
          PART('b) Bốn bước thiết kế (slide 7)', [
            OL([
              '<b>Biểu diễn nghiệm</b>: vector s = (s₁, s₂, …, sₙ).',
              '<b>Tập ứng cử viên A<sub>k</sub></b>: các giá trị có thể của s<sub>k</sub> và thứ tự thử.',
              '<b>Điều kiện tiếp tục</b> (hợp lệ): khi nào nghiệm bộ phận (s₁, …, s<sub>k</sub>) còn đi tiếp được.',
              '<b>Điều kiện nghiệm</b>: khi nào có một nghiệm đầy đủ (thường k = n) ⇒ ghi nhận.',
            ]),
          ]),
          PART('c) Các bước thực hiện', [
            OL([
              'Bắt đầu từ k = 1.',
              'Thử lần lượt từng giá trị trong A<sub>k</sub> cho s<sub>k</sub>.',
              'Hợp lệ: nếu k = n thì ghi nhận nghiệm, ngược lại sang k + 1. Không hợp lệ: thử giá trị tiếp theo.',
              'Hết giá trị ở bước k thì quay lui về k − 1; dừng khi hết giá trị ở bước 1.',
            ]),
            CODE(BT_TEMPLATE, 'Cấu trúc đệ quy (slide 7)'),
          ]),
          PART('d) Độ phức tạp, ưu và nhược điểm', [
            L([
              'Độ phức tạp = số nút của cây trạng thái: thường O(2ⁿ), O(kⁿ), O(n!) (cắt nhánh giúp nhỏ hơn thực tế).',
              '<b>Ưu</b>: tìm được <b>tất cả</b> nghiệm, dễ thiết kế theo 4 bước. <b>Nhược</b>: chậm khi n lớn.',
            ]),
          ]),
          TB(
            ['Bài toán', 's<sub>k</sub>', 'A<sub>k</sub>', 'Điều kiện tiếp tục', 'Số nghiệm'],
            [
              ['Dãy nhị phân độ dài n', 'bit thứ i', '{0, 1}', 'luôn đúng', '2ⁿ'],
              ['Chuỗi n ký tự từ {a, b, c, d}', 'ký tự thứ i', '{a, b, c, d}', 'luôn đúng (hoặc theo ràng buộc)', '4ⁿ'],
              ['Tập con k phần tử của {1..n}', 'phần tử thứ i (tăng dần)', 'x<sub>i−1</sub>+1 … n−k+i', 'tự thỏa nhờ cận', 'C(n, k)'],
              ['Hoán vị', 'phần tử thứ i', '{1..n}', 'chưa dùng (used[v] = false)', 'n!'],
              ['n quân hậu', 'cột hậu ở hàng i', '{1..n}', 'cột, 2 đường chéo còn trống', '4 hậu: 2; 8 hậu: 92'],
              ['Mê cung', 'ô thứ i trên đường', '4 ô kề', 'trong bảng, không phải tường, chưa đi', '—'],
            ],
            { caption: 'Ví dụ: 4 bước cho các bài quay lui thường gặp' },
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
                'Biểu diễn nghiệm: hậu k đặt ở hàng k ⇒ s = (s₁, …, sₙ), s<sub>k</sub> là cột của hậu k.',
                'A<sub>k</sub> = {1, 2, …, n} với mọi k, xét tăng dần.',
                'Điều kiện tiếp tục: với mọi i ≤ k − 1: s<sub>k</sub> ≠ s<sub>i</sub> (khác cột) và |k − i| ≠ |s<sub>k</sub> − s<sub>i</sub>| (khác đường chéo).',
                'Tiêu chí nghiệm cuối cùng: k = n.',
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
              'Biểu diễn nghiệm: s = (s₁, s₂, …, sₙ), s<sub>k</sub> là chữ cái thứ k.',
              'A<sub>k</sub> = {a, b, c, d} với mọi k, xét theo thứ tự a, b, c, d.',
              'Điều kiện tiếp tục: mọi nghiệm bộ phận đều hứa hẹn (không ràng buộc).',
              'Tiêu chí nghiệm cuối cùng: k = n.',
            ]),
          ]),
          PART('b) Thuật toán', bStrings(['a', 'b', 'c', 'd'], 2)),
          TIP('Phân tích như slide: C(0) = c, C(n) = 4C(n − 1) + d ⇒ C(n) = O(4ⁿ) — tối ưu vì có đúng 4ⁿ chuỗi (tính cả in mỗi chuỗi O(n) thì O(n·4ⁿ)).'),
        ],
      },
      { title: 'Ví dụ 9 — Hoán vị của {1, 2, 3}', prompt: [P('Liệt kê các hoán vị của {1, 2, 3} bằng quay lui, vẽ cây trạng thái.')], solution: bPerm(3) },
      { title: 'Ví dụ 10 — Tập con có tổng bằng S', prompt: [P('Cho a = {2, 3, 5, 6}, S = 8. Tìm mọi tập con có tổng bằng S.')], solution: bSubsetSum([2, 3, 5, 6], 8) },
      { title: 'Ví dụ 11 — Ba lô 0/1 bằng quay lui', prompt: [P('Ba lô sức chứa W = 5; đồ vật (w, v): A (2, 3), B (3, 4), C (4, 5). Liệt kê bằng quay lui (s<sub>i</sub> ∈ {0, 1}) để tìm giá trị lớn nhất.')], solution: [PART('Bốn bước', [OL(['Biểu diễn nghiệm: s = (s₁, …, sₙ), s<sub>i</sub> = 1 nếu lấy đồ vật i.', 'A<sub>k</sub> = {0, 1}, xét 0 trước rồi 1.', 'Điều kiện tiếp tục: tổng trọng lượng các đồ đã lấy ≤ W.', 'Tiêu chí nghiệm cuối cùng: k = n; so sánh giá trị với best-value.'])]), ...bKnapBT([{ name: 'A', w: 2, v: 3 }, { name: 'B', w: 3, v: 4 }, { name: 'C', w: 4, v: 5 }], 5)] },
    ],
  },
];

// ===== Lời giải ví dụ không viết code: bỏ mọi khối code, thay bằng các bước =====
export const stripCode = (blocks) =>
  blocks
    .filter((b) => b && b.t !== 'code')
    .map((b) => (b.t === 'part' ? { ...b, blocks: stripCode(b.blocks) } : b))
    .filter((b) => !(b.t === 'part' && b.blocks.length === 0));

const ALG = (items) => PART('Thuật toán', [OL(items)]);
const BT4 = (rep, set, cond, fin) => PART('Bốn bước quay lui', [OL([`<b>Biểu diễn nghiệm</b>: ${rep}`, `<b>Tập ứng cử viên</b>: ${set}`, `<b>Điều kiện tiếp tục</b>: ${cond}`, `<b>Điều kiện nghiệm</b>: ${fin}`])]);
const QS_STEPS = ALG([
  '<b>Chia</b>: chọn chốt x (phần tử giữa), phân hoạch đoạn: bên trái gồm các phần tử ≤ x, bên phải gồm các phần tử ≥ x.',
  '<b>Trị</b>: gọi QuickSort cho đoạn trái và đoạn phải (đoạn có ≤ 1 phần tử thì dừng).',
  '<b>Kết hợp</b>: không cần — hai đoạn đã sắp thì cả mảng đã sắp.',
]);
const KRUSKAL_STEPS = ALG(['Sắp các cạnh theo trọng số tăng dần.', 'Lần lượt xét từng cạnh: không tạo chu trình với các cạnh đã chọn thì nhận, ngược lại bỏ.', 'Dừng khi đã chọn đủ n − 1 cạnh.']);
const HUFF_STEPS = ALG(['Mỗi ký tự là một nút lá có trọng số = tần suất.', 'Lặp: lấy 2 nút có tần suất nhỏ nhất, ghép thành nút cha có tần suất = tổng.', 'Dừng khi chỉ còn 1 nút (gốc). Gán cạnh trái = 0, phải = 1; mã của ký tự = dãy bit từ gốc đến lá.']);
const DIJ_STEPS = ALG(['d[s] = 0, các đỉnh khác d = ∞.', 'Lặp: chọn đỉnh u chưa xét có d[u] nhỏ nhất, đánh dấu đã xét.', 'Cập nhật các đỉnh kề v: d[v] = min(d[v], d[u] + w(u, v)), ghi lại đỉnh trước.', 'Dừng khi đã xét hết các đỉnh; lần ngược đỉnh trước để lấy đường đi.']);

const STEPS = [
  [/^Ví dụ 1 — Tổng các số lẻ/, null, [PART('Khử đệ quy', [OL(['s = 0.', 'Duyệt i = 1..n: nếu A[i] lẻ thì s = s + A[i].', 'Trả về s (vẫn Θ(n), bộ nhớ O(1)).'])])]],
  [/^Ví dụ 2 — Tìm kiếm nhị phân đệ quy/, [ALG(['<b>Cơ sở</b>: l = r ⇒ trả về l.', '<b>Đệ quy</b>: m = (l + r)/2; nếu x ≤ A[m] thì tìm trong A[l..m], ngược lại tìm trong A[m+1..r].', '<b>Khử đệ quy</b>: lặp while l &lt; r, cập nhật r = m hoặc l = m + 1.'])]],
  [/^Ví dụ 3 — Tháp Hà Nội/, [ALG(['<b>Cơ sở</b>: n = 1 ⇒ chuyển đĩa từ A sang C.', '<b>Đệ quy</b>: chuyển n − 1 đĩa A → B (qua C); chuyển đĩa n A → C; chuyển n − 1 đĩa B → C (qua A).'])]],
  [/^Ví dụ 4 — Fibonacci: đệ quy thường/, [ALG(['<b>Đệ quy</b>: F(0) = F(1) = 1; F(n) = F(n − 1) + F(n − 2).', '<b>Khử đệ quy</b>: a = b = 1; lặp i = 2..n: c = a + b, a = b, b = c; trả về b.'])]],
  [/^Ví dụ 5 — Tìm max bằng chia đôi/, [ALG(['<b>Cơ sở</b>: l = r ⇒ trả về A[l].', '<b>Đệ quy</b>: m = (l + r)/2; max1 = Max(l, m); max2 = Max(m + 1, r); trả về max(max1, max2).'])]],
  [/^Ví dụ [12] — QuickSort/, [QS_STEPS]],
  [/^Ví dụ [45] — Strassen/, [ALG(['<b>Chia</b>: tách A, B thành 4 khối (với 2×2 mỗi khối là 1 số).', '<b>Trị</b>: tính 7 tích M1 … M7 (thay vì 8 phép nhân).', '<b>Kết hợp</b>: C11 = M1 + M4 − M5 + M7, C12 = M3 + M5, C21 = M2 + M4, C22 = M1 − M2 + M3 + M6.'])]],
  [/^Ví dụ [12] — Kruskal/, [KRUSKAL_STEPS]],
  [/^Ví dụ [78] — Mã Huffman/, [HUFF_STEPS]],
  [/^Ví dụ (9|10) — Dijkstra/, [DIJ_STEPS]],
  [/^Ví dụ 5 — Đổi tiền|^Ví dụ 6 — Đổi tiền/, [ALG(['Sắp mệnh giá giảm dần.', 'Với mỗi mệnh giá c: lấy S div c đồng, S = S − (số đồng)·c.', 'Dừng khi S = 0 (còn dư thì không đổi được).'])]],
  [/^Ví dụ 4 — Xe tải/, [ALG(['Sắp các thùng tăng dần theo trọng lượng.', 'Lần lượt chất thùng nhẹ nhất còn lại nếu tổng tải không vượt W.', 'Dừng khi thùng tiếp theo làm vượt tải.'])]],
  [/^Ví dụ 3 — Ba lô từng phần/, [ALG(['Tính v/w cho từng đồ vật, sắp giảm dần.', 'Lần lượt lấy: còn đủ chỗ thì lấy hết, không đủ thì lấy một phần vừa đầy ba lô.', 'Dừng khi ba lô đầy.'])]],
  [/^Ví dụ 1(2|3) — Bin Packing/, [ALG(['<b>Next Fit</b>: chỉ thử thùng đang mở cuối cùng; không vừa thì mở thùng mới.', '<b>First Fit</b>: bỏ vật vào thùng đầu tiên còn chỗ; không có thì mở thùng mới.', '<b>First Fit Decreasing</b>: sắp vật giảm dần rồi chạy First Fit.'])]],
  [/^Ví dụ 1 — Liệt kê dãy nhị phân/, [BT4('s = (s₁, …, sₙ), s<sub>k</sub> là bit thứ k.', 'A<sub>k</sub> = {0, 1}, thử 0 trước.', 'luôn hợp lệ.', 'k = n ⇒ in dãy.')]],
  [/^Ví dụ [45] — Tập con/, [BT4('s = (s₁, …, s<sub>k</sub>) tăng dần, s<sub>i</sub> là phần tử thứ i của tập con.', 's<sub>i</sub> chạy từ s<sub>i−1</sub> + 1 đến n − k + i.', 'tự thỏa nhờ cận trên (luôn còn đủ phần tử).', 'đã chọn đủ k phần tử ⇒ in tập con.')]],
  [/^Ví dụ [67] — Mê cung/, [BT4('dãy ô s₁ = S, s₂, … trên đường đi.', '4 ô kề theo thứ tự Xuống, Phải, Lên, Trái.', 'ô nằm trong lưới, không phải tường, chưa đi qua.', 'tới ô E ⇒ ghi nhận đường đi.')]],
  [/^Ví dụ 9 — Hoán vị/, [BT4('s = (s₁, …, sₙ).', 'A<sub>k</sub> = {1, …, n}.', 's<sub>k</sub> chưa được dùng ở các vị trí trước.', 'k = n ⇒ in hoán vị.')]],
  [/^Ví dụ 10 — Tập con có tổng/, [BT4('s<sub>k</sub> = 1 nếu chọn a<sub>k</sub>, 0 nếu không.', 'A<sub>k</sub> = {0, 1}.', 'tổng các phần tử đã chọn ≤ S.', 'k = n và tổng = S ⇒ in tập con.')]],
];

for (const c of CHAPTERS)
  for (const e of c.examples) {
    let sol = stripCode(e.solution);
    const hit = STEPS.find(([re]) => re.test(e.title));
    if (hit) sol = [...(hit[1] || []), ...sol, ...(hit[2] || [])];
    e.solution = sol;
  }

export { fmt };
