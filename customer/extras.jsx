/* DAIICHI — extras: cart, reviews, account (OTP), chat widget, notify timeline */
const { useState, useEffect, useRef } = React;

/* ---------- cart store ---------- */
const DT_CART = {
  get() { try { return JSON.parse(localStorage.getItem('dt_cart') || '[]'); } catch (e) { return []; } },
  set(items) { localStorage.setItem('dt_cart', JSON.stringify(items)); window.dispatchEvent(new CustomEvent('dt:cart')); },
  add(item) { const c = this.get(); c.push({ ...item, id: Date.now() + Math.random().toString(36).slice(2, 6) }); this.set(c); },
  remove(id) { this.set(this.get().filter((x) => x.id !== id)); },
  clear() { this.set([]); },
  count() { return this.get().length; },
  total() { return this.get().reduce((s, x) => s + x.total, 0); },
};

function CartButton({ nav }) {
  const [n, setN] = useState(DT_CART.count());
  useEffect(() => {
    const on = () => setN(DT_CART.count());
    window.addEventListener('dt:cart', on); window.addEventListener('storage', on);
    return () => { window.removeEventListener('dt:cart', on); window.removeEventListener('storage', on); };
  }, []);
  return (
    <button onClick={() => nav('cart')} aria-label="cart" style={{ position: 'relative', background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.16)', color: '#fff', width: 38, height: 38, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h2l2.2 11h10.2l2-8H7.5" /><circle cx="10" cy="20" r="1.4" /><circle cx="17" cy="20" r="1.4" /></svg>
      {n > 0 && <span style={{ position: 'absolute', top: -4, right: -4, background: 'var(--gold-bright)', color: 'var(--navy)', fontSize: 10, fontWeight: 800, minWidth: 17, height: 17, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>{n}</span>}
    </button>
  );
}
function UserButton({ nav }) {
  return (
    <button onClick={() => nav('account')} aria-label="account" style={{ background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.16)', color: '#fff', width: 38, height: 38, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
      <I.user size={16} />
    </button>
  );
}

/* ---------- upsell suggestions ---------- */
const UPSELLS = {
  needDay: { id: 'up-day', kind: 'day', off: 10, base: 720000, img: 'daycruise-1.jpg',
    label: { vi: 'Day Cruise VIP 1 · Lan Hạ – Việt Hải (−10% khi đặt kèm)', en: 'VIP 1 Day Cruise · Lan Ha – Viet Hai (−10% bundled)', ja: 'VIP1デイクルーズ（同時予約で−10%）', ko: 'VIP1 데이 크루즈 (번들 −10%)', zh: 'VIP1一日游船（同购−10%）', fr: 'Croisière VIP 1 (−10 % en combo)' } },
  needBus: { id: 'up-bus', kind: 'bus', off: 10, base: 330000, img: 'limo10.jpg',
    label: { vi: 'Limousine Hà Nội → Cát Bà + tàu cao tốc (−10% khi đặt kèm)', en: 'Hanoi → Cat Ba limousine + speedboat (−10% bundled)', ja: 'ハノイ→カットバ リムジン（−10%）', ko: '하노이→깟바 리무진 (−10%)', zh: '河内→吉婆豪华车（−10%）', fr: 'Limousine Hanoï → Cat Ba (−10 %)' } },
};
function pickUpsell(items) {
  const kinds = items.map((x) => x.kind);
  if (kinds.includes('bus') && !kinds.some((k) => ['day', 'luxury', 'tour'].includes(k))) return UPSELLS.needDay;
  if (!kinds.includes('bus') && kinds.length) return UPSELLS.needBus;
  return null;
}

/* ---------- cart page ---------- */
function CartPage({ nav }) {
  const t = (k) => I18N.t(k);
  const [items, setItems] = useState(DT_CART.get());
  const [phase, setPhase] = useState('cart'); // cart | checkout | ticket
  const [bk, setBk] = useState(null);
  const refresh = () => setItems(DT_CART.get());
  const [, tick] = useState(0);
  useEffect(() => {
    if (!items.some((x) => x.holdUntil)) return;
    const i = setInterval(() => tick((x) => x + 1), 1000);
    return () => clearInterval(i);
  }, [items]);
  const holidayFee = items.reduce((s, x) => s + (x.holiday || 0), 0);
  const up = pickUpsell(items);
  const KIND_IC = { bus: '🚌', day: '🛳️', luxury: '🌙', tour: '🗺️' };

  if (phase === 'ticket' && bk) return <div className="dt-page"><SuccessTicket bk={bk} nav={nav} /></div>;
  if (phase === 'checkout') {
    return (
      <div className="dt-page" data-screen-label="Thanh toán giỏ hàng">
        <div className="dt-crumb" style={{ cursor: 'pointer' }} onClick={() => setPhase('cart')}>← {t('cart')}</div>
        <CheckoutFlow
          ctx={{
            kind: 'cart', title: t('cart') + ' · ' + items.length,
            fromLabel: 'Daiichi', toLabel: items.length + ' ' + (I18N.lang === 'vi' ? 'dịch vụ' : 'services'),
            date: items[0] ? items[0].date : '', timeGo: '',
            paxLabel: items.map((x) => x.short).join(' + '),
            rows: [
              ...items.map((x) => [x.short, x.date + ' · ' + I18N.fmtPrice(x.total)]),
            ],
            holidayFee,
            total: DT_CART.total(),
          }}
          onBack={() => setPhase('cart')}
          onDone={(b) => { DT_CART.clear(); setBk(b); setPhase('ticket'); }}
        />
      </div>
    );
  }
  return (
    <div className="dt-page" data-screen-label="Giỏ hàng" style={{ maxWidth: 860 }}>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--navy)', marginBottom: 18 }}>{t('cart')}</h2>
      {items.length === 0 ? (
        <div className="dt-empty">
          {t('empty_cart')}
          <div style={{ marginTop: 14 }}><button className="dt-btn" onClick={() => nav('home')}>{t('new_booking')}</button></div>
        </div>
      ) : (
        <React.Fragment>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {items.map((x) => (
              <div key={x.id} className="dt-panel" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px' }}>
                <span style={{ fontSize: 22 }}>{KIND_IC[x.kind] || '🎫'}</span>
                <div style={{ flex: 1 }}>
                  <b style={{ fontSize: 14, color: 'var(--navy)' }}>{x.label}</b>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{x.date}{x.detail ? ' · ' + x.detail : ''}</div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 4, flexWrap: 'wrap' }}>
                    {x.holdUntil && (x.holdUntil > Date.now()
                      ? <span style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--ok)', background: 'var(--ok-soft)', borderRadius: 9, padding: '2px 9px', fontFamily: 'ui-monospace, monospace' }}>🔒 {t('hold_seats')} {Math.floor((x.holdUntil - Date.now()) / 60000)}:{String(Math.floor(((x.holdUntil - Date.now()) % 60000) / 1000)).padStart(2, '0')}</span>
                      : <span style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--bad)', background: 'var(--bad-soft)', borderRadius: 9, padding: '2px 9px' }}>⏱ {I18N.lang === 'vi' ? 'Hết giữ ghế — xác nhận lại khi thanh toán' : 'Hold expired — re-confirmed at checkout'}</span>)}
                    {x.holiday > 0 && <span style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--warn)', background: 'var(--warn-soft)', borderRadius: 9, padding: '2px 9px' }}>{t('holiday_auto')} +{I18N.fmtPrice(x.holiday)}</span>}
                  </div>
                </div>
                <b style={{ color: 'var(--red)', fontSize: 15, whiteSpace: 'nowrap' }}>{I18N.fmtPrice(x.total)}</b>
                <button className="dt-btn ghost" style={{ padding: '7px 12px', fontSize: 12 }} onClick={() => { DT_CART.remove(x.id); refresh(); }}>{t('remove')}</button>
              </div>
            ))}
          </div>
          {up && (
            <div className="dt-panel" style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 14, border: '1.5px dashed var(--gold)', background: 'var(--gold-soft)' }} data-comment-anchor="upsell-card">
              <img src={'../assets/photos/' + up.img} alt={I18N.L(up.label)} loading="lazy" style={{ width: 88, height: 60, objectFit: 'cover', borderRadius: 8 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.08em', color: 'var(--gold)', textTransform: 'uppercase' }}>{t('upsell')}</div>
                <b style={{ fontSize: 13.5, color: 'var(--navy)' }}>{I18N.L(up.label)}</b>
                <div style={{ fontSize: 12.5 }}><s style={{ color: 'var(--ink-3)' }}>{I18N.fmtPrice(up.base)}</s> <b style={{ color: 'var(--red)' }}>{I18N.fmtPrice(Math.round(up.base * (100 - up.off) / 100 / 1000) * 1000)}</b>{t('per_person')}</div>
              </div>
              <button className="dt-btn gold" onClick={() => {
                DT_CART.add({ kind: up.kind, label: I18N.L(up.label), short: I18N.L(up.label).split(' (')[0], date: items[0].date, total: Math.round(up.base * (100 - up.off) / 100 / 1000) * 1000, detail: '−' + up.off + '%' });
                refresh();
              }}>+ {t('add_cart')}</button>
            </div>
          )}
          <div className="dt-panel" style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{t('total')} · {items.length}{holidayFee > 0 ? ' · ' + t('holiday_auto') + ' +' + I18N.fmtPrice(holidayFee) : ''}</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--red)' }}>{I18N.fmtPrice(DT_CART.total() + holidayFee)} <span style={{ fontSize: 13, color: 'var(--ink-3)', fontWeight: 600 }}>{I18N.approx(DT_CART.total() + holidayFee)}</span></div>
            </div>
            <button className="dt-btn" style={{ padding: '13px 30px', fontSize: 15 }} onClick={() => setPhase('checkout')}>{t('checkout_all')} →</button>
          </div>
        </React.Fragment>
      )}
    </div>
  );
}

