---
title: Ký hiệu & engine
description: Ký hiệu động tác rubik và cơ chế engine C tạo ra mọi thuật toán trên Q-FOX.
---

## Ký hiệu động tác

Q-FOX dùng ký hiệu rubik chuẩn. Mỗi động tác là một **mặt** được xoay, theo một hướng.

| Ký hiệu | Nghĩa |
| --- | --- |
| `U` `R` `F` `D` `L` `B` | Xoay mặt **U**p (trên), **R**ight (phải), **F**ront (trước), **D**own (dưới), **L**eft (trái), **B**ack (sau) **90° theo chiều kim đồng hồ** (khi nhìn trực tiếp vào mặt đó). |
| `U'` `R'` … | Xoay **ngược** chiều kim đồng hồ 90°. |
| `U2` `R2` … | Xoay **180°** (chiều không quan trọng). |
| `M` `E` `S` | Xoay **slice** (lát giữa) — lớp giữa giữa hai mặt đối diện, theo chiều của mặt đứng đầu. |
| `x` `y` `z` | Xoay **toàn khối** (rotate the whole cube) quanh trục tương ứng. |

### Đếm độ dài (metric)

Engine tính độ dài giải theo nhiều metric:

- **HTM** (half-turn metric) — mỗi xoay mặt (kể cả xoay 180°) tính **1**.
- **QTM** (quarter-turn metric) — xoay 90° tính 1, xoay 180° tính **2**.
- **STM** (slice-turn metric) — mỗi động tác (kể cả slice) tính 1.
- **ETM** (edge-turn metric) — xoay slice tính 2, xoay mặt tính 1.

Benchmark Q-FOX báo **htm** là metric mặc định.

## Engine C

Mọi thuật toán và số liệu trên Q-FOX đều do **engine giải viết từ đầu bằng C**
(`engine/qfox.c`) tạo ra. Đây là nơi duy nhất cơ học khối rubik tồn tại. Engine gồm:

### 1. Hình học và động tác

- **Hình học mặt** — mỗi ô (facelet) trên 6 mặt có tọa độ 3D. Xoay mặt = xoay các ô theo
  trục, rồi ánh xạ lại tọa độ.
- **Bảng chuyển trạng thái** — với mỗi động tác, bảng `g_dest/g_src/g_delt` ghi rõ
  mảnh nào đi từ ô nào đến ô nào, và độ xoay (orientation) thay đổi bao nhiêu. Bảng này
  được xây một lần từ khối đã giải, rồi dùng cho mọi tìm kiếm sau.

### 2. Tọa độ (coordinates)

Engine mô tả trạng thái phần nào cần giải bằng **tọa độ** — một tích các "phần"
(perm, orientation). Mỗi tọa độ là một không gian trạng thái nhỏ, khép kín dưới mọi
động tác. Ví dụ:

- **EDGE_PERM** — hoán vị các cạnh (số trạng thái = n!).
- **EDGE_PERM_ORIENT** — hoán vị + hướng các cạnh (n! × 2ⁿ).
- **CORNER_ORIENT** — hướng các góc (3ⁿ, có thể giảm bằng parity).

Tọa độ cho phép **tìm kiếm heuristic** — ước lượng khoảng cách còn lại bằng bảng BFS
chính xác của một phần nhỏ, thay vì phải tìm kiếm toàn khối.

### 3. BFS — bảng khoảng cách

Với mỗi tọa độ, engine chạy **BFS** từ trạng thái đã giải, ghi lại khoảng cách tối ưu đến
mọi trạng thái trong không gian đó. Bảng này là **heuristic admissible** — một cận dưới
chính xác cho khoảng cách còn lại, giúp IDA* prune nhanh.

### 4. IDA* — tìm kiếm giải

Engine dùng **IDA\*** (iterative deepening A*) để tìm giải tối ưu cho mỗi giai đoạn
(stage). Ở mỗi node:

- tính **heuristic** từ bảng BFS (cận dưới khoảng cách còn lại).
- nếu `depth + heuristic > bound` → prune.
- nếu heuristic = 0 và **mục tiêu đạt** → tìm thấy giải.
- tăng bound lên cho đến khi tìm thấy giải.

Giải tìm được là **tối ưu có chứng minh**.

### 5. Sách tra lớp cuối

Sách tra (last-layer book) là một **quét toàn bộ** mọi từ động tác từ trạng thái đã giải,
giữ lại các nút mà **hai tầng đầu đã về đích**, và ghi lại **ngắn nhất** cho từng phần tử
lớp cuối. Vì là quét hoàn chỉnh với prune admissible, độ dài ghi lại **tối ưu có chứng
minh** cho mỗi phần tử đã quét tới.

Quét tới độ sâu 14, phủ 77.1% (47988/62208) phần tử lớp cuối.

## Mọi số liệu đều kiểm chứng

Trước khi xuất bản, dữ liệu được kiểm chứng lại:

- **engine self-test** — kiểm tra hình học, tọa độ, BFS vs IDA*, sách tra.
- **validate_web_data** — chạy lại mọi thuật toán và đối chiếu với mục tiêu.
- **benchmark** — giải lại 20 cú trộn, kiểm chứng mỗi giải bằng cách áp dụng lại lên khối
  trộn trước khi tin số htm.

Không có thuật toán nào được sao chép — mọi con số đều có thể kiểm chứng từ nguồn
engine.
