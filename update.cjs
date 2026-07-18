const fs = require('fs');
let html = fs.readFileSync('developer-saas-analytics-dashboard.html', 'utf8');

const eventFeedHTML = `
    <!-- فید رویدادهای بلادرنگ -->
    <section class="section event-feed-section" data-od-id="event-feed-section">
      <header class="section-header">
        <div class="title-group">
          <h2 class="h2">رویدادهای بلادرنگ (Audit)</h2>
          <span class="sub-chip">Live stream</span>
        </div>
        <div class="actions">
          <button class="btn btn-secondary btn-sm" type="button" aria-label="تنظیمات فید">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
          </button>
        </div>
      </header>

      <div class="event-feed-container">
        <ul class="event-list" id="event-feed-list" aria-live="polite">
          <!-- رویداد ۱ -->
          <li class="event-item type-critical">
            <div class="event-indicator"></div>
            <div class="event-content">
              <div class="event-meta">
                <span class="mono event-time">الان</span>
                <span class="event-origin mono">api-edge-fr</span>
              </div>
              <div class="event-title">خطای Timeout اتصال پایگاه داده (P0)</div>
              <div class="event-details mono">Error code: 504 | Project: DeepSeek-Core</div>
            </div>
          </li>
          
          <!-- رویداد ۲ -->
          <li class="event-item type-success">
            <div class="event-indicator"></div>
            <div class="event-content">
              <div class="event-meta">
                <span class="mono event-time">-2m</span>
                <span class="event-origin mono">billing-worker</span>
              </div>
              <div class="event-title">صدور صورتحساب ماهانه موفق</div>
              <div class="event-details mono">Customer: HyperDev | Amount: $2,450</div>
            </div>
          </li>
          
          <!-- رویداد ۳ -->
          <li class="event-item type-info">
            <div class="event-indicator"></div>
            <div class="event-content">
              <div class="event-meta">
                <span class="mono event-time">-14m</span>
                <span class="event-origin mono">auth-service</span>
              </div>
              <div class="event-title">ایجاد API Key جدید با دسترسی مدل‌های کامل</div>
              <div class="event-details mono">User: a.rez@studio.io | TTL: 30d</div>
            </div>
          </li>
          
          <!-- رویداد ۴ -->
          <li class="event-item type-warning">
            <div class="event-indicator"></div>
            <div class="event-content">
              <div class="event-meta">
                <span class="mono event-time">-28m</span>
                <span class="event-origin mono">rate-limiter</span>
              </div>
              <div class="event-title">هشدار عبور از سقف مجاز TPM</div>
              <div class="event-details mono">Project: Nexus-AI | Rejection count: 4,021</div>
            </div>
          </li>
          
          <!-- رویداد ۵ -->
          <li class="event-item type-info">
            <div class="event-indicator"></div>
            <div class="event-content">
              <div class="event-meta">
                <span class="mono event-time">-1h</span>
                <span class="event-origin mono">ci-cd</span>
              </div>
              <div class="event-title">استقرار موفق نسخه جدید سرویس روتینگ</div>
              <div class="event-details mono">Commit: 7a8b9c2 | Author: System</div>
            </div>
          </li>
        </ul>
      </div>
    </section>
`;

const cssAdditions = `
    /* Event Feed Styles */
    .event-feed-section {
      margin-top: 32px;
      margin-bottom: 32px;
    }

    .event-feed-container {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 16px;
      height: 340px;
      overflow-y: auto;
      container-type: inline-size;
    }

    .event-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .event-item {
      display: flex;
      gap: 12px;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--border);
      position: relative;
      animation: slideIn 0.3s ease-out forwards;
    }

    .event-item:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    @keyframes slideIn {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .event-indicator {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--muted);
      margin-top: 6px;
      flex-shrink: 0;
      position: relative;
    }

    .event-item::before {
      content: '';
      position: absolute;
      top: 18px;
      bottom: -16px;
      left: 3px;
      width: 2px;
      background: var(--border);
      z-index: 0;
    }
    
    .event-item:last-child::before {
      display: none;
    }

    .type-critical .event-indicator {
      background: var(--danger);
      box-shadow: 0 0 0 2px rgba(240, 100, 100, 0.2);
    }

    .type-warning .event-indicator {
      background: var(--warning);
    }

    .type-success .event-indicator {
      background: var(--success);
    }
    
    .type-info .event-indicator {
      background: var(--accent);
    }

    .event-content {
      flex: 1;
      min-width: 0;
      z-index: 1;
    }

    .event-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 4px;
      font-size: 0.85rem;
    }

    .event-time {
      color: var(--muted);
      font-size: 0.75rem;
      letter-spacing: 0.02em;
    }

    .event-origin {
      color: var(--quiet);
      font-size: 0.75rem;
      letter-spacing: 0.02em;
      background: rgba(255,255,255,0.03);
      padding: 2px 6px;
      border-radius: 4px;
      border: 1px solid rgba(255,255,255,0.05);
    }

    .event-title {
      font-weight: 500;
      color: var(--fg);
      font-size: 0.9rem;
      margin-bottom: 4px;
      line-height: 1.4;
    }

    .event-details {
      color: var(--muted);
      font-size: 0.8rem;
      line-height: 1.5;
      letter-spacing: 0.01em;
    }
`;

// Insert CSS
html = html.replace('</style>', cssAdditions + '\n  </style>');

// Insert Event Feed before </main>
html = html.replace('</main>', eventFeedHTML + '\n  </main>');

fs.writeFileSync('developer-saas-analytics-dashboard.html', html);
