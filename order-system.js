const BOT_TOKEN = "9099637621:AAGRzyI9Cm-M5t6pmCwOUwEp2Klh7hRlXkE";
const CHAT_ID = "7003720864";

function ensureOrderModal() {
  let modal = document.getElementById("ggOrderModal");
  if (modal) return modal;

  modal = document.createElement("div");
  modal.id = "ggOrderModal";
  modal.innerHTML = `
    <div class="gg-modal-backdrop" data-close="1"></div>
    <div class="gg-modal-card" role="dialog" aria-modal="true" aria-labelledby="ggModalTitle">
      <div class="gg-modal-head">
        <h3 id="ggModalTitle">Order Details</h3>
        <button type="button" class="gg-modal-close" id="ggModalClose" aria-label="Close">&times;</button>
      </div>
      <div class="gg-modal-summary" id="ggModalSummary"></div>
      <form id="ggOrderForm" class="gg-modal-form">
        <label>
          <span>Telegram / Viber / Phone</span>
          <input type="text" id="ggContact" placeholder="@username or 09..." required />
        </label>
        <label>
          <span>Username / ID / Server ID / Note</span>
          <textarea id="ggNote" rows="3" placeholder="Roblox username, ID + Server ID, or Supercell email..."></textarea>
        </label>
        <div class="gg-modal-actions">
          <button type="submit" class="gg-submit-btn" id="ggSubmitBtn">Send to Telegram</button>
          <a href="https://t.me/dreamstillavailable" target="_blank" rel="noopener noreferrer" class="gg-tg-link">Open @dreamstillavailable</a>
        </div>
        <div class="gg-modal-status" id="ggModalStatus" aria-live="polite"></div>
      </form>
    </div>
  `;

  const style = document.createElement("style");
  style.textContent = `
    #ggOrderModal {
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }
    #ggOrderModal.is-open { display: flex; }
    .gg-modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.78);
      backdrop-filter: blur(6px);
    }
    .gg-modal-card {
      position: relative;
      z-index: 1;
      width: 100%;
      max-width: 420px;
      background: #0d1118;
      color: #f5f7fb;
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 16px;
      padding: 1.25rem;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
      font-family: system-ui, -apple-system, "Noto Sans Myanmar", sans-serif;
    }
    .gg-modal-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.75rem;
    }
    .gg-modal-head h3 { margin: 0; font-size: 1.1rem; }
    .gg-modal-close {
      background: transparent;
      border: none;
      color: #b5c0d4;
      font-size: 1.5rem;
      line-height: 1;
      cursor: pointer;
      padding: 0 0.25rem;
    }
    .gg-modal-summary {
      background: #141a26;
      border: 1px solid rgba(56, 189, 248, 0.28);
      border-radius: 10px;
      padding: 0.75rem 0.9rem;
      font-size: 0.92rem;
      margin-bottom: 0.9rem;
      line-height: 1.5;
    }
    .gg-modal-form { display: grid; gap: 0.75rem; }
    .gg-modal-form label { display: grid; gap: 0.35rem; font-size: 0.88rem; color: #b5c0d4; }
    .gg-modal-form input,
    .gg-modal-form textarea {
      width: 100%;
      box-sizing: border-box;
      background: #080b10;
      color: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 10px;
      padding: 0.65rem 0.75rem;
      font-size: 0.95rem;
      font-family: inherit;
    }
    .gg-modal-actions {
      display: flex;
      gap: 0.6rem;
      align-items: center;
      margin-top: 0.25rem;
    }
    .gg-submit-btn {
      flex: 1;
      background: #38bdf8;
      color: #050608;
      font-weight: 700;
      border: none;
      border-radius: 10px;
      padding: 0.7rem 0.9rem;
      cursor: pointer;
      font-size: 0.95rem;
    }
    .gg-submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }
    .gg-tg-link {
      color: #e2e8f0;
      text-decoration: none;
      font-size: 0.88rem;
      padding: 0.68rem 0.8rem;
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      white-space: nowrap;
    }
    .gg-modal-status {
      min-height: 1.25rem;
      font-size: 0.88rem;
      color: #34d399;
    }
    .gg-modal-status.is-error { color: #fb7185; }
  `;

  document.head.appendChild(style);
  document.body.appendChild(modal);

  modal.addEventListener("click", (e) => {
    if (e.target.dataset.close === "1" || e.target.id === "ggModalClose") {
      closeOrderModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeOrderModal();
    }
  });

  return modal;
}

