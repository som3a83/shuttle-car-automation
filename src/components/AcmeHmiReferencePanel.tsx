import React, { useMemo, useState } from 'react';

type Language = 'ar' | 'en';

const pages = [
  { id: 'start.led', en: 'Fleet overview', ar: 'نظرة عامة على الأسطول', details: 'Mode, state, Wi-Fi, battery indicator, E-stop and horn asset.' },
  { id: 'P_1_OPER.led', en: 'Operation', ar: 'التشغيل', details: 'Manual / automatic mode, travel speed and position, PICK, DROP, MOVE FW, MOVE BW, shuffle, return and order steps.' },
  { id: 'P_1_OPES.led', en: 'Operation sequence', ar: 'تسلسل التشغيل', details: 'Auto-in / auto-out, loop modes, push-auto and push-single controls.' },
  { id: 'P_1_CONF.led', en: 'Configuration', ar: 'التهيئة', details: 'Shuttle speed, pallet density and pallet detection delay time.' },
  { id: 'P_1_DIAG.led', en: 'I/O diagnostics', ar: 'تشخيص إشارات الإدخال والإخراج', details: 'Short / long distance, pallet detection, rail end front/back and hoist up/down sensors.' },
  { id: 'P_1_DIGB.led', en: 'Battery diagnostics', ar: 'تشخيص البطارية', details: 'Voltage, current, charging capacity, cycles, environment / MOS temperature and cell min/max voltage and temperature.' },
  { id: 'P_1_DIGH.led', en: 'Hoist drive diagnostics', ar: 'تشخيص محرك الرفع', details: 'Drive fault, voltage, current, motor/driver temperature, encoder and communication status.' },
  { id: 'P_1_DIGT.led', en: 'Travel drive diagnostics', ar: 'تشخيص محرك الحركة', details: 'Drive fault, voltage, current, motor/driver temperature, encoder, following error and target reached.' },
  { id: 'P_1_ALST.led', en: 'Alarm list', ar: 'قائمة الإنذارات', details: 'Alarm / warning indication, E-stop state and reset-related screen assets.' },
  { id: 'P_1_STAT.led', en: 'Shuttle statistics', ar: 'إحصائيات الشاتل', details: 'Picks, drops and Auto / Manual / Standby / Fault state labels.' },
  { id: 'P_0_STAT.led', en: 'Fleet statistics', ar: 'إحصائيات الأسطول', details: 'Per-shuttle counters and fleet-level statistics.' }
] as const;

export default function AcmeHmiReferencePanel({ language }: { language: Language }) {
  const ar = language === 'ar';
  const [host, setHost] = useState('192.168.0.254');
  const [port, setPort] = useState('102');
  const [rack, setRack] = useState('0');
  const [slot, setSlot] = useState('1');
  const [expanded, setExpanded] = useState(false);
  const endpointValid = useMemo(() => /^(?:(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)$/.test(host.trim()) && /^\\d{1,5}$/.test(port) && Number(port) > 0 && Number(port) <= 65535, [host, port]);
  const config = `host=${host.trim()}\\nport=${port}\\nprotocol=Siemens S7 (ISO on TCP)\\nrack=${rack}\\nslot=${slot}`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(config);
    } catch {
      const area = document.createElement('textarea');
      area.value = config;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
  };
  return <section className="surface-card" style={{ margin: '16px 0', padding: 18, border: '1px solid var(--line, #334155)', borderRadius: 16 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <div>
        <span className="eyebrow">ACME HMI · SOURCE-BASED PROFILE</span>
        <h2 style={{ margin: '6px 0' }}>{ar ? 'ملف مرجعي لوحدة ACME' : 'ACME controller reference profile'}</h2>
        <p style={{ margin: 0, opacity: .75 }}>{ar ? 'مستخرج من ملفات شاشات HMI المرفقة وصورة إعداد الاتصال.' : 'Extracted from the supplied HMI screen files and connection screenshot.'}</p>
      </div>
      <span className="gateway-state gateway-state-pending">{ar ? 'مرجع غير مُعتمد ميدانيًا' : 'REFERENCE · NOT COMMISSIONED'}</span>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(135px,1fr))', gap: 10, marginTop: 16 }}>
      <label>{ar ? 'عنوان PLC' : 'PLC address'}<input value={host} onChange={e => setHost(e.target.value)} inputMode="decimal" /></label>
      <label>{ar ? 'المنفذ' : 'TCP port'}<input value={port} onChange={e => setPort(e.target.value)} inputMode="numeric" /></label>
      <label>Rack<input value={rack} onChange={e => setRack(e.target.value)} inputMode="numeric" /></label>
      <label>Slot<input value={slot} onChange={e => setSlot(e.target.value)} inputMode="numeric" /></label>
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
      <span className="gateway-readonly">Siemens S7 · ISO on TCP</span>
      <span className="gateway-readonly">Wi-Fi local network</span>
      <span className="gateway-readonly">Read-only commissioning target</span>
    </div>
    <p style={{ color: endpointValid ? 'var(--text-secondary, #94a3b8)' : '#f59e0b', margin: '12px 0 0' }}>
      {ar
        ? 'القيم الافتراضية من لقطة شاشة إعدادات ACME. الملف لا يحتوي خريطة DB/Tags أو عناوين قراءة؛ لذلك لا توجد قراءة PLC أو أوامر تحكم مفعلة هنا.'
        : 'Defaults are taken from the ACME connection screenshot. The supplied archive does not include a DB/tag read map; no PLC telemetry or control command is enabled here.'}
    </p>
    {!endpointValid && <p role="alert" style={{ color: '#f59e0b' }}>{ar ? 'تحقق من عنوان IP والمنفذ.' : 'Check the IP address and TCP port.'}</p>}
    <button className="btn-secondary" type="button" disabled={!endpointValid} onClick={() => void copy()}>{ar ? 'نسخ إعداد الاتصال' : 'Copy connection profile'}</button>
    <button className="btn-secondary" type="button" style={{ marginInlineStart: 8 }} onClick={() => setExpanded(v => !v)}>{expanded ? (ar ? 'إخفاء صفحات HMI' : 'Hide HMI pages') : (ar ? 'عرض صفحات HMI المكتشفة' : 'Show extracted HMI pages')}</button>
    {expanded && <div style={{ display: 'grid', gap: 8, marginTop: 14 }}>
      {pages.map(page => <article key={page.id} style={{ padding: 12, borderRadius: 10, background: 'var(--panel, rgba(15,23,42,.55))', border: '1px solid var(--line, #334155)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}><strong>{ar ? page.ar : page.en}</strong><code>{page.id}</code></div>
        <small style={{ opacity: .8 }}>{page.details}</small>
      </article>)}
    </div>}
  </section>;
}
