// ============================================================
//  PORTFOLIO SCRIPT — n8n & AI Developer
// ============================================================

/* ──────────────────────────────────────
   1. PARTICLE CANVAS BACKGROUND
────────────────────────────────────── */
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const PARTICLE_COUNT = 80;
  const particles = [];

  class Particle {
    constructor() { this.reset(true); }
    reset(init = false) {
      this.x = Math.random() * canvas.width;
      this.y = init ? Math.random() * canvas.height : canvas.height + 10;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = -(Math.random() * 0.5 + 0.2);
      this.radius = Math.random() * 1.5 + 0.5;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.5 ? '0, 212, 255' : '0, 255, 204';
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.y < -10) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  // Connection lines
  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          const alpha = (1 - dist / 100) * 0.08;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ──────────────────────────────────────
   2. NAVBAR SCROLL EFFECT
────────────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

/* ──────────────────────────────────────
   3. HAMBURGER MENU
────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close on link click (mobile)
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ──────────────────────────────────────
   4. SMOOTH SCROLLING
────────────────────────────────────── */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const offset = 80;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}

// Attach to all nav links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const id = a.getAttribute('href').slice(1);
    scrollToSection(id);
  });
});
window.addEventListener('load',()=>{
document.getElementById('loader').style.display='none';
});
/* ──────────────────────────────────────
   5. SCROLL REVEAL ANIMATIONS
────────────────────────────────────── */
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, (entry.target.dataset.delay || 0) * 1);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
);

// Stagger children
document.querySelectorAll('.services-grid, .projects-grid, .testimonials-grid, .pricing-grid, .about-cards, .contact-options').forEach(grid => {
  grid.querySelectorAll('.reveal').forEach((el, i) => {
    el.dataset.delay = i * 80;
    el.style.transitionDelay = `${i * 80}ms`;
  });
});

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ──────────────────────────────────────
   6. COUNTER ANIMATION (STATS)
────────────────────────────────────── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current >= target) clearInterval(timer);
  }, 16);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('[data-target]').forEach(animateCounter);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsEl = document.querySelector('.hero-stats');
if (statsEl) statsObserver.observe(statsEl);

/* ──────────────────────────────────────
   7. PROJECT FILTER
────────────────────────────────────── */
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Active state
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      const cats = card.dataset.categories || '';
      const show = filter === 'all' || cats.includes(filter);

      if (show) {
        card.classList.remove('hidden-card');
        card.style.animation = 'none';
        card.offsetHeight; // reflow
        card.style.animation = 'fadeInUp 0.4s ease forwards';
      } else {
        card.classList.add('hidden-card');
      }
    });
  });
});

// Inject fadeInUp keyframe dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);

/* ──────────────────────────────────────
   8. PRICING TOGGLE
────────────────────────────────────── */
let isOnetime = false;

function togglePricing() {
  isOnetime = !isOnetime;
  const toggleBtn = document.getElementById('pricingToggle');
  toggleBtn.classList.toggle('active', isOnetime);

  document.querySelectorAll('.monthly-price').forEach(el => {
    el.classList.toggle('hidden', isOnetime);
  });
  document.querySelectorAll('.onetime-price').forEach(el => {
    el.classList.toggle('hidden', !isOnetime);
  });

  // Highlight active label
  document.getElementById('label-monthly').style.color = isOnetime ? 'var(--text-muted)' : 'var(--text-primary)';
  document.getElementById('label-onetime').style.color = isOnetime ? 'var(--text-primary)' : 'var(--text-muted)';
}

/* ──────────────────────────────────────
   9. CONTACT FORM
────────────────────────────────────── */
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const success = document.getElementById('formSuccess');

  // Simulate submission
  btn.disabled = true;
  btn.innerHTML = '<span>جاري الإرسال...</span>';

  setTimeout(() => {
    e.target.reset();
    btn.disabled = false;
    btn.innerHTML = '<span>أرسل الطلب</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>';
    success.classList.remove('hidden');
    setTimeout(() => success.classList.add('hidden'), 4000);
  }, 1500);
}

