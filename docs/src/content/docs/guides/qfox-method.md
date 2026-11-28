---
title: Phương pháp Q-FOX
description: Khai màn 2x2x3 + 1x2x3 rồi lớp cuối một bước optimal — cốt lõi của Q-FOX.
---

Phương pháp Q-FOX tinh hoa gồm **một khai màn** và **một bước lớp cuối**. Không có tầng
giải trung gian nào cần nhớ — mọi thứ còn lại được sách tra lớp cuối trả lời.

## Cấu trúc giải

```
Khai màn (2 khối)          Lớp cuối (1 bước)
─────────────────        ─────────────────
b223: khối 2x2x3           ll: toàn bộ lớp cuối
b123: khối 1x2x3 đối diện   → sách tra optimal
```

### Bước 1 — Khai màn: hai khối

Q-FOX khai màn bằng hai khối đối diện, phủ đủ **12 mảnh F2L** (các mảnh lớp cuối trừ 8
mảnh lớp trên cùng):

1. **b223** — khối **2x2x3** trên các cạnh và góc cụ thể (DR, FR, DF, BR, DB và hai góc
   DRF, DRB). Đây là khối Petrus đầu tiên.
2. **b123** — khối **1x2x3** đối diện, phủ nốt các mảnh F2L còn lại (các cạnh FL, DL, BL
   và góc DLF, DLB).

Hai khối này **che hết F2L**, tức là sau khai màn, chỉ còn lại lớp trên cùng (U layer) chưa
giải. Mỗi khối được giải bằng IDA* (thuật toán tìm kiếm sâu có heuristic) của engine, nên
độ dài khai màn là **tối ưu có chứng minh**: trung bình **18.65 htm** cho cả hai khối
(b223 ~9.15 + b123 ~9.50).

### Bước 2 — Lớp cuối: một bước optimal

Sau khai màn, chỉ còn lớp trên cùng chưa giải. Q-FOX trả lời bước này bằng **sách tra lớp
cuối**: một bảng chứa lời giải **tối ưu có chứng minh** cho từng trạng thái lớp cuối.

- Sách quét tới **độ sâu 14**, phủ **77.1%** (47988/62208) các phần tử lớp cuối.
- Mỗi phần tử đã quét tới có **một lời giải ngắn nhất được chứng minh** — bạn không cần
  nhớ thuật toán, chỉ cần tra và áp dụng.
- Với sách, bước lớp cuối trung bình **~12.35 htm** (trong đó có ~0.85 htm để căn AUF).

Tổng: khai màn 18.65 + lớp cuối 12.35 ≈ **31 htm**. Thực tế benchmark là **31.85 htm**.

## Tại sao Q-FOX nhanh

- **Không nhớ thuật toán giải** (ở cấp Essence/Flow) — chỉ nhận dạng và tra sách.
- **Khai màn optimal** — mỗi khối được engine chứng minh là ngắn nhất.
- **Lớp cuối optimal** — sách tra thay thế việc nhớ OLL/PLL đầy đủ.

## Các biến thể (cấp độ)

Cơ chế giải giữ nguyên, chỉ **cách chia lớp cuối và số công thức cần nhớ** thay đổi theo
cấp độ. Xem [Cấp độ](/guides/levels/) để so sánh:

- Essence/Flow — lớp cuối **một bước** bằng sách (nhớ 0 hoặc bộ PLL nhỏ).
- Easy — OLL rồi PLL (nhớ <140).
- Medium/Tiny — CMLL rồi PLL (nhớ <100).
- Low — CMLL rồi sách tra phần còn lại (nhớ <80).

## Nguyên tắc "dành cho người"

Q-FOX **ưu tiên gánh nặng nhận dạng của người học**, không phải tối ưu máy thuần túy.
Việc chia lớp cuối theo cấp độ, giới hạn số công thức, và dùng sách tra thay thế việc
nhớ — tất cả đều nhằm giảm tải cho trí nhớ và tăng tốc độ giải thực tế. Engine tối ưu
các bước, nhưng **người học chỉ phải mang gánh nặng vừa phải**.

Tiếp theo: [Luyện tập](/guides/training/).
