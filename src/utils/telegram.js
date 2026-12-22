/**
 * Sends order and newsletter notifications to Telegram.
 * Reads credentials from Vite environment variables (.env — never committed to git).
 *
 * Note: For public production deployments, proxy Telegram Bot API requests
 * through a backend/serverless endpoint so your bot token is not exposed in client bundles.
 */
const getTelegramConfig = () => ({
  token: import.meta.env.VITE_TELEGRAM_BOT_TOKEN?.trim() || '',
  chatId: import.meta.env.VITE_TELEGRAM_CHAT_ID?.trim() || '',
})

async function sendTelegramMessage(text) {
  const { token, chatId } = getTelegramConfig()
  if (!token || !chatId) return { ok: false, skipped: true }

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    })
    return { ok: res.ok }
  } catch {
    return { ok: false }
  }
}

const escapeHtml = (str) =>
  String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

export function notifyNewOrder(order, storeInfo) {
  const lines = order.items
    .map((item) => `• <b>${escapeHtml(item.name)}</b> × ${item.qty} — $${item.price * item.qty}`)
    .join('\n')

  const message = [
    `🛍 <b>Yangi buyurtma — ${escapeHtml(storeInfo?.storeName || 'Aurevail')}</b>`,
    ``,
    `🆔 <b>Buyurtma ID:</b> <code>${escapeHtml(order.id)}</code>`,
    `👤 <b>Mijoz:</b> ${escapeHtml(order.customer)}`,
    `📞 <b>Telefon:</b> ${escapeHtml(order.phone)}`,
    `📍 <b>Manzil:</b> ${escapeHtml(order.address)}`,
    ``,
    `<b>Mahsulotlar:</b>`,
    lines,
    ``,
    `💰 <b>Jami summa:</b> <b>$${order.total}</b>`,
    `📅 <b>Sana:</b> ${escapeHtml(order.date)}`,
    storeInfo?.stir ? `🧾 <b>STIR:</b> <code>${escapeHtml(storeInfo.stir)}</code>` : '',
  ]
    .filter(Boolean)
    .join('\n')

  return sendTelegramMessage(message)
}

export function notifyNewSubscriber(email, storeInfo) {
  const message = [
    `📩 <b>Yangi obunachi — ${escapeHtml(storeInfo?.storeName || 'Aurevail')}</b>`,
    `✉️ <b>Email:</b> ${escapeHtml(email)}`,
  ].join('\n')

  return sendTelegramMessage(message)
}
