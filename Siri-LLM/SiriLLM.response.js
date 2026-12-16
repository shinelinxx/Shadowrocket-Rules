// Shadowrocket http-response bridge for SiriLLM.request.js
// Bypasses Shadowrocket's http-request POST+requires-body response-body echo bug.
(() => {
  try {
    const url = (typeof $request !== "undefined" && $request && $request.url) || "";
    const now = Date.now();
    let id = "";
    const m = /[?&]id=([a-z0-9]+)/i.exec(url);
    if (m) {
      id = m[1];
    } else {
      const rawLatest = $persistentStore.read("SiriLLM_SR_Latest");
      if (rawLatest) {
        try {
          const latest = JSON.parse(rawLatest);
          if (latest && latest.id && now - latest.t >= 0 && now - latest.t < 20000) {
            id = latest.id;
          }
        } catch {}
      }
    }
    if (!id) return $done({});
    const key = "SiriLLM_SR_Resp_" + id;
    const raw = $persistentStore.read(key);
    $persistentStore.write("", key);
    $persistentStore.write("", "SiriLLM_SR_Latest");
    if (!raw) return $done({});
    const rec = JSON.parse(raw);
    if (!rec || typeof rec.body !== "string" || now - rec.t > 30000) {
      return $done({});
    }
    $done({
      status: rec.status || 200,
      headers: rec.headers || { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-cache" },
      body: rec.body
    });
  } catch (e) {
    $done({});
  }
})();
