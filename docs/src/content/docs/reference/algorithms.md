---
title: Thuật toán
description: 196 thuật toán lớp cuối của Q-FOX — các họ, nhận dạng, và cách tra sách.
---

Q-FOX xuất bản **196 thuật toán** lớp cuối, mỗi bài có **nhận dạng, cụm động tác, và
ghi nhớ**. Mọi thuật toán đều do engine C tạo ra và kiểm chứng — không có bài nào được
sao chép từ nơi khác.

## Các họ bài

Mỗi họ bài giải một **mục tiêu cụ thể** của lớp cuối:

| Họ | Giải điều gì | Số bài |
| --- | --- | --- |
| **OLL** | Hướng tất cả 8 mảnh lớp cuối (orient the last layer) | 57 |
| **PLL** | Xếp tất cả 8 mảnh lớp cuối về đúng chỗ (permute the last layer) | 21 |
| **CMLL** | Xếp 4 góc và hướng 4 cạnh lớp cuối (corners + edge orientation) | 42 |
| **COLL** | Bộ gọn của CMLL — 4 góc đã đúng, hướng cạnh | 42 |
| **ELL** | Xếp và hướng các cạnh lớp cuối (edges only, corners solved) | 29 |

## Cách mỗi bài được tạo

Mỗi bài là một **trạng thái lớp cuối cụ thể**. Engine:

1. Xây khối trạng thái từ bài (bằng tọa độ — hoán vị + hướng các mảnh lớp cuối).
2. Với trạng thái đó, **tra sách lớp cuối** để lấy lời giải **tối ưu có chứng minh**.
3. Kiểm chứng lại: áp dụng lời giải lên trạng thái, đối chiếu với mục tiêu.
4. Xuất bản thành dữ liệu — nhận dạng (hình), cụm động tác, ghi nhớ.

Vì lời giải từ sách tra là **tối ưu có chứng minh**, bạn có thể tin mỗi bài là ngắn nhất
có thể — không cần nghi ngờ độ dài.

## Nhận dạng

Mỗi bài có **hình nhận dạng** — cách nhìn khối để gọi tên bài. Nhận dạng là bước đầu và
quyết định tốc độ: nhận không ra thì không giải được. Luyện nhận dạng bằng chế độ *Nhận
nhanh* (chỉ có hình, không có câu hỏi).

## Cụm động tác

Mỗi bài được chia thành **cụm** động tác để thuộc. Học theo cụm, không thuộc từng chữ —
nhớ lâu hơn và áp dụng nhanh hơn. Cụm động tác là chuỗi xoay mặt ngắn, thường 3–5 động
tác.

## Ghi nhớ

Mỗi bài có phần **ghi nhớ** — cách gợi nhớ nhanh để áp dụng đúng bài khi nhận ra. Ghi
nhớ thường là một cụm động tác đặc trưng hoặc một quy tắc nhận dạng.

## Số bài cần học

Không phải học tất cả 196 bài. Số bài cần học **phụ thuộc cấp độ**:

- **Essence / Flow** — không cần nhớ (sách tra trả lời lớp cuối).
- **Easy** — nhớ OLL + PLL cơ bản (< 140 công thức).
- **Medium / Tiny** — nhớ CMLL/COLL + PLL (< 100).
- **Low** — nhớ CMLL, sách tra phần còn lại (< 80).

Xem [Cấp độ](/guides/levels/) để biết chính xác số công thức mỗi cấp.

## Làm thế nào để tra

Trên trang app, mở **Sách thuật toán**, tìm bài theo tên hoặc ký hiệu (ví dụ `sune`,
`R U R'`, `z-perm`). Mỗi bài có hình nhận dạng, cụm động tác, và ghi nhớ. Bạn có thể
xuất toàn bộ sách thành **PDF** hoặc **PNG** để in ra học offline.

Chi tiết phương pháp: [Phương pháp Q-FOX](/guides/qfox-method/). Engine tạo bài:
[Ký hiệu & engine](/reference/notation-engine/).
