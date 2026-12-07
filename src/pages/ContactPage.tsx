import React from 'react';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  UserRound,
  Users,
} from 'lucide-react';
import { STORE_ASSETS, STORE_CONTACT, TEAM_MEMBERS } from '../data/catalog';
import { StoreImage } from '../components/ProductVisual';

interface OrgPhotoSlotProps {
  photo?: string;
  alt: string;
  roleLabel: string;
  accentColor: string;
  aspectClass?: string;
}

const OrgPhotoSlot: React.FC<OrgPhotoSlotProps> = ({
  photo,
  alt,
  roleLabel,
  accentColor,
  aspectClass = 'aspect-square',
}) => {
  if (photo) {
    return (
      <div
        className={`${aspectClass} w-full overflow-hidden rounded-lg border bg-[#07111E]`}
        style={{ borderColor: `${accentColor}88` }}
      >
        <img
          src={photo}
          alt={alt}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex ${aspectClass} w-full flex-col items-center justify-center rounded-lg border border-dashed bg-[#152A42]/45 px-4 text-center`}
      style={{ borderColor: `${accentColor}66` }}
    >
      <div
        className="flex h-12 w-12 items-center justify-center rounded-full border bg-[#0B192C]"
        style={{ borderColor: `${accentColor}66`, color: accentColor }}
      >
        <UserRound className="h-6 w-6" />
      </div>
      <p className="mt-3 text-xs font-semibold text-white">พื้นที่เว้นไว้รอใส่รูปภาพ</p>
      <p className="mt-1 text-[11px] text-[#CBD5E1]/80">{roleLabel}</p>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const owner = TEAM_MEMBERS.find((m) => m.id === 'owner');
  const manager = TEAM_MEMBERS.find((m) => m.id === 'manager');
  const staffInventory = TEAM_MEMBERS.find((m) => m.id === 'staff-inventory');
  const staffSales = TEAM_MEMBERS.find((m) => m.id === 'staff-sales');
  const staffSupport = TEAM_MEMBERS.find((m) => m.id === 'staff-support');
  const staff = TEAM_MEMBERS.filter((m) => m.id.startsWith('staff-'));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      {/* Storefront Location & Real Photo Section */}
      <section className="rounded-xl border border-[#D6B45A] bg-[#152A42] p-6 sm:p-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-xl border border-[#D6B45A] bg-[#0B192C] lg:col-span-7">
            <StoreImage
              src={STORE_ASSETS.storefront}
              alt="หน้าร้าน GEAR PRO STORE ที่วิทยาลัยอาชีวศึกษาเอเซีย"
              loading="eager"
              className="h-64 w-full object-cover sm:h-80 lg:h-full"
            />
          </div>

          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#D6B45A]">
                STORE LOCATION &amp; ABOUT · ติดต่อเรา
              </p>
              <h1 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                GEAR PRO STORE
              </h1>
              <p className="mt-2 flex items-start gap-2 text-sm font-semibold text-[#00E5FF]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{STORE_CONTACT.locationTh}</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                แวะทดลองจับเมาส์ ฟังเสียงสวิตช์คีย์บอร์ด หรือรับสินค้าที่สั่งออนไลน์ได้ฟรีไม่มีค่าจัดส่ง
                บริเวณอาคารบริการนักศึกษา ภายในวิทยาลัยอาชีวศึกษาเอเซีย
              </p>
            </div>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
              <div className="flex items-start gap-2.5 text-white">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B45A]" />
                <div>
                  <p className="font-medium">{STORE_CONTACT.hoursTh}</p>
                  <p className="text-xs text-[#CBD5E1]">{STORE_CONTACT.cutoffTh}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-white">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" />
                <div className="space-y-0.5">
                  {STORE_CONTACT.phones.map((phone) => (
                    <p key={phone} className="font-mono-num text-xs sm:text-sm">
                      {phone}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-white">
                <Mail className="h-4 w-4 shrink-0 text-[#D6B45A]" />
                <span className="text-sm">{STORE_CONTACT.email}</span>
              </div>

              <div className="flex items-center gap-2.5 text-white">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#D946EF]" />
                <span className="text-sm">
                  LINE Official Account: <strong className="text-[#00E5FF]">{STORE_CONTACT.lineOa}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Store Organizational Chart */}
      <section className="mt-12 rounded-xl border border-[#D6B45A] bg-[#152A42] p-6 sm:p-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wider text-[#D6B45A]">
            ORGANIZATIONAL CHART · แผนผังโครงสร้างองค์กรร้าน
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-white">
            โครงสร้างการบริหารงาน GEAR PRO STORE
          </h2>
        </div>

        <div className="mt-8 flex flex-col items-center">
          {/* Level 1: Owner */}
          <div className="w-full max-w-md rounded-xl border border-[#D6B45A] bg-[#0B192C] p-4 text-center shadow-[0_0_24px_rgba(214,180,90,0.14)] sm:p-5">
            <OrgPhotoSlot
              photo={owner?.photo}
              alt={`${owner?.nameTh ?? 'เจ้าของร้าน'} — เจ้าของร้าน GEAR PRO STORE`}
              roleLabel="เจ้าของร้าน (Owner)"
              accentColor="#D6B45A"
              aspectClass="aspect-[6/5]"
            />
            <div className="mt-4">
              <p className="text-xs font-semibold tracking-wide text-[#D6B45A] sm:text-sm">
                เจ้าของร้าน (Owner)
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold tracking-tight text-white">
                {owner?.nameTh}
              </p>
              <p className="mt-1 text-sm text-[#CBD5E1]">
                บริหารนโยบายและคัดเลือกแบรนด์แท้
              </p>
            </div>
          </div>

          <div aria-hidden="true" className="h-6 w-px bg-[#D6B45A]" />

          {/* Level 2: Store Manager */}
          <div className="w-full max-w-sm rounded-xl border border-[#00E5FF] bg-[#0B192C] p-4 text-center shadow-[0_0_20px_rgba(0,229,255,0.12)] sm:p-5">
            <OrgPhotoSlot
              photo={manager?.photo}
              alt={`${manager?.nameTh ?? 'ผู้จัดการร้าน'} — ผู้จัดการร้าน GEAR PRO STORE`}
              roleLabel="ผู้จัดการร้าน (Store Manager)"
              accentColor="#00E5FF"
              aspectClass="aspect-square"
            />
            <div className="mt-4">
              <p className="text-xs font-semibold tracking-wide text-[#00E5FF] sm:text-sm">
                ผู้จัดการร้าน (Store Manager)
              </p>
              <p className="mt-1 font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                {manager?.nameTh}
              </p>
              <p className="mt-1 text-sm text-[#CBD5E1]">
                ดูแลหน้าร้าน สต็อก และโปรโมชั่น
              </p>
            </div>
          </div>

          {/* Connector lines */}
          <div aria-hidden="true" className="h-6 w-px bg-[#D6B45A]" />
          <div aria-hidden="true" className="hidden h-px w-[calc(66.666%+10px)] bg-[#D6B45A]/60 md:block" />
          <div aria-hidden="true" className="hidden w-full grid-cols-3 gap-5 md:grid">
            <div className="mx-auto h-5 w-px bg-[#D6B45A]/60" />
            <div className="mx-auto h-5 w-px bg-[#00E5FF]/60" />
            <div className="mx-auto h-5 w-px bg-[#D946EF]/60" />
          </div>

          {/* Level 3: 3 Departments */}
          <div className="mt-4 grid w-full grid-cols-1 gap-5 md:mt-0 md:grid-cols-3">
            <div className="flex flex-col rounded-xl border border-[#D6B45A]/65 bg-[#0B192C] p-4 text-center sm:p-5">
              <OrgPhotoSlot
                photo={staffInventory?.photo}
                alt={`${staffInventory?.nameTh ?? 'ฝ่ายคลังสินค้า'} — ฝ่ายคลังสินค้าและแพ็กพัสดุ`}
                roleLabel="ฝ่ายคลังสินค้าและแพ็กพัสดุ"
                accentColor="#D6B45A"
                aspectClass="aspect-[6/5]"
              />
              <div className="mt-4">
                <p className="text-sm font-bold text-[#D6B45A]">
                  ฝ่ายคลังสินค้าและแพ็กพัสดุ
                </p>
                <p className="mt-0.5 text-xs text-[#CBD5E1]/75">
                  Inventory &amp; Packaging
                </p>
                <p className="mt-2 font-display text-xl font-extrabold tracking-tight text-white">
                  {staffInventory?.nameTh}
                </p>
                <p className="mt-1 text-sm text-[#CBD5E1]">
                  QC สินค้า แพ็กกันกระแทก ส่งรอบ 15:00 น.
                </p>
              </div>
            </div>

            <div className="flex flex-col rounded-xl border border-[#00E5FF]/55 bg-[#0B192C] p-4 text-center sm:p-5">
              <OrgPhotoSlot
                photo={staffSales?.photo}
                alt={`${staffSales?.nameTh ?? 'ฝ่ายขายออนไลน์และหน้าร้าน'} — ฝ่ายขายออนไลน์และหน้าร้าน`}
                roleLabel="ฝ่ายขายออนไลน์และหน้าร้าน"
                accentColor="#00E5FF"
                aspectClass="aspect-[6/5]"
              />
              <div className="mt-4">
                <p className="text-sm font-bold text-[#00E5FF]">
                  ฝ่ายขายออนไลน์และหน้าร้าน
                </p>
                <p className="mt-0.5 text-xs text-[#CBD5E1]/75">
                  Online &amp; Storefront Sales
                </p>
                <p className="mt-2 font-display text-xl font-extrabold tracking-tight text-white">
                  {staffSales?.nameTh}
                </p>
                <p className="mt-1 text-sm text-[#CBD5E1]">
                  แนะนำเกมมิ่งเกียร์และดูแล LINE OA
                </p>
              </div>
            </div>

            <div className="flex flex-col rounded-xl border border-[#D946EF]/55 bg-[#0B192C] p-4 text-center sm:p-5">
              <OrgPhotoSlot
                photo={staffSupport?.photo}
                alt={`${staffSupport?.nameTh ?? 'ฝ่ายบริการลูกค้า'} — ฝ่ายบริการลูกค้า`}
                roleLabel="ฝ่ายบริการลูกค้า"
                accentColor="#D946EF"
                aspectClass="aspect-[6/5]"
              />
              <div className="mt-4">
                <p className="text-sm font-bold text-[#D946EF]">
                  ฝ่ายบริการลูกค้า
                </p>
                <p className="mt-0.5 text-xs text-[#CBD5E1]/75">
                  Customer Support &amp; Warranty
                </p>
                <p className="mt-2 font-display text-xl font-extrabold tracking-tight text-white">
                  {staffSupport?.nameTh}
                </p>
                <p className="mt-1 text-sm text-[#CBD5E1]">
                  รับสินค้าที่โรงเรียนและประสานงานเคลม
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Store Team Introductions */}
      <section className="mt-12">
        <div className="flex items-center gap-2.5">
          <Users className="h-5 w-5 text-[#D6B45A]" />
          <h2 className="font-display text-2xl font-bold text-white">
            แนะนำทีมงานประจำร้าน GEAR PRO STORE
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[owner, manager, ...staff].filter(Boolean).map((member) => {
            if (!member) return null;
            return (
              <article
                key={member.id}
                className="flex flex-col justify-between rounded-xl border border-[#D6B45A]/75 bg-[#152A42] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#D6B45A]">{member.roleEn}</span>
                    <span className="text-[#00E5FF]">{member.department}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {member.nameTh}
                  </h3>
                  <p className="text-xs font-medium text-[#CBD5E1]">{member.roleTh}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">{member.bioTh}</p>
                </div>
                <p className="mt-4 border-t border-white/10 pt-3 text-xs text-white">
                  ความเชี่ยวชาญ: <span className="text-[#D6B45A]">{member.specialty}</span>
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Customer Complaint / Feedback Section (Google Forms Link) */}
      <section className="mt-12 rounded-xl border border-[#D6B45A] bg-[#152A42] p-6 sm:p-8">
        <div className="border-b border-white/10 pb-5">
          <p className="text-xs font-semibold tracking-wider text-[#D6B45A]">
            CUSTOMER FEEDBACK &amp; COMPLAINT PORTAL
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-white">
            แบบฟอร์มรับฟังความคิดเห็นและแจ้งข้อร้องเรียนลูกค้า
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
            ช่องทางสำหรับประเมินความพึงพอใจ แจ้งปัญหาการใช้งานสินค้า หรือเสนอแนะการให้บริการของร้าน GEAR PRO STORE ผ่าน Google Forms อย่างเป็นทางการ
          </p>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-6 rounded-xl border border-white/15 bg-[#0B192C] p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold text-white">
              เรื่องที่สามารถแจ้งผ่านแบบฟอร์มได้
            </h3>
            <ul className="space-y-2 text-sm text-[#CBD5E1]">
              <li className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6B45A]" />
                <span>ประเมินความพึงพอใจและข้อเสนอแนะเกี่ยวกับการให้บริการหน้าร้านหรือออนไลน์</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00E5FF]" />
                <span>แจ้งปัญหาสินค้า การส่งเคลมประกัน การจัดส่งพัสดุ หรือข้อร้องเรียนต่าง ๆ</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D946EF]" />
                <span>แนะนำอุปกรณ์คอมพิวเตอร์และเกมมิ่งเกียร์รุ่นใหม่ที่อยากให้ทางร้านนำเข้าเพิ่มเติม</span>
              </li>
            </ul>
            <p className="pt-1 text-xs text-[#CBD5E1]/80">
              ข้อมูลทั้งหมดจะถูกส่งตรงถึงผู้จัดการร้านและฝ่ายบริการลูกค้า เพื่อตรวจสอบและติดต่อกลับภายใน 24 ชั่วโมง
            </p>
          </div>

          <div className="relative inline-flex shrink-0 self-start lg:self-center">
            <span
              aria-hidden="true"
              className="red-border-aura pointer-events-none absolute -inset-1 rounded-xl bg-[#ff1e1e]/45"
            />
            <div className="relative overflow-hidden rounded-xl p-[3px] shadow-[0_0_24px_rgba(255,30,30,0.45)]">
              <span aria-hidden="true" className="red-border-runner pointer-events-none" />
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdTpmZ-8eYfP4hkZiCZi-ZLda8sJ2RhAHX-4O7CWqgGG9frcg/viewform?usp=dialog"
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-[9px] bg-gradient-to-r from-[#2196F3] to-[#D946EF] px-7 py-3 text-sm font-bold text-white transition-all hover:brightness-110"
              >
                <span>แบบฟอร์มร้องเรียนและข้อเสนอแนะ GEAR PRO STORE</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
