import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";
import { createSurge } from "./surge-env.mjs";
import { siriBody } from "./helpers.mjs";
import { ENTRY_PATH, OAUTH_HOST, PANEL_PATH, SIRI_HOST } from "../src/constants.mjs";

function shadowrocket() {
	const env = createSurge();
	delete env.globals.$environment;
	return async (hook, request) => {
		env.done.length = 0;
		const code = readFileSync(new URL("../SiriLLM." + hook + ".js", import.meta.url), "utf8");
		vm.runInNewContext(code, { ...env.globals, $rocket: {}, $request: request, setTimeout, clearTimeout });
		const result = await env.waitDone();
		assert.equal(env.notifications.length, 0);
		return result;
	};
}

test("Shadowrocket 面板验证令牌、来源和分片完整性，保存中文后可重新读取", async () => {
	const run = shadowrocket();
	const origin = "https://" + OAUTH_HOST;
	const entry = await run("web", { url: origin + ENTRY_PATH, method: "GET" });
	const url = new URL(entry.response.headers.Location);
	const page = await run("web", { url: url.href, method: "GET" });
	assert.match(page.response.body, /"app":"Shadowrocket"/);
	const headers = { "X-Siri-Token": url.searchParams.get("t"), "Sec-Fetch-Site": "same-origin" };
	const post = async action => (await run("web", { url: origin + PANEL_PATH + "api/" + action, method: "POST", headers })).response;
	const prompt = "你好🌊".repeat(250);
	const data = Buffer.from(JSON.stringify({ set: { SystemPrompt: prompt } })).toString("base64");
	headers["x-siri-payload-n"] = "2";
	headers["X-Siri-Payload-0"] = data.slice(0, 3000);
	assert.equal((await post("save")).status, 400);
	headers["X-Siri-Payload-1"] = data.slice(3000);
	headers["Sec-Fetch-Site"] = "cross-site";
	assert.equal((await post("save")).status, 403);
	headers["Sec-Fetch-Site"] = "same-origin";
	assert.equal((await post("save")).status, 200);
	headers["x-siri-payload-n"] = "1";
	headers["X-Siri-Payload-0"] = "e30=";
	delete headers["X-Siri-Payload-1"];
	assert.equal(JSON.parse((await post("state")).body).values.SystemPrompt, prompt);
	delete headers["X-Siri-Token"];
	assert.equal((await post("state")).status, 401);
});

test("Shadowrocket 双阶段桥接清空原请求，一次性返回 SSE", async () => {
	const run = shadowrocket();
	const request = {
		url: "https://" + SIRI_HOST + "/v1/sessions/responses",
		method: "POST",
		headers: { Authorization: "Bearer test" },
		body: JSON.stringify(siriBody([{ type: "text", text: "你好" }])),
	};
	const bridge = await run("request", request);
	assert.match(bridge.url, /siri-llm-sr-bridge[?]id=[a-z0-9]+$/);
	assert.equal(bridge.body, "");
	assert.deepEqual(Object.keys(bridge.headers), ["Host"]);
	const reply = await run("response", bridge);
	assert.equal(reply.status, 200);
	assert.match(reply.body, /data:/);
	assert.equal((await run("response", bridge)).body, undefined);
});