let activeOrder = {
  product: "GG PREMIUM",
  plan: "",
  price: "",
  page: window.location.pathname.split("/").pop() || "index.html",
};

function openOrderModal(order) {
  activeOrder = order;
  const modal = ensureOrderModal();
  const summary = document.getElementById("ggModalSummary");
  const status = document.getElementById("ggModalStatus");
  const form = document.getElementById("ggOrderForm");

  summary.innerHTML = `
    <div><strong>Product:</strong> ${escapeHtml(order.product)}</div>
    <div><strong>Plan:</strong> ${escapeHtml(order.plan || "-")}</div>
    <div><strong>Price:</strong> ${escapeHtml(order.price || "-")}</div>
  `;
  status.textContent = "";
  status.classList.remove("is-error");
  form.reset();
  modal.classList.add("is-open");
  document.getElementById("ggContact").focus();
}

function closeOrderModal() {
  const modal = document.getElementById("ggOrderModal");
  if (modal) modal.classList.remove("is-open");
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function sendTelegramOrder(payload) {
  if (!BOT_TOKEN || BOT_TOKEN === "YOUR_BOT_TOKEN" || !CHAT_ID || CHAT_ID === "YOUR_CHAT_ID") {
    throw new Error("BOT_TOKEN သို့မဟုတ် CHAT_ID မထည့်ရသေးပါ။");
  }

  const text = [
    "🔔 GG PREMIUM New Order",
    `• Product: ${payload.product}`,
    `• Plan: ${payload.plan || "-"}`,
    `• Price: ${payload.price || "-"}`,
    `• Contact: ${payload.contact || "-"}`,
    `• Note: ${payload.note || "-"}`,
    `• Page: ${payload.page}`,
    `• Time: ${new Date().toLocaleString()}`,
  ].join("\n");

  const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Telegram error (${res.status}): ${errText || "Failed to send"}`);
  }
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".order-btn");
  if (!btn) return;

  // Prevent instant external navigation so the buyer can fill order details first
  e.preventDefault();

  openOrderModal({
    product: btn.dataset.product || document.title || "GG PREMIUM",
    plan: btn.dataset.plan || "",
    price: btn.dataset.price || "",
    page: window.location.pathname.split("/").pop() || "index.html",
  });
});

document.addEventListener("submit", async (e) => {
  if (e.target.id !== "ggOrderForm") return;
  e.preventDefault();

  const submitBtn = document.getElementById("ggSubmitBtn");
  const statusEl = document.getElementById("ggModalStatus");
  const contact = document.getElementById("ggContact").value.trim();
  const note = document.getElementById("ggNote").value.trim();

  submitBtn.disabled = true;
  statusEl.textContent = "Sending...";
  statusEl.classList.remove("is-error");

  try {
    await sendTelegramOrder({
      ...activeOrder,
      contact,
      note,
    });
    statusEl.textContent = "ပို့ပြီးပါပြီ! Telegram ထဲမှာ @dreamstillavailable ဆီ slip ဆက်ပို့နိုင်ပါတယ်။";
    setTimeout(() => closeOrderModal(), 1600);
  } catch (err) {
    statusEl.textContent = err.message || "မအောင်မြင်ပါ၊ ထပ်စမ်းကြည့်ပါ။";
    statusEl.classList.add("is-error");
  } finally {
    submitBtn.disabled = false;
  }
});