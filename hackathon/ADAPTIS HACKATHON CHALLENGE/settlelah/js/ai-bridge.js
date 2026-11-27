/*
 * SettleLah AI bridge
 * The app asks for AI through window.claude.use("sample"). Inside a Claude artifact that is provided
 * by Claude itself. On a normal web server this file provides the same interface and sends requests
 * to api/claude.php, which calls the Anthropic API with the key kept on the server.
 * If the PHP endpoint is missing or has no key, AI features switch off and the rest of the app still works.
 */
(function () {
  if (window.claude && typeof window.claude.use === "function") return; // already running inside Claude

  var API = "api/claude.php";
  var MAX_TOOL_STEPS = 8;
  var health = null;

  function checkServer() {
    if (location.protocol === "file:") return Promise.resolve(null);
    if (!health) {
      health = fetch(API + "?health=1", { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) { return j && j.ok ? j : null; })
        .catch(function () { return null; });
    }
    return health;
  }

  function fail(code, message) { return { code: code, message: message || code }; }

  async function post(body, signal) {
    var res;
    try {
      res = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: signal });
    } catch (e) {
      if (e && e.name === "AbortError") throw fail("cancelled");
      throw fail("network", "Couldn't reach the AI server.");
    }
    var data = await res.json().catch(function () { return null; });
    if (!res.ok || !data || data.type === "error" || data.error) {
      var msg = data && data.error ? (data.error.message || data.error) : "HTTP " + res.status;
      if (res.status === 429 || res.status === 529) throw fail("rate_limited", msg);
      if (res.status === 401 || res.status === 403) throw fail("not_granted", msg);
      if (res.status === 400 && /image/i.test(String(msg))) throw fail("image_rejected", msg);
      throw fail("api_error", msg);
    }
    return data;
  }

  // The API needs user and assistant turns to alternate, so join neighbouring turns from the same side.
  function toMessages(input) {
    var list = typeof input === "string" ? [{ role: "user", content: input }] : input;
    var out = [];
    list.forEach(function (m) {
      var text = String(m.content || "");
      var last = out[out.length - 1];
      if (last && last.role === m.role) last.content += "\n\n" + text;
      else out.push({ role: m.role, content: text });
    });
    return out;
  }

  function blobToBlock(blob) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        var url = String(reader.result);
        resolve({ type: "image", source: { type: "base64", media_type: blob.type || "image/jpeg", data: url.slice(url.indexOf(",") + 1) } });
      };
      reader.onerror = function () { reject(fail("image_rejected", "Couldn't read that photo.")); };
      reader.readAsDataURL(blob);
    });
  }

  function makeSample() {
    async function sample(input, opts) {
      opts = opts || {};
      var messages = toMessages(input);
      if (opts.images && opts.images.length) {
        var last = messages[messages.length - 1];
        var blocks = await Promise.all(Array.prototype.map.call(opts.images, blobToBlock));
        last.content = blocks.concat([{ type: "text", text: last.content }]);
      }
      var tools = opts.tools || [];
      var apiTools = tools.map(function (t) {
        return { name: t.name, description: t.description || "", input_schema: t.inputSchema || { type: "object", properties: {} } };
      });

      for (var step = 0; step < MAX_TOOL_STEPS; step++) {
        if (opts.signal && opts.signal.aborted) throw fail("cancelled");
        var res = await post({ tier: opts.modelTier || "default", messages: messages, tools: apiTools }, opts.signal);
        var content = res.content || [];
        var text = content.filter(function (c) { return c.type === "text"; }).map(function (c) { return c.text; }).join("");
        if (res.stop_reason !== "tool_use") {
          if (opts.onText) opts.onText({ text: text, delta: text });
          return { text: text, truncated: res.stop_reason === "max_tokens" };
        }
        if (text && opts.onText) opts.onText({ text: text, delta: text });
        messages.push({ role: "assistant", content: content });
        var results = [];
        for (var i = 0; i < content.length; i++) {
          var c = content[i];
          if (c.type !== "tool_use") continue;
          var tool = tools.find(function (t) { return t.name === c.name; });
          var out, isError = false;
          try { out = tool ? await tool.execute(c.input || {}) : "Unknown tool " + c.name; }
          catch (err) { out = String((err && err.message) || err); isError = true; }
          var block = { type: "tool_result", tool_use_id: c.id, content: typeof out === "string" ? out : JSON.stringify(out) };
          if (isError) block.is_error = true;
          results.push(block);
        }
        messages.push({ role: "user", content: results });
      }
      throw fail("api_error", "The assistant took too many steps.");
    }

    sample.json = async function (input, opts) {
      var r = await sample(input, opts);
      var match = r.text.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
      if (!match) throw fail("bad_json", "The reply wasn't JSON.");
      return JSON.parse(match[0]);
    };
    sample.limits = async function () { return { images: true, tools: true }; };
    return sample;
  }

  window.claude = {
    use: async function (name) {
      if (name !== "sample") return null;
      return (await checkServer()) ? makeSample() : null;
    }
  };
})();