/* ---------- verified reviews ---------- */
const REVIEWS = {
  day: [
    { n: 'Yuki T.', f: '🇯🇵', d: '06/2026', r: 5, tx: { vi: 'Vịnh đẹp ngoài sức tưởng tượng, HDV nói tiếng Nhật rất tốt. Bữa trưa hải sản tươi.', en: 'The bay is beyond beautiful, our guide spoke great Japanese. Fresh seafood lunch.', ja: '想像以上に美しい湾。ガイドの日本語も上手で、海鮮ランチも新鮮でした。' } },
    { n: 'Trần Minh H.', f: '🇻🇳', d: '05/2026', r: 5, tx: { vi: 'Đặt online 5 phút, xe đón đúng giờ, tàu sạch. Kayak ở hang Sáng Tối là điểm nhấn.', en: 'Booked online in 5 minutes, pickup on time, clean boat. Kayaking the caves was the highlight.' } },
    { n: 'Claire D.', f: '🇫🇷', d: '05/2026', r: 4, tx: { vi: 'Hoàng hôn tuyệt đẹp. Sẽ quay lại với tour ngủ đêm.', en: 'Stunning sunset. Coming back for the overnight cruise.', fr: 'Coucher de soleil magnifique. Nous reviendrons pour la croisière de nuit.' } },
  ],
  luxury: [
    { n: 'Kim M.', f: '🇰🇷', d: '06/2026', r: 5, tx: { vi: 'Suite có ban công nhìn thẳng vịnh, đồ ăn chuẩn fine-dining. Đáng từng đồng.', en: 'Balcony suite facing the bay, true fine dining. Worth every dong.', ko: '베이가 보이는 발코니 스위트, 진짜 파인다이닝. 돈이 아깝지 않아요.' } },
    { n: 'Nguyễn Thu P.', f: '🇻🇳', d: '05/2026', r: 5, tx: { vi: 'Kỷ niệm 10 năm cưới hoàn hảo: jacuzzi hoàng hôn, lớp nấu ăn vui, nhân viên chu đáo.', en: 'Perfect 10th anniversary: sunset jacuzzi, fun cooking class, attentive crew.' } },
    { n: 'James C.', f: '🇬🇧', d: '04/2026', r: 5, tx: { vi: 'Tàu mới, yên tĩnh, ít khách hơn Hạ Long. Bình minh trên sundeck không thể quên.', en: 'New ship, quiet bay, fewer crowds than Ha Long. Sunrise on the sundeck is unforgettable.' } },
  ],
  bus: [
    { n: 'Lê Quang D.', f: '🇻🇳', d: '06/2026', r: 5, tx: { vi: 'Limousine sạch, wifi mạnh, tàu cao tốc nối chuyến mượt — 3 tiếng tới nơi.', en: 'Clean limousine, fast wifi, smooth speedboat connection — 3 hours door to door.' } },
    { n: 'Wang L.', f: '🇨🇳', d: '05/2026', r: 4, tx: { vi: 'Đặt vé bằng tiếng Trung dễ dàng, lái xe an toàn.', en: 'Easy booking in Chinese, safe driving.', zh: '中文订票很方便，司机开车很稳。' } },
  ],
};
function Stars({ n }) {
  return <span style={{ color: 'var(--gold-bright)', letterSpacing: 1 }}>{'★'.repeat(n)}<span style={{ color: 'var(--line-2)' }}>{'★'.repeat(5 - n)}</span></span>;
}
function ReviewBlock({ group, score = 4.9, count = 1240 }) {
  const t = (k) => I18N.t(k);
  const extra = window.DT_CMS ? DT_CMS.reviewsApproved(group) : [];
  const list = [...extra, ...(REVIEWS[group] || REVIEWS.day)];
  return (
    <div className="dt-panel" style={{ marginTop: 16 }} data-comment-anchor={'reviews-' + group}>
      <h3 style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
        {t('reviews')}
        <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--gold)' }}>★ {score.toLocaleString(I18N.lang === 'vi' ? 'vi-VN' : 'en-US')}</span>
        <span style={{ fontSize: 12, color: 'var(--ink-3)', fontWeight: 500 }}>{count.toLocaleString('vi-VN')} {t('reviews').toLowerCase().split(' ')[0]} · ✓ {t('verified_bk')}</span>
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {list.map((r, i) => (
          <div key={i} style={{ borderTop: i ? '1px solid var(--ivory)' : 0, paddingTop: i ? 12 : 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
              <b style={{ fontSize: 13, color: 'var(--ink)' }}>{r.f} {r.n}</b>
              <Stars n={r.r} />
              <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>{r.d}</span>
              <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--ok)', background: 'var(--ok-soft)', borderRadius: 8, padding: '2px 8px' }}>✓ {t('verified_bk')}</span>
            </div>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.6 }}>{I18N.L(r.tx)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- account (OTP login + my trips + points) ---------- */
function AccountPage({ nav }) {
  const t = (k) => I18N.t(k);
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('dt_user')); } catch (e) { return null; } });
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [demoOtp] = useState(() => String(Math.floor(100000 + Math.random() * 900000)));
  const all = Object.values(JSON.parse(localStorage.getItem('dt_bookings') || '{}'));
  const norm = (s) => String(s || '').replace(/\D/g, '');
  const mine = user ? all.filter((b) => norm(b.phone) === norm(user.phone)) : [];
  const points = mine.length * 150 + Math.floor(mine.reduce((s, b) => s + (b.total || 0), 0) / 20000);
  const tier = points >= 1500 ? 'Bạch Kim' : points >= 600 ? 'Vàng' : 'Bạc';

  if (!user) return (
    <div className="dt-page" data-screen-label="Đăng nhập OTP">
      <div className="dt-lookup">
        <h2>{t('login')}</h2>
        <p>{t('otp_hint')}</p>
        <div className="dt-lookup-row">
          <input value={phone} style={{ textTransform: 'none' }} onChange={(e) => setPhone(e.target.value)} placeholder="09xx xxx xxx" />
          <button className="dt-btn ghost" onClick={() => setOtpSent(phone.replace(/\D/g, '').length >= 9)}>{t('send_otp')}</button>
        </div>
        {otpSent && (
          <div style={{ marginTop: 12 }}>
            <p><b style={{ color: 'var(--gold)' }}>(demo: {demoOtp})</b></p>
            <div className="dt-lookup-row">
              <input value={otp} style={{ textTransform: 'none', letterSpacing: '.3em' }} maxLength={6} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} placeholder="••••••" />
              <button className="dt-btn" disabled={otp !== demoOtp} onClick={() => {
                const u = { phone, created: Date.now() };
                localStorage.setItem('dt_user', JSON.stringify(u)); setUser(u);
              }}>{t('confirm')}</button>
            </div>
          </div>
        )}
        <p style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 16 }}>
          {I18N.lang === 'vi' ? 'Không cần mật khẩu — đăng nhập bằng OTP qua SMS/Zalo. Tự động tích điểm cho mọi vé đặt bằng số này.' : 'No password needed — sign in with an SMS/Zalo OTP. Points accrue automatically for every booking on this number.'}
        </p>
      </div>
    </div>
  );

  return (
    <div className="dt-page" data-screen-label="Tài khoản của tôi" style={{ maxWidth: 860 }}>
      <div className="dt-panel" style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', background: 'var(--navy)', border: 0, color: '#fff' }}>
        <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 19 }}>{user.phone.slice(-2)}</div>
        <div style={{ flex: 1 }}>
          <b style={{ fontSize: 16 }}>{user.phone}</b>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,.65)' }}>{t('points')}: <b style={{ color: 'var(--gold-bright)' }}>{points.toLocaleString('vi-VN')}</b> · {I18N.lang === 'vi' ? 'Hạng' : 'Tier'} <b style={{ color: 'var(--gold-bright)' }}>{tier}</b></div>
        </div>
        <button className="dt-btn ghost" style={{ background: 'rgba(255,255,255,.1)', color: '#fff', borderColor: 'rgba(255,255,255,.3)' }}
          onClick={() => { localStorage.removeItem('dt_user'); setUser(null); }}>{t('logout')}</button>
      </div>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 21, color: 'var(--navy)', margin: '22px 0 12px' }}>{t('my_trips')} · {mine.length}</h3>
      {mine.length === 0 ? (
        <div className="dt-empty">{t('lookup_notfound')}<div style={{ marginTop: 12 }}><button className="dt-btn" onClick={() => nav('home')}>{t('new_booking')}</button></div></div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {mine.slice().reverse().map((b) => (
            <div key={b.code} className="dt-panel" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '13px 18px', flexWrap: 'wrap' }}>
              <b style={{ fontFamily: 'ui-monospace, monospace', color: 'var(--navy)', fontSize: 13 }}>{b.code}</b>
              <div style={{ flex: 1, minWidth: 160 }}>
                <b style={{ fontSize: 13.5, color: 'var(--ink)' }}>{b.fromLabel} → {b.toLabel}</b>
                <div style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>{b.date} {b.timeGo && '· ' + b.timeGo}{b.seats ? ' · ' + b.seats.join(', ') : ''}</div>
              </div>
              <b style={{ color: 'var(--red)' }}>{I18N.fmtPrice(b.total)}</b>
              <button className="dt-btn ghost" style={{ padding: '7px 14px', fontSize: 12 }} onClick={() => nav('lookup')}>{t('e_ticket')}</button>
              <button className="dt-btn" style={{ padding: '7px 14px', fontSize: 12 }} onClick={() => {
                if (b.kind === 'bus' && b.fromCode) nav('bus', { from: b.fromCode, to: b.toCode, date: b.date, pax: b.seats ? b.seats.length : 2 });
                else if (b.kind === 'luxury') nav('night');
                else if (b.kind === 'tour') nav('tour');
                else if (b.kind === 'daycruise' || b.kind === 'day') nav('day');
                else nav('bus');
              }}>{I18N.lang === 'vi' ? 'Đặt lại' : 'Rebook'}</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- automated notifications timeline (shown on e-ticket) ---------- */
function NotifyTimeline() {
  const v = I18N.lang === 'vi';
  const steps = [
    ['✉️', v ? 'Ngay bây giờ' : 'Right now', v ? 'Vé QR + hoá đơn gửi qua email & Zalo' : 'QR ticket + receipt by email & Zalo'],
    ['🔔', v ? 'Trước 24 giờ' : '24h before', v ? 'Nhắc lịch kèm điểm đón & dự báo thời tiết' : 'Reminder with pickup point & weather'],
    ['📍', v ? 'Trước 1 giờ' : '1h before', v ? 'Vị trí xe GPS realtime + SĐT Hướng dẫn viên' : 'Live bus GPS + your guide\u2019s number'],
    ['⭐', v ? 'Sau chuyến' : 'After the trip', v ? 'Lời cảm ơn + mời đánh giá (tích 150 điểm)' : 'Thank-you + review invite (150 pts)'],
  ];
  return (
    <div className="dt-panel" style={{ marginTop: 18 }} data-comment-anchor="notify-timeline">
      <h3 style={{ fontSize: 14 }}>{v ? 'Daiichi sẽ tự động đồng hành' : 'Daiichi keeps you posted automatically'}</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        {steps.map(([ic, tm, tx], i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '30px 110px 1fr', gap: '0 10px', alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontSize: 15 }}>{ic}</span>
              {i < steps.length - 1 && <span style={{ width: 2, flex: 1, background: 'var(--line)', minHeight: 14, margin: '3px 0' }}></span>}
            </div>
            <b style={{ fontSize: 11.5, color: 'var(--gold)', paddingTop: 2 }}>{tm}</b>
            <span style={{ fontSize: 12.5, color: 'var(--ink-2)', paddingBottom: 10 }}>{tx}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- live chat / Zalo widget — AI bot connected to Daiichi-AI-Chatbot ---------- */
function ChatWidget() {
  const v = I18N.lang === 'vi';
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState(() => [{ me: false, tx: DT_BOT.greet() }]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [custType, setCustType] = useState('retail'); // 'retail' (B2C) | 'agent' (B2B)
  const [showQuick, setShowQuick] = useState(true);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const boxRef = useRef(null);

  useEffect(() => { if (boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight; }, [msgs, open, typing, showQuick]);
  useEffect(() => {
    const onLang = () => setMsgs([{ me: false, tx: DT_BOT.greet() }]);
    window.addEventListener('dt:lang', onLang);
    return () => window.removeEventListener('dt:lang', onLang);
  }, []);

  const buildChatSummary = () => {
    const dialog = [];
    (msgs || []).forEach((m) => {
      const raw = (m.tx || '').replace(/\[HUMAN_CONNECT_CARD\]/g, '').trim();
      if (!raw) return;
      if (m.me) {
        dialog.push(v ? `• Khách hỏi: "${raw}"` : `• Guest asked: "${raw}"`);
      } else {
        const shortReply = raw.length > 100 ? raw.slice(0, 100) + '…' : raw;
        dialog.push(v ? `• Bot đáp: "${shortReply}"` : `• Bot replied: "${shortReply}"`);
      }
    });

    const pageTitle = typeof document !== 'undefined' ? (document.title || '').split('—')[0].trim() : 'Daiichi Travel';
    const lines = [
      v ? `[HỖ TRỢ DAIICHI TRAVEL — TỪ WEBSITE]` : `[DAIICHI TRAVEL SUPPORT — FROM WEBSITE]`,
      v ? `📍 Trang đang xem: ${pageTitle}` : `📍 Viewing: ${pageTitle}`
    ];
    if (dialog.length > 0) {
      lines.push(v ? `💬 Trao đổi vừa qua với AI Bot:` : `💬 Recent chat with AI Bot:`);
      lines.push(...dialog.slice(-6));
    }
    lines.push(v ? `👉 Nhờ chuyên viên hỗ trợ chi tiết giúp tôi.` : `👉 Please connect me with a specialist for further assistance.`);
    return lines.join('\n');
  };

  const copyChatToClipboard = async () => {
    const text = buildChatSummary();
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      } else {
        throw new Error('Fallback needed');
      }
    } catch (e) {
      try {
        const el = document.createElement('textarea');
        el.value = text;
        el.style.position = 'fixed';
        el.style.left = '-9999px';
        el.style.top = '-9999px';
        document.body.appendChild(el);
        el.focus();
        el.select();
        ok = document.execCommand('copy');
        document.body.removeChild(el);
      } catch (err) {
        console.warn('Copy error:', err);
      }
    }
    if (window._dt_copy_timer) clearTimeout(window._dt_copy_timer);
    window._dt_copy_timer = setTimeout(() => setCopiedNotice(false), 7000);
    setCopiedNotice(true);
    return ok;
  };

  const connectHuman = async () => {
    setShowQuick(false);
    if (window.DaiichiTracking && typeof window.DaiichiTracking.trackChatbot === 'function') {
      window.DaiichiTracking.trackChatbot('connect_human');
    }
    await copyChatToClipboard();
    const fallbackMsg = v
      ? 'Dạ em chuyển tiếp anh/chị sang Fanpage hoặc Zalo Daiichi Travel để chuyên viên tư vấn trực tiếp hỗ trợ mình ngay nhé ạ! Nội dung trao đổi vừa qua đã được tự động sao chép, quý khách chọn kênh liên hệ bên dưới:\n\n[HUMAN_CONNECT_CARD]'
      : 'I am connecting you with our Daiichi Travel specialist! Your chat summary has been copied, please choose your preferred channel below:\n\n[HUMAN_CONNECT_CARD]';
    const replyText = (typeof DT_BOT.human === 'function' ? DT_BOT.human() : null) || fallbackMsg;
    setMsgs((m) => [
      ...m,
      { me: true, tx: v ? 'Tôi muốn gặp nhân viên tư vấn trực tiếp' : 'I want to speak with a human agent' },
      { me: false, tx: replyText, isHuman: true }
    ]);
    if (typeof DT_BOT.askAI === 'function') {
      DT_BOT.askAI(v ? 'Tôi muốn gặp nhân viên tư vấn trực tiếp' : 'I want to speak with a human agent', custType).catch(() => {});
    }
  };

  const send = async (tx) => {
    if (!tx || !tx.trim()) return;
    const userText = tx.trim();
    setShowQuick(false); // Tự động ẩn gợi ý ngay khi bắt đầu trò chuyện
    setInput('');

    if (window.DaiichiTracking && typeof window.DaiichiTracking.trackChatbot === 'function') {
      window.DaiichiTracking.trackChatbot('message_sent');
    }

    // Nếu khách gõ hoặc bấm chọn gặp nhân viên tư vấn -> Tự động copy tóm tắt và hiển thị thẻ liên hệ
    if (DT_BOT.isHuman && DT_BOT.isHuman(userText)) {
      await copyChatToClipboard();
      const fallbackMsg = v
        ? 'Dạ em chuyển tiếp anh/chị sang Fanpage hoặc Zalo Daiichi Travel để chuyên viên tư vấn trực tiếp hỗ trợ mình ngay nhé ạ! Nội dung trao đổi vừa qua đã được tự động sao chép, quý khách chọn kênh liên hệ bên dưới:\n\n[HUMAN_CONNECT_CARD]'
        : 'I am connecting you with our Daiichi Travel specialist! Your chat summary has been copied, please choose your preferred channel below:\n\n[HUMAN_CONNECT_CARD]';
      const replyText = (typeof DT_BOT.human === 'function' ? DT_BOT.human() : null) || fallbackMsg;
      setMsgs((m) => [
        ...m,
        { me: true, tx: userText },
        { me: false, tx: replyText, isHuman: true }
      ]);
      if (typeof DT_BOT.askAI === 'function') {
        DT_BOT.askAI(userText, custType).catch(() => {});
      }
      return;
    }

    setMsgs((m) => [...m, { me: true, tx: userText }]);
    setTyping(true);

    try {
      const reply = await DT_BOT.askAI(userText, custType);
      const isH = reply && (reply.includes('[HUMAN_CONNECT_CARD]') || DT_BOT.isHuman(reply));
      if (isH) await copyChatToClipboard();
      setMsgs((m) => [...m, { me: false, tx: reply, isHuman: isH }]);
    } catch (e) {
      console.warn('Lỗi gọi AI Chatbot:', e);
      const fallbackReply = DT_BOT.reply(userText);
      const isH = fallbackReply && fallbackReply.includes('[HUMAN_CONNECT_CARD]');
      if (isH) await copyChatToClipboard();
      setMsgs((m) => [...m, { me: false, tx: fallbackReply, isHuman: isH }]);
    } finally {
      setTyping(false);
    }
  };

  const quick = DT_BOT.quick();

  // Component Thẻ kết nối trực tiếp với nhân viên (Zalo, Messenger, Hotline)
  const renderHumanCard = () => {
    return (
      <div style={{ marginTop: 10, background: 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)', border: '1.5px solid #CBD5E1', borderRadius: 12, padding: '12px 14px', boxShadow: '0 4px 14px rgba(18, 36, 65, 0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
          <span style={{ fontSize: 16 }}>👨‍💼</span>
          <b style={{ fontSize: 12.5, color: '#0F172A', fontWeight: 700, letterSpacing: '.01em' }}>
            {v ? 'KẾT NỐI CHUYÊN VIÊN DAIICHI TRAVEL' : 'CONNECT WITH DAIICHI SPECIALIST'}
          </b>
        </div>
        <p style={{ margin: '0 0 10px', fontSize: 11.5, color: '#475569', lineHeight: 1.45 }}>
          {v
            ? 'Chọn kênh liên hệ bên dưới để chat trực tiếp với nhân viên tư vấn:'
            : 'Select a channel below to chat directly with our travel specialist:'}
        </p>

        {/* Banner Hướng dẫn Sao chép & Dán tự động vào tin nhắn */}
        <div style={{
          background: copiedNotice ? '#ECFDF5' : '#EFF6FF',
          border: `1.5px solid ${copiedNotice ? '#10B981' : '#93C5FD'}`,
          borderRadius: 9,
          padding: '8px 10px',
          marginBottom: 10,
          display: 'flex',
          flexDirection: 'column',
          gap: 5
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontWeight: 700, fontSize: 11.5, color: copiedNotice ? '#065F46' : '#1E40AF' }}>
              <span>{copiedNotice ? '✅' : '📋'}</span>
              <span>{copiedNotice ? (v ? 'Đã sao chép nội dung trao đổi!' : 'Chat summary copied!') : (v ? 'Tự động chép câu hỏi của bạn' : 'Auto-copied your inquiry')}</span>
            </div>
            <button
              onClick={async (e) => { e.preventDefault(); await copyChatToClipboard(); }}
              style={{
                background: copiedNotice ? '#059669' : '#2563EB',
                color: '#fff',
                border: 0,
                borderRadius: 5,
                padding: '3px 8px',
                fontSize: 10.5,
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              {copiedNotice ? (v ? 'Chép lại 📋' : 'Copy again') : (v ? 'Sao chép 📋' : 'Copy now')}
            </button>
          </div>
          <div style={{ fontSize: 11, color: copiedNotice ? '#047857' : '#1E3A8A', lineHeight: 1.4 }}>
            {v
              ? '👉 Quý khách chỉ cần bấm Dán (Paste) vào tin nhắn Zalo / Fanpage để nhân viên nắm trọn thông tin ngay nhé!'
              : '👉 Just paste into Zalo or Fanpage so the agent can see your inquiry immediately!'}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', marginTop: 1 }}>
            <button
              onClick={(e) => { e.preventDefault(); setShowPreview(!showPreview); }}
              style={{ background: 'none', border: 0, color: copiedNotice ? '#065F46' : '#1D4ED8', fontSize: 10, textDecoration: 'underline', cursor: 'pointer', padding: 0 }}
            >
              {showPreview ? (v ? 'Thu gọn ▲' : 'Hide summary ▲') : (v ? 'Xem trước nội dung đã chép 👁️' : 'View copied text 👁️')}
            </button>
          </div>
          {showPreview && (
            <pre style={{
              margin: '3px 0 0',
              padding: '6px 8px',
              background: '#fff',
              border: '1px dashed #CBD5E1',
              borderRadius: 6,
              fontSize: 10,
              lineHeight: 1.35,
              whiteSpace: 'pre-wrap',
              color: '#334155',
              maxHeight: 110,
              overflowY: 'auto'
            }}>
              {buildChatSummary()}
            </pre>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          {/* Nút Chat Fanpage Facebook - Ưu tiên hàng đầu nổi bật nhất */}
          <a
            href="https://m.me/109517555180906"
            target="_blank"
            rel="noopener noreferrer"
            onClick={async () => { await copyChatToClipboard(); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'linear-gradient(135deg, #0064E0 0%, #0084FF 100%)',
              color: '#fff',
              padding: '10px 14px',
              borderRadius: 9,
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: 12.5,
              boxShadow: '0 3px 10px rgba(0, 100, 224, 0.38)',
              transition: 'transform .12s, box-shadow .12s'
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ background: '#fff', color: '#0064E0', fontWeight: 900, fontSize: 11, padding: '2px 6px', borderRadius: 4 }}>FB</span>
              <span>{v ? 'Chat với Nhân viên trên Fanpage Daiichi' : 'Chat on Daiichi Travel Fanpage'}</span>
            </span>
            <span style={{ fontSize: 11, background: 'rgba(255,255,255,0.22)', padding: '2px 8px', borderRadius: 10, fontWeight: 700 }}>Mở ngay ↗</span>
          </a>

          {/* Nút Chat Zalo OA */}
          <a
            href="https://zalo.me/633406871869836720"
            target="_blank"
            rel="noopener noreferrer"
            onClick={async () => { await copyChatToClipboard(); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: '#0068FF',
              color: '#fff',
              padding: '8px 12px',
              borderRadius: 8,
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: 12,
              boxShadow: '0 2px 6px rgba(0, 104, 255, 0.22)',
              transition: 'transform .12s'
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ background: '#fff', color: '#0068FF', fontWeight: 900, fontSize: 10, padding: '1px 5px', borderRadius: 4 }}>Zalo</span>
              <span>{v ? 'Chat Zalo OA Daiichi Travel' : 'Chat via Zalo OA'}</span>
            </span>
            <span style={{ fontSize: 11, opacity: 0.9 }}>Mở OA ↗</span>
          </a>

          {/* Nút Chat WhatsApp (Khách Quốc tế & Nội địa) */}
          <a
            href="https://wa.me/84961004709"
            target="_blank"
            rel="noopener noreferrer"
            onClick={async () => { await copyChatToClipboard(); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: '#25D366',
              color: '#fff',
              padding: '8px 12px',
              borderRadius: 8,
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: 12,
              boxShadow: '0 2px 6px rgba(37, 211, 102, 0.28)',
              transition: 'transform .12s'
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ background: '#fff', color: '#25D366', fontWeight: 900, fontSize: 10, padding: '1px 5px', borderRadius: 4 }}>WA</span>
              <span>{v ? 'Chat WhatsApp (+84 961 004 709)' : 'Chat on WhatsApp (+84 961 004 709)'}</span>
            </span>
            <span style={{ fontSize: 11, opacity: 0.9 }}>Mở WA ↗</span>
          </a>

          {/* Nút Gọi Hotline */}
          <a
            href="tel:19009070"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: '#10B981',
              color: '#fff',
              padding: '8px 12px',
              borderRadius: 8,
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: 12,
              boxShadow: '0 2px 6px rgba(16, 185, 129, 0.22)',
              transition: 'transform .12s'
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>📞</span>
              <span>{v ? 'Gọi Hotline khẩn cấp 24/7' : 'Call 24/7 Hotline'}</span>
            </span>
            <span style={{ fontSize: 11, opacity: 0.9 }}>1900 9070 ↗</span>
          </a>
        </div>
      </div>
    );
  };

    // Helper to render inline text with URLs, Markdown links & Payment buttons
  const renderFormattedPart = (textPart, pIdx) => {
    if (!textPart) return null;
    if (textPart.startsWith('**') && textPart.endsWith('**')) {
      return <strong key={pIdx} style={{ color: 'var(--navy)', fontWeight: 700 }}>{textPart.slice(2, -2)}</strong>;
    }

    // Match markdown links [text](url) OR raw URLs https?://...
    const urlPattern = /(\[[^\]]+\]\(https?:\/\/[^\s\)]+\)|https?:\/\/[^\s\)\],]+)/g;
    const subParts = textPart.split(urlPattern);
    if (subParts.length <= 1) return textPart;

    return (
      <React.Fragment key={pIdx}>
        {subParts.map((sub, sIdx) => {
          if (!sub) return null;
          let targetUrl = '';
          let linkLabel = '';

          const mdMatch = sub.match(/^\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)$/);
          if (mdMatch) {
            linkLabel = mdMatch[1];
            targetUrl = mdMatch[2];
          } else if (/^https?:\/\/[^\s\)\],]+$/i.test(sub)) {
            targetUrl = sub;
            linkLabel = sub;
          } else {
            return sub;
          }

          const isPaymentLink = targetUrl.includes('daiichitravel.web.app/pay/');
          if (isPaymentLink) {
            return (
              <span key={sIdx} style={{ display: 'block', margin: '8px 0' }}>
                <a
                  href={targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                    color: '#ffffff',
                    padding: '8px 16px',
                    borderRadius: 8,
                    textDecoration: 'none',
                    fontWeight: 700,
                    fontSize: 12.5,
                    boxShadow: '0 3px 10px rgba(2, 132, 199, 0.35)',
                    wordBreak: 'break-all'
                  }}
                >
                  <span>💳 {v ? 'Thanh toán trực tuyến ngay' : 'Pay Online Now'}</span>
                  <span style={{ fontSize: 11 }}>↗</span>
                </a>
              </span>
            );
          }

          return (
            <a
              key={sIdx}
              href={targetUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#0284c7',
                textDecoration: 'underline',
                fontWeight: 600,
                wordBreak: 'break-all'
              }}
            >
              {linkLabel}
            </a>
          );
        })}
      </React.Fragment>
    );
  };

  // Helper to render formatted text (bold, bullets, links, payment buttons) & Human Contact Card
  const renderMessageContent = (text, isHuman) => {
    if (!text && !isHuman) return null;
    const hasHumanCard = Boolean(isHuman || (text && text.includes('[HUMAN_CONNECT_CARD]')));
    const rawText = text || (v ? 'Dạ, em chuyển tiếp yêu cầu đến nhân viên tư vấn của Daiichi Travel. Quý khách vui lòng chọn kênh liên hệ trực tiếp bên dưới để được chuyên viên hỗ trợ ngay lập tức ạ:' : 'I have transferred your request to our Daiichi Travel travel specialist. Please select a direct contact option below:');
    const cleanText = rawText.replace(/\[HUMAN_CONNECT_CARD\]/g, '').trim();

    return (
      <div>
        {cleanText.split('\n').map((line, lIdx) => {
          // Parse **bold** parts
          const parts = line.split(/(\*\*.*?\*\*)/g);
          return (
            <span key={lIdx} style={{ display: 'block', minHeight: line.trim() ? 'auto' : '8px' }}>
              {parts.map((p, pIdx) => renderFormattedPart(p, pIdx))}
            </span>
          );
        })}
        {hasHumanCard && renderHumanCard()}
      </div>
    );
  };

  return (
    <div className="dt-chat-root" style={{ position: 'fixed', right: 20, bottom: 20, zIndex: 999, fontFamily: 'var(--font-ui)' }}>
      {/* Floating Action Buttons: Hotline + Zalo + WhatsApp (tất cả dẫn về kênh có nhân viên hỗ trợ trực tiếp) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
        {/* Hotline 1900 9070 */}
        <a href="tel:19009070" title="Gọi Hotline 1900 9070" aria-label="Gọi Hotline 1900 9070" style={{ width: 48, height: 48, borderRadius: '50%', background: '#10B981', color: '#fff', boxShadow: '0 6px 18px rgba(16, 185, 129, 0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', fontSize: 22, border: '2px solid rgba(255,255,255,0.85)', transition: 'transform .15s' }}>
          📞
        </a>

        {/* Zalo OA */}
        <a
          href="https://zalo.me/633406871869836720"
          target="_blank"
          rel="noopener noreferrer"
          title="Chat Zalo OA Daiichi Travel"
          aria-label="Chat Zalo OA Daiichi Travel"
          style={{ width: 48, height: 48, borderRadius: '50%', background: '#0068FF', color: '#fff', boxShadow: '0 6px 18px rgba(0, 104, 255, 0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', fontWeight: 800, fontSize: 13, border: '2px solid rgba(255,255,255,0.85)', transition: 'transform .15s' }}
        >
          Zalo
        </a>

        {/* WhatsApp (+84 961 004 709) — Official WhatsApp Logo */}
        <a
          href="https://wa.me/84961004709"
          target="_blank"
          rel="noopener noreferrer"
          title="Chat WhatsApp (+84 961 004 709)"
          aria-label="Chat WhatsApp (+84 961 004 709)"
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            background: '#25D366',
            color: '#fff',
            boxShadow: '0 6px 18px rgba(37, 211, 102, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textDecoration: 'none',
            border: '2px solid rgba(255,255,255,0.85)',
            transition: 'transform .15s'
          }}
          onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.92)')}
          onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <svg width="26" height="26" viewBox="0 0 32 32" fill="#FFFFFF" aria-hidden="true">
            <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.347.613 4.64 1.773 6.667L2.667 29.333l6.827-1.787A13.27 13.27 0 0 0 16.002 29.333c7.36 0 13.333-5.973 13.333-13.333S23.362 2.667 16.002 2.667zm0 24.4a11.02 11.02 0 0 1-5.627-1.547l-.4-.24-4.053 1.067 1.08-3.947-.267-.413A11.02 11.02 0 0 1 4.935 16c0-6.107 4.96-11.067 11.067-11.067 6.107 0 11.067 4.96 11.067 11.067 0 6.107-4.96 11.067-11.067 11.067zm6.067-8.28c-.333-.16-1.973-.973-2.28-1.08-.307-.12-.533-.173-.76.16-.227.333-.867 1.08-1.067 1.307-.2.227-.387.253-.72.093-.333-.16-1.4-.52-2.667-1.653-.987-.88-1.653-1.96-1.853-2.293-.2-.333-.027-.52.147-.68.147-.147.333-.387.493-.587.173-.187.227-.333.333-.56.12-.227.053-.413-.027-.587-.08-.16-.76-1.827-1.04-2.507-.267-.653-.547-.56-.76-.573-.2-.013-.427-.013-.653-.013s-.6.08-.92.413c-.307.333-1.2 1.173-1.2 2.867 0 1.693 1.227 3.333 1.4 3.56.173.227 2.413 3.693 5.853 5.173.813.36 1.453.573 1.947.733.827.267 1.573.227 2.16.133.667-.093 1.973-.8 2.253-1.587.28-.773.28-1.44.2-1.587-.08-.133-.307-.227-.64-.387z" />
          </svg>
        </a>
      </div>

      {/* Floating Toast Notice khi sao chép thành công */}
      {copiedNotice && !open && (
        <div style={{
          position: 'fixed',
          bottom: 90,
          right: 24,
          background: '#064E3B',
          color: '#ECFDF5',
          padding: '10px 14px',
          borderRadius: 10,
          boxShadow: '0 10px 25px rgba(0,0,0,0.25)',
          fontSize: 12,
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          zIndex: 1001,
          maxWidth: 320
        }}>
          <span>✅</span>
          <span style={{ flex: 1, lineHeight: 1.4 }}>
            {v ? 'Đã sao chép nội dung trao đổi! Hãy bấm Dán (Paste) vào Zalo nhé.' : 'Chat summary copied! Please paste it into Zalo.'}
          </span>
          <button onClick={() => setCopiedNotice(false)} style={{ background: 'none', border: 0, color: '#A7F3D0', fontSize: 13, cursor: 'pointer', padding: '0 2px' }}>✕</button>
        </div>
      )}
    </div>
  );
}

