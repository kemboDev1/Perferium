/**
 * Sends order (with product photos!) and newsletter notifications to Telegram.
 * Reads credentials from Vite environment variables (.env — never committed to git).
 *
 * Note: For public production deployments, proxy Telegram Bot API requests
 * through a backend/serverless endpoint so your bot token is not exposed in client bundles.
 */
const getTelegramConfig = () => ({
  token: import.meta.env.VITE_TELEGRAM_BOT_TOKEN?.trim() || '',
  chatId: import.meta.env.VITE_TELEGRAM_CHAT_ID?.trim() || '',
})

const escapeHtml = (str) =>
  String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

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

async function sendTelegramPhoto(imagePath, caption = '') {
  const { token, chatId } = getTelegramConfig()
  if (!token || !chatId || !imagePath) return { ok: false, skipped: true }

  try {
    // Fetch image as a Blob so it uploads directly even when running on localhost
    const imgRes = await fetch(imagePath)
    if (!imgRes.ok) return { ok: false }
    const blob = await imgRes.blob()

    const formData = new FormData()
    formData.append('chat_id', chatId)
    formData.append('photo', blob, 'product.jpg')
    if (caption) {
      formData.append('caption', caption.slice(0, 1024))
      formData.append('parse_mode', 'HTML')
    }

    const res = await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, {
      method: 'POST',
      body: formData,
    })
    return { ok: res.ok }
  } catch {
    return { ok: false }
  }
}

export async function notifyNewOrder(order, storeInfo) {
  const { token, chatId } = getTelegramConfig()
  if (!token || !chatId) return { ok: false, skipped: true }

  const lines = order.items
    .map(
      (item) =>
        `• <b>${escapeHtml(item.name)}</b>${item.volume ? ` (${escapeHtml(item.volume)})` : ''} × ${item.qty} — $${item.price * item.qty}`,
    )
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

  const firstWithImage = order.items.find((item) => item.image)

  // Telegram photo caption limit is 1024 characters
  if (firstWithImage && message.length <= 1024) {
    const sent = await sendTelegramPhoto(firstWithImage.image, message)
    if (sent.ok) {
      // Send any additional ordered items' photos cleanly
      const rest = order.items.filter((item) => item !== firstWithImage && item.image)
      for (const item of rest) {
        const cap = `<b>${escapeHtml(item.name)}</b>${item.volume ? ` (${escapeHtml(item.volume)})` : ''} × ${item.qty} — $${item.price * item.qty}`
        await sendTelegramPhoto(item.image, cap)
      }
      return sent
    }
  }

  // Fallback: send full text message, then product photos individually
  const textResult = await sendTelegramMessage(message)
  for (const item of order.items) {
    if (item.image) {
      const cap = `<b>${escapeHtml(item.name)}</b> × ${item.qty} — $${item.price * item.qty}`
      await sendTelegramPhoto(item.image, cap)
    }
  }
  return textResult
}

export function notifyNewSubscriber(email, storeInfo) {
  const message = [
    `📩 <b>Yangi obunachi — ${escapeHtml(storeInfo?.storeName || 'Aurevail')}</b>`,
    `✉️ <b>Email:</b> ${escapeHtml(email)}`,
  ].join('\n')

  return sendTelegramMessage(message)
}