/* ──────────────────────────────────────
   10. AI CHAT WIDGET
────────────────────────────────────── */
let chatOpen = false;

// ── Contact info (edit here only) ──────────────────────────
const WHATSAPP_NUMBER = '201127069637';   // رقم الواتساب (بدون +)
const CASH_NUMBER     = '01039744288';    // رقم الكاش
const WHATSAPP_LINK   = `https://wa.me/${WHATSAPP_NUMBER}`;
const DISPLAY_NUMBER  = '01127069637';    // للعرض

// رسالة التواصل (تُستخدم في أكتر من مكان)
const CONTACT_MSG =
  `تواصل معي مباشرة على واتساب 📲<br>` +
  `<strong>📞 ${DISPLAY_NUMBER}</strong><br>` +
  `<a href="${WHATSAPP_LINK}" target="_blank" ` +
  `style="display:inline-flex;align-items:center;gap:6px;margin-top:8px;` +
  `background:linear-gradient(135deg,#00d4ff,#00ffcc);color:#000;` +
  `padding:8px 16px;border-radius:8px;font-weight:700;text-decoration:none;font-size:0.85rem;">` +
  `💬 ابدأ محادثة الآن</a>`;

const CASH_MSG =
  `رقم الكاش الخاص بي 💳<br>` +
  `<strong>📱 ${CASH_NUMBER}</strong><br>` +
  `<span style="font-size:0.8rem;color:var(--text-muted)">Vodafone Cash / InstaPay</span>`;

// ── Keywords map ─────────────────────────────────────────────
// كل مجموعة: { keywords: [...], response: "..." }
const INTENT_MAP = [
  {
    keywords: [ 'تواصل', 'واتساب', 'whatsapp', 'اتصل', 'كلم', 'تليفون', 'موبايل', 'ازاي اتواصل', 'كيف اتواصل', 'ارسل', 'ابعت'],
    response: CONTACT_MSG
  },
  {
    keywords: ['كاش', 'cash', 'فودافون', 'vodafone','رقم الكاش', 'instapay', 'دفع', 'تحويل', 'فلوس', 'كيفية الدفع', 'طريقة الدفع'],
    response: CASH_MSG
  },
  {
    keywords: ['خدمات', 'خدمة', 'بتقدم ايه', 'ماذا تقدم', 'ايه اللي', 'تعمل ايه', 'تعمل إيه'],
    response: 'أقدم 4 خدمات رئيسية 🚀<br>🔄 <strong>أتمتة الأعمال</strong> — Workflows كاملة بـ n8n<br>🤖 <strong>AI Chatbots</strong> — بوتات ذكية لواتساب والمواقع<br>📈 <strong>CRM & Lead Generation</strong> — أنظمة متابعة العملاء<br>🏗️ <strong>SaaS Design</strong> — منصات كاملة للأعمال<br><br>أيها يهمك أكثر؟'
  },
  {
    keywords: ['سعر', 'تكلفة', 'كام', 'بكام', 'كم', 'pricing', 'ميزانية', 'اشتري', 'اشترك'],
    response: 'الأسعار تبدأ من 💰<br>🟢 <strong>Starter:</strong>+1000 EGP/شهر أو +10000 EGP دفعة<br>🔵 <strong>Business:</strong>+2500 EGP/شهر +25000 EGP أو  دفعة<br>🟣 <strong>Full SaaS:</strong> +6000 EGP/شهر أو +60000 EGP دفعة<br><br>للحصول على سعر دقيق لمشروعك:<br>' + CONTACT_MSG
  },
  {
    keywords: ['وقت', 'مدة', 'كم يستغرق', 'متى', 'وقتاش', 'امتى', 'ينتهي'],
    response: '⏱️ مدة التنفيذ حسب المشروع:<br>⚡ <strong>بسيط:</strong> 1–2 أسبوع<br>📦 <strong>متوسط:</strong> 2–4 أسابيع<br>🏗️ <strong>كامل (SaaS):</strong> 4–8 أسابيع<br><br>كل مشروع بجدول زمني واضح من اليوم الأول ✅'
  },
  {
    keywords: ['n8n', 'ان 8 ان', 'workflow', 'ورك فلو', 'أتمتة', 'اتمتة', 'automation'],
    response: '⚙️ n8n هي أداة الأتمتة الأساسية اللي بشتغل بيها.<br>بقدر أربط <strong>أي APIs</strong> مع بعض — واتساب، Gmail، CRM، Sheets، وغيرها — في Workflow واحد ذكي بيشتغل لوحده! 🤖'
  },
  {
    keywords: ['ai', 'ذكاء اصطناعي', 'ذكاء', 'chatgpt', 'openai', 'gemini', 'langchain'],
    response: '🧠 بدمج أحدث نماذج الذكاء الاصطناعي في مشاريعي:<br>• <strong>OpenAI GPT-4</strong> — للفهم والرد الذكي<br>• <strong>Google Gemini</strong> — للتحليل متعدد الوسائط<br>• <strong>LangChain</strong> — لبناء AI Agents متقدمة<br><br>النتيجة؟ نظام يفكر ويتصرف لوحده! 🚀'
  },
  {
    keywords: ['مرحبا', 'هلا', 'السلام', 'أهلا', 'اهلا', 'hi', 'hello', 'hey', 'مساء', 'صباح'],
    response: 'أهلاً وسهلاً! 👋😊<br>أنا مساعد AI للمطور المتخصص في الأتمتة.<br>كيف يمكنني مساعدتك اليوم؟'
  },
  {
    keywords: ['مشاريع', 'أعمال', 'portfolio', 'بورتفوليو', 'سابقة', 'أمثلة', 'examples'],
    response: '💼 من أبرز مشاريعي:<br>⚖️ نظام توليد عملاء لمكاتب المحاماة<br>💬 WhatsApp CRM ذكي<br>✍️ محرك إنشاء محتوى بالـ AI<br>🏥 نظام حجز مواعيد للعيادات<br>🏘️ منصة إدارة عقارات ذكية<br><br>تقدر تشوف التفاصيل الكاملة في قسم المشاريع ⬆️'
  }
];
// ===============================
// 🧠 AI LAYER (UPGRADE ENGINE)
// ===============================

