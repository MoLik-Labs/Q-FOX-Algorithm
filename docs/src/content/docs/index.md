---
title: Q-FOX Algorithm
description: Tài liệu hoàn chỉnh về phương pháp giải rubik 3x3 — engine C kiểm chứng, 5 cấp độ, sách tra lớp cuối optimal.
---

import Hero from '../components/Hero.astro';

<Hero />

## Đây là gì

**Q-FOX Algorithm** là một phòng học thuật toán giải rubik 3x3 dành cho người học. Mọi
thuật toán trên đây đều do một **engine giải viết từ đầu bằng C** tạo ra, được chạy lại
đối chiếu với mục tiêu, rồi xuất bản thành dữ liệu. Không có thuật toán nào được sao
chép từ nơi khác — mọi con số đều có thể kiểm chứng lại từ nguồn.

- **196 thuật toán** lớp cuối, trên nhiều họ (OLL, PLL, CMLL, ELL, COLL, …), mỗi bài có
  nhận dạng, cụm động tác và ghi nhớ.
- **5 cấp độ** từ newbie đến bậc thầy, mỗi cấp có chương học riêng và số lượng công thức
  cần nhớ được giới hạn rõ ràng.
- **Sách tra lớp cuối** quét tới độ sâu 14, phủ 77.1% các phần tử lớp cuối, với lời giải
  **tối ưu có chứng minh** cho mỗi phần tử đã quét tới.
- **11 phương pháp** hoàn chỉnh (CFOP, Roux, ZZ, Petrus, LBL, và 6 biến thể Q-FOX) được
  benchmark trên 20 cú trộn mỗi phương pháp — Q-FOX tinh hoa đạt **31.85 htm**.

## Bắt đầu

- **[Hướng dẫn — làm quen](/guides/getting-started/)** — cách đọc tài liệu và bắt đầu học.
- **[Cấp độ](/guides/levels/)** — 5 cấp độ và công thức mỗi cấp cần nhớ.
- **[Phương pháp Q-FOX](/guides/qfox-method/)** — khai màn 2x2x3 + 1x2x3 rồi lớp cuối một bước.

## Tham chiếu

- **[Các phương pháp](/reference/methods/)** — so sánh 11 phương pháp, số htm thực tế.
- **[Ký hiệu & engine](/reference/notation-engine/)** — ký hiệu động tác và cơ chế engine C.
- **[Bảng benchmark](/reference/benchmark/)** — số liệu benchmark đầy đủ.
- **[Câu hỏi thường gặp](/reference/faq/)**.

## Nguyên tắc

Q-FOX **dành cho người, không phải cho máy**. Mọi lựa chọn — từ số công thức cần nhớ
tối thiểu ở mỗi cấp, đến cách chia lớp cuối — đều ưu tiên **gánh nặng nhận dạng mà người
học phải mang** và tốc độ giải thực tế, không phải tối ưu máy thuần túy.
