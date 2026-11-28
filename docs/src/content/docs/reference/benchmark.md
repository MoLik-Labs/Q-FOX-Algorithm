---
title: Bảng benchmark
description: Số liệu benchmark đầy đủ của Q-FOX — 11 phương pháp, 20 cú trộn, 4 metric.
---

Benchmark Q-FOX giải **11 phương pháp** trên cùng một tập **20 cú trộn** (seed cố định,
độ dài 25 động tác). Mọi giải được **kiểm chứng** bằng cách áp dụng lại lên khối trộn
trước khi tin số htm.

## Kết quả tổng

| Phương pháp | Giải | HTM | QTM | STM | ETM |
| --- | --- | --- | --- | --- | --- |
| Q-FOX | 20/20 | 31.85 | 40.05 | 31.85 | 31.85 |
| Q-FOX flow | 20/20 | 31.85 | — | — | — |
| Q-FOX easy | 20/20 | 39.45 | — | — | — |
| Q-FOX medium | 20/20 | 39.65 | — | — | — |
| Q-FOX tiny | 20/20 | 39.65 | — | — | — |
| Q-FOX low | 20/20 | 39.65 | — | — | — |
| Roux | 20/20 | 42.55 | — | — | — |
| CFOP | 20/20 | 50.30 | — | — | — |
| Petrus | 20/20 | 50.40 | — | — | — |
| ZZ | 20/20 | 58.10 | — | — | — |
| LBL (beginner) | 20/20 | 75.55 | — | — | — |

## Metric

- **HTM** (half-turn metric) — mỗi xoay mặt tính 1 (xoay 180° cũng tính 1). Metric mặc
  định của benchmark.
- **QTM** (quarter-turn metric) — xoay 90° tính 1, xoay 180° tính 2.
- **STM** (slice-turn metric) — mỗi động tác (kể cả slice) tính 1.
- **ETM** (edge-turn metric) — xoay slice tính 2, xoay mặt tính 1.

## Chi tiết Q-FOX (bậc thầy)

Giải Q-FOX tinh hoa gồm các giai đoạn, mỗi giai đoạn được engine chứng minh tối ưu:

| Giai đoạn | HTM trung bình |
| --- | --- |
| b223 (khối 2x2x3) | ~9.15 |
| b123 (khối 1x2x3) | ~9.50 |
| ll (lớp cuối, sách tra) | ~12.35 |
| auf (căn AUF) | ~0.85 |
| **Tổng** | **~31.85** |

Khai màn (b223 + b123) ~18.65 htm, lớp cuối ~12.35 htm (trong đó ~0.85 htm để căn AUF).

## Cách chạy benchmark

```bash
# tất cả phương pháp, 20 cú trộn
python3 scripts/bench.py --all --scrambles 20

# một vài phương pháp
python3 scripts/bench.py --methods "Q-FOX,CFOP,Roux" --scrambles 50

# chi tiết từng giai đoạn
python3 scripts/bench.py --all --scrambles 10 --stages
```

Kết quả được ghi vào `results/benchmark.json`.

## Lưu ý

- Mọi phương pháp giải **20/20** — không có phương pháp nào thất bại trên tập trộn này.
- Số htm là **trung bình**, không phải giá trị cố định — mỗi cú trộn khác nhau.
- Benchmark chạy trên engine C đã tối ưu; thời gian giải mỗi cú trộn ~12ms.