/* ---------- self-service cancel / change (policy-aware) ---------- */
function TicketActions({ bk, nav, onUpdate }) {
  const t = (k) => I18N.t(k);
  const [confirming, setConfirming] = useState(false);
  const [done, setDone] = useState(false);
  if (bk.cancelled) return null;
  const dep = new Date(bk.date + 'T' + (bk.timeGo || '23:59'));
  const hoursLeft = (dep - Date.now()) / 36e5;
  /* cruise ngủ đêm: 100% nếu >7 ngày, 50% nếu >3 ngày, dưới 3 ngày chỉ đổi ngày · còn lại: chính sách 12h */
  let refundPct, policyMsg;
  if (bk.kind === 'luxury') {
    const daysLeft = hoursLeft / 24;
    if (daysLeft > 7) { refundPct = 100; policyMsg = '🟢 ' + t('cancel_cruise_full'); }
    else if (daysLeft > 3) { refundPct = 50; policyMsg = '🟡 ' + t('cancel_cruise_half'); }
    else { refundPct = 0; policyMsg = '🟡 ' + t('cancel_cruise_none'); }
  } else {
    refundPct = hoursLeft > 12 ? 100 : 0;
    policyMsg = refundPct ? '🟢 ' + t('cancel_free') : '🟡 ' + t('cancel_late');
  }
  const refundable = refundPct > 0;
  const refundAmt = Math.round(bk.total * refundPct / 100);
  const doCancel = () => {
    bk.cancelled = true;
    bk.cancelledAt = new Date().toISOString();
    bk.refundPct = refundPct;
    DT_STORE.save(bk);
    setDone(true);
    if (onUpdate) onUpdate();
  };
  if (done) return (
    <div className="dt-panel" style={{ marginTop: 14, borderColor: 'var(--ok)', background: 'var(--ok-soft)' }} data-screen-label="Đã huỷ vé">
      <b style={{ color: 'var(--ok)', fontSize: 14 }}>✓ {t('cancelled_done')}</b>
    </div>
  );
  return (
    <div className="dt-panel" style={{ marginTop: 14 }} data-comment-anchor="ticket-actions">
      <div style={{ fontSize: 12.5, color: 'var(--ink-2)', lineHeight: 1.6, marginBottom: 12 }}>
        {policyMsg}
      </div>
      {!confirming ? (
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="dt-btn ghost" onClick={() => nav('bus')}>{t('change_trip')}</button>
          {refundable && <button className="dt-btn ghost" style={{ color: 'var(--bad)', borderColor: 'var(--bad)' }} onClick={() => setConfirming(true)}>{t('cancel_ticket')}</button>}
        </div>
      ) : (
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--bad)' }}>{t('cancel_ticket')} {bk.code} — {refundPct === 100 ? I18N.fmtPrice(refundAmt) : I18N.fmtPrice(refundAmt) + ' (' + t('refund_half_note') + ')'}?</span>
          <button className="dt-btn" style={{ background: 'var(--bad)' }} onClick={doCancel}>{t('confirm_cancel')}</button>
          <button className="dt-btn ghost" onClick={() => setConfirming(false)}>{t('keep_ticket')}</button>
        </div>
      )}
    </div>
  );
}

