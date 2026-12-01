-- 040: Thư viện ảnh Sơn Kiều
-- 1. Thay chú thích tên-file bằng chú thích tiếng Việt cho 8 ảnh hiện có
-- 2. Thêm 10 ảnh thật đã có trên Storage (toàn cảnh, hang, suối, xe điện, ẩm thực)
-- 3. Sắp xếp lại thứ tự để các chủ đề xen kẽ trong tab "Tất cả"
-- Chạy lại nhiều lần vẫn an toàn (không tạo ảnh trùng).

-- ── 1. Chú thích + thứ tự cho ảnh hiện có ─────────────────────────────
UPDATE gallery_photos SET label = 'Vách đá vôi soi bóng hồ xanh ngọc',     sublabel = 'Hồ & Suối', category = 'lake',   sort_order = 5
WHERE src LIKE '%/gallery/1777237765399-seiggm8ls1f.jpg';

UPDATE gallery_photos SET label = 'Tắm suối và chèo kayak giữa dòng nước xanh', sublabel = 'Hồ & Suối', category = 'lake', sort_order = 8
WHERE src LIKE '%/gallery/1777237778718-edezb304my4.jpg';

UPDATE gallery_photos SET label = 'Thạch nhũ nhiều tầng trong lòng hang',   sublabel = 'Hang động', category = 'cave',   sort_order = 2
WHERE src LIKE '%/gallery/1777237786312-qgx7bunn4fn.jpg';

UPDATE gallery_photos SET label = 'Lối vào hang Sơn Bồi giữa rừng cây',     sublabel = 'Tham quan', category = 'tour',   sort_order = 6
WHERE src LIKE '%/gallery/1777237798727-cjwu2plyr56.jpg';

UPDATE gallery_photos SET label = 'Chòi nghỉ và bãi đá ven suối nhìn từ trên cao', sublabel = 'Khu nghỉ', category = 'resort', sort_order = 10
WHERE src LIKE '%/gallery/1784168308326-4rbdh86xszm.jpg';

UPDATE gallery_photos SET label = 'Cưỡi ngựa dạo quanh khu du lịch',        sublabel = 'Tham quan', category = 'tour',   sort_order = 15
WHERE src LIKE '%/gallery/1784168344294-n504ou97uha.jpg';

UPDATE gallery_photos SET label = 'Dòng suối uốn quanh rừng xanh',          sublabel = 'Hồ & Suối', category = 'lake',   sort_order = 13
WHERE src LIKE '%/gallery/1784168360815-tnhh8pz8c6.jpg';

UPDATE gallery_photos SET label = 'Đoàn khách theo bậc đá lên hang',        sublabel = 'Tham quan', category = 'tour',   sort_order = 12
WHERE src LIKE '%/gallery/1784168375327-0jdbt0bwaghl.jpg';

-- ── 2. Ảnh mới (bỏ qua nếu đã tồn tại) ──────────────────────────────
INSERT INTO gallery_photos (src, label, sublabel, category, sort_order)
SELECT v.src, v.label, v.sublabel, v.category, v.sort_order
FROM (VALUES
  ('https://ortoyhoexbattwdogatq.supabase.co/storage/v1/object/public/media/hero/1784017531610-wvnstaloy5n.jpg',
   'Toàn cảnh Khu Du Lịch Sơn Kiều từ trên cao', 'Khu nghỉ', 'resort', 1),
  ('https://ortoyhoexbattwdogatq.supabase.co/storage/v1/object/public/media/settings/1784017543925-wjsdrcalaz.jpg',
   'Cầu lưới và thuyền kayak trên suối Kiều', 'Hồ & Suối', 'lake', 3),
  ('https://ortoyhoexbattwdogatq.supabase.co/storage/v1/object/public/media/dishes/1777216144032-ty75ody2oa.jpg',
   'Mẹt đồ nướng Combo Đặc Biệt', 'Ẩm thực', 'food', 4),
  ('https://ortoyhoexbattwdogatq.supabase.co/storage/v1/object/public/media/activities/1777215571467-jzpkshd0ad.jpg',
   'Lối đi gỗ được chiếu sáng trong hang', 'Hang động', 'cave', 7),
  ('https://ortoyhoexbattwdogatq.supabase.co/storage/v1/object/public/media/dishes/1777216906993-h5osp8ecwwo.webp',
   'Gà đồi nướng than hoa', 'Ẩm thực', 'food', 9),
  ('https://ortoyhoexbattwdogatq.supabase.co/storage/v1/object/public/media/activities/1777230729293-o9o5mv26jla.jpg',
   'Xe điện đưa khách tham quan toàn khu', 'Tham quan', 'tour', 11),
  ('https://ortoyhoexbattwdogatq.supabase.co/storage/v1/object/public/media/dishes/1777216376420-j36bklsbt1b.jpg',
   'Combo Lớn: gà, bò lá lốt, cá lóc, thịt xiên', 'Ẩm thực', 'food', 14),
  ('https://ortoyhoexbattwdogatq.supabase.co/storage/v1/object/public/media/dishes/1777217089176-y4rux4ell8q.png',
   'Cá lóc nướng ăn kèm rau sống', 'Ẩm thực', 'food', 16),
  ('https://ortoyhoexbattwdogatq.supabase.co/storage/v1/object/public/media/dishes/1777216560703-olp1piwr97f.jpg',
   'Thịt heo bản nuôi thả rừng', 'Ẩm thực', 'food', 17),
  ('https://ortoyhoexbattwdogatq.supabase.co/storage/v1/object/public/media/dishes/1777217322277-2td0vmwf6h6.jpg',
   'Cơm nếp than tím', 'Ẩm thực', 'food', 18)
) AS v(src, label, sublabel, category, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM gallery_photos g WHERE g.src = v.src);
