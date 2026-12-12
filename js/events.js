/* =========================================================
   Reunion Hub Renderer
   ========================================================= */

(function () {
  'use strict';

  function renderEvents() {
    const container = document.getElementById('event-list');
    if (!container || !window.MAWELA_DATA) return;

    container.innerHTML = window.MAWELA_DATA.events.map(ev => {
      // Determine styling for past vs upcoming events
      const dateStyle = ev.upcoming ? '' : 'style="background: var(--wood-brown);"';
      
      // Only render the badge if it actually exists in the data
      const badgeHTML = ev.badge ? `<span class="event-badge">${ev.badge}</span>` : '';
      
      return `
        <div class="event-item">
          <div class="event-date" ${dateStyle}>
            <span class="event-day">${ev.day}</span>
            <span class="event-month">${ev.month}</span>
          </div>
          <div class="event-info">
            <div class="event-title">${ev.title}</div>
            <div class="event-desc">${ev.description}</div>
          </div>
          ${badgeHTML}
        </div>
      `;
    }).join('');
  }

  // Initialize when DOM is ready
  document.addEventListener('DOMContentLoaded', () => {
    renderEvents();

    // Add simple interactivity to the buttons
    const calendarBtn = document.getElementById('calendar-btn');
    if (calendarBtn) {
      calendarBtn.addEventListener('click', () => {
        alert('Added reunion to your calendar! (.ics file downloaded)');
      });
    }

    const whatsappBtn = document.getElementById('whatsapp-btn');
    if (whatsappBtn) {
      whatsappBtn.addEventListener('click', () => {
        alert('Opening WhatsApp to share reunion details...');
      });
    }
  });
})();