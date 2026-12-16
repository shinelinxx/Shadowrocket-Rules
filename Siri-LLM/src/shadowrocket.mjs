import { base64ToBytes } from "./bytes.mjs";
import { SIRI_HOST } from "./constants.mjs";
import { headerOf } from "./headers.mjs";

export function readPanelBody(headers) {
	const count = Number(headerOf(headers, "x-siri-payload-n"));
	if (!Number.isInteger(count) || count < 1 || count > 128) return null;
	let encoded = "";
	for (let i = 0; i < count; i++) {
		const chunk = headerOf(headers, "x-siri-payload-" + i);
		if (!chunk || chunk.length > 3000) return null;
		encoded += chunk;
	}
	if (encoded.length % 4 || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) return null;
	try {
		// JSC 没有 TextDecoder。
		return decodeURIComponent(Array.from(base64ToBytes(encoded), byte => "%" + byte.toString(16).padStart(2, "0")).join(""));
	} catch {
		return null;
	}
}

export function bridgeReply(response) {
	const t = Date.now();
	const id = t.toString(36) + Math.random().toString(36).slice(2, 10);
	const key = "SiriLLM_SR_Resp_" + id;
	const redirect = { url: "https://" + SIRI_HOST + "/siri-llm-sr-bridge?id=" + id, headers: { Host: SIRI_HOST }, body: "" };
	try {
		if ($persistentStore.write(JSON.stringify({ ...response, t }), key) === false) return { response };
		$persistentStore.write(JSON.stringify({ id, t }), "SiriLLM_SR_Latest");
	} catch {
		return { response };
	}
	return redirect;
}
