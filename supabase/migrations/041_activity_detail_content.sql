-- 041: Nội dung chi tiết cho từng trải nghiệm (cột activities.content, định dạng Markdown)
-- Chỉ dùng thông tin đã có trong hệ thống: giá, thời lượng, sức chứa mỗi suất, điểm nổi bật,
-- lưu ý an toàn, giá vé trẻ em và các dịch vụ không bao gồm (từ mô tả hiện tại).
-- Chạy lại nhiều lần vẫn an toàn (ghi đè nội dung theo slug).

UPDATE activities SET content = $c$
## Trải nghiệm này có gì?

Đây là gói vé chính của Khu Du Lịch Sinh Thái Sơn Kiều, phù hợp cho lần đầu ghé thăm. Với một vé, bạn được tự do tham quan toàn khu, dừng chân ở các điểm check-in đẹp nhất và tắm suối thiên nhiên mát lành giữa rừng núi Trường Sơn.

- **Tắm suối thiên nhiên**: dòng suối trong xanh, mát quanh năm giữa rừng.
- **Check-in cảnh đẹp**: cầu gỗ, cầu lưới, chòi nghỉ và những góc núi đá vôi soi bóng mặt nước.
- **Tham quan toàn khu**: tự do dạo quanh khu du lịch theo nhịp của riêng bạn.

## Thông tin nhanh

- **Thời gian gợi ý**: khoảng 4 giờ
- **Giờ mở cửa**: 08:00 – 17:00 tất cả các ngày
- **Giá vé người lớn (trên 1m4)**: 75.000đ mỗi khách
- **Trẻ em từ 1m đến 1m4**: 50.000đ mỗi vé
- **Trẻ em dưới 1m**: miễn phí
- **Số khách tối đa mỗi suất**: 30 người

## Giá vé đã bao gồm

- Vào cổng và tham quan toàn khu du lịch
- Tắm suối tại khu vực cho phép
- Check-in tại các điểm cảnh quan trong khu

## Chưa bao gồm

- Dịch vụ chèo thuyền kayak
- Ăn uống (xem thực đơn tại /dining)
- Các trải nghiệm có vé riêng như tour hang động, xe điện tham quan

## Gợi ý lịch trình nửa ngày

- **08:00**: Đến nơi, quét vé QR ở cổng, dạo một vòng chụp ảnh khi nắng còn dịu.
- **09:30**: Xuống suối tắm, nghỉ ngơi dưới tán rừng.
- **11:30**: Ăn trưa đồ nướng than hoa tại khu du lịch.
- **13:00**: Thư giãn, chụp thêm ảnh rồi ra về hoặc tiếp tục tour hang động.

## Phù hợp với ai?

- Gia đình có trẻ nhỏ (trẻ dưới 1m được miễn phí vé)
- Nhóm bạn muốn đi chơi trong ngày, chụp ảnh, tắm suối
- Đoàn công ty, học sinh muốn hoạt động ngoài trời nhẹ nhàng

## Nên mang theo

- Đồ bơi, khăn tắm và một bộ quần áo khô để thay
- Dép hoặc sandal có đế chống trượt
- Kem chống nắng, mũ rộng vành
- Túi chống nước cho điện thoại

## Kết hợp với

Muốn trọn vẹn hơn, bạn có thể đặt thêm **Tham Quan 3 Hang Động** để khám phá thạch nhũ, hoặc **Xe Điện Tham Quan** nếu đi cùng ông bà, trẻ nhỏ. Xem bảng giá đầy đủ tại /pricing
$c$, updated_at = now()
WHERE slug = 'combo-tham-quan-tam-suoi';


UPDATE activities SET content = $c$
## Trải nghiệm này có gì?

Tour đưa bạn đi qua **3 hang động liên tiếp** trong khu du lịch, vùng đất mang tên Sơn Kiều — ghép từ hang Sơn Bồi và suối Kiều. Bên trong là thạch nhũ nguyên sơ nhiều hình thù, vòm đá rộng và lối đi gỗ dẫn sâu vào lòng núi. Hướng dẫn viên đồng hành suốt hành trình, giới thiệu về sự hình thành của thạch nhũ và câu chuyện của vùng đất Trường Sơn.

- **3 hang động liên tiếp** trong một lần tham quan
- **Thạch nhũ nguyên sơ** với nhiều tầng lớp, màu sắc
- **Hướng dẫn viên đồng hành** trong suốt tour

