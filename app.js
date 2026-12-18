document.addEventListener('DOMContentLoaded', () => {
  // FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        const btn = other.querySelector('.faq-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Topic chips selector
  let selectedTopic = 'הריון ואחרי לידה';
  const chips = document.querySelectorAll('.topic-chip');
  function selectTopic(topicName) {
    selectedTopic = topicName;
    chips.forEach((chip) => {
      const active = chip.dataset.topic === topicName;
      chip.classList.toggle('active', active);
      chip.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      selectTopic(chip.dataset.topic || chip.textContent.trim());
    });
  });

  // Specialty card quick-select buttons
  document.querySelectorAll('[data-select-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const topic = btn.getAttribute('data-select-topic');
      if (topic) selectTopic(topic);
      const contact = document.getElementById('contact');
      if (contact) contact.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Smart WhatsApp Form
  const form = document.getElementById('wa-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('client-name')?.value || '').trim();
      const timePref = (document.getElementById('time-pref')?.value || '').trim();
      const note = (document.getElementById('client-note')?.value || '').trim();

      const parts = ['שלום יעל, אשמח לפרטים ולתיאום פגישה בקליניקה.'];
      if (name) parts.push('שם: ' + name);
      if (selectedTopic) parts.push('נושא הפנייה: ' + selectedTopic);
      if (timePref) parts.push('זמן נוח לחזרה: ' + timePref);
      if (note) parts.push('פרטים נוספים: ' + note);

      const text = encodeURIComponent(parts.join('\n'));
      window.open('https://wa.me/972503003623?text=' + text, '_blank', 'noopener,noreferrer');
    });
  }
});
