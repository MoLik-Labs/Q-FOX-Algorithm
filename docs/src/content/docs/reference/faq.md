---
title: Câu hỏi thường gặp
description: Những câu hỏi thường gặp về Q-FOX — phương pháp, cấp độ, engine, và luyện tập.
---

## Phương pháp & cấp độ

### Q-FOX khác CFOP/Roux thế nào?

Q-FOX dùng **khai màn 2x2x3 + 1x2x3** (che hết F2L) rồi **lớp cuối một bước bằng sách
tra**. CFOP/Roux/ZZ phải nhớ nhiều thuật toán (OLL/PLL, LSE, EOLine) và có các tầng giải
trung gian. Q-FOX thay thế việc nhớ bằng sách tra optimal, nên nhanh hơn và ít công thức
nhớ hơn.

### Cần nhớ bao nhiêu công thức?

Phụ thuộc cấp độ: Essence/Flow **0–50**, Easy **<140**, Medium/Tiny **<100**, Low **<80**.
Xem [Cấp độ](/guides/levels/). Essence và Flow không cần nhớ thuật toán giải — chỉ nhận
dạng và tra sách.

### Có phải học từng cấp một không?

Không bắt buộc nếu bạn đã biết rubik. Nhưng **không nên nhảy cấp** nếu chưa thuộc công
thức của cấp dưới — nhận không ra thì không thuộc được, thuộc không thuộc thì không giải
được.

### Q-FOX có phù hợp người mới không?

Có. Essence là cấp dành cho người mới hoàn toàn — không cần nhớ thuật toán, chỉ nhận
dạng và tra sách. Xem [Làm quen](/guides/getting-started/).

## Engine & số liệu

### Các thuật toán có đáng tin không?

**Có.** Mọi thuật toán đều do engine C tạo ra, và được **kiểm chứng lại** trước khi xuất
bản: áp dụng lời giải, đối chiếu với mục tiêu. Sách tra lớp cuối là **quét hoàn chỉnh
với prune admissible**, nên độ dài ghi lại là **tối ưu có chứng minh**. Xem
[Ký hiệu & engine](/reference/notation-engine/).

### Sách tra lớp cuối phủ bao nhiêu?

Quét tới **độ sâu 14**, phủ **77.1%** (47988/62208) các phần tử lớp cuối. Mỗi phần tử
đã quét tới có lời giải tối ưu có chứng minh.

### 31.85 htm là gì?

Là **trung bình htm** (half-turn metric) của Q-FOX tinh hoa trên 20 cú trộn benchmark.
htm tính mỗi xoay mặt là 1. Xem [Bảng benchmark](/reference/benchmark/).

### Tại sao Q-FOX nhanh hơn phương pháp khác?

- **Khai màn optimal** — mỗi khối (2x2x3, 1x2x3) được engine chứng minh ngắn nhất.
- **Lớp cuối optimal** — sách tra trả lời thay vì nhớ OLL/PLL đầy đủ.
- **Không nhớ thuật toán giải** (ở Essence/Flow) — chỉ nhận dạng và tra sách.

## Luyện tập

### Mỗi ngày luyện bao lâu?

**15–30 phút** mỗi ngày là đủ tiến. Luyện quá dài dễ chán và sa sút. Đi đều, không
gián đoạn.

### Làm thế nào để tiến nhanh?

Đi đúng **3 bước**: nhận dạng → thuộc → thực chiến. Luyện nhận dạng mỗi ngày, thuộc theo
cụm, rồi luyện khung thời gian. Tập trung vào **bài yếu** — bài hay sai sẽ được đưa lên
đầu. Xem [Luyện tập](/guides/training/).

### Tiến trình luyện lưu ở đâu?

Chỉ lưu trong **trình duyệt** (localStorage). Nếu muốn giữ lâu, hãy **xuất** từ mục Bài
luyện (PDF/PNG) hoặc ghi chép bảng kỷ lục.

## Khối rubik

### Nên dùng khối nào?

Khuyên **MoYu RS3M** hoặc tương đương — xoay trơn, giá rẻ, tiêu chuẩn cho người học.

### Có cần khối đặc biệt không?

Không. Bất kỳ khối 3x3 tiêu chuẩn nào cũng dùng được. Q-FOX chỉ cần bạn có khối để
luyện.

## Còn câu hỏi khác?

Xem [Hướng dẫn](/guides/getting-started/) để bắt đầu, hoặc tra [Tham chiếu](/) các trang
để tìm thông tin cụ thể. Mọi số liệu đều có thể kiểm chứng từ nguồn engine.
