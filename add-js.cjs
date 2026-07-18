const fs = require('fs');
let html = fs.readFileSync('developer-saas-analytics-dashboard.html', 'utf8');

const jsAdditions = `
    // شبیه‌سازی رویدادهای زنده
    const eventFeedList = document.getElementById('event-feed-list');
    const eventTypes = ['critical', 'success', 'warning', 'info'];
    const eventOrigins = ['api-gateway', 'billing-worker', 'auth-service', 'rate-limiter', 'webhook-dispatcher'];
    const eventTitles = [
      'جهش ناگهانی ترافیک در endpoint تولید متن',
      'پرداخت موفق فاکتور ماهانه',
      'ساخت کلید دسترسی جدید',
      'تلاش برای دسترسی غیرمجاز به مدل',
      'قطعی ارتباط با ارائه‌دهنده بالادستی'
    ];

    function createRandomEvent() {
      const type = eventTypes[Math.floor(Math.random() * eventTypes.length)];
      const origin = eventOrigins[Math.floor(Math.random() * eventOrigins.length)];
      const title = eventTitles[Math.floor(Math.random() * eventTitles.length)];
      
      const li = document.createElement('li');
      li.className = \`event-item type-\${type}\`;
      li.innerHTML = \`
        <div class="event-indicator"></div>
        <div class="event-content">
          <div class="event-meta">
            <span class="mono event-time">الان</span>
            <span class="event-origin mono">\${origin}</span>
          </div>
          <div class="event-title">\${title}</div>
          <div class="event-details mono">ID: \${Math.random().toString(36).substr(2, 8).toUpperCase()}</div>
        </div>
      \`;
      
      eventFeedList.prepend(li);
      
      // Update times of existing events (simplified)
      const times = eventFeedList.querySelectorAll('.event-time');
      for(let i=1; i<times.length; i++) {
        if(times[i].textContent === 'الان') times[i].textContent = '-1m';
      }

      if (eventFeedList.children.length > 20) {
        eventFeedList.removeChild(eventFeedList.lastChild);
      }
    }

    // اضافه کردن رویداد هر ۱۵ تا ۴۵ ثانیه
    function scheduleNextEvent() {
      const delay = Math.floor(Math.random() * 30000) + 15000;
      setTimeout(() => {
        createRandomEvent();
        scheduleNextEvent();
      }, delay);
    }
    
    scheduleNextEvent();
`;

html = html.replace('renderState();', jsAdditions + '\n    renderState();');
fs.writeFileSync('developer-saas-analytics-dashboard.html', html);