## Thông tin nhanh

- **Thời lượng**: khoảng 2 giờ
- **Mức độ vận động**: trung bình, có đoạn lên xuống bậc
- **Giá vé**: 100.000đ mỗi khách
- **Số khách tối đa mỗi suất**: 50 người
- **Giờ mở cửa khu du lịch**: 08:00 – 17:00 tất cả các ngày

Đây là dịch vụ đặc biệt, nên **đặt vé trước** để giữ suất tham quan, nhất là vào cuối tuần và dịp lễ.

## Hành trình (tham khảo)

- **Tập trung**: gặp hướng dẫn viên tại điểm xuất phát, nghe phổ biến lưu ý an toàn.
- **Đường vào hang**: đi bộ theo lối mòn dưới tán rừng tới cửa hang.
- **Khám phá 3 hang**: đi theo lối đi trong hang, dừng lại ở các điểm thạch nhũ đẹp để ngắm và chụp ảnh.
- **Kết thúc**: quay về khu trung tâm, nghỉ ngơi hoặc tiếp tục các hoạt động khác.

## Phù hợp với ai?

- Người yêu khám phá, thích tìm hiểu thiên nhiên và địa chất
- Gia đình có trẻ lớn, nhóm bạn, đoàn học sinh
- Người có sức khỏe bình thường, đi bộ được khoảng 2 giờ

Người có bệnh tim mạch, huyết áp hoặc sợ không gian kín nên cân nhắc và hỏi ý kiến hướng dẫn viên trước khi tham gia.

## Nên mang theo

- Giày đế bằng, chống trượt (không đi dép lê hay giày cao gót)
- Quần áo gọn gàng, dễ vận động
- Một chai nước nhỏ
- Điện thoại sạc đầy để chụp ảnh (bật chế độ chụp đêm, không dùng đèn flash gần thạch nhũ)

## Kết hợp với

Sau tour hang, bạn có thể tắm suối và tham quan toàn khu với **Combo Tham Quan, Check-in, Tắm Suối**, rồi ăn trưa đồ nướng than hoa. Xem thêm kinh nghiệm tại /blog
$c$, updated_at = now()
WHERE slug = 'tham-quan-3-hang-dong';


UPDATE activities SET content = $c$
## Trải nghiệm này có gì?

Xe điện đưa bạn đi một vòng quanh toàn bộ khu du lịch Sơn Kiều, ngắm núi đá vôi, suối xanh và rừng già mà không phải đi bộ nhiều. Đây là cách nhẹ nhàng nhất để nắm được toàn cảnh khu du lịch trước khi chọn chỗ dừng chân.

- **Tiện lợi, nhanh chóng**: khoảng 30 phút là đi hết một vòng
- **Phù hợp mọi lứa tuổi**: đặc biệt khi đi cùng ông bà, trẻ nhỏ
- **Tham quan toàn khu**: thấy được các điểm cảnh quan chính

## Thông tin nhanh

- **Thời lượng**: khoảng 30 phút
- **Giá vé**: 20.000đ mỗi khách
- **Số khách tối đa mỗi suất**: 20 người
- **Giờ mở cửa khu du lịch**: 08:00 – 17:00 tất cả các ngày

## Phù hợp với ai?

- Người lớn tuổi, người ngại đi bộ xa
- Gia đình có trẻ nhỏ
- Khách lần đầu đến muốn xem tổng quan trước khi chọn hoạt động
- Những ngày trời nắng gắt hoặc se lạnh

## Gợi ý sử dụng

- Đi xe điện **ngay khi vừa đến** để biết các điểm nên ghé, sau đó mới chọn chỗ tắm suối hay chụp ảnh.
- Nếu đi cùng ông bà, kết hợp xe điện với nghỉ ngơi ở khu chòi ven suối và ăn trưa tại khu du lịch.

## Lưu ý khi đi xe

- Ngồi đúng chỗ quy định, thắt dây an toàn nếu có
- Không thò tay chân ra ngoài khi xe đang chạy
- Trẻ em ngồi cùng người lớn
- Làm theo hướng dẫn của tài xế

## Kết hợp với

Xe điện thường được đặt cùng **Combo Tham Quan, Check-in, Tắm Suối**. Xem các gói combo tiết kiệm tại /pricing
$c$, updated_at = now()
WHERE slug = 'xe-dien-tham-quan';