let leadData = {
  name: "",
  phone: "",
  interest: "",
  budget: "",
  score: 0
};

function detectDomain(text) {
  const t = text.toLowerCase();

  if (t.includes("محام") || t.includes("law")) return "law";
  if (t.includes("عياده") || t.includes("clinic")) return "clinic";
  if (t.includes("عقار") || t.includes("real")) return "realestate";
  if (t.includes("متجر") || t.includes("shop") || t.includes("ecom")) return "ecommerce";

  return "general";
}

function generateSmartAdvice(domain) {
  const map = {
    law: `
⚖️ أنظمة مكاتب المحاماة:
• نظام أتمتة استقبال العملاء
• محرك توزيع القضايا
• سير عمل إنشاء العقود
• نظام إنشاء عقود عدم الإفصاح تلقائيًا
• تعبئة نماذج المحكمة تلقائيًا
• نظام مراجعة المستندات والامتثال
• مساعد استقبال قانوني شات بوت
• بوت دعم قانوني على واتساب
• نظام تتبع القضايا
• سير عمل جمع الأدلة
• نظام تذكير بالمواعيد النهائية
• أتمتة إدارة علاقات العملاء للمحاماة
• أتمتة متابعة العملاء
• نظام الفواتير والمدفوعات
• دمج التوقيع الإلكتروني
• نظام فحص تضارب القضايا
• تلخيص الأبحاث القانونية
• نظام تحليل الشكاوى
• إشعارات حالة القضايا
• أتمتة مهام المساعد القانوني
• تنظيم ملفات القضايا للمحكمة
• نظام إدارة إصدارات المستندات القانونية
• مساعد قانوني بالذكاء الاصطناعي
• نظام جمع العملاء من قنوات متعددة
• سير عمل مراقبة الامتثال
• محلل مخاطر بنود العقود
• توليد ملخصات القضايا تلقائيًا
• نظام إنشاء التقارير القانونية
• سير عمل ترجمة المستندات القانونية
• استخراج الأدلة من الصور والمستندات (OCR)
• نظام تأهيل العملاء الجدد
• موقع كامل لمكتب محاماه
  ( على حسب احتياج المكتب )
`,

    clinic: `
🏥 أنظمة العيادات:
نظام حجز المواعيد التلقائي•
• إدارة جدول الأطباء
• تذكير المواعيد للمرضى
• نظام تسجيل المرضى الجدد
• ملف طبي إلكتروني تلقائي
• متابعة حالات المرضى
• نظام تحويل المرضى بين الأطباء
• إدارة نتائج التحاليل
• إشعارات نتائج الفحوصات
• نظام استقبال واتساب للعيادة
• شات بوت طبي لاستقبال الاستفسارات
• فرز الحالات قبل الكشف (Triage System)
• نظام إدارة الدفع والفواتير
• تذكير جرعات الأدوية
• متابعة خطط العلاج
• نظام إدارة الطوارئ
• تسجيل الزيارات الطبية تلقائيًا
• تقارير العيادة اليومية
• إدارة المخزون الطبي
• تنبيهات نقص الأدوية
• نظام إدارة التأمين الطبي
• جمع تقييمات المرضى بعد الزيارة
• نظام إرسال الوصفات الطبية
• أرشفة الصور والأشعة
• تلخيص حالة المريض تلقائيًا
• نظام متابعة ما بعد العملية
• إدارة طلبات إعادة الحجز
• تنبيه عدم الحضور (No Show Alerts)
• نظام إدارة العروض والخدمات
• ربط العيادة بCRM طبي


`,

    realestate: `
🏡 أنظمة العقارات:
• إدارة الوحدات
• Lead generation
• CRM للمبيعات
• بوت رد تلقائي للعملاء
`,

    ecommerce: `
🛒 أنظمة المتاجر:
• إدارة الطلبات
• AI recommendations
• WhatsApp automation
• Customer tracking
`
  };

  return map[domain] || "💡 نقدر نبني لك نظام مخصص بالكامل حسب احتياجك";
}
// ── Smart match function ──────────────────────────────────────
function findResponse(text) {
  const lower = text.toLowerCase().trim();
  for (const intent of INTENT_MAP) {
    if (intent.keywords.some(kw => lower.includes(kw.toLowerCase()))) {
      return intent.response;
    }
  }
  // default fallback
  const defaults = [
    'سؤال ممتاز! 😊 للتفاصيل الكاملة تواصل معي مباشرة:<br>' + CONTACT_MSG,
    'شكراً لسؤالك! يمكنني مساعدتك في أسئلة عن الخدمات، الأسعار، أو التواصل 🤖',
    'حاولت أفهم سؤالك! 😅 جرب تسألني عن: الخدمات، الأسعار، مدة التنفيذ، أو التواصل.'
  ];
  return defaults[Math.floor(Math.random() * defaults.length)];
}