/* ---------- private charter request ---------- */
function CharterPage({ nav }) {
  const t = (k) => I18N.t(k);
  const VEHS = ['Limousine 11 chỗ', 'Limousine 34 chỗ', 'Bus 45 chỗ', 'Tàu cao tốc', 'Tàu day cruise (84 khách)', 'Daiichi Luxury Cruise 5★ (32 suite)'];
  const [f, setF] = useState({ veh: VEHS[0], date: '2026-06-25', pax: 15, name: '', phone: '', note: '' });
  const [sent, setSent] = useState(false);
  const ok = f.name.trim().length > 1 && f.phone.trim().length >= 9;
  const S = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = () => {
    try {
      const reqs = JSON.parse(localStorage.getItem('dt_charter') || '[]');
      reqs.push({ ...f, at: new Date().toISOString() });
      localStorage.setItem('dt_charter', JSON.stringify(reqs));
    } catch (e) {}
    if (window.DaiichiTracking && typeof window.DaiichiTracking.trackContact === 'function') {
      window.DaiichiTracking.trackContact({ phone: f.phone, name: f.name }, 'charter_request', f.veh);
    }
    setSent(true);
  };
  return (
    <div className="dt-page" data-screen-label="Thuê nguyên chuyến" style={{ maxWidth: 760 }}>
      <div className="dt-kicker">DAIICHI CHARTER · B2B & GROUPS</div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, color: 'var(--navy)', marginBottom: 8 }}>{t('charter_title')}</h2>
      <p style={{ color: 'var(--ink-2)', fontSize: 14, lineHeight: 1.65, marginBottom: 20 }}>{t('charter_sub')}</p>
      {sent ? (
        <div className="dt-panel" style={{ borderColor: 'var(--ok)', background: 'var(--ok-soft)' }}>
          <b style={{ color: 'var(--ok)', fontSize: 15 }}>{t('charter_done')}</b>
        </div>
      ) : (
        <div className="dt-panel">
          <div className="dt-form-grid">
            <div className="dt-field"><label>{t('charter_veh')}</label>
              <select value={f.veh} onChange={S('veh')}>{VEHS.map((v) => <option key={v}>{v}</option>)}</select>
            </div>
            <div className="dt-field"><label>{t('s_date')}</label><input type="date" value={f.date} onChange={S('date')} /></div>
            <div className="dt-field"><label>{t('s_pax')}</label><input type="number" min="7" max="200" value={f.pax} onChange={S('pax')} /></div>
            <div className="dt-field"><label>{t('phone')} *</label><input value={f.phone} onChange={S('phone')} placeholder="09xx xxx xxx" /></div>
            <div className="dt-field"><label>{t('full_name')} *</label><input value={f.name} onChange={S('name')} placeholder="Nguyễn Văn A / Công ty ABC" /></div>
            <div className="dt-field full"><label>{t('note')}</label><input value={f.note} onChange={S('note')} placeholder={I18N.lang === 'vi' ? 'VD: đám cưới 40 khách, đón phố cổ, có trẻ em…' : 'e.g. wedding for 40, Old Quarter pickup…'} /></div>
          </div>
          <button className="dt-btn gold" style={{ marginTop: 16, padding: '13px 28px' }} disabled={!ok} onClick={send}>{t('charter_send')}</button>
        </div>
      )}
    </div>
  );
}

