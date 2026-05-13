import { sanitizeStaticHtml } from "../lib/sanitizeStaticHtml";

const CHATBOT_MARKUP = `
<div id="portalSathiBot" class="portal-chatbot" data-open="false" lang="en">
  <button type="button" class="portal-chatbot-launcher" id="portalChatbotToggle" aria-expanded="false"
    aria-controls="portalChatbotPanel" title="Open SATHI help">
    <img src="assets/img/policebot.png" alt="" width="56" height="56" decoding="async">
    <span class="visually-hidden"><span class="lang-en">Open SATHI help assistant</span><span class="lang-or"
      lang="or">SATHI ସହାୟତା ଖୋଲନ୍ତୁ</span></span>
  </button>
  <div class="portal-chatbot-panel" id="portalChatbotPanel" role="dialog" aria-modal="true"
    aria-labelledby="portalChatbotTitle" hidden>
    <div class="portal-chatbot-header">
      <div class="portal-chatbot-header-top">
        <button type="button" class="portal-chatbot-icon-btn" id="portalChatbotMenu" title="Contact / help"><i
            class="bi bi-three-dots-vertical" aria-hidden="true"></i></button>
        <button type="button" class="portal-chatbot-icon-btn" id="portalChatbotClose" title="Close"
          aria-label="Close chat"><i class="bi bi-x-lg" aria-hidden="true"></i></button>
      </div>
      <div class="portal-chatbot-avatar-wrap">
        <img src="assets/img/policebot.png" class="portal-chatbot-avatar" width="72" height="72" alt="" decoding="async">
      </div>
      <h2 class="portal-chatbot-title" id="portalChatbotTitle">SATHI</h2>
      <p class="portal-chatbot-sub"><span class="lang-en">Citizen Portal assistant</span><span class="lang-or"
        lang="or">ନାଗରିକ ପୋର୍ଟାଲ୍ ସହାୟକ</span></p>
    </div>
    <div class="portal-chatbot-body">
      <div class="portal-chatbot-thread" id="portalChatbotThread" aria-live="polite"></div>
      <div class="portal-chatbot-quick" id="portalChatbotQuick"></div>
    </div>
    <div class="portal-chatbot-input-row">
      <label class="visually-hidden" for="portalChatbotInput"><span class="lang-en">Message SATHI</span><span
        class="lang-or" lang="or">SATHI କୁ ଲେଖନ୍ତୁ</span></label>
      <input type="text" id="portalChatbotInput" class="portal-chatbot-input" maxlength="500"
        data-placeholder-en="Search or start asking anything to SATHI…" data-placeholder-or="SATHI କୁ ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ…"
        autocomplete="off">
      <button type="button" class="portal-chatbot-send" id="portalChatbotSend" aria-label="Send message"><i
          class="bi bi-send-fill" aria-hidden="true"></i></button>
    </div>
    <div class="portal-chatbot-footer-meta">
      <p>© <span class="lang-en">2026 Citizen Portal · Odisha Police</span><span class="lang-or" lang="or">© 2026
          ନାଗରିକ ପୋର୍ଟାଲ୍ · ଓଡ଼ିଶା ପୋଲିସ୍</span></p>
      <button type="button" class="portal-chatbot-reset" id="portalChatbotReset"><span class="lang-en">Reset
          chat</span><span class="lang-or" lang="or">ଚାଟ୍ ପୁନଃସେଟ୍</span></button>
    </div>
  </div>
</div>
`;

/** SATHI widget + scroll-to-top control (portal pages only). */
export function PortalChatAndScroll() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: sanitizeStaticHtml(CHATBOT_MARKUP) }} />
      <a href="#" id="scroll-top" className="scroll-top d-flex align-items-center justify-content-center">
        <i className="bi bi-arrow-up-short" />
      </a>
    </>
  );
}