function toggleChat() {
  chatOpen = !chatOpen;
  const win = document.getElementById('chatWindow');
  const badge = document.querySelector('.chat-badge');
  win.classList.toggle('open', chatOpen);
  if (chatOpen && badge) badge.style.display = 'none';
}

function quickReply(text) {
  document.getElementById('chatInput').value = text;
  sendMessage();
}

function sendMessage() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, 'user');
  input.value = '';

 const domain = detectDomain(text);
const smartAdvice = generateSmartAdvice(domain);

// scoring lead
leadData.score += 10;
leadData.interest = domain;

let response = findResponse(text);

// لو سؤال عن مجال → نضيف ذكاء أعلى
if (["law","clinic","realestate","ecommerce"].includes(domain)) {
  response += "<br><br>" + smartAdvice;
  response += "<br><br>🔥 هل تحب أعمل لك تصور لنظام مناسب لمجالك؟";
  leadData.score += 20;
}

  setTimeout(() => {
    const typing = addTypingIndicator();
    setTimeout(() => {
      typing.remove();
      addMessage(response, 'bot');
    }, 700 + Math.random() * 500);
  }, 300);
}

function addMessage(text, sender) {
  const messages = document.getElementById('chatMessages');
  const msg = document.createElement('div');
  msg.className = `chat-msg ${sender}`;
  msg.innerHTML = `<div class="msg-bubble">${text}</div>`;
  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight;
  return msg;
}

