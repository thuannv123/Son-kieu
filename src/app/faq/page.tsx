"use client";

import { useState } from "react";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQGroup {
  num: string;
  title: string;
  items: FAQItem[];
}

const FAQ_GROUPS: FAQGroup[] = [
  {
    num: "01",
    title: "Đặt vé & Thanh toán",
    items: [
      {
        question: "Tôi có thể đặt vé trước bao lâu?",
        answer:
          "Bạn có thể đặt vé trước tối đa 30 ngày so với ngày tham quan. Chúng tôi khuyến khích đặt sớm — đặc biệt vào các dịp lễ, cuối tuần và mùa cao điểm (tháng 6–8) — để đảm bảo suất tham gia. Đặt vé trực tuyến 24/7 tại trang /booking.",
      },
      {
        question: "Phương thức thanh toán nào được chấp nhận?",
        answer:
          "Chúng tôi chấp nhận thanh toán qua: chuyển khoản ngân hàng (Vietcombank, Techcombank, MB Bank), ví điện tử MoMo & ZaloPay, thẻ ATM nội địa và quốc tế (Visa / Mastercard), và thanh toán tiền mặt tại quầy. Xác nhận vé được gửi ngay qua email và SMS sau khi thanh toán thành công.",
      },
      {
        question: "Trẻ em có phải mua vé không?",
        answer:
          "Trẻ em dưới 5 tuổi được miễn phí hoàn toàn. Trẻ từ 5–12 tuổi được giảm 50% giá vé người lớn. Từ 13 tuổi trở lên áp dụng giá vé người lớn bình thường. Vui lòng mang theo giấy khai sinh hoặc hộ chiếu của trẻ khi đến check-in để được xác nhận ưu đãi.",
      },
      {
        question: "Chính sách hoàn/hủy vé như thế nào?",
        answer:
          "Hủy trước 24 giờ so với giờ tham quan: hoàn tiền 100%. Hủy trong vòng 24 giờ: hoàn 50%. Không hoàn tiền nếu hủy vào ngày tham quan hoặc không đến (no-show). Yêu cầu hoàn vé vui lòng gửi qua email hoặc liên hệ hotline. Thời gian xử lý hoàn tiền từ 3–7 ngày làm việc.",
      },
      {
        question: "Tôi có nhận được xác nhận đặt vé không?",
        answer:
          "Ngay sau khi thanh toán thành công, hệ thống sẽ tự động gửi email xác nhận kèm mã vé QR đến địa chỉ email bạn đăng ký. Ngoài ra, tin nhắn SMS xác nhận cũng được gửi đến số điện thoại. Vui lòng giữ mã QR để xuất trình khi check-in tại cổng.",
      },
    ],
  },
  {
    num: "02",
    title: "Hoạt động & Trải nghiệm",
    items: [
      {
        question: "Thời gian tốt nhất để tham quan là khi nào?",
        answer:
          "Thời gian lý tưởng nhất là từ tháng 3 đến tháng 8, khi thời tiết khô ráo, mát mẻ và các hoạt động ngoài trời đều diễn ra thuận lợi. Buổi sáng sớm (7:00–9:00) là thời điểm tuyệt vời để khám phá hang động khi nhiệt độ còn mát. Mùa mưa (tháng 9–11) vẫn có thể tham quan nhưng một số hoạt động có thể bị hạn chế do điều kiện thời tiết.",
      },
      {
        question: "Hoạt động nào phù hợp cho người cao tuổi?",
        answer:
          "Chúng tôi có nhiều hoạt động nhẹ nhàng phù hợp cho người cao tuổi và gia đình có trẻ nhỏ, bao gồm: tham quan vườn sinh thái, ngắm cảnh hồ thiên nhiên, trải nghiệm ẩm thực và văn hóa địa phương, đi bộ cung đường ngắn trong rừng. Một số hoạt động mạo hiểm như thám hiểm hang sâu yêu cầu sức khỏe tốt — nhân viên sẽ tư vấn trực tiếp khi đăng ký.",
      },
      {
        question: "Tôi cần mang theo những gì khi đến tham quan?",
        answer:
          "Khuyến nghị mang theo: giày thể thao hoặc sandal có quai hậu chắc chắn (không đi dép lê vào hang động), quần áo thoải mái và thấm hút mồ hôi, kem chống nắng và mũ, nước uống cá nhân (có thể mua tại khu resort), thuốc cá nhân nếu cần. Áo phao và mũ bảo hiểm được cung cấp miễn phí cho các hoạt động dưới nước và trong hang.",
      },
      {
        question: "Có hướng dẫn viên đi kèm không?",
        answer:
          "Tất cả các tour tham quan hang động và trải nghiệm thiên nhiên đều có hướng dẫn viên địa phương am hiểu địa hình đi kèm. Dịch vụ hướng dẫn bằng tiếng Việt là miễn phí; hướng dẫn viên tiếng Anh có thể được sắp xếp trước (phụ phí áp dụng). Nhóm tối thiểu 2 người mới xuất phát; cá nhân đặt riêng vui lòng liên hệ để sắp xếp.",
      },
    ],
  },
  {
    num: "03",
    title: "An toàn & Chính sách",
    items: [
      {
        question: "Khu du lịch có an toàn cho trẻ em không?",
        answer:
          "An toàn là ưu tiên hàng đầu của chúng tôi. Toàn bộ khu vực được trang bị hàng rào bảo vệ, biển báo và đèn chiếu sáng. Đội ngũ cứu hộ và sơ cứu trực 24/7. Trẻ em dưới 12 tuổi phải có người lớn đi kèm khi tham gia các hoạt động trong hang động và dưới nước. Áo phao bắt buộc cho trẻ dưới 10 tuổi tại khu vực hồ.",
      },
      {
        question: "Chính sách về thức ăn và đồ uống mang vào?",
        answer:
          "Khách tham quan được mang theo nước uống và đồ ăn nhẹ vào khu vực tham quan. Tuy nhiên, vì đây là khu sinh thái, chúng tôi đề nghị không mang thức ăn thừa hoặc đồ nhựa sử dụng một lần. Vui lòng sử dụng thùng rác đặt dọc theo các lối đi. Thức ăn nặng mùi không được phép mang vào hang động để bảo vệ hệ sinh thái tự nhiên.",
      },
      {
        question: "Có chính sách nào về nhiếp ảnh không?",
        answer:
          "Chụp ảnh cá nhân và gia đình được tự do tại tất cả khu vực. Chụp ảnh thương mại, quay phim chuyên nghiệp hoặc sử dụng flycam/drone cần xin phép trước và có thể phát sinh phụ phí. Nghiêm cấm sử dụng đèn flash mạnh trong hang động để bảo vệ các loài sinh vật đặc hữu. Chúng tôi khuyến khích chia sẻ ảnh lên mạng xã hội với hashtag #SonKieuEco.",
      },
      {
        question: "Khu du lịch có hỗ trợ người khuyết tật không?",
        answer:
          "Chúng tôi nỗ lực tạo điều kiện tốt nhất cho mọi đối tượng khách. Khu vực nhà hàng, khu nghỉ dưỡng và một số điểm tham quan có lối đi dành cho xe lăn. Tuy nhiên, địa hình hang động và rừng núi có độ dốc nhất định — vui lòng thông báo trước khi đặt vé để được tư vấn lộ trình phù hợp nhất.",
      },
    ],
  },
  {
    num: "04",
    title: "Đường đến & Tiện ích",
    items: [
      {
        question: "Có chỗ gửi xe không?",
        answer:
          "Có. Khu du lịch có bãi đỗ xe rộng rãi, có mái che, miễn phí cho khách tham quan trong ngày. Bãi đỗ xe ô tô, xe máy và xe đạp tách biệt. Bảo vệ trực 24/7. Xe khách từ 16 chỗ trở lên vui lòng thông báo trước để chúng tôi sắp xếp vị trí phù hợp.",
      },
      {
        question: "Từ trung tâm thành phố Đông Hà đến Sơn Kiều mất bao lâu?",
        answer:
          "Từ thành phố Đông Hà (Quảng Trị) đến Sơn Kiều khoảng 45–60 phút lái xe (khoảng 35 km) theo hướng Tây Nam, qua xã Trường Sơn. Lộ trình: QL1A → QL9 → đường vào Trường Sơn. Google Maps: tìm kiếm \"Khu Du Lịch Sinh Thái Sơn Kiều\". Chúng tôi có thể hỗ trợ đặt xe đưa đón từ trung tâm thành phố theo yêu cầu.",
      },
      {
        question: "Khu du lịch có wifi và điện thoại liên lạc không?",
        answer:
          "Khu nhà hàng và khu nghỉ dưỡng có Wifi miễn phí. Tín hiệu điện thoại trong hang động và một số khu vực rừng sâu có thể yếu — khuyến nghị tải offline map trước khi vào. Bộ đàm liên lạc được trang bị cho hướng dẫn viên. Trạm sạc điện thoại miễn phí tại khu nhà hàng và khu nghỉ ngơi.",
      },
    ],
  },
];

function AccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className={`overflow-hidden rounded-3xl transition-colors duration-200 ${
      isOpen ? "bg-white shadow-soft ring-1 ring-ink/[0.08]" : "bg-sand-50 ring-1 ring-ink/[0.04] hover:bg-sand-100"
    }`}>
      <button onClick={onToggle} aria-expanded={isOpen}
        className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left">
        <span className="font-display text-[18px] font-medium leading-snug text-ink">{item.question}</span>
        <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
          isOpen ? "rotate-45 bg-ink text-white" : "bg-white text-ink ring-1 ring-ink/10"
        }`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>

      <div className={`grid transition-all duration-300 ease-in-out ${
        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      }`}>
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-[15.5px] leading-[1.8] text-[#5A6762]">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQPage() {
  const [openKey, setOpenKey] = useState<string | null>(`${FAQ_GROUPS[0].title}-0`);
  const toggle = (key: string) => setOpenKey(prev => prev === key ? null : key);

  return (
    <main className="min-h-screen bg-white">

      <PageHero
        title="Câu hỏi thường gặp"
        eyebrow="Hỗ trợ"
        subtitle="Tổng hợp những câu hỏi phổ biến nhất từ khách tham quan. Không tìm thấy câu trả lời? Đội ngũ hỗ trợ sẵn sàng giúp bạn."
        crumbs={[{ label: "Hỏi đáp" }]}
        size="compact"
      />

      <section className="bg-white">
        <div className="ds-container-wide grid gap-12 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16">

          {/* Group nav */}
          <nav aria-label="Chủ đề" className="lg:sticky lg:top-28 lg:self-start">
            <p className="ds-eyebrow">Chủ đề</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {FAQ_GROUPS.map(group => (
                <li key={group.num}>
                  <a href={`#nhom-${group.num}`}
                    className="flex items-center gap-3 rounded-2xl px-4 py-3 text-[15px] font-semibold text-[#3B4A44] ring-1 ring-ink/[0.06] transition hover:bg-sand hover:text-ink">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-jade-50 text-[13px] font-bold text-jade">
                      {group.num}
                    </span>
                    {group.title}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 hidden rounded-3xl bg-sand-100 p-5 lg:block">
              <p className="text-[15px] font-semibold text-ink">Cần hỏi nhanh?</p>
              <p className="mt-1 text-[14px] text-[#6B7671]">Gọi hotline 08:00 – 17:00 mỗi ngày.</p>
              <a href="tel:+84374245367" className="ds-btn-primary mt-4 w-full">037 424 5367</a>
            </div>
          </nav>

          {/* Groups */}
          <div className="space-y-14">
            {FAQ_GROUPS.map(group => (
              <section key={group.title} id={`nhom-${group.num}`} className="scroll-mt-28">
                <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-ink/[0.07] pb-4">
                  <h2 className="font-display text-[clamp(1.5rem,2.6vw,2rem)] font-medium tracking-[-0.02em] text-ink">{group.title}</h2>
                  <span className="text-[14px] text-[#6B7671]">{group.items.length} câu hỏi</span>
                </div>
                <div className="space-y-3">
                  {group.items.map((item, idx) => {
                    const key = `${group.title}-${idx}`;
                    return (
                      <AccordionItem key={key} item={item}
                        isOpen={openKey === key} onToggle={() => toggle(key)} />
                    );
                  })}
                </div>
              </section>
            ))}

            {/* CTA */}
            <div className="flex flex-col items-center justify-between gap-6 rounded-[32px] bg-ink px-8 py-10 text-center md:flex-row md:text-left">
              <div>
                <h3 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-medium tracking-[-0.02em] text-white">Không tìm thấy câu trả lời?</h3>
                <p className="mt-2 text-[15.5px] text-white/70">Đội ngũ chăm sóc khách hàng sẵn sàng hỗ trợ bạn.</p>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <a href="tel:+84374245367" className="ds-btn-primary px-6 py-3.5">Gọi 037 424 5367</a>
                <Link href="/contact" className="ds-btn-outline-white px-6 py-3.5">Gửi tin nhắn</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
