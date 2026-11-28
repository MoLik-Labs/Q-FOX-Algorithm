---
title: Các phương pháp
description: So sánh 11 phương pháp giải rubik 3x3 được benchmark trên Q-FOX — số htm thực tế.
---

Q-FOX benchmark **11 phương pháp** giải rubik 3x3 trên cùng một tập 20 cú trộn. Mọi
giải được **kiểm chứng** bằng cách áp dụng lại lên khối trộn trước khi tin số htm. Dưới
đây là số liệu trung bình (htm — half-turn metric, mỗi xoay mặt tính 1).

## Bảng so sánh

| Phương pháp | Giải | htm trung bình |
| --- | --- | --- |
| **Q-FOX** | 20/20 | **31.85** |
| **Q-FOX flow** | 20/20 | 31.85 |
| **Roux** | 20/20 | 42.55 |
| **Q-FOX easy** | 20/20 | 39.45 |
| **Q-FOX medium** | 20/20 | 39.65 |
| **Q-FOX tiny** | 20/20 | 39.65 |
| **Q-FOX low** | 20/20 | 39.65 |
| **CFOP** | 20/20 | 50.30 |
| **Petrus** | 20/20 | 50.40 |
| **ZZ** | 20/20 | 58.10 |
| **LBL (beginner)** | 20/20 | 75.55 |

> Số liệu từ benchmark engine C, 20 cú trộn mỗi phương pháp. htm = half-turn metric.

## Q-FOX và các biến thể

Q-FOX có 6 biến thể (cấp độ), tất cả dùng cùng khai màn 2x2x3 + 1x2x3, chỉ khác cách chia
lớp cuối và số công thức cần nhớ:

- **Q-FOX / Q-FOX flow** — nhanh nhất, 31.85 htm. Lớp cuối một bước bằng sách.
- **Q-FOX easy / medium / tiny / low** — 39.45–39.65 htm. Lớp cuối chia thành 2 bước,
  yêu cầu nhớ công thức (giới hạn theo cấp độ).

## Các phương pháp khác

- **Roux** (42.55 htm) — khối + khối đối diện, rồi LSE. Tối ưu máy, nhưng cần nhận dạng
  khối và kỹ thuật slice.
- **CFOP** (50.30 htm) — F2L + OLL + PLL. Phổ biến nhất, nhưng cần nhớ nhiều thuật toán.
- **Petrus** (50.40 htm) — khối 2x2x3, mở rộng, rồi lớp cuối. Tốt cho người mới.
- **ZZ** (58.10 htm) — EOLine, sau đó F2L 1-look. Nhịp độ đều, nhưng khai màn phức tạp.
- **LBL** (75.55 htm) — lớp từng lớp. Phương pháp beginner, dễ học nhưng chậm.

## Tại sao Q-FOX đứng đầu

Q-FOX đạt htm thấp nhất vì **khai màn optimal** (mỗi khối được engine chứng minh ngắn nhất)
và **lớp cuối trả lời bằng sách tra optimal** — không cần nhớ OLL/PLL đầy đủ. Các phương
pháp khác phải nhớ nhiều thuật toán hoặc dùng kỹ thuật phức tạp, nên htm cao hơn.

Chi tiết số liệu: [Bảng benchmark](/reference/benchmark/). Ký hiệu động tác:
[Ký hiệu & engine](/reference/notation-engine/).