function addTypingIndicator() {
  const messages = document.getElementById('chatMessages');
  const typing = document.createElement('div');
  typing.className = 'chat-msg bot';
  typing.innerHTML = `<div class="msg-bubble" style="display:flex;gap:4px;align-items:center;">
    <span style="width:6px;height:6px;background:var(--accent);border-radius:50%;animation:typing-dot 1s infinite 0s"></span>
    <span style="width:6px;height:6px;background:var(--accent);border-radius:50%;animation:typing-dot 1s infinite 0.2s"></span>
    <span style="width:6px;height:6px;background:var(--accent);border-radius:50%;animation:typing-dot 1s infinite 0.4s"></span>
  </div>`;
  messages.appendChild(typing);
  messages.scrollTop = messages.scrollHeight;

  // Inject keyframe
  if (!document.getElementById('typing-style')) {
    const s = document.createElement('style');
    s.id = 'typing-style';
    s.textContent = `@keyframes typing-dot {
      0%, 100% { transform: translateY(0); opacity: 0.5; }
      50% { transform: translateY(-4px); opacity: 1; }
    }`;
    document.head.appendChild(s);
  }
  return typing;
}

function handleChatKey(e) {
  if (e.key === 'Enter') sendMessage();
}

/* ──────────────────────────────────────
   11. FLOATING SECTION BACKGROUND GLOW
────────────────────────────────────── */
(function addFloatingGlows() {
  const sections = document.querySelectorAll('.section');
  sections.forEach((sec, i) => {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position: absolute;
      width: 500px;
      height: 500px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(0, 212, 255, 0.04) 0%, transparent 70%);
      pointer-events: none;
      top: ${i % 2 === 0 ? '-100px' : 'auto'};
      bottom: ${i % 2 !== 0 ? '-100px' : 'auto'};
      ${i % 2 === 0 ? 'right: -100px' : 'left: -100px'};
      z-index: 0;
    `;
    if (getComputedStyle(sec).position === 'static') {
      sec.style.position = 'relative';
    }
    sec.insertBefore(glow, sec.firstChild);
  });
})();

/* ──────────────────────────────────────
   12. TIMELINE STEP CONNECTOR ANIMATION
────────────────────────────────────── */
const timelineObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const icon = entry.target.querySelector('.timeline-icon');
      if (icon) {
        icon.style.transition = 'box-shadow 0.5s ease';
        icon.style.boxShadow = 'var(--glow)';
      }
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.timeline-item').forEach(item => timelineObserver.observe(item));

/* ──────────────────────────────────────
   13. ACTIVE NAV LINK ON SCROLL
────────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const activeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(a => a.classList.remove('active-nav'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active-nav');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => activeObserver.observe(s));

// Add active nav style
const navStyle = document.createElement('style');
navStyle.textContent = `.nav-links a.active-nav { color: var(--accent); }`;
document.head.appendChild(navStyle);

/* ──────────────────────────────────────
   14. CURSOR GLOW EFFECT (DESKTOP)
────────────────────────────────────── */
if (window.innerWidth > 768) {
  const cursorGlow = document.createElement('div');
  cursorGlow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0, 212, 255, 0.04) 0%, transparent 70%);
    pointer-events: none;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
    z-index: 0;
  `;
  document.body.appendChild(cursorGlow);

  document.addEventListener('mousemove', e => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  });
}

console.log('%c[AI.Dev] Portfolio loaded ✓', 'color: #00d4ff; font-family: monospace; font-size: 14px;');
function saveLead(name, phone) {
  leadData.name = name;
  leadData.phone = phone;

  console.log("LEAD:", leadData);

  if (leadData.score >= 30) {
    sendToN8n(leadData);
  }
}