/* ---------- public careers / recruitment page ---------- */
function CareerPage({ nav }) {
  const t = (k) => I18N.t(k);
  const POS = ['HDV thời vụ (27/5–02/8)', 'Thuyền viên thời vụ', 'NV quầy vé thời vụ', 'Phụ xe thời vụ', 'Tài xế hạng D (chính thức)', 'HDV chính thức', 'Khác'];
  const [f, setF] = useState({ pos: POS[0], name: '', phone: '', exp: '' });
  const [sent, setSent] = useState(false);
  const ok = f.name.trim().length > 1 && f.phone.trim().length >= 9;
  const S = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = () => {
    try {
      const a = JSON.parse(localStorage.getItem('dt_applicants') || '[]');
      a.push({ ...f, at: new Date().toISOString() });
      localStorage.setItem('dt_applicants', JSON.stringify(a));
    } catch (e) {}
    if (window.DaiichiTracking && typeof window.DaiichiTracking.trackContact === 'function') {
      window.DaiichiTracking.trackContact({ phone: f.phone, name: f.name }, 'career_application', f.pos);
    }
    setSent(true);
  };
  return (
    <div className="dt-page" data-screen-label="Tuyển dụng" style={{ maxWidth: 720 }}>
      <div className="dt-kicker">DAIICHI TRAVEL · HR</div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, color: 'var(--navy)', marginBottom: 8 }}>{t('careers')}</h2>
      <p style={{ color: 'var(--ink-2)', fontSize: 14, lineHeight: 1.65, marginBottom: 20 }}>{t('careers_sub')}</p>
      {sent ? (
        <div className="dt-panel" style={{ borderColor: 'var(--ok)', background: 'var(--ok-soft)' }}>
          <b style={{ color: 'var(--ok)', fontSize: 15 }}>{t('apply_done')}</b>
        </div>
      ) : (
        <div className="dt-panel">
          <div className="dt-form-grid">
            <div className="dt-field"><label>{t('position')}</label>
              <select value={f.pos} onChange={S('pos')}>{POS.map((p) => <option key={p}>{p}</option>)}</select>
            </div>
            <div className="dt-field"><label>{t('phone')} *</label><input value={f.phone} onChange={S('phone')} placeholder="09xx xxx xxx" /></div>
            <div className="dt-field"><label>{t('full_name')} *</label><input value={f.name} onChange={S('name')} placeholder="Nguyễn Văn A" /></div>
            <div className="dt-field"><label>{t('note')}</label><input value={f.exp} onChange={S('exp')} placeholder={I18N.lang === 'vi' ? 'Kinh nghiệm, ngoại ngữ…' : 'Experience, languages…'} /></div>
          </div>
          <button className="dt-btn gold" style={{ marginTop: 16, padding: '13px 28px' }} disabled={!ok} onClick={send}>{t('apply_send')}</button>
          <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 10 }}>
            {I18N.lang === 'vi' ? 'Hồ sơ đổ thẳng vào pipeline tuyển dụng của bộ phận nhân sự (Back Office).' : 'Applications flow straight into the HR recruitment pipeline.'}
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { DT_CART, CartButton, UserButton, CartPage, ReviewBlock, AccountPage, NotifyTimeline, ChatWidget, pickUpsell, TicketActions, CharterPage, CareerPage });
