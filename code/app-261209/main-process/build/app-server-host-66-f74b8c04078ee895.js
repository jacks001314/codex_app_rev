"use strict"
;((exports.ids = [66]),
  (exports.modules = {
    49053(e, t, r) {
      r.d(t, { $: () => H })
      var o = r(78335),
        a = r(5359),
        s = r(66538),
        n = r(10931),
        i = r(75088)
      let l = n
          .k5n(["ACTIVE", "PAUSED"])
          .describe("One of ACTIVE or PAUSED. Default to ACTIVE unless the user asks to start paused."),
        c = n.YjP().trim().min(1),
        u = c.describe(
          "RRULE schedule string. Preserve the existing value for unrelated updates. When changing the schedule, interpret requested times in the user's locale and do not include DTSTART or convert local wall-clock times to UTC; encode them directly with FREQ, BYDAY, BYHOUR, and BYMINUTE. Cron automations use hourly interval or weekly schedules. Heartbeat automations attached to a thread can use minute-based intervals such as FREQ=MINUTELY;INTERVAL=30 or daily/weekly wall-clock schedules.",
        ),
        d = c.describe(
          "RRULE schedule string. Interpret requested times in the user's locale. For mode=create, do not include DTSTART or convert local wall-clock times to UTC; encode them directly with FREQ, BYDAY, BYHOUR, and BYMINUTE. When the user intentionally requests a DTSTART-anchored or timezone-specific schedule, use mode=suggested_create so they can review it before saving. Cron automations use hourly interval or weekly schedules. Heartbeat automations attached to a thread can use minute-based intervals such as FREQ=MINUTELY;INTERVAL=30 or daily/weekly wall-clock schedules.",
        ),
        p = n
          .k5n(["worktree", "local"])
          .describe(
            "Cron automation execution environment. New automations must use local; updates may preserve worktree for existing automations.",
          ),
        h = n
          .k5n(["local", "thread"])
          .describe(
            "Optional automation destination. Use thread for heartbeat automations attached to the current local thread.",
          ),
        m = n
          .YjP()
          .trim()
          .min(1)
          .nullable()
          .describe(
            "Cron automations only. The target project id, or null for Threads. Use list_projects to find project ids.",
          ),
        f = c.describe(
          "Automation id. Required for mode=view, mode=update, mode=delete, and mode=suggested_update. Omit for mode=create and mode=suggested_create.",
        ),
        g = n.rej({
          name: c.describe(
            "Short human-readable automation name. If the user does not provide one, choose a concise name.",
          ),
          prompt: c.describe(
            `New or rewritten prompts may contain up to ${(1e4).toLocaleString("en-US")} estimated tokens. Describe only the task itself; do not include schedule, workspace, or thread details because those are provided separately. Keep it self-sufficient, include output expectations when useful, and do not ask it to write a file or announce nothing to do unless the user explicitly asked for that.`,
          ),
          rrule: u,
          status: l,
          notificationPolicy: i.Ix.nullable()
            .optional()
            .describe(
              "Optional notification policy. Use failed_runs_only when the user asks to mute or suppress completed-run notifications. For updates, omit to preserve the existing value and use null only when the user explicitly asks to unmute. On create, omit for the existing default behavior.",
            ),
        }),
        y = g.extend({
          kind: n
            .euz("cron")
            .describe(
              "Use cron only when the user explicitly wants each run to start a new task or standalone recurring work against a workspace.",
            ),
          projectId: m,
          model: c.describe("Model to use for cron automations."),
          reasoningEffort: i.Vh.describe(
            "Reasoning effort to use for cron automations. One of none, minimal, low, medium, high, xhigh, max, or ultra.",
          ),
        }),
        v = g.extend({
          kind: n
            .euz("heartbeat")
            .describe(
              "Default to heartbeat so recurring runs continue in this thread. Use cron only when the user explicitly wants a new task for each run.",
            ),
          destination: h.optional(),
          targetThreadId: c
            .meta({ format: "uuid" })
            .describe(
              "Target thread UUID for heartbeat automations. Prefer destination=thread for the current local thread instead of inventing or copying raw thread ids.",
            )
            .optional(),
        }),
        _ = n.rej({ mode: n.euz("view"), id: f }),
        S = n.rej({ mode: n.euz("delete"), id: f }),
        b = n.k5n(["create", "suggested_create"]),
        P = n.k5n(["update", "suggested_update"]),
        $ = {
          destination: n.k5n(["local", "worktree"]).optional(),
          executionEnvironment: p,
          localEnvironmentConfigPath: n.YjP().trim().min(1).nullable().optional(),
        },
        w = y.extend({
          mode: b,
          destination: n.euz("local").optional(),
          executionEnvironment: n.euz("local"),
          rrule: d,
        }),
        R = y.extend({ mode: b, ...$ }),
        j = v.extend({ mode: b, rrule: d }).superRefine(Y),
        k = y.extend({ mode: P, id: f, ...$ }),
        I = v.extend({ mode: P, id: f }).superRefine(Y),
        C = n
          .gMt("kind", [w, j])
          .refine(({ prompt: e }) => !(0, i.bE)(e), { error: i.IG, path: ["prompt"] })
          .refine(({ mode: e, rrule: t }) => "create" !== e || !/(^|[;\n])\s*DTSTART\b/i.test(t), {
            error:
              "Immediate automation creates cannot include DTSTART because it may change local wall-clock times to UTC. Omit DTSTART, or retry with mode=suggested_create when the user intentionally requested anchored or timezone-specific RFC semantics.",
            path: ["rrule"],
          }),
        E = n.gMt("kind", [k, I]),
        x = n
          .gMt("mode", [_, C, E, S])
          .refine(
            (e) => !("targetThreadId" in e) || null == e.targetThreadId || n.uRe().safeParse(e.targetThreadId).success,
            { error: "Invalid UUID", path: ["targetThreadId"] },
          ),
        T = n.gMt("kind", [R, j]),
        q = n.gMt("mode", [_, T, E, S])
      function O(e) {
        let t
        switch (e.mode) {
          case "suggested_create":
            t = "suggested-create"
            break
          case "suggested_update":
            t = "suggested-update"
            break
          case "view":
          case "create":
          case "update":
          case "delete":
            t = e.mode
        }
        return { ...e, mode: t }
      }
      function Y(e, t) {
        null == e.targetThreadId &&
          "thread" !== e.destination &&
          t.addIssue({
            code: "custom",
            message: "Missing targetThreadId or destination=thread",
            path: ["targetThreadId"],
          })
      }
      ;(x.transform(O), q.transform(O))
      let M = a.pr.extend({
          inputSchema: n.vkY(
            (e) => (null == e || "object" != typeof e || "type" in e ? e : { ...e, type: "object" }),
            a.pr.shape.inputSchema,
          ),
          namespace: n.YjP(),
        }),
        N = n.Ikc({ tools: n.YOg(M) }),
        z = n.Ikc({ reasoning_effort: n.YjP().nullish(), thread_id: n.YjP().optional(), turn_id: n.YjP().optional() }),
        A = n.Ikc({ mode: n.k5n(["view", "delete"]) }),
        L = n.Ikc({
          contentItems: n.YOg(
            n.gMt("type", [
              n.Ikc({ text: n.YjP(), type: n.euz("inputText") }),
              n.Ikc({ imageUrl: n.YjP(), type: n.euz("inputImage") }),
              n.Ikc({ audioUrl: n.YjP(), type: n.euz("inputAudio") }),
            ]),
          ),
          success: n.zMY(),
        })
      function H({ request: e, interactionClientId: t, callerHostId: r }) {
        let a = new Map(),
          n = new s.gq(
            { name: "codex-app-tools", title: "ChatGPT App Tools", version: "0.1.0" },
            {
              capabilities: { tools: {} },
              instructions:
                "Schedule reminders and automations. When available, use attach_pull_request for reviews you create or the user asks you to work on. Manage the Codex desktop app: find, create, and update chats; organize projects, sidebar, and pinned items; manage worktrees; open app panels; and locate bundled libraries for documents, spreadsheets, slides, and PDFs.",
            },
          )
        return (
          n.setRequestHandler("tools/list", async () => ({ tools: (await i()).map(({ namespace: e, ...t }) => t) })),
          n.setRequestHandler("tools/call", async (n, l) => {
            0 === a.size && (await i())
            let c = a.get(n.params.name)
            if (null == c) throw new s.bd(s.qu.InvalidParams, `Unknown Codex app tool: ${n.params.name}`)
            let u = n.params._meta ?? {},
              d = (function (e) {
                let t = e
                if ("string" == typeof e)
                  try {
                    t = JSON.parse(e)
                  } catch {
                    return null
                  }
                let r = z.safeParse(t)
                return r.success ? r.data : null
              })(u["x-codex-turn-metadata"]),
              p =
                t ??
                V(u, [
                  "openai/threadId",
                  "openai/thread_id",
                  "codexThreadId",
                  "codex_thread_id",
                  "threadId",
                  "thread_id",
                ]) ??
                d?.thread_id ??
                U(u, "thread")
            if (null == p)
              throw new s.bd(s.qu.InvalidParams, "Codex app tools require thread metadata from the executor.")
            if (
              "automation_update" === n.params.name &&
              d?.reasoning_effort === "persistent" &&
              !A.safeParse(n.params.arguments).success
            )
              return {
                isError: !0,
                content: [
                  {
                    type: "text",
                    text: "Creating or updating automations is unavailable in Persistent mode. Use the sleep tool to wait and continue working within this thread instead.",
                  },
                ],
              }
            let h = String(l.mcpReq.id),
              m = L.parse(
                await e(
                  "tools/call",
                  {
                    arguments: n.params.arguments ?? {},
                    callerSource: null == t ? "codex" : "chatgpt",
                    callId:
                      V(u, [
                        "openai/toolCallId",
                        "openai/tool_call_id",
                        "codexCallId",
                        "codex_call_id",
                        "callId",
                        "call_id",
                      ]) ??
                      U(u, "call") ??
                      `mcp-call-${(0, o.randomUUID)()}`,
                    hostId: null == t ? r : void 0,
                    namespace: c,
                    threadId: p,
                    tool: n.params.name,
                    turnId:
                      V(u, ["openai/turnId", "openai/turn_id", "codexTurnId", "codex_turn_id", "turnId", "turn_id"]) ??
                      d?.turn_id ??
                      U(u, "turn") ??
                      `mcp-turn-${h}`,
                  },
                  l.mcpReq.signal,
                ),
              )
            return { content: m.contentItems.map(D), isError: !m.success }
          }),
          n
        )
        async function i() {
          let { tools: r } = N.parse(await e("tools/list", { threadStartKind: null == t ? "all" : "default" }))
          for (let e of r) a.set(e.name, e.namespace)
          return r
        }
      }
      function D(e) {
        if ("inputText" === e.type) return { text: e.text, type: "text" }
        let t = "inputImage" === e.type ? e.imageUrl : e.audioUrl,
          r = /^data:([^;,]+);base64,(.*)$/s.exec(t)
        return null == r
          ? { text: t, type: "text" }
          : { data: r[2], mimeType: r[1], type: "inputImage" === e.type ? "image" : "audio" }
      }
      function V(e, t) {
        for (let r of t) {
          let t = e[r]
          if ("string" == typeof t && t.trim()) return t
        }
        return null
      }
      function U(e, t) {
        let r = e[t]
        return "object" == typeof r && null != r && "id" in r && "string" == typeof r.id && r.id.trim() ? r.id : null
      }
    },
    53049(e, t, r) {
      var o = r(10931)
      let a = o.YjP().regex(/^[^\p{Cc}\p{Cf}\p{Cs}\u2028\u2029]*$/u),
        s = o
          .YjP()
          .max(64)
          .regex(/^[A-Za-z][A-Za-z0-9_-]*(?: [A-Za-z0-9_-]+)*$/)
          .refine((e) => "__proto__" !== e && "constructor" !== e && "prototype" !== e),
        n = o.KCZ([a.max(256), o.aig(), o.zMY(), o.chJ()]),
        i = o.g1P(s, n),
        l = a.max(128).refine((e) => e.trim().length > 0)
      r.d(
        t,
        {},
        {
          ME: function (e) {
            if (null != e && "object" == typeof e)
              try {
                var t
                let r = Object.getPrototypeOf(e)
                if (r !== Object.prototype && null != r) return
                let o = Object.getOwnPropertyDescriptors(e),
                  a = Reflect.ownKeys(o)
                if (
                  a.length > 6 ||
                  a.some((e) => !s.safeParse(e).success) ||
                  Object.values(o).some((e) => !e.enumerable || !Object.hasOwn(e, "value"))
                )
                  return
                let n = i.safeParse(Object.fromEntries(Object.entries(o).map(([e, t]) => [e, t.value])))
                if (
                  !n.success ||
                  !((t = JSON.stringify(n.data)).length <= 2048 && new TextEncoder().encode(t).byteLength <= 2048)
                )
                  return
                return n.data
              } catch {
                return
              }
          },
          Qv: function (e) {
            let t = l.safeParse(e)
            return t.success ? t.data : void 0
          },
        },
      )
    },
    89356(e, t, r) {
      var o = r(10931)
      r(98489)
      var a = r(182)
      ;[...new Set(["automation_update", "create_thread", "send_message_to_thread", "fork_thread", "handoff_thread"])]
      let s = o.Ikc({
        contentItems: o.YOg(
          o.gMt("type", [
            o.Ikc({ text: o.YjP(), type: o.euz("inputText") }),
            o.Ikc({ imageUrl: o.YjP(), type: o.euz("inputImage") }),
            o.Ikc({ audioUrl: o.YjP(), type: o.euz("inputAudio") }),
          ]),
        ),
        success: o.zMY(),
      })
      r.d(t, {
        $0: () => "mcp_servers.codex_app.enabled_tools",
        Hl: () => "plugins.codex-app-tools@openai-bundled.mcp_servers.codex_app.enabled_tools",
        K2: () => s,
        qD: () => a.qD,
      })
    },
    182(e, t, r) {
      r.d(t, {}, { Dv: "read_thread", PD: "codex_app", qD: ["codex_app", "plugin_management"] })
    },
    40135(e, t, r) {
      r.d(t, { r5: () => n, PL: () => s, L$: () => i })
      var o = r(10931)
      ;(r(53049), o.YjP().max(240))
      let a = o.Ikc({ type: o.euz("vscode-capn-rpc-message"), sessionId: o.YjP(), message: o.L5J() })
      ;(o.Ikc({ type: o.euz("vscode-capn-rpc-connect"), sessionId: o.YjP() }),
        o.gMt("type", [
          a,
          o.Ikc({ type: o.euz("vscode-webview-visibility-changed"), sessionId: o.YjP(), visible: o.zMY() }),
        ]))
      let s = 0x2d00000,
        n = "client-new-thread:"
      function i(e) {
        return e.startsWith(n)
      }
    },
    69242(e, t, r) {
      r(78335)
      var o = r(89477)
      ;(r(62228),
        r(86697),
        r(48412),
        process.platform,
        r.d(
          t,
          {},
          {
            VC: function (e) {
              o.mkdirSync(e, { mode: 448, recursive: !0 })
              let t = o.lstatSync(e),
                r = process.getuid?.()
              if (null == r || !t.isDirectory() || t.uid !== r)
                throw Error("Codex IPC directory is not owned by the current user")
              return (o.chmodSync(e, 448), r)
            },
          },
        ))
    },
    37073(e, t, r) {
      let o, a
      r.d(t, { SshWebsocketV0Transport: () => ek, resolveSshWebsocketV0TransportOptions: () => ex })
      var s = r(95398),
        n = r(78335),
        i = r(86697),
        l = r(26238),
        c = r(37418),
        u = r(94923),
        d = r(98489),
        p = r(97065),
        h = r(62564),
        m = r(53083),
        f = r(17983),
        g = r(4335),
        y = r(56786),
        v = r(22055),
        _ = r(87036),
        S = r(4304),
        b = r(63515),
        P = r(49899),
        $ = r(16310),
        w = r.n($),
        R = r(66538)
      r(9856)
      var j = r(9730),
        k = r(76272),
        I = r(38749),
        C = class extends Error {
          constructor(e, t) {
            ;(super(e, t), (this.name = "RequestError"))
          }
        },
        E = global.Request,
        x = class extends E {
          constructor(e, t) {
            ;("object" == typeof e && q in e && (e = e[q]()),
              void 0 !== t?.body?.getReader && (t.duplex ??= "half"),
              super(e, t))
          }
        },
        T = Symbol("wrapBodyStream"),
        q = Symbol("getRequestCache"),
        O = Symbol("requestCache"),
        Y = Symbol("incomingKey"),
        M = Symbol("urlKey"),
        N = Symbol("headersKey"),
        z = Symbol("abortControllerKey"),
        A = Symbol("getAbortController"),
        L = {
          get method() {
            return this[Y].method || "GET"
          },
          get url() {
            return this[M]
          },
          get headers() {
            return (this[N] ||= ((e) => {
              let t = [],
                r = e.rawHeaders
              for (let e = 0; e < r.length; e += 2) {
                let { [e]: o, [e + 1]: a } = r
                58 !== o.charCodeAt(0) && t.push([o, a])
              }
              return new Headers(t)
            })(this[Y]))
          },
          [A]() {
            return (this[q](), this[z])
          },
          [q]() {
            return (
              (this[z] ||= new AbortController()),
              (this[O] ||= ((e, t, r, o, a) => {
                let s = { method: e, headers: r, signal: a.signal }
                if ("TRACE" === e) {
                  s.method = "GET"
                  let e = new x(t, s)
                  return (Object.defineProperty(e, "method", { get: () => "TRACE" }), e)
                }
                if ("GET" !== e && "HEAD" !== e)
                  if ("rawBody" in o && o.rawBody instanceof Buffer)
                    s.body = new ReadableStream({
                      start(e) {
                        ;(e.enqueue(o.rawBody), e.close())
                      },
                    })
                  else if (o[T]) {
                    let e
                    s.body = new ReadableStream({
                      async pull(t) {
                        try {
                          e ||= k.Readable.toWeb(o).getReader()
                          let { done: r, value: a } = await e.read()
                          r ? t.close() : t.enqueue(a)
                        } catch (e) {
                          t.error(e)
                        }
                      },
                    })
                  } else s.body = k.Readable.toWeb(o)
                return new x(t, s)
              })(this.method, this[M], this.headers, this[Y], this[z]))
            )
          },
        }
      ;([
        "body",
        "bodyUsed",
        "cache",
        "credentials",
        "destination",
        "integrity",
        "mode",
        "redirect",
        "referrer",
        "referrerPolicy",
        "signal",
        "keepalive",
      ].forEach((e) => {
        Object.defineProperty(L, e, {
          get() {
            return this[q]()[e]
          },
        })
      }),
        ["arrayBuffer", "blob", "clone", "formData", "json", "text"].forEach((e) => {
          Object.defineProperty(L, e, {
            value: function () {
              return this[q]()[e]()
            },
          })
        }),
        Object.defineProperty(L, Symbol.for("nodejs.util.inspect.custom"), {
          value: function (e, t, r) {
            let o = { method: this.method, url: this.url, headers: this.headers, nativeRequest: this[O] }
            return `Request (lightweight) ${r(o, { ...t, depth: null == e ? null : e - 1 })}`
          },
        }),
        Object.setPrototypeOf(L, x.prototype))
      var H = Symbol("responseCache"),
        D = Symbol("getResponseCache"),
        V = Symbol("cache"),
        U = global.Response,
        K = class e {
          #e
          #t;
          [D]() {
            return (delete this[V], (this[H] ||= new U(this.#e, this.#t)))
          }
          constructor(t, r) {
            let o
            if (((this.#e = t), r instanceof e)) {
              let e = r[H]
              if (e) {
                ;((this.#t = e), this[D]())
                return
              }
              ;((this.#t = r.#t), (o = new Headers(r.#t.headers)))
            } else this.#t = r
            ;("string" == typeof t || void 0 !== t?.getReader || t instanceof Blob || t instanceof Uint8Array) &&
              (this[V] = [r?.status || 200, t, o || r?.headers])
          }
          get headers() {
            let e = this[V]
            return e
              ? (e[2] instanceof Headers ||
                  (e[2] = new Headers(e[2] || { "content-type": "text/plain; charset=UTF-8" })),
                e[2])
              : this[D]().headers
          }
          get status() {
            return this[V]?.[0] ?? this[D]().status
          }
          get ok() {
            let e = this.status
            return e >= 200 && e < 300
          }
        }
      function J(e, t, r) {
        let o = (t) => {
          e.cancel(t).catch(() => {})
        }
        return (
          t.on("close", o),
          t.on("error", o),
          (r ?? e.read()).then(n, a),
          e.closed.finally(() => {
            ;(t.off("close", o), t.off("error", o))
          })
        )
        function a(e) {
          e && t.destroy(e)
        }
        function s() {
          e.read().then(n, a)
        }
        function n({ done: r, value: o }) {
          try {
            if (r) t.end()
            else {
              if (t.write(o)) return e.read().then(n, a)
              t.once("drain", s)
            }
          } catch (e) {
            a(e)
          }
        }
      }
      ;(["body", "bodyUsed", "redirected", "statusText", "trailers", "type", "url"].forEach((e) => {
        Object.defineProperty(K.prototype, e, {
          get() {
            return this[D]()[e]
          },
        })
      }),
        ["arrayBuffer", "blob", "clone", "formData", "json", "text"].forEach((e) => {
          Object.defineProperty(K.prototype, e, {
            value: function () {
              return this[D]()[e]()
            },
          })
        }),
        Object.defineProperty(K.prototype, Symbol.for("nodejs.util.inspect.custom"), {
          value: function (e, t, r) {
            let o = { status: this.status, headers: this.headers, ok: this.ok, nativeResponse: this[H] }
            return `Response (lightweight) ${r(o, { ...t, depth: null == e ? null : e - 1 })}`
          },
        }),
        Object.setPrototypeOf(K, U),
        Object.setPrototypeOf(K.prototype, U.prototype))
      var B = (e) => {
        let t = {}
        e instanceof Headers || (e = new Headers(e ?? void 0))
        let r = []
        for (let [o, a] of e) "set-cookie" === o ? r.push(a) : (t[o] = a)
        return (r.length > 0 && (t["set-cookie"] = r), (t["content-type"] ??= "text/plain; charset=UTF-8"), t)
      }
      void 0 === global.crypto && (global.crypto = I)
      var F = Symbol("outgoingEnded"),
        G = Symbol("incomingDraining"),
        Z = (e) => {
          if (e.destroyed || e[G]) return
          if (((e[G] = !0), e instanceof j.Http2ServerRequest)) {
            try {
              e.stream?.close?.(j.constants.NGHTTP2_NO_ERROR)
            } catch {}
            return
          }
          let t = 0,
            r = () => {
              ;(clearTimeout(a), e.off("data", s), e.off("end", r), e.off("error", r))
            },
            o = () => {
              r()
              let t = e.socket
              t && !t.destroyed && t.destroySoon()
            },
            a = setTimeout(o, 500)
          a.unref?.()
          let s = (e) => {
            ;(t += e.length) > 0x4000000 && o()
          }
          ;(e.on("data", s), e.on("end", r), e.on("error", r), e.resume())
        },
        W = (e) =>
          new Response(null, {
            status:
              e instanceof Error && ("TimeoutError" === e.name || "TimeoutError" === e.constructor.name) ? 504 : 500,
          }),
        X = (e, t) => {
          let r = e instanceof Error ? e : Error("unknown error", { cause: e })
          "ERR_STREAM_PREMATURE_CLOSE" === r.code
            ? console.info("The user aborted a request.")
            : (console.error(e),
              t.headersSent || t.writeHead(500, { "Content-Type": "text/plain" }),
              t.end(`Error: ${r.message}`),
              t.destroy(r))
        },
        Q = (e) => {
          "flushHeaders" in e && e.writable && e.flushHeaders()
        },
        ee = async (e, t) => {
          let [r, o, a] = e[V],
            s = !1
          if (a) {
            if (a instanceof Headers) ((s = a.has("content-length")), (a = B(a)))
            else if (Array.isArray(a)) {
              let e = new Headers(a)
              ;((s = e.has("content-length")), (a = B(e)))
            } else
              for (let e in a)
                if (14 === e.length && "content-length" === e.toLowerCase()) {
                  s = !0
                  break
                }
          } else a = { "content-type": "text/plain; charset=UTF-8" }
          ;(!s &&
            ("string" == typeof o
              ? (a["Content-Length"] = Buffer.byteLength(o))
              : o instanceof Uint8Array
                ? (a["Content-Length"] = o.byteLength)
                : o instanceof Blob && (a["Content-Length"] = o.size)),
            t.writeHead(r, a),
            "string" == typeof o || o instanceof Uint8Array
              ? t.end(o)
              : o instanceof Blob
                ? t.end(new Uint8Array(await o.arrayBuffer()))
                : (Q(t),
                  await (function (e, t) {
                    if (e.locked) throw TypeError("ReadableStream is locked.")
                    if (!t.destroyed) return J(e.getReader(), t)
                  })(o, t)?.catch((e) => X(e, t))),
            t[F]?.())
        },
        et = (e, t = {}) => {
          let r = t.autoCleanupIncoming ?? !0
          return (
            !1 !== t.overrideGlobalObjects &&
              global.Request !== x &&
              (Object.defineProperty(global, "Request", { value: x }),
              Object.defineProperty(global, "Response", { value: K })),
            async (o, a) => {
              let s, n
              try {
                n = ((e, t) => {
                  let r,
                    o = Object.create(L)
                  o[Y] = e
                  let a = e.url || ""
                  if ("/" !== a[0] && (a.startsWith("http://") || a.startsWith("https://"))) {
                    if (e instanceof j.Http2ServerRequest)
                      throw new C("Absolute URL for :path is not allowed in HTTP/2")
                    try {
                      let e = new URL(a)
                      o[M] = e.href
                    } catch (e) {
                      throw new C("Invalid absolute URL", { cause: e })
                    }
                    return o
                  }
                  let s = (e instanceof j.Http2ServerRequest ? e.authority : e.headers.host) || t
                  if (!s) throw new C("Missing host header")
                  if (e instanceof j.Http2ServerRequest) {
                    if ("http" !== (r = e.scheme) && "https" !== r) throw new C("Unsupported scheme")
                  } else r = e.socket && e.socket.encrypted ? "https" : "http"
                  let n = new URL(`${r}://${s}${a}`)
                  if (n.hostname.length !== s.length && n.hostname !== s.replace(/:\d+$/, ""))
                    throw new C("Invalid host header")
                  return ((o[M] = n.href), o)
                })(o, t.hostname)
                let i = !r || "GET" === o.method || "HEAD" === o.method
                if (
                  (i ||
                    ((o[T] = !0),
                    o.on("end", () => {
                      i = !0
                    }),
                    o instanceof j.Http2ServerRequest &&
                      (a[F] = () => {
                        i ||
                          setTimeout(() => {
                            i ||
                              setTimeout(() => {
                                Z(o)
                              })
                          })
                      }),
                    a.on("finish", () => {
                      i || Z(o)
                    })),
                  a.on("close", () => {
                    ;(n[z] &&
                      (o.errored
                        ? n[z].abort(o.errored.toString())
                        : a.writableFinished || n[z].abort("Client connection prematurely closed.")),
                      i ||
                        setTimeout(() => {
                          i ||
                            setTimeout(() => {
                              Z(o)
                            })
                        }))
                  }),
                  (s = e(n, { incoming: o, outgoing: a })),
                  V in s)
                )
                  return ee(s, a)
              } catch (e) {
                if (s) return X(e, a)
                if (t.errorHandler) {
                  if (!(s = await t.errorHandler(n || e instanceof C ? e : new C(e.message, { cause: e })))) return
                } else s = n ? W(e) : new Response(null, { status: 400 })
              }
              try {
                return await (async (e, t, r = {}) => {
                  if ("function" == typeof e.then)
                    if (r.errorHandler)
                      try {
                        e = await e
                      } catch (o) {
                        let t = await r.errorHandler(o)
                        if (!t) return
                        e = t
                      }
                    else e = await e.catch(W)
                  if (V in e) return ee(e, t)
                  let o = B(e.headers)
                  if (e.body) {
                    let r,
                      a = e.body.getReader(),
                      s = [],
                      n = !1
                    if ("chunked" !== o["transfer-encoding"]) {
                      let e = 2
                      for (let t = 0; t < e; t++) {
                        r ||= a.read()
                        let o = await (async function (e) {
                          return Promise.race([e, Promise.resolve().then(() => Promise.resolve(void 0))])
                        })(r).catch((e) => {
                          ;(console.error(e), (n = !0))
                        })
                        if (!o) {
                          if (1 === t) {
                            ;(await new Promise((e) => setTimeout(e)), (e = 3))
                            continue
                          }
                          break
                        }
                        if (((r = void 0), o.value && s.push(o.value), o.done)) {
                          n = !0
                          break
                        }
                      }
                      !n || "content-length" in o || (o["content-length"] = s.reduce((e, t) => e + t.length, 0))
                    }
                    ;(t.writeHead(e.status, o),
                      s.forEach((e) => {
                        t.write(e)
                      }),
                      n ? t.end() : (0 === s.length && Q(t), await J(a, t, r)))
                  } else o["x-hono-already-sent"] || (t.writeHead(e.status, o), t.end())
                  t[F]?.()
                })(s, a, t)
              } catch (e) {
                return X(e, a)
              }
            }
          )
        },
        er = class {
          _webStandardTransport
          _requestListener
          _requestContext = new WeakMap()
          constructor(e = {}) {
            ;((this._webStandardTransport = new R.aA(e)),
              (this._requestListener = et(
                async (e) => {
                  let t = this._requestContext.get(e)
                  return this._webStandardTransport.handleRequest(e, {
                    authInfo: t?.authInfo,
                    parsedBody: t?.parsedBody,
                  })
                },
                { overrideGlobalObjects: !1 },
              )))
          }
          get sessionId() {
            return this._webStandardTransport.sessionId
          }
          set onclose(e) {
            this._webStandardTransport.onclose = e
          }
          get onclose() {
            return this._webStandardTransport.onclose
          }
          set onerror(e) {
            this._webStandardTransport.onerror = e
          }
          get onerror() {
            return this._webStandardTransport.onerror
          }
          set onmessage(e) {
            this._webStandardTransport.onmessage = e
          }
          get onmessage() {
            return this._webStandardTransport.onmessage
          }
          async start() {
            return this._webStandardTransport.start()
          }
          async close() {
            return this._webStandardTransport.close()
          }
          async send(e, t) {
            return this._webStandardTransport.send(e, t)
          }
          setSupportedProtocolVersions(e) {
            this._webStandardTransport.setSupportedProtocolVersions(e)
          }
          setScopeChallengeResolver(e) {
            this._webStandardTransport.setScopeChallengeResolver(e)
          }
          async handleRequest(e, t, r) {
            let o = e.auth
            await et(async (e) => this._webStandardTransport.handleRequest(e, { authInfo: o, parsedBody: r }), {
              overrideGlobalObjects: !1,
            })(e, t)
          }
          closeSSEStream(e) {
            this._webStandardTransport.closeSSEStream(e)
          }
          closeStandaloneSSEStream() {
            this._webStandardTransport.closeStandaloneSSEStream()
          }
        },
        eo = r(49053),
        ea = r(34618),
        es = r(75617),
        en = r(90034),
        ei = r(4482),
        el = r(10931)
      ;(r(87617),
        (0, c.promisify)(s.execFile),
        r(32892),
        r(99029),
        (0, c.promisify)(s.execFile),
        r(21747),
        r(48412),
        r(69242))
      var ec = r(87983)
      ;(el.Ikc({
        data: el.Ikc({
          reason: el.k5n(["cloudRequirements", "cloudConfigBundle"]),
          errorCode: el.k5n(["Timeout", "RequestFailed"]),
          statusCode: el.aig().int().optional(),
        }),
      }),
        el.Ikc({ code: el.aig(), message: el.YjP(), data: el.L5J().optional() }))
      let eu = new Set([
          "INIT_CWD",
          "npm_command",
          "npm_execpath",
          "npm_node_execpath",
          "PNPM_PACKAGE_NAME",
          "PNPM_SCRIPT_SRC_DIR",
        ]),
        ed = ["npm_config_", "npm_lifecycle_", "npm_package_"]
      function ep(e) {
        for (let t of Object.keys(e)) {
          let r = t.toLowerCase()
          ;(eu.has(t) || ed.some((e) => r.startsWith(e))) && delete e[t]
        }
      }
      let eh = process.env.CODEX_ELECTRON_USER_DATA_PATH?.trim() ? process.env.CODEX_HOME : void 0,
        em = new Set(),
        ef = '"${CODEX_HOME:-$HOME/.codex}/app-server-control"',
        eg = `${ef}/app-server-control.sock`,
        ey = "no-control-socket",
        ev = '"${CODEX_HOME:-$HOME/.codex}/app-server-control/app-server.log"',
        e_ = '"${CODEX_HOME:-$HOME/.codex}/app-server-control/forwarded-ssh-agent.sock"',
        eS = [
          'if [ -S "${SSH_AUTH_SOCK:-}" ]; then ln -sfn -- "$SSH_AUTH_SOCK" ',
          e_,
          "; elif [ ! -S ",
          e_,
          " ]; then rm -f -- ",
          e_,
          "; fi",
        ].join(""),
        eb = new Map()
      function eP(e) {
        let t = ["-v", "-o", "BatchMode=yes"]
        return (
          null != e && t.push("-o", `ConnectTimeout=${e}`),
          t.push("-o", "ServerAliveInterval=15", "-o", "ServerAliveCountMax=12"),
          t
        )
      }
      function e$(e) {
        return (0, c.stripVTControlCharacters)(e)
          .split(/\r?\n/u)
          .map((e) => e.trim())
          .filter((e) => "" !== e && !/^debug\d+:/u.test(e))
          .join("\n")
          .trim()
      }
      function ew(e) {
        return (
          /^ssh: Could not resolve hostname /imu.test(e) ||
          /^ssh: connect to host \S+ port \d+: (?:network is unreachable|network is down|no route to host)$/imu.test(
            e,
          ) ||
          /^Error: connect to gateway \S+: dial tcp\b[^\n]*: (?:no such host|network is unreachable|network is down|no route to host|i\/o timeout)$/imu.test(
            e,
          )
        )
      }
      function eR(e, t) {
        let r = t.alias?.trim() || t.host
        if (ew(e))
          return (0, es.F$)().formatMessage({
            messageId: "native.ssh.hostUnreachable",
            defaultMessage: "Couldn\u2019t reach {host}. Check your network connection and try again.",
            values: { host: r },
          })
        let o =
          /failed to do websocket handshake with the server [^\n]*\nCaused by:\nInvalid status code: ([45]\d{2})\b/iu.exec(
            e,
          )?.[1]
        if (null == o) return null
        let a = (0, es.F$)()
        return "401" === o || "403" === o
          ? a.formatMessage({
              messageId: "native.ssh.handshakeAccess",
              defaultMessage:
                "Couldn\u2019t connect to {host}. The gateway rejected the WebSocket handshake (HTTP {status}). Check your SSH access to this host, then try again.",
              values: { host: r, status: o },
            })
          : a.formatMessage({
              messageId: "native.ssh.handshakeFailed",
              defaultMessage:
                "Couldn\u2019t connect to {host}. The WebSocket handshake failed (HTTP {status}). Try again later.",
              values: { host: r, status: o },
            })
      }
      function ej(e) {
        if (e.alias?.trim()) return [e.alias.trim()]
        let t = []
        return (
          e.identity?.trim() && t.push("-i", e.identity.trim()),
          null != e.port && t.push("-p", String(e.port)),
          t.push(e.host),
          t
        )
      }
      class ek {
        options
        kind = "websocket"
        logger = (0, p.$C)("AppServerTransportSshWebsocket")
        proxyStreams = new Set()
        hasConnected = !1
        disposed = !1
        installedCodexVersion
        desktopSocketDirectory
        desktopSession = null
        constructor(e) {
          this.options = e
        }
        supportsReconnect() {
          return !0
        }
        onAppServerInitializationFailed() {
          this.hasConnected = !1
        }
        get desktopMcpServerConfig() {
          return this.desktopSession?.forwardVerified ? this.desktopSession.endpoint.mcpServerConfig : null
        }
        dispose() {
          for (let e of ((this.disposed = !0), this.revokeDesktopSession(), this.proxyStreams)) e.destroy()
          this.proxyStreams.clear()
        }
        async connect() {
          if (this.disposed) throw Error("SSH transport is disposed")
          await this.options.prepareConnect?.()
          let e = this.startShellEnvLoadForSsh()
          ;(e.promise
            .then((e) => {
              this.logShellEnvLoadForSsh({ result: e, sshAttempted: !0, sshPhase: "connect" })
            })
            .catch((t) => {
              this.logger.warning("ssh_websocket_v0.shell_env_load_unexpected_error", {
                safe: { ...eT(e.getState()), sshAttempted: !0, sshPhase: "connect" },
                sensitive: {
                  error: t,
                  path: process.env.PATH ?? null,
                  sshAlias: this.options.sshConnection.alias,
                  sshHost: this.options.sshConnection.host,
                  sshPort: this.options.sshConnection.port,
                },
              })
            }),
            await this.waitForShellEnvIfProxyCommandNeedsPath(e, "connect"))
          let t = { phase: "connect", shellEnv: e.getState() }
          if (this.hasConnected)
            try {
              return await this.connectWithDesktopMcpFallback(t)
            } catch (e) {
              if (eI(e)) throw e
              this.logger.warning("ssh_websocket_v0.existing_app_server_reconnect_failed", {
                safe: { ...eT(t.shellEnv), sshPhase: t.phase },
                sensitive: {
                  error: e,
                  sshAlias: this.options.sshConnection.alias,
                  sshHost: this.options.sshConnection.host,
                  sshPort: this.options.sshConnection.port,
                },
              })
            }
          return (
            (this.installedCodexVersion = void 0),
            await this.ensureRemoteAppServer(t),
            this.connectWithDesktopMcpFallback(t)
          )
        }
        async connectWithDesktopMcpFallback(e) {
          let t = null != this.desktopSession,
            r = await this.getOrCreateDesktopSession()
          if (null != r)
            try {
              let t = await this.connectToRemoteAppServer(e, r.endpoint)
              return ((r.forwardVerified = !0), t)
            } catch (o) {
              if (eI(o)) throw o
              if (null != this.desktopSocketDirectory && t)
                return ((r.forwardVerified = !1), this.connectToRemoteAppServer(e, null))
              if (
                (this.revokeDesktopSession(r),
                (null != this.desktopSocketDirectory || r.forwardVerified) &&
                  !this.disposed &&
                  o instanceof h.Wp &&
                  "forward-refused" === o.failureReason)
              )
                return ((this.desktopSocketDirectory = void 0), this.connectWithDesktopMcpFallback(e))
              this.logger.warning("ssh_websocket_v0.desktop_mcp_unavailable", { safe: {}, sensitive: { error: o } })
            }
          return this.connectToRemoteAppServer(e, null)
        }
        async getOrCreateDesktopSession() {
          if (null != this.desktopSession) return this.desktopSession
          if (null == this.options.desktopAppTools) return null
          try {
            let e = await (async function ({ hostId: e, handlers: t, socketDirectory: r }) {
              let o = await (function ({ hostId: e, callTool: t, listTools: r }) {
                  return (async function (e) {
                    let t = (0, n.randomBytes)(32).toString("base64url"),
                      r = Buffer.from(`Bearer ${t}`),
                      o = new AbortController(),
                      a = new Map(),
                      s = w().createServer((t, s) => {
                        ;(async function (t, s) {
                          let i,
                            l = Buffer.from(t.headers.authorization ?? "")
                          if (o.signal.aborted || l.length !== r.length || !(0, n.timingSafeEqual)(l, r))
                            return void s.writeHead(401).end()
                          if (
                            "/mcp" !== t.url ||
                            null != t.headers.origin ||
                            !/^127\.0\.0\.1:\d+$/.test(t.headers.host ?? "")
                          )
                            return void s.writeHead(403).end()
                          let c = t.headers["mcp-session-id"],
                            u = "string" == typeof c ? a.get(c)?.transport : void 0
                          if (null != c && null == u) return void s.writeHead(404).end()
                          if ("POST" === t.method) {
                            let e = [],
                              r = 0
                            for await (let o of t) {
                              if (!Buffer.isBuffer(o)) throw Error("Invalid HTTP body chunk")
                              if ((r += o.length) > 8388608) return void s.writeHead(413).end()
                              e.push(o)
                            }
                            try {
                              i = JSON.parse(Buffer.concat(e).toString("utf8"))
                            } catch {
                              s.writeHead(400).end()
                              return
                            }
                          }
                          if (o.signal.aborted) return void s.writeHead(401).end()
                          if (null == u) {
                            if ("POST" !== t.method || a.size >= 256) return void s.writeHead(503).end()
                            let r = (0, n.randomUUID)(),
                              l = (0, eo.$)({
                                request: (t, r, a) => {
                                  let s = AbortSignal.any([o.signal, ...(null == a ? [] : [a])])
                                  return (s.throwIfAborted(), e.request(t, r, s))
                                },
                              })
                            ;((u = new er({ sessionIdGenerator: () => r, enableJsonResponse: !0 })),
                              a.set(r, { server: l, transport: u }),
                              (l.onclose = () => {
                                a.delete(r)
                              }))
                            try {
                              ;(await l.connect(u), await u.handleRequest(t, s, i))
                            } finally {
                              null == u.sessionId && (await l.close())
                            }
                            return
                          }
                          await u.handleRequest(t, s, i)
                        })(t, s).catch(() => {
                          ;(s.headersSent || s.writeHead(500), s.end())
                        })
                      })
                    ;((s.headersTimeout = 1e4),
                      (s.requestTimeout = 3e4),
                      await new Promise((e, t) => {
                        ;(s.once("error", t), s.listen(0, "127.0.0.1", e))
                      }))
                    let i = s.address()
                    if (null == i || "string" == typeof i)
                      throw (s.close(), Error("Desktop MCP did not bind a loopback port"))
                    return {
                      port: i.port,
                      bearerToken: t,
                      async dispose() {
                        ;(o.abort(),
                          await Promise.allSettled([...a.values()].map((e) => e.server.close())),
                          a.clear(),
                          s.closeAllConnections(),
                          await new Promise((e) => s.close(() => e())))
                      },
                    }
                  })((0, ea.Nk)(e, { callTool: t, listTools: r }))
                })({ ...t, hostId: e }),
                a = o.port,
                s = null == r ? null : (0, n.randomUUID)(),
                l = a.toString(16).toUpperCase().padStart(4, "0"),
                c = `listeners=$(awk '$4 == "0A" && $2 ~ /:${l}$/ {print $2}' /proc/net/tcp /proc/net/tcp6) || exit 1
[ "$listeners" = '0100007F:${l}' ] || exit 1`
              return {
                mcpServerConfig: {
                  ...P.q$,
                  url: null == s ? `http://127.0.0.1:${a}/mcp` : `codex-desktop://${s}`,
                  http_headers: { Authorization: `Bearer ${o.bearerToken}` },
                },
                createForward() {
                  let e = `127.0.0.1:${a}`,
                    t = c
                  if (null != r && null != s) {
                    e = i.posix.join(r, `forward-${(0, n.randomUUID)()}.sock`)
                    let o = i.posix.join(r, `desktop-${s}.sock`)
                    t = `[ -S ${(0, S.hD)(e)} ] && mv -fT -- ${(0, S.hD)(e)} ${(0, S.hD)(o)} || exit 1`
                  }
                  return {
                    remoteForwardCheck: t,
                    sshArgs: [
                      "-o",
                      "ControlMaster=no",
                      "-o",
                      "ControlPath=none",
                      "-o",
                      "ExitOnForwardFailure=yes",
                      "-R",
                      `${e}:127.0.0.1:${a}`,
                    ],
                  }
                },
                dispose: () => o.dispose(),
              }
            })({ ...this.options.desktopAppTools, socketDirectory: this.desktopSocketDirectory })
            if (this.disposed) throw (await e.dispose(), Error("SSH transport is disposed"))
            return ((this.desktopSession = { endpoint: e, forwardVerified: !1 }), this.desktopSession)
          } catch (e) {
            return (
              this.logger.warning("ssh_websocket_v0.desktop_mcp_setup_failed", { safe: {}, sensitive: { error: e } }),
              null
            )
          }
        }
        async connectToRemoteAppServer(e, t) {
          return this.runWithSshStartupGate(async () => {
            if (this.disposed) throw Error("SSH transport is disposed")
            let r = { current: null },
              o = (0, m._)(),
              a = new b.Ay("ws://codex-app-server/rpc", {
                perMessageDeflate: !1,
                headers: o,
                createConnection: () => ((r.current = this.createSshProxyStream(e, t)), r.current),
              }),
              s = { current: null },
              n = (e) => {
                s.current = s.current ?? e
              }
            a.on("error", n)
            let i = 0x4000000
            a.once("upgrade", (e) => {
              let t = Number(e.headers["x-codex-websocket-max-unfragmented-message-bytes"])
              Number.isSafeInteger(t) && t > 0 && 0x1000000 !== t && (i = Math.min(t, 0x4000000))
            })
            let l = new m.s(a, null != o, void 0, !0)
            a.once("close", () => {
              r.current?.destroy()
            })
            try {
              var c
              if (
                (await ((c = a).readyState === b.Ay.OPEN
                  ? Promise.resolve()
                  : new Promise((e, t) => {
                      let r = null,
                        o = () => {
                          ;(null != r && clearTimeout(r), c.off("open", a), c.off("error", s), c.off("close", n))
                        },
                        a = () => {
                          ;(o(), e())
                        },
                        s = (e) => {
                          ;(o(), t(e))
                        },
                        n = () => {
                          ;(o(), t(Error("SSH websocket closed before opening")))
                        }
                      ;(c.once("open", a),
                        c.once("error", s),
                        c.once("close", n),
                        (r = setTimeout(() => {
                          ;(o(), t(Error("SSH websocket open timed out")))
                        }, 3e4)).unref())
                    })),
                null != s.current)
              )
                throw s.current
            } catch (e) {
              throw (r.current?.destroy(), a.terminate(), e)
            }
            let u = new f.s(a, void 0, { maximumFrameBytes: Math.min(0x1000000, i), maximumMessageBytes: i }, l)
            return (
              a.off("error", n),
              this.logger.info("app_server_connection.compression_negotiated", {
                safe: {
                  connectionId: (0, h.K7)(u),
                  transport: "ssh_websocket",
                  compression: l.compression,
                  compressionOffered: null != o,
                },
                sensitive: {
                  sshAlias: this.options.sshConnection.alias,
                  sshHost: this.options.sshConnection.host,
                  sshPort: this.options.sshConnection.port,
                },
              }),
              (0, g.C)(a, {
                onPongTimeout: () => {
                  ;((u.terminationReason = "pong_timeout"), a.terminate())
                },
              }),
              (this.hasConnected = !0),
              u
            )
          })
        }
        revokeDesktopSession(e = this.desktopSession) {
          null != e && this.desktopSession === e && ((this.desktopSession = null), e.endpoint.dispose())
        }
        startShellEnvLoadForSsh() {
          let e = {
            caller: "ssh_connect",
            pathEntryCount: eq(process.env.PATH ?? null),
            resultSource: "pending",
            status: "loading",
          }
          return {
            getState: () => e,
            promise: (
              this.options.loadShell ??
              async function ({ caller: e = "startup", retryFailed: t = !0, timeoutMs: r = 5e3 } = {}) {
                if (null != a && ("loaded" === a.status || !t)) return { ...a, caller: e, resultSource: "cache" }
                if (null != o && o.timeoutMs >= r) return { ...(await o.promise), caller: e }
                let s = {
                  timeoutMs: r,
                  promise: (async function (e, t) {
                    var r
                    let o,
                      a,
                      s = Date.now()
                    ei.app.isPackaged || (ep(process.env), em.forEach((e) => e()))
                    let n = await ((r = t),
                    (a = new AbortController()),
                    Promise.race([
                      (0, ec.MN)({ interactive: !0, extraEnv: { [ec.$z]: "1" }, signal: a.signal }).then(
                        (e) => ({ status: "loaded", userEnv: e }),
                        (e) => ({ status: "failed", detail: e instanceof Error ? e.message : String(e) }),
                      ),
                      new Promise((e) => {
                        o = setTimeout(() => {
                          ;(a.abort(), e({ status: "timed_out", detail: `Timed out after ${r}ms.` }))
                        }, r).unref()
                      }),
                    ]).finally(() => clearTimeout(o)))
                    "loaded" === n.status &&
                      ((function (e) {
                        for (let [t, r] of Object.entries(e))
                          "CODEX_ACCESS_TOKEN" !== ("win32" === process.platform ? t.toUpperCase() : t) &&
                            (process.env[t] = r)
                        null != eh && (process.env.CODEX_HOME = eh)
                      })(n.userEnv),
                      ei.app.isPackaged || ep(process.env),
                      em.forEach((e) => e()))
                    let l = process.env.PATH ?? null,
                      c = {
                        caller: e,
                        durationMs: Date.now() - s,
                        pathEntryCount: l ? l.split(i.delimiter).length : 0,
                        resultSource: "load",
                        timeoutMs: t,
                      },
                      { status: u } = n
                    if ("loaded" === u) return { ...c, status: u, path: l }
                    let { detail: d } = n
                    return (
                      (0, p.tZ)().warning("Failed to load shell env", {
                        safe: { ...c, status: u },
                        sensitive: { detail: d, path: l },
                      }),
                      { ...c, status: u, path: l, detail: d }
                    )
                  })(e, r),
                }
                o = s
                try {
                  var n
                  let e = await s.promise
                  return ((n = e), ("loaded" === n.status || a?.status !== "loaded") && (a = n), e)
                } finally {
                  o === s && (o = void 0)
                }
              }
            )({ caller: "ssh_connect", timeoutMs: 1e4 }).then((t) => {
              var r
              return (
                (e = {
                  caller: (r = t).caller,
                  durationMs: r.durationMs,
                  pathEntryCount: r.pathEntryCount,
                  resultSource: r.resultSource,
                  status: r.status,
                  timeoutMs: r.timeoutMs,
                }),
                t
              )
            }),
          }
        }
        async waitForShellEnvIfProxyCommandNeedsPath(e, t) {
          if ((await Promise.resolve(), "loading" !== e.getState().status)) return
          let r = await this.getSshProxyCommandShellEnvDependency()
          if (
            (this.logger.info("ssh_websocket_v0.shell_env_wait_decision", {
              safe: {
                needsShellEnv: r.needsShellEnv,
                pathEntryCount: r.pathEntryCount,
                reason: r.reason,
                sshPhase: t,
                timeoutMs: 5e3,
              },
              sensitive: {
                commandName: r.commandName,
                path: process.env.PATH ?? null,
                proxyCommand: r.proxyCommand,
                sshAlias: this.options.sshConnection.alias,
                sshHost: this.options.sshConnection.host,
                sshPort: this.options.sshConnection.port,
              },
            }),
            !r.needsShellEnv)
          )
            return
          let o = Date.now()
          try {
            let a = await e.promise
            this.logger.info("ssh_websocket_v0.shell_env_wait_completed", {
              safe: {
                durationMs: Date.now() - o,
                pathEntryCount: a.pathEntryCount,
                reason: r.reason,
                resultSource: a.resultSource,
                sshPhase: t,
                status: a.status,
                timeoutMs: a.timeoutMs,
              },
              sensitive: {
                detail: "loaded" === a.status ? null : a.detail,
                path: a.path,
                proxyCommand: r.proxyCommand,
                sshAlias: this.options.sshConnection.alias,
                sshHost: this.options.sshConnection.host,
                sshPort: this.options.sshConnection.port,
              },
            })
          } catch (e) {
            this.logger.warning("ssh_websocket_v0.shell_env_wait_unexpected_error", {
              safe: { durationMs: Date.now() - o, reason: r.reason, sshPhase: t },
              sensitive: {
                error: e,
                proxyCommand: r.proxyCommand,
                sshAlias: this.options.sshConnection.alias,
                sshHost: this.options.sshConnection.host,
                sshPort: this.options.sshConnection.port,
              },
            })
          }
        }
        async getSshProxyCommandShellEnvDependency() {
          let e = Date.now()
          try {
            let t = (0, y.s)({ args: ["ssh", "-G", ...ej(this.options.sshConnection)], spawnInsideWsl: !1 }),
              r = await eY({ process: t, timeoutMs: 5e3, timeoutMessage: "SSH: local ssh config probe timed out" })
            if (0 !== r.code)
              return (
                this.logger.warning("ssh_websocket_v0.ssh_config_probe_failed", {
                  safe: { code: r.code, durationMs: Date.now() - e, timeoutMs: 5e3 },
                  sensitive: {
                    sshAlias: this.options.sshConnection.alias,
                    sshHost: this.options.sshConnection.host,
                    sshPort: this.options.sshConnection.port,
                    stderr: r.stderr,
                    stdout: r.stdout,
                  },
                }),
                eO()
              )
            return (function (e, t) {
              var r, o, a, s
              let n = (function (e) {
                  let t = null
                  for (let r of e.split(/\r?\n/u)) {
                    let e = /^proxycommand\s+(?<command>.*)$/iu.exec(r.trim())
                    e?.groups?.command != null && (t = e.groups.command.trim())
                  }
                  return t
                })(e),
                i = eq(t)
              if (null == n)
                return {
                  commandName: null,
                  needsShellEnv: !1,
                  pathEntryCount: i,
                  proxyCommand: null,
                  reason: "no_proxy_command",
                }
              if ("none" === n.toLowerCase())
                return {
                  commandName: null,
                  needsShellEnv: !1,
                  pathEntryCount: i,
                  proxyCommand: n,
                  reason: "proxy_command_none",
                }
              let l =
                ((r = n),
                (function e(t, r) {
                  let o = (function (e) {
                    if (
                      (function (e) {
                        let t = null,
                          r = !1
                        for (let o = 0; o < e.length; o += 1) {
                          let a = e[o]
                          if (r) {
                            r = !1
                            continue
                          }
                          if ("\\" === a && "'" !== t) {
                            r = !0
                            continue
                          }
                          if (null != t) {
                            a === t && (t = null)
                            continue
                          }
                          if ("'" === a || '"' === a) {
                            t = a
                            continue
                          }
                          if (/[;&|<>]/u.test(a)) return !0
                        }
                        return !1
                      })(e)
                    )
                      return null
                    try {
                      return (0, S.lD)(e)
                    } catch {
                      return null
                    }
                  })(t)
                  if (null == o) return null
                  for (let t = 0; t < o.length; t += 1) {
                    var a
                    let s = o[t]
                    if (
                      ((a = s), !/^[A-Za-z_][A-Za-z0-9_]*=/u.test(a) && "exec" !== s && "command" !== s) &&
                      "env" !== s
                    ) {
                      if (
                        r < 2 &&
                        (function (e) {
                          let t = e.replace(/\\/gu, "/").toLowerCase(),
                            r = t.slice(t.lastIndexOf("/") + 1)
                          return "sh" === r || "bash" === r || "zsh" === r || "dash" === r || "ksh" === r
                        })(s)
                      ) {
                        let a = (function (e, t) {
                          for (let r = t; r < e.length; r += 1) {
                            let t = e[r]
                            if ("-c" === t || /^-[^-]*c/u.test(t)) return e[r + 1] ?? null
                            if (!t.startsWith("-") || "--" === t) break
                          }
                          return null
                        })(o, t + 1)
                        if (null != a) return e(a, r + 1)
                      }
                      return s
                    }
                  }
                  return null
                })(r, 0))
              return null == l
                ? {
                    commandName: null,
                    needsShellEnv: !1,
                    pathEntryCount: i,
                    proxyCommand: n,
                    reason: "proxy_command_unparsed",
                  }
                : (o = l).includes("/") || o.includes("\\") || /^[A-Za-z]:/u.test(o)
                  ? {
                      commandName: l,
                      needsShellEnv: !1,
                      pathEntryCount: i,
                      proxyCommand: n,
                      reason: "proxy_command_has_path",
                    }
                  : ((a = l),
                      (s = t),
                      null != s &&
                        "" !== s &&
                        null != v.K.resolve(a, { env: { PATH: s, PATHEXT: process.env.PATHEXT } }))
                    ? {
                        commandName: l,
                        needsShellEnv: !1,
                        pathEntryCount: i,
                        proxyCommand: n,
                        reason: "proxy_command_resolved_in_path",
                      }
                    : {
                        commandName: l,
                        needsShellEnv: !0,
                        pathEntryCount: i,
                        proxyCommand: n,
                        reason: "proxy_command_unresolved_in_path",
                      }
            })(r.stdout, process.env.PATH ?? null)
          } catch (t) {
            return (
              this.logger.warning("ssh_websocket_v0.ssh_config_probe_failed", {
                safe: { durationMs: Date.now() - e, timeoutMs: 5e3 },
                sensitive: {
                  error: t,
                  sshAlias: this.options.sshConnection.alias,
                  sshHost: this.options.sshConnection.host,
                  sshPort: this.options.sshConnection.port,
                },
              }),
              eO()
            )
          }
        }
        logShellEnvLoadForSsh({ result: e, sshAttempted: t, sshPhase: r }) {
          this.logger.info("ssh_websocket_v0.shell_env_load_completed", {
            safe: {
              caller: e.caller,
              durationMs: e.durationMs,
              pathEntryCount: e.pathEntryCount,
              resultSource: e.resultSource,
              sshAttempted: t,
              sshPhase: r,
              status: e.status,
              timeoutMs: e.timeoutMs,
            },
            sensitive: {
              detail: "loaded" === e.status ? null : e.detail,
              path: e.path,
              sshAlias: this.options.sshConnection.alias,
              sshHost: this.options.sshConnection.host,
              sshPort: this.options.sshConnection.port,
            },
          })
        }
        async ensureRemoteAppServer(e) {
          ;(this.logger.info("ssh_websocket_v0.ensure_remote_app_server", {
            safe: { ...eT(e.shellEnv), sshAttempted: !0, sshPhase: e.phase },
            sensitive: {
              sshAlias: this.options.sshConnection.alias,
              sshHost: this.options.sshConnection.host,
              sshPort: this.options.sshConnection.port,
            },
          }),
            await this.startRemoteAppServer(e))
        }
        async startRemoteAppServer(e) {
          let t,
            r,
            o = (0, en.e2)(),
            a = (0, S.hD)(o)
          try {
            t = await this.runRemoteLoginShellCommand({
              command: `command -v ${a} >/dev/null 2>&1 || exit 86; ${a} --version || exit 87`,
              context: e,
              operation: "codex_path_probe",
              timeoutMessage: "SSH: codex path probe timed out",
            })
          } catch (e) {
            throw this.createSshSetupError("remote_codex_lookup", e)
          }
          if (86 === t.code)
            throw new h.Wp({
              failureReason: "remote-codex-not-found",
              message: "No `codex` found in PATH. Please install the Codex CLI on the remote machine.",
              stage: "remote_codex_lookup",
            })
          if (0 !== t.code && 87 !== t.code)
            throw this.createSshSetupError(
              "remote_codex_lookup",
              Error(await this.getSshCommandFailureMessage(t)),
              eC(t.code, t.stderr),
            )
          let s = this.cacheInstalledCodexVersion(t)
          if (null != s && !(0, u.dl)(s)) throw Error(u.qc + s)
          let n = null != this.options.desktopAppTools && (0, d.JF)(s, "desktopMcpSocket"),
            i = [
              'uid=$(id -u) || exit 1; printf "%s\\n" "$uid"; ',
              n ? `if [ -S ${eg} ]; then ${a} app-server daemon version 2>/dev/null || :; else echo ${ey}; fi; ` : "",
              'if [ "${CODEX_SSH_SKIP_APP_SERVER_BOOT:-}" = "true" ]; then exit 0; fi; ',
              "(umask 077; mkdir -p -- ",
              ef,
              ' && (pkill -9 -U "$uid" -f ',
              (0, S.hD)(`${o}.*[d]esktop-ssh-websocket-v0.sock`),
              " || true) && ",
              eS,
              " && : >",
              ev,
              ") && { SSH_AUTH_SOCK=",
              e_,
              " nohup ",
              (0, S.hD)(o),
              " -c features.code_mode_host=true",
              " app-server --listen ",
              (0, S.hD)("unix://"),
              ` </dev/null >${ev} 2>&1 & }`,
            ].join("")
          try {
            r = await this.runRemoteLoginShellCommand({
              command: i,
              context: e,
              operation: "app_server_bootstrap",
              timeoutMessage: "SSH: app-server bootstrap timed out",
            })
          } catch (e) {
            throw this.createSshSetupError("remote_app_server_start", e)
          }
          let { code: l, stdout: c, stderr: p } = r
          if (0 !== l) {
            this.logger.warning("ssh_websocket_v0.remote_app_server_bootstrap_failed", {
              safe: { code: l },
              sensitive: {
                sshAlias: this.options.sshConnection.alias,
                sshHost: this.options.sshConnection.host,
                sshPort: this.options.sshConnection.port,
                identity: this.options.sshConnection.identity,
                remoteLogPath: ev,
                stdout: c,
                stderr: p,
              },
            })
            let e = await this.getSshCommandFailureMessage(r)
            throw this.createSshSetupError("remote_app_server_start", Error(e), eC(l, p))
          }
          this.desktopSocketDirectory = n
            ? (function (e) {
                let [t = "", ...r] = e.trim().split(/\r?\n/u),
                  o = r.join("\n"),
                  a = o === ey || (0, d.JF)((0, u.Od)(o), "desktopMcpSocket")
                return /^\d+$/u.test(t) && a ? `/tmp/codex-daemon-${t}` : void 0
              })(c)
            : void 0
        }
        createSshSetupError(e, t, r) {
          if (t instanceof h.Wp) return t
          let o = t instanceof Error ? t.message : `SSH-backed app-server setup failed: ${String(t)}`
          return new h.Wp({ failureReason: r, message: o, stage: e })
        }
        async getSshCommandFailureMessage(e) {
          let t = e$([e.stderr, e.stdout].join("\n"))
          return t
            ? (eR(t, this.options.sshConnection) ?? t)
            : null == e.code
              ? "Remote SSH failed without an exit code or stderr"
              : `Remote SSH failed with exit code ${e.code} and did not return stderr`
        }
        async getInstalledCodexVersion(e) {
          if (void 0 !== this.installedCodexVersion) return this.installedCodexVersion
          let t = await this.runRemoteLoginShellCommand({
            command: `${(0, S.hD)((0, en.e2)())} --version`,
            context: e,
            operation: "codex_version_probe",
            timeoutMessage: "SSH: codex --version check timed out",
          })
          return this.cacheInstalledCodexVersion(t)
        }
        cacheInstalledCodexVersion({ code: e, stdout: t, stderr: r }) {
          return 0 !== e
            ? (this.logger.warning("ssh_websocket_v0.remote_codex_version_probe_failed", {
                safe: { code: e },
                sensitive: {
                  sshAlias: this.options.sshConnection.alias,
                  sshHost: this.options.sshConnection.host,
                  sshPort: this.options.sshConnection.port,
                  stdout: t,
                  stderr: r,
                },
              }),
              (this.installedCodexVersion = null),
              null)
            : ((this.installedCodexVersion = (0, u.jZ)(t || r)), this.installedCodexVersion)
        }
        async killCodexProcess() {
          let {
            code: e,
            stdout: t,
            stderr: r,
          } = await this.runRemoteLoginShellCommand({
            command: `pkill -9 -U "$(id -u)" -f ${(0, S.hD)(`${(0, en.e2)()}.* app-server.* --listen`)}`,
            operation: "remote_codex_kill",
            timeoutMessage: "SSH: codex pkill timed out",
          })
          if (0 === e || 1 === e)
            return void this.logger.info("ssh_websocket_v0.remote_codex_kill_completed", {
              safe: { matchedProcess: 0 === e },
              sensitive: {
                sshAlias: this.options.sshConnection.alias,
                sshHost: this.options.sshConnection.host,
                sshPort: this.options.sshConnection.port,
                stdout: t,
                stderr: r,
              },
            })
          throw Error(r || t || `pkill failed with exit code ${e}`)
        }
        async runRemoteLoginShellCommand({
          command: e,
          context: t,
          operation: r,
          timeoutMessage: o,
          timeoutMs: a = 6e4,
        }) {
          return this.runWithSshStartupGate(async () =>
            this.runRemoteLoginShellCommandWithoutGate({
              command: e,
              context: t,
              operation: r,
              timeoutMessage: o,
              timeoutMs: a,
            }),
          )
        }
        async runRemoteLoginShellCommandWithoutGate({
          command: e,
          context: t,
          operation: r,
          timeoutMessage: o,
          timeoutMs: a = 6e4,
        }) {
          var s, i
          let l,
            c = Date.now(),
            u = (0, n.randomBytes)(8),
            d = this.options.getConnectTimeoutSeconds?.(),
            p = Math.max(6e4, (d ?? 0) * 1e3, a),
            h = (0, y.s)({
              args: ["ssh", ...eP(d), ...ej(this.options.sshConnection), (0, en.x2)(e, u)],
              spawnInsideWsl: !1,
            }),
            m = await eY({ process: h, timeoutMs: p, timeoutMessage: o }),
            f =
              ((s = h.getStdout()),
              (i = u),
              -1 === (l = s.indexOf(i)) ? s.toString("utf8") : s.subarray(l + i.length).toString("utf8"))
          return (
            this.logger.info("ssh_websocket_v0.remote_login_shell_command_completed", {
              safe: {
                code: m.code,
                durationMs: Date.now() - c,
                operation: r,
                shellEnvCaller: t?.shellEnv.caller ?? "unknown",
                shellEnvPathEntryCount: t?.shellEnv.pathEntryCount ?? eq(process.env.PATH ?? null),
                shellEnvResultSource: t?.shellEnv.resultSource ?? "unknown",
                shellEnvStatus: t?.shellEnv.status ?? "unknown",
                sshCommandKind: "remote_login_shell",
                sshPhase: t?.phase ?? "standalone",
                timeoutMs: p,
              },
              sensitive: {
                sshAlias: this.options.sshConnection.alias,
                sshHost: this.options.sshConnection.host,
                sshPort: this.options.sshConnection.port,
                stdout: f,
                stderr: m.stderr,
              },
            }),
            { ...m, stdout: f }
          )
        }
        createSshProxyStream(e, t) {
          let r = (0, en.e2)(),
            o = `${eS} && exec ${(0, S.hD)(r)} app-server proxy`,
            a = t?.createForward(),
            i =
              null == a
                ? o
                : `${a.remoteForwardCheck}
${o}`,
            c = (0, n.randomBytes)(8)
          this.logger.info("ssh_websocket_v0.proxy_command_starting", {
            safe: {
              operation: "app_server_proxy",
              ...eT(e.shellEnv),
              sshCommandKind: "app_server_proxy",
              sshPhase: e.phase,
            },
            sensitive: {
              sshAlias: this.options.sshConnection.alias,
              sshHost: this.options.sshConnection.host,
              sshPort: this.options.sshConnection.port,
            },
          })
          let u = (0, s.spawn)(
              v.K.resolve("ssh") ?? "ssh",
              [
                "-T",
                ...eP(this.options.getConnectTimeoutSeconds?.()),
                ...(a?.sshArgs ?? []),
                ...ej(this.options.sshConnection),
                (0, en.x2)(i, c),
              ],
              { env: (0, _.I)(process.env), stdio: ["pipe", "pipe", "pipe"], windowsHide: !0 },
            ),
            { stdin: d, stdout: p, stderr: m } = u
          if (null == d || null == p || null == m) throw (u.kill(), Error("ssh proxy stdio was unavailable"))
          let f = "",
            g = "",
            y = {
              authenticationDenied: !1,
              agentRefused: !1,
              certificateNetworkFailed: !1,
              hostUnreachable: !1,
              forwardRefused: !1,
            }
          m.on("data", (e) => {
            let t = e.toString("utf8")
            f = `${f}${t}`.slice(-4e3)
            let r = t.split("\n")
            for (let [e, t] of r.entries())
              (null != g && (g += t).length > 8192 && (g = null), e < r.length - 1 && (null != g && eE(g, y), (g = "")))
          })
          let b = new l.Duplex({
            read() {
              p.resume()
            },
            write(e, t, r) {
              d.write(e, t, r)
            },
            final(e) {
              ;(d.end(), e())
            },
            destroy(e, t) {
              ;(u.kill(), t(e))
            },
          })
          Object.assign(b, { setKeepAlive: () => b, setNoDelay: () => b, setTimeout: () => b })
          let P = (e) => {
            b.destroy(e)
          }
          ;(d.on("error", P),
            this.proxyStreams.add(b),
            b.once("close", () => {
              this.proxyStreams.delete(b)
            }))
          let $ = !1,
            w = Buffer.alloc(0)
          return (
            p.on("data", (e) => {
              let t = e
              if (!$) {
                let r = Buffer.concat([w, e]),
                  o = r.indexOf(c)
                if (-1 === o) {
                  w = r.subarray(Math.max(0, r.length - (c.length - 1)))
                  return
                }
                ;(($ = !0), (t = r.subarray(o + c.length)), (w = Buffer.alloc(0)))
              }
              0 !== t.length && (b.push(t) || p.pause())
            }),
            p.on("end", () => {
              $ && b.push(null)
            }),
            u.on("error", (e) => {
              b.destroy(e)
            }),
            u.on("close", (t, r) => {
              if ((d.removeListener("error", P), 0 === t)) return void b.push(null)
              let o = e$(f)
              ;(this.logger.warning("ssh_websocket_v0.proxy_command_failed", {
                safe: {
                  code: t,
                  operation: "app_server_proxy",
                  ...eT(e.shellEnv),
                  signal: r,
                  sshCommandKind: "app_server_proxy",
                  sshPhase: e.phase,
                },
                sensitive: {
                  sshAlias: this.options.sshConnection.alias,
                  sshHost: this.options.sshConnection.host,
                  sshPort: this.options.sshConnection.port,
                  stderr: f,
                },
              }),
                b.destroy(
                  new h.Wp({
                    failureReason: $ ? void 0 : eC(t, g ?? "", y),
                    message:
                      eR(o, this.options.sshConnection) ??
                      `ssh app-server proxy exited with code ${t}, signal ${r}: ${o}`,
                    stage: "local_tunnel_start",
                  }),
                ))
            }),
            queueMicrotask(() => {
              b.emit("connect")
            }),
            b
          )
        }
        async runWithSshStartupGate(e) {
          var t
          let r,
            o =
              ((t = this.options.sshConnection),
              (r = t.alias?.trim())
                ? `alias:${r}`
                : ["direct", t.host, String(t.port ?? ""), t.identity?.trim() ?? ""].join("\n")),
            a = eb.get(o),
            s = () => {},
            n = new Promise((e) => {
              s = e
            }),
            i = (a ?? Promise.resolve()).catch(() => void 0).then(() => n)
          ;(eb.set(o, i), await a?.catch(() => void 0))
          try {
            if (this.disposed) throw Error("SSH transport is disposed")
            return await e()
          } finally {
            ;(s(), eb.get(o) === i && eb.delete(o))
          }
        }
      }
      function eI(e) {
        return (
          e instanceof h.Wp &&
          ("authentication-failed" === e.failureReason ||
            "certificate-network-failed" === e.failureReason ||
            "host-unreachable" === e.failureReason)
        )
      }
      function eC(
        e,
        t,
        r = {
          authenticationDenied: !1,
          agentRefused: !1,
          certificateNetworkFailed: !1,
          hostUnreachable: !1,
          forwardRefused: !1,
        },
      ) {
        if ((eE(t, r), 255 === e))
          return r.forwardRefused
            ? "forward-refused"
            : r.certificateNetworkFailed && !r.agentRefused
              ? "certificate-network-failed"
              : r.authenticationDenied || r.agentRefused
                ? "authentication-failed"
                : r.hostUnreachable
                  ? "host-unreachable"
                  : void 0
      }
      function eE(e, t) {
        ;((t.hostUnreachable =
          t.hostUnreachable || ew(e) || /^Connection timed out during banner exchange\r?$/mu.test(e)),
          (t.forwardRefused =
            t.forwardRefused ||
            /^(?:Error: )?remote port forwarding failed for listen (?:port \d+|path [^\r\n]+)\r?$/mu.test(e)),
          (t.authenticationDenied =
            t.authenticationDenied || /^(?:[^\r\n]+: )?Permission denied \([^)\r\n]+\)\.[ \t]*\r?$/mu.test(e)),
          (t.agentRefused = t.agentRefused || /^sign_and_send_pubkey: [^\r\n]+agent refused operation\r?$/mu.test(e)),
          (t.certificateNetworkFailed =
            t.certificateNetworkFailed ||
            e.split(/\r?\n/u).some((e) => {
              let t =
                /^Error: issue SSH certificate for [^\r\n]+: call oaicert: Post "[^"\r\n]+": (?<cause>[^\r\n]+)\r?$/u.exec(
                  e,
                )?.groups?.cause
              return (
                null != t &&
                /^(?:(?:dial|read|write) (?:tcp|udp)\b.*: (?:no such host|network is unreachable|no route to host|i\/o timeout|connection reset by peer|connection refused)|context deadline exceeded(?: \(Client\.Timeout exceeded while awaiting headers\))?|net\/http: TLS handshake timeout)$/u.test(
                  t,
                )
              )
            })))
      }
      function ex(e) {
        let t = (function (e) {
          if ("1" === process.env.CODEX_APP_SERVER_FORCE_CLI || "ssh" !== e.kind) return null
          let t = e.ssh_websocket_v0
          return t?.sshHost ? t : null
        })(e)
        return t
          ? { sshConnection: { alias: t.sshAlias, host: t.sshHost, port: t.sshPort, identity: t.identity } }
          : null
      }
      function eT(e) {
        return {
          shellEnvCaller: e.caller,
          shellEnvPathEntryCount: e.pathEntryCount,
          shellEnvResultSource: e.resultSource,
          shellEnvStatus: e.status,
        }
      }
      function eq(e) {
        return null == e || "" === e ? 0 : e.split(i.delimiter).length
      }
      function eO() {
        return {
          commandName: null,
          needsShellEnv: !1,
          pathEntryCount: eq(process.env.PATH ?? null),
          proxyCommand: null,
          reason: "ssh_config_probe_failed",
        }
      }
      async function eY({ process: e, timeoutMs: t, timeoutMessage: r }) {
        let o = null
        try {
          return await Promise.race([
            e.wait(),
            new Promise((a, s) => {
              o = setTimeout(() => {
                ;(e.kill(), s(Error(`${r} after ${t}ms`)))
              }, t)
            }),
          ])
        } finally {
          null != o && clearTimeout(o)
        }
      }
    },
    49899(e, t, r) {
      r.d(t, { dp: () => p, i: () => h, q$: () => f, Oi: () => m })
      var o = r(10931),
        a = r(39344),
        s = r(1585),
        n = r(40135),
        i = r(182)
      let l = o.rej({
          targets: o.KCZ([
            o
              .YOg(
                o.rej({
                  threadId: o.YjP().min(1),
                  hostId: o.YjP().min(1).optional(),
                  afterCursor: o.YjP().min(1).optional(),
                }),
              )
              .min(1)
              .max(8),
            o
              .YOg(o.rej({ clientThreadId: o.Uy$([n.r5, o.YjP().min(1)]) }))
              .length(1)
              .describe("One queued worktree from create_thread. Wait for its thread ID or a setup or launch failure."),
          ]),
          timeoutMs: o.aig().int().min(0).max(12e4).optional(),
        }),
        c = s.c,
        u = ["standard", "fast", "ultrafast"]
      ;([...u], [...c], [...c], [...u], i.Dv, o.Pq9().parse(a.bl(l, { io: "input" })))
      let d = o.rej({
        threadId: o.YjP().trim().min(1),
        source: o.k5n(["codex", "chatgpt"]).optional().describe("Defaults to codex."),
        hostId: o.YjP().min(1).optional(),
      })
      o.Pq9().parse(a.bl(d, { io: "input" }))
      let p = "CODEX_APP_TOOLS_PIPE_PATH",
        h = "CODEX_APP_TOOLS_TOKEN",
        m = ["create_thread", "send_message_to_thread"],
        f = {
          enabled: !0,
          enabled_tools: [],
          default_tools_approval_mode: "prompt",
          startup_timeout_sec: 10,
          tool_timeout_sec: 3600,
        }
    },
    34618(e, t, r) {
      r.d(t, { Nk: () => ee, TP: () => Q })
      var o = r(78335),
        a = r(89477),
        s = r(42524),
        n = r(7045),
        i = r.n(n),
        l = r(62228),
        c = r(86697),
        u = r.n(c)
      ;(r(6467), r(70808))
      var d = r(18075)
      r(46288)
      var p = r(25356)
      class h extends Error {
        messageBytes
        maxFrameBytes
        constructor(e, t) {
          ;(super("native pipe message exceeds frame limit"), (this.messageBytes = e), (this.maxFrameBytes = t))
        }
      }
      function m(e, t = 0xffffffff) {
        var r, o
        let a = p.Buffer.from(e, "utf8")
        if (a.length > t) throw new h(a.length, t)
        let s = p.Buffer.alloc(4 + a.length)
        return (
          (r = s),
          (o = a.length),
          "LE" === (0, l.endianness)() ? r.writeUInt32LE(o, 0) : r.writeUInt32BE(o, 0),
          a.copy(s, 4),
          s
        )
      }
      function f(e, t = 0) {
        return "LE" === (0, l.endianness)() ? e.readUInt32LE(t) : e.readUInt32BE(t)
      }
      d.j
      let g = "__native_pipe_request_"
      class y {
        pipePath
        maxIncomingFrameBytes
        maxOutgoingFrameBytes
        socketPeerAuthorizer
        events
        sockets = new Set()
        pendingDataBySocket = new Map()
        socketsByClientId = new Map()
        clientIdsBySocket = new Map()
        server = i().createServer((e) => {
          this.handleSocketConnection(e)
        })
        messageCallback = null
        nextClientId = 1
        started = !1
        ownsPipePath = !1
        constructor(e, t, r, o, a) {
          ;((this.pipePath = e),
            (this.maxIncomingFrameBytes = t),
            (this.maxOutgoingFrameBytes = r),
            (this.socketPeerAuthorizer = o),
            (this.events = a))
        }
        async start() {
          ;(await (async function (e) {
            if ("win32" !== (0, l.platform)() && (0, a.existsSync)(e)) {
              if (await S(e)) throw Error("Browser-use native pipe is already in use")
              ;(0, a.unlinkSync)(e)
            }
          })(this.pipePath),
            await new Promise((e, t) => {
              ;(this.server.once("error", t),
                this.server.listen(this.pipePath, () => {
                  ;(this.server.off("error", t), e())
                }))
            }),
            (this.started = !0),
            (this.ownsPipePath = !0),
            this.events.onListening?.(this.pipePath))
        }
        sendMessage(e) {
          if (v(e)) {
            let t = m(JSON.stringify(e), this.maxOutgoingFrameBytes)
            for (let e of this.sockets) e.destroyed || e.write(t)
            return
          }
          let t = (function (e) {
            let t
            if ("string" != typeof e.id) return
            let r = e.id
            if (!r.startsWith(g)) return
            let o = r.slice(g.length),
              a = o.indexOf(":")
            if (a < 1) return
            let s = o.slice(0, a)
            try {
              t = JSON.parse(o.slice(a + 1))
            } catch {
              return
            }
            if (_(t)) return { clientId: s, messageId: t }
          })(e)
          if (null == t) return
          let r = this.socketsByClientId.get(t.clientId)
          if (null == r) return
          e.id = t.messageId
          let o = m(JSON.stringify(e), this.maxOutgoingFrameBytes)
          r.destroyed || r.write(o)
        }
        setMessageCallback(e) {
          this.messageCallback = e
        }
        async close() {
          var e
          let t = this.ownsPipePath
          for (let e of this.sockets) e.destroy()
          ;(this.sockets.clear(),
            this.pendingDataBySocket.clear(),
            this.clientIdsBySocket.clear(),
            this.socketsByClientId.clear(),
            this.started &&
              (await new Promise((e) => {
                this.server.close(() => {
                  e()
                })
              }),
              (this.started = !1)),
            (this.ownsPipePath = !1),
            t && ((e = this.pipePath), "win32" !== (0, l.platform)() && (0, a.existsSync)(e) && (0, a.unlinkSync)(e)))
        }
        handleSocketConnection(e) {
          let t
          try {
            t = this.socketPeerAuthorizer(e)
          } catch (t) {
            ;(this.events.onAuthorizationError?.(t), e.destroy())
            return
          }
          if (!t.authorized) {
            ;(this.events.onRejectedSocket?.(t), e.destroy())
            return
          }
          ;(this.sockets.add(e), this.pendingDataBySocket.set(e, Buffer.alloc(0)))
          let r = String(this.nextClientId)
          ;((this.nextClientId += 1),
            this.clientIdsBySocket.set(e, r),
            this.socketsByClientId.set(r, e),
            e.on("data", (t) => {
              this.handleSocketData(e, t)
            }),
            e.on("error", (e) => {
              this.events.onSocketError?.(e)
            }),
            e.on("close", () => {
              ;(this.sockets.delete(e), this.pendingDataBySocket.delete(e))
              let t = this.clientIdsBySocket.get(e)
              null != t && (this.clientIdsBySocket.delete(e), this.socketsByClientId.delete(t))
            }))
        }
        handleSocketData(e, t) {
          let r = Buffer.isBuffer(t) ? t : Buffer.from(t),
            o = this.pendingDataBySocket.get(e) ?? Buffer.alloc(0),
            a = (function (e, t = 0xffffffff) {
              let r = [],
                o = 0
              for (; e.length - o >= 4;) {
                let a = f(e, o)
                if (a > t) return null
                let s = 4 + a
                if (e.length - o < s) break
                ;(r.push(e.subarray(o + 4, o + s).toString("utf8")), (o += s))
              }
              return { messages: r, remainingData: e.subarray(o) }
            })(Buffer.concat([o, r]), this.maxIncomingFrameBytes)
          if (null == a) {
            ;(this.events.onInvalidFrame?.(), this.pendingDataBySocket.delete(e), e.destroy())
            return
          }
          for (let t of (this.pendingDataBySocket.set(e, a.remainingData), a.messages)) this.handleIncomingMessage(e, t)
        }
        handleIncomingMessage(e, t) {
          var r, o, a
          let s
          try {
            s = (function (e) {
              var t
              let r = JSON.parse(e)
              if (((t = r), null == t || "object" != typeof t || Array.isArray(t)))
                throw Error("invalid transport message")
              return r
            })(t)
          } catch {
            return
          }
          if (v((r = s)) && _(r.id)) {
            let t = this.clientIdsBySocket.get(e)
            if (null == t) return
            s.id = ((o = t), (a = s.id), `${g}${o}:${JSON.stringify(a)}`)
          }
          this.messageCallback?.(s)
        }
      }
      function v(e) {
        return "method" in e && "string" == typeof e.method
      }
      function _(e) {
        return "string" == typeof e || "number" == typeof e
      }
      async function S(e) {
        return new Promise((t, r) => {
          let o = i().createConnection(e),
            a = !1,
            s = setTimeout(() => {
              n(!0)
            }, 200)
          s.unref()
          let n = (e) => {
            if (!a) {
              if (((a = !0), clearTimeout(s), o.destroy(), e instanceof Error)) return void r(e)
              t(e)
            }
          }
          ;(o.once("connect", () => {
            n(!0)
          }),
            o.once("error", (e) => {
              "ECONNREFUSED" === e.code || "ENOENT" === e.code ? n(!1) : n(e)
            }))
        })
      }
      var b = r(59325),
        P = r(89356),
        $ = r(78778),
        w = r(10931),
        R = r(39344),
        j = r(1585),
        k = r(40135),
        I = r(182)
      let C = w.rej({
          targets: w.KCZ([
            w
              .YOg(
                w.rej({
                  threadId: w.YjP().min(1),
                  hostId: w.YjP().min(1).optional(),
                  afterCursor: w.YjP().min(1).optional(),
                }),
              )
              .min(1)
              .max(8),
            w
              .YOg(w.rej({ clientThreadId: w.Uy$([k.r5, w.YjP().min(1)]) }))
              .length(1)
              .describe("One queued worktree from create_thread. Wait for its thread ID or a setup or launch failure."),
          ]),
          timeoutMs: w.aig().int().min(0).max(12e4).optional(),
        }),
        E = j.c,
        x = ["standard", "fast", "ultrafast"]
      ;([...x], [...E], [...E], [...x], I.Dv, w.Pq9().parse(R.bl(C, { io: "input" })))
      let T = w.rej({
        threadId: w.YjP().trim().min(1),
        source: w.k5n(["codex", "chatgpt"]).optional().describe("Defaults to codex."),
        hostId: w.YjP().min(1).optional(),
      })
      w.Pq9().parse(R.bl(T, { io: "input" }))
      let q = new Set(I.qD)
      function O(e) {
        let t = e.flatMap((e) =>
          "namespace" === e.type && q.has(e.name)
            ? e.tools.map((t) => ({
                annotations:
                  "codex_app" === e.name &&
                  ("send_message_to_thread" === t.name || "delete_thread" === t.name || "set_thread_speed" === t.name)
                    ? { destructiveHint: !0 }
                    : void 0,
                description: t.description,
                inputSchema: t.inputSchema,
                name: t.name,
                namespace: e.name,
              }))
            : [],
        )
        if (new Set(t.map(({ name: e }) => e)).size !== t.length) throw Error("Duplicate desktop MCP tool name")
        return t
      }
      var Y = r(97065),
        M = r(69242),
        N = r(55822),
        z = r(4482),
        A = r(53258),
        L = r(19948)
      let H = "browser-use-peer-authorization.node",
        D = (0, Y.vB)("browser-use-native-pipe-peer-authorizer"),
        V = (0, N.createRequire)(__filename),
        U = (0, Y.vB)("local-plugin-mcp"),
        K = w.Ikc({
          environmentId: w.YjP().min(1),
          cwd: w.YjP().min(1).nullable(),
          includeModelDefaults: w.zMY().optional(),
          projectId: w.YjP().trim().min(1).optional(),
        }),
        J = w.Ikc({ environmentId: w.YjP().min(1), projectId: w.YjP().trim().min(1), threadId: w.YjP().min(1) }),
        B = w.Ikc({ environmentId: w.YjP().min(1) })
      ;(r(20870),
        w.Ikc({
          threadId: w.YjP(),
          hostId: w.YjP(),
          turnId: w.YjP(),
          before: w.KCZ([w.YjP().min(1), w.Ikc({ index: w.aig().int().nonnegative(), id: w.YjP() })]),
        }),
        w.Ikc({ turnId: w.YjP().min(1), nextItemIndex: w.aig().int().nonnegative().optional() }))
      let F = w.Ikc({
        environmentId: w.YjP().min(1),
        threadId: w.YjP().min(1),
        cursor: w.YjP().nullable().optional(),
        limit: w.aig().int().min(1).max(50),
      })
      var G = r(49899)
      let Z = (0, Y.vB)("dynamic-app-tools-native-pipe"),
        W = w.Ikc({
          arguments: w.Pq9(),
          callerSource: w.k5n(["codex", "chatgpt"]),
          callId: w.YjP().trim().min(1),
          namespace: w.k5n(P.qD),
          threadId: w.YjP().trim().min(1),
          tool: w.YjP().trim().min(1),
          turnId: w.YjP().trim().min(1),
        }),
        X = w.gMt("method", [
          w.Ikc({
            id: w.KCZ([w.aig(), w.YjP()]),
            jsonrpc: w.euz("2.0"),
            method: w.euz("taskThread/read"),
            params: F.extend({ nonce: w.YjP().regex(/^[0-9a-f]{64}$/) }),
          }),
          w.Ikc({
            id: w.KCZ([w.aig(), w.YjP()]),
            jsonrpc: w.euz("2.0"),
            method: w.euz("taskProject/list"),
            params: B.extend({ nonce: w.YjP().regex(/^[0-9a-f]{64}$/) }),
          }),
          w.Ikc({
            id: w.KCZ([w.aig(), w.YjP()]),
            jsonrpc: w.euz("2.0"),
            method: w.euz("taskProject/assign"),
            params: J.extend({ nonce: w.YjP().regex(/^[0-9a-f]{64}$/) }),
          }),
          w.Ikc({
            id: w.KCZ([w.aig(), w.YjP()]),
            jsonrpc: w.euz("2.0"),
            method: w.euz(b.i1G),
            params: w.Ikc({
              executorId: w.YjP().min(1),
              sessionId: w.YjP().min(1),
              turnId: w.YjP().min(1),
              nonce: w.YjP().regex(/^[0-9a-f]{64}$/),
              prepareIab: w.euz(!0).optional(),
              browserSessionId: w.YjP().min(1).optional(),
            }),
          }),
          w.Ikc({
            id: w.KCZ([w.aig(), w.YjP()]),
            jsonrpc: w.euz("2.0"),
            method: w.euz("taskWorkspace/prepare"),
            params: K.extend({ nonce: w.YjP().regex(/^[0-9a-f]{64}$/) }).catchall(w.Pq9()),
          }),
          w.Ikc({
            id: w.KCZ([w.aig(), w.YjP()]),
            jsonrpc: w.euz("2.0"),
            method: w.euz("tools/list"),
            params: w.Ikc({ threadStartKind: w.k5n(["default", "all"]) }).optional(),
          }),
          w.Ikc({
            id: w.KCZ([w.aig(), w.YjP()]),
            jsonrpc: w.euz("2.0"),
            method: w.euz("tools/call"),
            params: W.extend({ hostId: w.k5n(["local", $.iw]).default("local") }),
          }),
          w.Ikc({ id: w.KCZ([w.aig(), w.YjP()]), jsonrpc: w.euz("2.0"), method: w.euz("tools/cancel") }),
        ])
      async function Q({ hostId: e, handlers: t }) {
        let n = (0, o.randomBytes)(32).toString("base64url"),
          d = await (async function ({
            callTool: e,
            listTools: t,
            readBrowserAccess: n,
            getBrowserSessionPipeKey: d,
            prepareTaskWorkspace: p,
            assignTaskProject: h,
            listTaskProjects: m,
            readTaskThread: f,
            pipePath: g,
            token: v,
            mcpPeerAuthorizer: _,
            socketPeerAuthorizer: P = ("darwin" === process.platform
              ? (function (e) {
                  let t,
                    r = A.x.readFromPackageMetadata(),
                    o = null != r && A.x.shouldIncludeBrowserUsePeerAuthorization(r, process.platform),
                    a = !o && "1" === process.env.CODEX_BROWSER_USE_PEER_AUTHORIZATION
                  if (z.app?.isPackaged === !0 && null == r)
                    return "app-server" === e
                      ? null
                      : (D().warning("browser-use native pipe peer authorization disabled", {
                          safe: { reason: "missing-package-build-flavor" },
                          sensitive: {},
                        }),
                        () => ({ authorized: !1, reason: "missing-package-build-flavor" }))
                  if (!o && !a) return null
                  let s = a
                    ? (0, L.b)({ isPackaged: z.app.isPackaged, env: process.env, resourcesPath: process.resourcesPath })
                    : process.resourcesPath
                  if (null == s) throw Error("Browser-use peer authorization requires resourcesPath")
                  try {
                    t = V((0, c.join)(s, "native", H))
                  } catch (e) {
                    throw Error("Failed to load browser-use peer authorization addon", { cause: e })
                  }
                  return (
                    D().info("browser-use native pipe peer authorization enabled", {
                      safe: { mode: a ? "dev" : "packaged" },
                      sensitive: {},
                    }),
                    (r) => {
                      let o,
                        s,
                        n =
                          ((o = r._handle), "number" == typeof (s = o?.fd) && Number.isInteger(s) && s >= 0 ? s : null)
                      return null == n
                        ? { authorized: !1, reason: "missing-socket-file-descriptor" }
                        : t.authorizeSocketPeer(n, a, "app-server" === e)
                    }
                  )
                })("browser-use")
              : null) ?? (() => ({ authorized: !0 })),
          }) {
            let { privateKey: $, publicKey: R } = (0, o.generateKeyPairSync)("ed25519"),
              j = new Map(),
              k = "win32" === process.platform ? "\\\\.\\pipe\\codex-app-tools" : "/tmp/codex-app-tools"
            "win32" !== process.platform && null == g && ((k += `-${process.getuid?.()}`), (0, M.VC)(k))
            let I = await (async function (e) {
              let t = new y(
                e.pipePath ??
                  (await (async function ({ nativePipeDirectory: e, sessionPipeKey: t }) {
                    var r
                    e ??= "win32" === (0, l.platform)() ? "\\\\.\\pipe\\codex-browser-use" : "/tmp/codex-browser-use"
                    let a = ((r = (0, o.randomUUID)()), null == t ? r : `${r}.session-${t}`)
                    return "win32" === (0, l.platform)()
                      ? `${e}-${a}`
                      : (await (async function (e) {
                          try {
                            await (0, s.mkdir)(e, { recursive: !0 })
                            return
                          } catch (e) {
                            if (!(e instanceof Error && "code" in e && "EEXIST" === e.code)) throw e
                          }
                          let t = await (0, s.lstat)(e)
                          if (!t.isDirectory()) {
                            if (!t.isSocket())
                              throw Error("Browser-use native pipe directory path exists and is not a directory")
                            if (await S(e)) throw Error("Browser-use native pipe directory path is already in use")
                            ;(await (0, s.unlink)(e), await (0, s.mkdir)(e, { recursive: !0 }))
                          }
                        })(e),
                        u().join(e, `${a}.sock`))
                  })(e)),
                e.maxIncomingFrameBytes,
                e.maxOutgoingFrameBytes,
                e.socketPeerAuthorizer ?? (() => ({ authorized: !0 })),
                e.events ?? {},
              )
              try {
                return (await t.start(), t)
              } catch (e) {
                throw (await t.close(), e)
              }
            })({
              maxIncomingFrameBytes: 8388608,
              maxOutgoingFrameBytes: 8388608,
              nativePipeDirectory: k,
              pipePath: g,
              socketPeerAuthorizer: P,
              events: {
                onListening: (e) => {
                  ;("win32" !== process.platform && (0, a.chmodSync)(e, 384),
                    Z().info("dynamic_app_tools_listening", { safe: {}, sensitive: { pipePath: e } }))
                },
                onAuthorizationError: (e) => {
                  Z().warning("dynamic_app_tools_peer_authorization_failed", { safe: {}, sensitive: { error: e } })
                },
                onRejectedSocket: (e) => {
                  Z().warning("dynamic_app_tools_peer_rejected", {
                    safe: { reason: e.reason ?? "unauthorized" },
                    sensitive: {},
                  })
                },
                onSocketError: (e) => {
                  Z().warning("dynamic_app_tools_socket_error", { safe: {}, sensitive: { error: e } })
                },
              },
            })
            I.setMessageCallback((r) => {
              var a, s
              if (
                ((a = r),
                (s = v),
                null != a && "object" == typeof a && "token" in a
                  ? !(
                      null != s &&
                      "string" == typeof a.token &&
                      Buffer.byteLength(a.token) === s.length &&
                      (0, o.timingSafeEqual)(Buffer.from(a.token), Buffer.from(s))
                    )
                  : null != s)
              ) {
                let e = eo(r)
                null != e &&
                  I.sendMessage({
                    id: e,
                    jsonrpc: "2.0",
                    error: { code: -32600, message: "Unauthorized app tool request" },
                  })
                return
              }
              !(async function (e) {
                let { message: t, pendingToolCalls: r, sendResponse: a } = e,
                  s = X.safeParse(t)
                if (!s.success) {
                  let e = eo(t)
                  null != e &&
                    a({ error: { code: -32602, message: "Invalid app tool request" }, id: e, jsonrpc: "2.0" })
                  return
                }
                if ("tools/cancel" === s.data.method) return void r.get(er(s.data.id))?.abort()
                let n = new AbortController()
                "tools/call" === s.data.method && r.set(er(s.data.id), n)
                try {
                  let t = await (async function (
                    e,
                    {
                      callTool: t,
                      listTools: r,
                      readBrowserAccess: a,
                      getBrowserSessionPipeKey: s,
                      prepareTaskWorkspace: n,
                      assignTaskProject: i,
                      listTaskProjects: l,
                      readTaskThread: c,
                      signingKey: u,
                    },
                    d,
                  ) {
                    if (e.method === b.i1G) {
                      let t = (await a?.(e.params)) ?? !1,
                        { sessionId: r, browserSessionId: n } = e.params,
                        i = t && null != n ? s?.(r, n) : void 0,
                        l = (0, b.OBC)(e.params, t, i)
                      return { payload: l, signature: (0, o.sign)(null, Buffer.from(l), u).toString("base64") }
                    }
                    if ("taskThread/read" === e.method) {
                      if (null == c) throw Error("Desktop thread reading is unavailable")
                      let t = await c(e.params),
                        r = JSON.stringify({ domain: "codex.taskThread.read.v1", request: e.params, thread: t })
                      return { payload: r, signature: (0, o.sign)(null, Buffer.from(r), u).toString("base64") }
                    }
                    if ("taskProject/list" === e.method) {
                      if (null == l) throw Error("Desktop project discovery is unavailable")
                      let t = await l(e.params),
                        r = JSON.stringify({ domain: "codex.taskProject.list.v1", request: e.params, catalog: t })
                      return { payload: r, signature: (0, o.sign)(null, Buffer.from(r), u).toString("base64") }
                    }
                    if ("taskProject/assign" === e.method) {
                      if (null == i) throw Error("Desktop task project assignment is unavailable")
                      let t = await i(e.params),
                        r = JSON.stringify({ domain: "codex.taskProject.assign.v1", request: e.params, project: t })
                      return { payload: r, signature: (0, o.sign)(null, Buffer.from(r), u).toString("base64") }
                    }
                    if ("taskWorkspace/prepare" === e.method) {
                      if (null == n) throw Error("Desktop task workspaces are unavailable")
                      let t = await n(e.params)
                          .then((e) => ({ workspace: e }))
                          .catch((t) => {
                            let r = w.Ikc({ code: w.k5n(["EACCES", "EPERM", "ENOENT"]) }).safeParse(t)
                            if (!r.success) throw t
                            return (
                              Z().warning("dynamic_app_tools_request_failed", {
                                safe: { method: e.method, code: r.data.code },
                                sensitive: { error: t },
                              }),
                              { workspaceFailureCode: r.data.code }
                            )
                          }),
                        r = JSON.stringify({ domain: "codex.taskWorkspace.prepare.v1", request: e.params, ...t })
                      return { payload: r, signature: (0, o.sign)(null, Buffer.from(r), u).toString("base64") }
                    }
                    if ("tools/list" === e.method) return { tools: O(await r(e.params?.threadStartKind ?? "default")) }
                    let { callerSource: p, hostId: h, ...m } = e.params,
                      f = await t({ callerSource: p, hostId: h, params: m }, d)
                    if (null == f) throw Error("The app tool call ended before producing a result")
                    return f
                  })(s.data, e, n.signal)
                  if (n.signal.aborted) return
                  a({ id: s.data.id, jsonrpc: "2.0", result: t })
                } catch (e) {
                  if (n.signal.aborted) return
                  ;(et(s.data.method, e),
                    a({
                      error: { code: -32e3, message: "Codex app tool request failed" },
                      id: s.data.id,
                      jsonrpc: "2.0",
                    }))
                } finally {
                  "tools/call" === s.data.method && r.delete(er(s.data.id))
                }
              })({
                callTool: e,
                listTools: t,
                readBrowserAccess: n,
                getBrowserSessionPipeKey: d,
                prepareTaskWorkspace: p,
                assignTaskProject: h,
                listTaskProjects: m,
                readTaskThread: f,
                signingKey: $,
                message: r,
                pendingToolCalls: j,
                sendResponse: (e) => {
                  I.sendMessage(e)
                },
              })
            })
            let C =
              null == _ || null != v
                ? null
                : await (async function ({
                    path: e,
                    pluginId: t,
                    serverName: r,
                    bindingId: n,
                    authorize: l,
                    serve: u,
                  }) {
                    let d,
                      p = new Set()
                    function h(e, o) {
                      ;(e.on("error", () => e.destroy()),
                        p.add(e),
                        e.once("close", () => p.delete(e)),
                        (async function (e, o) {
                          let a = l(e, o)
                          if (!a.authorized) {
                            ;(e.destroy(),
                              U().warning("local_plugin_mcp_peer_rejected", {
                                safe: { reason: a.reason ?? "unauthorized" },
                                sensitive: { pluginId: t, serverName: r },
                              }))
                            return
                          }
                          await u(e)
                        })(e, o).catch((o) => {
                          ;(e.destroy(),
                            U().warning("local_plugin_mcp_session_failed", {
                              safe: {},
                              sensitive: { error: o, pluginId: t, serverName: r },
                            }))
                        }))
                    }
                    function m() {
                      for (let e of (d?.(), p)) e.destroy()
                    }
                    try {
                      let l = { plugin_id: t, server_name: r, id: n, path: e, pid: process.pid }
                      if ("win32" === process.platform) {
                        var f, g
                        let e
                        l.path = "\\\\.\\pipe\\codex-mcp-" + (0, o.randomUUID)()
                        let t =
                          ((f = l.path),
                          (g = (e, t) => {
                            let r = (function (e) {
                              try {
                                return new (i().Socket)({ fd: e, readable: !0, writable: !0 })
                              } catch (t) {
                                return (
                                  (0, a.closeSync)(e),
                                  U().warning("local_plugin_mcp_pipe_open_failed", {
                                    safe: {},
                                    sensitive: { error: t },
                                  }),
                                  null
                                )
                              }
                            })(e)
                            null != r && h(r, t)
                          }),
                          {
                            close: (e = w
                              .Ikc({
                                creationTime: w.YjP().regex(/^[1-9]\d*$/),
                                listen: w.fHH({
                                  input: [
                                    w.YjP(),
                                    w.fHH({
                                      input: [w.aig().int().nonnegative(), w.aig().int().positive()],
                                      output: w.rIH(),
                                    }),
                                  ],
                                  output: w.fHH({ input: [], output: w.rIH() }),
                                }),
                              })
                              .parse(
                                (function () {
                                  let e = (0, L.b)({
                                    isPackaged: z.app.isPackaged,
                                    env: process.env,
                                    resourcesPath: process.resourcesPath,
                                  })
                                  if (null == e) throw Error("App-server peer authorization requires resourcesPath")
                                  return V((0, c.join)(e, "native", H))
                                })(),
                              )).listen(f, g),
                            creationTime: e.creationTime,
                          })
                        ;((d = t.close), (l.creation_time = t.creationTime))
                      } else {
                        let t = i().createServer(h)
                        d = () => t.close()
                        let r = await (0, s.lstat)((0, c.dirname)(e))
                        if (!r.isDirectory() || r.uid !== process.geteuid?.() || r.mode % 512 != 448)
                          throw Error("Local MCP sockets require a user-owned directory with mode 0700")
                        ;(await new Promise((r, o) => {
                          ;(t.once("error", o), t.listen(e, r))
                        }),
                          await (0, s.chmod)(e, 384))
                      }
                      return { binding: l, close: m }
                    } catch (e) {
                      return (
                        m(),
                        U().warning("local_plugin_mcp_socket_unavailable", {
                          safe: {},
                          sensitive: { error: e, pluginId: t, serverName: r },
                        }),
                        null
                      )
                    }
                  })({
                    path: I.pipePath + ".mcp",
                    pluginId: "codex-app-tools@openai-bundled",
                    serverName: "codex_app",
                    bindingId: "app-tools-v1",
                    authorize: _,
                    serve: async (o) => {
                      let { serveCodexAppToolsSocket: a } = await r.e(72).then(() => r(71331))
                      o.destroyed || a(o, { ...ee("local", { callTool: e, listTools: t }), onRequestFailure: et })
                    },
                  })
            return {
              pipePath: I.pipePath,
              mcpBinding: C?.binding ?? null,
              verifyingIdentity: R.export({ type: "spki", format: "der" }).toString("base64"),
              dispose: async () => {
                for (let e of (C?.close(), j.values())) e.abort()
                ;(j.clear(), await I.close())
              },
            }
          })({
            token: n,
            listTools: async () =>
              (await t.listTools("all")).flatMap((e) => {
                if ("namespace" !== e.type || "codex_app" !== e.name) return []
                let t = e.tools.filter(({ name: e }) => G.Oi.includes(e))
                return [{ ...e, tools: t }]
              }),
            callTool({ callerSource: r, params: o }, a) {
              if ("codex" !== r || "codex_app" !== o.namespace || !G.Oi.includes(o.tool))
                throw Error("Unavailable WSL app tool")
              return t.callTool({ callerSource: r, hostId: e, params: o }, a)
            },
          })
        return { pipePath: d.pipePath, token: n, dispose: d.dispose }
      }
      function ee(e, { callTool: t, listTools: r }) {
        return {
          request: async (o, a, s) => {
            if ("tools/list" === o) return { tools: O(await r("all")) }
            if (null == s) throw Error("Desktop MCP call requires a cancellation signal")
            let { callerSource: n, ...i } = W.parse(a)
            return t({ callerSource: n, hostId: e, params: i }, s)
          },
        }
      }
      function et(e, t) {
        Z().warning("dynamic_app_tools_request_failed", { safe: { method: e }, sensitive: { error: t } })
      }
      function er(e) {
        return `${typeof e}:${String(e)}`
      }
      function eo(e) {
        if ("object" != typeof e || null == e || !("id" in e)) return null
        let t = e.id
        return "string" == typeof t || "number" == typeof t ? t : null
      }
    },
    75617(e, t, r) {
      r.d(t, { configureNativeIntl: () => p, F$: () => h })
      var o = r(42524),
        a = r(86697),
        s = r(4482)
      let n = { es: "es-419", fr: "fr-FR", pt: "pt-BR", zh: "zh-CN" }
      var i = r(10931)
      let l = i.g1P(i.YjP(), i.YjP()),
        c = null,
        u = 0,
        d = new Set()
      async function p(e, t, r) {
        let o = ++u,
          a = t
        try {
          if (((a = a ?? s.app.getLocale()), c?.repoRoot === e && c.locale === a)) return
          let t = await m.load(e, a, r)
          if (o !== u) return
          let n = c?.nativeIntl
          ;(n?.replaceMessagesFrom(t), (c = { repoRoot: e, locale: a, nativeIntl: n ?? t }))
        } catch {
          if (o !== u) return
          let e = m.createDefault(),
            t = c?.nativeIntl
          ;(t?.replaceMessagesFrom(e), (c = { repoRoot: null, locale: a ?? "en", nativeIntl: t ?? e }))
        }
        for (let e of d) e()
      }
      function h() {
        if (null == c) throw Error("NativeIntl has not been configured.")
        return c.nativeIntl
      }
      class m {
        messages
        constructor(e) {
          this.messages = e
        }
        static async load(e, t = s.app.getLocale(), r) {
          let i = t.trim().replace(/_/g, "-"),
            [c, u] = i.toLowerCase().split("-"),
            d = null == u ? c : `${c}-${u.toUpperCase()}`,
            p = c ? new Intl.Locale(c).maximize().region : void 0,
            h =
              r ??
              (s.app.isPackaged
                ? (0, a.join)(s.app.getAppPath(), "native-menu-locales")
                : (0, a.join)(e, "webview", "src", "locales")),
            f = Array.from(
              new Set(
                !(function (e) {
                  if (!e || !/^hi[-_]latn(?:[-_]|$)/i.test(e.trim())) return !1
                  try {
                    let t = new Intl.Locale(e.trim().replaceAll("_", "-"))
                    return "hi" === t.language && "Latn" === t.script
                  } catch {
                    return !1
                  }
                })(i)
                  ? [
                      i,
                      d,
                      ...(function (e) {
                        let [t, r, o] = e.toLowerCase().split("-")
                        if ("zh" === t && "hant" === r) return "hk" === o ? ["zh-HK", "zh-TW"] : ["zh-TW", "zh-HK"]
                        let a = n[t]
                        return null == a ? [] : [a]
                      })(i),
                      null == p ? void 0 : `${c}-${p}`,
                      c,
                    ]
                  : ["hi-Latn"],
              ),
            )
              .filter((e) => null != e)
              .map((e) => (0, a.join)(h, `${e}.json`))
          return new m(
            (
              await Promise.all(
                f.map(async (e) => {
                  try {
                    return l.parse(JSON.parse(await (0, o.readFile)(e, "utf-8")))
                  } catch (e) {
                    if (e instanceof Error && "code" in e && "ENOENT" === e.code) return null
                    throw e
                  }
                }),
              )
            ).find((e) => null != e) ?? null,
          )
        }
        static createDefault() {
          return new m(null)
        }
        replaceMessagesFrom(e) {
          this.messages = e.messages
        }
        formatMessage({ messageId: e, defaultMessage: t, values: r }) {
          return (this.messages?.[e] ?? t).replace(/\{(\w+)\}/g, (e, t) => r?.[t] ?? e)
        }
      }
    },
    90034(e, t, r) {
      function o(e) {
        return `'${e.replace(/'/g, "'\\''")}'`
      }
      r.d(
        t,
        {},
        {
          e2: function () {
            let e
            return (
              (null ==
                (e = (function () {
                  let e = process.env.CODEX_CLI_PATH
                  if (null == e) return null
                  let t = e.trim()
                  return 0 === t.length ? null : t
                })()) ||
              /[\\/]/.test(e) ||
              /^[a-zA-Z]:/.test(e)
                ? null
                : e) ?? "codex"
            )
          },
          x2: function (e, t) {
            let r = `PATH="$\{CODEX_INSTALL_DIR:-$HOME/.local/bin}:$PATH"; export PATH; ${e}`,
              a =
                null == t
                  ? r
                  : `printf '%b' ${o(Array.from(t, (e) => `\\${e.toString(8).padStart(3, "0")}`).join(""))}; ${r}`,
              s = 'exec /bin/sh -c "$CODEX_REMOTE_PAYLOAD"',
              n = [
                "set loginsh=1",
                "if ( -r /etc/csh.login ) source /etc/csh.login",
                "if ( -r ~/.login ) source ~/.login",
                s,
              ].join("; "),
              i = `CODEX_HOME="$\{CODEX_HOME:-$HOME/.codex}"; export CODEX_HOME; ${s}`,
              l = `if [ -z "$SHELL" ] || [ ! -x "$SHELL" ]; then echo "Codex remote SSH requires SHELL to point to an executable login shell" >&2; exit 127; fi; CODEX_REMOTE_PAYLOAD="$1"; export CODEX_REMOTE_PAYLOAD; case "$\{SHELL##*/}" in csh|tcsh) exec "$SHELL" -i -c ${o(n)} ;; nu) exec "$SHELL" -l -i -c ${o("exec /bin/sh -c $env.CODEX_REMOTE_PAYLOAD")} ;; fish|xonsh) exec "$SHELL" -l -i -c ${o(s)} ;; *) exec "$SHELL" -l -i -c ${o(i)} ;; esac`
            return `sh -c ${o(l)} sh ${o(a)}`
          },
        },
      )
    },
    5359(e, t, r) {
      r.d(t, {
        $: () => eW,
        $n: () => P,
        $t: () => tx,
        A: () => t8,
        An: () => th,
        At: () => eb,
        B: () => tv,
        Bn: () => tj,
        Bt: () => ta,
        C: () => e8,
        Cn: () => eA,
        Ct: () => z,
        D: () => H,
        Dn: () => ef,
        Dr: () => l,
        Dt: () => to,
        E: () => L,
        En: () => x,
        Et: () => tR,
        F: () => tD,
        Fn: () => rt,
        Fr: () => u,
        Ft: () => tJ,
        G: () => eo,
        Gn: () => eY,
        Gt: () => tC,
        H: () => tW,
        Hn: () => eI,
        Ht: () => tl,
        I: () => tV,
        In: () => ro,
        It: () => t5,
        J: () => tY,
        Jn: () => eO,
        Jt: () => tP,
        K: () => tT,
        Kn: () => eM,
        Kt: () => C,
        L: () => eQ,
        Ln: () => G,
        Lt: () => t3,
        M: () => F,
        Mn: () => tf,
        Mt: () => e_,
        N: () => e7,
        Nn: () => Q,
        Nr: () => h,
        Nt: () => eS,
        O: () => Z,
        On: () => tU,
        Or: () => g,
        Ot: () => eV,
        P: () => tH,
        Pn: () => rr,
        Pr: () => f,
        Pt: () => tK,
        Q: () => tN,
        Qn: () => tF,
        Qt: () => ea,
        R: () => tg,
        Rn: () => ts,
        Rt: () => e4,
        S: () => tt,
        Sn: () => ev,
        Sr: () => c,
        St: () => q,
        T: () => t6,
        Tn: () => E,
        Tt: () => y,
        U: () => b,
        Un: () => eC,
        Ut: () => tc,
        V: () => t_,
        Vn: () => tb,
        Vt: () => ti,
        W: () => er,
        Wn: () => eT,
        Wt: () => tu,
        X: () => tz,
        Xn: () => ez,
        Xt: () => ec,
        Y: () => tq,
        Yn: () => eN,
        Yt: () => el,
        Z: () => tM,
        Zn: () => j,
        Zt: () => eu,
        _: () => U,
        _n: () => eX,
        _r: () => tk,
        _t: () => _,
        a: () => rg,
        an: () => e2,
        ar: () => ep,
        at: () => t2,
        b: () => tS,
        bn: () => ey,
        br: () => m,
        bt: () => N,
        c: () => rs,
        cn: () => eD,
        cr: () => e9,
        ct: () => t1,
        d: () => rl,
        dn: () => ej,
        dr: () => tr,
        dt: () => eF,
        en: () => en,
        er: () => tZ,
        et: () => A,
        f: () => ri,
        fn: () => $,
        fr: () => tp,
        ft: () => K,
        g: () => eG,
        gn: () => ed,
        gr: () => ex,
        gt: () => et,
        h: () => eg,
        hn: () => k,
        hr: () => eE,
        ht: () => ee,
        i: () => rh,
        in: () => eH,
        ir: () => eB,
        it: () => e1,
        j: () => re,
        jn: () => tm,
        jr: () => d,
        jt: () => eP,
        k: () => t7,
        kn: () => tB,
        kt: () => eU,
        l: () => ry,
        ln: () => ew,
        lr: () => td,
        lt: () => D,
        mn: () => w,
        mr: () => eZ,
        mt: () => X,
        n: () => rf,
        nn: () => es,
        nr: () => tQ,
        nt: () => eK,
        o: () => rd,
        on: () => e0,
        or: () => tI,
        ot: () => t9,
        pn: () => T,
        pr: () => e3,
        pt: () => W,
        q: () => tO,
        qn: () => eq,
        qt: () => I,
        r: () => rm,
        rn: () => S,
        rr: () => tG,
        rt: () => eJ,
        s: () => rn,
        sn: () => tL,
        sr: () => tw,
        st: () => t0,
        t: () => ru,
        tn: () => ei,
        tr: () => tX,
        tt: () => tE,
        u: () => rc,
        un: () => eR,
        ur: () => e5,
        ut: () => V,
        v: () => R,
        vn: () => ek,
        vr: () => t$,
        vt: () => v,
        w: () => t4,
        wn: () => eL,
        wt: () => Y,
        x: () => te,
        xn: () => tA,
        xr: () => p,
        xt: () => O,
        y: () => em,
        yn: () => e$,
        yt: () => M,
        z: () => ty,
        zn: () => tn,
        zt: () => e6,
      })
      var o,
        a = r(10931),
        s = r(83466)
      o || (o = {})
      var n = r(80271),
        i = r(12874)
      let l = "2025-11-25",
        c = "2025-03-26",
        u = [l, "2025-06-18", "2025-03-26", "2024-11-05", "2024-10-07"],
        d = "io.modelcontextprotocol/protocolVersion",
        p = "io.modelcontextprotocol/clientInfo",
        h = "io.modelcontextprotocol/serverInfo",
        m = "io.modelcontextprotocol/clientCapabilities",
        f = "io.modelcontextprotocol/subscriptionId",
        g = "io.modelcontextprotocol/logLevel",
        y = a.RZV(() => a.KCZ([a.YjP(), a.aig(), a.zMY(), a.chJ(), a.g1P(a.YjP(), y), a.YOg(y)])),
        v = a.g1P(a.YjP(), y),
        _ = a.YOg(y),
        S = a.KCZ([a.YjP(), a.aig().int()]),
        b = a.YjP(),
        P = a.Ikc({ ttl: a.aig().optional() }),
        $ = a.Ikc({ taskId: a.YjP() }),
        w = a._H3({ progressToken: S.optional(), "io.modelcontextprotocol/related-task": $.optional() }),
        R = a.Ikc({ _meta: w.optional() }),
        j = R.extend({ task: P.optional() }),
        k = a.Ikc({ method: a.YjP(), params: R.loose().optional() }),
        I = a.Ikc({ _meta: w.optional() }),
        C = a.Ikc({ method: a.YjP(), params: I.loose().optional() }),
        E = a._H3({
          get [h]() {
            return K.optional().catch(void 0)
          },
        }),
        x = a._H3({ _meta: E.optional() }),
        T = a.KCZ([a.YjP(), a.aig().int()]),
        q = a.Ikc({ jsonrpc: a.euz("2.0"), id: T, ...k.shape }).strict(),
        O = a.Ikc({ jsonrpc: a.euz("2.0"), ...C.shape }).strict(),
        Y = a.Ikc({ jsonrpc: a.euz("2.0"), id: T, result: x }).strict(),
        M = a
          .Ikc({
            jsonrpc: a.euz("2.0"),
            id: T.optional(),
            error: a.Ikc({ code: a.aig().int(), message: a.YjP(), data: a.L5J().optional() }),
          })
          .strict(),
        N = a.KCZ([q, O, Y, M]),
        z = a.KCZ([Y, M]),
        A = x.strict(),
        L = I.extend({ requestId: T.optional(), reason: a.YjP().optional() }),
        H = C.extend({ method: a.euz("notifications/cancelled"), params: L }),
        D = a.Ikc({
          src: a.YjP(),
          mimeType: a.YjP().optional(),
          sizes: a.YOg(a.YjP()).optional(),
          theme: a.k5n(["light", "dark"]).optional(),
        }),
        V = a.Ikc({ icons: a.YOg(D).optional() }),
        U = a.Ikc({ name: a.YjP(), title: a.YjP().optional() }),
        K = U.extend({
          ...U.shape,
          ...V.shape,
          version: a.YjP(),
          websiteUrl: a.YjP().optional(),
          description: a.YjP().optional(),
        }),
        J = a.E$q(a.Ikc({ applyDefaults: a.zMY().optional() }), v),
        B = a.vkY(
          (e) => (e && "object" == typeof e && !Array.isArray(e) && 0 === Object.keys(e).length ? { form: {} } : e),
          a.E$q(a.Ikc({ form: J.optional(), url: v.optional() }), v.optional()),
        ),
        F = a._H3({
          list: v.optional(),
          cancel: v.optional(),
          requests: a
            ._H3({
              sampling: a._H3({ createMessage: v.optional() }).optional(),
              elicitation: a._H3({ create: v.optional() }).optional(),
            })
            .optional(),
        }),
        G = a._H3({
          list: v.optional(),
          cancel: v.optional(),
          requests: a._H3({ tools: a._H3({ call: v.optional() }).optional() }).optional(),
        }),
        Z = a.Ikc({
          experimental: a.g1P(a.YjP(), v).optional(),
          sampling: a.Ikc({ context: v.optional(), tools: v.optional() }).optional(),
          elicitation: B.optional(),
          roots: a.Ikc({ listChanged: a.zMY().optional() }).optional(),
          tasks: F.optional(),
          extensions: a.g1P(a.YjP(), v).optional(),
        }),
        W = R.extend({ protocolVersion: a.YjP(), capabilities: Z, clientInfo: K }),
        X = k.extend({ method: a.euz("initialize"), params: W }),
        Q = a.Ikc({
          experimental: a.g1P(a.YjP(), v).optional(),
          logging: v.optional(),
          completions: v.optional(),
          prompts: a.Ikc({ listChanged: a.zMY().optional() }).optional(),
          resources: a.Ikc({ subscribe: a.zMY().optional(), listChanged: a.zMY().optional() }).optional(),
          tools: a.Ikc({ listChanged: a.zMY().optional() }).optional(),
          tasks: G.optional(),
          extensions: a.g1P(a.YjP(), v).optional(),
        }),
        ee = x.extend({ protocolVersion: a.YjP(), capabilities: Q, serverInfo: K, instructions: a.YjP().optional() }),
        et = C.extend({ method: a.euz("notifications/initialized"), params: I.optional() }),
        er = k.extend({ method: a.euz("server/discover"), params: R.optional() }),
        eo = x.extend({ supportedVersions: a.YOg(a.YjP()), capabilities: Q, instructions: a.YjP().optional() }),
        ea = k.extend({ method: a.euz("ping"), params: R.optional() }),
        es = a.Ikc({ progress: a.aig(), total: a.lqM(a.aig()), message: a.lqM(a.YjP()) }),
        en = a.Ikc({ ...I.shape, ...es.shape, progressToken: S }),
        ei = C.extend({ method: a.euz("notifications/progress"), params: en }),
        el = R.extend({ cursor: b.optional() }),
        ec = k.extend({ params: el.optional() }),
        eu = x.extend({ nextCursor: b.optional() }),
        ed = a.Ikc({ uri: a.YjP(), mimeType: a.lqM(a.YjP()), _meta: a.g1P(a.YjP(), a.L5J()).optional() }),
        ep = ed.extend({ text: a.YjP() }),
        eh = a.YjP().refine(
          (e) => {
            try {
              return (atob(e), !0)
            } catch {
              return !1
            }
          },
          { message: "Invalid Base64 string" },
        ),
        em = ed.extend({ blob: eh }),
        ef = a.k5n(["user", "assistant"]),
        eg = a.Ikc({
          audience: a.YOg(ef).optional(),
          priority: a.aig().min(0).max(1).optional(),
          lastModified: s.w$({ offset: !0 }).optional(),
        }),
        ey = a.Ikc({
          ...U.shape,
          ...V.shape,
          uri: a.YjP(),
          description: a.lqM(a.YjP()),
          mimeType: a.lqM(a.YjP()),
          size: a.lqM(a.aig()),
          annotations: eg.optional(),
          _meta: a.lqM(a._H3({})),
        }),
        ev = a.Ikc({
          ...U.shape,
          ...V.shape,
          uriTemplate: a.YjP(),
          description: a.lqM(a.YjP()),
          mimeType: a.lqM(a.YjP()),
          annotations: eg.optional(),
          _meta: a.lqM(a._H3({})),
        }),
        e_ = ec.extend({ method: a.euz("resources/list") }),
        eS = eu.extend({ resources: a.YOg(ey) }),
        eb = ec.extend({ method: a.euz("resources/templates/list") }),
        eP = eu.extend({ resourceTemplates: a.YOg(ev) }),
        e$ = R.extend({ uri: a.YjP() }),
        ew = e$,
        eR = k.extend({ method: a.euz("resources/read"), params: ew }),
        ej = x.extend({ contents: a.YOg(a.KCZ([ep, em])) }),
        ek = C.extend({ method: a.euz("notifications/resources/list_changed"), params: I.optional() }),
        eI = e$,
        eC = k.extend({ method: a.euz("resources/subscribe"), params: eI }),
        eE = e$,
        ex = k.extend({ method: a.euz("resources/unsubscribe"), params: eE }),
        eT = a.Ikc({
          toolsListChanged: a.zMY().optional(),
          promptsListChanged: a.zMY().optional(),
          resourcesListChanged: a.zMY().optional(),
          resourceSubscriptions: a.YOg(a.YjP()).optional(),
        }),
        eq = R.extend({ notifications: eT }),
        eO = k.extend({ method: a.euz("subscriptions/listen"), params: eq }),
        eY = I.extend({ notifications: eT }),
        eM = C.extend({ method: a.euz("notifications/subscriptions/acknowledged"), params: eY }),
        eN = E.extend({ [f]: T }),
        ez = x.extend({ _meta: eN }),
        eA = I.extend({ uri: a.YjP() }),
        eL = C.extend({ method: a.euz("notifications/resources/updated"), params: eA }),
        eH = a.Ikc({ name: a.YjP(), description: a.lqM(a.YjP()), required: a.lqM(a.zMY()) }),
        eD = a.Ikc({
          ...U.shape,
          ...V.shape,
          description: a.lqM(a.YjP()),
          arguments: a.lqM(a.YOg(eH)),
          _meta: a.lqM(a._H3({})),
        }),
        eV = ec.extend({ method: a.euz("prompts/list") }),
        eU = eu.extend({ prompts: a.YOg(eD) }),
        eK = R.extend({ name: a.YjP(), arguments: a.g1P(a.YjP(), a.YjP()).optional() }),
        eJ = k.extend({ method: a.euz("prompts/get"), params: eK }),
        eB = a.Ikc({
          type: a.euz("text"),
          text: a.YjP(),
          annotations: eg.optional(),
          _meta: a.g1P(a.YjP(), a.L5J()).optional(),
        }),
        eF = a.Ikc({
          type: a.euz("image"),
          data: eh,
          mimeType: a.YjP(),
          annotations: eg.optional(),
          _meta: a.g1P(a.YjP(), a.L5J()).optional(),
        }),
        eG = a.Ikc({
          type: a.euz("audio"),
          data: eh,
          mimeType: a.YjP(),
          annotations: eg.optional(),
          _meta: a.g1P(a.YjP(), a.L5J()).optional(),
        }),
        eZ = a.Ikc({
          type: a.euz("tool_use"),
          name: a.YjP(),
          id: a.YjP(),
          input: a.g1P(a.YjP(), a.L5J()),
          _meta: a.g1P(a.YjP(), a.L5J()).optional(),
        }),
        eW = a.Ikc({
          type: a.euz("resource"),
          resource: a.KCZ([ep, em]),
          annotations: eg.optional(),
          _meta: a.g1P(a.YjP(), a.L5J()).optional(),
        }),
        eX = ey.extend({ type: a.euz("resource_link") }),
        eQ = a.KCZ([eB, eF, eG, eX, eW]),
        e0 = a.Ikc({ role: ef, content: eQ }),
        e1 = x.extend({ description: a.YjP().optional(), messages: a.YOg(e0) }),
        e2 = C.extend({ method: a.euz("notifications/prompts/list_changed"), params: I.optional() }),
        e9 = a.Ikc({
          title: a.YjP().optional(),
          readOnlyHint: a.zMY().optional(),
          destructiveHint: a.zMY().optional(),
          idempotentHint: a.zMY().optional(),
          openWorldHint: a.zMY().optional(),
        }),
        e5 = a.Ikc({ taskSupport: a.k5n(["required", "optional", "forbidden"]).optional() }),
        e3 = a.Ikc({
          ...U.shape,
          ...V.shape,
          description: a.YjP().optional(),
          inputSchema: a
            .Ikc({
              type: a.euz("object"),
              properties: a.g1P(a.YjP(), y).optional(),
              required: a.YOg(a.YjP()).optional(),
            })
            .catchall(a.L5J()),
          outputSchema: a._H3({ $schema: a.YjP().optional() }).optional(),
          annotations: e9.optional(),
          execution: e5.optional(),
          _meta: a.g1P(a.YjP(), a.L5J()).optional(),
        }),
        e4 = ec.extend({ method: a.euz("tools/list") }),
        e6 = eu.extend({ tools: a.YOg(e3) }),
        e8 = x.extend({
          content: a.YOg(eQ).default([]),
          structuredContent: a.L5J().optional(),
          isError: a.zMY().optional(),
        }),
        e7 = e8.or(x.extend({ toolResult: a.L5J() })),
        te = j.extend({ name: a.YjP(), arguments: a.g1P(a.YjP(), a.L5J()).optional() }),
        tt = k.extend({ method: a.euz("tools/call"), params: te }),
        tr = C.extend({ method: a.euz("notifications/tools/list_changed"), params: I.optional() }),
        to = a.Ikc({ autoRefresh: a.zMY().default(!0), debounceMs: a.aig().int().nonnegative().default(300) }),
        ta = a.k5n(["debug", "info", "notice", "warning", "error", "critical", "alert", "emergency"]),
        ts = R.extend({ level: ta }),
        tn = k.extend({ method: a.euz("logging/setLevel"), params: ts }),
        ti = I.extend({ level: ta, logger: a.YjP().optional(), data: a.L5J() }),
        tl = C.extend({ method: a.euz("notifications/message"), params: ti }),
        tc = a.Ikc({ name: a.YjP().optional() }),
        tu = a.Ikc({
          hints: a.YOg(tc).optional(),
          costPriority: a.aig().min(0).max(1).optional(),
          speedPriority: a.aig().min(0).max(1).optional(),
          intelligencePriority: a.aig().min(0).max(1).optional(),
        }),
        td = a.Ikc({ mode: a.k5n(["auto", "required", "none"]).optional() }),
        tp = a.Ikc({
          type: a.euz("tool_result"),
          toolUseId: a.YjP().describe("The unique identifier for the corresponding tool call."),
          content: a.YOg(eQ),
          structuredContent: a.L5J().optional(),
          isError: a.zMY().optional(),
          _meta: a.g1P(a.YjP(), a.L5J()).optional(),
        }),
        th = a.gMt("type", [eB, eF, eG]),
        tm = a.gMt("type", [eB, eF, eG, eZ, tp]),
        tf = a.Ikc({ role: ef, content: a.KCZ([tm, a.YOg(tm)]), _meta: a.g1P(a.YjP(), a.L5J()).optional() }),
        tg = j.extend({
          messages: a.YOg(tf),
          modelPreferences: tu.optional(),
          systemPrompt: a.YjP().optional(),
          includeContext: a.k5n(["none", "thisServer", "allServers"]).optional(),
          temperature: a.aig().optional(),
          maxTokens: a.aig().int(),
          stopSequences: a.YOg(a.YjP()).optional(),
          metadata: v.optional(),
          tools: a.YOg(e3).optional(),
          toolChoice: td.optional(),
        }),
        ty = k.extend({ method: a.euz("sampling/createMessage"), params: tg }),
        tv = x.extend({
          model: a.YjP(),
          stopReason: a.lqM(a.k5n(["endTurn", "stopSequence", "maxTokens"]).or(a.YjP())),
          role: ef,
          content: th,
        }),
        t_ = x.extend({
          model: a.YjP(),
          stopReason: a.lqM(a.k5n(["endTurn", "stopSequence", "maxTokens", "toolUse"]).or(a.YjP())),
          role: ef,
          content: a.KCZ([tm, a.YOg(tm)]),
        }),
        tS = a.Ikc({
          type: a.euz("boolean"),
          title: a.YjP().optional(),
          description: a.YjP().optional(),
          default: a.zMY().optional(),
        }),
        tb = a.Ikc({
          type: a.euz("string"),
          title: a.YjP().optional(),
          description: a.YjP().optional(),
          minLength: a.aig().optional(),
          maxLength: a.aig().optional(),
          format: a.k5n(["email", "uri", "date", "date-time"]).optional(),
          default: a.YjP().optional(),
        }),
        tP = a.Ikc({
          type: a.k5n(["number", "integer"]),
          title: a.YjP().optional(),
          description: a.YjP().optional(),
          minimum: a.aig().optional(),
          maximum: a.aig().optional(),
          default: a.aig().optional(),
        }),
        t$ = a.Ikc({
          type: a.euz("string"),
          title: a.YjP().optional(),
          description: a.YjP().optional(),
          enum: a.YOg(a.YjP()),
          default: a.YjP().optional(),
        }),
        tw = a.Ikc({
          type: a.euz("string"),
          title: a.YjP().optional(),
          description: a.YjP().optional(),
          oneOf: a.YOg(a.Ikc({ const: a.YjP(), title: a.YjP() })),
          default: a.YjP().optional(),
        }),
        tR = a.Ikc({
          type: a.euz("string"),
          title: a.YjP().optional(),
          description: a.YjP().optional(),
          enum: a.YOg(a.YjP()),
          enumNames: a.YOg(a.YjP()).optional(),
          default: a.YjP().optional(),
        }),
        tj = a.KCZ([t$, tw]),
        tk = a.Ikc({
          type: a.euz("array"),
          title: a.YjP().optional(),
          description: a.YjP().optional(),
          minItems: a.aig().optional(),
          maxItems: a.aig().optional(),
          items: a.Ikc({ type: a.euz("string"), enum: a.YOg(a.YjP()) }),
          default: a.YOg(a.YjP()).optional(),
        }),
        tI = a.Ikc({
          type: a.euz("array"),
          title: a.YjP().optional(),
          description: a.YjP().optional(),
          minItems: a.aig().optional(),
          maxItems: a.aig().optional(),
          items: a.Ikc({ anyOf: a.YOg(a.Ikc({ const: a.YjP(), title: a.YjP() })) }),
          default: a.YOg(a.YjP()).optional(),
        }),
        tC = a.KCZ([tk, tI]),
        tE = a.KCZ([tR, tj, tC]),
        tx = a.KCZ([tE, tS, tb, tP]),
        tT = j.extend({
          mode: a.euz("form").optional(),
          message: a.YjP(),
          requestedSchema: a
            .Ikc({ type: a.euz("object"), properties: a.g1P(a.YjP(), tx), required: a.YOg(a.YjP()).optional() })
            .catchall(a.L5J()),
        }),
        tq = j.extend({ mode: a.euz("url"), message: a.YjP(), elicitationId: a.YjP(), url: a.YjP().url() }),
        tO = a.KCZ([tT, tq]),
        tY = k.extend({ method: a.euz("elicitation/create"), params: tO }),
        tM = I.extend({ elicitationId: a.YjP() }),
        tN = C.extend({ method: a.euz("notifications/elicitation/complete"), params: tM }),
        tz = x.extend({
          action: a.k5n(["accept", "decline", "cancel"]),
          content: a.vkY(
            (e) => (null === e ? void 0 : e),
            a.g1P(a.YjP(), a.KCZ([a.YjP(), a.aig(), a.zMY(), a.YOg(a.YjP())])).optional(),
          ),
        }),
        tA = a.Ikc({ type: a.euz("ref/resource"), uri: a.YjP() }),
        tL = a.Ikc({ type: a.euz("ref/prompt"), name: a.YjP() }),
        tH = R.extend({
          ref: a.KCZ([tL, tA]),
          argument: a.Ikc({ name: a.YjP(), value: a.YjP() }),
          context: a.Ikc({ arguments: a.g1P(a.YjP(), a.YjP()).optional() }).optional(),
        }),
        tD = k.extend({ method: a.euz("completion/complete"), params: tH }),
        tV = x.extend({
          completion: a._H3({ values: a.YOg(a.YjP()).max(100), total: a.lqM(a.aig().int()), hasMore: a.lqM(a.zMY()) }),
        }),
        tU = a.Ikc({
          uri: a.YjP().startsWith("file://"),
          name: a.YjP().optional(),
          _meta: a.g1P(a.YjP(), a.L5J()).optional(),
        }),
        tK = k.extend({ method: a.euz("roots/list"), params: R.optional() }),
        tJ = x.extend({ roots: a.YOg(tU) }),
        tB = C.extend({ method: a.euz("notifications/roots/list_changed"), params: I.optional() }),
        tF = a._H3({ ttl: a.aig().optional(), pollInterval: a.aig().optional() }),
        tG = a.k5n(["working", "input_required", "completed", "failed", "cancelled"]),
        tZ = a.Ikc({
          taskId: a.YjP(),
          status: tG,
          ttl: a.KCZ([a.aig(), a.chJ()]),
          createdAt: a.YjP(),
          lastUpdatedAt: a.YjP(),
          pollInterval: a.lqM(a.aig()),
          statusMessage: a.lqM(a.YjP()),
        }),
        tW = x.extend({ task: tZ }),
        tX = I.merge(tZ),
        tQ = C.extend({ method: a.euz("notifications/tasks/status"), params: tX }),
        t0 = k.extend({ method: a.euz("tasks/get"), params: R.extend({ taskId: a.YjP() }) }),
        t1 = x.merge(tZ),
        t2 = k.extend({ method: a.euz("tasks/result"), params: R.extend({ taskId: a.YjP() }) }),
        t9 = x.loose(),
        t5 = ec.extend({ method: a.euz("tasks/list") }),
        t3 = eu.extend({ tasks: a.YOg(tZ) }),
        t4 = k.extend({ method: a.euz("tasks/cancel"), params: R.extend({ taskId: a.YjP() }) }),
        t6 = x.merge(tZ),
        t8 = a.KCZ([ea, X, er, tD, tn, eJ, eV, e_, eb, eR, eC, ex, eO, tt, e4]),
        t7 = a.KCZ([H, ei, et, tB]),
        re = a.KCZ([A, tv, t_, tz, tJ]),
        rt = a.KCZ([ea, ty, tY, tK]),
        rr = a.KCZ([H, ei, tl, eL, ek, tr, e2, eM, tN]),
        ro = a.KCZ([A, ee, eo, tV, e1, eU, eS, eP, ej, e8, e6, ez]),
        ra = a
          .OZ5()
          .superRefine((e, t) => {
            if (!URL.canParse(e))
              return (t.addIssue({ code: "custom", message: "URL must be parseable", fatal: !0 }), n.tm)
          })
          .refine(
            (e) => {
              let t = new URL(e)
              return "javascript:" !== t.protocol && "data:" !== t.protocol && "vbscript:" !== t.protocol
            },
            { message: "URL cannot use javascript:, data:, or vbscript: scheme" },
          ),
        rs = a._H3({
          resource: a.YjP().url(),
          authorization_servers: a.YOg(ra).optional(),
          jwks_uri: a.YjP().url().optional(),
          scopes_supported: a.YOg(a.YjP()).optional(),
          bearer_methods_supported: a.YOg(a.YjP()).optional(),
          resource_signing_alg_values_supported: a.YOg(a.YjP()).optional(),
          resource_name: a.YjP().optional(),
          resource_documentation: a.YjP().optional(),
          resource_policy_uri: a.YjP().url().optional(),
          resource_tos_uri: a.YjP().url().optional(),
          tls_client_certificate_bound_access_tokens: a.zMY().optional(),
          authorization_details_types_supported: a.YOg(a.YjP()).optional(),
          dpop_signing_alg_values_supported: a.YOg(a.YjP()).optional(),
          dpop_bound_access_tokens_required: a.zMY().optional(),
        }),
        rn = a._H3({
          issuer: a.YjP(),
          authorization_endpoint: ra,
          token_endpoint: ra,
          registration_endpoint: ra.optional(),
          scopes_supported: a.YOg(a.YjP()).optional(),
          response_types_supported: a.YOg(a.YjP()),
          response_modes_supported: a.YOg(a.YjP()).optional(),
          grant_types_supported: a.YOg(a.YjP()).optional(),
          token_endpoint_auth_methods_supported: a.YOg(a.YjP()).optional(),
          token_endpoint_auth_signing_alg_values_supported: a.YOg(a.YjP()).optional(),
          service_documentation: ra.optional(),
          revocation_endpoint: ra.optional(),
          revocation_endpoint_auth_methods_supported: a.YOg(a.YjP()).optional(),
          revocation_endpoint_auth_signing_alg_values_supported: a.YOg(a.YjP()).optional(),
          introspection_endpoint: a.YjP().optional(),
          introspection_endpoint_auth_methods_supported: a.YOg(a.YjP()).optional(),
          introspection_endpoint_auth_signing_alg_values_supported: a.YOg(a.YjP()).optional(),
          code_challenge_methods_supported: a.YOg(a.YjP()).optional(),
          client_id_metadata_document_supported: a.zMY().optional(),
          authorization_response_iss_parameter_supported: a
            .zMY()
            .optional()
            .catch(void 0),
          dpop_signing_alg_values_supported: a.YOg(a.YjP()).optional(),
        }),
        ri = a._H3({
          issuer: a.YjP(),
          authorization_endpoint: ra,
          token_endpoint: ra,
          userinfo_endpoint: ra.optional(),
          jwks_uri: ra,
          registration_endpoint: ra.optional(),
          scopes_supported: a.YOg(a.YjP()).optional(),
          response_types_supported: a.YOg(a.YjP()),
          response_modes_supported: a.YOg(a.YjP()).optional(),
          grant_types_supported: a.YOg(a.YjP()).optional(),
          acr_values_supported: a.YOg(a.YjP()).optional(),
          subject_types_supported: a.YOg(a.YjP()),
          id_token_signing_alg_values_supported: a.YOg(a.YjP()),
          id_token_encryption_alg_values_supported: a.YOg(a.YjP()).optional(),
          id_token_encryption_enc_values_supported: a.YOg(a.YjP()).optional(),
          userinfo_signing_alg_values_supported: a.YOg(a.YjP()).optional(),
          userinfo_encryption_alg_values_supported: a.YOg(a.YjP()).optional(),
          userinfo_encryption_enc_values_supported: a.YOg(a.YjP()).optional(),
          request_object_signing_alg_values_supported: a.YOg(a.YjP()).optional(),
          request_object_encryption_alg_values_supported: a.YOg(a.YjP()).optional(),
          request_object_encryption_enc_values_supported: a.YOg(a.YjP()).optional(),
          token_endpoint_auth_methods_supported: a.YOg(a.YjP()).optional(),
          token_endpoint_auth_signing_alg_values_supported: a.YOg(a.YjP()).optional(),
          display_values_supported: a.YOg(a.YjP()).optional(),
          claim_types_supported: a.YOg(a.YjP()).optional(),
          claims_supported: a.YOg(a.YjP()).optional(),
          service_documentation: a.YjP().optional(),
          claims_locales_supported: a.YOg(a.YjP()).optional(),
          ui_locales_supported: a.YOg(a.YjP()).optional(),
          claims_parameter_supported: a.zMY().optional(),
          request_parameter_supported: a.zMY().optional(),
          request_uri_parameter_supported: a.zMY().optional(),
          require_request_uri_registration: a.zMY().optional(),
          op_policy_uri: ra.optional(),
          op_tos_uri: ra.optional(),
          client_id_metadata_document_supported: a.zMY().optional(),
          authorization_response_iss_parameter_supported: a
            .zMY()
            .optional()
            .catch(void 0),
        }),
        rl = a.Ikc({ ...ri.shape, ...rn.pick({ code_challenge_methods_supported: !0 }).shape }),
        rc = a
          .Ikc({
            access_token: a.YjP(),
            id_token: a.YjP().optional(),
            token_type: a.YjP(),
            expires_in: i.qG(a.rSt, void 0).optional(),
            scope: a.YjP().optional(),
            refresh_token: a.YjP().optional(),
            issuer: a
              .YjP()
              .optional()
              .catch(void 0),
          })
          .strip(),
        ru = a
          .Ikc({
            issued_token_type: a.euz("urn:ietf:params:oauth:token-type:id-jag"),
            access_token: a.YjP(),
            token_type: a.YjP().optional(),
            expires_in: a.aig().optional(),
            scope: a.YjP().optional(),
          })
          .strip(),
        rd = a.Ikc({ error: a.YjP(), error_description: a.YjP().optional(), error_uri: a.YjP().optional() }),
        rp = ra.optional().or(a.euz("").transform(() => void 0)),
        rh = a
          .Ikc({
            redirect_uris: a.YOg(ra),
            token_endpoint_auth_method: a.YjP().optional(),
            grant_types: a.YOg(a.YjP()).optional(),
            response_types: a.YOg(a.YjP()).optional(),
            application_type: a.YjP().optional(),
            client_name: a.YjP().optional(),
            client_uri: ra.optional(),
            logo_uri: rp,
            scope: a.YjP().optional(),
            contacts: a.YOg(a.YjP()).optional(),
            tos_uri: rp,
            policy_uri: a.YjP().optional(),
            jwks_uri: ra.optional(),
            jwks: a.bzn().optional(),
            software_id: a.YjP().optional(),
            software_version: a.YjP().optional(),
            software_statement: a.YjP().optional(),
          })
          .strip(),
        rm = a
          .Ikc({
            client_id: a.YjP(),
            client_secret: a.YjP().optional(),
            client_id_issued_at: a.aig().optional(),
            client_secret_expires_at: a.aig().optional(),
            issuer: a
              .YjP()
              .optional()
              .catch(void 0),
          })
          .strip(),
        rf = rh.merge(rm),
        rg = a.Ikc({ error: a.YjP(), error_description: a.YjP().optional() }).strip(),
        ry = a.Ikc({ token: a.YjP(), token_type_hint: a.YjP().optional() }).strip()
    },
    518(e, t, r) {
      var o = Object.create,
        a = Object.defineProperty,
        s = Object.getOwnPropertyDescriptor,
        n = Object.getOwnPropertyNames,
        i = Object.getPrototypeOf,
        l = Object.prototype.hasOwnProperty
      r.d(
        t,
        {},
        {
          n: (e, t) => {
            let r = {}
            for (var o in e) a(r, o, { get: e[o], enumerable: !0 })
            return (t && a(r, Symbol.toStringTag, { value: "Module" }), r)
          },
          r: (e, t, r) => (
            (r = null != e ? o(i(e)) : {}),
            ((e, t, r) => {
              if ((t && "object" == typeof t) || "function" == typeof t)
                for (var o, i = n(t), c = 0, u = i.length; c < u; c++)
                  ((o = i[c]),
                    l.call(e, o) ||
                      void 0 === o ||
                      a(e, o, { get: ((e) => t[e]).bind(null, o), enumerable: !(r = s(t, o)) || r.enumerable }))
              return e
            })(!t && e && e.__esModule ? r : a(r, "default", { value: e, enumerable: !0 }), e)
          ),
          t: (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports),
        },
      )
    },
    48785(e, t, r) {
      let o = new Set(["https://json-schema.org/draft/2020-12/schema", "http://json-schema.org/draft/2020-12/schema"]),
        a = new Set(["https://json-schema.org/draft/2019-09/schema", "http://json-schema.org/draft/2019-09/schema"]),
        s = new Set(["https://json-schema.org/draft-07/schema", "http://json-schema.org/draft-07/schema"]),
        n = new Set(["https://json-schema.org/draft-06/schema", "http://json-schema.org/draft-06/schema"])
      r.d(
        t,
        {},
        {
          n: function (e) {
            return "string" == typeof e && a.has(e.replace(/#$/, ""))
          },
          t: function (e, t) {
            if (!("$schema" in e) || "string" != typeof e.$schema) return "2020-12"
            let r = e.$schema.replace(/#$/, "")
            if (o.has(r)) return "2020-12"
            if (a.has(r)) return "2019-09"
            if (s.has(r) || n.has(r)) return "draft-7"
            throw Error(
              `JSON Schema declares an unsupported dialect ("$schema": "${e.$schema.slice(0, 200)}"). The default validator supports JSON Schema 2020-12, 2019-09, draft-07, and draft-06; ${t}`,
            )
          },
        },
      )
    },
    66538(e, t, r) {
      var o = r(78502),
        a = r(94659)
      r(549)
      var s = class {
        sessionIdGenerator
        _started = !1
        _hasHandledRequest = !1
        _closed = !1
        _streamMapping = new Map()
        _requestToStreamMapping = new Map()
        _requestResponseMap = new Map()
        _initialized = !1
        _enableJsonResponse = !1
        _standaloneSseStreamId = "_GET_stream"
        _eventStore
        _onsessioninitialized
        _onsessionclosed
        _allowedHosts
        _allowedOrigins
        _enableDnsRebindingProtection
        _retryInterval
        _supportedProtocolVersions
        _keepAliveMs
        _maxRequestBodySize
        _scopeChallengeResolver
        sessionId
        onclose
        onerror
        onmessage
        constructor(e = {}) {
          ;((this.sessionIdGenerator = e.sessionIdGenerator),
            (this._enableJsonResponse = e.enableJsonResponse ?? !1),
            (this._eventStore = e.eventStore),
            (this._onsessioninitialized = e.onsessioninitialized),
            (this._onsessionclosed = e.onsessionclosed),
            (this._allowedHosts = e.allowedHosts),
            (this._allowedOrigins = e.allowedOrigins),
            (this._enableDnsRebindingProtection = e.enableDnsRebindingProtection ?? !1),
            (this._retryInterval = e.retryInterval),
            (this._supportedProtocolVersions = e.supportedProtocolVersions ?? a.Rt),
            (this._keepAliveMs = e.keepAliveMs ?? 15e3),
            (this._maxRequestBodySize = (function (e) {
              if (void 0 === e) return 4194304
              if ("number" != typeof e || !Number.isFinite(e) || e <= 0)
                throw RangeError(`maxRequestBodySize must be a positive number of bytes, got ${String(e)}`)
              return e
            })(e.maxRequestBodySize)))
        }
        startKeepAlive(e, t) {
          if (this._closed) return
          let r = (0, o.C)(this._keepAliveMs, () => {
            try {
              e.enqueue(t.encode(": keepalive\n\n"))
            } catch {
              void 0 !== r && clearInterval(r)
            }
          })
          return r
        }
        setScopeChallengeResolver(e) {
          this._scopeChallengeResolver = e
        }
        async start() {
          if (this._started) throw Error("Transport already started")
          this._started = !0
        }
        setSupportedProtocolVersions(e) {
          this._supportedProtocolVersions = e
        }
        createJsonErrorResponse(e, t, r, o) {
          let a = { code: t, message: r }
          return (
            o?.data !== void 0 && (a.data = o.data),
            Response.json(
              { jsonrpc: "2.0", error: a, id: null },
              { status: e, headers: { "Content-Type": "application/json", ...o?.headers } },
            )
          )
        }
        async _checkScopeChallenge(e, t) {
          if (!this._scopeChallengeResolver) return
          let r = await (0, o.c)(
            e.filter((e) => (0, a.X)(e)),
            t,
            this._scopeChallengeResolver,
          )
          return void 0 === r ? void 0 : (0, o.s)(r, (0, o.u)(t))
        }
        validateRequestHeaders(e) {
          if (this._enableDnsRebindingProtection) {
            if (this._allowedHosts && this._allowedHosts.length > 0) {
              let t = e.headers.get("host")
              if (!t || !this._allowedHosts.includes(t)) {
                let e = `Invalid Host header: ${t}`
                return (this.onerror?.(Error(e)), this.createJsonErrorResponse(403, -32e3, e))
              }
            }
            if (this._allowedOrigins && this._allowedOrigins.length > 0) {
              let t = e.headers.get("origin")
              if (t && !this._allowedOrigins.includes(t)) {
                let e = `Invalid Origin header: ${t}`
                return (this.onerror?.(Error(e)), this.createJsonErrorResponse(403, -32e3, e))
              }
            }
          }
        }
        async handleRequest(e, t) {
          if (this._closed) return this.createJsonErrorResponse(404, -32001, "Session not found")
          if (!this.sessionIdGenerator && this._hasHandledRequest)
            throw Error("Stateless transport cannot be reused across requests. Create a new transport per request.")
          this._hasHandledRequest = !0
          let r = this.validateRequestHeaders(e)
          if (r) return r
          switch (e.method) {
            case "POST":
              return this.handlePostRequest(e, t)
            case "GET":
              return this.handleGetRequest(e)
            case "DELETE":
              return this.handleDeleteRequest(e)
            default:
              return this.handleUnsupportedRequest()
          }
        }
        supportsEmptySSEData(e) {
          return this._supportedProtocolVersions.includes(e) && e >= "2025-11-25"
        }
        async writePrimingEvent(e, t, r, o) {
          if (!this._eventStore || !this.supportsEmptySSEData(o)) return
          let a = await this._eventStore.storeEvent(r, {}),
            s = `id: ${a}
data: 

`
          ;(void 0 !== this._retryInterval &&
            (s = `id: ${a}
retry: ${this._retryInterval}
data: 

`),
            e.enqueue(t.encode(s)))
        }
        async handleGetRequest(e) {
          let t, r
          if (!e.headers.get("accept")?.includes("text/event-stream"))
            return (
              this.onerror?.(Error("Not Acceptable: Client must accept text/event-stream")),
              this.createJsonErrorResponse(406, -32e3, "Not Acceptable: Client must accept text/event-stream")
            )
          let o = this.validateSession(e)
          if (o) return o
          let a = this.validateProtocolVersion(e)
          if (a) return a
          if (this._eventStore) {
            let t = e.headers.get("last-event-id")
            if (t) return this.replayEvents(t)
          }
          if (void 0 !== this._streamMapping.get(this._standaloneSseStreamId))
            return (
              this.onerror?.(Error("Conflict: Only one SSE stream is allowed per session")),
              this.createJsonErrorResponse(409, -32e3, "Conflict: Only one SSE stream is allowed per session")
            )
          let s = new TextEncoder(),
            n = new ReadableStream({
              start: (e) => {
                t = e
              },
              cancel: () => {
                ;(void 0 !== r && clearInterval(r),
                  this._streamMapping.get(this._standaloneSseStreamId)?.controller === t &&
                    this._streamMapping.delete(this._standaloneSseStreamId))
              },
            }),
            i = {
              "Content-Type": "text/event-stream",
              "Cache-Control": "no-cache, no-transform",
              Connection: "keep-alive",
              "X-Accel-Buffering": "no",
            }
          return (
            void 0 !== this.sessionId && (i["mcp-session-id"] = this.sessionId),
            this._streamMapping.set(this._standaloneSseStreamId, {
              controller: t,
              encoder: s,
              cleanup: () => {
                ;(void 0 !== r && clearInterval(r), this._streamMapping.delete(this._standaloneSseStreamId))
                try {
                  t.close()
                } catch {}
              },
            }),
            (r = this.startKeepAlive(t, s)),
            new Response(n, { headers: i })
          )
        }
        async replayEvents(e) {
          if (!this._eventStore)
            return (
              this.onerror?.(Error("Event store not configured")),
              this.createJsonErrorResponse(400, -32e3, "Event store not configured")
            )
          try {
            let t, r, o, a
            if (this._eventStore.getStreamIdForEventId) {
              if (!(t = await this._eventStore.getStreamIdForEventId(e)))
                return (
                  this.onerror?.(Error("Invalid event ID format")),
                  this.createJsonErrorResponse(400, -32e3, "Invalid event ID format")
                )
              if (void 0 !== this._streamMapping.get(t))
                return (
                  this.onerror?.(Error("Conflict: Stream already has an active connection")),
                  this.createJsonErrorResponse(409, -32e3, "Conflict: Stream already has an active connection")
                )
            }
            let s = {
              "Content-Type": "text/event-stream",
              "Cache-Control": "no-cache, no-transform",
              Connection: "keep-alive",
              "X-Accel-Buffering": "no",
            }
            void 0 !== this.sessionId && (s["mcp-session-id"] = this.sessionId)
            let n = new TextEncoder(),
              i = !1,
              l = new ReadableStream({
                start: (e) => {
                  r = e
                },
                cancel: () => {
                  ;((i = !0),
                    void 0 !== o && clearInterval(o),
                    void 0 !== a && this._streamMapping.get(a)?.controller === r && this._streamMapping.delete(a))
                },
              }),
              c = new Set()
            if (
              ((a = await this._eventStore.replayEventsAfter(e, {
                send: async (e, t) => {
                  if ((c.add(e), !this.writeSSEEvent(r, n, t, e)))
                    try {
                      r.close()
                    } catch {}
                },
              })),
              this._closed || i)
            ) {
              try {
                r.close()
              } catch {}
              return this.createJsonErrorResponse(404, -32001, "Session not found")
            }
            if (
              (this._streamMapping.get(a)?.cleanup(),
              this._streamMapping.set(a, {
                controller: r,
                encoder: n,
                replayedEventIds: c,
                cleanup: () => {
                  ;(void 0 !== o && clearInterval(o), this._streamMapping.delete(a))
                  try {
                    r.close()
                  } catch {}
                },
              }),
              a !== this._standaloneSseStreamId && ![...this._requestToStreamMapping.values()].includes(a))
            ) {
              this._streamMapping.delete(a)
              try {
                r.close()
              } catch {}
            }
            return (
              this._streamMapping.get(a)?.controller === r && (o = this.startKeepAlive(r, n)),
              new Response(l, { headers: s })
            )
          } catch (e) {
            return (this.onerror?.(e), this.createJsonErrorResponse(500, -32e3, "Error replaying events"))
          }
        }
        writeSSEEvent(e, t, r, o) {
          try {
            let a = `event: message
`
            return (
              o &&
                (a += `id: ${o}
`),
              (a += `data: ${JSON.stringify(r)}

`),
              e.enqueue(t.encode(a)),
              !0
            )
          } catch (e) {
            return (this.onerror?.(e), !1)
          }
        }
        handleUnsupportedRequest() {
          return (
            this.onerror?.(Error("Method not allowed.")),
            Response.json(
              { jsonrpc: "2.0", error: { code: -32e3, message: "Method not allowed." }, id: null },
              { status: 405, headers: { Allow: "GET, POST, DELETE", "Content-Type": "application/json" } },
            )
          )
        }
        async handlePostRequest(e, t) {
          try {
            let o,
              s,
              n,
              i,
              l,
              c = e.headers.get("accept")
            if (!c?.includes("application/json") || !c.includes("text/event-stream"))
              return (
                this.onerror?.(Error("Not Acceptable: Client must accept both application/json and text/event-stream")),
                this.createJsonErrorResponse(
                  406,
                  -32e3,
                  "Not Acceptable: Client must accept both application/json and text/event-stream",
                )
              )
            if (!(0, a.p)(e.headers.get("content-type")))
              return (
                this.onerror?.(Error("Unsupported Media Type: Content-Type must be application/json")),
                this.createJsonErrorResponse(
                  415,
                  -32e3,
                  "Unsupported Media Type: Content-Type must be application/json",
                )
              )
            if (t?.parsedBody === void 0)
              try {
                let t = await (async function (e, t = 4194304) {
                  if (Number(e.headers.get("content-length")) > t) return { tooLarge: !0 }
                  if (null === e.body) return { tooLarge: !1, text: "" }
                  let r = e.body.getReader(),
                    o = new TextDecoder(),
                    a = 0,
                    s = ""
                  try {
                    for (;;) {
                      let { done: e, value: n } = await r.read()
                      if (e) break
                      if ((a += n.byteLength) > t) return { tooLarge: !0 }
                      s += o.decode(n, { stream: !0 })
                    }
                  } finally {
                    r.releaseLock()
                  }
                  return { tooLarge: !1, text: s + o.decode() }
                })(e, this._maxRequestBodySize)
                if (t.tooLarge) {
                  var r
                  let e = ((r = this._maxRequestBodySize), `Payload Too Large: Request body must not exceed ${r} bytes`)
                  return (this.onerror?.(Error(e)), this.createJsonErrorResponse(413, -32e3, e))
                }
                o = JSON.parse(t.text)
              } catch (e) {
                return (this.onerror?.(e), this.createJsonErrorResponse(400, -32700, "Parse error: Invalid JSON"))
              }
            else o = t.parsedBody
            if (Array.isArray(o) && o.length > 100)
              return (
                this.onerror?.(Error("Invalid Request: Batch must not exceed 100 messages")),
                this.createJsonErrorResponse(400, -32600, "Invalid Request: Batch must not exceed 100 messages")
              )
            try {
              s = Array.isArray(o) ? o.map((e) => a.tt.parse(e)) : [a.tt.parse(o)]
            } catch (e) {
              return (
                this.onerror?.(e),
                this.createJsonErrorResponse(400, -32700, "Parse error: Invalid JSON-RPC message")
              )
            }
            if (this._closed) return this.createJsonErrorResponse(404, -32001, "Session not found")
            let u = s.some((e) => (0, a.G)(e))
            if (u) {
              if (this._initialized && void 0 !== this.sessionId)
                return (
                  this.onerror?.(Error("Invalid Request: Server already initialized")),
                  this.createJsonErrorResponse(400, -32600, "Invalid Request: Server already initialized")
                )
              if (s.length > 1)
                return (
                  this.onerror?.(Error("Invalid Request: Only one initialization request is allowed")),
                  this.createJsonErrorResponse(
                    400,
                    -32600,
                    "Invalid Request: Only one initialization request is allowed",
                  )
                )
              ;((this.sessionId = this.sessionIdGenerator?.()),
                (this._initialized = !0),
                this.sessionId &&
                  this._onsessioninitialized &&
                  (await Promise.resolve(this._onsessioninitialized(this.sessionId))))
            }
            if (!u) {
              let t = this.validateSession(e)
              if (t) return t
              let r = this.validateProtocolVersion(e)
              if (r) return r
            }
            if (this._closed) return this.createJsonErrorResponse(404, -32001, "Session not found")
            try {
              n = await this._checkScopeChallenge(s, t?.authInfo)
            } catch (e) {
              return (this.onerror?.(e), this.createJsonErrorResponse(500, -32603, "Internal server error"))
            }
            if (n) return n
            if (!s.some((e) => (0, a.X)(e))) {
              for (let r of s) this.onmessage?.(r, { authInfo: t?.authInfo, request: e })
              return new Response(null, { status: 202 })
            }
            let d = crypto.randomUUID(),
              p = s.find((e) => (0, a.G)(e)),
              h = p ? p.params.protocolVersion : (e.headers.get("mcp-protocol-version") ?? a.Tt)
            if (this._enableJsonResponse)
              return new Promise((r) => {
                for (let e of (this._streamMapping.set(d, {
                  resolveJson: r,
                  cleanup: () => {
                    this._streamMapping.delete(d)
                  },
                }),
                s))
                  (0, a.X)(e) && this._requestToStreamMapping.set(e.id, d)
                for (let r of s) this.onmessage?.(r, { authInfo: t?.authInfo, request: e })
              })
            let m = new TextEncoder(),
              f = new ReadableStream({
                start: (e) => {
                  i = e
                },
                cancel: () => {
                  ;(void 0 !== l && clearInterval(l),
                    this._streamMapping.get(d)?.controller === i && this._streamMapping.delete(d))
                },
              }),
              g = {
                "Content-Type": "text/event-stream",
                "Cache-Control": "no-cache, no-transform",
                Connection: "keep-alive",
                "X-Accel-Buffering": "no",
              }
            for (let e of (void 0 !== this.sessionId && (g["mcp-session-id"] = this.sessionId), s))
              (0, a.X)(e) &&
                (this._streamMapping.set(d, {
                  controller: i,
                  encoder: m,
                  cleanup: () => {
                    ;(void 0 !== l && clearInterval(l), this._streamMapping.delete(d))
                    try {
                      i.close()
                    } catch {}
                  },
                }),
                this._requestToStreamMapping.set(e.id, d))
            for (let r of (await this.writePrimingEvent(i, m, d, h), s)) {
              let o, s
              ;((0, a.X)(r) &&
                this._eventStore &&
                this.supportsEmptySSEData(h) &&
                ((o = () => {
                  this.closeSSEStream(r.id)
                }),
                (s = () => {
                  this.closeStandaloneSSEStream()
                })),
                this.onmessage?.(r, {
                  authInfo: t?.authInfo,
                  request: e,
                  closeSSEStream: o,
                  closeStandaloneSSEStream: s,
                }))
            }
            return (
              this._streamMapping.get(d)?.controller === i && (l = this.startKeepAlive(i, m)),
              new Response(f, { status: 200, headers: g })
            )
          } catch (e) {
            return (this.onerror?.(e), this.createJsonErrorResponse(400, -32700, "Parse error", { data: String(e) }))
          }
        }
        async handleDeleteRequest(e) {
          let t = this.validateSession(e)
          if (t) return t
          let r = this.validateProtocolVersion(e)
          if (r) return r
          try {
            return (await Promise.resolve(this._onsessionclosed?.(this.sessionId)), new Response(null, { status: 200 }))
          } finally {
            await this.close()
          }
        }
        validateSession(e) {
          if (void 0 === this.sessionIdGenerator) return
          if (!this._initialized)
            return (
              this.onerror?.(Error("Bad Request: Server not initialized")),
              this.createJsonErrorResponse(400, -32e3, "Bad Request: Server not initialized")
            )
          let t = e.headers.get("mcp-session-id")
          return t
            ? t !== this.sessionId
              ? (this.onerror?.(Error("Session not found")),
                this.createJsonErrorResponse(404, -32001, "Session not found"))
              : void 0
            : (this.onerror?.(Error("Bad Request: Mcp-Session-Id header is required")),
              this.createJsonErrorResponse(400, -32e3, "Bad Request: Mcp-Session-Id header is required"))
        }
        validateProtocolVersion(e) {
          let t = e.headers.get("mcp-protocol-version")
          if (null !== t && !this._supportedProtocolVersions.includes(t)) {
            let e = `Bad Request: Unsupported protocol version: ${t} (supported versions: ${this._supportedProtocolVersions.join(", ")})`
            return (this.onerror?.(Error(e)), this.createJsonErrorResponse(400, -32e3, e))
          }
        }
        async close() {
          if (!this._closed) {
            for (let { cleanup: e } of ((this._closed = !0), this._streamMapping.values())) e()
            ;(this._streamMapping.clear(), this._requestResponseMap.clear(), this.onclose?.())
          }
        }
        closeSSEStream(e) {
          let t = this._requestToStreamMapping.get(e)
          if (!t) return
          let r = this._streamMapping.get(t)
          r && r.cleanup()
        }
        closeStandaloneSSEStream() {
          let e = this._streamMapping.get(this._standaloneSseStreamId)
          e && e.cleanup()
        }
        async send(e, t) {
          let r = t?.relatedRequestId
          if ((((0, a.Q)(e) || (0, a.J)(e)) && (r = e.id), void 0 === r)) {
            let t
            if ((0, a.Q)(e) || (0, a.J)(e))
              throw Error("Cannot send a response on a standalone SSE stream unless resuming a previous client request")
            this._eventStore && (t = await this._eventStore.storeEvent(this._standaloneSseStreamId, e))
            let r = this._streamMapping.get(this._standaloneSseStreamId)
            if (void 0 === r) return
            r.controller &&
              r.encoder &&
              (void 0 === t || !r.replayedEventIds?.has(t)) &&
              this.writeSSEEvent(r.controller, r.encoder, e, t)
            return
          }
          let o = this._requestToStreamMapping.get(r)
          if (!o) throw Error(`No connection established for request ID: ${String(r)}`)
          let s = this._streamMapping.get(o)
          if (!this._enableJsonResponse) {
            let t
            ;(this._eventStore && ((t = await this._eventStore.storeEvent(o, e)), (s = this._streamMapping.get(o))),
              s?.controller &&
                s?.encoder &&
                (void 0 === t || !s.replayedEventIds?.has(t)) &&
                this.writeSSEEvent(s.controller, s.encoder, e, t))
          }
          if ((0, a.Q)(e) || (0, a.J)(e)) {
            this._requestResponseMap.set(r, e)
            let t = [...this._requestToStreamMapping.entries()].filter(([e, t]) => t === o).map(([e]) => e)
            if (t.every((e) => this._requestResponseMap.has(e))) {
              if (!s) {
                if (this._enableJsonResponse) throw Error(`No connection established for request ID: ${String(r)}`)
                if (!this._eventStore) {
                  for (let e of (this.onerror?.(
                    Error(
                      `Response for request ID ${String(r)} is undeliverable: per-request stream is disconnected and no eventStore is configured`,
                    ),
                  ),
                  t))
                    (this._requestResponseMap.delete(e), this._requestToStreamMapping.delete(e))
                  return
                }
                for (let e of t) (this._requestResponseMap.delete(e), this._requestToStreamMapping.delete(e))
                return
              }
              if (this._enableJsonResponse && s.resolveJson) {
                let e = { "Content-Type": "application/json" }
                void 0 !== this.sessionId && (e["mcp-session-id"] = this.sessionId)
                let r = t.map((e) => this._requestResponseMap.get(e))
                ;(1 === r.length
                  ? s.resolveJson(Response.json(r[0], { status: 200, headers: e }))
                  : s.resolveJson(Response.json(r, { status: 200, headers: e })),
                  s.cleanup())
              } else s.cleanup()
              for (let e of t) (this._requestResponseMap.delete(e), this._requestToStreamMapping.delete(e))
            }
          }
        }
      }
      r.d(t, { Ex: () => a.d, aA: () => s, bd: () => a.ut, gq: () => o.r, qu: () => a.mt })
    },
    78502(e, t, r) {
      let o, a
      var s = r(94659),
        n = r(549)
      let i = Symbol.for("mcp.completable")
      function l(e) {
        return !!e && "object" == typeof e && i in e
      }
      function c(e, t) {
        return { method: e.method, params: { ...e.params, _meta: { ...e.params?._meta, [s.Lt]: t } } }
      }
      let u = new Set([
        "notifications/tools/list_changed",
        "notifications/prompts/list_changed",
        "notifications/resources/list_changed",
        "notifications/resources/updated",
      ])
      var d = class {
        _subs = new Map()
        _serverCapabilities
        _serverInfo
        constructor(e = 1024, t, r) {
          ;((this._maxSubscriptions = e), (this._serverCapabilities = t), (this._serverInfo = r))
        }
        setServerCapabilities(e, t) {
          ;((this._serverCapabilities = e), void 0 !== t && (this._serverInfo = t))
        }
        has(e) {
          return this._subs.has(e)
        }
        serve(e) {
          var t
          let r, o, a
          if (void 0 === this._serverCapabilities)
            throw Error(
              "StdioListenRouter.serve() called before setServerCapabilities(); refusing to honor a filter without capabilities",
            )
          if (this._subs.size >= this._maxSubscriptions)
            return { jsonrpc: "2.0", id: e.id, error: { code: -32603, message: "Subscription limit reached" } }
          let n = (r = (0, s.ct)(s.st).validateRequest("subscriptions/listen", e)).ok
            ? r.value.params?.notifications
            : void 0
          if (void 0 === n)
            return {
              jsonrpc: "2.0",
              id: e.id,
              error: {
                code: -32602,
                message: "Invalid params: 'notifications' is required and must be a valid SubscriptionFilter",
              },
            }
          let i =
            ((t = this._serverCapabilities),
            (o = {}),
            (a = (e) => void 0 === t || !0 === e),
            !0 === n.toolsListChanged && a(t?.tools?.listChanged) && (o.toolsListChanged = !0),
            !0 === n.promptsListChanged && a(t?.prompts?.listChanged) && (o.promptsListChanged = !0),
            !0 === n.resourcesListChanged && a(t?.resources?.listChanged) && (o.resourcesListChanged = !0),
            void 0 !== n.resourceSubscriptions &&
              n.resourceSubscriptions.length > 0 &&
              a(t?.resources?.subscribe) &&
              (o.resourceSubscriptions = [...n.resourceSubscriptions]),
            o)
          return (
            this._subs.set(e.id, i),
            c({ method: "notifications/subscriptions/acknowledged", params: { notifications: i } }, e.id)
          )
        }
        cancel(e) {
          return this._subs.delete(e)
        }
        routeOutbound(e) {
          if (!u.has(e.method)) return "passthrough"
          let t = e.params?.uri,
            r = (function (e, t) {
              switch (e) {
                case "notifications/tools/list_changed":
                  return { kind: "tools_list_changed" }
                case "notifications/prompts/list_changed":
                  return { kind: "prompts_list_changed" }
                case "notifications/resources/list_changed":
                  return { kind: "resources_list_changed" }
                default:
                  return { kind: "resource_updated", uri: t ?? "" }
              }
            })(e.method, "string" == typeof t ? t : void 0),
            o = []
          for (let [t, a] of this._subs)
            (function (e, t) {
              switch (t.kind) {
                case "tools_list_changed":
                  return !0 === e.toolsListChanged
                case "prompts_list_changed":
                  return !0 === e.promptsListChanged
                case "resources_list_changed":
                  return !0 === e.resourcesListChanged
                case "resource_updated":
                  return void 0 !== e.resourceSubscriptions && e.resourceSubscriptions.includes(t.uri)
              }
            })(a, r) && o.push(c({ method: e.method, params: e.params ?? {} }, t))
          return o
        }
        teardownAll() {
          let e = []
          for (let t of this._subs.keys())
            e.push({
              jsonrpc: "2.0",
              id: t,
              result: {
                resultType: "complete",
                _meta: { [s.Lt]: t, ...(void 0 !== this._serverInfo && { [s.It]: this._serverInfo }) },
              },
            })
          return (this._subs.clear(), e)
        }
      }
      function p(e) {
        return e.replaceAll(/[\\"]/g, String.raw`\$&`).replaceAll(/[^\u0020-\u007E]/g, " ")
      }
      function h(e, t, r, o) {
        let a = `Bearer error="${p(e)}", error_description="${p(t)}"`
        return (r.length > 0 && (a += `, scope="${p(r.join(" "))}"`), o && (a += `, resource_metadata="${p(o)}"`), a)
      }
      function m(e, t, r) {
        if (null === r || "object" != typeof r || "string" != typeof r.method)
          throw new s.ut(
            s.mt.InternalError,
            `Handler for ${e} returned an invalid input request '${t}': each inputRequests entry must be an embedded elicitation/create, sampling/createMessage, or roots/list request`,
          )
        let o = (0, s.Ht)(r)
        if (void 0 === o)
          throw new s.ut(
            s.mt.InternalError,
            `Handler for ${e} returned an input request '${t}' of kind '${r.method}', which is not an embedded request the 2026-07-28 revision defines`,
          )
        return { embedded: r, required: o }
      }
      function f(e, t) {
        if ("tools/call" === e) return { content: [{ type: "text", text: t }], isError: !0 }
        throw new s.ut(s.mt.InternalError, t)
      }
      var g = class {
        constructor(e) {
          this._host = e
        }
        async fulfill(e, t, r, o, a) {
          let { maxRounds: n, roundTimeoutMs: i } = this._host,
            l = o.mcpReq.signal,
            c = a,
            u = 0
          for (;;) {
            let a
            if ((u += 1) > n) return f(e, (0, s.w)(e, n))
            let d = c.inputRequests,
              p = null != d && Object.keys(d).length > 0,
              h = "string" == typeof c.requestState ? c.requestState : void 0
            if (!p && void 0 === h)
              throw new s.ut(
                s.mt.InternalError,
                `Handler for ${e} returned an input-required result with neither inputRequests nor requestState (every InputRequiredResult must include at least one of the two)`,
              )
            if (p) {
              let t = this._host.resolvedClientCapabilities(o),
                r = []
              for (let [o, a] of Object.entries(d)) {
                let { embedded: n, required: i } = m(e, o, a)
                if ("roots/list" !== n.method && void 0 === n.params)
                  throw new s.ut(
                    s.mt.InternalError,
                    `Handler for ${e} returned an input request '${o}' of kind '${n.method}' without params`,
                  )
                if (void 0 !== (0, s.Vt)(i, t))
                  return f(
                    e,
                    `Cannot request input '${o}' (${n.method}): the client on this 2025-era connection did not declare the required capability${void 0 === t ? " (no client capabilities are available on this connection \u2014 per-request legacy serving cannot receive server-to-client requests)" : ""}`,
                  )
                r.push([o, n])
              }
              let n = (0, s.T)(l)
              try {
                let e = {
                    relatedRequestId: o.mcpReq.id,
                    timeout: i,
                    resetTimeoutOnProgress: !0,
                    onprogress: () => {},
                    signal: n.signal,
                  },
                  t = await Promise.all(
                    r.map(async ([t, r]) => {
                      try {
                        return [t, await this._dispatchLeg(r, e)]
                      } catch (e) {
                        throw (n.abort(e), e)
                      }
                    }),
                  )
                a = Object.fromEntries(t)
              } catch (t) {
                if (l.aborted) throw t
                return f(e, `Fulfilling input required by '${e}' failed: ${t instanceof Error ? t.message : String(t)}`)
              } finally {
                n.dispose()
              }
            } else await (0, s.E)(250, l)
            let g = {
              ...o,
              mcpReq: { ...o.mcpReq, inputResponses: a, droppedInputResponseKeys: void 0, requestState: (0, s.v)(h) },
            }
            if (void 0 !== h) {
              let t = await this._host.verifyRequestState(h, g, e)
              void 0 !== t && (g = (0, s.b)(g, t))
            }
            let y = await t(r, g)
            if (!(0, s.q)(y)) return y
            c = y
          }
        }
        async _dispatchLeg(e, t) {
          switch (e.method) {
            case "elicitation/create": {
              let r = e.params
              return (
                "url" === r.mode &&
                  void 0 === r.elicitationId &&
                  (r = {
                    ...r,
                    elicitationId: (function () {
                      let e = globalThis.crypto
                      if (e?.randomUUID !== void 0) return e.randomUUID()
                      let t = new Uint8Array(16)
                      ;(e.getRandomValues(t), (t[6] = (15 & t[6]) | 64), (t[8] = (63 & t[8]) | 128))
                      let r = [...t].map((e) => e.toString(16).padStart(2, "0")).join("")
                      return `${r.slice(0, 8)}-${r.slice(8, 12)}-${r.slice(12, 16)}-${r.slice(16, 20)}-${r.slice(20)}`
                    })(),
                  }),
                await this._host.sendElicitation(r, t)
              )
            }
            case "sampling/createMessage":
              return await this._host.sendSampling(e.params, t)
            case "roots/list":
              return await this._host.listRoots(e.params, t)
          }
        }
      }
      let y = new Set(["tools/call", "prompts/get", "resources/read"])
      var v = class extends s.g {
          _clientCapabilities
          _clientVersion
          static {
            ;((o = (e, t) => {
              let r = t.filter((t) => !e._supportedProtocolVersions.includes(t))
              ;(r.length > 0 && (e._supportedProtocolVersions = [...e._supportedProtocolVersions, ...r]),
                e.setRequestHandler("server/discover", () => e._ondiscover()))
            }),
              (a = (e) => e._serverInfo))
          }
          _capabilities
          _instructions
          _jsonSchemaValidator
          _cacheHints
          _requestStateVerify
          _inputRequiredServing
          _legacyShim
          _legacyInputRequiredShim() {
            return (this._legacyShim ??= new g({
              maxRounds: this._inputRequiredServing.maxRounds,
              roundTimeoutMs: this._inputRequiredServing.roundTimeoutMs,
              resolvedClientCapabilities: (e) => this._inputRequestCapabilityView(e),
              verifyRequestState: (e, t, r) => this._verifyRequestState(e, t, r),
              sendElicitation: (e, t) => this._sendElicitationLeg(e, t, { validateAcceptedContent: !1 }),
              sendSampling: (e, t) => this.createMessage(e, t),
              listRoots: (e, t) => this.listRoots(e, t),
            }))
          }
          oninitialized
          constructor(e, t) {
            if (
              (super(t),
              (this._serverInfo = e),
              (this._capabilities = t?.capabilities ? { ...t.capabilities } : {}),
              (this._instructions = t?.instructions),
              (this._jsonSchemaValidator = t?.jsonSchemaValidator ?? new n.f()),
              (this._requestStateVerify = t?.requestState?.verify),
              (this._inputRequiredServing = (function (e) {
                if (e?.maxRounds !== void 0 && (!Number.isInteger(e.maxRounds) || e.maxRounds < 1))
                  throw RangeError(`inputRequired.maxRounds must be a positive integer (got ${e.maxRounds})`)
                if (e?.roundTimeoutMs !== void 0 && (!Number.isFinite(e.roundTimeoutMs) || e.roundTimeoutMs <= 0))
                  throw RangeError(`inputRequired.roundTimeoutMs must be a positive number (got ${e.roundTimeoutMs})`)
                return {
                  maxRounds: e?.maxRounds ?? 8,
                  roundTimeoutMs: e?.roundTimeoutMs ?? 6e5,
                  legacyShim: e?.legacyShim ?? !0,
                }
              })(t?.inputRequired)),
              t?.cacheHints !== void 0)
            ) {
              for (let [e, r] of Object.entries(t.cacheHints)) void 0 !== r && (0, s.ht)(r, `cacheHints['${e}']`)
              this._cacheHints = t.cacheHints
            }
            ;(this.setRequestHandler("initialize", (e) => this._oninitialize(e)),
              this.setNotificationHandler("notifications/initialized", () => this.oninitialized?.()),
              (0, s.xt)(this._supportedProtocolVersions).length > 0 &&
                this.setRequestHandler("server/discover", () => this._ondiscover()),
              this._capabilities.logging && this._registerLoggingHandler())
          }
          async connect(e) {
            if (void 0 !== this.transport)
              throw new s.Kt(
                s.qt.AlreadyConnected,
                "Use a separate Server instance per connection: this instance is already connected to a transport. To connect it to a new transport, call close() first.",
              )
            await super.connect(e)
          }
          _registerLoggingHandler() {
            this.setRequestHandler("logging/setLevel", async (e, t) => {
              let r = t.sessionId || t.http?.req?.headers.get("mcp-session-id") || void 0,
                { level: o } = e.params,
                a = (0, s.N)(s.nt, o)
              return (a.success && this._loggingLevels.set(r, a.data), {})
            })
          }
          buildContext(e, t) {
            let r = e.http || t?.request || t?.closeSSEStream || t?.closeStandaloneSSEStream
            return {
              ...e,
              mcpReq: {
                ...e.mcpReq,
                log: (t, r, o) => {
                  let a
                  if (!this._capabilities.logging) return Promise.resolve()
                  if (this._servedModernEra()) {
                    if (void 0 === (a = e.mcpReq.envelope?.[s.jt])) return Promise.resolve()
                  } else a = this._loggingLevels.get(e.sessionId) ?? this._loggingLevels.get(void 0)
                  return void 0 !== a && this.LOG_LEVEL_SEVERITY.get(t) < this.LOG_LEVEL_SEVERITY.get(a)
                    ? Promise.resolve()
                    : e.mcpReq.notify({ method: "notifications/message", params: { level: t, data: r, logger: o } })
                },
                elicitInput: (e, t) => this.elicitInput(e, t),
                requestSampling: (e, t) => this.createMessage(e, t),
              },
              http: r
                ? {
                    ...e.http,
                    req: t?.request,
                    closeSSE: t?.closeSSEStream,
                    closeStandaloneSSE: t?.closeStandaloneSSEStream,
                  }
                : void 0,
            }
          }
          _loggingLevels = new Map()
          LOG_LEVEL_SEVERITY = new Map(s.nt.options.map((e, t) => [e, t]))
          isMessageIgnored = (e, t) => {
            let r = this._loggingLevels.get(t)
            return !!r && this.LOG_LEVEL_SEVERITY.get(e) < this.LOG_LEVEL_SEVERITY.get(r)
          }
          registerCapabilities(e) {
            if (this.transport)
              throw new s.Kt(s.qt.AlreadyConnected, "Cannot register capabilities after connecting to transport")
            let t = !!this._capabilities.logging
            ;((this._capabilities = (0, s._)(this._capabilities, e)),
              !t && this._capabilities.logging && this._registerLoggingHandler())
          }
          _wrapHandler(e, t) {
            if ("tools/call" !== e) {
              let r = this._cacheHints?.[e],
                o = y.has(e)
              return void 0 !== r || o
                ? async (a, n) => {
                    let i = o ? await this._invokeInputRequiredCapableHandler(e, t, a, n) : await t(a, n)
                    if ((0, s.q)(i)) {
                      if (!o)
                        throw new s.ut(
                          s.mt.InternalError,
                          `Handler for ${e} returned an input-required result, but only tools/call, prompts/get and resources/read support input_required (protocol revision 2026-07-28)`,
                        )
                      return i
                    }
                    return void 0 === r ? i : (0, s.gt)(i, r)
                  }
                : async (r, o) => {
                    let a = await t(r, o)
                    if ((0, s.q)(a))
                      throw new s.ut(
                        s.mt.InternalError,
                        `Handler for ${e} returned an input-required result, but only tools/call, prompts/get and resources/read support input_required (protocol revision 2026-07-28)`,
                      )
                    return a
                  }
            }
            return async (e, r) => {
              let o = (0, s.ct)(this._negotiatedProtocolVersion),
                a = o.validateRequest("tools/call", e)
              if (!a.ok)
                throw new s.ut(
                  "not-in-era" === a.reason ? s.mt.InternalError : s.mt.InvalidParams,
                  "not-in-era" === a.reason
                    ? "No wire schema for tools/call in the resolved era"
                    : `Invalid tools/call request: ${a.message}`,
                )
              let n = await this._invokeInputRequiredCapableHandler("tools/call", t, e, r)
              if ((0, s.q)(n)) return n
              let i = (0, s._t)(n),
                l = o.validateResult("tools/call", i)
              if (!l.ok)
                throw new s.ut(
                  "not-in-era" === l.reason ? s.mt.InternalError : s.mt.InvalidParams,
                  "not-in-era" === l.reason
                    ? "No wire schema for tools/call in the resolved era"
                    : `Invalid tools/call result: ${l.message}`,
                )
              return l.value
            }
          }
          _servedModernEra() {
            return void 0 !== this._negotiatedProtocolVersion && (0, s.yt)(this._negotiatedProtocolVersion)
          }
          async _invokeInputRequiredCapableHandler(e, t, r, o) {
            let a,
              n = this._servedModernEra(),
              i = o.mcpReq.requestState()
            if (void 0 !== i && "string" != typeof i)
              throw new s.ut(s.mt.InvalidParams, "Invalid or expired requestState", { reason: "invalid_request_state" })
            let l = o
            if ("string" == typeof i) {
              let t = await this._verifyRequestState(i, o, e)
              void 0 !== t && (l = (0, s.b)(o, t))
            }
            try {
              a = await t(r, l)
            } catch (e) {
              if (e instanceof s.ut && e.code === s.mt.UrlElicitationRequired) {
                if (!n) throw e
                throw new s.ut(
                  s.mt.InternalError,
                  `URL elicitation cannot be signalled by throwing UrlElicitationRequiredError on protocol revision ${this._negotiatedProtocolVersion}: return inputRequired({ inputRequests: { \u{2026}: inputRequired.elicitUrl(...) } }) from the handler instead. The urlElicitationRequired error (-32042) of earlier revisions is not available on this revision.`,
                )
              }
              throw e
            }
            if (!(0, s.q)(a)) return a
            if (!n) {
              if (!this._inputRequiredServing.legacyShim)
                throw new s.ut(
                  s.mt.InternalError,
                  `Handler for ${e} returned an input-required result, but this request is served on protocol revision ${this._negotiatedProtocolVersion ?? s.At}, which has no input_required vocabulary`,
                )
              return await this._legacyInputRequiredShim().fulfill(e, t, r, l, a)
            }
            let c = a.inputRequests,
              u = null != c && Object.keys(c).length > 0,
              d = "string" == typeof a.requestState
            if (!u && !d)
              throw new s.ut(
                s.mt.InternalError,
                `Handler for ${e} returned an input-required result with neither inputRequests nor requestState (every InputRequiredResult must include at least one of the two)`,
              )
            if (u) {
              let t = this._inputRequestCapabilityView(o)
              for (let [r, o] of Object.entries(c)) {
                let { embedded: a, required: n } = m(e, r, o),
                  i = (0, s.Vt)(n, t)
                if (void 0 !== i)
                  throw new s.lt(
                    { requiredCapabilities: i },
                    `Cannot request input '${r}' (${a.method}): the request's client capabilities do not declare the required capability`,
                  )
              }
            }
            return a
          }
          async _verifyRequestState(e, t, r) {
            if (void 0 !== this._requestStateVerify)
              try {
                return await this._requestStateVerify(e, t)
              } catch (e) {
                throw (
                  this.onerror?.(
                    Error(`requestState verification rejected ${r}: ${e instanceof Error ? e.message : String(e)}`),
                  ),
                  new s.ut(s.mt.InvalidParams, "Invalid or expired requestState", { reason: "invalid_request_state" })
                )
              }
          }
          _inputRequestCapabilityView(e) {
            return this._servedModernEra() ? e.mcpReq.envelope?.[s.Ct] : this._clientCapabilities
          }
          _assertPushApiInServedEra(e) {
            if (this._servedModernEra())
              throw new s.Kt(
                s.qt.MethodNotSupportedByProtocolVersion,
                `Server-to-client requests are not available on protocol revision ${this._negotiatedProtocolVersion}: '${e}' cannot be sent while serving a request on that revision. Return inputRequired({ ... }) from the handler instead \u{2014} the client fulfils the embedded requests and retries the original request (multi round-trip requests).`,
                { method: e, era: "2026-07-28" },
              )
          }
          assertCapabilityForMethod(e) {
            switch (e) {
              case "sampling/createMessage":
                if (!this._clientCapabilities?.sampling)
                  throw new s.Kt(s.qt.CapabilityNotSupported, `Client does not support sampling (required for ${e})`)
                break
              case "elicitation/create":
                if (!this._clientCapabilities?.elicitation)
                  throw new s.Kt(s.qt.CapabilityNotSupported, `Client does not support elicitation (required for ${e})`)
                break
              case "roots/list":
                if (!this._clientCapabilities?.roots)
                  throw new s.Kt(
                    s.qt.CapabilityNotSupported,
                    `Client does not support listing roots (required for ${e})`,
                  )
            }
          }
          assertNotificationCapability(e) {
            switch (e) {
              case "notifications/message":
                if (!this._capabilities.logging)
                  throw new s.Kt(s.qt.CapabilityNotSupported, `Server does not support logging (required for ${e})`)
                break
              case "notifications/resources/updated":
              case "notifications/resources/list_changed":
                if (!this._capabilities.resources)
                  throw new s.Kt(
                    s.qt.CapabilityNotSupported,
                    `Server does not support notifying about resources (required for ${e})`,
                  )
                break
              case "notifications/tools/list_changed":
                if (!this._capabilities.tools)
                  throw new s.Kt(
                    s.qt.CapabilityNotSupported,
                    `Server does not support notifying of tool list changes (required for ${e})`,
                  )
                break
              case "notifications/prompts/list_changed":
                if (!this._capabilities.prompts)
                  throw new s.Kt(
                    s.qt.CapabilityNotSupported,
                    `Server does not support notifying of prompt list changes (required for ${e})`,
                  )
                break
              case "notifications/elicitation/complete":
                if (!this._clientCapabilities?.elicitation?.url)
                  throw new s.Kt(
                    s.qt.CapabilityNotSupported,
                    `Client does not support URL elicitation (required for ${e})`,
                  )
            }
          }
          assertRequestHandlerCapability(e) {
            switch (e) {
              case "completion/complete":
                if (!this._capabilities.completions)
                  throw new s.Kt(s.qt.CapabilityNotSupported, `Server does not support completions (required for ${e})`)
                break
              case "logging/setLevel":
                if (!this._capabilities.logging)
                  throw new s.Kt(s.qt.CapabilityNotSupported, `Server does not support logging (required for ${e})`)
                break
              case "prompts/get":
              case "prompts/list":
                if (!this._capabilities.prompts)
                  throw new s.Kt(s.qt.CapabilityNotSupported, `Server does not support prompts (required for ${e})`)
                break
              case "resources/list":
              case "resources/templates/list":
              case "resources/read":
                if (!this._capabilities.resources)
                  throw new s.Kt(s.qt.CapabilityNotSupported, `Server does not support resources (required for ${e})`)
                break
              case "tools/call":
              case "tools/list":
                if (!this._capabilities.tools)
                  throw new s.Kt(s.qt.CapabilityNotSupported, `Server does not support tools (required for ${e})`)
            }
          }
          async _oninitialize(e) {
            let t = e.params.protocolVersion
            ;((this._clientCapabilities = e.params.capabilities), (this._clientVersion = e.params.clientInfo))
            let r = (0, s.bt)(this._supportedProtocolVersions),
              o = r.includes(t) ? t : (r[0] ?? s.At)
            return (
              (this._negotiatedProtocolVersion = o),
              this.transport?.setProtocolVersion?.(o),
              {
                protocolVersion: o,
                capabilities: this.getCapabilities(),
                serverInfo: this._serverInfo,
                ...(this._instructions && { instructions: this._instructions }),
              }
            )
          }
          _ondiscover() {
            return {
              supportedVersions: (0, s.xt)(this._supportedProtocolVersions),
              capabilities: { ...this.getCapabilities() },
              ...(this._instructions && { instructions: this._instructions }),
            }
          }
          _outboundServerInfo() {
            return this._serverInfo
          }
          getClientCapabilities() {
            return this._clientCapabilities
          }
          getClientVersion() {
            return this._clientVersion
          }
          getNegotiatedProtocolVersion() {
            return this._negotiatedProtocolVersion
          }
          projectCallToolResult(e, t) {
            return this._wireCodec().projectCallToolResult(e, t)
          }
          getCapabilities() {
            return this._capabilities
          }
          async ping() {
            return (this._assertPushApiInServedEra("ping"), this.request({ method: "ping" }))
          }
          async createMessage(e, t) {
            if (
              (this._assertPushApiInServedEra("sampling/createMessage"),
              (e.tools || e.toolChoice) && !this._clientCapabilities?.sampling?.tools)
            )
              throw new s.Kt(s.qt.CapabilityNotSupported, "Client does not support sampling tools capability.")
            if (e.messages.length > 0) {
              let t = e.messages.at(-1),
                r = Array.isArray(t.content) ? t.content : [t.content],
                o = r.some((e) => "tool_result" === e.type),
                a = e.messages.length > 1 ? e.messages.at(-2) : void 0,
                n = a ? (Array.isArray(a.content) ? a.content : [a.content]) : [],
                i = n.some((e) => "tool_use" === e.type)
              if (o) {
                if (r.some((e) => "tool_result" !== e.type))
                  throw new s.ut(
                    s.mt.InvalidParams,
                    "The last message must contain only tool_result content if any is present",
                  )
                if (!i)
                  throw new s.ut(
                    s.mt.InvalidParams,
                    "tool_result blocks are not matching any tool_use from the previous message",
                  )
              }
              if (i) {
                let e = new Set(n.filter((e) => "tool_use" === e.type).map((e) => e.id)),
                  t = new Set(r.filter((e) => "tool_result" === e.type).map((e) => e.toolUseId))
                if (e.size !== t.size || ![...e].every((e) => t.has(e)))
                  throw new s.ut(
                    s.mt.InvalidParams,
                    "ids of tool_result blocks and tool_use blocks from previous message do not match",
                  )
              }
            }
            let r = !!(e.tools || e.toolChoice),
              o = await this.request({ method: "sampling/createMessage", params: e }, t),
              a = this._wireCodec().samplingResultVariant(r, o)
            if (!a.ok)
              throw new s.Kt(
                s.qt.InvalidResult,
                `Invalid sampling/createMessage result: ${"invalid" === a.reason ? a.message : a.reason}`,
              )
            return a.value
          }
          async elicitInput(e, t) {
            switch ((this._assertPushApiInServedEra("elicitation/create"), e.mode ?? "form")) {
              case "url":
                if (!this._clientCapabilities?.elicitation?.url)
                  throw new s.Kt(s.qt.CapabilityNotSupported, "Client does not support url elicitation.")
                break
              case "form":
                if (!this._clientCapabilities?.elicitation?.form)
                  throw new s.Kt(s.qt.CapabilityNotSupported, "Client does not support form elicitation.")
            }
            return this._sendElicitationLeg(e, t)
          }
          async _sendElicitationLeg(e, t, r) {
            let o = e.mode ?? "form",
              a = r?.validateAcceptedContent ?? !0
            switch (o) {
              case "url":
                return this.request({ method: "elicitation/create", params: e }, t)
              case "form": {
                let r = "form" === e.mode ? e : { ...e, mode: "form" },
                  o = await this.request({ method: "elicitation/create", params: r }, t)
                if (a && "accept" === o.action && o.content && r.requestedSchema)
                  try {
                    let e = this._jsonSchemaValidator.getValidator(r.requestedSchema)(o.content)
                    if (!e.valid)
                      throw new s.ut(
                        s.mt.InvalidParams,
                        `Elicitation response content does not match requested schema: ${e.errorMessage}`,
                      )
                  } catch (e) {
                    if (e instanceof s.ut) throw e
                    throw new s.ut(
                      s.mt.InternalError,
                      `Error validating elicitation response: ${e instanceof Error ? e.message : String(e)}`,
                    )
                  }
                return o
              }
            }
          }
          createElicitationCompletionNotifier(e, t) {
            if (!this._clientCapabilities?.elicitation?.url)
              throw new s.Kt(
                s.qt.CapabilityNotSupported,
                "Client does not support URL elicitation (required for notifications/elicitation/complete)",
              )
            return () =>
              this.notification({ method: "notifications/elicitation/complete", params: { elicitationId: e } }, t)
          }
          async listRoots(e, t) {
            return (this._assertPushApiInServedEra("roots/list"), this.request({ method: "roots/list", params: e }, t))
          }
          async sendLoggingMessage(e, t) {
            if (this._capabilities.logging && !this.isMessageIgnored(e.level, t))
              return this.notification({ method: "notifications/message", params: e })
          }
          async sendResourceUpdated(e) {
            return this.notification({ method: "notifications/resources/updated", params: e })
          }
          async sendResourceListChanged() {
            return this.notification({ method: "notifications/resources/list_changed" })
          }
          async sendToolListChanged() {
            return this.notification({ method: "notifications/tools/list_changed" })
          }
          async sendPromptListChanged() {
            return this.notification({ method: "notifications/prompts/list_changed" })
          }
        },
        _ = class {
          server
          _maxToolInputElements
          _registeredResources = {}
          _registeredResourceTemplates = {}
          _registeredTools = {}
          _registeredPrompts = {}
          _toolInputSchemaJson = {}
          toolInputSchemaJson(e) {
            let t = this._registeredTools[e]
            if (void 0 !== t && t.enabled) {
              if (Object.hasOwn(this._toolInputSchemaJson, e)) return this._toolInputSchemaJson[e]
              if (void 0 === t.inputSchema) return b
              try {
                let r = (0, s.j)(t.inputSchema, "input")
                return ((this._toolInputSchemaJson[e] = r), r)
              } catch {
                return
              }
            }
          }
          constructor(e, t) {
            ;((this.server = new v(e, t)),
              (this._maxToolInputElements = (function (e) {
                if (void 0 !== e && 1 / 0 !== e) {
                  if ("number" != typeof e || Number.isNaN(e) || e < 1)
                    throw RangeError(
                      `maxToolInputElements must be a number of at least 1, or Infinity, got ${String(e)}`,
                    )
                  return e
                }
              })(t?.maxToolInputElements)),
              t?.capabilities?.tools && this.setToolRequestHandlers(),
              t?.capabilities?.resources && this.setResourceRequestHandlers(),
              t?.capabilities?.prompts && this.setPromptRequestHandlers())
          }
          async connect(e) {
            return (
              "object" == typeof e &&
                null !== e &&
                "setScopeChallengeResolver" in e &&
                "function" == typeof e.setScopeChallengeResolver &&
                e.setScopeChallengeResolver((e) => this.resolveScopeChallenge(e)),
              await this.server.connect(e)
            )
          }
          async close() {
            await this.server.close()
          }
          resolveScopeChallenge = (e) => {
            switch (e.request.method) {
              case "tools/call": {
                let t = e.request.params?.name
                if ("string" != typeof t) return
                let r = this._registeredTools[t]
                if (void 0 === r || !r.enabled) return
                return r.scopeChallenge?.(e)
              }
              case "resources/read": {
                let t,
                  r = e.request.params?.uri
                if ("string" != typeof r) return
                try {
                  t = new URL(r)
                } catch {
                  return
                }
                let o = this._registeredResources[t.toString()]
                if (void 0 !== o) return o.enabled ? o.scopeChallenge?.(e) : void 0
                for (let r of Object.values(this._registeredResourceTemplates))
                  if (r.resourceTemplate.uriTemplate.match(t.toString()))
                    return r.enabled ? r.scopeChallenge?.(e) : void 0
                return
              }
              case "prompts/get": {
                let t = e.request.params?.name
                if ("string" != typeof t) return
                let r = this._registeredPrompts[t]
                if (void 0 === r || !r.enabled) return
                return r.scopeChallenge?.(e)
              }
              default:
                return
            }
          }
          _toolHandlersInitialized = !1
          setToolRequestHandlers() {
            this._toolHandlersInitialized ||
              (this.server.assertCanSetRequestHandler("tools/list"),
              this.server.assertCanSetRequestHandler("tools/call"),
              this.server.registerCapabilities({
                tools: { listChanged: this.server.getCapabilities().tools?.listChanged ?? !0 },
              }),
              this.server.setRequestHandler("tools/list", () => ({
                tools: Object.entries(this._registeredTools)
                  .filter(([, e]) => e.enabled)
                  .map(([e, t]) => {
                    var r, o
                    let a,
                      n,
                      i = {
                        name: e,
                        title: t.title,
                        description: t.description,
                        inputSchema: t.inputSchema
                          ? ((r = e),
                            (o = t.inputSchema),
                            (a = (0, s.j)(o, "input")),
                            (n = (0, s.B)(a)).valid ||
                              console.warn(
                                `[mcp-sdk] tool '${r}' carries an invalid x-mcp-header declaration and will be excluded by conforming Streamable HTTP clients: ${n.reason}`,
                              ),
                            a)
                          : b,
                        annotations: t.annotations,
                        icons: t.icons,
                        execution: t.execution,
                        _meta: t._meta,
                      }
                    return (t.outputSchema && (i.outputSchema = (0, s.j)(t.outputSchema, "output")), i)
                  }),
              })),
              this.server.setRequestHandler("tools/call", async (e, t) => {
                let r = this._registeredTools[e.params.name]
                if (!r) throw new s.ut(s.mt.InvalidParams, `Tool ${e.params.name} not found`)
                if (!r.enabled) throw new s.ut(s.mt.InvalidParams, `Tool ${e.params.name} disabled`)
                try {
                  let o = await this.validateToolInput(r, e.params.arguments, e.params.name),
                    a = await this.executeToolHandler(r, o, t)
                  if ((await this.validateToolOutput(r, a, e.params.name), (0, s.q)(a))) return a
                  return this.server.projectCallToolResult(a, r.outputSchemaJson)
                } catch (e) {
                  if (e instanceof s.ut && e.code === s.mt.UrlElicitationRequired) throw e
                  return this.createToolError(e instanceof Error ? e.message : String(e))
                }
              }),
              (this._toolHandlersInitialized = !0))
          }
          createToolError(e) {
            return { content: [{ type: "text", text: e }], isError: !0 }
          }
          async validateToolInput(e, t, r) {
            if (
              void 0 !== this._maxToolInputElements &&
              (function (e, t) {
                let r = 0,
                  o = [e]
                for (; o.length > 0;) {
                  let e = o.pop()
                  if (null !== e && "object" == typeof e)
                    if (Array.isArray(e))
                      for (let a of e) {
                        if (++r > t) return r
                        null !== a && "object" == typeof a && o.push(a)
                      }
                    else
                      for (let a in e) {
                        if (!Object.prototype.hasOwnProperty.call(e, a)) continue
                        if (++r > t) return r
                        let s = e[a]
                        null !== s && "object" == typeof s && o.push(s)
                      }
                }
                return r
              })(t, this._maxToolInputElements) > this._maxToolInputElements
            )
              throw new s.ut(
                s.mt.InvalidParams,
                `Invalid arguments for tool ${r}: arguments contain more than the maximum of ${this._maxToolInputElements} elements`,
              )
            if (!e.inputSchema) return
            let o = await (0, s.M)(e.inputSchema, t ?? {})
            if (!o.success)
              throw new s.ut(s.mt.InvalidParams, `Input validation error: Invalid arguments for tool ${r}: ${o.error}`)
            return o.data
          }
          async validateToolOutput(e, t, r) {
            if (!e.outputSchema || (0, s.q)(t) || t.isError) return
            if (void 0 === t.structuredContent)
              throw new s.ut(
                s.mt.InvalidParams,
                `Output validation error: Tool ${r} has an output schema but no structured content was provided`,
              )
            let o = await (0, s.M)(e.outputSchema, t.structuredContent)
            if (!o.success)
              throw new s.ut(
                s.mt.InvalidParams,
                `Output validation error: Invalid structured content for tool ${r}: ${o.error}`,
              )
          }
          async executeToolHandler(e, t, r) {
            return e.executor(t, r)
          }
          _completionHandlerInitialized = !1
          setCompletionRequestHandler() {
            this._completionHandlerInitialized ||
              (this.server.assertCanSetRequestHandler("completion/complete"),
              this.server.registerCapabilities({ completions: {} }),
              this.server.setRequestHandler("completion/complete", async (e) => {
                switch (e.params.ref.type) {
                  case "ref/prompt":
                    return ((0, s.H)(e), this.handlePromptCompletion(e, e.params.ref))
                  case "ref/resource":
                    return ((0, s.U)(e), this.handleResourceCompletion(e, e.params.ref))
                  default:
                    throw new s.ut(s.mt.InvalidParams, `Invalid completion reference: ${e.params.ref}`)
                }
              }),
              (this._completionHandlerInitialized = !0))
          }
          async handlePromptCompletion(e, t) {
            let r = this._registeredPrompts[t.name]
            if (!r) throw new s.ut(s.mt.InvalidParams, `Prompt ${t.name} not found`)
            if (!r.enabled) throw new s.ut(s.mt.InvalidParams, `Prompt ${t.name} disabled`)
            if (!r.argsSchema) return R
            let o = k(j(r.argsSchema)?.[e.params.argument.name])
            if (!l(o)) return R
            let a = o[i]?.complete
            return a ? w(await a(e.params.argument.value, e.params.context)) : R
          }
          async handleResourceCompletion(e, t) {
            let r = Object.values(this._registeredResourceTemplates).find(
              (e) => e.resourceTemplate.uriTemplate.toString() === t.uri,
            )
            if (!r) {
              if (this._registeredResources[t.uri]) return R
              throw new s.ut(s.mt.InvalidParams, `Resource template ${e.params.ref.uri} not found`)
            }
            let o = r.resourceTemplate.completeCallback(e.params.argument.name)
            return o ? w(await o(e.params.argument.value, e.params.context)) : R
          }
          _resourceHandlersInitialized = !1
          setResourceRequestHandlers() {
            this._resourceHandlersInitialized ||
              (this.server.assertCanSetRequestHandler("resources/list"),
              this.server.assertCanSetRequestHandler("resources/templates/list"),
              this.server.assertCanSetRequestHandler("resources/read"),
              this.server.registerCapabilities({
                resources: { listChanged: this.server.getCapabilities().resources?.listChanged ?? !0 },
              }),
              this.server.setRequestHandler("resources/list", async (e, t) => {
                let r = Object.entries(this._registeredResources)
                    .filter(([e, t]) => t.enabled)
                    .map(([e, t]) => ({ uri: e, name: t.name, ...t.metadata })),
                  o = []
                for (let e of Object.values(this._registeredResourceTemplates))
                  if (e.resourceTemplate.listCallback)
                    for (let r of (await e.resourceTemplate.listCallback(t)).resources) o.push({ ...e.metadata, ...r })
                return { resources: [...r, ...o] }
              }),
              this.server.setRequestHandler("resources/templates/list", async () => ({
                resourceTemplates: Object.entries(this._registeredResourceTemplates).map(([e, t]) => ({
                  name: e,
                  uriTemplate: t.resourceTemplate.uriTemplate.toString(),
                  ...t.metadata,
                })),
              })),
              this.server.setRequestHandler("resources/read", async (e, t) => {
                let r
                try {
                  r = new URL(e.params.uri)
                } catch {
                  throw new s.ut(s.mt.InvalidParams, `Resource URI ${e.params.uri} is invalid`, {
                    uri: e.params.uri,
                    reason: "invalid_uri",
                  })
                }
                let o = this._registeredResources[r.toString()]
                if (o) {
                  if (!o.enabled) throw new s.ut(s.mt.InvalidParams, `Resource ${r} disabled`)
                  return (0, s.gt)(await o.readCallback(r, t), o.cacheHint)
                }
                for (let e of Object.values(this._registeredResourceTemplates)) {
                  let o = e.resourceTemplate.uriTemplate.match(r.toString())
                  if (o) {
                    if (!e.enabled)
                      throw new s.ut(s.mt.InvalidParams, `Resource template ${e.resourceTemplate.uriTemplate} disabled`)
                    return (0, s.gt)(await e.readCallback(r, o, t), e.cacheHint)
                  }
                }
                throw new s.dt(e.params.uri)
              }),
              (this._resourceHandlersInitialized = !0))
          }
          _promptHandlersInitialized = !1
          setPromptRequestHandlers() {
            this._promptHandlersInitialized ||
              (this.server.assertCanSetRequestHandler("prompts/list"),
              this.server.assertCanSetRequestHandler("prompts/get"),
              this.server.registerCapabilities({
                prompts: { listChanged: this.server.getCapabilities().prompts?.listChanged ?? !0 },
              }),
              this.server.setRequestHandler("prompts/list", () => ({
                prompts: Object.entries(this._registeredPrompts)
                  .filter(([, e]) => e.enabled)
                  .map(([e, t]) => ({
                    name: e,
                    title: t.title,
                    description: t.description,
                    arguments: t.argsSchema ? (0, s.A)(t.argsSchema) : void 0,
                    icons: t.icons,
                    _meta: t._meta,
                  })),
              })),
              this.server.setRequestHandler("prompts/get", async (e, t) => {
                let r = this._registeredPrompts[e.params.name]
                if (!r) throw new s.ut(s.mt.InvalidParams, `Prompt ${e.params.name} not found`)
                if (!r.enabled) throw new s.ut(s.mt.InvalidParams, `Prompt ${e.params.name} disabled`)
                return r.handler(e.params.arguments, t)
              }),
              (this._promptHandlersInitialized = !0))
          }
          registerResource(e, t, r, o) {
            let { cacheHint: a, scopeChallenge: n, ...i } = r
            if ((void 0 !== a && (0, s.ht)(a, `resource ${e}`), "string" == typeof t)) {
              if (this._registeredResources[t]) throw Error(`Resource ${t} is already registered`)
              let s = this._createRegisteredResource(e, r.title, t, i, n, o)
              return (
                void 0 !== a && (s.cacheHint = a),
                this.setResourceRequestHandlers(),
                this.sendResourceListChanged(),
                s
              )
            }
            {
              if (this._registeredResourceTemplates[e]) throw Error(`Resource template ${e} is already registered`)
              let s = this._createRegisteredResourceTemplate(e, r.title, t, i, n, o)
              return (
                void 0 !== a && (s.cacheHint = a),
                this.setResourceRequestHandlers(),
                this.sendResourceListChanged(),
                s
              )
            }
          }
          _createRegisteredResource(e, t, r, o, a, s) {
            let n = {
              name: e,
              title: t,
              metadata: o,
              readCallback: s,
              scopeChallenge: a,
              enabled: !0,
              disable: () => n.update({ enabled: !1 }),
              enable: () => n.update({ enabled: !0 }),
              remove: () => n.update({ uri: null }),
              update: (e) => {
                ;(void 0 !== e.uri &&
                  e.uri !== r &&
                  (delete this._registeredResources[r], e.uri && (this._registeredResources[e.uri] = n)),
                  void 0 !== e.name && (n.name = e.name),
                  void 0 !== e.title && (n.title = e.title),
                  void 0 !== e.metadata && (n.metadata = e.metadata),
                  void 0 !== e.callback && (n.readCallback = e.callback),
                  void 0 !== e.scopeChallenge &&
                    (n.scopeChallenge = null === e.scopeChallenge ? void 0 : e.scopeChallenge),
                  void 0 !== e.enabled && (n.enabled = e.enabled),
                  this.sendResourceListChanged())
              },
            }
            return ((this._registeredResources[r] = n), n)
          }
          _createRegisteredResourceTemplate(e, t, r, o, a, s) {
            let n = {
              resourceTemplate: r,
              title: t,
              metadata: o,
              readCallback: s,
              scopeChallenge: a,
              enabled: !0,
              disable: () => n.update({ enabled: !1 }),
              enable: () => n.update({ enabled: !0 }),
              remove: () => n.update({ name: null }),
              update: (t) => {
                ;(void 0 !== t.name &&
                  t.name !== e &&
                  (delete this._registeredResourceTemplates[e],
                  t.name && (this._registeredResourceTemplates[t.name] = n)),
                  void 0 !== t.title && (n.title = t.title),
                  void 0 !== t.template && (n.resourceTemplate = t.template),
                  void 0 !== t.metadata && (n.metadata = t.metadata),
                  void 0 !== t.callback && (n.readCallback = t.callback),
                  void 0 !== t.scopeChallenge &&
                    (n.scopeChallenge = null === t.scopeChallenge ? void 0 : t.scopeChallenge),
                  void 0 !== t.enabled && (n.enabled = t.enabled),
                  this.sendResourceListChanged())
              },
            }
            this._registeredResourceTemplates[e] = n
            let i = r.uriTemplate.variableNames
            return (Array.isArray(i) && i.some((e) => !!r.completeCallback(e)) && this.setCompletionRequestHandler(), n)
          }
          _createRegisteredPrompt(e, t, r, o, a, s, n, i) {
            let c = o,
              u = a,
              d = {
                title: t,
                description: r,
                argsSchema: o,
                icons: s,
                scopeChallenge: n,
                _meta: i,
                handler: $(e, o, a),
                enabled: !0,
                disable: () => d.update({ enabled: !1 }),
                enable: () => d.update({ enabled: !0 }),
                remove: () => d.update({ name: null }),
                update: (t) => {
                  ;(void 0 !== t.name &&
                    t.name !== e &&
                    (delete this._registeredPrompts[e], t.name && (this._registeredPrompts[t.name] = d)),
                    void 0 !== t.title && (d.title = t.title),
                    void 0 !== t.description && (d.description = t.description),
                    void 0 !== t.icons && (d.icons = t.icons),
                    void 0 !== t.scopeChallenge &&
                      (d.scopeChallenge = null === t.scopeChallenge ? void 0 : t.scopeChallenge),
                    void 0 !== t._meta && (d._meta = t._meta))
                  let r = !1
                  ;(void 0 !== t.argsSchema && ((d.argsSchema = t.argsSchema), (c = t.argsSchema), (r = !0)),
                    void 0 !== t.callback && ((u = t.callback), (r = !0)),
                    r && (d.handler = $(e, c, u)),
                    void 0 !== t.enabled && (d.enabled = t.enabled),
                    this.sendPromptListChanged())
                },
              }
            if (((this._registeredPrompts[e] = d), o)) {
              let e = j(o)
              e && Object.values(e).some((e) => l(k(e))) && this.setCompletionRequestHandler()
            }
            return d
          }
          _createRegisteredTool(e, t, r, o, a, n, i, l, c, u, d) {
            let p
            ;(0, s.s)(e)
            let h = d,
              m = {
                title: t,
                description: r,
                inputSchema: o,
                outputSchema: a,
                get outputSchemaJson() {
                  return (p ??= P(m.outputSchema))
                },
                set outputSchemaJson(e) {
                  p = e
                },
                annotations: n,
                icons: i,
                execution: l,
                scopeChallenge: c,
                _meta: u,
                handler: d,
                executor: S(o, d),
                enabled: !0,
                disable: () => m.update({ enabled: !1 }),
                enable: () => m.update({ enabled: !0 }),
                remove: () => m.update({ name: null }),
                update: (t) => {
                  ;(void 0 !== t.name &&
                    t.name !== e &&
                    ("string" == typeof t.name && (0, s.s)(t.name),
                    delete this._registeredTools[e],
                    delete this._toolInputSchemaJson[e],
                    t.name &&
                      (delete this._toolInputSchemaJson[t.name], (this._registeredTools[t.name] = m), (e = t.name))),
                    void 0 !== t.title && (m.title = t.title),
                    void 0 !== t.description && (m.description = t.description))
                  let r = !1
                  ;(void 0 !== t.paramsSchema &&
                    ((m.inputSchema = t.paramsSchema), delete this._toolInputSchemaJson[e], (r = !0)),
                    void 0 !== t.callback && ((m.handler = t.callback), (h = t.callback), (r = !0)),
                    r && (m.executor = S(m.inputSchema, h)),
                    void 0 !== t.outputSchema &&
                      ((m.outputSchema = t.outputSchema), (m.outputSchemaJson = P(t.outputSchema))),
                    void 0 !== t.annotations && (m.annotations = t.annotations),
                    void 0 !== t.icons && (m.icons = t.icons),
                    void 0 !== t.scopeChallenge &&
                      (m.scopeChallenge = null === t.scopeChallenge ? void 0 : t.scopeChallenge),
                    void 0 !== t._meta && (m._meta = t._meta),
                    void 0 !== t.enabled && (m.enabled = t.enabled),
                    this.sendToolListChanged())
                },
              }
            return ((this._registeredTools[e] = m), this.setToolRequestHandlers(), this.sendToolListChanged(), m)
          }
          registerTool(e, t, r) {
            if (this._registeredTools[e]) throw Error(`Tool ${e} is already registered`)
            let {
              title: o,
              description: a,
              inputSchema: n,
              outputSchema: i,
              annotations: l,
              icons: c,
              scopeChallenge: u,
              _meta: d,
            } = t
            return this._createRegisteredTool(e, o, a, (0, s.r)(n), (0, s.r)(i), l, c, void 0, u, d, r)
          }
          registerPrompt(e, t, r) {
            if (this._registeredPrompts[e]) throw Error(`Prompt ${e} is already registered`)
            let { title: o, description: a, argsSchema: n, icons: i, scopeChallenge: l, _meta: c } = t,
              u = this._createRegisteredPrompt(e, o, a, (0, s.r)(n), r, i, l, c)
            return (this.setPromptRequestHandlers(), this.sendPromptListChanged(), u)
          }
          isConnected() {
            return void 0 !== this.server.transport
          }
          async sendLoggingMessage(e, t) {
            return this.server.sendLoggingMessage(e, t)
          }
          sendResourceListChanged() {
            this.isConnected() && this.server.sendResourceListChanged()
          }
          sendToolListChanged() {
            this.isConnected() && this.server.sendToolListChanged()
          }
          sendPromptListChanged() {
            this.isConnected() && this.server.sendPromptListChanged()
          }
        }
      function S(e, t) {
        return e ? async (e, r) => t(e, r) : async (e, r) => t(r)
      }
      let b = { type: "object", properties: {} }
      function P(e) {
        if (void 0 !== e)
          try {
            return (0, s.j)(e, "output")
          } catch {
            return
          }
      }
      function $(e, t, r) {
        return t
          ? async (o, a) => {
              let n = await (0, s.M)(t, o ?? {})
              if (!n.success) throw new s.ut(s.mt.InvalidParams, `Invalid arguments for prompt ${e}: ${n.error}`)
              return r(n.data, a)
            }
          : async (e, t) => r(t)
      }
      function w(e) {
        return { completion: { values: e.map(String).slice(0, 100), total: e.length, hasMore: e.length > 100 } }
      }
      let R = { completion: { values: [], hasMore: !1 } }
      function j(e) {
        if (e.shape && "object" == typeof e.shape) return e.shape
      }
      function k(e) {
        return e?.type !== "optional" ? e : (e.def?.innerType ?? e)
      }
      r.d(
        t,
        {},
        {
          C: function (e, t) {
            if (!Number.isFinite(e) || e < 1) return
            let r = setInterval(t, Math.min(e, 0x7fffffff))
            return (r.unref?.(), r)
          },
          c: async function (e, t, r) {
            for (let o of e) {
              let e = await r({ request: o, ...(void 0 !== t && { authInfo: t }) })
              if (void 0 !== e)
                return (function (e) {
                  if (null === e || "object" != typeof e || !Array.isArray(e.scopes) || 0 === e.scopes.length)
                    throw TypeError("scope challenge must contain at least one scope")
                  for (let [r, o] of e.scopes.entries()) {
                    var t = `scope challenge scopes[${r}]`
                    if ("string" != typeof o || !/^[\u0021\u0023-\u005B\u005D-\u007E]+$/.test(o))
                      throw TypeError(`${t} must satisfy the OAuth scope-token grammar`)
                  }
                  if (void 0 !== e.errorDescription && "string" != typeof e.errorDescription)
                    throw TypeError("scope challenge errorDescription must be a string")
                  if (
                    void 0 !== e.errorDescription &&
                    !/^[\u0020-\u0021\u0023-\u005B\u005D-\u007E]+$/.test(e.errorDescription)
                  )
                    throw TypeError(
                      "scope challenge errorDescription must satisfy the RFC 6750 error-description grammar",
                    )
                  return e
                })(e)
            }
          },
          i: function (e, t) {
            o(e, t)
          },
          o: function (e) {
            return a(e)
          },
          r: v,
          s: function (e, t) {
            return (function (e, t) {
              let { requiredScopes: r = [], resourceMetadataUrl: o } = t ?? {}
              if (!(e instanceof s.Yt)) {
                let e = new s.Yt(s.Xt.ServerError, "Internal Server Error")
                return Response.json(e.toResponseObject(), { status: 500 })
              }
              switch (e.code) {
                case s.Xt.InvalidToken: {
                  let t = h(e.code, e.message, r, o)
                  return Response.json(e.toResponseObject(), { status: 401, headers: { "WWW-Authenticate": t } })
                }
                case s.Xt.InsufficientScope: {
                  let t = h(e.code, e.message, r, o)
                  return Response.json(e.toResponseObject(), { status: 403, headers: { "WWW-Authenticate": t } })
                }
                case s.Xt.ServerError:
                  return Response.json(e.toResponseObject(), { status: 500 })
                default:
                  return Response.json(e.toResponseObject(), { status: 400 })
              }
            })(new s.Yt(s.Xt.InsufficientScope, e.errorDescription ?? "Insufficient scope"), {
              requiredScopes: [...e.scopes],
              resourceMetadataUrl: t,
            })
          },
          t: _,
          u: function (e) {
            if (e?.resourceMetadataUrl !== void 0) return e.resourceMetadataUrl
            if (e?.resource?.protocol === "https:" || e?.resource?.protocol === "http:") {
              var t, r
              let o, a
              return (
                (o = new URL((t = e.resource))),
                (a = (r = t.pathname).length > 1 && r.endsWith("/") ? r.slice(0, -1) : r),
                (o.pathname = `/.well-known/oauth-protected-resource${"/" === a ? "" : a}`),
                (o.hash = ""),
                o.href
              )
            }
          },
          v: d,
        },
      )
    },
    549(e, t, r) {
      r.d(t, { f: () => e3, e: () => e4 })
      var o = r(518),
        a = r(48785),
        s = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.regexpCode =
              e.getEsmExportName =
              e.getProperty =
              e.safeStringify =
              e.stringify =
              e.strConcat =
              e.addCodeArg =
              e.str =
              e._ =
              e.nil =
              e._Code =
              e.Name =
              e.IDENTIFIER =
              e._CodeOrName =
                void 0))
          var t = class {}
          ;((e._CodeOrName = t), (e.IDENTIFIER = /^[a-z$_][a-z$_0-9]*$/i))
          var r = class extends t {
            constructor(t) {
              if ((super(), !e.IDENTIFIER.test(t))) throw Error("CodeGen: name must be a valid identifier")
              this.str = t
            }
            toString() {
              return this.str
            }
            emptyStr() {
              return !1
            }
            get names() {
              return { [this.str]: 1 }
            }
          }
          e.Name = r
          var o = class extends t {
            constructor(e) {
              ;(super(), (this._items = "string" == typeof e ? [e] : e))
            }
            toString() {
              return this.str
            }
            emptyStr() {
              if (this._items.length > 1) return !1
              let e = this._items[0]
              return "" === e || '""' === e
            }
            get str() {
              var e
              return null != (e = this._str) ? e : (this._str = this._items.reduce((e, t) => `${e}${t}`, ""))
            }
            get names() {
              var e
              return null != (e = this._names)
                ? e
                : (this._names = this._items.reduce(
                    (e, t) => (t instanceof r && (e[t.str] = (e[t.str] || 0) + 1), e),
                    {},
                  ))
            }
          }
          function a(e, ...t) {
            let r = [e[0]],
              s = 0
            for (; s < t.length;) (i(r, t[s]), r.push(e[++s]))
            return new o(r)
          }
          ;((e._Code = o), (e.nil = new o("")), (e._ = a))
          let s = new o("+")
          function n(e, ...t) {
            let a = [l(e[0])],
              c = 0
            for (; c < t.length;) (a.push(s), i(a, t[c]), a.push(s, l(e[++c])))
            return (
              (function (e) {
                let t = 1
                for (; t < e.length - 1;) {
                  if (e[t] === s) {
                    var o, a
                    let s =
                      ((o = e[t - 1]),
                      '""' === (a = e[t + 1])
                        ? o
                        : '""' === o
                          ? a
                          : "string" == typeof o
                            ? a instanceof r || '"' !== o[o.length - 1]
                              ? void 0
                              : "string" != typeof a
                                ? `${o.slice(0, -1)}${a}"`
                                : '"' === a[0]
                                  ? o.slice(0, -1) + a.slice(1)
                                  : void 0
                            : "string" != typeof a || '"' !== a[0] || o instanceof r
                              ? void 0
                              : `"${o}${a.slice(1)}`)
                    if (void 0 !== s) {
                      e.splice(t - 1, 3, s)
                      continue
                    }
                    e[t++] = "+"
                  }
                  t++
                }
              })(a),
              new o(a)
            )
          }
          function i(e, t) {
            var a
            t instanceof o
              ? e.push(...t._items)
              : t instanceof r
                ? e.push(t)
                : e.push(
                    "number" == typeof (a = t) || "boolean" == typeof a || null === a
                      ? a
                      : l(Array.isArray(a) ? a.join(",") : a),
                  )
          }
          function l(e) {
            return JSON.stringify(e)
              .replace(/\u2028/g, "\\u2028")
              .replace(/\u2029/g, "\\u2029")
          }
          ;((e.str = n),
            (e.addCodeArg = i),
            (e.strConcat = function (e, t) {
              return t.emptyStr() ? e : e.emptyStr() ? t : n`${e}${t}`
            }),
            (e.stringify = function (e) {
              return new o(l(e))
            }),
            (e.safeStringify = l),
            (e.getProperty = function (t) {
              return "string" == typeof t && e.IDENTIFIER.test(t) ? new o(`.${t}`) : a`[${t}]`
            }),
            (e.getEsmExportName = function (t) {
              if ("string" == typeof t && e.IDENTIFIER.test(t)) return new o(`${t}`)
              throw Error(`CodeGen: invalid export name: ${t}, use explicit $id name mapping`)
            }),
            (e.regexpCode = function (e) {
              return new o(e.toString())
            }))
        }),
        n = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.ValueScope = e.ValueScopeName = e.Scope = e.varKinds = e.UsedValueState = void 0))
          let t = s()
          var r,
            o,
            a = class extends Error {
              constructor(e) {
                ;(super(`CodeGen: "code" for ${e} not defined`), (this.value = e.value))
              }
            }
          ;(((r = o || (e.UsedValueState = o = {}))[(r.Started = 0)] = "Started"),
            (r[(r.Completed = 1)] = "Completed"),
            (e.varKinds = { const: new t.Name("const"), let: new t.Name("let"), var: new t.Name("var") }))
          var n = class {
            constructor({ prefixes: e, parent: t } = {}) {
              ;((this._names = {}), (this._prefixes = e), (this._parent = t))
            }
            toName(e) {
              return e instanceof t.Name ? e : this.name(e)
            }
            name(e) {
              return new t.Name(this._newName(e))
            }
            _newName(e) {
              let t = this._names[e] || this._nameGroup(e)
              return `${e}${t.index++}`
            }
            _nameGroup(e) {
              var t, r
              if (
                (null == (r = null == (t = this._parent) ? void 0 : t._prefixes) ? void 0 : r.has(e)) ||
                (this._prefixes && !this._prefixes.has(e))
              )
                throw Error(`CodeGen: prefix "${e}" is not allowed in this scope`)
              return (this._names[e] = { prefix: e, index: 0 })
            }
          }
          e.Scope = n
          var i = class extends t.Name {
            constructor(e, t) {
              ;(super(t), (this.prefix = e))
            }
            setValue(e, { property: r, itemIndex: o }) {
              ;((this.value = e), (this.scopePath = (0, t._)`.${new t.Name(r)}[${o}]`))
            }
          }
          e.ValueScopeName = i
          let l = (0, t._)`\n`
          var c = class extends n {
            constructor(e) {
              ;(super(e), (this._values = {}), (this._scope = e.scope), (this.opts = { ...e, _n: e.lines ? l : t.nil }))
            }
            get() {
              return this._scope
            }
            name(e) {
              return new i(e, this._newName(e))
            }
            value(e, t) {
              var r
              if (void 0 === t.ref) throw Error("CodeGen: ref must be passed in value")
              let o = this.toName(e),
                { prefix: a } = o,
                s = null != (r = t.key) ? r : t.ref,
                n = this._values[a]
              if (n) {
                let e = n.get(s)
                if (e) return e
              } else n = this._values[a] = new Map()
              n.set(s, o)
              let i = this._scope[a] || (this._scope[a] = []),
                l = i.length
              return ((i[l] = t.ref), o.setValue(t, { property: a, itemIndex: l }), o)
            }
            getValue(e, t) {
              let r = this._values[e]
              if (r) return r.get(t)
            }
            scopeRefs(e, r = this._values) {
              return this._reduceValues(r, (r) => {
                if (void 0 === r.scopePath) throw Error(`CodeGen: name "${r}" has no value`)
                return (0, t._)`${e}${r.scopePath}`
              })
            }
            scopeCode(e = this._values, t, r) {
              return this._reduceValues(
                e,
                (e) => {
                  if (void 0 === e.value) throw Error(`CodeGen: name "${e}" has no value`)
                  return e.value.code
                },
                t,
                r,
              )
            }
            _reduceValues(r, s, n = {}, i) {
              let l = t.nil
              for (let c in r) {
                let u = r[c]
                if (!u) continue
                let d = (n[c] = n[c] || new Map())
                u.forEach((r) => {
                  if (d.has(r)) return
                  d.set(r, o.Started)
                  let n = s(r)
                  if (n) {
                    let o = this.opts.es5 ? e.varKinds.var : e.varKinds.const
                    l = (0, t._)`${l}${o} ${r} = ${n};${this.opts._n}`
                  } else if ((n = null == i ? void 0 : i(r))) l = (0, t._)`${l}${n}${this.opts._n}`
                  else throw new a(r)
                  d.set(r, o.Completed)
                })
              }
              return l
            }
          }
          e.ValueScope = c
        }),
        i = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.or =
              e.and =
              e.not =
              e.CodeGen =
              e.operators =
              e.varKinds =
              e.ValueScopeName =
              e.ValueScope =
              e.Scope =
              e.Name =
              e.regexpCode =
              e.stringify =
              e.getProperty =
              e.nil =
              e.strConcat =
              e.str =
              e._ =
                void 0))
          let t = s(),
            r = n()
          var o = s()
          ;(Object.defineProperty(e, "_", {
            enumerable: !0,
            get: function () {
              return o._
            },
          }),
            Object.defineProperty(e, "str", {
              enumerable: !0,
              get: function () {
                return o.str
              },
            }),
            Object.defineProperty(e, "strConcat", {
              enumerable: !0,
              get: function () {
                return o.strConcat
              },
            }),
            Object.defineProperty(e, "nil", {
              enumerable: !0,
              get: function () {
                return o.nil
              },
            }),
            Object.defineProperty(e, "getProperty", {
              enumerable: !0,
              get: function () {
                return o.getProperty
              },
            }),
            Object.defineProperty(e, "stringify", {
              enumerable: !0,
              get: function () {
                return o.stringify
              },
            }),
            Object.defineProperty(e, "regexpCode", {
              enumerable: !0,
              get: function () {
                return o.regexpCode
              },
            }),
            Object.defineProperty(e, "Name", {
              enumerable: !0,
              get: function () {
                return o.Name
              },
            }))
          var a = n()
          ;(Object.defineProperty(e, "Scope", {
            enumerable: !0,
            get: function () {
              return a.Scope
            },
          }),
            Object.defineProperty(e, "ValueScope", {
              enumerable: !0,
              get: function () {
                return a.ValueScope
              },
            }),
            Object.defineProperty(e, "ValueScopeName", {
              enumerable: !0,
              get: function () {
                return a.ValueScopeName
              },
            }),
            Object.defineProperty(e, "varKinds", {
              enumerable: !0,
              get: function () {
                return a.varKinds
              },
            }),
            (e.operators = {
              GT: new t._Code(">"),
              GTE: new t._Code(">="),
              LT: new t._Code("<"),
              LTE: new t._Code("<="),
              EQ: new t._Code("==="),
              NEQ: new t._Code("!=="),
              NOT: new t._Code("!"),
              OR: new t._Code("||"),
              AND: new t._Code("&&"),
              ADD: new t._Code("+"),
            }))
          var i = class {
              optimizeNodes() {
                return this
              }
              optimizeNames(e, t) {
                return this
              }
            },
            l = class extends i {
              constructor(e, t, r) {
                ;(super(), (this.varKind = e), (this.name = t), (this.rhs = r))
              }
              render({ es5: e, _n: t }) {
                let o = e ? r.varKinds.var : this.varKind,
                  a = void 0 === this.rhs ? "" : ` = ${this.rhs}`
                return `${o} ${this.name}${a};` + t
              }
              optimizeNames(e, t) {
                if (e[this.name.str]) return (this.rhs && (this.rhs = T(this.rhs, e, t)), this)
              }
              get names() {
                return this.rhs instanceof t._CodeOrName ? this.rhs.names : {}
              }
            },
            c = class extends i {
              constructor(e, t, r) {
                ;(super(), (this.lhs = e), (this.rhs = t), (this.sideEffects = r))
              }
              render({ _n: e }) {
                return `${this.lhs} = ${this.rhs};` + e
              }
              optimizeNames(e, r) {
                if (!(this.lhs instanceof t.Name) || e[this.lhs.str] || this.sideEffects)
                  return ((this.rhs = T(this.rhs, e, r)), this)
              }
              get names() {
                return x(this.lhs instanceof t.Name ? {} : { ...this.lhs.names }, this.rhs)
              }
            },
            u = class extends c {
              constructor(e, t, r, o) {
                ;(super(e, r, o), (this.op = t))
              }
              render({ _n: e }) {
                return `${this.lhs} ${this.op}= ${this.rhs};` + e
              }
            },
            d = class extends i {
              constructor(e) {
                ;(super(), (this.label = e), (this.names = {}))
              }
              render({ _n: e }) {
                return `${this.label}:` + e
              }
            },
            p = class extends i {
              constructor(e) {
                ;(super(), (this.label = e), (this.names = {}))
              }
              render({ _n: e }) {
                return `break${this.label ? ` ${this.label}` : ""};` + e
              }
            },
            h = class extends i {
              constructor(e) {
                ;(super(), (this.error = e))
              }
              render({ _n: e }) {
                return `throw ${this.error};` + e
              }
              get names() {
                return this.error.names
              }
            },
            m = class extends i {
              constructor(e) {
                ;(super(), (this.code = e))
              }
              render({ _n: e }) {
                return `${this.code};` + e
              }
              optimizeNodes() {
                return `${this.code}` ? this : void 0
              }
              optimizeNames(e, t) {
                return ((this.code = T(this.code, e, t)), this)
              }
              get names() {
                return this.code instanceof t._CodeOrName ? this.code.names : {}
              }
            },
            f = class extends i {
              constructor(e = []) {
                ;(super(), (this.nodes = e))
              }
              render(e) {
                return this.nodes.reduce((t, r) => t + r.render(e), "")
              }
              optimizeNodes() {
                let { nodes: e } = this,
                  t = e.length
                for (; t--;) {
                  let r = e[t].optimizeNodes()
                  Array.isArray(r) ? e.splice(t, 1, ...r) : r ? (e[t] = r) : e.splice(t, 1)
                }
                return e.length > 0 ? this : void 0
              }
              optimizeNames(e, t) {
                let { nodes: r } = this,
                  o = r.length
                for (; o--;) {
                  let a = r[o]
                  a.optimizeNames(e, t) ||
                    ((function (e, t) {
                      for (let r in t) e[r] = (e[r] || 0) - (t[r] || 0)
                    })(e, a.names),
                    r.splice(o, 1))
                }
                return r.length > 0 ? this : void 0
              }
              get names() {
                return this.nodes.reduce((e, t) => E(e, t.names), {})
              }
            },
            g = class extends f {
              render(e) {
                return "{" + e._n + super.render(e) + "}" + e._n
              }
            },
            y = class extends f {},
            v = class extends g {}
          v.kind = "else"
          var _ = class e extends g {
            constructor(e, t) {
              ;(super(t), (this.condition = e))
            }
            render(e) {
              let t = `if(${this.condition})` + super.render(e)
              return (this.else && (t += "else " + this.else.render(e)), t)
            }
            optimizeNodes() {
              super.optimizeNodes()
              let t = this.condition
              if (!0 === t) return this.nodes
              let r = this.else
              if (r) {
                let e = r.optimizeNodes()
                r = this.else = Array.isArray(e) ? new v(e) : e
              }
              return r
                ? !1 === t
                  ? r instanceof e
                    ? r
                    : r.nodes
                  : this.nodes.length
                    ? this
                    : new e(q(t), r instanceof e ? [r] : r.nodes)
                : !1 !== t && this.nodes.length
                  ? this
                  : void 0
            }
            optimizeNames(e, t) {
              var r
              if (
                ((this.else = null == (r = this.else) ? void 0 : r.optimizeNames(e, t)),
                super.optimizeNames(e, t) || this.else)
              )
                return ((this.condition = T(this.condition, e, t)), this)
            }
            get names() {
              let e = super.names
              return (x(e, this.condition), this.else && E(e, this.else.names), e)
            }
          }
          _.kind = "if"
          var S = class extends g {}
          S.kind = "for"
          var b = class extends S {
              constructor(e) {
                ;(super(), (this.iteration = e))
              }
              render(e) {
                return `for(${this.iteration})` + super.render(e)
              }
              optimizeNames(e, t) {
                if (super.optimizeNames(e, t)) return ((this.iteration = T(this.iteration, e, t)), this)
              }
              get names() {
                return E(super.names, this.iteration.names)
              }
            },
            P = class extends S {
              constructor(e, t, r, o) {
                ;(super(), (this.varKind = e), (this.name = t), (this.from = r), (this.to = o))
              }
              render(e) {
                let t = e.es5 ? r.varKinds.var : this.varKind,
                  { name: o, from: a, to: s } = this
                return `for(${t} ${o}=${a}; ${o}<${s}; ${o}++)` + super.render(e)
              }
              get names() {
                return x(x(super.names, this.from), this.to)
              }
            },
            $ = class extends S {
              constructor(e, t, r, o) {
                ;(super(), (this.loop = e), (this.varKind = t), (this.name = r), (this.iterable = o))
              }
              render(e) {
                return `for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})` + super.render(e)
              }
              optimizeNames(e, t) {
                if (super.optimizeNames(e, t)) return ((this.iterable = T(this.iterable, e, t)), this)
              }
              get names() {
                return E(super.names, this.iterable.names)
              }
            },
            w = class extends g {
              constructor(e, t, r) {
                ;(super(), (this.name = e), (this.args = t), (this.async = r))
              }
              render(e) {
                return `${this.async ? "async " : ""}function ${this.name}(${this.args})` + super.render(e)
              }
            }
          w.kind = "func"
          var R = class extends f {
            render(e) {
              return "return " + super.render(e)
            }
          }
          R.kind = "return"
          var j = class extends g {
              render(e) {
                let t = "try" + super.render(e)
                return (this.catch && (t += this.catch.render(e)), this.finally && (t += this.finally.render(e)), t)
              }
              optimizeNodes() {
                var e, t
                return (
                  super.optimizeNodes(),
                  null == (e = this.catch) || e.optimizeNodes(),
                  null == (t = this.finally) || t.optimizeNodes(),
                  this
                )
              }
              optimizeNames(e, t) {
                var r, o
                return (
                  super.optimizeNames(e, t),
                  null == (r = this.catch) || r.optimizeNames(e, t),
                  null == (o = this.finally) || o.optimizeNames(e, t),
                  this
                )
              }
              get names() {
                let e = super.names
                return (this.catch && E(e, this.catch.names), this.finally && E(e, this.finally.names), e)
              }
            },
            k = class extends g {
              constructor(e) {
                ;(super(), (this.error = e))
              }
              render(e) {
                return `catch(${this.error})` + super.render(e)
              }
            }
          k.kind = "catch"
          var I = class extends g {
            render(e) {
              return "finally" + super.render(e)
            }
          }
          I.kind = "finally"
          var C = class {
            constructor(e, t = {}) {
              ;((this._values = {}),
                (this._blockStarts = []),
                (this._constants = {}),
                (this.opts = { ...t, _n: t.lines ? "\n" : "" }),
                (this._extScope = e),
                (this._scope = new r.Scope({ parent: e })),
                (this._nodes = [new y()]))
            }
            toString() {
              return this._root.render(this.opts)
            }
            name(e) {
              return this._scope.name(e)
            }
            scopeName(e) {
              return this._extScope.name(e)
            }
            scopeValue(e, t) {
              let r = this._extScope.value(e, t)
              return ((this._values[r.prefix] || (this._values[r.prefix] = new Set())).add(r), r)
            }
            getScopeValue(e, t) {
              return this._extScope.getValue(e, t)
            }
            scopeRefs(e) {
              return this._extScope.scopeRefs(e, this._values)
            }
            scopeCode() {
              return this._extScope.scopeCode(this._values)
            }
            _def(e, t, r, o) {
              let a = this._scope.toName(t)
              return (void 0 !== r && o && (this._constants[a.str] = r), this._leafNode(new l(e, a, r)), a)
            }
            const(e, t, o) {
              return this._def(r.varKinds.const, e, t, o)
            }
            let(e, t, o) {
              return this._def(r.varKinds.let, e, t, o)
            }
            var(e, t, o) {
              return this._def(r.varKinds.var, e, t, o)
            }
            assign(e, t, r) {
              return this._leafNode(new c(e, t, r))
            }
            add(t, r) {
              return this._leafNode(new u(t, e.operators.ADD, r))
            }
            code(e) {
              return ("function" == typeof e ? e() : e !== t.nil && this._leafNode(new m(e)), this)
            }
            object(...e) {
              let r = ["{"]
              for (let [o, a] of e)
                (r.length > 1 && r.push(","),
                  r.push(o),
                  (o !== a || this.opts.es5) && (r.push(":"), (0, t.addCodeArg)(r, a)))
              return (r.push("}"), new t._Code(r))
            }
            if(e, t, r) {
              if ((this._blockNode(new _(e)), t && r)) this.code(t).else().code(r).endIf()
              else if (t) this.code(t).endIf()
              else if (r) throw Error('CodeGen: "else" body without "then" body')
              return this
            }
            elseIf(e) {
              return this._elseNode(new _(e))
            }
            else() {
              return this._elseNode(new v())
            }
            endIf() {
              return this._endBlockNode(_, v)
            }
            _for(e, t) {
              return (this._blockNode(e), t && this.code(t).endFor(), this)
            }
            for(e, t) {
              return this._for(new b(e), t)
            }
            forRange(e, t, o, a, s = this.opts.es5 ? r.varKinds.var : r.varKinds.let) {
              let n = this._scope.toName(e)
              return this._for(new P(s, n, t, o), () => a(n))
            }
            forOf(e, o, a, s = r.varKinds.const) {
              let n = this._scope.toName(e)
              if (this.opts.es5) {
                let e = o instanceof t.Name ? o : this.var("_arr", o)
                return this.forRange("_i", 0, (0, t._)`${e}.length`, (r) => {
                  ;(this.var(n, (0, t._)`${e}[${r}]`), a(n))
                })
              }
              return this._for(new $("of", s, n, o), () => a(n))
            }
            forIn(e, o, a, s = this.opts.es5 ? r.varKinds.var : r.varKinds.const) {
              if (this.opts.ownProperties) return this.forOf(e, (0, t._)`Object.keys(${o})`, a)
              let n = this._scope.toName(e)
              return this._for(new $("in", s, n, o), () => a(n))
            }
            endFor() {
              return this._endBlockNode(S)
            }
            label(e) {
              return this._leafNode(new d(e))
            }
            break(e) {
              return this._leafNode(new p(e))
            }
            return(e) {
              let t = new R()
              if ((this._blockNode(t), this.code(e), 1 !== t.nodes.length))
                throw Error('CodeGen: "return" should have one node')
              return this._endBlockNode(R)
            }
            try(e, t, r) {
              if (!t && !r) throw Error('CodeGen: "try" without "catch" and "finally"')
              let o = new j()
              if ((this._blockNode(o), this.code(e), t)) {
                let e = this.name("e")
                ;((this._currNode = o.catch = new k(e)), t(e))
              }
              return (r && ((this._currNode = o.finally = new I()), this.code(r)), this._endBlockNode(k, I))
            }
            throw(e) {
              return this._leafNode(new h(e))
            }
            block(e, t) {
              return (this._blockStarts.push(this._nodes.length), e && this.code(e).endBlock(t), this)
            }
            endBlock(e) {
              let t = this._blockStarts.pop()
              if (void 0 === t) throw Error("CodeGen: not in self-balancing block")
              let r = this._nodes.length - t
              if (r < 0 || (void 0 !== e && r !== e))
                throw Error(`CodeGen: wrong number of nodes: ${r} vs ${e} expected`)
              return ((this._nodes.length = t), this)
            }
            func(e, r = t.nil, o, a) {
              return (this._blockNode(new w(e, r, o)), a && this.code(a).endFunc(), this)
            }
            endFunc() {
              return this._endBlockNode(w)
            }
            optimize(e = 1) {
              for (; e-- > 0;) (this._root.optimizeNodes(), this._root.optimizeNames(this._root.names, this._constants))
            }
            _leafNode(e) {
              return (this._currNode.nodes.push(e), this)
            }
            _blockNode(e) {
              ;(this._currNode.nodes.push(e), this._nodes.push(e))
            }
            _endBlockNode(e, t) {
              let r = this._currNode
              if (r instanceof e || (t && r instanceof t)) return (this._nodes.pop(), this)
              throw Error(`CodeGen: not in block "${t ? `${e.kind}/${t.kind}` : e.kind}"`)
            }
            _elseNode(e) {
              let t = this._currNode
              if (!(t instanceof _)) throw Error('CodeGen: "else" without "if"')
              return ((this._currNode = t.else = e), this)
            }
            get _root() {
              return this._nodes[0]
            }
            get _currNode() {
              let e = this._nodes
              return e[e.length - 1]
            }
            set _currNode(e) {
              let t = this._nodes
              t[t.length - 1] = e
            }
          }
          function E(e, t) {
            for (let r in t) e[r] = (e[r] || 0) + (t[r] || 0)
            return e
          }
          function x(e, r) {
            return r instanceof t._CodeOrName ? E(e, r.names) : e
          }
          function T(e, r, o) {
            var a
            if (e instanceof t.Name) return s(e)
            if (!(
              (a = e) instanceof t._Code &&
              a._items.some((e) => e instanceof t.Name && 1 === r[e.str] && void 0 !== o[e.str])
            ))
              return e
            return new t._Code(
              e._items.reduce(
                (e, r) => (
                  r instanceof t.Name && (r = s(r)),
                  r instanceof t._Code ? e.push(...r._items) : e.push(r),
                  e
                ),
                [],
              ),
            )
            function s(e) {
              let t = o[e.str]
              return void 0 === t || 1 !== r[e.str] ? e : (delete r[e.str], t)
            }
          }
          function q(e) {
            return "boolean" == typeof e || "number" == typeof e || null === e ? !e : (0, t._)`!${N(e)}`
          }
          ;((e.CodeGen = C), (e.not = q))
          let O = M(e.operators.AND)
          e.and = function (...e) {
            return e.reduce(O)
          }
          let Y = M(e.operators.OR)
          function M(e) {
            return (r, o) => (r === t.nil ? o : o === t.nil ? r : (0, t._)`${N(r)} ${e} ${N(o)}`)
          }
          function N(e) {
            return e instanceof t.Name ? e : (0, t._)`(${e})`
          }
          e.or = function (...e) {
            return e.reduce(Y)
          }
        }),
        l = (0, o.t)((e) => {
          var t, r
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.checkStrictMode =
              e.getErrorPath =
              e.Type =
              e.useFunc =
              e.setEvaluated =
              e.evaluatedPropsToName =
              e.mergeEvaluated =
              e.eachItem =
              e.unescapeJsonPointer =
              e.escapeJsonPointer =
              e.escapeFragment =
              e.unescapeFragment =
              e.schemaRefOrVal =
              e.schemaHasRulesButRef =
              e.schemaHasRules =
              e.checkUnknownRules =
              e.alwaysValidSchema =
              e.toHash =
                void 0))
          let o = i(),
            a = s()
          function n(e, t = e.schema) {
            let { opts: r, self: o } = e
            if (!r.strictSchema || "boolean" == typeof t) return
            let a = o.RULES.keywords
            for (let r in t) a[r] || f(e, `unknown keyword: "${r}"`)
          }
          function l(e, t) {
            if ("boolean" == typeof e) return !e
            for (let r in e) if (t[r]) return !0
            return !1
          }
          function c(e) {
            return "number" == typeof e ? `${e}` : e.replace(/~/g, "~0").replace(/\//g, "~1")
          }
          function u(e) {
            return e.replace(/~1/g, "/").replace(/~0/g, "~")
          }
          function d({ mergeNames: e, mergeToName: t, mergeValues: r, resultToName: a }) {
            return (s, n, i, l) => {
              let c =
                void 0 === i
                  ? n
                  : i instanceof o.Name
                    ? (n instanceof o.Name ? e(s, n, i) : t(s, n, i), i)
                    : n instanceof o.Name
                      ? (t(s, i, n), n)
                      : r(n, i)
              return l !== o.Name || c instanceof o.Name ? c : a(s, c)
            }
          }
          function p(e, t) {
            if (!0 === t) return e.var("props", !0)
            let r = e.var("props", (0, o._)`{}`)
            return (void 0 !== t && h(e, r, t), r)
          }
          function h(e, t, r) {
            Object.keys(r).forEach((r) => e.assign((0, o._)`${t}${(0, o.getProperty)(r)}`, !0))
          }
          ;((e.toHash = function (e) {
            let t = {}
            for (let r of e) t[r] = !0
            return t
          }),
            (e.alwaysValidSchema = function (e, t) {
              return "boolean" == typeof t ? t : 0 === Object.keys(t).length || (n(e, t), !l(t, e.self.RULES.all))
            }),
            (e.checkUnknownRules = n),
            (e.schemaHasRules = l),
            (e.schemaHasRulesButRef = function (e, t) {
              if ("boolean" == typeof e) return !e
              for (let r in e) if ("$ref" !== r && t.all[r]) return !0
              return !1
            }),
            (e.schemaRefOrVal = function ({ topSchemaRef: e, schemaPath: t }, r, a, s) {
              if (!s) {
                if ("number" == typeof r || "boolean" == typeof r) return r
                if ("string" == typeof r) return (0, o._)`${r}`
              }
              return (0, o._)`${e}${t}${(0, o.getProperty)(a)}`
            }),
            (e.unescapeFragment = function (e) {
              return u(decodeURIComponent(e))
            }),
            (e.escapeFragment = function (e) {
              return encodeURIComponent(c(e))
            }),
            (e.escapeJsonPointer = c),
            (e.unescapeJsonPointer = u),
            (e.eachItem = function (e, t) {
              if (Array.isArray(e)) for (let r of e) t(r)
              else t(e)
            }),
            (e.mergeEvaluated = {
              props: d({
                mergeNames: (e, t, r) =>
                  e.if((0, o._)`${r} !== true && ${t} !== undefined`, () => {
                    e.if(
                      (0, o._)`${t} === true`,
                      () => e.assign(r, !0),
                      () => e.assign(r, (0, o._)`${r} || {}`).code((0, o._)`Object.assign(${r}, ${t})`),
                    )
                  }),
                mergeToName: (e, t, r) =>
                  e.if((0, o._)`${r} !== true`, () => {
                    !0 === t ? e.assign(r, !0) : (e.assign(r, (0, o._)`${r} || {}`), h(e, r, t))
                  }),
                mergeValues: (e, t) => !0 === e || { ...e, ...t },
                resultToName: p,
              }),
              items: d({
                mergeNames: (e, t, r) =>
                  e.if((0, o._)`${r} !== true && ${t} !== undefined`, () =>
                    e.assign(r, (0, o._)`${t} === true ? true : ${r} > ${t} ? ${r} : ${t}`),
                  ),
                mergeToName: (e, t, r) =>
                  e.if((0, o._)`${r} !== true`, () => e.assign(r, !0 === t || (0, o._)`${r} > ${t} ? ${r} : ${t}`)),
                mergeValues: (e, t) => !0 === e || Math.max(e, t),
                resultToName: (e, t) => e.var("items", t),
              }),
            }),
            (e.evaluatedPropsToName = p),
            (e.setEvaluated = h))
          let m = {}
          function f(e, t, r = e.opts.strictSchema) {
            if (r) {
              if (((t = `strict mode: ${t}`), !0 === r)) throw Error(t)
              e.self.logger.warn(t)
            }
          }
          ;((e.useFunc = function (e, t) {
            return e.scopeValue("func", { ref: t, code: m[t.code] || (m[t.code] = new a._Code(t.code)) })
          }),
            ((r = t || (e.Type = t = {}))[(r.Num = 0)] = "Num"),
            (r[(r.Str = 1)] = "Str"),
            (e.getErrorPath = function (e, r, a) {
              if (e instanceof o.Name) {
                let s = r === t.Num
                return a
                  ? s
                    ? (0, o._)`"[" + ${e} + "]"`
                    : (0, o._)`"['" + ${e} + "']"`
                  : s
                    ? (0, o._)`"/" + ${e}`
                    : (0, o._)`"/" + ${e}.replace(/~/g, "~0").replace(/\\//g, "~1")`
              }
              return a ? (0, o.getProperty)(e).toString() : "/" + c(e)
            }),
            (e.checkStrictMode = f))
        }),
        c = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = i()
          e.default = {
            data: new t.Name("data"),
            valCxt: new t.Name("valCxt"),
            instancePath: new t.Name("instancePath"),
            parentData: new t.Name("parentData"),
            parentDataProperty: new t.Name("parentDataProperty"),
            rootData: new t.Name("rootData"),
            dynamicAnchors: new t.Name("dynamicAnchors"),
            vErrors: new t.Name("vErrors"),
            errors: new t.Name("errors"),
            this: new t.Name("this"),
            self: new t.Name("self"),
            scope: new t.Name("scope"),
            json: new t.Name("json"),
            jsonPos: new t.Name("jsonPos"),
            jsonLen: new t.Name("jsonLen"),
            jsonPart: new t.Name("jsonPart"),
          }
        }),
        u = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.extendErrors =
              e.resetErrorsCount =
              e.reportExtraError =
              e.reportError =
              e.keyword$DataError =
              e.keywordError =
                void 0))
          let t = i(),
            r = l(),
            o = c()
          function a(e, r) {
            let a = e.const("err", r)
            ;(e.if(
              (0, t._)`${o.default.vErrors} === null`,
              () => e.assign(o.default.vErrors, (0, t._)`[${a}]`),
              (0, t._)`${o.default.vErrors}.push(${a})`,
            ),
              e.code((0, t._)`${o.default.errors}++`))
          }
          function s(e, r) {
            let { gen: o, validateName: a, schemaEnv: s } = e
            s.$async
              ? o.throw((0, t._)`new ${e.ValidationError}(${r})`)
              : (o.assign((0, t._)`${a}.errors`, r), o.return(!1))
          }
          ;((e.keywordError = { message: ({ keyword: e }) => (0, t.str)`must pass "${e}" keyword validation` }),
            (e.keyword$DataError = {
              message: ({ keyword: e, schemaType: r }) =>
                r ? (0, t.str)`"${e}" keyword must be ${r} ($data)` : (0, t.str)`"${e}" keyword is invalid ($data)`,
            }),
            (e.reportError = function (r, o = e.keywordError, n, i) {
              let { it: l } = r,
                { gen: c, compositeRule: d, allErrors: p } = l,
                h = u(r, o, n)
              ;(null != i ? i : d || p) ? a(c, h) : s(l, (0, t._)`[${h}]`)
            }),
            (e.reportExtraError = function (t, r = e.keywordError, n) {
              let { it: i } = t,
                { gen: l, compositeRule: c, allErrors: d } = i
              ;(a(l, u(t, r, n)), c || d || s(i, o.default.vErrors))
            }),
            (e.resetErrorsCount = function (e, r) {
              ;(e.assign(o.default.errors, r),
                e.if((0, t._)`${o.default.vErrors} !== null`, () =>
                  e.if(
                    r,
                    () => e.assign((0, t._)`${o.default.vErrors}.length`, r),
                    () => e.assign(o.default.vErrors, null),
                  ),
                ))
            }),
            (e.extendErrors = function ({ gen: e, keyword: r, schemaValue: a, data: s, errsCount: n, it: i }) {
              if (void 0 === n) throw Error("ajv implementation error")
              let l = e.name("err")
              e.forRange("i", n, o.default.errors, (n) => {
                ;(e.const(l, (0, t._)`${o.default.vErrors}[${n}]`),
                  e.if((0, t._)`${l}.instancePath === undefined`, () =>
                    e.assign((0, t._)`${l}.instancePath`, (0, t.strConcat)(o.default.instancePath, i.errorPath)),
                  ),
                  e.assign((0, t._)`${l}.schemaPath`, (0, t.str)`${i.errSchemaPath}/${r}`),
                  i.opts.verbose && (e.assign((0, t._)`${l}.schema`, a), e.assign((0, t._)`${l}.data`, s)))
              })
            }))
          let n = {
            keyword: new t.Name("keyword"),
            schemaPath: new t.Name("schemaPath"),
            params: new t.Name("params"),
            propertyName: new t.Name("propertyName"),
            message: new t.Name("message"),
            schema: new t.Name("schema"),
            parentSchema: new t.Name("parentSchema"),
          }
          function u(e, a, s) {
            let { createErrors: i } = e.it
            return !1 === i
              ? (0, t._)`{}`
              : (function (e, a, s = {}) {
                  let { gen: i, it: l } = e,
                    c = [
                      (function ({ errorPath: e }, { instancePath: a }) {
                        let s = a ? (0, t.str)`${e}${(0, r.getErrorPath)(a, r.Type.Str)}` : e
                        return [o.default.instancePath, (0, t.strConcat)(o.default.instancePath, s)]
                      })(l, s),
                      (function ({ keyword: e, it: { errSchemaPath: o } }, { schemaPath: a, parentSchema: s }) {
                        let i = s ? o : (0, t.str)`${o}/${e}`
                        return (a && (i = (0, t.str)`${i}${(0, r.getErrorPath)(a, r.Type.Str)}`), [n.schemaPath, i])
                      })(e, s),
                    ]
                  return (
                    (function (e, { params: r, message: a }, s) {
                      let { keyword: i, data: l, schemaValue: c, it: u } = e,
                        { opts: d, propertyName: p, topSchemaRef: h, schemaPath: m } = u
                      ;(s.push([n.keyword, i], [n.params, "function" == typeof r ? r(e) : r || (0, t._)`{}`]),
                        d.messages && s.push([n.message, "function" == typeof a ? a(e) : a]),
                        d.verbose && s.push([n.schema, c], [n.parentSchema, (0, t._)`${h}${m}`], [o.default.data, l]),
                        p && s.push([n.propertyName, p]))
                    })(e, a, c),
                    i.object(...c)
                  )
                })(e, a, s)
          }
        }),
        d = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.boolOrEmptySchema = e.topBoolOrEmptySchema = void 0))
          let t = u(),
            r = i(),
            o = c(),
            a = { message: "boolean schema is false" }
          function s(e, r) {
            let { gen: o, data: s } = e
            ;(0, t.reportError)(
              {
                gen: o,
                keyword: "false schema",
                data: s,
                schema: !1,
                schemaCode: !1,
                schemaValue: !1,
                params: {},
                it: e,
              },
              a,
              void 0,
              r,
            )
          }
          ;((e.topBoolOrEmptySchema = function (e) {
            let { gen: t, schema: a, validateName: n } = e
            !1 === a
              ? s(e, !1)
              : "object" == typeof a && !0 === a.$async
                ? t.return(o.default.data)
                : (t.assign((0, r._)`${n}.errors`, null), t.return(!0))
          }),
            (e.boolOrEmptySchema = function (e, t) {
              let { gen: r, schema: o } = e
              !1 === o ? (r.var(t, !1), s(e)) : r.var(t, !0)
            }))
        }),
        p = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.getRules = e.isJSONType = void 0))
          let t = new Set(["string", "number", "integer", "boolean", "null", "object", "array"])
          ;((e.isJSONType = function (e) {
            return "string" == typeof e && t.has(e)
          }),
            (e.getRules = function () {
              let e = {
                number: { type: "number", rules: [] },
                string: { type: "string", rules: [] },
                array: { type: "array", rules: [] },
                object: { type: "object", rules: [] },
              }
              return {
                types: { ...e, integer: !0, boolean: !0, null: !0 },
                rules: [{ rules: [] }, e.number, e.string, e.array, e.object],
                post: { rules: [] },
                all: {},
                keywords: {},
              }
            }))
        }),
        h = (0, o.t)((e) => {
          function t(e, t) {
            return t.rules.some((t) => r(e, t))
          }
          function r(e, t) {
            var r
            return (
              void 0 !== e[t.keyword] ||
              (null == (r = t.definition.implements) ? void 0 : r.some((t) => void 0 !== e[t]))
            )
          }
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.shouldUseRule = e.shouldUseGroup = e.schemaHasRulesForType = void 0),
            (e.schemaHasRulesForType = function ({ schema: e, self: r }, o) {
              let a = r.RULES.types[o]
              return a && !0 !== a && t(e, a)
            }),
            (e.shouldUseGroup = t),
            (e.shouldUseRule = r))
        }),
        m = (0, o.t)((e) => {
          var t, r
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.reportTypeError =
              e.checkDataTypes =
              e.checkDataType =
              e.coerceAndCheckDataType =
              e.getJSONTypes =
              e.getSchemaTypes =
              e.DataType =
                void 0))
          let o = p(),
            a = h(),
            s = u(),
            n = i(),
            c = l()
          function d(e) {
            let t = Array.isArray(e) ? e : e ? [e] : []
            if (t.every(o.isJSONType)) return t
            throw Error("type must be JSONType or JSONType[]: " + t.join(","))
          }
          ;(((r = t || (e.DataType = t = {}))[(r.Correct = 0)] = "Correct"),
            (r[(r.Wrong = 1)] = "Wrong"),
            (e.getSchemaTypes = function (e) {
              let t = d(e.type)
              if (t.includes("null")) {
                if (!1 === e.nullable) throw Error("type: null contradicts nullable: false")
              } else {
                if (!t.length && void 0 !== e.nullable) throw Error('"nullable" cannot be used without "type"')
                !0 === e.nullable && t.push("null")
              }
              return t
            }),
            (e.getJSONTypes = d),
            (e.coerceAndCheckDataType = function (e, r) {
              var o, s
              let { gen: i, data: l, opts: c } = e,
                u = ((o = r), (s = c.coerceTypes) ? o.filter((e) => m.has(e) || ("array" === s && "array" === e)) : []),
                d = r.length > 0 && !(0 === u.length && 1 === r.length && (0, a.schemaHasRulesForType)(e, r[0]))
              if (d) {
                let o = g(r, l, c.strictNumbers, t.Wrong)
                i.if(o, () => {
                  u.length
                    ? (function (e, t, r) {
                        let { gen: o, data: a, opts: s } = e,
                          i = o.let("dataType", (0, n._)`typeof ${a}`),
                          l = o.let("coerced", (0, n._)`undefined`)
                        for (let e of ("array" === s.coerceTypes &&
                          o.if((0, n._)`${i} == 'object' && Array.isArray(${a}) && ${a}.length == 1`, () =>
                            o
                              .assign(a, (0, n._)`${a}[0]`)
                              .assign(i, (0, n._)`typeof ${a}`)
                              .if(g(t, a, s.strictNumbers), () => o.assign(l, a)),
                          ),
                        o.if((0, n._)`${l} !== undefined`),
                        r))
                          (m.has(e) || ("array" === e && "array" === s.coerceTypes)) &&
                            (function (e) {
                              switch (e) {
                                case "string":
                                  o.elseIf((0, n._)`${i} == "number" || ${i} == "boolean"`)
                                    .assign(l, (0, n._)`"" + ${a}`)
                                    .elseIf((0, n._)`${a} === null`)
                                    .assign(l, (0, n._)`""`)
                                  return
                                case "number":
                                  o.elseIf(
                                    (0, n._)`${i} == "boolean" || ${a} === null
              || (${i} == "string" && ${a} && ${a} == +${a})`,
                                  ).assign(l, (0, n._)`+${a}`)
                                  return
                                case "integer":
                                  o.elseIf(
                                    (0, n._)`${i} === "boolean" || ${a} === null
              || (${i} === "string" && ${a} && ${a} == +${a} && !(${a} % 1))`,
                                  ).assign(l, (0, n._)`+${a}`)
                                  return
                                case "boolean":
                                  o.elseIf((0, n._)`${a} === "false" || ${a} === 0 || ${a} === null`)
                                    .assign(l, !1)
                                    .elseIf((0, n._)`${a} === "true" || ${a} === 1`)
                                    .assign(l, !0)
                                  return
                                case "null":
                                  ;(o.elseIf((0, n._)`${a} === "" || ${a} === 0 || ${a} === false`), o.assign(l, null))
                                  return
                                case "array":
                                  o.elseIf(
                                    (0, n._)`${i} === "string" || ${i} === "number"
              || ${i} === "boolean" || ${a} === null`,
                                  ).assign(l, (0, n._)`[${a}]`)
                              }
                            })(e)
                        ;(o.else(),
                          v(e),
                          o.endIf(),
                          o.if((0, n._)`${l} !== undefined`, () => {
                            ;(o.assign(a, l),
                              (function ({ gen: e, parentData: t, parentDataProperty: r }, o) {
                                e.if((0, n._)`${t} !== undefined`, () => e.assign((0, n._)`${t}[${r}]`, o))
                              })(e, l))
                          }))
                      })(e, r, u)
                    : v(e)
                })
              }
              return d
            }))
          let m = new Set(["string", "number", "integer", "boolean", "null"])
          function f(e, r, o, a = t.Correct) {
            let s,
              i = a === t.Correct ? n.operators.EQ : n.operators.NEQ
            switch (e) {
              case "null":
                return (0, n._)`${r} ${i} null`
              case "array":
                s = (0, n._)`Array.isArray(${r})`
                break
              case "object":
                s = (0, n._)`${r} && typeof ${r} == "object" && !Array.isArray(${r})`
                break
              case "integer":
                s = l((0, n._)`!(${r} % 1) && !isNaN(${r})`)
                break
              case "number":
                s = l()
                break
              default:
                return (0, n._)`typeof ${r} ${i} ${e}`
            }
            return a === t.Correct ? s : (0, n.not)(s)
            function l(e = n.nil) {
              return (0, n.and)((0, n._)`typeof ${r} == "number"`, e, o ? (0, n._)`isFinite(${r})` : n.nil)
            }
          }
          function g(e, t, r, o) {
            let a
            if (1 === e.length) return f(e[0], t, r, o)
            let s = (0, c.toHash)(e)
            if (s.array && s.object) {
              let e = (0, n._)`typeof ${t} != "object"`
              ;((a = s.null ? e : (0, n._)`!${t} || ${e}`), delete s.null, delete s.array, delete s.object)
            } else a = n.nil
            for (let e in (s.number && delete s.integer, s)) a = (0, n.and)(a, f(e, t, r, o))
            return a
          }
          ;((e.checkDataType = f), (e.checkDataTypes = g))
          let y = {
            message: ({ schema: e }) => `must be ${e}`,
            params: ({ schema: e, schemaValue: t }) =>
              "string" == typeof e ? (0, n._)`{type: ${e}}` : (0, n._)`{type: ${t}}`,
          }
          function v(e) {
            let t = (function (e) {
              let { gen: t, data: r, schema: o } = e,
                a = (0, c.schemaRefOrVal)(e, o, "type")
              return {
                gen: t,
                keyword: "type",
                data: r,
                schema: o.type,
                schemaCode: a,
                schemaValue: a,
                parentSchema: o,
                params: {},
                it: e,
              }
            })(e)
            ;(0, s.reportError)(t, y)
          }
          e.reportTypeError = v
        }),
        f = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.assignDefaults = void 0))
          let t = i(),
            r = l()
          function o(e, o, a) {
            let { gen: s, compositeRule: n, data: i, opts: l } = e
            if (void 0 === a) return
            let c = (0, t._)`${i}${(0, t.getProperty)(o)}`
            if (n) return void (0, r.checkStrictMode)(e, `default is ignored for: ${c}`)
            let u = (0, t._)`${c} === undefined`
            ;("empty" === l.useDefaults && (u = (0, t._)`${u} || ${c} === null || ${c} === ""`),
              s.if(u, (0, t._)`${c} = ${(0, t.stringify)(a)}`))
          }
          e.assignDefaults = function (e, t) {
            let { properties: r, items: a } = e.schema
            if ("object" === t && r) for (let t in r) o(e, t, r[t].default)
            else "array" === t && Array.isArray(a) && a.forEach((t, r) => o(e, r, t.default))
          }
        }),
        g = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.validateUnion =
              e.validateArray =
              e.usePattern =
              e.callValidateCode =
              e.schemaProperties =
              e.allSchemaProperties =
              e.noPropertyInData =
              e.propertyInData =
              e.isOwnProperty =
              e.hasPropFunc =
              e.reportMissingProp =
              e.checkMissingProp =
              e.checkReportMissingProp =
                void 0))
          let t = i(),
            r = l(),
            o = c(),
            a = l()
          function s(e) {
            return e.scopeValue("func", {
              ref: Object.prototype.hasOwnProperty,
              code: (0, t._)`Object.prototype.hasOwnProperty`,
            })
          }
          function n(e, r, o) {
            return (0, t._)`${s(e)}.call(${r}, ${o})`
          }
          function u(e, r, o, a) {
            let s = (0, t._)`${r}${(0, t.getProperty)(o)} === undefined`
            return a ? (0, t.or)(s, (0, t.not)(n(e, r, o))) : s
          }
          function d(e) {
            return e ? Object.keys(e).filter((e) => "__proto__" !== e) : []
          }
          ;((e.checkReportMissingProp = function (e, r) {
            let { gen: o, data: a, it: s } = e
            o.if(u(o, a, r, s.opts.ownProperties), () => {
              ;(e.setParams({ missingProperty: (0, t._)`${r}` }, !0), e.error())
            })
          }),
            (e.checkMissingProp = function ({ gen: e, data: r, it: { opts: o } }, a, s) {
              return (0, t.or)(...a.map((a) => (0, t.and)(u(e, r, a, o.ownProperties), (0, t._)`${s} = ${a}`)))
            }),
            (e.reportMissingProp = function (e, t) {
              ;(e.setParams({ missingProperty: t }, !0), e.error())
            }),
            (e.hasPropFunc = s),
            (e.isOwnProperty = n),
            (e.propertyInData = function (e, r, o, a) {
              let s = (0, t._)`${r}${(0, t.getProperty)(o)} !== undefined`
              return a ? (0, t._)`${s} && ${n(e, r, o)}` : s
            }),
            (e.noPropertyInData = u),
            (e.allSchemaProperties = d),
            (e.schemaProperties = function (e, t) {
              return d(t).filter((o) => !(0, r.alwaysValidSchema)(e, t[o]))
            }),
            (e.callValidateCode = function (
              { schemaCode: e, data: r, it: { gen: a, topSchemaRef: s, schemaPath: n, errorPath: i }, it: l },
              c,
              u,
              d,
            ) {
              let p = d ? (0, t._)`${e}, ${r}, ${s}${n}` : r,
                h = [
                  [o.default.instancePath, (0, t.strConcat)(o.default.instancePath, i)],
                  [o.default.parentData, l.parentData],
                  [o.default.parentDataProperty, l.parentDataProperty],
                  [o.default.rootData, o.default.rootData],
                ]
              l.opts.dynamicRef && h.push([o.default.dynamicAnchors, o.default.dynamicAnchors])
              let m = (0, t._)`${p}, ${a.object(...h)}`
              return u !== t.nil ? (0, t._)`${c}.call(${u}, ${m})` : (0, t._)`${c}(${m})`
            }))
          let p = (0, t._)`new RegExp`
          ;((e.usePattern = function ({ gen: e, it: { opts: r } }, o) {
            let s = r.unicodeRegExp ? "u" : "",
              { regExp: n } = r.code,
              i = n(o, s)
            return e.scopeValue("pattern", {
              key: i.toString(),
              ref: i,
              code: (0, t._)`${"new RegExp" === n.code ? p : (0, a.useFunc)(e, n)}(${o}, ${s})`,
            })
          }),
            (e.validateArray = function (e) {
              let { gen: o, data: a, keyword: s, it: n } = e,
                i = o.name("valid")
              if (n.allErrors) {
                let e = o.let("valid", !0)
                return (l(() => o.assign(e, !1)), e)
              }
              return (o.var(i, !0), l(() => o.break()), i)
              function l(n) {
                let l = o.const("len", (0, t._)`${a}.length`)
                o.forRange("i", 0, l, (a) => {
                  ;(e.subschema({ keyword: s, dataProp: a, dataPropType: r.Type.Num }, i), o.if((0, t.not)(i), n))
                })
              }
            }),
            (e.validateUnion = function (e) {
              let { gen: o, schema: a, keyword: s, it: n } = e
              if (!Array.isArray(a)) throw Error("ajv implementation error")
              if (a.some((e) => (0, r.alwaysValidSchema)(n, e)) && !n.opts.unevaluated) return
              let i = o.let("valid", !1),
                l = o.name("_valid")
              ;(o.block(() =>
                a.forEach((r, a) => {
                  let n = e.subschema({ keyword: s, schemaProp: a, compositeRule: !0 }, l)
                  ;(o.assign(i, (0, t._)`${i} || ${l}`), e.mergeValidEvaluated(n, l) || o.if((0, t.not)(i)))
                }),
              ),
                e.result(
                  i,
                  () => e.reset(),
                  () => e.error(!0),
                ))
            }))
        }),
        y = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.validateKeywordUsage = e.validSchemaType = e.funcKeywordCode = e.macroKeywordCode = void 0))
          let t = i(),
            r = c(),
            o = g(),
            a = u()
          function s(e) {
            let { gen: r, data: o, it: a } = e
            r.if(a.parentData, () => r.assign(o, (0, t._)`${a.parentData}[${a.parentDataProperty}]`))
          }
          function n(e, r, o) {
            if (void 0 === o) throw Error(`keyword "${r}" failed to compile`)
            return e.scopeValue("keyword", "function" == typeof o ? { ref: o } : { ref: o, code: (0, t.stringify)(o) })
          }
          ;((e.macroKeywordCode = function (e, r) {
            let { gen: o, keyword: a, schema: s, parentSchema: i, it: l } = e,
              c = r.macro.call(l.self, s, i, l),
              u = n(o, a, c)
            !1 !== l.opts.validateSchema && l.self.validateSchema(c, !0)
            let d = o.name("valid")
            ;(e.subschema(
              {
                schema: c,
                schemaPath: t.nil,
                errSchemaPath: `${l.errSchemaPath}/${a}`,
                topSchemaRef: u,
                compositeRule: !0,
              },
              d,
            ),
              e.pass(d, () => e.error(!0)))
          }),
            (e.funcKeywordCode = function (e, i) {
              var l
              let { gen: c, keyword: u, schema: d, parentSchema: p, $data: h, it: m } = e
              !(function ({ schemaEnv: e }, t) {
                if (t.async && !e.$async) throw Error("async keyword in sync schema")
              })(m, i)
              let f = n(c, u, !h && i.compile ? i.compile.call(m.self, d, p, m) : i.validate),
                g = c.let("valid")
              function y(a = i.async ? (0, t._)`await ` : t.nil) {
                let s = m.opts.passContext ? r.default.this : r.default.self,
                  n = !(("compile" in i && !h) || !1 === i.schema)
                c.assign(g, (0, t._)`${a}${(0, o.callValidateCode)(e, f, s, n)}`, i.modifying)
              }
              function v(e) {
                var r
                c.if((0, t.not)(null != (r = i.valid) ? r : g), e)
              }
              ;(e.block$data(g, function () {
                if (!1 === i.errors) (y(), i.modifying && s(e), v(() => e.error()))
                else {
                  let o,
                    n,
                    l = i.async
                      ? ((o = c.let("ruleErrs", null)),
                        c.try(
                          () => y((0, t._)`await `),
                          (e) =>
                            c.assign(g, !1).if(
                              (0, t._)`${e} instanceof ${m.ValidationError}`,
                              () => c.assign(o, (0, t._)`${e}.errors`),
                              () => c.throw(e),
                            ),
                        ),
                        o)
                      : ((n = (0, t._)`${f}.errors`), c.assign(n, null), y(t.nil), n)
                  ;(i.modifying && s(e),
                    v(() =>
                      (function (e, o) {
                        let { gen: s } = e
                        s.if(
                          (0, t._)`Array.isArray(${o})`,
                          () => {
                            ;(s
                              .assign(
                                r.default.vErrors,
                                (0, t._)`${r.default.vErrors} === null ? ${o} : ${r.default.vErrors}.concat(${o})`,
                              )
                              .assign(r.default.errors, (0, t._)`${r.default.vErrors}.length`),
                              (0, a.extendErrors)(e))
                          },
                          () => e.error(),
                        )
                      })(e, l),
                    ))
                }
              }),
                e.ok(null != (l = i.valid) ? l : g))
            }),
            (e.validSchemaType = function (e, t, r = !1) {
              return (
                !t.length ||
                t.some((t) =>
                  "array" === t
                    ? Array.isArray(e)
                    : "object" === t
                      ? e && "object" == typeof e && !Array.isArray(e)
                      : typeof e == t || (r && void 0 === e),
                )
              )
            }),
            (e.validateKeywordUsage = function ({ schema: e, opts: t, self: r, errSchemaPath: o }, a, s) {
              if (Array.isArray(a.keyword) ? !a.keyword.includes(s) : a.keyword !== s)
                throw Error("ajv implementation error")
              let n = a.dependencies
              if (null == n ? void 0 : n.some((t) => !Object.prototype.hasOwnProperty.call(e, t)))
                throw Error(`parent schema must have dependencies of ${s}: ${n.join(",")}`)
              if (a.validateSchema && !a.validateSchema(e[s])) {
                let e = `keyword "${s}" value is invalid at path "${o}": ` + r.errorsText(a.validateSchema.errors)
                if ("log" === t.validateSchema) r.logger.error(e)
                else throw Error(e)
              }
            }))
        }),
        v = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.extendSubschemaMode = e.extendSubschemaData = e.getSubschema = void 0))
          let t = i(),
            r = l()
          ;((e.getSubschema = function (
            e,
            { keyword: o, schemaProp: a, schema: s, schemaPath: n, errSchemaPath: i, topSchemaRef: l },
          ) {
            if (void 0 !== o && void 0 !== s) throw Error('both "keyword" and "schema" passed, only one allowed')
            if (void 0 !== o) {
              let s = e.schema[o]
              return void 0 === a
                ? {
                    schema: s,
                    schemaPath: (0, t._)`${e.schemaPath}${(0, t.getProperty)(o)}`,
                    errSchemaPath: `${e.errSchemaPath}/${o}`,
                  }
                : {
                    schema: s[a],
                    schemaPath: (0, t._)`${e.schemaPath}${(0, t.getProperty)(o)}${(0, t.getProperty)(a)}`,
                    errSchemaPath: `${e.errSchemaPath}/${o}/${(0, r.escapeFragment)(a)}`,
                  }
            }
            if (void 0 !== s) {
              if (void 0 === n || void 0 === i || void 0 === l)
                throw Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"')
              return { schema: s, schemaPath: n, topSchemaRef: l, errSchemaPath: i }
            }
            throw Error('either "keyword" or "schema" must be passed')
          }),
            (e.extendSubschemaData = function (
              e,
              o,
              { dataProp: a, dataPropType: s, data: n, dataTypes: i, propertyName: l },
            ) {
              if (void 0 !== n && void 0 !== a) throw Error('both "data" and "dataProp" passed, only one allowed')
              let { gen: c } = o
              if (void 0 !== a) {
                let { errorPath: n, dataPathArr: i, opts: l } = o
                ;(u(c.let("data", (0, t._)`${o.data}${(0, t.getProperty)(a)}`, !0)),
                  (e.errorPath = (0, t.str)`${n}${(0, r.getErrorPath)(a, s, l.jsPropertySyntax)}`),
                  (e.parentDataProperty = (0, t._)`${a}`),
                  (e.dataPathArr = [...i, e.parentDataProperty]))
              }
              function u(t) {
                ;((e.data = t),
                  (e.dataLevel = o.dataLevel + 1),
                  (e.dataTypes = []),
                  (o.definedProperties = new Set()),
                  (e.parentData = o.data),
                  (e.dataNames = [...o.dataNames, t]))
              }
              ;(void 0 !== n &&
                (u(n instanceof t.Name ? n : c.let("data", n, !0)), void 0 !== l && (e.propertyName = l)),
                i && (e.dataTypes = i))
            }),
            (e.extendSubschemaMode = function (
              e,
              { jtdDiscriminator: t, jtdMetadata: r, compositeRule: o, createErrors: a, allErrors: s },
            ) {
              ;(void 0 !== o && (e.compositeRule = o),
                void 0 !== a && (e.createErrors = a),
                void 0 !== s && (e.allErrors = s),
                (e.jtdDiscriminator = t),
                (e.jtdMetadata = r))
            }))
        }),
        _ = (0, o.t)((e, t) => {
          t.exports = function e(t, r) {
            if (t === r) return !0
            if (t && r && "object" == typeof t && "object" == typeof r) {
              if (t.constructor !== r.constructor) return !1
              if (Array.isArray(t)) {
                if ((o = t.length) != r.length) return !1
                for (a = o; 0 != a--;) if (!e(t[a], r[a])) return !1
                return !0
              }
              if (t.constructor === RegExp) return t.source === r.source && t.flags === r.flags
              if (t.valueOf !== Object.prototype.valueOf) return t.valueOf() === r.valueOf()
              if (t.toString !== Object.prototype.toString) return t.toString() === r.toString()
              if ((o = (s = Object.keys(t)).length) !== Object.keys(r).length) return !1
              for (a = o; 0 != a--;) if (!Object.prototype.hasOwnProperty.call(r, s[a])) return !1
              for (a = o; 0 != a--;) {
                var o,
                  a,
                  s,
                  n = s[a]
                if (!e(t[n], r[n])) return !1
              }
              return !0
            }
            return t != t && r != r
          }
        }),
        S = (0, o.t)((e, t) => {
          var r = (t.exports = function (e, t, o) {
            "function" == typeof t && ((o = t), (t = {}))
            var a = "function" == typeof (o = t.cb || o) ? o : o.pre || function () {}
            !(function e(t, o, a, s, n, i, l, c, u, d) {
              if (s && "object" == typeof s && !Array.isArray(s)) {
                for (var p in (o(s, n, i, l, c, u, d), s)) {
                  var h = s[p]
                  if (Array.isArray(h)) {
                    if (p in r.arrayKeywords)
                      for (var m = 0; m < h.length; m++) e(t, o, a, h[m], n + "/" + p + "/" + m, i, n, p, s, m)
                  } else if (p in r.propsKeywords) {
                    if (h && "object" == typeof h)
                      for (var f in h)
                        e(t, o, a, h[f], n + "/" + p + "/" + f.replace(/~/g, "~0").replace(/\//g, "~1"), i, n, p, s, f)
                  } else
                    (p in r.keywords || (t.allKeys && !(p in r.skipKeywords))) && e(t, o, a, h, n + "/" + p, i, n, p, s)
                }
                a(s, n, i, l, c, u, d)
              }
            })(t, a, o.post || function () {}, e, "", e)
          })
          ;((r.keywords = {
            additionalItems: !0,
            items: !0,
            contains: !0,
            additionalProperties: !0,
            propertyNames: !0,
            not: !0,
            if: !0,
            then: !0,
            else: !0,
          }),
            (r.arrayKeywords = { items: !0, allOf: !0, anyOf: !0, oneOf: !0 }),
            (r.propsKeywords = { $defs: !0, definitions: !0, properties: !0, patternProperties: !0, dependencies: !0 }),
            (r.skipKeywords = {
              default: !0,
              enum: !0,
              const: !0,
              required: !0,
              maximum: !0,
              minimum: !0,
              exclusiveMaximum: !0,
              exclusiveMinimum: !0,
              multipleOf: !0,
              maxLength: !0,
              minLength: !0,
              pattern: !0,
              format: !0,
              maxItems: !0,
              minItems: !0,
              uniqueItems: !0,
              maxProperties: !0,
              minProperties: !0,
            }))
        }),
        b = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.getSchemaRefs = e.resolveUrl = e.normalizeId = e._getFullPath = e.getFullPath = e.inlineRef = void 0))
          let t = l(),
            r = _(),
            o = S(),
            a = new Set([
              "type",
              "format",
              "pattern",
              "maxLength",
              "minLength",
              "maxProperties",
              "minProperties",
              "maxItems",
              "minItems",
              "maximum",
              "minimum",
              "uniqueItems",
              "multipleOf",
              "required",
              "enum",
              "const",
            ])
          e.inlineRef = function (e, r = !0) {
            return (
              "boolean" == typeof e ||
              (!0 === r
                ? !(function e(t) {
                    for (let r in t) {
                      if (s.has(r)) return !0
                      let o = t[r]
                      if ((Array.isArray(o) && o.some(e)) || ("object" == typeof o && e(o))) return !0
                    }
                    return !1
                  })(e)
                : !!r &&
                  (function e(r) {
                    let o = 0
                    for (let s in r)
                      if (
                        "$ref" === s ||
                        (o++,
                        !a.has(s) &&
                          ("object" == typeof r[s] && (0, t.eachItem)(r[s], (t) => (o += e(t))), 1 / 0 === o))
                      )
                        return 1 / 0
                    return o
                  })(e) <= r)
            )
          }
          let s = new Set(["$ref", "$recursiveRef", "$recursiveAnchor", "$dynamicRef", "$dynamicAnchor"])
          function n(e, t = "", r) {
            return (!1 !== r && (t = u(t)), i(e, e.parse(t)))
          }
          function i(e, t) {
            return e.serialize(t).split("#")[0] + "#"
          }
          ;((e.getFullPath = n), (e._getFullPath = i))
          let c = /#\/?$/
          function u(e) {
            return e ? e.replace(c, "") : ""
          }
          ;((e.normalizeId = u),
            (e.resolveUrl = function (e, t, r) {
              return ((r = u(r)), e.resolve(t, r))
            }))
          let d = /^[a-z_][-a-z0-9._]*$/i
          e.getSchemaRefs = function (e, t) {
            if ("boolean" == typeof e) return {}
            let { schemaId: a, uriResolver: s } = this.opts,
              i = u(e[a] || t),
              l = { "": i },
              c = n(s, i, !1),
              p = {},
              h = new Set()
            return (
              o(e, { allKeys: !0 }, (e, t, r, o) => {
                if (void 0 === o) return
                let s = c + t,
                  n = l[o]
                function i(t) {
                  let r = this.opts.uriResolver.resolve
                  if (((t = u(n ? r(n, t) : t)), h.has(t))) throw f(t)
                  h.add(t)
                  let o = this.refs[t]
                  return (
                    "string" == typeof o && (o = this.refs[o]),
                    "object" == typeof o
                      ? m(e, o.schema, t)
                      : t !== u(s) && ("#" === t[0] ? (m(e, p[t], t), (p[t] = e)) : (this.refs[t] = s)),
                    t
                  )
                }
                function g(e) {
                  if ("string" == typeof e) {
                    if (!d.test(e)) throw Error(`invalid anchor "${e}"`)
                    i.call(this, `#${e}`)
                  }
                }
                ;("string" == typeof e[a] && (n = i.call(this, e[a])),
                  g.call(this, e.$anchor),
                  g.call(this, e.$dynamicAnchor),
                  (l[t] = n))
              }),
              p
            )
            function m(e, t, o) {
              if (void 0 !== t && !r(e, t)) throw f(o)
            }
            function f(e) {
              return Error(`reference "${e}" resolves to more than one schema`)
            }
          }
        }),
        P = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.getData = e.KeywordCxt = e.validateFunctionCode = void 0))
          let t = d(),
            r = m(),
            o = h(),
            a = m(),
            s = f(),
            n = y(),
            p = v(),
            g = i(),
            _ = c(),
            S = b(),
            P = l(),
            $ = u()
          function w({ gen: e, validateName: t, schema: r, schemaEnv: o, opts: a }, s) {
            var n
            a.code.es5
              ? e.func(t, (0, g._)`${_.default.data}, ${_.default.valCxt}`, o.$async, () => {
                  var t, o
                  ;(e.code((0, g._)`"use strict"; ${R(r, a)}`),
                    (t = e),
                    (o = a),
                    t.if(
                      _.default.valCxt,
                      () => {
                        ;(t.var(_.default.instancePath, (0, g._)`${_.default.valCxt}.${_.default.instancePath}`),
                          t.var(_.default.parentData, (0, g._)`${_.default.valCxt}.${_.default.parentData}`),
                          t.var(
                            _.default.parentDataProperty,
                            (0, g._)`${_.default.valCxt}.${_.default.parentDataProperty}`,
                          ),
                          t.var(_.default.rootData, (0, g._)`${_.default.valCxt}.${_.default.rootData}`),
                          o.dynamicRef &&
                            t.var(_.default.dynamicAnchors, (0, g._)`${_.default.valCxt}.${_.default.dynamicAnchors}`))
                      },
                      () => {
                        ;(t.var(_.default.instancePath, (0, g._)`""`),
                          t.var(_.default.parentData, (0, g._)`undefined`),
                          t.var(_.default.parentDataProperty, (0, g._)`undefined`),
                          t.var(_.default.rootData, _.default.data),
                          o.dynamicRef && t.var(_.default.dynamicAnchors, (0, g._)`{}`))
                      },
                    ),
                    e.code(s))
                })
              : e.func(
                  t,
                  (0,
                  g._)`${_.default.data}, ${((n = a), (0, g._)`{${_.default.instancePath}="", ${_.default.parentData}, ${_.default.parentDataProperty}, ${_.default.rootData}=${_.default.data}${n.dynamicRef ? (0, g._)`, ${_.default.dynamicAnchors}={}` : g.nil}}={}`)}`,
                  o.$async,
                  () => e.code(R(r, a)).code(s),
                )
          }
          function R(e, t) {
            let r = "object" == typeof e && e[t.schemaId]
            return r && (t.code.source || t.code.process) ? (0, g._)`/*# sourceURL=${r} */` : g.nil
          }
          function j({ schema: e, self: t }) {
            if ("boolean" == typeof e) return !e
            for (let r in e) if (t.RULES.all[r]) return !0
            return !1
          }
          function k(e) {
            return "boolean" != typeof e.schema
          }
          function I(e) {
            ;((0, P.checkUnknownRules)(e),
              (function (e) {
                let { schema: t, errSchemaPath: r, opts: o, self: a } = e
                t.$ref &&
                  o.ignoreKeywordsWithRef &&
                  (0, P.schemaHasRulesButRef)(t, a.RULES) &&
                  a.logger.warn(`$ref: keywords ignored in schema at path "${r}"`)
              })(e))
          }
          function C(e, t) {
            if (e.opts.jtd) return x(e, [], !1, t)
            let o = (0, r.getSchemaTypes)(e.schema)
            x(e, o, !(0, r.coerceAndCheckDataType)(e, o), t)
          }
          function E({ gen: e, schemaEnv: t, schema: r, errSchemaPath: o, opts: a }) {
            let s = r.$comment
            if (!0 === a.$comment) e.code((0, g._)`${_.default.self}.logger.log(${s})`)
            else if ("function" == typeof a.$comment) {
              let r = (0, g.str)`${o}/$comment`,
                a = e.scopeValue("root", { ref: t.root })
              e.code((0, g._)`${_.default.self}.opts.$comment(${s}, ${r}, ${a}.schema)`)
            }
          }
          function x(e, t, r, s) {
            var n, i, l, c
            let { gen: u, schema: d, data: p, allErrors: h, opts: m, self: f } = e,
              { RULES: y } = f
            if (d.$ref && (m.ignoreKeywordsWithRef || !(0, P.schemaHasRulesButRef)(d, y)))
              return void u.block(() => M(e, "$ref", y.all.$ref.definition))
            function v(n) {
              ;(0, o.shouldUseGroup)(d, n) &&
                (n.type
                  ? (u.if((0, a.checkDataType)(n.type, p, m.strictNumbers)),
                    T(e, n),
                    1 === t.length && t[0] === n.type && r && (u.else(), (0, a.reportTypeError)(e)),
                    u.endIf())
                  : T(e, n),
                h || u.if((0, g._)`${_.default.errors} === ${s || 0}`))
            }
            ;(m.jtd ||
              ((n = e),
              (i = t),
              !n.schemaEnv.meta &&
                n.opts.strictTypes &&
                ((function (e, t) {
                  if (t.length) {
                    if (!e.dataTypes.length) {
                      e.dataTypes = t
                      return
                    }
                    ;(t.forEach((t) => {
                      q(e.dataTypes, t) || O(e, `type "${t}" not allowed by context "${e.dataTypes.join(",")}"`)
                    }),
                      (function (e, t) {
                        let r = []
                        for (let o of e.dataTypes)
                          q(t, o) ? r.push(o) : t.includes("integer") && "number" === o && r.push("integer")
                        e.dataTypes = r
                      })(e, t))
                  }
                })(n, i),
                n.opts.allowUnionTypes ||
                  ((l = n),
                  (c = i).length > 1 &&
                    !(2 === c.length && c.includes("null")) &&
                    O(l, "use allowUnionTypes to allow union type keyword")),
                (function (e, t) {
                  let r = e.self.RULES.all
                  for (let a in r) {
                    let s = r[a]
                    if ("object" == typeof s && (0, o.shouldUseRule)(e.schema, s)) {
                      let { type: r } = s.definition
                      r.length &&
                        !r.some((e) => {
                          var r, o
                          return ((r = t), (o = e), r.includes(o) || ("number" === o && r.includes("integer")))
                        }) &&
                        O(e, `missing type "${r.join(",")}" for keyword "${a}"`)
                    }
                  }
                })(n, n.dataTypes))),
              u.block(() => {
                for (let e of y.rules) v(e)
                v(y.post)
              }))
          }
          function T(e, t) {
            let {
              gen: r,
              schema: a,
              opts: { useDefaults: n },
            } = e
            ;(n && (0, s.assignDefaults)(e, t.type),
              r.block(() => {
                for (let r of t.rules) (0, o.shouldUseRule)(a, r) && M(e, r.keyword, r.definition, t.type)
              }))
          }
          function q(e, t) {
            return e.includes(t) || ("integer" === t && e.includes("number"))
          }
          function O(e, t) {
            let r = e.schemaEnv.baseId + e.errSchemaPath
            ;((t += ` at "${r}" (strictTypes)`), (0, P.checkStrictMode)(e, t, e.opts.strictTypes))
          }
          e.validateFunctionCode = function (e) {
            k(e) && (I(e), j(e))
              ? (function (e) {
                  let { schema: t, opts: r, gen: o } = e
                  w(e, () => {
                    ;(r.$comment && t.$comment && E(e),
                      (function (e) {
                        let { schema: t, opts: r } = e
                        void 0 !== t.default &&
                          r.useDefaults &&
                          r.strictSchema &&
                          (0, P.checkStrictMode)(e, "default is ignored in the schema root")
                      })(e),
                      o.let(_.default.vErrors, null),
                      o.let(_.default.errors, 0),
                      r.unevaluated &&
                        (function (e) {
                          let { gen: t, validateName: r } = e
                          ;((e.evaluated = t.const("evaluated", (0, g._)`${r}.evaluated`)),
                            t.if((0, g._)`${e.evaluated}.dynamicProps`, () =>
                              t.assign((0, g._)`${e.evaluated}.props`, (0, g._)`undefined`),
                            ),
                            t.if((0, g._)`${e.evaluated}.dynamicItems`, () =>
                              t.assign((0, g._)`${e.evaluated}.items`, (0, g._)`undefined`),
                            ))
                        })(e),
                      C(e),
                      (function (e) {
                        let { gen: t, schemaEnv: r, validateName: o, ValidationError: a, opts: s } = e
                        r.$async
                          ? t.if(
                              (0, g._)`${_.default.errors} === 0`,
                              () => t.return(_.default.data),
                              () => t.throw((0, g._)`new ${a}(${_.default.vErrors})`),
                            )
                          : (t.assign((0, g._)`${o}.errors`, _.default.vErrors),
                            s.unevaluated &&
                              (function ({ gen: e, evaluated: t, props: r, items: o }) {
                                ;(r instanceof g.Name && e.assign((0, g._)`${t}.props`, r),
                                  o instanceof g.Name && e.assign((0, g._)`${t}.items`, o))
                              })(e),
                            t.return((0, g._)`${_.default.errors} === 0`))
                      })(e))
                  })
                })(e)
              : w(e, () => (0, t.topBoolOrEmptySchema)(e))
          }
          var Y = class {
            constructor(e, t, r) {
              if (
                ((0, n.validateKeywordUsage)(e, t, r),
                (this.gen = e.gen),
                (this.allErrors = e.allErrors),
                (this.keyword = r),
                (this.data = e.data),
                (this.schema = e.schema[r]),
                (this.$data = t.$data && e.opts.$data && this.schema && this.schema.$data),
                (this.schemaValue = (0, P.schemaRefOrVal)(e, this.schema, r, this.$data)),
                (this.schemaType = t.schemaType),
                (this.parentSchema = e.schema),
                (this.params = {}),
                (this.it = e),
                (this.def = t),
                this.$data)
              )
                this.schemaCode = e.gen.const("vSchema", A(this.$data, e))
              else if (
                ((this.schemaCode = this.schemaValue),
                !(0, n.validSchemaType)(this.schema, t.schemaType, t.allowUndefined))
              )
                throw Error(`${r} value must be ${JSON.stringify(t.schemaType)}`)
              ;("code" in t ? t.trackErrors : !1 !== t.errors) &&
                (this.errsCount = e.gen.const("_errs", _.default.errors))
            }
            result(e, t, r) {
              this.failResult((0, g.not)(e), t, r)
            }
            failResult(e, t, r) {
              ;(this.gen.if(e),
                r ? r() : this.error(),
                t
                  ? (this.gen.else(), t(), this.allErrors && this.gen.endIf())
                  : this.allErrors
                    ? this.gen.endIf()
                    : this.gen.else())
            }
            pass(e, t) {
              this.failResult((0, g.not)(e), void 0, t)
            }
            fail(e) {
              if (void 0 === e) {
                ;(this.error(), this.allErrors || this.gen.if(!1))
                return
              }
              ;(this.gen.if(e), this.error(), this.allErrors ? this.gen.endIf() : this.gen.else())
            }
            fail$data(e) {
              if (!this.$data) return this.fail(e)
              let { schemaCode: t } = this
              this.fail((0, g._)`${t} !== undefined && (${(0, g.or)(this.invalid$data(), e)})`)
            }
            error(e, t, r) {
              if (t) {
                ;(this.setParams(t), this._error(e, r), this.setParams({}))
                return
              }
              this._error(e, r)
            }
            _error(e, t) {
              ;(e ? $.reportExtraError : $.reportError)(this, this.def.error, t)
            }
            $dataError() {
              ;(0, $.reportError)(this, this.def.$dataError || $.keyword$DataError)
            }
            reset() {
              if (void 0 === this.errsCount) throw Error('add "trackErrors" to keyword definition')
              ;(0, $.resetErrorsCount)(this.gen, this.errsCount)
            }
            ok(e) {
              this.allErrors || this.gen.if(e)
            }
            setParams(e, t) {
              t ? Object.assign(this.params, e) : (this.params = e)
            }
            block$data(e, t, r = g.nil) {
              this.gen.block(() => {
                ;(this.check$data(e, r), t())
              })
            }
            check$data(e = g.nil, t = g.nil) {
              if (!this.$data) return
              let { gen: r, schemaCode: o, schemaType: a, def: s } = this
              ;(r.if((0, g.or)((0, g._)`${o} === undefined`, t)),
                e !== g.nil && r.assign(e, !0),
                (a.length || s.validateSchema) &&
                  (r.elseIf(this.invalid$data()), this.$dataError(), e !== g.nil && r.assign(e, !1)),
                r.else())
            }
            invalid$data() {
              let { gen: e, schemaCode: t, schemaType: r, def: o, it: s } = this
              return (0, g.or)(
                (function () {
                  if (r.length) {
                    if (!(t instanceof g.Name)) throw Error("ajv implementation error")
                    let e = Array.isArray(r) ? r : [r]
                    return (0, g._)`${(0, a.checkDataTypes)(e, t, s.opts.strictNumbers, a.DataType.Wrong)}`
                  }
                  return g.nil
                })(),
                (function () {
                  if (o.validateSchema) {
                    let r = e.scopeValue("validate$data", { ref: o.validateSchema })
                    return (0, g._)`!${r}(${t})`
                  }
                  return g.nil
                })(),
              )
            }
            subschema(e, r) {
              let o = (0, p.getSubschema)(this.it, e)
              ;((0, p.extendSubschemaData)(o, this.it, e), (0, p.extendSubschemaMode)(o, e))
              let a = { ...this.it, ...o, items: void 0, props: void 0 }
              return (
                !(function (e, r) {
                  if (k(e) && (I(e), j(e)))
                    return (function (e, t) {
                      var r
                      let o,
                        { schema: a, gen: s, opts: n } = e
                      ;(n.$comment && a.$comment && E(e),
                        (o = (r = e).schema[r.opts.schemaId]) &&
                          (r.baseId = (0, S.resolveUrl)(r.opts.uriResolver, r.baseId, o)),
                        (function (e) {
                          if (e.schema.$async && !e.schemaEnv.$async) throw Error("async schema in sync schema")
                        })(e))
                      let i = s.const("_errs", _.default.errors)
                      ;(C(e, i), s.var(t, (0, g._)`${i} === ${_.default.errors}`))
                    })(e, r)
                  ;(0, t.boolOrEmptySchema)(e, r)
                })(a, r),
                a
              )
            }
            mergeEvaluated(e, t) {
              let { it: r, gen: o } = this
              r.opts.unevaluated &&
                (!0 !== r.props && void 0 !== e.props && (r.props = P.mergeEvaluated.props(o, e.props, r.props, t)),
                !0 !== r.items && void 0 !== e.items && (r.items = P.mergeEvaluated.items(o, e.items, r.items, t)))
            }
            mergeValidEvaluated(e, t) {
              let { it: r, gen: o } = this
              if (r.opts.unevaluated && (!0 !== r.props || !0 !== r.items))
                return (o.if(t, () => this.mergeEvaluated(e, g.Name)), !0)
            }
          }
          function M(e, t, r, o) {
            let a = new Y(e, r, t)
            "code" in r
              ? r.code(a, o)
              : a.$data && r.validate
                ? (0, n.funcKeywordCode)(a, r)
                : "macro" in r
                  ? (0, n.macroKeywordCode)(a, r)
                  : (r.compile || r.validate) && (0, n.funcKeywordCode)(a, r)
          }
          e.KeywordCxt = Y
          let N = /^\/(?:[^~]|~0|~1)*$/,
            z = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/
          function A(e, { dataLevel: t, dataNames: r, dataPathArr: o }) {
            let a, s
            if ("" === e) return _.default.rootData
            if ("/" === e[0]) {
              if (!N.test(e)) throw Error(`Invalid JSON-pointer: ${e}`)
              ;((a = e), (s = _.default.rootData))
            } else {
              let n = z.exec(e)
              if (!n) throw Error(`Invalid JSON-pointer: ${e}`)
              let l = +n[1]
              if ("#" === (a = n[2])) {
                if (l >= t) throw Error(i("property/index", l))
                return o[t - l]
              }
              if (l > t) throw Error(i("data", l))
              if (((s = r[t - l]), !a)) return s
            }
            let n = s
            for (let e of a.split("/"))
              e &&
                ((s = (0, g._)`${s}${(0, g.getProperty)((0, P.unescapeJsonPointer)(e))}`), (n = (0, g._)`${n} && ${s}`))
            return n
            function i(e, r) {
              return `Cannot access ${e} ${r} levels up, current level is ${t}`
            }
          }
          e.getData = A
        }),
        $ = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.default = class extends Error {
              constructor(e) {
                ;(super("validation failed"), (this.errors = e), (this.ajv = this.validation = !0))
              }
            }))
        }),
        w = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = b()
          e.default = class extends Error {
            constructor(e, r, o, a) {
              ;(super(a || `can't resolve reference ${o} from id ${r}`),
                (this.missingRef = (0, t.resolveUrl)(e, r, o)),
                (this.missingSchema = (0, t.normalizeId)((0, t.getFullPath)(e, this.missingRef))))
            }
          }
        }),
        R = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.resolveSchema = e.getCompilingSchema = e.resolveRef = e.compileSchema = e.SchemaEnv = void 0))
          let t = i(),
            r = $(),
            o = c(),
            a = b(),
            s = l(),
            n = P()
          var u = class {
            constructor(e) {
              var t
              let r
              ;((this.refs = {}),
                (this.dynamicAnchors = {}),
                "object" == typeof e.schema && (r = e.schema),
                (this.schema = e.schema),
                (this.schemaId = e.schemaId),
                (this.root = e.root || this),
                (this.baseId =
                  null != (t = e.baseId) ? t : (0, a.normalizeId)(null == r ? void 0 : r[e.schemaId || "$id"])),
                (this.schemaPath = e.schemaPath),
                (this.localRefs = e.localRefs),
                (this.meta = e.meta),
                (this.$async = null == r ? void 0 : r.$async),
                (this.refs = {}))
            }
          }
          function d(e) {
            let s,
              i,
              l = h.call(this, e)
            if (l) return l
            let c = (0, a.getFullPath)(this.opts.uriResolver, e.root.baseId),
              { es5: u, lines: d } = this.opts.code,
              { ownProperties: p } = this.opts,
              m = new t.CodeGen(this.scope, { es5: u, lines: d, ownProperties: p })
            e.$async &&
              (s = m.scopeValue("Error", {
                ref: r.default,
                code: (0, t._)`require("ajv/dist/runtime/validation_error").default`,
              }))
            let f = m.scopeName("validate")
            e.validateName = f
            let g = {
              gen: m,
              allErrors: this.opts.allErrors,
              data: o.default.data,
              parentData: o.default.parentData,
              parentDataProperty: o.default.parentDataProperty,
              dataNames: [o.default.data],
              dataPathArr: [t.nil],
              dataLevel: 0,
              dataTypes: [],
              definedProperties: new Set(),
              topSchemaRef: m.scopeValue(
                "schema",
                !0 === this.opts.code.source ? { ref: e.schema, code: (0, t.stringify)(e.schema) } : { ref: e.schema },
              ),
              validateName: f,
              ValidationError: s,
              schema: e.schema,
              schemaEnv: e,
              rootId: c,
              baseId: e.baseId || c,
              schemaPath: t.nil,
              errSchemaPath: e.schemaPath || (this.opts.jtd ? "" : "#"),
              errorPath: (0, t._)`""`,
              opts: this.opts,
              self: this,
            }
            try {
              ;(this._compilations.add(e), (0, n.validateFunctionCode)(g), m.optimize(this.opts.code.optimize))
              let r = m.toString()
              ;((i = `${m.scopeRefs(o.default.scope)}return ${r}`),
                this.opts.code.process && (i = this.opts.code.process(i, e)))
              let a = Function(`${o.default.self}`, `${o.default.scope}`, i)(this, this.scope.get())
              if (
                (this.scope.value(f, { ref: a }),
                (a.errors = null),
                (a.schema = e.schema),
                (a.schemaEnv = e),
                e.$async && (a.$async = !0),
                !0 === this.opts.code.source &&
                  (a.source = { validateName: f, validateCode: r, scopeValues: m._values }),
                this.opts.unevaluated)
              ) {
                let { props: e, items: r } = g
                ;((a.evaluated = {
                  props: e instanceof t.Name ? void 0 : e,
                  items: r instanceof t.Name ? void 0 : r,
                  dynamicProps: e instanceof t.Name,
                  dynamicItems: r instanceof t.Name,
                }),
                  a.source && (a.source.evaluated = (0, t.stringify)(a.evaluated)))
              }
              return ((e.validate = a), e)
            } catch (t) {
              throw (
                delete e.validate,
                delete e.validateName,
                i && this.logger.error("Error compiling schema, function code:", i),
                t
              )
            } finally {
              this._compilations.delete(e)
            }
          }
          function p(e) {
            return (0, a.inlineRef)(e.schema, this.opts.inlineRefs) ? e.schema : e.validate ? e : d.call(this, e)
          }
          function h(e) {
            for (let o of this._compilations) {
              var t, r
              if (((t = o), (r = e), t.schema === r.schema && t.root === r.root && t.baseId === r.baseId)) return o
            }
          }
          function m(e, t) {
            let r
            for (; "string" == typeof (r = this.refs[t]);) t = r
            return r || this.schemas[t] || f.call(this, e, t)
          }
          function f(e, t) {
            let r = this.opts.uriResolver.parse(t),
              o = (0, a._getFullPath)(this.opts.uriResolver, r),
              s = (0, a.getFullPath)(this.opts.uriResolver, e.baseId, void 0)
            if (Object.keys(e.schema).length > 0 && o === s) return y.call(this, r, e)
            let n = (0, a.normalizeId)(o),
              i = this.refs[n] || this.schemas[n]
            if ("string" == typeof i) {
              let t = f.call(this, e, i)
              if ("object" != typeof (null == t ? void 0 : t.schema)) return
              return y.call(this, r, t)
            }
            if ("object" == typeof (null == i ? void 0 : i.schema)) {
              if ((i.validate || d.call(this, i), n === (0, a.normalizeId)(t))) {
                let { schema: t } = i,
                  { schemaId: r } = this.opts,
                  o = t[r]
                return (
                  o && (s = (0, a.resolveUrl)(this.opts.uriResolver, s, o)),
                  new u({ schema: t, schemaId: r, root: e, baseId: s })
                )
              }
              return y.call(this, r, i)
            }
          }
          ;((e.SchemaEnv = u),
            (e.compileSchema = d),
            (e.resolveRef = function (e, t, r) {
              var o
              r = (0, a.resolveUrl)(this.opts.uriResolver, t, r)
              let s = e.refs[r]
              if (s) return s
              let n = m.call(this, e, r)
              if (void 0 === n) {
                let a = null == (o = e.localRefs) ? void 0 : o[r],
                  { schemaId: s } = this.opts
                a && (n = new u({ schema: a, schemaId: s, root: e, baseId: t }))
              }
              if (void 0 !== n) return (e.refs[r] = p.call(this, n))
            }),
            (e.getCompilingSchema = h),
            (e.resolveSchema = f))
          let g = new Set(["properties", "patternProperties", "enum", "dependencies", "definitions"])
          function y(e, { baseId: t, schema: r, root: o }) {
            var n
            let i
            if ((null == (n = e.fragment) ? void 0 : n[0]) !== "/") return
            for (let o of e.fragment.slice(1).split("/")) {
              if ("boolean" == typeof r) return
              let e = r[(0, s.unescapeFragment)(o)]
              if (void 0 === e) return
              let n = "object" == typeof (r = e) && r[this.opts.schemaId]
              !g.has(o) && n && (t = (0, a.resolveUrl)(this.opts.uriResolver, t, n))
            }
            if ("boolean" != typeof r && r.$ref && !(0, s.schemaHasRulesButRef)(r, this.RULES)) {
              let e = (0, a.resolveUrl)(this.opts.uriResolver, t, r.$ref)
              i = f.call(this, o, e)
            }
            let { schemaId: l } = this.opts
            if ((i = i || new u({ schema: r, schemaId: l, root: o, baseId: t })).schema !== i.root.schema) return i
          }
        }),
        j = (0, o.t)((e, t) => {
          t.exports = {
            $id: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#",
            description: "Meta-schema for $data reference (JSON AnySchema extension proposal)",
            type: "object",
            required: ["$data"],
            properties: {
              $data: { type: "string", anyOf: [{ format: "relative-json-pointer" }, { format: "json-pointer" }] },
            },
            additionalProperties: !1,
          }
        }),
        k = (0, o.t)((e, t) => {
          let r = RegExp.prototype.test.bind(/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/iu),
            o = RegExp.prototype.test.bind(
              /^(?:(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)$/u,
            )
          function a(e) {
            let t = "",
              r = 0,
              o = 0
            for (o = 0; o < e.length; o++)
              if (48 !== (r = e[o].charCodeAt(0))) {
                if (!((r >= 48 && r <= 57) || (r >= 65 && r <= 70) || (r >= 97 && r <= 102))) return ""
                t += e[o]
                break
              }
            for (o += 1; o < e.length; o++) {
              if (!(((r = e[o].charCodeAt(0)) >= 48 && r <= 57) || (r >= 65 && r <= 70) || (r >= 97 && r <= 102)))
                return ""
              t += e[o]
            }
            return t
          }
          function s(e) {
            return ((e.length = 0), !0)
          }
          function n(e, t, r) {
            if (e.length) {
              let o = a(e)
              if ("" === o) return ((r.error = !0), !1)
              ;(t.push(o), (e.length = 0))
            }
            return !0
          }
          function i(e) {
            if (
              2 >
              (function (e) {
                let t = 0
                for (let r = 0; r < e.length; r++) ":" === e[r] && t++
                return t
              })(e)
            )
              return { host: e, isIPV6: !1 }
            let t = (function (e) {
              let t = 0,
                r = { error: !1, address: "", zone: "" },
                o = [],
                i = [],
                l = !1,
                c = !1,
                u = n
              for (let a = 0; a < e.length; a++) {
                let n = e[a]
                if ("[" !== n && "]" !== n)
                  if (":" === n) {
                    if ((!0 === l && (c = !0), !u(i, o, r))) break
                    if (++t > 7) {
                      r.error = !0
                      break
                    }
                    ;(a > 0 && ":" === e[a - 1] && (l = !0), o.push(":"))
                    continue
                  } else if ("%" === n) {
                    if (!u(i, o, r)) break
                    u = s
                  } else {
                    i.push(n)
                    continue
                  }
              }
              return (
                i.length && (u === s ? (r.zone = i.join("")) : c ? o.push(i.join("")) : o.push(a(i))),
                (r.address = o.join("")),
                r
              )
            })(e)
            if (t.error) return { host: e, isIPV6: !1 }
            {
              let e = t.address,
                r = t.address
              return (t.zone && ((e += "%" + t.zone), (r += "%25" + t.zone)), { host: e, isIPV6: !0, escapedHost: r })
            }
          }
          t.exports = {
            nonSimpleDomain: RegExp.prototype.test.bind(/[^!"$&'()*+,\-.;=_`a-z{}~]/u),
            recomposeAuthority: function (e) {
              let t = []
              if ((void 0 !== e.userinfo && (t.push(e.userinfo), t.push("@")), void 0 !== e.host)) {
                let r = unescape(e.host)
                if (!o(r)) {
                  let t = i(r)
                  r = !0 === t.isIPV6 ? `[${t.escapedHost}]` : e.host
                }
                t.push(r)
              }
              return (
                ("number" == typeof e.port || "string" == typeof e.port) && (t.push(":"), t.push(String(e.port))),
                t.length ? t.join("") : void 0
              )
            },
            normalizeComponentEncoding: function (e, t) {
              let r = !0 !== t ? escape : unescape
              return (
                void 0 !== e.scheme && (e.scheme = r(e.scheme)),
                void 0 !== e.userinfo && (e.userinfo = r(e.userinfo)),
                void 0 !== e.host && (e.host = r(e.host)),
                void 0 !== e.path && (e.path = r(e.path)),
                void 0 !== e.query && (e.query = r(e.query)),
                void 0 !== e.fragment && (e.fragment = r(e.fragment)),
                e
              )
            },
            removeDotSegments: function (e) {
              let t = e,
                r = [],
                o = -1,
                a = 0
              for (; (a = t.length);) {
                if (1 === a)
                  if ("." === t) break
                  else if ("/" === t) {
                    r.push("/")
                    break
                  } else {
                    r.push(t)
                    break
                  }
                if (2 === a) {
                  if ("." === t[0]) {
                    if ("." === t[1]) break
                    else if ("/" === t[1]) {
                      t = t.slice(2)
                      continue
                    }
                  } else if ("/" === t[0] && ("." === t[1] || "/" === t[1])) {
                    r.push("/")
                    break
                  }
                } else if (3 === a && "/.." === t) {
                  ;(0 !== r.length && r.pop(), r.push("/"))
                  break
                }
                if ("." === t[0]) {
                  if ("." === t[1]) {
                    if ("/" === t[2]) {
                      t = t.slice(3)
                      continue
                    }
                  } else if ("/" === t[1]) {
                    t = t.slice(2)
                    continue
                  }
                } else if ("/" === t[0] && "." === t[1]) {
                  if ("/" === t[2]) {
                    t = t.slice(2)
                    continue
                  } else if ("." === t[2] && "/" === t[3]) {
                    ;((t = t.slice(3)), 0 !== r.length && r.pop())
                    continue
                  }
                }
                if (-1 === (o = t.indexOf("/", 1))) {
                  r.push(t)
                  break
                }
                ;(r.push(t.slice(0, o)), (t = t.slice(o)))
              }
              return r.join("")
            },
            isIPv4: o,
            isUUID: r,
            normalizeIPv6: i,
            stringArrayToHexStripped: a,
          }
        }),
        I = (0, o.t)((e, t) => {
          let { isUUID: r } = k(),
            o = /([\da-z][\d\-a-z]{0,31}):((?:[\w!$'()*+,\-.:;=@]|%[\da-f]{2})+)/iu,
            a = ["http", "https", "ws", "wss", "urn", "urn:uuid"]
          function s(e) {
            return (
              !0 === e.secure ||
              (!1 !== e.secure &&
                !!e.scheme &&
                3 === e.scheme.length &&
                ("w" === e.scheme[0] || "W" === e.scheme[0]) &&
                ("s" === e.scheme[1] || "S" === e.scheme[1]) &&
                ("s" === e.scheme[2] || "S" === e.scheme[2]))
            )
          }
          function n(e) {
            return (e.host || (e.error = e.error || "HTTP URIs must have a host."), e)
          }
          function i(e) {
            let t = "https" === String(e.scheme).toLowerCase()
            return ((e.port === (t ? 443 : 80) || "" === e.port) && (e.port = void 0), e.path || (e.path = "/"), e)
          }
          let l = { scheme: "http", domainHost: !0, parse: n, serialize: i },
            c = { scheme: "https", domainHost: l.domainHost, parse: n, serialize: i },
            u = {
              scheme: "ws",
              domainHost: !0,
              parse: function (e) {
                return (
                  (e.secure = s(e)),
                  (e.resourceName = (e.path || "/") + (e.query ? "?" + e.query : "")),
                  (e.path = void 0),
                  (e.query = void 0),
                  e
                )
              },
              serialize: function (e) {
                if (
                  ((e.port === (s(e) ? 443 : 80) || "" === e.port) && (e.port = void 0),
                  "boolean" == typeof e.secure && ((e.scheme = e.secure ? "wss" : "ws"), (e.secure = void 0)),
                  e.resourceName)
                ) {
                  let [t, r] = e.resourceName.split("?")
                  ;((e.path = t && "/" !== t ? t : void 0), (e.query = r), (e.resourceName = void 0))
                }
                return ((e.fragment = void 0), e)
              },
            },
            d = { scheme: "wss", domainHost: u.domainHost, parse: u.parse, serialize: u.serialize },
            p = {
              http: l,
              https: c,
              ws: u,
              wss: d,
              urn: {
                scheme: "urn",
                parse: function (e, t) {
                  if (!e.path) return ((e.error = "URN can not be parsed"), e)
                  let r = e.path.match(o)
                  if (r) {
                    let o = t.scheme || e.scheme || "urn"
                    ;((e.nid = r[1].toLowerCase()), (e.nss = r[2]))
                    let a = h(`${o}:${t.nid || e.nid}`)
                    ;((e.path = void 0), a && (e = a.parse(e, t)))
                  } else e.error = e.error || "URN can not be parsed."
                  return e
                },
                serialize: function (e, t) {
                  if (void 0 === e.nid) throw Error("URN without nid cannot be serialized")
                  let r = t.scheme || e.scheme || "urn",
                    o = e.nid.toLowerCase(),
                    a = h(`${r}:${t.nid || o}`)
                  a && (e = a.serialize(e, t))
                  let s = e,
                    n = e.nss
                  return ((s.path = `${o || t.nid}:${n}`), (t.skipEscape = !0), s)
                },
                skipNormalize: !0,
              },
              "urn:uuid": {
                scheme: "urn:uuid",
                parse: function (e, t) {
                  return (
                    (e.uuid = e.nss),
                    (e.nss = void 0),
                    t.tolerant || (e.uuid && r(e.uuid)) || (e.error = e.error || "UUID is not valid."),
                    e
                  )
                },
                serialize: function (e) {
                  return ((e.nss = (e.uuid || "").toLowerCase()), e)
                },
                skipNormalize: !0,
              },
            }
          function h(e) {
            return (e && (p[e] || p[e.toLowerCase()])) || void 0
          }
          ;(Object.setPrototypeOf(p, null),
            (t.exports = {
              wsIsSecure: s,
              SCHEMES: p,
              isValidSchemeName: function (e) {
                return -1 !== a.indexOf(e)
              },
              getSchemeHandler: h,
            }))
        }),
        C = (0, o.t)((e, t) => {
          let {
              normalizeIPv6: r,
              removeDotSegments: o,
              recomposeAuthority: a,
              normalizeComponentEncoding: s,
              isIPv4: n,
              nonSimpleDomain: i,
            } = k(),
            { SCHEMES: l, getSchemeHandler: c } = I()
          function u(e, t, r, a) {
            let s = {}
            return (
              a || ((e = h(d(e, r), r)), (t = h(d(t, r), r))),
              !(r = r || {}).tolerant && t.scheme
                ? ((s.scheme = t.scheme),
                  (s.userinfo = t.userinfo),
                  (s.host = t.host),
                  (s.port = t.port),
                  (s.path = o(t.path || "")),
                  (s.query = t.query))
                : (void 0 !== t.userinfo || void 0 !== t.host || void 0 !== t.port
                    ? ((s.userinfo = t.userinfo),
                      (s.host = t.host),
                      (s.port = t.port),
                      (s.path = o(t.path || "")),
                      (s.query = t.query))
                    : (t.path
                        ? ("/" === t.path[0]
                            ? (s.path = o(t.path))
                            : ((void 0 === e.userinfo && void 0 === e.host && void 0 === e.port) || e.path
                                ? e.path
                                  ? (s.path = e.path.slice(0, e.path.lastIndexOf("/") + 1) + t.path)
                                  : (s.path = t.path)
                                : (s.path = "/" + t.path),
                              (s.path = o(s.path))),
                          (s.query = t.query))
                        : ((s.path = e.path), void 0 !== t.query ? (s.query = t.query) : (s.query = e.query)),
                      (s.userinfo = e.userinfo),
                      (s.host = e.host),
                      (s.port = e.port)),
                  (s.scheme = e.scheme)),
              (s.fragment = t.fragment),
              s
            )
          }
          function d(e, t) {
            let r = {
                host: e.host,
                scheme: e.scheme,
                userinfo: e.userinfo,
                port: e.port,
                path: e.path,
                query: e.query,
                nid: e.nid,
                nss: e.nss,
                uuid: e.uuid,
                fragment: e.fragment,
                reference: e.reference,
                resourceName: e.resourceName,
                secure: e.secure,
                error: "",
              },
              s = Object.assign({}, t),
              n = [],
              i = c(s.scheme || r.scheme)
            ;(i && i.serialize && i.serialize(r, s),
              void 0 !== r.path &&
                (s.skipEscape
                  ? (r.path = unescape(r.path))
                  : ((r.path = escape(r.path)), void 0 !== r.scheme && (r.path = r.path.split("%3A").join(":")))),
              "suffix" !== s.reference && r.scheme && n.push(r.scheme, ":"))
            let l = a(r)
            if (
              (void 0 !== l &&
                ("suffix" !== s.reference && n.push("//"), n.push(l), r.path && "/" !== r.path[0] && n.push("/")),
              void 0 !== r.path)
            ) {
              let e = r.path
              ;(s.absolutePath || (i && i.absolutePath) || (e = o(e)),
                void 0 === l && "/" === e[0] && "/" === e[1] && (e = "/%2F" + e.slice(2)),
                n.push(e))
            }
            return (
              void 0 !== r.query && n.push("?", r.query),
              void 0 !== r.fragment && n.push("#", r.fragment),
              n.join("")
            )
          }
          let p =
            /^(?:([^#/:?]+):)?(?:\/\/((?:([^#/?@]*)@)?(\[[^#/?\]]+\]|[^#/:?]*)(?::(\d*))?))?([^#?]*)(?:\?([^#]*))?(?:#((?:.|[\n\r])*))?/u
          function h(e, t) {
            let o = Object.assign({}, t),
              a = {
                scheme: void 0,
                userinfo: void 0,
                host: "",
                port: void 0,
                path: "",
                query: void 0,
                fragment: void 0,
              },
              s = !1
            "suffix" === o.reference && (e = o.scheme ? o.scheme + ":" + e : "//" + e)
            let l = e.match(p)
            if (l) {
              if (
                ((a.scheme = l[1]),
                (a.userinfo = l[3]),
                (a.host = l[4]),
                (a.port = parseInt(l[5], 10)),
                (a.path = l[6] || ""),
                (a.query = l[7]),
                (a.fragment = l[8]),
                isNaN(a.port) && (a.port = l[5]),
                a.host)
              )
                if (!1 === n(a.host)) {
                  let e = r(a.host)
                  ;((a.host = e.host.toLowerCase()), (s = e.isIPV6))
                } else s = !0
              ;(void 0 !== a.scheme ||
              void 0 !== a.userinfo ||
              void 0 !== a.host ||
              void 0 !== a.port ||
              void 0 !== a.query ||
              a.path
                ? void 0 === a.scheme
                  ? (a.reference = "relative")
                  : void 0 === a.fragment
                    ? (a.reference = "absolute")
                    : (a.reference = "uri")
                : (a.reference = "same-document"),
                o.reference &&
                  "suffix" !== o.reference &&
                  o.reference !== a.reference &&
                  (a.error = a.error || "URI is not a " + o.reference + " reference."))
              let t = c(o.scheme || a.scheme)
              if (
                !o.unicodeSupport &&
                (!t || !t.unicodeSupport) &&
                a.host &&
                (o.domainHost || (t && t.domainHost)) &&
                !1 === s &&
                i(a.host)
              )
                try {
                  a.host = URL.domainToASCII(a.host.toLowerCase())
                } catch (e) {
                  a.error = a.error || "Host's domain name can not be converted to ASCII: " + e
                }
              ;((!t || (t && !t.skipNormalize)) &&
                (-1 !== e.indexOf("%") &&
                  (void 0 !== a.scheme && (a.scheme = unescape(a.scheme)),
                  void 0 !== a.host && (a.host = unescape(a.host))),
                a.path && (a.path = escape(unescape(a.path))),
                a.fragment && (a.fragment = encodeURI(decodeURIComponent(a.fragment)))),
                t && t.parse && t.parse(a, o))
            } else a.error = a.error || "URI can not be parsed."
            return a
          }
          let m = {
            SCHEMES: l,
            normalize: function (e, t) {
              return ("string" == typeof e ? (e = d(h(e, t), t)) : "object" == typeof e && (e = h(d(e, t), t)), e)
            },
            resolve: function (e, t, r) {
              let o = r ? Object.assign({ scheme: "null" }, r) : { scheme: "null" },
                a = u(h(e, o), h(t, o), o, !0)
              return ((o.skipEscape = !0), d(a, o))
            },
            resolveComponent: u,
            equal: function (e, t, r) {
              return (
                "string" == typeof e
                  ? (e = d(s(h((e = unescape(e)), r), !0), { ...r, skipEscape: !0 }))
                  : "object" == typeof e && (e = d(s(e, !0), { ...r, skipEscape: !0 })),
                "string" == typeof t
                  ? (t = d(s(h((t = unescape(t)), r), !0), { ...r, skipEscape: !0 }))
                  : "object" == typeof t && (t = d(s(t, !0), { ...r, skipEscape: !0 })),
                e.toLowerCase() === t.toLowerCase()
              )
            },
            serialize: d,
            parse: h,
          }
          ;((t.exports = m), (t.exports.default = m), (t.exports.fastUri = m))
        }),
        E = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = C()
          ;((t.code = 'require("ajv/dist/runtime/uri").default'), (e.default = t))
        }),
        x = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.CodeGen = e.Name = e.nil = e.stringify = e.str = e._ = e.KeywordCxt = void 0))
          var t = P()
          Object.defineProperty(e, "KeywordCxt", {
            enumerable: !0,
            get: function () {
              return t.KeywordCxt
            },
          })
          var r = i()
          ;(Object.defineProperty(e, "_", {
            enumerable: !0,
            get: function () {
              return r._
            },
          }),
            Object.defineProperty(e, "str", {
              enumerable: !0,
              get: function () {
                return r.str
              },
            }),
            Object.defineProperty(e, "stringify", {
              enumerable: !0,
              get: function () {
                return r.stringify
              },
            }),
            Object.defineProperty(e, "nil", {
              enumerable: !0,
              get: function () {
                return r.nil
              },
            }),
            Object.defineProperty(e, "Name", {
              enumerable: !0,
              get: function () {
                return r.Name
              },
            }),
            Object.defineProperty(e, "CodeGen", {
              enumerable: !0,
              get: function () {
                return r.CodeGen
              },
            }))
          let o = $(),
            a = w(),
            s = p(),
            n = R(),
            c = i(),
            u = b(),
            d = m(),
            h = l(),
            f = j(),
            g = E(),
            y = (e, t) => new RegExp(e, t)
          y.code = "new RegExp"
          let v = ["removeAdditional", "useDefaults", "coerceTypes"],
            _ = new Set([
              "validate",
              "serialize",
              "parse",
              "wrapper",
              "root",
              "schema",
              "keyword",
              "pattern",
              "formats",
              "validate$data",
              "func",
              "obj",
              "Error",
            ]),
            S = {
              errorDataPath: "",
              format: "`validateFormats: false` can be used instead.",
              nullable: '"nullable" keyword is supported by default.',
              jsonPointers: "Deprecated jsPropertySyntax can be used instead.",
              extendRefs: "Deprecated ignoreKeywordsWithRef can be used instead.",
              missingRefs: "Pass empty schema with $id that should be ignored to ajv.addSchema.",
              processCode: "Use option `code: {process: (code, schemaEnv: object) => string}`",
              sourceCode: "Use option `code: {source: true}`",
              strictDefaults: "It is default now, see option `strict`.",
              strictKeywords: "It is default now, see option `strict`.",
              uniqueItems: '"uniqueItems" keyword is always validated.',
              unknownFormats: "Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` option).",
              cache: "Map is used as cache, schema object as key.",
              serialize: "Map is used as cache, schema object as key.",
              ajvErrors: "It is default now.",
            },
            k = {
              ignoreKeywordsWithRef: "",
              jsPropertySyntax: "",
              unicode: '"minLength"/"maxLength" account for unicode characters by default.',
            }
          var I = class {
            constructor(e = {}) {
              var t, r, o, a, n, i, l, u, d, p, h, m, f, v, b, P, $, w, R, j, I, E, x, N, z, A
              let L, H, D, V, U
              ;((this.schemas = {}),
                (this.refs = {}),
                (this.formats = {}),
                (this._compilations = new Set()),
                (this._loading = {}),
                (this._cache = new Map()),
                (e = this.opts =
                  {
                    ...e,
                    ...((L = (t = e).strict),
                    (D = !0 === (H = null == (r = t.code) ? void 0 : r.optimize) || void 0 === H ? 1 : H || 0),
                    (V = null != (a = null == (o = t.code) ? void 0 : o.regExp) ? a : y),
                    (U = null != (n = t.uriResolver) ? n : g.default),
                    {
                      strictSchema: null == (l = null != (i = t.strictSchema) ? i : L) || l,
                      strictNumbers: null == (d = null != (u = t.strictNumbers) ? u : L) || d,
                      strictTypes: null != (h = null != (p = t.strictTypes) ? p : L) ? h : "log",
                      strictTuples: null != (f = null != (m = t.strictTuples) ? m : L) ? f : "log",
                      strictRequired: null != (b = null != (v = t.strictRequired) ? v : L) && b,
                      code: t.code ? { ...t.code, optimize: D, regExp: V } : { optimize: D, regExp: V },
                      loopRequired: null != (P = t.loopRequired) ? P : 200,
                      loopEnum: null != ($ = t.loopEnum) ? $ : 200,
                      meta: null == (w = t.meta) || w,
                      messages: null == (R = t.messages) || R,
                      inlineRefs: null == (j = t.inlineRefs) || j,
                      schemaId: null != (I = t.schemaId) ? I : "$id",
                      addUsedSchema: null == (E = t.addUsedSchema) || E,
                      validateSchema: null == (x = t.validateSchema) || x,
                      validateFormats: null == (N = t.validateFormats) || N,
                      unicodeRegExp: null == (z = t.unicodeRegExp) || z,
                      int32range: null == (A = t.int32range) || A,
                      uriResolver: U,
                    }),
                  }))
              let { es5: K, lines: J } = this.opts.code
              ;((this.scope = new c.ValueScope({ scope: {}, prefixes: _, es5: K, lines: J })),
                (this.logger = (function (e) {
                  if (!1 === e) return M
                  if (void 0 === e) return console
                  if (e.log && e.warn && e.error) return e
                  throw Error("logger must implement log, warn and error methods")
                })(e.logger)))
              let B = e.validateFormats
              ;((e.validateFormats = !1),
                (this.RULES = (0, s.getRules)()),
                C.call(this, S, e, "NOT SUPPORTED"),
                C.call(this, k, e, "DEPRECATED", "warn"),
                (this._metaOpts = Y.call(this)),
                e.formats && q.call(this),
                this._addVocabularies(),
                this._addDefaultMetaSchema(),
                e.keywords && O.call(this, e.keywords),
                "object" == typeof e.meta && this.addMetaSchema(e.meta),
                T.call(this),
                (e.validateFormats = B))
            }
            _addVocabularies() {
              this.addKeyword("$async")
            }
            _addDefaultMetaSchema() {
              let { $data: e, meta: t, schemaId: r } = this.opts,
                o = f
              ;("id" === r && (((o = { ...f }).id = o.$id), delete o.$id), t && e && this.addMetaSchema(o, o[r], !1))
            }
            defaultMeta() {
              let { meta: e, schemaId: t } = this.opts
              return (this.opts.defaultMeta = "object" == typeof e ? e[t] || e : void 0)
            }
            validate(e, t) {
              let r
              if ("string" == typeof e) {
                if (!(r = this.getSchema(e))) throw Error(`no schema with key or ref "${e}"`)
              } else r = this.compile(e)
              let o = r(t)
              return ("$async" in r || (this.errors = r.errors), o)
            }
            compile(e, t) {
              let r = this._addSchema(e, t)
              return r.validate || this._compileSchemaEnv(r)
            }
            compileAsync(e, t) {
              if ("function" != typeof this.opts.loadSchema) throw Error("options.loadSchema should be a function")
              let { loadSchema: r } = this.opts
              return o.call(this, e, t)
              async function o(e, t) {
                await s.call(this, e.$schema)
                let r = this._addSchema(e, t)
                return r.validate || n.call(this, r)
              }
              async function s(e) {
                e && !this.getSchema(e) && (await o.call(this, { $ref: e }, !0))
              }
              async function n(e) {
                try {
                  return this._compileSchemaEnv(e)
                } catch (t) {
                  if (!(t instanceof a.default)) throw t
                  return (i.call(this, t), await l.call(this, t.missingSchema), n.call(this, e))
                }
              }
              function i({ missingSchema: e, missingRef: t }) {
                if (this.refs[e]) throw Error(`AnySchema ${e} is loaded but ${t} cannot be resolved`)
              }
              async function l(e) {
                let r = await c.call(this, e)
                ;(this.refs[e] || (await s.call(this, r.$schema)), this.refs[e] || this.addSchema(r, e, t))
              }
              async function c(e) {
                let t = this._loading[e]
                if (t) return t
                try {
                  return await (this._loading[e] = r(e))
                } finally {
                  delete this._loading[e]
                }
              }
            }
            addSchema(e, t, r, o = this.opts.validateSchema) {
              let a
              if (Array.isArray(e)) {
                for (let t of e) this.addSchema(t, void 0, r, o)
                return this
              }
              if ("object" == typeof e) {
                let { schemaId: t } = this.opts
                if (void 0 !== (a = e[t]) && "string" != typeof a) throw Error(`schema ${t} must be string`)
              }
              return (
                (t = (0, u.normalizeId)(t || a)),
                this._checkUnique(t),
                (this.schemas[t] = this._addSchema(e, r, t, o, !0)),
                this
              )
            }
            addMetaSchema(e, t, r = this.opts.validateSchema) {
              return (this.addSchema(e, t, !0, r), this)
            }
            validateSchema(e, t) {
              let r
              if ("boolean" == typeof e) return !0
              if (void 0 !== (r = e.$schema) && "string" != typeof r) throw Error("$schema must be a string")
              if (!(r = r || this.opts.defaultMeta || this.defaultMeta()))
                return (this.logger.warn("meta-schema not available"), (this.errors = null), !0)
              let o = this.validate(r, e)
              if (!o && t) {
                let e = "schema is invalid: " + this.errorsText()
                if ("log" === this.opts.validateSchema) this.logger.error(e)
                else throw Error(e)
              }
              return o
            }
            getSchema(e) {
              let t
              for (; "string" == typeof (t = x.call(this, e));) e = t
              if (void 0 === t) {
                let { schemaId: r } = this.opts,
                  o = new n.SchemaEnv({ schema: {}, schemaId: r })
                if (!(t = n.resolveSchema.call(this, o, e))) return
                this.refs[e] = t
              }
              return t.validate || this._compileSchemaEnv(t)
            }
            removeSchema(e) {
              if (e instanceof RegExp)
                return (this._removeAllSchemas(this.schemas, e), this._removeAllSchemas(this.refs, e), this)
              switch (typeof e) {
                case "undefined":
                  return (
                    this._removeAllSchemas(this.schemas),
                    this._removeAllSchemas(this.refs),
                    this._cache.clear(),
                    this
                  )
                case "string": {
                  let t = x.call(this, e)
                  return (
                    "object" == typeof t && this._cache.delete(t.schema),
                    delete this.schemas[e],
                    delete this.refs[e],
                    this
                  )
                }
                case "object": {
                  this._cache.delete(e)
                  let t = e[this.opts.schemaId]
                  return (t && ((t = (0, u.normalizeId)(t)), delete this.schemas[t], delete this.refs[t]), this)
                }
                default:
                  throw Error("ajv.removeSchema: invalid parameter")
              }
            }
            addVocabulary(e) {
              for (let t of e) this.addKeyword(t)
              return this
            }
            addKeyword(e, t) {
              let r
              if ("string" == typeof e)
                ((r = e),
                  "object" == typeof t &&
                    (this.logger.warn("these parameters are deprecated, see docs for addKeyword"), (t.keyword = r)))
              else if ("object" == typeof e && void 0 === t) {
                if (Array.isArray((r = (t = e).keyword)) && !r.length)
                  throw Error("addKeywords: keyword must be string or non-empty array")
              } else throw Error("invalid addKeywords parameters")
              if ((z.call(this, r, t), !t)) return ((0, h.eachItem)(r, (e) => A.call(this, e)), this)
              H.call(this, t)
              let o = { ...t, type: (0, d.getJSONTypes)(t.type), schemaType: (0, d.getJSONTypes)(t.schemaType) }
              return (
                (0, h.eachItem)(
                  r,
                  0 === o.type.length ? (e) => A.call(this, e, o) : (e) => o.type.forEach((t) => A.call(this, e, o, t)),
                ),
                this
              )
            }
            getKeyword(e) {
              let t = this.RULES.all[e]
              return "object" == typeof t ? t.definition : !!t
            }
            removeKeyword(e) {
              let { RULES: t } = this
              for (let r of (delete t.keywords[e], delete t.all[e], t.rules)) {
                let t = r.rules.findIndex((t) => t.keyword === e)
                t >= 0 && r.rules.splice(t, 1)
              }
              return this
            }
            addFormat(e, t) {
              return ("string" == typeof t && (t = new RegExp(t)), (this.formats[e] = t), this)
            }
            errorsText(e = this.errors, { separator: t = ", ", dataVar: r = "data" } = {}) {
              return e && 0 !== e.length
                ? e.map((e) => `${r}${e.instancePath} ${e.message}`).reduce((e, r) => e + t + r)
                : "No errors"
            }
            $dataMetaSchema(e, t) {
              let r = this.RULES.all
              for (let o of ((e = JSON.parse(JSON.stringify(e))), t)) {
                let t = o.split("/").slice(1),
                  a = e
                for (let e of t) a = a[e]
                for (let e in r) {
                  let t = r[e]
                  if ("object" != typeof t) continue
                  let { $data: o } = t.definition,
                    s = a[e]
                  o && s && (a[e] = V(s))
                }
              }
              return e
            }
            _removeAllSchemas(e, t) {
              for (let r in e) {
                let o = e[r]
                ;(!t || t.test(r)) &&
                  ("string" == typeof o ? delete e[r] : o && !o.meta && (this._cache.delete(o.schema), delete e[r]))
              }
            }
            _addSchema(e, t, r, o = this.opts.validateSchema, a = this.opts.addUsedSchema) {
              let s,
                { schemaId: i } = this.opts
              if ("object" == typeof e) s = e[i]
              else if (this.opts.jtd) throw Error("schema must be object")
              else if ("boolean" != typeof e) throw Error("schema must be object or boolean")
              let l = this._cache.get(e)
              if (void 0 !== l) return l
              r = (0, u.normalizeId)(s || r)
              let c = u.getSchemaRefs.call(this, e, r)
              return (
                (l = new n.SchemaEnv({ schema: e, schemaId: i, meta: t, baseId: r, localRefs: c })),
                this._cache.set(l.schema, l),
                a && !r.startsWith("#") && (r && this._checkUnique(r), (this.refs[r] = l)),
                o && this.validateSchema(e, !0),
                l
              )
            }
            _checkUnique(e) {
              if (this.schemas[e] || this.refs[e]) throw Error(`schema with key or id "${e}" already exists`)
            }
            _compileSchemaEnv(e) {
              if ((e.meta ? this._compileMetaSchema(e) : n.compileSchema.call(this, e), !e.validate))
                throw Error("ajv implementation error")
              return e.validate
            }
            _compileMetaSchema(e) {
              let t = this.opts
              this.opts = this._metaOpts
              try {
                n.compileSchema.call(this, e)
              } finally {
                this.opts = t
              }
            }
          }
          function C(e, t, r, o = "error") {
            for (let a in e) a in t && this.logger[o](`${r}: option ${a}. ${e[a]}`)
          }
          function x(e) {
            return ((e = (0, u.normalizeId)(e)), this.schemas[e] || this.refs[e])
          }
          function T() {
            let e = this.opts.schemas
            if (e)
              if (Array.isArray(e)) this.addSchema(e)
              else for (let t in e) this.addSchema(e[t], t)
          }
          function q() {
            for (let e in this.opts.formats) {
              let t = this.opts.formats[e]
              t && this.addFormat(e, t)
            }
          }
          function O(e) {
            if (Array.isArray(e)) return void this.addVocabulary(e)
            for (let t in (this.logger.warn("keywords option as map is deprecated, pass array"), e)) {
              let r = e[t]
              ;(r.keyword || (r.keyword = t), this.addKeyword(r))
            }
          }
          function Y() {
            let e = { ...this.opts }
            for (let t of v) delete e[t]
            return e
          }
          ;((I.ValidationError = o.default), (I.MissingRefError = a.default), (e.default = I))
          let M = { log() {}, warn() {}, error() {} },
            N = /^[a-z_$][a-z0-9_$:-]*$/i
          function z(e, t) {
            let { RULES: r } = this
            if (
              ((0, h.eachItem)(e, (e) => {
                if (r.keywords[e]) throw Error(`Keyword ${e} is already defined`)
                if (!N.test(e)) throw Error(`Keyword ${e} has invalid name`)
              }),
              t && t.$data && !("code" in t || "validate" in t))
            )
              throw Error('$data keyword must have "code" or "validate" function')
          }
          function A(e, t, r) {
            var o
            let a = null == t ? void 0 : t.post
            if (r && a) throw Error('keyword with "post" flag cannot have "type"')
            let { RULES: s } = this,
              n = a ? s.post : s.rules.find(({ type: e }) => e === r)
            if ((n || ((n = { type: r, rules: [] }), s.rules.push(n)), (s.keywords[e] = !0), !t)) return
            let i = {
              keyword: e,
              definition: { ...t, type: (0, d.getJSONTypes)(t.type), schemaType: (0, d.getJSONTypes)(t.schemaType) },
            }
            ;(t.before ? L.call(this, n, i, t.before) : n.rules.push(i),
              (s.all[e] = i),
              null == (o = t.implements) || o.forEach((e) => this.addKeyword(e)))
          }
          function L(e, t, r) {
            let o = e.rules.findIndex((e) => e.keyword === r)
            o >= 0 ? e.rules.splice(o, 0, t) : (e.rules.push(t), this.logger.warn(`rule ${r} is not defined`))
          }
          function H(e) {
            let { metaSchema: t } = e
            void 0 !== t && (e.$data && this.opts.$data && (t = V(t)), (e.validateSchema = this.compile(t, !0)))
          }
          let D = { $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#" }
          function V(e) {
            return { anyOf: [e, D] }
          }
        }),
        T = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.default = {
              keyword: "id",
              code() {
                throw Error('NOT SUPPORTED: keyword "id", use "$id" for schema ID')
              },
            }))
        }),
        q = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.callRef = e.getValidate = void 0))
          let t = w(),
            r = g(),
            o = i(),
            a = c(),
            s = R(),
            n = l()
          function u(e, t) {
            let { gen: r } = e
            return t.validate
              ? r.scopeValue("validate", { ref: t.validate })
              : (0, o._)`${r.scopeValue("wrapper", { ref: t })}.validate`
          }
          function d(e, t, s, i) {
            let { gen: l, it: c } = e,
              { allErrors: u, schemaEnv: d, opts: p } = c,
              h = p.passContext ? a.default.this : o.nil
            function m(e) {
              let t = (0, o._)`${e}.errors`
              ;(l.assign(
                a.default.vErrors,
                (0, o._)`${a.default.vErrors} === null ? ${t} : ${a.default.vErrors}.concat(${t})`,
              ),
                l.assign(a.default.errors, (0, o._)`${a.default.vErrors}.length`))
            }
            function f(e) {
              var t
              if (!c.opts.unevaluated) return
              let r = null == (t = null == s ? void 0 : s.validate) ? void 0 : t.evaluated
              if (!0 !== c.props)
                if (r && !r.dynamicProps) void 0 !== r.props && (c.props = n.mergeEvaluated.props(l, r.props, c.props))
                else {
                  let t = l.var("props", (0, o._)`${e}.evaluated.props`)
                  c.props = n.mergeEvaluated.props(l, t, c.props, o.Name)
                }
              if (!0 !== c.items)
                if (r && !r.dynamicItems) void 0 !== r.items && (c.items = n.mergeEvaluated.items(l, r.items, c.items))
                else {
                  let t = l.var("items", (0, o._)`${e}.evaluated.items`)
                  c.items = n.mergeEvaluated.items(l, t, c.items, o.Name)
                }
            }
            i
              ? (function () {
                  if (!d.$async) throw Error("async schema referenced by sync schema")
                  let a = l.let("valid")
                  ;(l.try(
                    () => {
                      ;(l.code((0, o._)`await ${(0, r.callValidateCode)(e, t, h)}`), f(t), u || l.assign(a, !0))
                    },
                    (e) => {
                      ;(l.if((0, o._)`!(${e} instanceof ${c.ValidationError})`, () => l.throw(e)),
                        m(e),
                        u || l.assign(a, !1))
                    },
                  ),
                    e.ok(a))
                })()
              : e.result(
                  (0, r.callValidateCode)(e, t, h),
                  () => f(t),
                  () => m(t),
                )
          }
          ;((e.getValidate = u),
            (e.callRef = d),
            (e.default = {
              keyword: "$ref",
              schemaType: "string",
              code(e) {
                var r, a
                let n,
                  i,
                  l,
                  { gen: c, schema: p, it: h } = e,
                  { baseId: m, schemaEnv: f, validateName: g, opts: y, self: v } = h,
                  { root: _ } = f
                if (("#" === p || "#/" === p) && m === _.baseId) {
                  if (f === _) return d(e, g, f, f.$async)
                  let t = c.scopeValue("root", { ref: _ })
                  return d(e, (0, o._)`${t}.validate`, _, _.$async)
                }
                let S = s.resolveRef.call(v, _, m, p)
                if (void 0 === S) throw new t.default(h.opts.uriResolver, m, p)
                S instanceof s.SchemaEnv
                  ? void d(e, u(e, (r = S)), r, r.$async)
                  : ((a = S),
                    (n = c.scopeValue(
                      "schema",
                      !0 === y.code.source ? { ref: a, code: (0, o.stringify)(a) } : { ref: a },
                    )),
                    (i = c.name("valid")),
                    (l = e.subschema(
                      { schema: a, dataTypes: [], schemaPath: o.nil, topSchemaRef: n, errSchemaPath: p },
                      i,
                    )),
                    void (e.mergeEvaluated(l), e.ok(i)))
              },
            }))
        }),
        O = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = T(),
            r = q()
          e.default = [
            "$schema",
            "$id",
            "$defs",
            "$vocabulary",
            { keyword: "$comment" },
            "definitions",
            t.default,
            r.default,
          ]
        }),
        Y = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = i(),
            r = t.operators,
            o = {
              maximum: { okStr: "<=", ok: r.LTE, fail: r.GT },
              minimum: { okStr: ">=", ok: r.GTE, fail: r.LT },
              exclusiveMaximum: { okStr: "<", ok: r.LT, fail: r.GTE },
              exclusiveMinimum: { okStr: ">", ok: r.GT, fail: r.LTE },
            }
          e.default = {
            keyword: Object.keys(o),
            type: "number",
            schemaType: "number",
            $data: !0,
            error: {
              message: ({ keyword: e, schemaCode: r }) => (0, t.str)`must be ${o[e].okStr} ${r}`,
              params: ({ keyword: e, schemaCode: r }) => (0, t._)`{comparison: ${o[e].okStr}, limit: ${r}}`,
            },
            code(e) {
              let { keyword: r, data: a, schemaCode: s } = e
              e.fail$data((0, t._)`${a} ${o[r].fail} ${s} || isNaN(${a})`)
            },
          }
        }),
        M = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = i()
          e.default = {
            keyword: "multipleOf",
            type: "number",
            schemaType: "number",
            $data: !0,
            error: {
              message: ({ schemaCode: e }) => (0, t.str)`must be multiple of ${e}`,
              params: ({ schemaCode: e }) => (0, t._)`{multipleOf: ${e}}`,
            },
            code(e) {
              let { gen: r, data: o, schemaCode: a, it: s } = e,
                n = s.opts.multipleOfPrecision,
                i = r.let("res"),
                l = n ? (0, t._)`Math.abs(Math.round(${i}) - ${i}) > 1e-${n}` : (0, t._)`${i} !== parseInt(${i})`
              e.fail$data((0, t._)`(${a} === 0 || (${i} = ${o}/${a}, ${l}))`)
            },
          }
        }),
        N = (0, o.t)((e) => {
          function t(e) {
            let t,
              r = e.length,
              o = 0,
              a = 0
            for (; a < r;)
              (o++,
                (t = e.charCodeAt(a++)) >= 55296 &&
                  t <= 56319 &&
                  a < r &&
                  (64512 & (t = e.charCodeAt(a))) == 56320 &&
                  a++)
            return o
          }
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.default = t),
            (t.code = 'require("ajv/dist/runtime/ucs2length").default'))
        }),
        z = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = i(),
            r = l(),
            o = N()
          e.default = {
            keyword: ["maxLength", "minLength"],
            type: "string",
            schemaType: "number",
            $data: !0,
            error: {
              message: ({ keyword: e, schemaCode: r }) =>
                (0, t.str)`must NOT have ${"maxLength" === e ? "more" : "fewer"} than ${r} characters`,
              params: ({ schemaCode: e }) => (0, t._)`{limit: ${e}}`,
            },
            code(e) {
              let { keyword: a, data: s, schemaCode: n, it: i } = e,
                l = "maxLength" === a ? t.operators.GT : t.operators.LT,
                c = !1 === i.opts.unicode ? (0, t._)`${s}.length` : (0, t._)`${(0, r.useFunc)(e.gen, o.default)}(${s})`
              e.fail$data((0, t._)`${c} ${l} ${n}`)
            },
          }
        }),
        A = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = g(),
            r = l(),
            o = i()
          e.default = {
            keyword: "pattern",
            type: "string",
            schemaType: "string",
            $data: !0,
            error: {
              message: ({ schemaCode: e }) => (0, o.str)`must match pattern "${e}"`,
              params: ({ schemaCode: e }) => (0, o._)`{pattern: ${e}}`,
            },
            code(e) {
              let { gen: a, data: s, $data: n, schema: i, schemaCode: l, it: c } = e,
                u = c.opts.unicodeRegExp ? "u" : ""
              if (n) {
                let { regExp: t } = c.opts.code,
                  n = "new RegExp" === t.code ? (0, o._)`new RegExp` : (0, r.useFunc)(a, t),
                  i = a.let("valid")
                ;(a.try(
                  () => a.assign(i, (0, o._)`${n}(${l}, ${u}).test(${s})`),
                  () => a.assign(i, !1),
                ),
                  e.fail$data((0, o._)`!${i}`))
              } else {
                let r = (0, t.usePattern)(e, i)
                e.fail$data((0, o._)`!${r}.test(${s})`)
              }
            },
          }
        }),
        L = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = i()
          e.default = {
            keyword: ["maxProperties", "minProperties"],
            type: "object",
            schemaType: "number",
            $data: !0,
            error: {
              message: ({ keyword: e, schemaCode: r }) =>
                (0, t.str)`must NOT have ${"maxProperties" === e ? "more" : "fewer"} than ${r} properties`,
              params: ({ schemaCode: e }) => (0, t._)`{limit: ${e}}`,
            },
            code(e) {
              let { keyword: r, data: o, schemaCode: a } = e,
                s = "maxProperties" === r ? t.operators.GT : t.operators.LT
              e.fail$data((0, t._)`Object.keys(${o}).length ${s} ${a}`)
            },
          }
        }),
        H = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = g(),
            r = i(),
            o = l()
          e.default = {
            keyword: "required",
            type: "object",
            schemaType: "array",
            $data: !0,
            error: {
              message: ({ params: { missingProperty: e } }) => (0, r.str)`must have required property '${e}'`,
              params: ({ params: { missingProperty: e } }) => (0, r._)`{missingProperty: ${e}}`,
            },
            code(e) {
              let { gen: a, schema: s, schemaCode: n, data: i, $data: l, it: c } = e,
                { opts: u } = c
              if (!l && 0 === s.length) return
              let d = s.length >= u.loopRequired
              if (
                (c.allErrors
                  ? (function () {
                      if (d || l) e.block$data(r.nil, p)
                      else for (let r of s) (0, t.checkReportMissingProp)(e, r)
                    })()
                  : (function () {
                      let o = a.let("missing")
                      if (d || l) {
                        let s = a.let("valid", !0)
                        ;(e.block$data(s, () => {
                          var l, c
                          ;((l = o),
                            (c = s),
                            void (e.setParams({ missingProperty: l }),
                            a.forOf(
                              l,
                              n,
                              () => {
                                ;(a.assign(c, (0, t.propertyInData)(a, i, l, u.ownProperties)),
                                  a.if((0, r.not)(c), () => {
                                    ;(e.error(), a.break())
                                  }))
                              },
                              r.nil,
                            )))
                        }),
                          e.ok(s))
                      } else (a.if((0, t.checkMissingProp)(e, s, o)), (0, t.reportMissingProp)(e, o), a.else())
                    })(),
                u.strictRequired)
              ) {
                let t = e.parentSchema.properties,
                  { definedProperties: r } = e.it
                for (let e of s)
                  if ((null == t ? void 0 : t[e]) === void 0 && !r.has(e)) {
                    let t = `required property "${e}" is not defined at "${c.schemaEnv.baseId + c.errSchemaPath}" (strictRequired)`
                    ;(0, o.checkStrictMode)(c, t, c.opts.strictRequired)
                  }
              }
              function p() {
                a.forOf("prop", n, (r) => {
                  ;(e.setParams({ missingProperty: r }),
                    a.if((0, t.noPropertyInData)(a, i, r, u.ownProperties), () => e.error()))
                })
              }
            },
          }
        }),
        D = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = i()
          e.default = {
            keyword: ["maxItems", "minItems"],
            type: "array",
            schemaType: "number",
            $data: !0,
            error: {
              message: ({ keyword: e, schemaCode: r }) =>
                (0, t.str)`must NOT have ${"maxItems" === e ? "more" : "fewer"} than ${r} items`,
              params: ({ schemaCode: e }) => (0, t._)`{limit: ${e}}`,
            },
            code(e) {
              let { keyword: r, data: o, schemaCode: a } = e,
                s = "maxItems" === r ? t.operators.GT : t.operators.LT
              e.fail$data((0, t._)`${o}.length ${s} ${a}`)
            },
          }
        }),
        V = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = _()
          ;((t.code = 'require("ajv/dist/runtime/equal").default'), (e.default = t))
        }),
        U = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = m(),
            r = i(),
            o = l(),
            a = V()
          e.default = {
            keyword: "uniqueItems",
            type: "array",
            schemaType: "boolean",
            $data: !0,
            error: {
              message: ({ params: { i: e, j: t } }) =>
                (0, r.str)`must NOT have duplicate items (items ## ${t} and ${e} are identical)`,
              params: ({ params: { i: e, j: t } }) => (0, r._)`{i: ${e}, j: ${t}}`,
            },
            code(e) {
              let { gen: s, data: n, $data: i, schema: l, parentSchema: c, schemaCode: u, it: d } = e
              if (!i && !l) return
              let p = s.let("valid"),
                h = c.items ? (0, t.getSchemaTypes)(c.items) : []
              ;(e.block$data(
                p,
                function () {
                  let i = s.let("i", (0, r._)`${n}.length`),
                    l = s.let("j")
                  ;(e.setParams({ i, j: l }),
                    s.assign(p, !0),
                    s.if((0, r._)`${i} > 1`, () =>
                      (h.length > 0 && !h.some((e) => "object" === e || "array" === e)
                        ? function (o, a) {
                            let i = s.name("item"),
                              l = (0, t.checkDataTypes)(h, i, d.opts.strictNumbers, t.DataType.Wrong),
                              c = s.const("indices", (0, r._)`{}`)
                            s.for((0, r._)`;${o}--;`, () => {
                              ;(s.let(i, (0, r._)`${n}[${o}]`),
                                s.if(l, (0, r._)`continue`),
                                h.length > 1 && s.if((0, r._)`typeof ${i} == "string"`, (0, r._)`${i} += "_"`),
                                s
                                  .if((0, r._)`typeof ${c}[${i}] == "number"`, () => {
                                    ;(s.assign(a, (0, r._)`${c}[${i}]`), e.error(), s.assign(p, !1).break())
                                  })
                                  .code((0, r._)`${c}[${i}] = ${o}`))
                            })
                          }
                        : function (t, i) {
                            let l = (0, o.useFunc)(s, a.default),
                              c = s.name("outer")
                            s.label(c).for((0, r._)`;${t}--;`, () =>
                              s.for((0, r._)`${i} = ${t}; ${i}--;`, () =>
                                s.if((0, r._)`${l}(${n}[${t}], ${n}[${i}])`, () => {
                                  ;(e.error(), s.assign(p, !1).break(c))
                                }),
                              ),
                            )
                          })(i, l),
                    ))
                },
                (0, r._)`${u} === false`,
              ),
                e.ok(p))
            },
          }
        }),
        K = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = i(),
            r = l(),
            o = V()
          e.default = {
            keyword: "const",
            $data: !0,
            error: {
              message: "must be equal to constant",
              params: ({ schemaCode: e }) => (0, t._)`{allowedValue: ${e}}`,
            },
            code(e) {
              let { gen: a, data: s, $data: n, schemaCode: i, schema: l } = e
              n || (l && "object" == typeof l)
                ? e.fail$data((0, t._)`!${(0, r.useFunc)(a, o.default)}(${s}, ${i})`)
                : e.fail((0, t._)`${l} !== ${s}`)
            },
          }
        }),
        J = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = i(),
            r = l(),
            o = V()
          e.default = {
            keyword: "enum",
            schemaType: "array",
            $data: !0,
            error: {
              message: "must be equal to one of the allowed values",
              params: ({ schemaCode: e }) => (0, t._)`{allowedValues: ${e}}`,
            },
            code(e) {
              let a,
                s,
                { gen: n, data: i, $data: l, schema: c, schemaCode: u, it: d } = e
              if (!l && 0 === c.length) throw Error("enum must have non-empty array")
              let p = c.length >= d.opts.loopEnum,
                h = () => (null != a ? a : (a = (0, r.useFunc)(n, o.default)))
              if (p || l)
                ((s = n.let("valid")),
                  e.block$data(s, function () {
                    ;(n.assign(s, !1),
                      n.forOf("v", u, (e) => n.if((0, t._)`${h()}(${i}, ${e})`, () => n.assign(s, !0).break())))
                  }))
              else {
                if (!Array.isArray(c)) throw Error("ajv implementation error")
                let e = n.const("vSchema", u)
                s = (0, t.or)(
                  ...c.map((r, o) => {
                    var a, s
                    let n
                    return (
                      (a = e),
                      "object" == typeof (n = c[(s = o)]) && null !== n
                        ? (0, t._)`${h()}(${i}, ${a}[${s}])`
                        : (0, t._)`${i} === ${n}`
                    )
                  }),
                )
              }
              e.pass(s)
            },
          }
        }),
        B = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = Y(),
            r = M(),
            o = z(),
            a = A(),
            s = L(),
            n = H(),
            i = D(),
            l = U(),
            c = K(),
            u = J()
          e.default = [
            t.default,
            r.default,
            o.default,
            a.default,
            s.default,
            n.default,
            i.default,
            l.default,
            { keyword: "type", schemaType: ["string", "array"] },
            { keyword: "nullable", schemaType: "boolean" },
            c.default,
            u.default,
          ]
        }),
        F = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.validateAdditionalItems = void 0))
          let t = i(),
            r = l()
          function o(e, o) {
            let { gen: a, schema: s, data: n, keyword: i, it: l } = e
            l.items = !0
            let c = a.const("len", (0, t._)`${n}.length`)
            if (!1 === s) (e.setParams({ len: o.length }), e.pass((0, t._)`${c} <= ${o.length}`))
            else if ("object" == typeof s && !(0, r.alwaysValidSchema)(l, s)) {
              let s = a.var("valid", (0, t._)`${c} <= ${o.length}`)
              ;(a.if((0, t.not)(s), () => {
                var n
                ;((n = s),
                  void a.forRange("i", o.length, c, (o) => {
                    ;(e.subschema({ keyword: i, dataProp: o, dataPropType: r.Type.Num }, n),
                      l.allErrors || a.if((0, t.not)(n), () => a.break()))
                  }))
              }),
                e.ok(s))
            }
          }
          ;((e.validateAdditionalItems = o),
            (e.default = {
              keyword: "additionalItems",
              type: "array",
              schemaType: ["boolean", "object"],
              before: "uniqueItems",
              error: {
                message: ({ params: { len: e } }) => (0, t.str)`must NOT have more than ${e} items`,
                params: ({ params: { len: e } }) => (0, t._)`{limit: ${e}}`,
              },
              code(e) {
                let { parentSchema: t, it: a } = e,
                  { items: s } = t
                Array.isArray(s)
                  ? o(e, s)
                  : (0, r.checkStrictMode)(a, '"additionalItems" is ignored when "items" is not an array of schemas')
              },
            }))
        }),
        G = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.validateTuple = void 0))
          let t = i(),
            r = l(),
            o = g()
          function a(e, o, s = e.schema) {
            let { gen: n, parentSchema: i, data: l, keyword: c, it: u } = e
            ;((function (e) {
              let { opts: t, errSchemaPath: a } = u,
                n = s.length,
                i = n === e.minItems && (n === e.maxItems || !1 === e[o])
              if (t.strictTuples && !i) {
                let e = `"${c}" is ${n}-tuple, but minItems or maxItems/${o} are not specified or different at path "${a}"`
                ;(0, r.checkStrictMode)(u, e, t.strictTuples)
              }
            })(i),
              u.opts.unevaluated &&
                s.length &&
                !0 !== u.items &&
                (u.items = r.mergeEvaluated.items(n, s.length, u.items)))
            let d = n.name("valid"),
              p = n.const("len", (0, t._)`${l}.length`)
            s.forEach((o, a) => {
              ;(0, r.alwaysValidSchema)(u, o) ||
                (n.if((0, t._)`${p} > ${a}`, () => e.subschema({ keyword: c, schemaProp: a, dataProp: a }, d)), e.ok(d))
            })
          }
          ;((e.validateTuple = a),
            (e.default = {
              keyword: "items",
              type: "array",
              schemaType: ["object", "array", "boolean"],
              before: "uniqueItems",
              code(e) {
                let { schema: t, it: s } = e
                if (Array.isArray(t)) return a(e, "additionalItems", t)
                ;((s.items = !0), (0, r.alwaysValidSchema)(s, t) || e.ok((0, o.validateArray)(e)))
              },
            }))
        }),
        Z = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = G()
          e.default = {
            keyword: "prefixItems",
            type: "array",
            schemaType: ["array"],
            before: "uniqueItems",
            code: (e) => (0, t.validateTuple)(e, "items"),
          }
        }),
        W = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = i(),
            r = l(),
            o = g(),
            a = F()
          e.default = {
            keyword: "items",
            type: "array",
            schemaType: ["object", "boolean"],
            before: "uniqueItems",
            error: {
              message: ({ params: { len: e } }) => (0, t.str)`must NOT have more than ${e} items`,
              params: ({ params: { len: e } }) => (0, t._)`{limit: ${e}}`,
            },
            code(e) {
              let { schema: t, parentSchema: s, it: n } = e,
                { prefixItems: i } = s
              ;((n.items = !0),
                (0, r.alwaysValidSchema)(n, t) ||
                  (i ? (0, a.validateAdditionalItems)(e, i) : e.ok((0, o.validateArray)(e))))
            },
          }
        }),
        X = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = i(),
            r = l()
          e.default = {
            keyword: "contains",
            type: "array",
            schemaType: ["object", "boolean"],
            before: "uniqueItems",
            trackErrors: !0,
            error: {
              message: ({ params: { min: e, max: r } }) =>
                void 0 === r
                  ? (0, t.str)`must contain at least ${e} valid item(s)`
                  : (0, t.str)`must contain at least ${e} and no more than ${r} valid item(s)`,
              params: ({ params: { min: e, max: r } }) =>
                void 0 === r ? (0, t._)`{minContains: ${e}}` : (0, t._)`{minContains: ${e}, maxContains: ${r}}`,
            },
            code(e) {
              let o,
                a,
                { gen: s, schema: n, parentSchema: i, data: l, it: c } = e,
                { minContains: u, maxContains: d } = i
              c.opts.next ? ((o = void 0 === u ? 1 : u), (a = d)) : (o = 1)
              let p = s.const("len", (0, t._)`${l}.length`)
              if ((e.setParams({ min: o, max: a }), void 0 === a && 0 === o))
                return void (0, r.checkStrictMode)(
                  c,
                  '"minContains" == 0 without "maxContains": "contains" keyword ignored',
                )
              if (void 0 !== a && o > a) {
                ;((0, r.checkStrictMode)(c, '"minContains" > "maxContains" is always invalid'), e.fail())
                return
              }
              if ((0, r.alwaysValidSchema)(c, n)) {
                let r = (0, t._)`${p} >= ${o}`
                ;(void 0 !== a && (r = (0, t._)`${r} && ${p} <= ${a}`), e.pass(r))
                return
              }
              c.items = !0
              let h = s.name("valid")
              function m() {
                let e = s.name("_valid"),
                  r = s.let("count", 0)
                f(e, () =>
                  s.if(e, () => {
                    var e
                    ;((e = r),
                      void (s.code((0, t._)`${e}++`),
                      void 0 === a
                        ? s.if((0, t._)`${e} >= ${o}`, () => s.assign(h, !0).break())
                        : (s.if((0, t._)`${e} > ${a}`, () => s.assign(h, !1).break()),
                          1 === o ? s.assign(h, !0) : s.if((0, t._)`${e} >= ${o}`, () => s.assign(h, !0)))))
                  }),
                )
              }
              function f(t, o) {
                s.forRange("i", 0, p, (a) => {
                  ;(e.subschema({ keyword: "contains", dataProp: a, dataPropType: r.Type.Num, compositeRule: !0 }, t),
                    o())
                })
              }
              ;(void 0 === a && 1 === o
                ? f(h, () => s.if(h, () => s.break()))
                : 0 === o
                  ? (s.let(h, !0), void 0 !== a && s.if((0, t._)`${l}.length > 0`, m))
                  : (s.let(h, !1), m()),
                e.result(h, () => e.reset()))
            },
          }
        }),
        Q = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.validateSchemaDeps = e.validatePropertyDeps = e.error = void 0))
          let t = i(),
            r = l(),
            o = g()
          e.error = {
            message: ({ params: { property: e, depsCount: r, deps: o } }) =>
              (0, t.str)`must have ${1 === r ? "property" : "properties"} ${o} when property ${e} is present`,
            params: ({ params: { property: e, depsCount: r, deps: o, missingProperty: a } }) => (0,
            t._)`{property: ${e},
    missingProperty: ${a},
    depsCount: ${r},
    deps: ${o}}`,
          }
          let a = {
            keyword: "dependencies",
            type: "object",
            schemaType: "object",
            error: e.error,
            code(e) {
              let [t, r] = (function ({ schema: e }) {
                let t = {},
                  r = {}
                for (let o in e) "__proto__" !== o && ((Array.isArray(e[o]) ? t : r)[o] = e[o])
                return [t, r]
              })(e)
              ;(s(e, t), n(e, r))
            },
          }
          function s(e, r = e.schema) {
            let { gen: a, data: n, it: i } = e
            if (0 === Object.keys(r).length) return
            let l = a.let("missing")
            for (let s in r) {
              let c = r[s]
              if (0 === c.length) continue
              let u = (0, o.propertyInData)(a, n, s, i.opts.ownProperties)
              ;(e.setParams({ property: s, depsCount: c.length, deps: c.join(", ") }),
                i.allErrors
                  ? a.if(u, () => {
                      for (let t of c) (0, o.checkReportMissingProp)(e, t)
                    })
                  : (a.if((0, t._)`${u} && (${(0, o.checkMissingProp)(e, c, l)})`),
                    (0, o.reportMissingProp)(e, l),
                    a.else()))
            }
          }
          function n(e, t = e.schema) {
            let { gen: a, data: s, keyword: i, it: l } = e,
              c = a.name("valid")
            for (let n in t)
              (0, r.alwaysValidSchema)(l, t[n]) ||
                (a.if(
                  (0, o.propertyInData)(a, s, n, l.opts.ownProperties),
                  () => {
                    let t = e.subschema({ keyword: i, schemaProp: n }, c)
                    e.mergeValidEvaluated(t, c)
                  },
                  () => a.var(c, !0),
                ),
                e.ok(c))
          }
          ;((e.validatePropertyDeps = s), (e.validateSchemaDeps = n), (e.default = a))
        }),
        ee = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = i(),
            r = l()
          e.default = {
            keyword: "propertyNames",
            type: "object",
            schemaType: ["object", "boolean"],
            error: {
              message: "property name must be valid",
              params: ({ params: e }) => (0, t._)`{propertyName: ${e.propertyName}}`,
            },
            code(e) {
              let { gen: o, schema: a, data: s, it: n } = e
              if ((0, r.alwaysValidSchema)(n, a)) return
              let i = o.name("valid")
              ;(o.forIn("key", s, (r) => {
                ;(e.setParams({ propertyName: r }),
                  e.subschema(
                    { keyword: "propertyNames", data: r, dataTypes: ["string"], propertyName: r, compositeRule: !0 },
                    i,
                  ),
                  o.if((0, t.not)(i), () => {
                    ;(e.error(!0), n.allErrors || o.break())
                  }))
              }),
                e.ok(i))
            },
          }
        }),
        et = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = g(),
            r = i(),
            o = c(),
            a = l()
          e.default = {
            keyword: "additionalProperties",
            type: ["object"],
            schemaType: ["boolean", "object"],
            allowUndefined: !0,
            trackErrors: !0,
            error: {
              message: "must NOT have additional properties",
              params: ({ params: e }) => (0, r._)`{additionalProperty: ${e.additionalProperty}}`,
            },
            code(e) {
              let { gen: s, schema: n, parentSchema: i, data: l, errsCount: c, it: u } = e
              if (!c) throw Error("ajv implementation error")
              let { allErrors: d, opts: p } = u
              if (((u.props = !0), "all" !== p.removeAdditional && (0, a.alwaysValidSchema)(u, n))) return
              let h = (0, t.allSchemaProperties)(i.properties),
                m = (0, t.allSchemaProperties)(i.patternProperties)
              function f(e) {
                s.code((0, r._)`delete ${l}[${e}]`)
              }
              function g(t) {
                if ("all" === p.removeAdditional || (p.removeAdditional && !1 === n)) return void f(t)
                if (!1 === n) {
                  ;(e.setParams({ additionalProperty: t }), e.error(), d || s.break())
                  return
                }
                if ("object" == typeof n && !(0, a.alwaysValidSchema)(u, n)) {
                  let o = s.name("valid")
                  "failing" === p.removeAdditional
                    ? (y(t, o, !1),
                      s.if((0, r.not)(o), () => {
                        ;(e.reset(), f(t))
                      }))
                    : (y(t, o), d || s.if((0, r.not)(o), () => s.break()))
                }
              }
              function y(t, r, o) {
                let s = { keyword: "additionalProperties", dataProp: t, dataPropType: a.Type.Str }
                ;(!1 === o && Object.assign(s, { compositeRule: !0, createErrors: !1, allErrors: !1 }),
                  e.subschema(s, r))
              }
              ;(s.forIn("key", l, (o) => {
                h.length || m.length
                  ? s.if(
                      (function (o) {
                        let n
                        if (h.length > 8) {
                          let e = (0, a.schemaRefOrVal)(u, i.properties, "properties")
                          n = (0, t.isOwnProperty)(s, e, o)
                        } else n = h.length ? (0, r.or)(...h.map((e) => (0, r._)`${o} === ${e}`)) : r.nil
                        return (
                          m.length &&
                            (n = (0, r.or)(n, ...m.map((a) => (0, r._)`${(0, t.usePattern)(e, a)}.test(${o})`))),
                          (0, r.not)(n)
                        )
                      })(o),
                      () => g(o),
                    )
                  : g(o)
              }),
                e.ok((0, r._)`${c} === ${o.default.errors}`))
            },
          }
        }),
        er = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = P(),
            r = g(),
            o = l(),
            a = et()
          e.default = {
            keyword: "properties",
            type: "object",
            schemaType: "object",
            code(e) {
              let { gen: s, schema: n, parentSchema: i, data: l, it: c } = e
              "all" === c.opts.removeAdditional &&
                void 0 === i.additionalProperties &&
                a.default.code(new t.KeywordCxt(c, a.default, "additionalProperties"))
              let u = (0, r.allSchemaProperties)(n)
              for (let e of u) c.definedProperties.add(e)
              c.opts.unevaluated &&
                u.length &&
                !0 !== c.props &&
                (c.props = o.mergeEvaluated.props(s, (0, o.toHash)(u), c.props))
              let d = u.filter((e) => !(0, o.alwaysValidSchema)(c, n[e]))
              if (0 === d.length) return
              let p = s.name("valid")
              for (let t of d) {
                var h
                ;(((h = t), c.opts.useDefaults && !c.compositeRule && void 0 !== n[h].default)
                  ? m(t)
                  : (s.if((0, r.propertyInData)(s, l, t, c.opts.ownProperties)),
                    m(t),
                    c.allErrors || s.else().var(p, !0),
                    s.endIf()),
                  e.it.definedProperties.add(t),
                  e.ok(p))
              }
              function m(t) {
                e.subschema({ keyword: "properties", schemaProp: t, dataProp: t }, p)
              }
            },
          }
        }),
        eo = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = g(),
            r = i(),
            o = l(),
            a = l()
          e.default = {
            keyword: "patternProperties",
            type: "object",
            schemaType: "object",
            code(e) {
              let { gen: s, schema: n, data: i, parentSchema: l, it: c } = e,
                { opts: u } = c,
                d = (0, t.allSchemaProperties)(n),
                p = d.filter((e) => (0, o.alwaysValidSchema)(c, n[e]))
              if (0 === d.length || (p.length === d.length && (!c.opts.unevaluated || !0 === c.props))) return
              let h = u.strictSchema && !u.allowMatchingProperties && l.properties,
                m = s.name("valid")
              !0 === c.props || c.props instanceof r.Name || (c.props = (0, a.evaluatedPropsToName)(s, c.props))
              let { props: f } = c
              for (let e of d)
                (h &&
                  (function (e) {
                    for (let t in h)
                      new RegExp(e).test(t) &&
                        (0, o.checkStrictMode)(c, `property ${t} matches pattern ${e} (use allowMatchingProperties)`)
                  })(e),
                  c.allErrors ? g(e) : (s.var(m, !0), g(e), s.if(m)))
              function g(o) {
                s.forIn("key", i, (n) => {
                  s.if((0, r._)`${(0, t.usePattern)(e, o)}.test(${n})`, () => {
                    let t = p.includes(o)
                    ;(t ||
                      e.subschema(
                        { keyword: "patternProperties", schemaProp: o, dataProp: n, dataPropType: a.Type.Str },
                        m,
                      ),
                      c.opts.unevaluated && !0 !== f
                        ? s.assign((0, r._)`${f}[${n}]`, !0)
                        : t || c.allErrors || s.if((0, r.not)(m), () => s.break()))
                  })
                })
              }
            },
          }
        }),
        ea = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = l()
          e.default = {
            keyword: "not",
            schemaType: ["object", "boolean"],
            trackErrors: !0,
            code(e) {
              let { gen: r, schema: o, it: a } = e
              if ((0, t.alwaysValidSchema)(a, o)) return void e.fail()
              let s = r.name("valid")
              ;(e.subschema({ keyword: "not", compositeRule: !0, createErrors: !1, allErrors: !1 }, s),
                e.failResult(
                  s,
                  () => e.reset(),
                  () => e.error(),
                ))
            },
            error: { message: "must NOT be valid" },
          }
        }),
        es = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.default = {
              keyword: "anyOf",
              schemaType: "array",
              trackErrors: !0,
              code: g().validateUnion,
              error: { message: "must match a schema in anyOf" },
            }))
        }),
        en = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = i(),
            r = l()
          e.default = {
            keyword: "oneOf",
            schemaType: "array",
            trackErrors: !0,
            error: {
              message: "must match exactly one schema in oneOf",
              params: ({ params: e }) => (0, t._)`{passingSchemas: ${e.passing}}`,
            },
            code(e) {
              let { gen: o, schema: a, parentSchema: s, it: n } = e
              if (!Array.isArray(a)) throw Error("ajv implementation error")
              if (n.opts.discriminator && s.discriminator) return
              let i = o.let("valid", !1),
                l = o.let("passing", null),
                c = o.name("_valid")
              ;(e.setParams({ passing: l }),
                o.block(function () {
                  a.forEach((a, s) => {
                    let u
                    ;((0, r.alwaysValidSchema)(n, a)
                      ? o.var(c, !0)
                      : (u = e.subschema({ keyword: "oneOf", schemaProp: s, compositeRule: !0 }, c)),
                      s > 0 &&
                        o
                          .if((0, t._)`${c} && ${i}`)
                          .assign(i, !1)
                          .assign(l, (0, t._)`[${l}, ${s}]`)
                          .else(),
                      o.if(c, () => {
                        ;(o.assign(i, !0), o.assign(l, s), u && e.mergeEvaluated(u, t.Name))
                      }))
                  })
                }),
                e.result(
                  i,
                  () => e.reset(),
                  () => e.error(!0),
                ))
            },
          }
        }),
        ei = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = l()
          e.default = {
            keyword: "allOf",
            schemaType: "array",
            code(e) {
              let { gen: r, schema: o, it: a } = e
              if (!Array.isArray(o)) throw Error("ajv implementation error")
              let s = r.name("valid")
              o.forEach((r, o) => {
                if ((0, t.alwaysValidSchema)(a, r)) return
                let n = e.subschema({ keyword: "allOf", schemaProp: o }, s)
                ;(e.ok(s), e.mergeEvaluated(n))
              })
            },
          }
        }),
        el = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = i(),
            r = l()
          function o(e, t) {
            let o = e.schema[t]
            return void 0 !== o && !(0, r.alwaysValidSchema)(e, o)
          }
          e.default = {
            keyword: "if",
            schemaType: ["object", "boolean"],
            trackErrors: !0,
            error: {
              message: ({ params: e }) => (0, t.str)`must match "${e.ifClause}" schema`,
              params: ({ params: e }) => (0, t._)`{failingKeyword: ${e.ifClause}}`,
            },
            code(e) {
              let a,
                { gen: s, parentSchema: n, it: i } = e
              void 0 === n.then &&
                void 0 === n.else &&
                (0, r.checkStrictMode)(i, '"if" without "then" and "else" is ignored')
              let l = o(i, "then"),
                c = o(i, "else")
              if (!l && !c) return
              let u = s.let("valid", !0),
                d = s.name("_valid")
              if (
                ((a = e.subschema({ keyword: "if", compositeRule: !0, createErrors: !1, allErrors: !1 }, d)),
                e.mergeEvaluated(a),
                e.reset(),
                l && c)
              ) {
                let t = s.let("ifClause")
                ;(e.setParams({ ifClause: t }), s.if(d, p("then", t), p("else", t)))
              } else l ? s.if(d, p("then")) : s.if((0, t.not)(d), p("else"))
              function p(r, o) {
                return () => {
                  let a = e.subschema({ keyword: r }, d)
                  ;(s.assign(u, d),
                    e.mergeValidEvaluated(a, u),
                    o ? s.assign(o, (0, t._)`${r}`) : e.setParams({ ifClause: r }))
                }
              }
              e.pass(u, () => e.error(!0))
            },
          }
        }),
        ec = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = l()
          e.default = {
            keyword: ["then", "else"],
            schemaType: ["object", "boolean"],
            code({ keyword: e, parentSchema: r, it: o }) {
              void 0 === r.if && (0, t.checkStrictMode)(o, `"${e}" without "if" is ignored`)
            },
          }
        }),
        eu = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = F(),
            r = Z(),
            o = G(),
            a = W(),
            s = X(),
            n = Q(),
            i = ee(),
            l = et(),
            c = er(),
            u = eo(),
            d = ea(),
            p = es(),
            h = en(),
            m = ei(),
            f = el(),
            g = ec()
          e.default = function (e = !1) {
            let y = [
              d.default,
              p.default,
              h.default,
              m.default,
              f.default,
              g.default,
              i.default,
              l.default,
              n.default,
              c.default,
              u.default,
            ]
            return (e ? y.push(r.default, a.default) : y.push(t.default, o.default), y.push(s.default), y)
          }
        }),
        ed = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = i()
          e.default = {
            keyword: "format",
            type: ["number", "string"],
            schemaType: "string",
            $data: !0,
            error: {
              message: ({ schemaCode: e }) => (0, t.str)`must match format "${e}"`,
              params: ({ schemaCode: e }) => (0, t._)`{format: ${e}}`,
            },
            code(e, r) {
              let o,
                a,
                s,
                n,
                i,
                l,
                { gen: c, data: u, $data: d, schema: p, schemaCode: h, it: m } = e,
                { opts: f, errSchemaPath: g, schemaEnv: y, self: v } = m
              f.validateFormats &&
                (d
                  ? ((o = c.scopeValue("formats", { ref: v.formats, code: f.code.formats })),
                    (a = c.const("fDef", (0, t._)`${o}[${h}]`)),
                    (s = c.let("fType")),
                    (n = c.let("format")),
                    c.if(
                      (0, t._)`typeof ${a} == "object" && !(${a} instanceof RegExp)`,
                      () => c.assign(s, (0, t._)`${a}.type || "string"`).assign(n, (0, t._)`${a}.validate`),
                      () => c.assign(s, (0, t._)`"string"`).assign(n, a),
                    ),
                    e.fail$data(
                      (0, t.or)(
                        !1 === f.strictSchema ? t.nil : (0, t._)`${h} && !${n}`,
                        ((i = y.$async ? (0, t._)`(${a}.async ? await ${n}(${u}) : ${n}(${u}))` : (0, t._)`${n}(${u})`),
                        (l = (0, t._)`(typeof ${n} == "function" ? ${i} : ${n}.test(${u}))`),
                        (0, t._)`${n} && ${n} !== true && ${s} === ${r} && !${l}`),
                      ),
                    ))
                  : (function () {
                      var o
                      let a,
                        s,
                        n = v.formats[p]
                      if (!n) {
                        if (!1 === f.strictSchema) return v.logger.warn(i())
                        throw Error(i())
                        function i() {
                          return `unknown format "${p}" ignored in schema at path "${g}"`
                        }
                      }
                      if (!0 === n) return
                      let [l, d, h] =
                        ((a =
                          (o = n) instanceof RegExp
                            ? (0, t.regexpCode)(o)
                            : f.code.formats
                              ? (0, t._)`${f.code.formats}${(0, t.getProperty)(p)}`
                              : void 0),
                        (s = c.scopeValue("formats", { key: p, ref: o, code: a })),
                        "object" != typeof o || o instanceof RegExp
                          ? ["string", o, s]
                          : [o.type || "string", o.validate, (0, t._)`${s}.validate`])
                      l === r &&
                        e.pass(
                          (function () {
                            if ("object" == typeof n && !(n instanceof RegExp) && n.async) {
                              if (!y.$async) throw Error("async format in sync schema")
                              return (0, t._)`await ${h}(${u})`
                            }
                            return "function" == typeof d ? (0, t._)`${h}(${u})` : (0, t._)`${h}.test(${u})`
                          })(),
                        )
                    })())
            },
          }
        }),
        ep = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.default = [ed().default]))
        }),
        eh = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.contentVocabulary = e.metadataVocabulary = void 0),
            (e.metadataVocabulary = [
              "title",
              "description",
              "default",
              "deprecated",
              "readOnly",
              "writeOnly",
              "examples",
            ]),
            (e.contentVocabulary = ["contentMediaType", "contentEncoding", "contentSchema"]))
        }),
        em = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = O(),
            r = B(),
            o = eu(),
            a = ep(),
            s = eh()
          e.default = [t.default, r.default, (0, o.default)(), a.default, s.metadataVocabulary, s.contentVocabulary]
        }),
        ef = (0, o.t)((e) => {
          var t, r
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.DiscrError = void 0),
            ((r = t || (e.DiscrError = t = {})).Tag = "tag"),
            (r.Mapping = "mapping"))
        }),
        eg = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = i(),
            r = ef(),
            o = R(),
            a = w(),
            s = l()
          e.default = {
            keyword: "discriminator",
            type: "object",
            schemaType: "object",
            error: {
              message: ({ params: { discrError: e, tagName: t } }) =>
                e === r.DiscrError.Tag ? `tag "${t}" must be string` : `value of tag "${t}" must be in oneOf`,
              params: ({ params: { discrError: e, tag: r, tagName: o } }) =>
                (0, t._)`{error: ${e}, tag: ${o}, tagValue: ${r}}`,
            },
            code(e) {
              let { gen: n, data: i, schema: l, parentSchema: c, it: u } = e,
                { oneOf: d } = c
              if (!u.opts.discriminator) throw Error("discriminator: requires discriminator option")
              let p = l.propertyName
              if ("string" != typeof p) throw Error("discriminator: requires propertyName")
              if (l.mapping) throw Error("discriminator: mapping is not supported")
              if (!d) throw Error("discriminator: requires oneOf keyword")
              let h = n.let("valid", !1),
                m = n.const("tag", (0, t._)`${i}${(0, t.getProperty)(p)}`)
              ;(n.if(
                (0, t._)`typeof ${m} == "string"`,
                () =>
                  (function () {
                    let i = (function () {
                      var e
                      let t = {},
                        r = i(c),
                        n = !0
                      for (let t = 0; t < d.length; t++) {
                        let c = d[t]
                        if ((null == c ? void 0 : c.$ref) && !(0, s.schemaHasRulesButRef)(c, u.self.RULES)) {
                          let e = c.$ref
                          if (
                            ((c = o.resolveRef.call(u.self, u.schemaEnv.root, u.baseId, e)) instanceof o.SchemaEnv &&
                              (c = c.schema),
                            void 0 === c)
                          )
                            throw new a.default(u.opts.uriResolver, u.baseId, e)
                        }
                        let h = null == (e = null == c ? void 0 : c.properties) ? void 0 : e[p]
                        if ("object" != typeof h)
                          throw Error(
                            `discriminator: oneOf subschemas (or referenced schemas) must have "properties/${p}"`,
                          )
                        ;((n = n && (r || i(c))),
                          (function (e, t) {
                            if (e.const) l(e.const, t)
                            else if (e.enum) for (let r of e.enum) l(r, t)
                            else throw Error(`discriminator: "properties/${p}" must have "const" or "enum"`)
                          })(h, t))
                      }
                      if (!n) throw Error(`discriminator: "${p}" must be required`)
                      return t
                      function i({ required: e }) {
                        return Array.isArray(e) && e.includes(p)
                      }
                      function l(e, r) {
                        if ("string" != typeof e || e in t)
                          throw Error(`discriminator: "${p}" values must be unique strings`)
                        t[e] = r
                      }
                    })()
                    for (let r in (n.if(!1), i))
                      (n.elseIf((0, t._)`${m} === ${r}`),
                        n.assign(
                          h,
                          (function (r) {
                            let o = n.name("valid"),
                              a = e.subschema({ keyword: "oneOf", schemaProp: r }, o)
                            return (e.mergeEvaluated(a, t.Name), o)
                          })(i[r]),
                        ))
                    ;(n.else(), e.error(!1, { discrError: r.DiscrError.Mapping, tag: m, tagName: p }), n.endIf())
                  })(),
                () => e.error(!1, { discrError: r.DiscrError.Tag, tag: m, tagName: p }),
              ),
                e.ok(h))
            },
          }
        }),
        ey = (0, o.t)((e, t) => {
          t.exports = {
            $schema: "http://json-schema.org/draft-07/schema#",
            $id: "http://json-schema.org/draft-07/schema#",
            title: "Core schema meta-schema",
            definitions: {
              schemaArray: { type: "array", minItems: 1, items: { $ref: "#" } },
              nonNegativeInteger: { type: "integer", minimum: 0 },
              nonNegativeIntegerDefault0: { allOf: [{ $ref: "#/definitions/nonNegativeInteger" }, { default: 0 }] },
              simpleTypes: { enum: ["array", "boolean", "integer", "null", "number", "object", "string"] },
              stringArray: { type: "array", items: { type: "string" }, uniqueItems: !0, default: [] },
            },
            type: ["object", "boolean"],
            properties: {
              $id: { type: "string", format: "uri-reference" },
              $schema: { type: "string", format: "uri" },
              $ref: { type: "string", format: "uri-reference" },
              $comment: { type: "string" },
              title: { type: "string" },
              description: { type: "string" },
              default: !0,
              readOnly: { type: "boolean", default: !1 },
              examples: { type: "array", items: !0 },
              multipleOf: { type: "number", exclusiveMinimum: 0 },
              maximum: { type: "number" },
              exclusiveMaximum: { type: "number" },
              minimum: { type: "number" },
              exclusiveMinimum: { type: "number" },
              maxLength: { $ref: "#/definitions/nonNegativeInteger" },
              minLength: { $ref: "#/definitions/nonNegativeIntegerDefault0" },
              pattern: { type: "string", format: "regex" },
              additionalItems: { $ref: "#" },
              items: { anyOf: [{ $ref: "#" }, { $ref: "#/definitions/schemaArray" }], default: !0 },
              maxItems: { $ref: "#/definitions/nonNegativeInteger" },
              minItems: { $ref: "#/definitions/nonNegativeIntegerDefault0" },
              uniqueItems: { type: "boolean", default: !1 },
              contains: { $ref: "#" },
              maxProperties: { $ref: "#/definitions/nonNegativeInteger" },
              minProperties: { $ref: "#/definitions/nonNegativeIntegerDefault0" },
              required: { $ref: "#/definitions/stringArray" },
              additionalProperties: { $ref: "#" },
              definitions: { type: "object", additionalProperties: { $ref: "#" }, default: {} },
              properties: { type: "object", additionalProperties: { $ref: "#" }, default: {} },
              patternProperties: {
                type: "object",
                additionalProperties: { $ref: "#" },
                propertyNames: { format: "regex" },
                default: {},
              },
              dependencies: {
                type: "object",
                additionalProperties: { anyOf: [{ $ref: "#" }, { $ref: "#/definitions/stringArray" }] },
              },
              propertyNames: { $ref: "#" },
              const: !0,
              enum: { type: "array", items: !0, minItems: 1, uniqueItems: !0 },
              type: {
                anyOf: [
                  { $ref: "#/definitions/simpleTypes" },
                  { type: "array", items: { $ref: "#/definitions/simpleTypes" }, minItems: 1, uniqueItems: !0 },
                ],
              },
              format: { type: "string" },
              contentMediaType: { type: "string" },
              contentEncoding: { type: "string" },
              if: { $ref: "#" },
              then: { $ref: "#" },
              else: { $ref: "#" },
              allOf: { $ref: "#/definitions/schemaArray" },
              anyOf: { $ref: "#/definitions/schemaArray" },
              oneOf: { $ref: "#/definitions/schemaArray" },
              not: { $ref: "#" },
            },
            default: !0,
          }
        }),
        ev = (0, o.t)((e, t) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.MissingRefError =
              e.ValidationError =
              e.CodeGen =
              e.Name =
              e.nil =
              e.stringify =
              e.str =
              e._ =
              e.KeywordCxt =
              e.Ajv =
                void 0))
          let r = x(),
            o = em(),
            a = eg(),
            s = ey(),
            n = ["/properties"],
            l = "http://json-schema.org/draft-07/schema"
          var c = class extends r.default {
            _addVocabularies() {
              ;(super._addVocabularies(),
                o.default.forEach((e) => this.addVocabulary(e)),
                this.opts.discriminator && this.addKeyword(a.default))
            }
            _addDefaultMetaSchema() {
              if ((super._addDefaultMetaSchema(), !this.opts.meta)) return
              let e = this.opts.$data ? this.$dataMetaSchema(s, n) : s
              ;(this.addMetaSchema(e, l, !1), (this.refs["http://json-schema.org/schema"] = l))
            }
            defaultMeta() {
              return (this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(l) ? l : void 0))
            }
          }
          ;((e.Ajv = c),
            (t.exports = e = c),
            (t.exports.Ajv = c),
            Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.default = c))
          var u = P()
          Object.defineProperty(e, "KeywordCxt", {
            enumerable: !0,
            get: function () {
              return u.KeywordCxt
            },
          })
          var d = i()
          ;(Object.defineProperty(e, "_", {
            enumerable: !0,
            get: function () {
              return d._
            },
          }),
            Object.defineProperty(e, "str", {
              enumerable: !0,
              get: function () {
                return d.str
              },
            }),
            Object.defineProperty(e, "stringify", {
              enumerable: !0,
              get: function () {
                return d.stringify
              },
            }),
            Object.defineProperty(e, "nil", {
              enumerable: !0,
              get: function () {
                return d.nil
              },
            }),
            Object.defineProperty(e, "Name", {
              enumerable: !0,
              get: function () {
                return d.Name
              },
            }),
            Object.defineProperty(e, "CodeGen", {
              enumerable: !0,
              get: function () {
                return d.CodeGen
              },
            }))
          var p = $()
          Object.defineProperty(e, "ValidationError", {
            enumerable: !0,
            get: function () {
              return p.default
            },
          })
          var h = w()
          Object.defineProperty(e, "MissingRefError", {
            enumerable: !0,
            get: function () {
              return h.default
            },
          })
        }),
        e_ = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.dynamicAnchor = void 0))
          let t = i(),
            r = c(),
            o = R(),
            a = q()
          function s(e, s) {
            let { gen: n, it: i } = e
            i.schemaEnv.root.dynamicAnchors[s] = !0
            let l = (0, t._)`${r.default.dynamicAnchors}${(0, t.getProperty)(s)}`,
              c =
                "#" === i.errSchemaPath
                  ? i.validateName
                  : (function (e) {
                      let { schemaEnv: t, schema: r, self: s } = e.it,
                        { root: n, baseId: i, localRefs: l, meta: c } = t.root,
                        { schemaId: u } = s.opts,
                        d = new o.SchemaEnv({ schema: r, schemaId: u, root: n, baseId: i, localRefs: l, meta: c })
                      return (o.compileSchema.call(s, d), (0, a.getValidate)(e, d))
                    })(e)
            n.if((0, t._)`!${l}`, () => n.assign(l, c))
          }
          ;((e.dynamicAnchor = s),
            (e.default = { keyword: "$dynamicAnchor", schemaType: "string", code: (e) => s(e, e.schema) }))
        }),
        eS = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.dynamicRef = void 0))
          let t = i(),
            r = c(),
            o = q()
          function a(e, a) {
            let { gen: s, keyword: n, it: i } = e
            if ("#" !== a[0]) throw Error(`"${n}" only supports hash fragment reference`)
            let l = a.slice(1)
            if (i.allErrors) c()
            else {
              let t = s.let("valid", !1)
              ;(c(t), e.ok(t))
            }
            function c(e) {
              if (i.schemaEnv.root.dynamicAnchors[l]) {
                let o = s.let("_v", (0, t._)`${r.default.dynamicAnchors}${(0, t.getProperty)(l)}`)
                s.if(o, u(o, e), u(i.validateName, e))
              } else u(i.validateName, e)()
            }
            function u(t, r) {
              return r
                ? () =>
                    s.block(() => {
                      ;((0, o.callRef)(e, t), s.let(r, !0))
                    })
                : () => (0, o.callRef)(e, t)
            }
          }
          ;((e.dynamicRef = a),
            (e.default = { keyword: "$dynamicRef", schemaType: "string", code: (e) => a(e, e.schema) }))
        }),
        eb = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = e_(),
            r = l()
          e.default = {
            keyword: "$recursiveAnchor",
            schemaType: "boolean",
            code(e) {
              e.schema
                ? (0, t.dynamicAnchor)(e, "")
                : (0, r.checkStrictMode)(e.it, "$recursiveAnchor: false is ignored")
            },
          }
        }),
        eP = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = eS()
          e.default = { keyword: "$recursiveRef", schemaType: "string", code: (e) => (0, t.dynamicRef)(e, e.schema) }
        }),
        e$ = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = e_(),
            r = eS(),
            o = eb(),
            a = eP()
          e.default = [t.default, r.default, o.default, a.default]
        }),
        ew = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = Q()
          e.default = {
            keyword: "dependentRequired",
            type: "object",
            schemaType: "object",
            error: t.error,
            code: (e) => (0, t.validatePropertyDeps)(e),
          }
        }),
        eR = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = Q()
          e.default = {
            keyword: "dependentSchemas",
            type: "object",
            schemaType: "object",
            code: (e) => (0, t.validateSchemaDeps)(e),
          }
        }),
        ej = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = l()
          e.default = {
            keyword: ["maxContains", "minContains"],
            type: "array",
            schemaType: "number",
            code({ keyword: e, parentSchema: r, it: o }) {
              void 0 === r.contains && (0, t.checkStrictMode)(o, `"${e}" without "contains" is ignored`)
            },
          }
        }),
        ek = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = ew(),
            r = eR(),
            o = ej()
          e.default = [t.default, r.default, o.default]
        }),
        eI = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = i(),
            r = l(),
            o = c()
          e.default = {
            keyword: "unevaluatedProperties",
            type: "object",
            schemaType: ["boolean", "object"],
            trackErrors: !0,
            error: {
              message: "must NOT have unevaluated properties",
              params: ({ params: e }) => (0, t._)`{unevaluatedProperty: ${e.unevaluatedProperty}}`,
            },
            code(e) {
              let { gen: a, schema: s, data: n, errsCount: i, it: l } = e
              if (!i) throw Error("ajv implementation error")
              let { allErrors: c, props: u } = l
              function d(o) {
                if (!1 === s) {
                  ;(e.setParams({ unevaluatedProperty: o }), e.error(), c || a.break())
                  return
                }
                if (!(0, r.alwaysValidSchema)(l, s)) {
                  let s = a.name("valid")
                  ;(e.subschema({ keyword: "unevaluatedProperties", dataProp: o, dataPropType: r.Type.Str }, s),
                    c || a.if((0, t.not)(s), () => a.break()))
                }
              }
              ;(u instanceof t.Name
                ? a.if((0, t._)`${u} !== true`, () =>
                    a.forIn("key", n, (e) => {
                      var r, o
                      return a.if(((r = u), (o = e), (0, t._)`!${r} || !${r}[${o}]`), () => d(e))
                    }),
                  )
                : !0 !== u &&
                  a.forIn("key", n, (e) =>
                    void 0 === u
                      ? d(e)
                      : a.if(
                          (function (e, r) {
                            let o = []
                            for (let a in e) !0 === e[a] && o.push((0, t._)`${r} !== ${a}`)
                            return (0, t.and)(...o)
                          })(u, e),
                          () => d(e),
                        ),
                  ),
                (l.props = !0),
                e.ok((0, t._)`${i} === ${o.default.errors}`))
            },
          }
        }),
        eC = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = i(),
            r = l()
          e.default = {
            keyword: "unevaluatedItems",
            type: "array",
            schemaType: ["boolean", "object"],
            error: {
              message: ({ params: { len: e } }) => (0, t.str)`must NOT have more than ${e} items`,
              params: ({ params: { len: e } }) => (0, t._)`{limit: ${e}}`,
            },
            code(e) {
              let { gen: o, schema: a, data: s, it: n } = e,
                i = n.items || 0
              if (!0 === i) return
              let l = o.const("len", (0, t._)`${s}.length`)
              if (!1 === a) (e.setParams({ len: i }), e.fail((0, t._)`${l} > ${i}`))
              else if ("object" == typeof a && !(0, r.alwaysValidSchema)(n, a)) {
                let a = o.var("valid", (0, t._)`${l} <= ${i}`)
                ;(o.if((0, t.not)(a), () => {
                  var s, c
                  ;((s = a),
                    (c = i),
                    void o.forRange("i", c, l, (a) => {
                      ;(e.subschema({ keyword: "unevaluatedItems", dataProp: a, dataPropType: r.Type.Num }, s),
                        n.allErrors || o.if((0, t.not)(s), () => o.break()))
                    }))
                }),
                  e.ok(a))
              }
              n.items = !0
            },
          }
        }),
        eE = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = eI(),
            r = eC()
          e.default = [t.default, r.default]
        }),
        ex = (0, o.t)((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2019-09/schema",
            $id: "https://json-schema.org/draft/2019-09/schema",
            $vocabulary: {
              "https://json-schema.org/draft/2019-09/vocab/core": !0,
              "https://json-schema.org/draft/2019-09/vocab/applicator": !0,
              "https://json-schema.org/draft/2019-09/vocab/validation": !0,
              "https://json-schema.org/draft/2019-09/vocab/meta-data": !0,
              "https://json-schema.org/draft/2019-09/vocab/format": !1,
              "https://json-schema.org/draft/2019-09/vocab/content": !0,
            },
            $recursiveAnchor: !0,
            title: "Core and Validation specifications meta-schema",
            allOf: [
              { $ref: "meta/core" },
              { $ref: "meta/applicator" },
              { $ref: "meta/validation" },
              { $ref: "meta/meta-data" },
              { $ref: "meta/format" },
              { $ref: "meta/content" },
            ],
            type: ["object", "boolean"],
            properties: {
              definitions: {
                $comment:
                  "While no longer an official keyword as it is replaced by $defs, this keyword is retained in the meta-schema to prevent incompatible extensions as it remains in common use.",
                type: "object",
                additionalProperties: { $recursiveRef: "#" },
                default: {},
              },
              dependencies: {
                $comment:
                  '"dependencies" is no longer a keyword, but schema authors should avoid redefining it to facilitate a smooth transition to "dependentSchemas" and "dependentRequired"',
                type: "object",
                additionalProperties: {
                  anyOf: [{ $recursiveRef: "#" }, { $ref: "meta/validation#/$defs/stringArray" }],
                },
              },
            },
          }
        }),
        eT = (0, o.t)((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2019-09/schema",
            $id: "https://json-schema.org/draft/2019-09/meta/applicator",
            $vocabulary: { "https://json-schema.org/draft/2019-09/vocab/applicator": !0 },
            $recursiveAnchor: !0,
            title: "Applicator vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              additionalItems: { $recursiveRef: "#" },
              unevaluatedItems: { $recursiveRef: "#" },
              items: { anyOf: [{ $recursiveRef: "#" }, { $ref: "#/$defs/schemaArray" }] },
              contains: { $recursiveRef: "#" },
              additionalProperties: { $recursiveRef: "#" },
              unevaluatedProperties: { $recursiveRef: "#" },
              properties: { type: "object", additionalProperties: { $recursiveRef: "#" }, default: {} },
              patternProperties: {
                type: "object",
                additionalProperties: { $recursiveRef: "#" },
                propertyNames: { format: "regex" },
                default: {},
              },
              dependentSchemas: { type: "object", additionalProperties: { $recursiveRef: "#" } },
              propertyNames: { $recursiveRef: "#" },
              if: { $recursiveRef: "#" },
              then: { $recursiveRef: "#" },
              else: { $recursiveRef: "#" },
              allOf: { $ref: "#/$defs/schemaArray" },
              anyOf: { $ref: "#/$defs/schemaArray" },
              oneOf: { $ref: "#/$defs/schemaArray" },
              not: { $recursiveRef: "#" },
            },
            $defs: { schemaArray: { type: "array", minItems: 1, items: { $recursiveRef: "#" } } },
          }
        }),
        eq = (0, o.t)((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2019-09/schema",
            $id: "https://json-schema.org/draft/2019-09/meta/content",
            $vocabulary: { "https://json-schema.org/draft/2019-09/vocab/content": !0 },
            $recursiveAnchor: !0,
            title: "Content vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              contentMediaType: { type: "string" },
              contentEncoding: { type: "string" },
              contentSchema: { $recursiveRef: "#" },
            },
          }
        }),
        eO = (0, o.t)((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2019-09/schema",
            $id: "https://json-schema.org/draft/2019-09/meta/core",
            $vocabulary: { "https://json-schema.org/draft/2019-09/vocab/core": !0 },
            $recursiveAnchor: !0,
            title: "Core vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              $id: {
                type: "string",
                format: "uri-reference",
                $comment: "Non-empty fragments not allowed.",
                pattern: "^[^#]*#?$",
              },
              $schema: { type: "string", format: "uri" },
              $anchor: { type: "string", pattern: "^[A-Za-z][-A-Za-z0-9.:_]*$" },
              $ref: { type: "string", format: "uri-reference" },
              $recursiveRef: { type: "string", format: "uri-reference" },
              $recursiveAnchor: { type: "boolean", default: !1 },
              $vocabulary: {
                type: "object",
                propertyNames: { type: "string", format: "uri" },
                additionalProperties: { type: "boolean" },
              },
              $comment: { type: "string" },
              $defs: { type: "object", additionalProperties: { $recursiveRef: "#" }, default: {} },
            },
          }
        }),
        eY = (0, o.t)((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2019-09/schema",
            $id: "https://json-schema.org/draft/2019-09/meta/format",
            $vocabulary: { "https://json-schema.org/draft/2019-09/vocab/format": !0 },
            $recursiveAnchor: !0,
            title: "Format vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: { format: { type: "string" } },
          }
        }),
        eM = (0, o.t)((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2019-09/schema",
            $id: "https://json-schema.org/draft/2019-09/meta/meta-data",
            $vocabulary: { "https://json-schema.org/draft/2019-09/vocab/meta-data": !0 },
            $recursiveAnchor: !0,
            title: "Meta-data vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              title: { type: "string" },
              description: { type: "string" },
              default: !0,
              deprecated: { type: "boolean", default: !1 },
              readOnly: { type: "boolean", default: !1 },
              writeOnly: { type: "boolean", default: !1 },
              examples: { type: "array", items: !0 },
            },
          }
        }),
        eN = (0, o.t)((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2019-09/schema",
            $id: "https://json-schema.org/draft/2019-09/meta/validation",
            $vocabulary: { "https://json-schema.org/draft/2019-09/vocab/validation": !0 },
            $recursiveAnchor: !0,
            title: "Validation vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              multipleOf: { type: "number", exclusiveMinimum: 0 },
              maximum: { type: "number" },
              exclusiveMaximum: { type: "number" },
              minimum: { type: "number" },
              exclusiveMinimum: { type: "number" },
              maxLength: { $ref: "#/$defs/nonNegativeInteger" },
              minLength: { $ref: "#/$defs/nonNegativeIntegerDefault0" },
              pattern: { type: "string", format: "regex" },
              maxItems: { $ref: "#/$defs/nonNegativeInteger" },
              minItems: { $ref: "#/$defs/nonNegativeIntegerDefault0" },
              uniqueItems: { type: "boolean", default: !1 },
              maxContains: { $ref: "#/$defs/nonNegativeInteger" },
              minContains: { $ref: "#/$defs/nonNegativeInteger", default: 1 },
              maxProperties: { $ref: "#/$defs/nonNegativeInteger" },
              minProperties: { $ref: "#/$defs/nonNegativeIntegerDefault0" },
              required: { $ref: "#/$defs/stringArray" },
              dependentRequired: { type: "object", additionalProperties: { $ref: "#/$defs/stringArray" } },
              const: !0,
              enum: { type: "array", items: !0 },
              type: {
                anyOf: [
                  { $ref: "#/$defs/simpleTypes" },
                  { type: "array", items: { $ref: "#/$defs/simpleTypes" }, minItems: 1, uniqueItems: !0 },
                ],
              },
            },
            $defs: {
              nonNegativeInteger: { type: "integer", minimum: 0 },
              nonNegativeIntegerDefault0: { $ref: "#/$defs/nonNegativeInteger", default: 0 },
              simpleTypes: { enum: ["array", "boolean", "integer", "null", "number", "object", "string"] },
              stringArray: { type: "array", items: { type: "string" }, uniqueItems: !0, default: [] },
            },
          }
        }),
        ez = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = ex(),
            r = eT(),
            o = eq(),
            a = eO(),
            s = eY(),
            n = eM(),
            i = eN(),
            l = ["/properties"]
          e.default = function (e) {
            return ([t, r, o, a, c(this, s), n, c(this, i)].forEach((e) => this.addMetaSchema(e, void 0, !1)), this)
            function c(t, r) {
              return e ? t.$dataMetaSchema(r, l) : r
            }
          }
        }),
        eA = (0, o.t)((e, t) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.MissingRefError =
              e.ValidationError =
              e.CodeGen =
              e.Name =
              e.nil =
              e.stringify =
              e.str =
              e._ =
              e.KeywordCxt =
              e.Ajv2019 =
                void 0))
          let r = x(),
            o = em(),
            a = e$(),
            s = ek(),
            n = eE(),
            l = eg(),
            c = ez(),
            u = "https://json-schema.org/draft/2019-09/schema"
          var d = class extends r.default {
            constructor(e = {}) {
              super({ ...e, dynamicRef: !0, next: !0, unevaluated: !0 })
            }
            _addVocabularies() {
              ;(super._addVocabularies(),
                this.addVocabulary(a.default),
                o.default.forEach((e) => this.addVocabulary(e)),
                this.addVocabulary(s.default),
                this.addVocabulary(n.default),
                this.opts.discriminator && this.addKeyword(l.default))
            }
            _addDefaultMetaSchema() {
              super._addDefaultMetaSchema()
              let { $data: e, meta: t } = this.opts
              t && (c.default.call(this, e), (this.refs["http://json-schema.org/schema"] = u))
            }
            defaultMeta() {
              return (this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(u) ? u : void 0))
            }
          }
          ;((e.Ajv2019 = d),
            (t.exports = e = d),
            (t.exports.Ajv2019 = d),
            Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.default = d))
          var p = P()
          Object.defineProperty(e, "KeywordCxt", {
            enumerable: !0,
            get: function () {
              return p.KeywordCxt
            },
          })
          var h = i()
          ;(Object.defineProperty(e, "_", {
            enumerable: !0,
            get: function () {
              return h._
            },
          }),
            Object.defineProperty(e, "str", {
              enumerable: !0,
              get: function () {
                return h.str
              },
            }),
            Object.defineProperty(e, "stringify", {
              enumerable: !0,
              get: function () {
                return h.stringify
              },
            }),
            Object.defineProperty(e, "nil", {
              enumerable: !0,
              get: function () {
                return h.nil
              },
            }),
            Object.defineProperty(e, "Name", {
              enumerable: !0,
              get: function () {
                return h.Name
              },
            }),
            Object.defineProperty(e, "CodeGen", {
              enumerable: !0,
              get: function () {
                return h.CodeGen
              },
            }))
          var m = $()
          Object.defineProperty(e, "ValidationError", {
            enumerable: !0,
            get: function () {
              return m.default
            },
          })
          var f = w()
          Object.defineProperty(e, "MissingRefError", {
            enumerable: !0,
            get: function () {
              return f.default
            },
          })
        }),
        eL = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = O(),
            r = B(),
            o = eu(),
            a = e$(),
            s = ek(),
            n = eE(),
            i = ep(),
            l = eh()
          e.default = [
            a.default,
            t.default,
            r.default,
            (0, o.default)(!0),
            i.default,
            l.metadataVocabulary,
            l.contentVocabulary,
            s.default,
            n.default,
          ]
        }),
        eH = (0, o.t)((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2020-12/schema",
            $id: "https://json-schema.org/draft/2020-12/schema",
            $vocabulary: {
              "https://json-schema.org/draft/2020-12/vocab/core": !0,
              "https://json-schema.org/draft/2020-12/vocab/applicator": !0,
              "https://json-schema.org/draft/2020-12/vocab/unevaluated": !0,
              "https://json-schema.org/draft/2020-12/vocab/validation": !0,
              "https://json-schema.org/draft/2020-12/vocab/meta-data": !0,
              "https://json-schema.org/draft/2020-12/vocab/format-annotation": !0,
              "https://json-schema.org/draft/2020-12/vocab/content": !0,
            },
            $dynamicAnchor: "meta",
            title: "Core and Validation specifications meta-schema",
            allOf: [
              { $ref: "meta/core" },
              { $ref: "meta/applicator" },
              { $ref: "meta/unevaluated" },
              { $ref: "meta/validation" },
              { $ref: "meta/meta-data" },
              { $ref: "meta/format-annotation" },
              { $ref: "meta/content" },
            ],
            type: ["object", "boolean"],
            $comment:
              "This meta-schema also defines keywords that have appeared in previous drafts in order to prevent incompatible extensions as they remain in common use.",
            properties: {
              definitions: {
                $comment: '"definitions" has been replaced by "$defs".',
                type: "object",
                additionalProperties: { $dynamicRef: "#meta" },
                deprecated: !0,
                default: {},
              },
              dependencies: {
                $comment:
                  '"dependencies" has been split and replaced by "dependentSchemas" and "dependentRequired" in order to serve their differing semantics.',
                type: "object",
                additionalProperties: {
                  anyOf: [{ $dynamicRef: "#meta" }, { $ref: "meta/validation#/$defs/stringArray" }],
                },
                deprecated: !0,
                default: {},
              },
              $recursiveAnchor: {
                $comment: '"$recursiveAnchor" has been replaced by "$dynamicAnchor".',
                $ref: "meta/core#/$defs/anchorString",
                deprecated: !0,
              },
              $recursiveRef: {
                $comment: '"$recursiveRef" has been replaced by "$dynamicRef".',
                $ref: "meta/core#/$defs/uriReferenceString",
                deprecated: !0,
              },
            },
          }
        }),
        eD = (0, o.t)((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2020-12/schema",
            $id: "https://json-schema.org/draft/2020-12/meta/applicator",
            $vocabulary: { "https://json-schema.org/draft/2020-12/vocab/applicator": !0 },
            $dynamicAnchor: "meta",
            title: "Applicator vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              prefixItems: { $ref: "#/$defs/schemaArray" },
              items: { $dynamicRef: "#meta" },
              contains: { $dynamicRef: "#meta" },
              additionalProperties: { $dynamicRef: "#meta" },
              properties: { type: "object", additionalProperties: { $dynamicRef: "#meta" }, default: {} },
              patternProperties: {
                type: "object",
                additionalProperties: { $dynamicRef: "#meta" },
                propertyNames: { format: "regex" },
                default: {},
              },
              dependentSchemas: { type: "object", additionalProperties: { $dynamicRef: "#meta" }, default: {} },
              propertyNames: { $dynamicRef: "#meta" },
              if: { $dynamicRef: "#meta" },
              then: { $dynamicRef: "#meta" },
              else: { $dynamicRef: "#meta" },
              allOf: { $ref: "#/$defs/schemaArray" },
              anyOf: { $ref: "#/$defs/schemaArray" },
              oneOf: { $ref: "#/$defs/schemaArray" },
              not: { $dynamicRef: "#meta" },
            },
            $defs: { schemaArray: { type: "array", minItems: 1, items: { $dynamicRef: "#meta" } } },
          }
        }),
        eV = (0, o.t)((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2020-12/schema",
            $id: "https://json-schema.org/draft/2020-12/meta/unevaluated",
            $vocabulary: { "https://json-schema.org/draft/2020-12/vocab/unevaluated": !0 },
            $dynamicAnchor: "meta",
            title: "Unevaluated applicator vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: { unevaluatedItems: { $dynamicRef: "#meta" }, unevaluatedProperties: { $dynamicRef: "#meta" } },
          }
        }),
        eU = (0, o.t)((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2020-12/schema",
            $id: "https://json-schema.org/draft/2020-12/meta/content",
            $vocabulary: { "https://json-schema.org/draft/2020-12/vocab/content": !0 },
            $dynamicAnchor: "meta",
            title: "Content vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              contentEncoding: { type: "string" },
              contentMediaType: { type: "string" },
              contentSchema: { $dynamicRef: "#meta" },
            },
          }
        }),
        eK = (0, o.t)((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2020-12/schema",
            $id: "https://json-schema.org/draft/2020-12/meta/core",
            $vocabulary: { "https://json-schema.org/draft/2020-12/vocab/core": !0 },
            $dynamicAnchor: "meta",
            title: "Core vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              $id: {
                $ref: "#/$defs/uriReferenceString",
                $comment: "Non-empty fragments not allowed.",
                pattern: "^[^#]*#?$",
              },
              $schema: { $ref: "#/$defs/uriString" },
              $ref: { $ref: "#/$defs/uriReferenceString" },
              $anchor: { $ref: "#/$defs/anchorString" },
              $dynamicRef: { $ref: "#/$defs/uriReferenceString" },
              $dynamicAnchor: { $ref: "#/$defs/anchorString" },
              $vocabulary: {
                type: "object",
                propertyNames: { $ref: "#/$defs/uriString" },
                additionalProperties: { type: "boolean" },
              },
              $comment: { type: "string" },
              $defs: { type: "object", additionalProperties: { $dynamicRef: "#meta" } },
            },
            $defs: {
              anchorString: { type: "string", pattern: "^[A-Za-z_][-A-Za-z0-9._]*$" },
              uriString: { type: "string", format: "uri" },
              uriReferenceString: { type: "string", format: "uri-reference" },
            },
          }
        }),
        eJ = (0, o.t)((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2020-12/schema",
            $id: "https://json-schema.org/draft/2020-12/meta/format-annotation",
            $vocabulary: { "https://json-schema.org/draft/2020-12/vocab/format-annotation": !0 },
            $dynamicAnchor: "meta",
            title: "Format vocabulary meta-schema for annotation results",
            type: ["object", "boolean"],
            properties: { format: { type: "string" } },
          }
        }),
        eB = (0, o.t)((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2020-12/schema",
            $id: "https://json-schema.org/draft/2020-12/meta/meta-data",
            $vocabulary: { "https://json-schema.org/draft/2020-12/vocab/meta-data": !0 },
            $dynamicAnchor: "meta",
            title: "Meta-data vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              title: { type: "string" },
              description: { type: "string" },
              default: !0,
              deprecated: { type: "boolean", default: !1 },
              readOnly: { type: "boolean", default: !1 },
              writeOnly: { type: "boolean", default: !1 },
              examples: { type: "array", items: !0 },
            },
          }
        }),
        eF = (0, o.t)((e, t) => {
          t.exports = {
            $schema: "https://json-schema.org/draft/2020-12/schema",
            $id: "https://json-schema.org/draft/2020-12/meta/validation",
            $vocabulary: { "https://json-schema.org/draft/2020-12/vocab/validation": !0 },
            $dynamicAnchor: "meta",
            title: "Validation vocabulary meta-schema",
            type: ["object", "boolean"],
            properties: {
              type: {
                anyOf: [
                  { $ref: "#/$defs/simpleTypes" },
                  { type: "array", items: { $ref: "#/$defs/simpleTypes" }, minItems: 1, uniqueItems: !0 },
                ],
              },
              const: !0,
              enum: { type: "array", items: !0 },
              multipleOf: { type: "number", exclusiveMinimum: 0 },
              maximum: { type: "number" },
              exclusiveMaximum: { type: "number" },
              minimum: { type: "number" },
              exclusiveMinimum: { type: "number" },
              maxLength: { $ref: "#/$defs/nonNegativeInteger" },
              minLength: { $ref: "#/$defs/nonNegativeIntegerDefault0" },
              pattern: { type: "string", format: "regex" },
              maxItems: { $ref: "#/$defs/nonNegativeInteger" },
              minItems: { $ref: "#/$defs/nonNegativeIntegerDefault0" },
              uniqueItems: { type: "boolean", default: !1 },
              maxContains: { $ref: "#/$defs/nonNegativeInteger" },
              minContains: { $ref: "#/$defs/nonNegativeInteger", default: 1 },
              maxProperties: { $ref: "#/$defs/nonNegativeInteger" },
              minProperties: { $ref: "#/$defs/nonNegativeIntegerDefault0" },
              required: { $ref: "#/$defs/stringArray" },
              dependentRequired: { type: "object", additionalProperties: { $ref: "#/$defs/stringArray" } },
            },
            $defs: {
              nonNegativeInteger: { type: "integer", minimum: 0 },
              nonNegativeIntegerDefault0: { $ref: "#/$defs/nonNegativeInteger", default: 0 },
              simpleTypes: { enum: ["array", "boolean", "integer", "null", "number", "object", "string"] },
              stringArray: { type: "array", items: { type: "string" }, uniqueItems: !0, default: [] },
            },
          }
        }),
        eG = (0, o.t)((e) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let t = eH(),
            r = eD(),
            o = eV(),
            a = eU(),
            s = eK(),
            n = eJ(),
            i = eB(),
            l = eF(),
            c = ["/properties"]
          e.default = function (e) {
            return ([t, r, o, a, s, u(this, n), i, u(this, l)].forEach((e) => this.addMetaSchema(e, void 0, !1)), this)
            function u(t, r) {
              return e ? t.$dataMetaSchema(r, c) : r
            }
          }
        }),
        eZ = (0, o.t)((e, t) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.MissingRefError =
              e.ValidationError =
              e.CodeGen =
              e.Name =
              e.nil =
              e.stringify =
              e.str =
              e._ =
              e.KeywordCxt =
              e.Ajv2020 =
                void 0))
          let r = x(),
            o = eL(),
            a = eg(),
            s = eG(),
            n = "https://json-schema.org/draft/2020-12/schema"
          var l = class extends r.default {
            constructor(e = {}) {
              super({ ...e, dynamicRef: !0, next: !0, unevaluated: !0 })
            }
            _addVocabularies() {
              ;(super._addVocabularies(),
                o.default.forEach((e) => this.addVocabulary(e)),
                this.opts.discriminator && this.addKeyword(a.default))
            }
            _addDefaultMetaSchema() {
              super._addDefaultMetaSchema()
              let { $data: e, meta: t } = this.opts
              t && (s.default.call(this, e), (this.refs["http://json-schema.org/schema"] = n))
            }
            defaultMeta() {
              return (this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(n) ? n : void 0))
            }
          }
          ;((e.Ajv2020 = l),
            (t.exports = e = l),
            (t.exports.Ajv2020 = l),
            Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.default = l))
          var c = P()
          Object.defineProperty(e, "KeywordCxt", {
            enumerable: !0,
            get: function () {
              return c.KeywordCxt
            },
          })
          var u = i()
          ;(Object.defineProperty(e, "_", {
            enumerable: !0,
            get: function () {
              return u._
            },
          }),
            Object.defineProperty(e, "str", {
              enumerable: !0,
              get: function () {
                return u.str
              },
            }),
            Object.defineProperty(e, "stringify", {
              enumerable: !0,
              get: function () {
                return u.stringify
              },
            }),
            Object.defineProperty(e, "nil", {
              enumerable: !0,
              get: function () {
                return u.nil
              },
            }),
            Object.defineProperty(e, "Name", {
              enumerable: !0,
              get: function () {
                return u.Name
              },
            }),
            Object.defineProperty(e, "CodeGen", {
              enumerable: !0,
              get: function () {
                return u.CodeGen
              },
            }))
          var d = $()
          Object.defineProperty(e, "ValidationError", {
            enumerable: !0,
            get: function () {
              return d.default
            },
          })
          var p = w()
          Object.defineProperty(e, "MissingRefError", {
            enumerable: !0,
            get: function () {
              return p.default
            },
          })
        }),
        eW = (0, o.t)((e) => {
          function t(e, t) {
            return { validate: e, compare: t }
          }
          ;(Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.formatNames = e.fastFormats = e.fullFormats = void 0),
            (e.fullFormats = {
              date: t(a, s),
              time: t(i(!0), l),
              "date-time": t(d(!0), p),
              "iso-time": t(i(), c),
              "iso-date-time": t(d(), h),
              duration: /^P(?!$)((\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+S)?)?|(\d+W)?)$/,
              uri: function (e) {
                return m.test(e) && f.test(e)
              },
              "uri-reference":
                /^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i,
              "uri-template":
                /^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*\})*$/i,
              url: /^(?:https?|ftp):\/\/(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)(?:\.(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)*(?:\.(?:[a-z\u{00a1}-\u{ffff}]{2,})))(?::\d{2,5})?(?:\/[^\s]*)?$/iu,
              email:
                /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i,
              hostname:
                /^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i,
              ipv4: /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,
              ipv6: /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i,
              regex: function (e) {
                if (S.test(e)) return !1
                try {
                  return (new RegExp(e), !0)
                } catch (e) {
                  return !1
                }
              },
              uuid: /^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i,
              "json-pointer": /^(?:\/(?:[^~/]|~0|~1)*)*$/,
              "json-pointer-uri-fragment": /^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i,
              "relative-json-pointer": /^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/,
              byte: function (e) {
                return ((g.lastIndex = 0), g.test(e))
              },
              int32: {
                type: "number",
                validate: function (e) {
                  return Number.isInteger(e) && e <= v && e >= y
                },
              },
              int64: {
                type: "number",
                validate: function (e) {
                  return Number.isInteger(e)
                },
              },
              float: { type: "number", validate: _ },
              double: { type: "number", validate: _ },
              password: !0,
              binary: !0,
            }),
            (e.fastFormats = {
              ...e.fullFormats,
              date: t(/^\d\d\d\d-[0-1]\d-[0-3]\d$/, s),
              time: t(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, l),
              "date-time": t(
                /^\d\d\d\d-[0-1]\d-[0-3]\dt(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i,
                p,
              ),
              "iso-time": t(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, c),
              "iso-date-time": t(
                /^\d\d\d\d-[0-1]\d-[0-3]\d[t\s](?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i,
                h,
              ),
              uri: /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/)?[^\s]*$/i,
              "uri-reference": /^(?:(?:[a-z][a-z0-9+\-.]*:)?\/?\/)?(?:[^\\\s#][^\s#]*)?(?:#[^\\\s]*)?$/i,
              email:
                /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i,
            }),
            (e.formatNames = Object.keys(e.fullFormats)))
          let r = /^(\d\d\d\d)-(\d\d)-(\d\d)$/,
            o = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
          function a(e) {
            var t
            let a = r.exec(e)
            if (!a) return !1
            let s = +a[1],
              n = +a[2],
              i = +a[3]
            return (
              n >= 1 &&
              n <= 12 &&
              i >= 1 &&
              i <= (2 === n && (t = s) % 4 == 0 && (t % 100 != 0 || t % 400 == 0) ? 29 : o[n])
            )
          }
          function s(e, t) {
            if (e && t) return e > t ? 1 : e < t ? -1 : 0
          }
          let n = /^(\d\d):(\d\d):(\d\d(?:\.\d+)?)(z|([+-])(\d\d)(?::?(\d\d))?)?$/i
          function i(e) {
            return function (t) {
              let r = n.exec(t)
              if (!r) return !1
              let o = +r[1],
                a = +r[2],
                s = +r[3],
                i = r[4],
                l = "-" === r[5] ? -1 : 1,
                c = +(r[6] || 0),
                u = +(r[7] || 0)
              if (c > 23 || u > 59 || (e && !i)) return !1
              if (o <= 23 && a <= 59 && s < 60) return !0
              let d = a - u * l,
                p = o - c * l - (d < 0)
              return (23 === p || -1 === p) && (59 === d || -1 === d) && s < 61
            }
          }
          function l(e, t) {
            if (!(e && t)) return
            let r = new Date("2020-01-01T" + e).valueOf(),
              o = new Date("2020-01-01T" + t).valueOf()
            if (r && o) return r - o
          }
          function c(e, t) {
            if (!(e && t)) return
            let r = n.exec(e),
              o = n.exec(t)
            if (r && o) return (e = r[1] + r[2] + r[3]) > (t = o[1] + o[2] + o[3]) ? 1 : e < t ? -1 : 0
          }
          let u = /t|\s/i
          function d(e) {
            let t = i(e)
            return function (e) {
              let r = e.split(u)
              return 2 === r.length && a(r[0]) && t(r[1])
            }
          }
          function p(e, t) {
            if (!(e && t)) return
            let r = new Date(e).valueOf(),
              o = new Date(t).valueOf()
            if (r && o) return r - o
          }
          function h(e, t) {
            if (!(e && t)) return
            let [r, o] = e.split(u),
              [a, n] = t.split(u),
              i = s(r, a)
            if (void 0 !== i) return i || l(o, n)
          }
          let m = /\/|:/,
            f =
              /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\?(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i,
            g = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/gm,
            y = -0x80000000,
            v = 0x7fffffff
          function _() {
            return !0
          }
          let S = /[^\\]\\Z/
        }),
        eX = (0, o.t)((e) => {
          ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.formatLimitDefinition = void 0))
          let t = ev(),
            r = i(),
            o = r.operators,
            a = {
              formatMaximum: { okStr: "<=", ok: o.LTE, fail: o.GT },
              formatMinimum: { okStr: ">=", ok: o.GTE, fail: o.LT },
              formatExclusiveMaximum: { okStr: "<", ok: o.LT, fail: o.GTE },
              formatExclusiveMinimum: { okStr: ">", ok: o.GT, fail: o.LTE },
            }
          ;((e.formatLimitDefinition = {
            keyword: Object.keys(a),
            type: "string",
            schemaType: "string",
            $data: !0,
            error: {
              message: ({ keyword: e, schemaCode: t }) => (0, r.str)`should be ${a[e].okStr} ${t}`,
              params: ({ keyword: e, schemaCode: t }) => (0, r._)`{comparison: ${a[e].okStr}, limit: ${t}}`,
            },
            code(e) {
              let o,
                s,
                { gen: n, data: i, schemaCode: l, keyword: c, it: u } = e,
                { opts: d, self: p } = u
              if (!d.validateFormats) return
              let h = new t.KeywordCxt(u, p.RULES.all.format.definition, "format")
              function m(e) {
                return (0, r._)`${e}.compare(${i}, ${l}) ${a[c].fail} 0`
              }
              h.$data
                ? ((o = n.scopeValue("formats", { ref: p.formats, code: d.code.formats })),
                  (s = n.const("fmt", (0, r._)`${o}[${h.schemaCode}]`)),
                  e.fail$data(
                    (0, r.or)(
                      (0, r._)`typeof ${s} != "object"`,
                      (0, r._)`${s} instanceof RegExp`,
                      (0, r._)`typeof ${s}.compare != "function"`,
                      m(s),
                    ),
                  ))
                : (function () {
                    let t = h.schema,
                      o = p.formats[t]
                    if (!o || !0 === o) return
                    if ("object" != typeof o || o instanceof RegExp || "function" != typeof o.compare)
                      throw Error(`"${c}": format "${t}" does not define "compare" function`)
                    let a = n.scopeValue("formats", {
                      key: t,
                      ref: o,
                      code: d.code.formats ? (0, r._)`${d.code.formats}${(0, r.getProperty)(t)}` : void 0,
                    })
                    e.fail$data(m(a))
                  })()
            },
            dependencies: ["format"],
          }),
            (e.default = (t) => (t.addKeyword(e.formatLimitDefinition), t)))
        }),
        eQ = (0, o.t)((e, t) => {
          Object.defineProperty(e, "__esModule", { value: !0 })
          let r = eW(),
            o = eX(),
            a = i(),
            s = new a.Name("fullFormats"),
            n = new a.Name("fastFormats"),
            l = (e, t = { keywords: !0 }) => {
              if (Array.isArray(t)) return (c(e, t, r.fullFormats, s), e)
              let [a, i] = "fast" === t.mode ? [r.fastFormats, n] : [r.fullFormats, s]
              return (c(e, t.formats || r.formatNames, a, i), t.keywords && (0, o.default)(e), e)
            }
          function c(e, t, r, o) {
            var s
            for (let n of (null != (s = e.opts.code).formats ||
              (s.formats = (0, a._)`require("ajv-formats/dist/formats").${o}`),
            t))
              e.addFormat(n, r[n])
          }
          ;((l.get = (e, t = "full") => {
            let o = ("fast" === t ? r.fastFormats : r.fullFormats)[e]
            if (!o) throw Error(`Unknown format "${e}"`)
            return o
          }),
            (t.exports = e = l),
            Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.default = l))
        }),
        e0 = ev(),
        e1 = eA(),
        e2 = eZ()
      let e9 = (0, o.r)(eQ(), 1).default
      function e5(e) {
        let t = new e({ strict: !1, validateFormats: !0, validateSchema: !1, allErrors: !0 })
        return (e9(t), t)
      }
      var e3 = class {
        _ajv
        _ajvDraft7
        _ajv2019
        _userAjv
        constructor(e) {
          ;((this._userAjv = void 0 !== e), (this._ajv = e))
        }
        get ajv() {
          return (this._ajv ??= e5(e2.Ajv2020))
        }
        _engineFor(e) {
          if (this._userAjv) return this.ajv
          let t = (0, a.t)(
            e,
            "pass a pre-configured Ajv instance to AjvJsonSchemaValidator(ajv) to validate other dialects.",
          )
          return "2020-12" === t
            ? this.ajv
            : "2019-09" === t
              ? (this._ajv2019 ??= e5(e1.Ajv2019))
              : (this._ajvDraft7 ??= e5(e0.Ajv))
        }
        getValidator(e) {
          let t = this._engineFor(e),
            r = "$id" in e && "string" == typeof e.$id ? (t.getSchema(e.$id) ?? t.compile(e)) : t.compile(e)
          return (e) =>
            r(e)
              ? { valid: !0, data: e, errorMessage: void 0 }
              : { valid: !1, data: void 0, errorMessage: t.errorsText(r.errors) }
        }
      }
      e0.Ajv
      var e4 = r(6467)
    },
    94659(e, t, r) {
      let o, a, s, n, i, l
      r.d(t, {
        A: () => tt,
        At: () => m.Dr,
        B: () => eZ,
        Ct: () => m.br,
        E: () => tc,
        F: () => e1,
        G: () => eU,
        H: () => eK,
        Ht: () => k,
        It: () => m.Nr,
        J: () => eD,
        Kt: () => R,
        Lt: () => m.Pr,
        M: () => e7,
        N: () => e9,
        Q: () => eH,
        R: () => e2,
        Rt: () => m.Fr,
        T: () => tu,
        Tt: () => m.Sr,
        U: () => eJ,
        Vt: () => I,
        X: () => eA,
        Xt: () => P,
        Y: () => eL,
        Yt: () => $,
        _: () => tR,
        _t: () => M,
        at: () => eO,
        b: () => tb,
        bt: () => T,
        c: () => tE,
        ct: () => ek,
        d: () => tx,
        dt: () => el,
        ft: () => eu,
        g: () => t$,
        gt: () => er,
        ht: () => es,
        it: () => eY,
        j: () => e8,
        jt: () => m.Or,
        lt: () => ed,
        mt: () => en,
        nt: () => m.Bt,
        ot: () => eN,
        p: () => tC,
        q: () => eV,
        qt: () => w,
        r: () => tO,
        rt: () => eM,
        s: () => tq,
        st: () => ej,
        tt: () => m.bt,
        ut: () => ei,
        v: () => t_,
        vt: () => E,
        w: () => tl,
        xt: () => q,
        y: () => tP,
        yt: () => x,
      })
      var c,
        u,
        d,
        p = r(518),
        h = r(48785),
        m = r(5359),
        f = r(10931),
        g = r(83466),
        y = r(46160),
        v = r(39344)
      let _ = Symbol.for("mcp.sdk.errorBrands")
      function S(e, t) {
        let r = new Set(),
          o = t
        for (; "function" == typeof o;) {
          let e = o.mcpBrand
          ;(Object.prototype.hasOwnProperty.call(o, "mcpBrand") && "string" == typeof e && r.add(e),
            (o = Object.getPrototypeOf(o)))
        }
        0 !== r.size && Object.defineProperty(e, _, { value: r, enumerable: !1, configurable: !0 })
      }
      function b(e, t) {
        try {
          if (
            "object" == typeof t &&
            null !== t &&
            Object.prototype.hasOwnProperty.call(e, "mcpBrand") &&
            "string" == typeof e.mcpBrand &&
            Object.prototype.hasOwnProperty.call(t, _)
          ) {
            let r = t[_]
            if (r && "function" == typeof r.has && r.has(e.mcpBrand)) return !0
          }
        } catch {}
        return Function.prototype[Symbol.hasInstance].call(e, t)
      }
      let P =
        (((c = {}).InvalidRequest = "invalid_request"),
        (c.InvalidClient = "invalid_client"),
        (c.InvalidGrant = "invalid_grant"),
        (c.UnauthorizedClient = "unauthorized_client"),
        (c.UnsupportedGrantType = "unsupported_grant_type"),
        (c.InvalidScope = "invalid_scope"),
        (c.AccessDenied = "access_denied"),
        (c.ServerError = "server_error"),
        (c.TemporarilyUnavailable = "temporarily_unavailable"),
        (c.UnsupportedResponseType = "unsupported_response_type"),
        (c.UnsupportedTokenType = "unsupported_token_type"),
        (c.InvalidToken = "invalid_token"),
        (c.MethodNotAllowed = "method_not_allowed"),
        (c.TooManyRequests = "too_many_requests"),
        (c.InvalidClientMetadata = "invalid_client_metadata"),
        (c.InvalidRedirectUri = "invalid_redirect_uri"),
        (c.InsufficientScope = "insufficient_scope"),
        (c.InvalidTarget = "invalid_target"),
        (c.InvalidDpopProof = "invalid_dpop_proof"),
        (c.UseDpopNonce = "use_dpop_nonce"),
        c)
      var $ = class e extends Error {
        static {
          Object.defineProperty(this, "mcpBrand", { value: "mcp.OAuthError" })
        }
        static [Symbol.hasInstance](e) {
          return b(this, e)
        }
        static isInstance(e) {
          if ("function" != typeof this)
            throw TypeError(
              "isInstance must be called on the class (e.g. `SdkError.isInstance(value)`); for callbacks use `v => SdkError.isInstance(v)`",
            )
          return b(this, e)
        }
        constructor(e, t, r) {
          ;(super(t), (this.code = e), (this.errorUri = r), (this.name = "OAuthError"), S(this, new.target))
        }
        toResponseObject() {
          let e = { error: this.code, error_description: this.message }
          return (this.errorUri && (e.error_uri = this.errorUri), e)
        }
        static fromResponse(t) {
          return new e(t.error, t.error_description ?? t.error, t.error_uri)
        }
      }
      let w =
        (((u = {}).NotConnected = "NOT_CONNECTED"),
        (u.AlreadyConnected = "ALREADY_CONNECTED"),
        (u.NotInitialized = "NOT_INITIALIZED"),
        (u.CapabilityNotSupported = "CAPABILITY_NOT_SUPPORTED"),
        (u.RequestTimeout = "REQUEST_TIMEOUT"),
        (u.ConnectionClosed = "CONNECTION_CLOSED"),
        (u.SendFailed = "SEND_FAILED"),
        (u.InvalidResult = "INVALID_RESULT"),
        (u.UnsupportedResultType = "UNSUPPORTED_RESULT_TYPE"),
        (u.InputRequiredRoundsExceeded = "INPUT_REQUIRED_ROUNDS_EXCEEDED"),
        (u.ListPaginationExceeded = "LIST_PAGINATION_EXCEEDED"),
        (u.MethodNotSupportedByProtocolVersion = "METHOD_NOT_SUPPORTED_BY_PROTOCOL_VERSION"),
        (u.EraNegotiationFailed = "ERA_NEGOTIATION_FAILED"),
        (u.ClientHttpNotImplemented = "CLIENT_HTTP_NOT_IMPLEMENTED"),
        (u.ClientHttpAuthentication = "CLIENT_HTTP_AUTHENTICATION"),
        (u.ClientHttpForbidden = "CLIENT_HTTP_FORBIDDEN"),
        (u.ClientHttpUnexpectedContent = "CLIENT_HTTP_UNEXPECTED_CONTENT"),
        (u.ClientHttpFailedToOpenStream = "CLIENT_HTTP_FAILED_TO_OPEN_STREAM"),
        (u.ClientHttpFailedToTerminateSession = "CLIENT_HTTP_FAILED_TO_TERMINATE_SESSION"),
        u)
      var R = class extends Error {
        static {
          Object.defineProperty(this, "mcpBrand", { value: "mcp.SdkError" })
        }
        static [Symbol.hasInstance](e) {
          return b(this, e)
        }
        static isInstance(e) {
          if ("function" != typeof this)
            throw TypeError(
              "isInstance must be called on the class (e.g. `SdkError.isInstance(value)`); for callbacks use `v => SdkError.isInstance(v)`",
            )
          return b(this, e)
        }
        constructor(e, t, r, o) {
          ;(super(t, o), (this.code = e), (this.data = r), (this.name = "SdkError"), S(this, new.target))
        }
      }
      function j(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e)
      }
      function k(e) {
        switch (e.method) {
          case "elicitation/create":
            if (e.params?.mode === "url") return { elicitation: { url: {} } }
            return { elicitation: { form: {} } }
          case "sampling/createMessage": {
            let t = e.params
            if (void 0 !== t && (void 0 !== t.tools || void 0 !== t.toolChoice)) return { sampling: { tools: {} } }
            return { sampling: {} }
          }
          case "roots/list":
            return { roots: {} }
          default:
            return
        }
      }
      function I(e, t) {
        let r = {}
        for (let [o, a] of Object.entries(e)) {
          if (void 0 === a) continue
          let e = void 0 === t ? void 0 : t[o]
          if (void 0 === e) {
            r[o] = a
            continue
          }
          if (j(a) && j(e)) {
            let t = {}
            for (let [r, s] of Object.entries(a))
              void 0 !== s &&
                void 0 === e[r] &&
                ("elicitation" !== o || "form" !== r || void 0 !== e.form || void 0 !== e.url) &&
                (t[r] = s)
            Object.keys(t).length > 0 && (r[o] = t)
          }
        }
        return Object.keys(r).length > 0 ? r : void 0
      }
      ;(class extends R {
        static {
          Object.defineProperty(this, "mcpBrand", { value: "mcp.SdkHttpError" })
        }
        constructor(e, t, r, o) {
          ;(super(e, t, r, o), (this.name = "SdkHttpError"))
        }
        get status() {
          return this.data.status
        }
        get statusText() {
          return this.data.statusText
        }
      })
      let C = "2026-07-28",
        E = [C]
      function x(e) {
        return e >= C
      }
      function T(e) {
        return e.filter((e) => !(e >= C))
      }
      function q(e) {
        return e.filter((e) => e >= C)
      }
      function O(e) {
        let t = e.structuredContent
        return void 0 === t ||
          !("object" != typeof t || null === t || Array.isArray(t)) ||
          e.content?.some((e) => "text" === e.type)
          ? e
          : { ...e, content: [...(e.content ?? []), { type: "text", text: JSON.stringify(t) }] }
      }
      let Y = ["task", "inputRequests", "requestState"]
      function M(e) {
        return null === e || "object" != typeof e || Array.isArray(e) || void 0 !== e.content || Y.some((t) => t in e)
          ? e
          : { ...e, content: [] }
      }
      function N() {
        let e,
          t,
          r,
          a,
          s,
          n,
          i,
          l,
          c,
          u,
          d,
          p,
          h,
          m,
          y,
          v,
          _,
          S,
          b,
          P,
          $,
          w,
          R,
          j,
          k,
          I,
          C,
          E,
          x,
          T,
          q,
          O,
          N,
          z,
          A,
          L,
          H,
          D,
          V,
          U,
          K,
          J,
          B,
          F,
          G,
          Z,
          W,
          X,
          Q,
          ee,
          et,
          er,
          eo,
          ea,
          es,
          en,
          ei,
          el,
          ec,
          eu,
          ed,
          ep,
          eh,
          em,
          ef,
          eg,
          ey,
          ev,
          e_,
          eS,
          eb,
          eP,
          e$,
          ew,
          eR,
          ej,
          ek,
          eI,
          eC,
          eE,
          ex,
          eT,
          eq,
          eO,
          eY,
          eM,
          eN,
          ez,
          eA,
          eL,
          eH,
          eD,
          eV,
          eU,
          eK,
          eJ,
          eB,
          eF,
          eG,
          eZ,
          eW,
          eX,
          eQ,
          e0,
          e1,
          e2,
          e9,
          e5,
          e3,
          e4,
          e6,
          e8,
          e7,
          te,
          tt,
          tr,
          to,
          ta,
          ts,
          tn,
          ti,
          tl,
          tc,
          tu,
          td,
          tp,
          th,
          tm,
          tf,
          tg,
          ty,
          tv,
          t_,
          tS,
          tb,
          tP,
          t$,
          tw,
          tR,
          tj
        return (o ??=
          ((e = f.RZV(() => f.KCZ([f.YjP(), f.aig(), f.zMY(), f.chJ(), f.g1P(f.YjP(), e), f.YOg(e)]))),
          (t = f.g1P(f.YjP(), e)),
          (r = f.KCZ([f.YjP(), f.aig().int()])),
          (a = f.YjP()),
          (s = f.Ikc({ ttl: f.aig().optional() })),
          (n = f.Ikc({ taskId: f.YjP() })),
          (i = f._H3({ progressToken: r.optional(), "io.modelcontextprotocol/related-task": n.optional() })),
          (c = (l = f.Ikc({ _meta: i.optional() })).extend({ task: s.optional() })),
          (u = f.Ikc({ method: f.YjP(), params: l.loose().optional() })),
          (d = f.Ikc({ _meta: i.optional() })),
          (p = f.Ikc({ method: f.YjP(), params: d.loose().optional() })),
          (h = f._H3({ _meta: i.optional() })),
          (m = f.KCZ([f.YjP(), f.aig().int()])),
          (y = h.strict()),
          (v = d.extend({ requestId: m.optional(), reason: f.YjP().optional() })),
          (_ = p.extend({ method: f.euz("notifications/cancelled"), params: v })),
          (S = f.Ikc({
            src: f.YjP(),
            mimeType: f.YjP().optional(),
            sizes: f.YOg(f.YjP()).optional(),
            theme: f.k5n(["light", "dark"]).optional(),
          })),
          (b = f.Ikc({ icons: f.YOg(S).optional() })),
          ($ = (P = f.Ikc({ name: f.YjP(), title: f.YjP().optional() })).extend({
            ...P.shape,
            ...b.shape,
            version: f.YjP(),
            websiteUrl: f.YjP().optional(),
            description: f.YjP().optional(),
          })),
          (w = f.E$q(f.Ikc({ applyDefaults: f.zMY().optional() }), t)),
          (R = f.vkY(
            (e) => (e && "object" == typeof e && !Array.isArray(e) && 0 === Object.keys(e).length ? { form: {} } : e),
            f.E$q(f.Ikc({ form: w.optional(), url: t.optional() }), t.optional()),
          )),
          (j = f._H3({
            list: t.optional(),
            cancel: t.optional(),
            requests: f
              ._H3({
                sampling: f._H3({ createMessage: t.optional() }).optional(),
                elicitation: f._H3({ create: t.optional() }).optional(),
              })
              .optional(),
          })),
          (k = f._H3({
            list: t.optional(),
            cancel: t.optional(),
            requests: f._H3({ tools: f._H3({ call: t.optional() }).optional() }).optional(),
          })),
          (I = f.Ikc({
            experimental: f.g1P(f.YjP(), t).optional(),
            sampling: f.Ikc({ context: t.optional(), tools: t.optional() }).optional(),
            elicitation: R.optional(),
            roots: f.Ikc({ listChanged: f.zMY().optional() }).optional(),
            tasks: j.optional(),
            extensions: f.g1P(f.YjP(), t).optional(),
          })),
          (C = l.extend({ protocolVersion: f.YjP(), capabilities: I, clientInfo: $ })),
          (E = u.extend({ method: f.euz("initialize"), params: C })),
          (x = f.Ikc({
            experimental: f.g1P(f.YjP(), t).optional(),
            logging: t.optional(),
            completions: t.optional(),
            prompts: f.Ikc({ listChanged: f.zMY().optional() }).optional(),
            resources: f.Ikc({ subscribe: f.zMY().optional(), listChanged: f.zMY().optional() }).optional(),
            tools: f.Ikc({ listChanged: f.zMY().optional() }).optional(),
            tasks: k.optional(),
            extensions: f.g1P(f.YjP(), t).optional(),
          })),
          (T = h.extend({
            protocolVersion: f.YjP(),
            capabilities: x,
            serverInfo: $,
            instructions: f.YjP().optional(),
          })),
          (q = p.extend({ method: f.euz("notifications/initialized"), params: d.optional() })),
          (O = u.extend({ method: f.euz("ping"), params: l.optional() })),
          (N = f.Ikc({ progress: f.aig(), total: f.lqM(f.aig()), message: f.lqM(f.YjP()) })),
          (z = f.Ikc({ ...d.shape, ...N.shape, progressToken: r })),
          (A = p.extend({ method: f.euz("notifications/progress"), params: z })),
          (L = l.extend({ cursor: a.optional() })),
          (H = u.extend({ params: L.optional() })),
          (D = h.extend({ nextCursor: a.optional() })),
          (U = (V = f.Ikc({
            uri: f.YjP(),
            mimeType: f.lqM(f.YjP()),
            _meta: f.g1P(f.YjP(), f.L5J()).optional(),
          })).extend({ text: f.YjP() })),
          (K = f.YjP().refine(
            (e) => {
              try {
                return (atob(e), !0)
              } catch {
                return !1
              }
            },
            { message: "Invalid Base64 string" },
          )),
          (J = V.extend({ blob: K })),
          (B = f.k5n(["user", "assistant"])),
          (F = f.Ikc({
            audience: f.YOg(B).optional(),
            priority: f.aig().min(0).max(1).optional(),
            lastModified: g.w$({ offset: !0 }).optional(),
          })),
          (G = f.Ikc({
            ...P.shape,
            ...b.shape,
            uri: f.YjP(),
            description: f.lqM(f.YjP()),
            mimeType: f.lqM(f.YjP()),
            size: f.lqM(f.aig()),
            annotations: F.optional(),
            _meta: f.lqM(f._H3({})),
          })),
          (Z = f.Ikc({
            ...P.shape,
            ...b.shape,
            uriTemplate: f.YjP(),
            description: f.lqM(f.YjP()),
            mimeType: f.lqM(f.YjP()),
            annotations: F.optional(),
            _meta: f.lqM(f._H3({})),
          })),
          (W = H.extend({ method: f.euz("resources/list") })),
          (X = D.extend({ resources: f.YOg(G) })),
          (Q = H.extend({ method: f.euz("resources/templates/list") })),
          (ee = D.extend({ resourceTemplates: f.YOg(Z) })),
          (et = l.extend({ uri: f.YjP() })),
          (er = u.extend({ method: f.euz("resources/read"), params: et })),
          (eo = h.extend({ contents: f.YOg(f.KCZ([U, J])) })),
          (ea = p.extend({ method: f.euz("notifications/resources/list_changed"), params: d.optional() })),
          (es = u.extend({ method: f.euz("resources/subscribe"), params: et })),
          (en = u.extend({ method: f.euz("resources/unsubscribe"), params: et })),
          (ei = d.extend({ uri: f.YjP() })),
          (el = p.extend({ method: f.euz("notifications/resources/updated"), params: ei })),
          (ec = f.Ikc({ name: f.YjP(), description: f.lqM(f.YjP()), required: f.lqM(f.zMY()) })),
          (eu = f.Ikc({
            ...P.shape,
            ...b.shape,
            description: f.lqM(f.YjP()),
            arguments: f.lqM(f.YOg(ec)),
            _meta: f.lqM(f._H3({})),
          })),
          (ed = H.extend({ method: f.euz("prompts/list") })),
          (ep = D.extend({ prompts: f.YOg(eu) })),
          (eh = l.extend({ name: f.YjP(), arguments: f.g1P(f.YjP(), f.YjP()).optional() })),
          (em = u.extend({ method: f.euz("prompts/get"), params: eh })),
          (ef = f.Ikc({
            type: f.euz("text"),
            text: f.YjP(),
            annotations: F.optional(),
            _meta: f.g1P(f.YjP(), f.L5J()).optional(),
          })),
          (eg = f.Ikc({
            type: f.euz("image"),
            data: K,
            mimeType: f.YjP(),
            annotations: F.optional(),
            _meta: f.g1P(f.YjP(), f.L5J()).optional(),
          })),
          (ey = f.Ikc({
            type: f.euz("audio"),
            data: K,
            mimeType: f.YjP(),
            annotations: F.optional(),
            _meta: f.g1P(f.YjP(), f.L5J()).optional(),
          })),
          (ev = f.Ikc({
            type: f.euz("tool_use"),
            name: f.YjP(),
            id: f.YjP(),
            input: f.g1P(f.YjP(), f.L5J()),
            _meta: f.g1P(f.YjP(), f.L5J()).optional(),
          })),
          (e_ = f.Ikc({
            type: f.euz("resource"),
            resource: f.KCZ([U, J]),
            annotations: F.optional(),
            _meta: f.g1P(f.YjP(), f.L5J()).optional(),
          })),
          (eS = G.extend({ type: f.euz("resource_link") })),
          (eb = f.KCZ([ef, eg, ey, eS, e_])),
          (eP = f.Ikc({ role: B, content: eb })),
          (e$ = h.extend({ description: f.YjP().optional(), messages: f.YOg(eP) })),
          (ew = p.extend({ method: f.euz("notifications/prompts/list_changed"), params: d.optional() })),
          (eR = f.Ikc({
            title: f.YjP().optional(),
            readOnlyHint: f.zMY().optional(),
            destructiveHint: f.zMY().optional(),
            idempotentHint: f.zMY().optional(),
            openWorldHint: f.zMY().optional(),
          })),
          (ej = f.Ikc({ taskSupport: f.k5n(["required", "optional", "forbidden"]).optional() })),
          (ek = f.Ikc({
            ...P.shape,
            ...b.shape,
            description: f.YjP().optional(),
            inputSchema: f
              .Ikc({
                type: f.euz("object"),
                properties: f.g1P(f.YjP(), e).optional(),
                required: f.YOg(f.YjP()).optional(),
              })
              .catchall(f.L5J()),
            outputSchema: f
              .Ikc({
                type: f.euz("object"),
                properties: f.g1P(f.YjP(), e).optional(),
                required: f.YOg(f.YjP()).optional(),
              })
              .catchall(f.L5J())
              .optional(),
            annotations: eR.optional(),
            execution: ej.optional(),
            _meta: f.g1P(f.YjP(), f.L5J()).optional(),
          })),
          (eI = H.extend({ method: f.euz("tools/list") })),
          (eC = D.extend({ tools: f.YOg(ek) })),
          (eE = h.extend({
            content: f.YOg(eb),
            structuredContent: f.g1P(f.YjP(), f.L5J()).optional(),
            isError: f.zMY().optional(),
          })),
          (ex = c.extend({ name: f.YjP(), arguments: f.g1P(f.YjP(), f.L5J()).optional() })),
          (eT = u.extend({ method: f.euz("tools/call"), params: ex })),
          (eq = p.extend({ method: f.euz("notifications/tools/list_changed"), params: d.optional() })),
          (eO = f.k5n(["debug", "info", "notice", "warning", "error", "critical", "alert", "emergency"])),
          (eY = l.extend({ level: eO })),
          (eM = u.extend({ method: f.euz("logging/setLevel"), params: eY })),
          (eN = d.extend({ level: eO, logger: f.YjP().optional(), data: f.L5J() })),
          (ez = p.extend({ method: f.euz("notifications/message"), params: eN })),
          (eA = f.Ikc({ name: f.YjP().optional() })),
          (eL = f.Ikc({
            hints: f.YOg(eA).optional(),
            costPriority: f.aig().min(0).max(1).optional(),
            speedPriority: f.aig().min(0).max(1).optional(),
            intelligencePriority: f.aig().min(0).max(1).optional(),
          })),
          (eH = f.Ikc({ mode: f.k5n(["auto", "required", "none"]).optional() })),
          (eD = f.Ikc({
            type: f.euz("tool_result"),
            toolUseId: f.YjP().describe("The unique identifier for the corresponding tool call."),
            content: f.YOg(eb),
            structuredContent: f.Ikc({}).loose().optional(),
            isError: f.zMY().optional(),
            _meta: f.g1P(f.YjP(), f.L5J()).optional(),
          })),
          (eV = f.gMt("type", [ef, eg, ey])),
          (eU = f.gMt("type", [ef, eg, ey, ev, eD])),
          (eK = f.Ikc({ role: B, content: f.KCZ([eU, f.YOg(eU)]), _meta: f.g1P(f.YjP(), f.L5J()).optional() })),
          (eJ = c.extend({
            messages: f.YOg(eK),
            modelPreferences: eL.optional(),
            systemPrompt: f.YjP().optional(),
            includeContext: f.k5n(["none", "thisServer", "allServers"]).optional(),
            temperature: f.aig().optional(),
            maxTokens: f.aig().int(),
            stopSequences: f.YOg(f.YjP()).optional(),
            metadata: t.optional(),
            tools: f.YOg(ek).optional(),
            toolChoice: eH.optional(),
          })),
          (eB = u.extend({ method: f.euz("sampling/createMessage"), params: eJ })),
          (eF = h.extend({
            model: f.YjP(),
            stopReason: f.lqM(f.k5n(["endTurn", "stopSequence", "maxTokens"]).or(f.YjP())),
            role: B,
            content: eV,
          })),
          (eG = h.extend({
            model: f.YjP(),
            stopReason: f.lqM(f.k5n(["endTurn", "stopSequence", "maxTokens", "toolUse"]).or(f.YjP())),
            role: B,
            content: f.KCZ([eU, f.YOg(eU)]),
          })),
          (eZ = f.Ikc({
            type: f.euz("boolean"),
            title: f.YjP().optional(),
            description: f.YjP().optional(),
            default: f.zMY().optional(),
          })),
          (eW = f.Ikc({
            type: f.euz("string"),
            title: f.YjP().optional(),
            description: f.YjP().optional(),
            minLength: f.aig().optional(),
            maxLength: f.aig().optional(),
            format: f.k5n(["email", "uri", "date", "date-time"]).optional(),
            default: f.YjP().optional(),
          })),
          (eX = f.Ikc({
            type: f.k5n(["number", "integer"]),
            title: f.YjP().optional(),
            description: f.YjP().optional(),
            minimum: f.aig().optional(),
            maximum: f.aig().optional(),
            default: f.aig().optional(),
          })),
          (eQ = f.Ikc({
            type: f.euz("string"),
            title: f.YjP().optional(),
            description: f.YjP().optional(),
            enum: f.YOg(f.YjP()),
            default: f.YjP().optional(),
          })),
          (e0 = f.Ikc({
            type: f.euz("string"),
            title: f.YjP().optional(),
            description: f.YjP().optional(),
            oneOf: f.YOg(f.Ikc({ const: f.YjP(), title: f.YjP() })),
            default: f.YjP().optional(),
          })),
          (e1 = f.Ikc({
            type: f.euz("string"),
            title: f.YjP().optional(),
            description: f.YjP().optional(),
            enum: f.YOg(f.YjP()),
            enumNames: f.YOg(f.YjP()).optional(),
            default: f.YjP().optional(),
          })),
          (e2 = f.KCZ([eQ, e0])),
          (e9 = f.Ikc({
            type: f.euz("array"),
            title: f.YjP().optional(),
            description: f.YjP().optional(),
            minItems: f.aig().optional(),
            maxItems: f.aig().optional(),
            items: f.Ikc({ type: f.euz("string"), enum: f.YOg(f.YjP()) }),
            default: f.YOg(f.YjP()).optional(),
          })),
          (e5 = f.Ikc({
            type: f.euz("array"),
            title: f.YjP().optional(),
            description: f.YjP().optional(),
            minItems: f.aig().optional(),
            maxItems: f.aig().optional(),
            items: f.Ikc({ anyOf: f.YOg(f.Ikc({ const: f.YjP(), title: f.YjP() })) }),
            default: f.YOg(f.YjP()).optional(),
          })),
          (e3 = f.KCZ([e9, e5])),
          (e4 = f.KCZ([e1, e2, e3])),
          (e6 = f.KCZ([e4, eZ, eW, eX])),
          (e8 = c.extend({
            mode: f.euz("form").optional(),
            message: f.YjP(),
            requestedSchema: f
              .Ikc({ type: f.euz("object"), properties: f.g1P(f.YjP(), e6), required: f.YOg(f.YjP()).optional() })
              .catchall(f.L5J()),
          })),
          (e7 = c.extend({ mode: f.euz("url"), message: f.YjP(), elicitationId: f.YjP(), url: f.YjP().url() })),
          (te = f.KCZ([e8, e7])),
          (tt = u.extend({ method: f.euz("elicitation/create"), params: te })),
          (tr = d.extend({ elicitationId: f.YjP() })),
          (to = p.extend({ method: f.euz("notifications/elicitation/complete"), params: tr })),
          (ta = h.extend({
            action: f.k5n(["accept", "decline", "cancel"]),
            content: f.vkY(
              (e) => (null === e ? void 0 : e),
              f.g1P(f.YjP(), f.KCZ([f.YjP(), f.aig(), f.zMY(), f.YOg(f.YjP())])).optional(),
            ),
          })),
          (ts = f.Ikc({ type: f.euz("ref/resource"), uri: f.YjP() })),
          (tn = f.Ikc({ type: f.euz("ref/prompt"), name: f.YjP() })),
          (ti = l.extend({
            ref: f.KCZ([tn, ts]),
            argument: f.Ikc({ name: f.YjP(), value: f.YjP() }),
            context: f.Ikc({ arguments: f.g1P(f.YjP(), f.YjP()).optional() }).optional(),
          })),
          (tl = u.extend({ method: f.euz("completion/complete"), params: ti })),
          (tc = h.extend({
            completion: f._H3({
              values: f.YOg(f.YjP()).max(100),
              total: f.lqM(f.aig().int()),
              hasMore: f.lqM(f.zMY()),
            }),
          })),
          (tu = f.Ikc({
            uri: f.YjP().startsWith("file://"),
            name: f.YjP().optional(),
            _meta: f.g1P(f.YjP(), f.L5J()).optional(),
          })),
          (td = u.extend({ method: f.euz("roots/list"), params: l.optional() })),
          (tp = h.extend({ roots: f.YOg(tu) })),
          (th = p.extend({ method: f.euz("notifications/roots/list_changed"), params: d.optional() })),
          (tm = f._H3({ ttl: f.aig().optional(), pollInterval: f.aig().optional() })),
          (tf = f.k5n(["working", "input_required", "completed", "failed", "cancelled"])),
          (tg = f.Ikc({
            taskId: f.YjP(),
            status: tf,
            ttl: f.KCZ([f.aig(), f.chJ()]),
            createdAt: f.YjP(),
            lastUpdatedAt: f.YjP(),
            pollInterval: f.lqM(f.aig()),
            statusMessage: f.lqM(f.YjP()),
          })),
          (ty = h.extend({ task: tg })),
          (tv = d.merge(tg)),
          (t_ = p.extend({ method: f.euz("notifications/tasks/status"), params: tv })),
          (tS = u.extend({ method: f.euz("tasks/get"), params: l.extend({ taskId: f.YjP() }) })),
          (tb = h.merge(tg)),
          (tP = u.extend({ method: f.euz("tasks/result"), params: l.extend({ taskId: f.YjP() }) })),
          (t$ = h.loose()),
          (tw = H.extend({ method: f.euz("tasks/list") })),
          (tR = D.extend({ tasks: f.YOg(tg) })),
          (tj = u.extend({ method: f.euz("tasks/cancel"), params: l.extend({ taskId: f.YjP() }) })),
          {
            JSONValueSchema: e,
            JSONObjectSchema: t,
            ProgressTokenSchema: r,
            CursorSchema: a,
            TaskMetadataSchema: s,
            RelatedTaskMetadataSchema: n,
            RequestMetaSchema: i,
            BaseRequestParamsSchema: l,
            TaskAugmentedRequestParamsSchema: c,
            RequestSchema: u,
            NotificationsParamsSchema: d,
            NotificationSchema: p,
            ResultSchema: h,
            RequestIdSchema: m,
            EmptyResultSchema: y,
            CancelledNotificationParamsSchema: v,
            CancelledNotificationSchema: _,
            IconSchema: S,
            IconsSchema: b,
            BaseMetadataSchema: P,
            ImplementationSchema: $,
            ClientTasksCapabilitySchema: j,
            ServerTasksCapabilitySchema: k,
            ClientCapabilitiesSchema: I,
            InitializeRequestParamsSchema: C,
            InitializeRequestSchema: E,
            ServerCapabilitiesSchema: x,
            InitializeResultSchema: T,
            InitializedNotificationSchema: q,
            PingRequestSchema: O,
            ProgressSchema: N,
            ProgressNotificationParamsSchema: z,
            ProgressNotificationSchema: A,
            PaginatedRequestParamsSchema: L,
            PaginatedRequestSchema: H,
            PaginatedResultSchema: D,
            ResourceContentsSchema: V,
            TextResourceContentsSchema: U,
            BlobResourceContentsSchema: J,
            RoleSchema: B,
            AnnotationsSchema: F,
            ResourceSchema: G,
            ResourceTemplateSchema: Z,
            ListResourcesRequestSchema: W,
            ListResourcesResultSchema: X,
            ListResourceTemplatesRequestSchema: Q,
            ListResourceTemplatesResultSchema: ee,
            ResourceRequestParamsSchema: et,
            ReadResourceRequestParamsSchema: et,
            ReadResourceRequestSchema: er,
            ReadResourceResultSchema: eo,
            ResourceListChangedNotificationSchema: ea,
            SubscribeRequestParamsSchema: et,
            SubscribeRequestSchema: es,
            UnsubscribeRequestParamsSchema: et,
            UnsubscribeRequestSchema: en,
            ResourceUpdatedNotificationParamsSchema: ei,
            ResourceUpdatedNotificationSchema: el,
            PromptArgumentSchema: ec,
            PromptSchema: eu,
            ListPromptsRequestSchema: ed,
            ListPromptsResultSchema: ep,
            GetPromptRequestParamsSchema: eh,
            GetPromptRequestSchema: em,
            TextContentSchema: ef,
            ImageContentSchema: eg,
            AudioContentSchema: ey,
            ToolUseContentSchema: ev,
            EmbeddedResourceSchema: e_,
            ResourceLinkSchema: eS,
            ContentBlockSchema: eb,
            PromptMessageSchema: eP,
            GetPromptResultSchema: e$,
            PromptListChangedNotificationSchema: ew,
            ToolAnnotationsSchema: eR,
            ToolExecutionSchema: ej,
            ToolSchema: ek,
            ListToolsRequestSchema: eI,
            ListToolsResultSchema: eC,
            CallToolResultSchema: eE,
            CallToolRequestParamsSchema: ex,
            CallToolRequestSchema: eT,
            ToolListChangedNotificationSchema: eq,
            LoggingLevelSchema: eO,
            SetLevelRequestParamsSchema: eY,
            SetLevelRequestSchema: eM,
            LoggingMessageNotificationParamsSchema: eN,
            LoggingMessageNotificationSchema: ez,
            ModelHintSchema: eA,
            ModelPreferencesSchema: eL,
            ToolChoiceSchema: eH,
            ToolResultContentSchema: eD,
            SamplingContentSchema: eV,
            SamplingMessageContentBlockSchema: eU,
            SamplingMessageSchema: eK,
            CreateMessageRequestParamsSchema: eJ,
            CreateMessageRequestSchema: eB,
            CreateMessageResultSchema: eF,
            CreateMessageResultWithToolsSchema: eG,
            BooleanSchemaSchema: eZ,
            StringSchemaSchema: eW,
            NumberSchemaSchema: eX,
            UntitledSingleSelectEnumSchemaSchema: eQ,
            TitledSingleSelectEnumSchemaSchema: e0,
            LegacyTitledEnumSchemaSchema: e1,
            SingleSelectEnumSchemaSchema: e2,
            UntitledMultiSelectEnumSchemaSchema: e9,
            TitledMultiSelectEnumSchemaSchema: e5,
            MultiSelectEnumSchemaSchema: e3,
            EnumSchemaSchema: e4,
            PrimitiveSchemaDefinitionSchema: e6,
            ElicitRequestFormParamsSchema: e8,
            ElicitRequestURLParamsSchema: e7,
            ElicitRequestParamsSchema: te,
            ElicitRequestSchema: tt,
            ElicitationCompleteNotificationParamsSchema: tr,
            ElicitationCompleteNotificationSchema: to,
            ElicitResultSchema: ta,
            ResourceTemplateReferenceSchema: ts,
            PromptReferenceSchema: tn,
            CompleteRequestParamsSchema: ti,
            CompleteRequestSchema: tl,
            CompleteResultSchema: tc,
            RootSchema: tu,
            ListRootsRequestSchema: td,
            ListRootsResultSchema: tp,
            RootsListChangedNotificationSchema: th,
            TaskCreationParamsSchema: tm,
            TaskStatusSchema: tf,
            TaskSchema: tg,
            CreateTaskResultSchema: ty,
            TaskStatusNotificationParamsSchema: tv,
            TaskStatusNotificationSchema: t_,
            GetTaskRequestSchema: tS,
            GetTaskResultSchema: tb,
            GetTaskPayloadRequestSchema: tP,
            GetTaskPayloadResultSchema: t$,
            ListTasksRequestSchema: tw,
            ListTasksResultSchema: tR,
            CancelTaskRequestSchema: tj,
            CancelTaskResultSchema: h.merge(tg),
            ClientRequestSchema: f.KCZ([O, E, tl, eM, em, ed, W, Q, er, es, en, eT, eI, tS, tP, tw, tj]),
            ClientNotificationSchema: f.KCZ([_, A, q, th, t_]),
            ClientResultSchema: f.KCZ([y, eF, eG, ta, tp, tb, tR, ty]),
            ServerRequestSchema: f.KCZ([O, eB, tt, td, tS, tP, tw, tj]),
            ServerNotificationSchema: f.KCZ([_, A, ez, el, ea, eq, ew, t_, to]),
            ServerResultSchema: f.KCZ([y, T, tc, e$, ep, X, ee, eo, eE, eC, tb, tR, ty]),
            CallToolResultWireSchema: f
              .L5J()
              .superRefine((e, t) => {
                if (!("object" != typeof e || null === e || Array.isArray(e)) && void 0 === e.content) {
                  for (let r of Y)
                    if (r in e)
                      return void t.addIssue({
                        code: "custom",
                        message: `content is required when the body carries '${r}' \u{2014} another result family cannot default into an empty tools/call success`,
                      })
                }
              })
              .transform(M)
              .pipe(eE),
          }))
      }
      function z(e) {
        return "object" !== e.type
      }
      let A = new Set(["const", "enum", "default", "examples"]),
        L = new Set(["properties", "patternProperties", "$defs", "definitions", "dependentSchemas", "dependencies"])
      function H(e) {
        return void 0 !== e && !("string" == typeof e && e.startsWith("#"))
      }
      let D = {
          ping: null,
          initialize: null,
          "completion/complete": null,
          "logging/setLevel": null,
          "prompts/get": null,
          "prompts/list": null,
          "resources/list": null,
          "resources/templates/list": null,
          "resources/read": null,
          "resources/subscribe": null,
          "resources/unsubscribe": null,
          "tools/call": null,
          "tools/list": null,
          "tasks/get": null,
          "tasks/result": null,
          "tasks/list": null,
          "tasks/cancel": null,
          "sampling/createMessage": null,
          "elicitation/create": null,
          "roots/list": null,
        },
        V = {
          "notifications/cancelled": null,
          "notifications/progress": null,
          "notifications/initialized": null,
          "notifications/roots/list_changed": null,
          "notifications/tasks/status": null,
          "notifications/message": null,
          "notifications/resources/updated": null,
          "notifications/resources/list_changed": null,
          "notifications/tools/list_changed": null,
          "notifications/prompts/list_changed": null,
          "notifications/elicitation/complete": null,
        },
        U = {
          ping: null,
          initialize: null,
          "completion/complete": null,
          "logging/setLevel": null,
          "prompts/get": null,
          "prompts/list": null,
          "resources/list": null,
          "resources/templates/list": null,
          "resources/read": null,
          "resources/subscribe": null,
          "resources/unsubscribe": null,
          "tools/call": null,
          "tools/list": null,
          "sampling/createMessage": null,
          "elicitation/create": null,
          "roots/list": null,
        }
      function K() {
        if (a) return a
        let e = N()
        return (a = {
          requestSchemas: {
            ping: e.PingRequestSchema,
            initialize: e.InitializeRequestSchema,
            "completion/complete": e.CompleteRequestSchema,
            "logging/setLevel": e.SetLevelRequestSchema,
            "prompts/get": e.GetPromptRequestSchema,
            "prompts/list": e.ListPromptsRequestSchema,
            "resources/list": e.ListResourcesRequestSchema,
            "resources/templates/list": e.ListResourceTemplatesRequestSchema,
            "resources/read": e.ReadResourceRequestSchema,
            "resources/subscribe": e.SubscribeRequestSchema,
            "resources/unsubscribe": e.UnsubscribeRequestSchema,
            "tools/call": e.CallToolRequestSchema,
            "tools/list": e.ListToolsRequestSchema,
            "tasks/get": e.GetTaskRequestSchema,
            "tasks/result": e.GetTaskPayloadRequestSchema,
            "tasks/list": e.ListTasksRequestSchema,
            "tasks/cancel": e.CancelTaskRequestSchema,
            "sampling/createMessage": e.CreateMessageRequestSchema,
            "elicitation/create": e.ElicitRequestSchema,
            "roots/list": e.ListRootsRequestSchema,
          },
          notificationSchemas: {
            "notifications/cancelled": e.CancelledNotificationSchema,
            "notifications/progress": e.ProgressNotificationSchema,
            "notifications/initialized": e.InitializedNotificationSchema,
            "notifications/roots/list_changed": e.RootsListChangedNotificationSchema,
            "notifications/tasks/status": e.TaskStatusNotificationSchema,
            "notifications/message": e.LoggingMessageNotificationSchema,
            "notifications/resources/updated": e.ResourceUpdatedNotificationSchema,
            "notifications/resources/list_changed": e.ResourceListChangedNotificationSchema,
            "notifications/tools/list_changed": e.ToolListChangedNotificationSchema,
            "notifications/prompts/list_changed": e.PromptListChangedNotificationSchema,
            "notifications/elicitation/complete": e.ElicitationCompleteNotificationSchema,
          },
          resultSchemas: {
            ping: e.EmptyResultSchema,
            initialize: e.InitializeResultSchema,
            "completion/complete": e.CompleteResultSchema,
            "logging/setLevel": e.EmptyResultSchema,
            "prompts/get": e.GetPromptResultSchema,
            "prompts/list": e.ListPromptsResultSchema,
            "resources/list": e.ListResourcesResultSchema,
            "resources/templates/list": e.ListResourceTemplatesResultSchema,
            "resources/read": e.ReadResourceResultSchema,
            "resources/subscribe": e.EmptyResultSchema,
            "resources/unsubscribe": e.EmptyResultSchema,
            "tools/call": e.CallToolResultWireSchema,
            "tools/list": e.ListToolsResultSchema,
            "sampling/createMessage": e.CreateMessageResultWithToolsSchema,
            "elicitation/create": e.ElicitResultSchema,
            "roots/list": e.ListRootsResultSchema,
          },
        })
      }
      function J(e) {
        return Object.prototype.hasOwnProperty.call(D, e)
      }
      function B(e) {
        return Object.prototype.hasOwnProperty.call(V, e)
      }
      function F(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e)
      }
      function G(e, t) {
        if (void 0 === e) return { ok: !1, reason: "not-in-era" }
        let r = e.safeParse(t)
        return r.success ? { ok: !0, value: r.data } : { ok: !1, reason: "invalid", message: String(r.error) }
      }
      ;(Object.keys(D), Object.keys(V))
      let Z = { ok: !1, reason: "not-in-era" }
      function W(e) {
        return F(e) && F(e.outputSchema) && z(e.outputSchema)
      }
      let X = {
        era: "2025-11-25",
        hasRequestMethod: J,
        hasNotificationMethod: B,
        validateRequest: (e, t) => G(J(e) ? K().requestSchemas[e] : void 0, t),
        validateResult: (e, t) => G(Object.prototype.hasOwnProperty.call(U, e) ? K().resultSchemas[e] : void 0, t),
        validateNotification: (e, t) => G(B(e) ? K().notificationSchemas[e] : void 0, t),
        hasInputRequestMethod: () => !1,
        validateInputRequest: () => Z,
        validateInputResponse: () => Z,
        samplingResultVariant: (e, t) => {
          let r = N()
          return G(e ? r.CreateMessageResultWithToolsSchema : r.CreateMessageResultSchema, t)
        },
        outboundEnvelope: (e) => void 0,
        validateEnvelopeMeta: (e) => [],
        projectCallToolResult(e, t) {
          let r = O(e),
            o = r.structuredContent
          if (void 0 === o) return r
          let a = "object" != typeof o || null === o || Array.isArray(o),
            s = void 0 !== t && z(t)
          return a || s ? { ...r, structuredContent: { result: o } } : r
        },
        decodeResult(e, t) {
          if (F(t) && "resultType" in t) {
            let e = { ...t }
            return (delete e.resultType, { kind: "complete", result: e })
          }
          return { kind: "complete", result: t }
        },
        encodeResult(e, t) {
          if ("tools/list" !== e) return t
          let r = t.tools
          return Array.isArray(r) && r.some((e) => W(e))
            ? {
                ...t,
                tools: r.map((e) =>
                  W(e)
                    ? {
                        ...e,
                        outputSchema: (function (e) {
                          let t = "string" == typeof e.$schema ? e.$schema : void 0
                          if (H(e.$id))
                            return {
                              ...(void 0 !== t && { $schema: t }),
                              type: "object",
                              properties: { result: e },
                              required: ["result"],
                            }
                          let r = (0, h.n)(e.$schema) && !0 !== e.$recursiveAnchor,
                            o = (e, t) => {
                              if (Array.isArray(e)) return e.map((e) => o(e, !1))
                              if (null === e || "object" != typeof e || (!t && H(e.$id))) return e
                              let a = {},
                                s = !1
                              for (let [n, i] of Object.entries(e))
                                t
                                  ? (a[n] = o(i, !1))
                                  : ("$ref" === n || "$dynamicRef" === n) && "string" == typeof i
                                    ? (a[n] =
                                        "#" === i
                                          ? "#/properties/result"
                                          : i.startsWith("#/")
                                            ? `#/properties/result${i.slice(1)}`
                                            : i)
                                    : "$recursiveRef" === n && "#" === i && r
                                      ? (s = !0)
                                      : A.has(n)
                                        ? (a[n] = i)
                                        : L.has(n)
                                          ? (a[n] = o(i, !0))
                                          : (a[n] = o(i, !1))
                              return (
                                s &&
                                  ("$ref" in a
                                    ? (a.allOf = [
                                        ...(Array.isArray(a.allOf) ? a.allOf : []),
                                        { $ref: "#/properties/result" },
                                      ])
                                    : (a.$ref = "#/properties/result")),
                                a
                              )
                            }
                          return {
                            ...(void 0 !== t && { $schema: t }),
                            type: "object",
                            properties: { result: o(e, !1) },
                            required: ["result"],
                          }
                        })(e.outputSchema),
                      }
                    : e,
                ),
              }
            : t
        },
        encodeErrorCode: (e) => (-32002 === e ? -32602 : e),
        checkInboundEnvelope: (e) => void 0,
      }
      function Q() {
        return (s ??= (function () {
          let e = f.RZV(() => f.KCZ([f.YjP(), f.aig(), f.zMY(), f.chJ(), f.g1P(f.YjP(), e), f.YOg(e)])),
            t = f.g1P(f.YjP(), e),
            r = f.KCZ([f.YjP(), f.aig().int()]),
            o = f.YjP(),
            a = f.KCZ([f.YjP(), f.aig().int()]),
            s = f.k5n(["user", "assistant"]),
            n = f.k5n(["debug", "info", "notice", "warning", "error", "critical", "alert", "emergency"]),
            i = f.YjP().refine(
              (e) => {
                try {
                  return (atob(e), !0)
                } catch {
                  return !1
                }
              },
              { message: "Invalid Base64 string" },
            ),
            l = f.Ikc({ ttl: f.aig().optional() }),
            c = f.Ikc({ taskId: f.YjP() }),
            u = f._H3({ progressToken: r.optional(), "io.modelcontextprotocol/related-task": c.optional() }),
            d = f.Ikc({ _meta: u.optional() }),
            p = d.extend({ task: l.optional() }),
            h = f.Ikc({ _meta: u.optional() }),
            y = f.Ikc({ method: f.YjP(), params: h.loose().optional() }),
            v = f.Ikc({
              src: f.YjP(),
              mimeType: f.YjP().optional(),
              sizes: f.YOg(f.YjP()).optional(),
              theme: f.k5n(["light", "dark"]).optional(),
            }),
            _ = f.Ikc({ icons: f.YOg(v).optional() }),
            S = f.Ikc({ name: f.YjP(), title: f.YjP().optional() }),
            b = S.extend({
              ...S.shape,
              ..._.shape,
              version: f.YjP(),
              websiteUrl: f.YjP().optional(),
              description: f.YjP().optional(),
            }),
            P = f.E$q(f.Ikc({ applyDefaults: f.zMY().optional() }), t),
            $ = f.vkY(
              (e) => (e && "object" == typeof e && !Array.isArray(e) && 0 === Object.keys(e).length ? { form: {} } : e),
              f.E$q(f.Ikc({ form: P.optional(), url: t.optional() }), t.optional()),
            ),
            w = f._H3({
              list: t.optional(),
              cancel: t.optional(),
              requests: f
                ._H3({
                  sampling: f._H3({ createMessage: t.optional() }).optional(),
                  elicitation: f._H3({ create: t.optional() }).optional(),
                })
                .optional(),
            }),
            R = f._H3({
              list: t.optional(),
              cancel: t.optional(),
              requests: f._H3({ tools: f._H3({ call: t.optional() }).optional() }).optional(),
            }),
            j = f.Ikc({
              experimental: f.g1P(f.YjP(), t).optional(),
              sampling: f.Ikc({ context: t.optional(), tools: t.optional() }).optional(),
              elicitation: $.optional(),
              roots: f.Ikc({ listChanged: f.zMY().optional() }).optional(),
              tasks: w.optional(),
              extensions: f.g1P(f.YjP(), t).optional(),
            }),
            k = f.Ikc({
              experimental: f.g1P(f.YjP(), t).optional(),
              logging: t.optional(),
              completions: t.optional(),
              prompts: f.Ikc({ listChanged: f.zMY().optional() }).optional(),
              resources: f.Ikc({ subscribe: f.zMY().optional(), listChanged: f.zMY().optional() }).optional(),
              tools: f.Ikc({ listChanged: f.zMY().optional() }).optional(),
              tasks: R.optional(),
              extensions: f.g1P(f.YjP(), t).optional(),
            }),
            I = f.Ikc({ progress: f.aig(), total: f.lqM(f.aig()), message: f.lqM(f.YjP()) }),
            C = f.Ikc({ ...h.shape, ...I.shape, progressToken: r }),
            E = y.extend({ method: f.euz("notifications/progress"), params: C }),
            x = h.extend({ level: n, logger: f.YjP().optional(), data: f.L5J() }),
            T = y.extend({ method: f.euz("notifications/message"), params: x }),
            q = f.Ikc({ uri: f.YjP(), mimeType: f.lqM(f.YjP()), _meta: f.g1P(f.YjP(), f.L5J()).optional() }),
            O = q.extend({ text: f.YjP() }),
            Y = q.extend({ blob: i }),
            M = f.Ikc({
              audience: f.YOg(s).optional(),
              priority: f.aig().min(0).max(1).optional(),
              lastModified: g.w$({ offset: !0 }).optional(),
            }),
            N = f.Ikc({
              ...S.shape,
              ..._.shape,
              uri: f.YjP(),
              description: f.lqM(f.YjP()),
              mimeType: f.lqM(f.YjP()),
              size: f.lqM(f.aig()),
              annotations: M.optional(),
              _meta: f.lqM(f._H3({})),
            }),
            z = f.Ikc({
              ...S.shape,
              ..._.shape,
              uriTemplate: f.YjP(),
              description: f.lqM(f.YjP()),
              mimeType: f.lqM(f.YjP()),
              annotations: M.optional(),
              _meta: f.lqM(f._H3({})),
            }),
            A = y.extend({ method: f.euz("notifications/resources/list_changed"), params: h.optional() }),
            L = h.extend({ uri: f.YjP() }),
            H = y.extend({ method: f.euz("notifications/resources/updated"), params: L }),
            D = f.Ikc({ name: f.YjP(), description: f.lqM(f.YjP()), required: f.lqM(f.zMY()) }),
            V = f.Ikc({
              ...S.shape,
              ..._.shape,
              description: f.lqM(f.YjP()),
              arguments: f.lqM(f.YOg(D)),
              _meta: f.lqM(f._H3({})),
            }),
            U = y.extend({ method: f.euz("notifications/prompts/list_changed"), params: h.optional() }),
            K = f.Ikc({
              type: f.euz("text"),
              text: f.YjP(),
              annotations: M.optional(),
              _meta: f.g1P(f.YjP(), f.L5J()).optional(),
            }),
            J = f.Ikc({
              type: f.euz("image"),
              data: i,
              mimeType: f.YjP(),
              annotations: M.optional(),
              _meta: f.g1P(f.YjP(), f.L5J()).optional(),
            }),
            B = f.Ikc({
              type: f.euz("audio"),
              data: i,
              mimeType: f.YjP(),
              annotations: M.optional(),
              _meta: f.g1P(f.YjP(), f.L5J()).optional(),
            }),
            F = f.Ikc({
              type: f.euz("tool_use"),
              name: f.YjP(),
              id: f.YjP(),
              input: f.g1P(f.YjP(), f.L5J()),
              _meta: f.g1P(f.YjP(), f.L5J()).optional(),
            }),
            G = f.Ikc({
              type: f.euz("resource"),
              resource: f.KCZ([O, Y]),
              annotations: M.optional(),
              _meta: f.g1P(f.YjP(), f.L5J()).optional(),
            }),
            Z = N.extend({ type: f.euz("resource_link") }),
            W = f.KCZ([K, J, B, Z, G]),
            X = f.Ikc({ role: s, content: W }),
            Q = f.Ikc({
              title: f.YjP().optional(),
              readOnlyHint: f.zMY().optional(),
              destructiveHint: f.zMY().optional(),
              idempotentHint: f.zMY().optional(),
              openWorldHint: f.zMY().optional(),
            }),
            ee = y.extend({ method: f.euz("notifications/tools/list_changed"), params: h.optional() }),
            et = f.Ikc({ name: f.YjP().optional() }),
            er = f.Ikc({
              hints: f.YOg(et).optional(),
              costPriority: f.aig().min(0).max(1).optional(),
              speedPriority: f.aig().min(0).max(1).optional(),
              intelligencePriority: f.aig().min(0).max(1).optional(),
            }),
            eo = f.Ikc({ mode: f.k5n(["auto", "required", "none"]).optional() }),
            ea = f.Ikc({
              type: f.euz("boolean"),
              title: f.YjP().optional(),
              description: f.YjP().optional(),
              default: f.zMY().optional(),
            }),
            es = f.Ikc({
              type: f.euz("string"),
              title: f.YjP().optional(),
              description: f.YjP().optional(),
              minLength: f.aig().optional(),
              maxLength: f.aig().optional(),
              format: f.k5n(["email", "uri", "date", "date-time"]).optional(),
              default: f.YjP().optional(),
            }),
            en = f.Ikc({
              type: f.k5n(["number", "integer"]),
              title: f.YjP().optional(),
              description: f.YjP().optional(),
              minimum: f.aig().optional(),
              maximum: f.aig().optional(),
              default: f.aig().optional(),
            }),
            ei = f.Ikc({
              type: f.euz("string"),
              title: f.YjP().optional(),
              description: f.YjP().optional(),
              enum: f.YOg(f.YjP()),
              default: f.YjP().optional(),
            }),
            el = f.Ikc({
              type: f.euz("string"),
              title: f.YjP().optional(),
              description: f.YjP().optional(),
              oneOf: f.YOg(f.Ikc({ const: f.YjP(), title: f.YjP() })),
              default: f.YjP().optional(),
            }),
            ec = f.Ikc({
              type: f.euz("string"),
              title: f.YjP().optional(),
              description: f.YjP().optional(),
              enum: f.YOg(f.YjP()),
              enumNames: f.YOg(f.YjP()).optional(),
              default: f.YjP().optional(),
            }),
            eu = f.KCZ([ei, el]),
            ed = f.Ikc({
              type: f.euz("array"),
              title: f.YjP().optional(),
              description: f.YjP().optional(),
              minItems: f.aig().optional(),
              maxItems: f.aig().optional(),
              items: f.Ikc({ type: f.euz("string"), enum: f.YOg(f.YjP()) }),
              default: f.YOg(f.YjP()).optional(),
            }),
            ep = f.Ikc({
              type: f.euz("array"),
              title: f.YjP().optional(),
              description: f.YjP().optional(),
              minItems: f.aig().optional(),
              maxItems: f.aig().optional(),
              items: f.Ikc({ anyOf: f.YOg(f.Ikc({ const: f.YjP(), title: f.YjP() })) }),
              default: f.YOg(f.YjP()).optional(),
            }),
            eh = f.KCZ([ed, ep]),
            em = f.KCZ([ec, eu, eh]),
            ef = f.KCZ([em, ea, es, en]),
            eg = p.extend({
              mode: f.euz("form").optional(),
              message: f.YjP(),
              requestedSchema: f
                .Ikc({ type: f.euz("object"), properties: f.g1P(f.YjP(), ef), required: f.YOg(f.YjP()).optional() })
                .catchall(f.L5J()),
            }),
            ey = f.Ikc({ type: f.euz("ref/resource"), uri: f.YjP() }),
            ev = f.Ikc({ type: f.euz("ref/prompt"), name: f.YjP() }),
            e_ = f.Ikc({
              uri: f.YjP().startsWith("file://"),
              name: f.YjP().optional(),
              _meta: f.g1P(f.YjP(), f.L5J()).optional(),
            }),
            eS = j.shape,
            eb = f.Ikc({
              experimental: eS.experimental,
              sampling: eS.sampling,
              elicitation: eS.elicitation,
              roots: eS.roots,
              extensions: eS.extensions,
            }),
            eP = k.shape,
            e$ = f.Ikc({
              experimental: eP.experimental,
              logging: eP.logging,
              completions: eP.completions,
              prompts: eP.prompts,
              resources: eP.resources,
              tools: eP.tools,
              extensions: eP.extensions,
            }),
            ew = f._H3({
              progressToken: r.optional(),
              [m.jr]: f.YjP(),
              [m.xr]: b.optional(),
              [m.br]: eb,
              [m.Or]: n.optional(),
            }),
            eR = f.Ikc({
              ...S.shape,
              ..._.shape,
              description: f.YjP().optional(),
              inputSchema: f._H3({ $schema: f.YjP().optional(), type: f.euz("object") }),
              outputSchema: f._H3({ $schema: f.YjP().optional() }).optional(),
              annotations: Q.optional(),
              _meta: f.g1P(f.YjP(), f.L5J()).optional(),
            }),
            ej = f.Ikc({
              type: f.euz("tool_result"),
              toolUseId: f.YjP(),
              content: f.YOg(W),
              structuredContent: f.L5J().optional(),
              isError: f.zMY().optional(),
              _meta: f.g1P(f.YjP(), f.L5J()).optional(),
            }),
            ek = f.KCZ([K, J, B, F, ej]),
            eI = f.Ikc({ role: s, content: f.KCZ([ek, f.YOg(ek)]), _meta: f.g1P(f.YjP(), f.L5J()).optional() }),
            eC = f.YjP(),
            eE = f._H3({ [m.Nr]: b.optional().catch(void 0) }),
            ex = eE.optional()
          function eT(e) {
            return f._H3({ _meta: ex, resultType: eC.default("complete"), ...e })
          }
          let eq = eT({}),
            eO = eT({ nextCursor: o.optional() }),
            eY = eT({ content: f.YOg(W), structuredContent: f.L5J().optional(), isError: f.zMY().optional() }),
            eM = eT({
              ttlMs: f.aig().int().min(0),
              cacheScope: f.k5n(["public", "private"]),
              tools: f.YOg(eR),
              nextCursor: o.optional(),
            }),
            eN = eT({
              ttlMs: f.aig().int().min(0),
              cacheScope: f.k5n(["public", "private"]),
              prompts: f.YOg(V),
              nextCursor: o.optional(),
            }),
            ez = eT({ description: f.YjP().optional(), messages: f.YOg(X) }),
            eA = eT({
              ttlMs: f.aig().int().min(0),
              cacheScope: f.k5n(["public", "private"]),
              resources: f.YOg(N),
              nextCursor: o.optional(),
            }),
            eL = eT({
              ttlMs: f.aig().int().min(0),
              cacheScope: f.k5n(["public", "private"]),
              resourceTemplates: f.YOg(z),
              nextCursor: o.optional(),
            }),
            eH = eT({
              ttlMs: f.aig().int().min(0),
              cacheScope: f.k5n(["public", "private"]),
              contents: f.YOg(f.KCZ([O, Y])),
            }),
            eD = eT({
              completion: f
                .Ikc({ values: f.YOg(f.YjP()).max(100), total: f.aig().int().optional(), hasMore: f.zMY().optional() })
                .loose(),
            }),
            eV = eT({ ttlMs: f.aig().int().min(0), cacheScope: f.k5n(["public", "private"]) }),
            eU = eT({
              ttlMs: f.aig().int().min(0).catch(0),
              cacheScope: f.k5n(["public", "private"]).catch("private"),
              supportedVersions: f.YOg(f.YjP()),
              capabilities: e$,
              instructions: f.YjP().optional(),
            }),
            eK = f.Ikc({
              messages: f.YOg(eI),
              modelPreferences: er.optional(),
              systemPrompt: f.YjP().optional(),
              includeContext: f.k5n(["none", "thisServer", "allServers"]).optional(),
              temperature: f.aig().optional(),
              maxTokens: f.aig().int(),
              stopSequences: f.YOg(f.YjP()).optional(),
              metadata: t.optional(),
              tools: f.YOg(eR).optional(),
              toolChoice: eo.optional(),
            }),
            eJ = f.Ikc({ method: f.euz("sampling/createMessage"), params: eK }),
            eB = f.Ikc({
              method: f.euz("roots/list"),
              params: f.Ikc({ _meta: f.g1P(f.YjP(), f.L5J()).optional() }).optional(),
            }),
            eF = f.Ikc({ ...eI.shape, model: f.YjP(), stopReason: f.YjP().optional() }),
            eG = f.Ikc({ roots: f.YOg(e_) }),
            eZ = f.Ikc({
              action: f.k5n(["accept", "decline", "cancel"]),
              content: f.g1P(f.YjP(), f.KCZ([f.YjP(), f.aig(), f.zMY(), f.YOg(f.YjP())])).optional(),
            }),
            eW = f.Ikc({ mode: f.euz("url"), message: f.YjP(), url: f.YjP().url() }),
            eX = f.KCZ([eg, eW]),
            eQ = f.Ikc({ method: f.euz("elicitation/create"), params: eX }),
            e0 = f.KCZ([eJ, eB, eQ]),
            e1 = f.KCZ([eF, eG, eZ]),
            e2 = f.g1P(f.YjP(), e0),
            e9 = f.g1P(f.YjP(), e1),
            e5 = eT({ inputRequests: e2.optional(), requestState: f.YjP().optional() }),
            e3 = { inputResponses: e9.optional(), requestState: f.YjP().optional() },
            e4 = f.Ikc({ _meta: ew, ...e3 }),
            e6 = f._H3({ progressToken: r.optional() })
          function e8(e, t) {
            return f.Ikc({ method: f.euz(e), params: f.Ikc({ _meta: ew, ...t }) })
          }
          function e7(e, t) {
            return f.Ikc({ method: f.euz(e), params: f.Ikc({ _meta: e6.optional(), ...t }).optional() })
          }
          let te = { name: f.YjP(), arguments: f.g1P(f.YjP(), f.L5J()).optional(), ...e3 },
            tt = { cursor: o.optional() },
            tr = e8("tools/call", te),
            to = e8("tools/list", tt),
            ta = e8("prompts/list", tt),
            ts = e8("prompts/get", { name: f.YjP(), arguments: f.g1P(f.YjP(), f.YjP()).optional(), ...e3 }),
            tn = e8("resources/list", tt),
            ti = e8("resources/templates/list", tt),
            tl = e8("resources/read", { uri: f.YjP(), ...e3 }),
            tc = {
              ref: f.KCZ([ev, ey]),
              argument: f.Ikc({ name: f.YjP(), value: f.YjP() }),
              context: f.Ikc({ arguments: f.g1P(f.YjP(), f.YjP()).optional() }).optional(),
            },
            tu = e8("completion/complete", tc),
            td = e8("server/discover", {}),
            tp = f.Ikc({
              toolsListChanged: f.zMY().optional(),
              promptsListChanged: f.zMY().optional(),
              resourcesListChanged: f.zMY().optional(),
              resourceSubscriptions: f.YOg(f.YjP()).optional(),
            }),
            th = { notifications: tp },
            tm = e8("subscriptions/listen", th),
            tf = eE.extend({ "io.modelcontextprotocol/subscriptionId": a }),
            tg = f._H3({ _meta: tf, resultType: eC.default("complete") }),
            ty = {
              "tools/call": e7("tools/call", te),
              "tools/list": e7("tools/list", tt),
              "prompts/get": e7("prompts/get", { name: f.YjP(), arguments: f.g1P(f.YjP(), f.YjP()).optional() }),
              "prompts/list": e7("prompts/list", tt),
              "resources/list": e7("resources/list", tt),
              "resources/templates/list": e7("resources/templates/list", tt),
              "resources/read": e7("resources/read", { uri: f.YjP() }),
              "completion/complete": e7("completion/complete", tc),
              "server/discover": e7("server/discover", {}),
              "subscriptions/listen": e7("subscriptions/listen", th),
            }
          function tv(e) {
            return f._H3({ _meta: ex, ...e })
          }
          let t_ = {
              "tools/call": tv({
                content: f.YOg(W),
                structuredContent: f.L5J().optional(),
                isError: f.zMY().optional(),
              }),
              "tools/list": tv({
                ttlMs: f.aig().int().min(0),
                cacheScope: f.k5n(["public", "private"]),
                tools: f.YOg(eR),
                nextCursor: o.optional(),
              }),
              "prompts/get": tv({ description: f.YjP().optional(), messages: f.YOg(X) }),
              "prompts/list": tv({
                ttlMs: f.aig().int().min(0),
                cacheScope: f.k5n(["public", "private"]),
                prompts: f.YOg(V),
                nextCursor: o.optional(),
              }),
              "resources/list": tv({
                ttlMs: f.aig().int().min(0),
                cacheScope: f.k5n(["public", "private"]),
                resources: f.YOg(N),
                nextCursor: o.optional(),
              }),
              "resources/templates/list": tv({
                ttlMs: f.aig().int().min(0),
                cacheScope: f.k5n(["public", "private"]),
                resourceTemplates: f.YOg(z),
                nextCursor: o.optional(),
              }),
              "resources/read": tv({
                ttlMs: f.aig().int().min(0),
                cacheScope: f.k5n(["public", "private"]),
                contents: f.YOg(f.KCZ([O, Y])),
              }),
              "completion/complete": tv({
                completion: f
                  .Ikc({
                    values: f.YOg(f.YjP()).max(100),
                    total: f.aig().int().optional(),
                    hasMore: f.zMY().optional(),
                  })
                  .loose(),
              }),
              "server/discover": tv({
                ttlMs: f.aig().int().min(0).catch(0),
                cacheScope: f.k5n(["public", "private"]).catch("private"),
                supportedVersions: f.YOg(f.YjP()),
                capabilities: e$,
                instructions: f.YjP().optional(),
              }),
              "subscriptions/listen": tv({}),
            },
            tS = f._H3({ "io.modelcontextprotocol/subscriptionId": a.optional() }),
            tb = f.Ikc({
              method: f.euz("notifications/subscriptions/acknowledged"),
              params: f.Ikc({ _meta: tS.optional(), notifications: tp }),
            }),
            tP = f.Ikc({ _meta: tS.optional(), requestId: a, reason: f.YjP().optional() }),
            t$ = f.Ikc({ method: f.euz("notifications/cancelled"), params: tP }),
            tw = (e) => f.Ikc({ jsonrpc: f.euz("2.0"), id: f.KCZ([f.YjP(), f.aig().int()]), result: e }).strict()
          return {
            JSONValueSchema: e,
            JSONObjectSchema: t,
            ProgressTokenSchema: r,
            CursorSchema: o,
            RequestIdSchema: a,
            RoleSchema: s,
            LoggingLevelSchema: n,
            TaskMetadataSchema: l,
            RelatedTaskMetadataSchema: c,
            RequestMetaSchema: u,
            BaseRequestParamsSchema: d,
            TaskAugmentedRequestParamsSchema: p,
            NotificationsParamsSchema: h,
            NotificationSchema: y,
            IconSchema: v,
            IconsSchema: _,
            BaseMetadataSchema: S,
            ImplementationSchema: b,
            ClientTasksCapabilitySchema: w,
            ServerTasksCapabilitySchema: R,
            ClientCapabilitiesSchema: j,
            ServerCapabilitiesSchema: k,
            ProgressSchema: I,
            ProgressNotificationParamsSchema: C,
            ProgressNotificationSchema: E,
            LoggingMessageNotificationParamsSchema: x,
            LoggingMessageNotificationSchema: T,
            ResourceContentsSchema: q,
            TextResourceContentsSchema: O,
            BlobResourceContentsSchema: Y,
            AnnotationsSchema: M,
            ResourceSchema: N,
            ResourceTemplateSchema: z,
            ResourceListChangedNotificationSchema: A,
            ResourceUpdatedNotificationParamsSchema: L,
            ResourceUpdatedNotificationSchema: H,
            PromptArgumentSchema: D,
            PromptSchema: V,
            PromptListChangedNotificationSchema: U,
            TextContentSchema: K,
            ImageContentSchema: J,
            AudioContentSchema: B,
            ToolUseContentSchema: F,
            EmbeddedResourceSchema: G,
            ResourceLinkSchema: Z,
            ContentBlockSchema: W,
            PromptMessageSchema: X,
            ToolAnnotationsSchema: Q,
            ToolListChangedNotificationSchema: ee,
            ModelHintSchema: et,
            ModelPreferencesSchema: er,
            ToolChoiceSchema: eo,
            BooleanSchemaSchema: ea,
            StringSchemaSchema: es,
            NumberSchemaSchema: en,
            UntitledSingleSelectEnumSchemaSchema: ei,
            TitledSingleSelectEnumSchemaSchema: el,
            LegacyTitledEnumSchemaSchema: ec,
            SingleSelectEnumSchemaSchema: eu,
            UntitledMultiSelectEnumSchemaSchema: ed,
            TitledMultiSelectEnumSchemaSchema: ep,
            MultiSelectEnumSchemaSchema: eh,
            EnumSchemaSchema: em,
            PrimitiveSchemaDefinitionSchema: ef,
            ElicitRequestFormParamsSchema: eg,
            ResourceTemplateReferenceSchema: ey,
            PromptReferenceSchema: ev,
            RootSchema: e_,
            ClientCapabilities2026Schema: eb,
            ServerCapabilities2026Schema: e$,
            RequestMetaEnvelopeSchema: ew,
            ToolSchema: eR,
            ToolResultContentSchema: ej,
            SamplingMessageContentBlockSchema: ek,
            SamplingMessageSchema: eI,
            ResultTypeSchema: eC,
            ResultMetaSchema: eE,
            ResultSchema: eq,
            PaginatedResultSchema: eO,
            CallToolResultSchema: eY,
            ListToolsResultSchema: eM,
            ListPromptsResultSchema: eN,
            GetPromptResultSchema: ez,
            ListResourcesResultSchema: eA,
            ListResourceTemplatesResultSchema: eL,
            ReadResourceResultSchema: eH,
            CompleteResultSchema: eD,
            CacheableResultSchema: eV,
            DiscoverResultSchema: eU,
            CreateMessageRequestParamsSchema: eK,
            CreateMessageRequestSchema: eJ,
            ListRootsRequestSchema: eB,
            CreateMessageResultSchema: eF,
            ListRootsResultSchema: eG,
            ElicitResultSchema: eZ,
            ElicitRequestURLParamsSchema: eW,
            ElicitRequestParamsSchema: eX,
            ElicitRequestSchema: eQ,
            InputRequestSchema: e0,
            InputResponseSchema: e1,
            InputRequestsSchema: e2,
            InputResponsesSchema: e9,
            InputRequiredResultSchema: e5,
            InputResponseRequestParamsSchema: e4,
            CallToolRequestSchema: tr,
            ListToolsRequestSchema: to,
            ListPromptsRequestSchema: ta,
            GetPromptRequestSchema: ts,
            ListResourcesRequestSchema: tn,
            ListResourceTemplatesRequestSchema: ti,
            ReadResourceRequestSchema: tl,
            CompleteRequestSchema: tu,
            DiscoverRequestSchema: td,
            SubscriptionFilterSchema: tp,
            SubscriptionsListenRequestSchema: tm,
            SubscriptionsListenResultMetaSchema: tf,
            SubscriptionsListenResultSchema: tg,
            dispatchRequestSchemas: ty,
            dispatchResultSchemas: t_,
            NotificationMetaSchema: tS,
            SubscriptionsAcknowledgedNotificationSchema: tb,
            CancelledNotificationParamsSchema: tP,
            CancelledNotificationSchema: t$,
            notificationSchemas2026: {
              "notifications/cancelled": t$,
              "notifications/progress": E,
              "notifications/message": T,
              "notifications/resources/updated": H,
              "notifications/resources/list_changed": A,
              "notifications/tools/list_changed": ee,
              "notifications/prompts/list_changed": U,
              "notifications/subscriptions/acknowledged": tb,
            },
            JSONRPCResultResponseSchema: tw(eq),
            CallToolResultResponseSchema: tw(f.KCZ([eY, e5])),
            ListToolsResultResponseSchema: tw(eM),
            ListPromptsResultResponseSchema: tw(eN),
            GetPromptResultResponseSchema: tw(f.KCZ([ez, e5])),
            ListResourcesResultResponseSchema: tw(eA),
            ListResourceTemplatesResultResponseSchema: tw(eL),
            ReadResourceResultResponseSchema: tw(f.KCZ([eH, e5])),
            CompleteResultResponseSchema: tw(eD),
            DiscoverResultResponseSchema: tw(eU),
            SubscriptionsListenResultResponseSchema: tw(tg),
          }
        })())
      }
      let ee = [
          "tools/list",
          "prompts/list",
          "resources/list",
          "resources/templates/list",
          "resources/read",
          "server/discover",
        ],
        et = Symbol("modelcontextprotocol.resultCacheHintFallback")
      function er(e, t) {
        if (void 0 === t) return e
        let r = e[et]
        if (void 0 === r) return { ...e, [et]: t }
        let o = {},
          a = r.ttlMs ?? t.ttlMs
        void 0 !== a && (o.ttlMs = a)
        let s = r.cacheScope ?? t.cacheScope
        return (void 0 !== s && (o.cacheScope = s), { ...e, [et]: o })
      }
      function eo(e) {
        return "number" == typeof e && Number.isSafeInteger(e) && e >= 0
      }
      function ea(e) {
        return "public" === e || "private" === e
      }
      function es(e, t) {
        if (void 0 !== e.ttlMs && !eo(e.ttlMs))
          throw RangeError(
            `Invalid cache hint for ${t}: ttlMs must be a non-negative safe integer (got ${String(e.ttlMs)})`,
          )
        if (void 0 !== e.cacheScope && !ea(e.cacheScope))
          throw RangeError(
            `Invalid cache hint for ${t}: cacheScope must be 'public' or 'private' (got ${String(e.cacheScope)})`,
          )
      }
      let en =
        (((d = {})[(d.ParseError = -32700)] = "ParseError"),
        (d[(d.InvalidRequest = -32600)] = "InvalidRequest"),
        (d[(d.MethodNotFound = -32601)] = "MethodNotFound"),
        (d[(d.InvalidParams = -32602)] = "InvalidParams"),
        (d[(d.InternalError = -32603)] = "InternalError"),
        (d[(d.ResourceNotFound = -32002)] = "ResourceNotFound"),
        (d[(d.MissingRequiredClientCapability = -32021)] = "MissingRequiredClientCapability"),
        (d[(d.UnsupportedProtocolVersion = -32022)] = "UnsupportedProtocolVersion"),
        (d[(d.UrlElicitationRequired = -32042)] = "UrlElicitationRequired"),
        d)
      var ei = class e extends Error {
          static {
            Object.defineProperty(this, "mcpBrand", { value: "mcp.ProtocolError" })
          }
          static [Symbol.hasInstance](e) {
            return b(this, e)
          }
          static isInstance(e) {
            if ("function" != typeof this)
              throw TypeError(
                "isInstance must be called on the class (e.g. `SdkError.isInstance(value)`); for callbacks use `v => SdkError.isInstance(v)`",
              )
            return b(this, e)
          }
          constructor(e, t, r) {
            ;(super(t), (this.code = e), (this.data = r), (this.name = "ProtocolError"), S(this, new.target))
          }
          static fromError(t, r, o) {
            return t === en.UrlElicitationRequired && o && o.elicitations
              ? new ec(o.elicitations, r)
              : t === en.UnsupportedProtocolVersion && o && Array.isArray(o.supported) && "string" == typeof o.requested
                ? new eu({ supported: o.supported, requested: o.requested }, r)
                : (t === en.InvalidParams || t === en.ResourceNotFound) &&
                    "string" == typeof o?.uri &&
                    (t === en.ResourceNotFound || 1 === Object.keys(o).length)
                  ? new el(o.uri, r)
                  : t === en.MissingRequiredClientCapability &&
                      o &&
                      null !== o.requiredCapabilities &&
                      "object" == typeof o.requiredCapabilities &&
                      !Array.isArray(o.requiredCapabilities)
                    ? new ed({ requiredCapabilities: o.requiredCapabilities }, r)
                    : new e(t, r, o)
          }
        },
        el = class extends ei {
          static {
            Object.defineProperty(this, "mcpBrand", { value: "mcp.ResourceNotFoundError" })
          }
          constructor(e, t = `Resource not found: ${e}`) {
            super(en.InvalidParams, t, { uri: e })
          }
          get uri() {
            return this.data.uri
          }
        },
        ec = class extends ei {
          static {
            Object.defineProperty(this, "mcpBrand", { value: "mcp.UrlElicitationRequiredError" })
          }
          constructor(e, t = `URL elicitation${e.length > 1 ? "s" : ""} required`) {
            super(en.UrlElicitationRequired, t, { elicitations: e })
          }
          get elicitations() {
            return this.data?.elicitations ?? []
          }
        },
        eu = class extends ei {
          static {
            Object.defineProperty(this, "mcpBrand", { value: "mcp.UnsupportedProtocolVersionError" })
          }
          constructor(e, t = `Unsupported protocol version: ${e.requested}`) {
            super(en.UnsupportedProtocolVersion, t, e)
          }
          get supported() {
            return this.data.supported
          }
          get requested() {
            return this.data.requested
          }
        },
        ed = class extends ei {
          static {
            Object.defineProperty(this, "mcpBrand", { value: "mcp.MissingRequiredClientCapabilityError" })
          }
          constructor(
            e,
            t = `Missing required client capabilities: ${Object.keys(e.requiredCapabilities).join(", ")}`,
          ) {
            super(en.MissingRequiredClientCapability, t, e)
          }
          get requiredCapabilities() {
            return this.data.requiredCapabilities
          }
        }
      let ep = ["tools/call", "prompts/get", "resources/read"],
        eh = ["elicitation/create", "sampling/createMessage", "roots/list"]
      function em() {
        if (n) return n
        let e = Q()
        return (n = {
          request: {
            "elicitation/create": f.Ikc({ method: f.euz("elicitation/create"), params: e.ElicitRequestParamsSchema }),
            "sampling/createMessage": f.Ikc({
              method: f.euz("sampling/createMessage"),
              params: e.CreateMessageRequestParamsSchema,
            }),
            "roots/list": f.Ikc({ method: f.euz("roots/list"), params: f._H3({}).optional() }),
          },
          response: {
            "elicitation/create": e.ElicitResultSchema,
            "sampling/createMessage": e.CreateMessageResultSchema,
            "roots/list": e.ListRootsResultSchema,
          },
        })
      }
      function ef(e) {
        return eh.includes(e)
      }
      function eg(e) {
        return ef(e) ? em().request[e] : void 0
      }
      let ey = {
          "tools/call": null,
          "tools/list": null,
          "prompts/get": null,
          "prompts/list": null,
          "resources/list": null,
          "resources/templates/list": null,
          "resources/read": null,
          "completion/complete": null,
          "server/discover": null,
          "subscriptions/listen": null,
        },
        ev = {
          "notifications/cancelled": null,
          "notifications/progress": null,
          "notifications/message": null,
          "notifications/resources/updated": null,
          "notifications/resources/list_changed": null,
          "notifications/tools/list_changed": null,
          "notifications/prompts/list_changed": null,
          "notifications/subscriptions/acknowledged": null,
        }
      function e_(e) {
        return Object.prototype.hasOwnProperty.call(ey, e)
      }
      function eS(e) {
        return Object.prototype.hasOwnProperty.call(ev, e)
      }
      function eb(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e)
      }
      function eP(e, t) {
        if (void 0 === e) return { ok: !1, reason: "not-in-era" }
        let r = e.safeParse(t)
        return r.success ? { ok: !0, value: r.data } : { ok: !1, reason: "invalid", message: String(r.error) }
      }
      ;(Object.keys(ey), Object.keys(ev))
      let e$ = { ok: !1, reason: "not-in-era" },
        ew = [m.jr, m.br],
        eR = {
          era: "2026-07-28",
          hasRequestMethod: e_,
          hasNotificationMethod: eS,
          hasInputRequestMethod: (e) => void 0 !== eg(e),
          validateRequest: (e, t) => eP(e_(e) ? Q().dispatchRequestSchemas[e] : void 0, t),
          validateResult: (e, t) =>
            eP(Object.prototype.hasOwnProperty.call(ey, e) ? Q().dispatchResultSchemas[e] : void 0, t),
          validateNotification: (e, t) => eP(eS(e) ? Q().notificationSchemas2026[e] : void 0, t),
          validateInputRequest: (e, t) => eP(eg(e), t),
          validateInputResponse: (e, t) => eP(ef(e) ? em().response[e] : void 0, t),
          samplingResultVariant: () => e$,
          outboundEnvelope: (e) => ({
            [m.jr]: e.protocolVersion,
            [m.xr]: e.clientInfo,
            [m.br]: e.clientCapabilities,
            ...(void 0 !== e.logLevel && { [m.Or]: e.logLevel }),
          }),
          validateEnvelopeMeta(e) {
            let t = []
            for (let r of ew) r in e || t.push({ key: r, problem: "missing" })
            let r = Q().RequestMetaEnvelopeSchema.safeParse(e)
            if (!r.success)
              for (let e of r.error.issues) {
                let r = e.path.map(String),
                  o = r.length > 0 ? r.join(".") : "_meta"
                ;(1 === r.length && t.some((e) => e.key === o && "missing" === e.problem)) ||
                  t.push({ key: o, problem: e.message })
              }
            return t
          },
          projectCallToolResult: (e) => O(e),
          inputRequestSchema: eg,
          decodeResult(e, t) {
            if (!eb(t))
              return {
                kind: "invalid",
                error: new R(w.InvalidResult, `Invalid result for ${e}: not an object`, { method: e }),
              }
            let r = t.resultType
            if (void 0 === r)
              return {
                kind: "invalid",
                error: new R(
                  w.InvalidResult,
                  `Invalid result for ${e}: missing required resultType \u{2014} servers implementing protocol revision 2026-07-28 MUST include it (the absent-means-complete bridge applies only to earlier-revision servers)`,
                  { method: e, violation: "missing-resultType" },
                ),
              }
            if ("string" != typeof r)
              return {
                kind: "invalid",
                error: new R(w.InvalidResult, `Invalid result for ${e}: non-string resultType`, {
                  method: e,
                  resultType: r,
                }),
              }
            if ("input_required" === r) {
              let r = t.inputRequests,
                o = eb(r) ? r : {},
                a = t.requestState,
                s = void 0 === t._meta ? void 0 : Q().ResultMetaSchema.safeParse(t._meta),
                n = s?.success ? s.data : void 0
              return 0 === Object.keys(o).length && "string" != typeof a
                ? {
                    kind: "invalid",
                    error: new R(
                      w.InvalidResult,
                      `Invalid result for ${e}: input_required carries neither inputRequests nor requestState (every input_required result must include at least one of the two)`,
                      { method: e, violation: "input-required-missing-both" },
                    ),
                  }
                : {
                    kind: "input_required",
                    inputRequests: o,
                    ...("string" == typeof a && { requestState: a }),
                    ...(void 0 !== n && { _meta: n }),
                  }
            }
            if ("complete" !== r)
              return {
                kind: "invalid",
                error: new R(w.UnsupportedResultType, `Unsupported result type '${r}' for ${e}`, {
                  resultType: r,
                  method: e,
                }),
              }
            let o = (function () {
                if (i) return i
                let e = Q()
                return (i = {
                  "tools/call": e.CallToolResultSchema,
                  "tools/list": e.ListToolsResultSchema,
                  "prompts/get": e.GetPromptResultSchema,
                  "prompts/list": e.ListPromptsResultSchema,
                  "resources/list": e.ListResourcesResultSchema,
                  "resources/templates/list": e.ListResourceTemplatesResultSchema,
                  "resources/read": e.ReadResourceResultSchema,
                  "completion/complete": e.CompleteResultSchema,
                  "server/discover": e.DiscoverResultSchema,
                })
              })(),
              a = Object.hasOwn(o, e) ? o[e] : void 0
            if (void 0 !== a) {
              let r = a.safeParse(t)
              if (!r.success)
                return {
                  kind: "invalid",
                  error: new R(w.InvalidResult, `Invalid result for ${e}: ${r.error}`, { method: e }),
                }
            }
            let s = { ...t }
            return (delete s.resultType, { kind: "complete", result: s })
          },
          encodeResult: (e, t, r) =>
            (function (e, t) {
              if (void 0 === t) return e
              let r = e._meta
              return void 0 === r
                ? { ...e, _meta: { [m.Nr]: t } }
                : null === r || "object" != typeof r || Array.isArray(r) || void 0 !== r[m.Nr]
                  ? e
                  : { ...e, _meta: { ...r, [m.Nr]: t } }
            })(
              (function (e, t) {
                var r, o
                let a = t[et]
                if ("complete" !== t.resultType || !ee.includes(e)) {
                  let e
                  return void 0 === a ? t : ((e = { ...t }), delete e[et], e)
                }
                let s = eo(t.ttlMs) ? t.ttlMs : void 0 !== (r = a) && eo(r.ttlMs) ? r.ttlMs : 0,
                  n = ea(t.cacheScope)
                    ? t.cacheScope
                    : void 0 !== (o = a) && ea(o.cacheScope)
                      ? o.cacheScope
                      : "private",
                  i = { ...t, ttlMs: s, cacheScope: n }
                return (delete i[et], i)
              })(
                e,
                (function (e, t) {
                  let r = t.resultType
                  if (void 0 === r) return { ...t, resultType: "complete" }
                  if ("complete" === r || ep.includes(e)) return t
                  throw new ei(
                    en.InternalError,
                    `Handler for ${e} returned resultType '${String(r)}', but results of ${e} only support 'complete' on protocol revision 2026-07-28`,
                  )
                })(
                  e,
                  (function (e, t) {
                    let r = t,
                      o = !1,
                      a = () => (o || ((r = { ...r }), (o = !0)), r),
                      s = t.tools
                    "tools/list" === e &&
                      Array.isArray(s) &&
                      s.some((e) => eb(e) && "execution" in e) &&
                      (a().tools = s.map((e) => {
                        if (!eb(e) || !("execution" in e)) return e
                        let t = { ...e }
                        return (delete t.execution, t)
                      }))
                    let n = t.capabilities
                    if (eb(n) && "tasks" in n) {
                      let e = { ...n }
                      ;(delete e.tasks, (a().capabilities = e))
                    }
                    return r
                  })(e, t),
                ),
              ),
              r,
            ),
          encodeErrorCode: (e) => (-32002 === e ? -32602 : e),
          checkInboundEnvelope(e) {
            if (void 0 === e.envelope)
              return "Request is missing the required _meta envelope for protocol revision 2026-07-28 (io.modelcontextprotocol/protocolVersion, io.modelcontextprotocol/clientCapabilities)"
            let t = Q().RequestMetaEnvelopeSchema.safeParse(e.envelope)
            if (!t.success)
              return `Invalid _meta envelope for protocol revision 2026-07-28: ${t.error.issues.map((e) => e.message).join("; ")}`
          },
        },
        ej = "2026-07-28"
      function ek(e) {
        return void 0 !== e && e >= C ? eR : X
      }
      function eI(e) {
        return void 0 !== e.revision ? ek(e.revision).era : "modern" === e.era ? eR.era : X.era
      }
      function eC(e) {
        return eT.some((t) => t.hasRequestMethod(e))
      }
      function eE(e) {
        return eT.some((t) => t.hasNotificationMethod(e))
      }
      function ex(e) {
        return "tasks/get" === e || "tasks/cancel" === e
      }
      let eT = [X, eR]
      function eq(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e)
      }
      function eO(e) {
        if (!eq(e)) return
        let t = e._meta
        return eq(t) ? t : void 0
      }
      function eY(e) {
        let t = eO(e)
        return void 0 !== t && m.jr in t
      }
      function eM(e) {
        let t = eO(e)?.[m.jr]
        return "string" == typeof t ? t : void 0
      }
      function eN(e) {
        return ek(ej).validateEnvelopeMeta(e)
      }
      var ez = (0, p.n)({
        AnnotationsSchema: () => m.h,
        AudioContentSchema: () => m.g,
        BaseMetadataSchema: () => m._,
        BaseRequestParamsSchema: () => m.v,
        BlobResourceContentsSchema: () => m.y,
        BooleanSchemaSchema: () => m.b,
        CallToolRequestParamsSchema: () => m.x,
        CallToolRequestSchema: () => m.S,
        CallToolResultSchema: () => m.C,
        CancelTaskRequestSchema: () => m.w,
        CancelTaskResultSchema: () => m.T,
        CancelledNotificationParamsSchema: () => m.E,
        CancelledNotificationSchema: () => m.D,
        ClientCapabilitiesSchema: () => m.O,
        ClientNotificationSchema: () => m.k,
        ClientRequestSchema: () => m.A,
        ClientResultSchema: () => m.j,
        ClientTasksCapabilitySchema: () => m.M,
        CompatibilityCallToolResultSchema: () => m.N,
        CompleteRequestParamsSchema: () => m.P,
        CompleteRequestSchema: () => m.F,
        CompleteResultSchema: () => m.I,
        ContentBlockSchema: () => m.L,
        CreateMessageRequestParamsSchema: () => m.R,
        CreateMessageRequestSchema: () => m.z,
        CreateMessageResultSchema: () => m.B,
        CreateMessageResultWithToolsSchema: () => m.V,
        CreateTaskResultSchema: () => m.H,
        CursorSchema: () => m.U,
        DiscoverRequestSchema: () => m.W,
        DiscoverResultSchema: () => m.G,
        ElicitRequestFormParamsSchema: () => m.K,
        ElicitRequestParamsSchema: () => m.q,
        ElicitRequestSchema: () => m.J,
        ElicitRequestURLParamsSchema: () => m.Y,
        ElicitResultSchema: () => m.X,
        ElicitationCompleteNotificationParamsSchema: () => m.Z,
        ElicitationCompleteNotificationSchema: () => m.Q,
        EmbeddedResourceSchema: () => m.$,
        EmptyResultSchema: () => m.et,
        EnumSchemaSchema: () => m.tt,
        GetPromptRequestParamsSchema: () => m.nt,
        GetPromptRequestSchema: () => m.rt,
        GetPromptResultSchema: () => m.it,
        GetTaskPayloadRequestSchema: () => m.at,
        GetTaskPayloadResultSchema: () => m.ot,
        GetTaskRequestSchema: () => m.st,
        GetTaskResultSchema: () => m.ct,
        IconSchema: () => m.lt,
        IconsSchema: () => m.ut,
        ImageContentSchema: () => m.dt,
        ImplementationSchema: () => m.ft,
        InitializeRequestParamsSchema: () => m.pt,
        InitializeRequestSchema: () => m.mt,
        InitializeResultSchema: () => m.ht,
        InitializedNotificationSchema: () => m.gt,
        JSONArraySchema: () => m._t,
        JSONObjectSchema: () => m.vt,
        JSONRPCErrorResponseSchema: () => m.yt,
        JSONRPCMessageSchema: () => m.bt,
        JSONRPCNotificationSchema: () => m.xt,
        JSONRPCRequestSchema: () => m.St,
        JSONRPCResponseSchema: () => m.Ct,
        JSONRPCResultResponseSchema: () => m.wt,
        JSONValueSchema: () => m.Tt,
        LegacyTitledEnumSchemaSchema: () => m.Et,
        ListChangedOptionsBaseSchema: () => m.Dt,
        ListPromptsRequestSchema: () => m.Ot,
        ListPromptsResultSchema: () => m.kt,
        ListResourceTemplatesRequestSchema: () => m.At,
        ListResourceTemplatesResultSchema: () => m.jt,
        ListResourcesRequestSchema: () => m.Mt,
        ListResourcesResultSchema: () => m.Nt,
        ListRootsRequestSchema: () => m.Pt,
        ListRootsResultSchema: () => m.Ft,
        ListTasksRequestSchema: () => m.It,
        ListTasksResultSchema: () => m.Lt,
        ListToolsRequestSchema: () => m.Rt,
        ListToolsResultSchema: () => m.zt,
        LoggingLevelSchema: () => m.Bt,
        LoggingMessageNotificationParamsSchema: () => m.Vt,
        LoggingMessageNotificationSchema: () => m.Ht,
        ModelHintSchema: () => m.Ut,
        ModelPreferencesSchema: () => m.Wt,
        MultiSelectEnumSchemaSchema: () => m.Gt,
        NotificationSchema: () => m.Kt,
        NotificationsParamsSchema: () => m.qt,
        NumberSchemaSchema: () => m.Jt,
        PaginatedRequestParamsSchema: () => m.Yt,
        PaginatedRequestSchema: () => m.Xt,
        PaginatedResultSchema: () => m.Zt,
        PingRequestSchema: () => m.Qt,
        PrimitiveSchemaDefinitionSchema: () => m.$t,
        ProgressNotificationParamsSchema: () => m.en,
        ProgressNotificationSchema: () => m.tn,
        ProgressSchema: () => m.nn,
        ProgressTokenSchema: () => m.rn,
        PromptArgumentSchema: () => m.in,
        PromptListChangedNotificationSchema: () => m.an,
        PromptMessageSchema: () => m.on,
        PromptReferenceSchema: () => m.sn,
        PromptSchema: () => m.cn,
        ReadResourceRequestParamsSchema: () => m.ln,
        ReadResourceRequestSchema: () => m.un,
        ReadResourceResultSchema: () => m.dn,
        RelatedTaskMetadataSchema: () => m.fn,
        RequestIdSchema: () => m.pn,
        RequestMetaSchema: () => m.mn,
        RequestSchema: () => m.hn,
        ResourceContentsSchema: () => m.gn,
        ResourceLinkSchema: () => m._n,
        ResourceListChangedNotificationSchema: () => m.vn,
        ResourceRequestParamsSchema: () => m.yn,
        ResourceSchema: () => m.bn,
        ResourceTemplateReferenceSchema: () => m.xn,
        ResourceTemplateSchema: () => m.Sn,
        ResourceUpdatedNotificationParamsSchema: () => m.Cn,
        ResourceUpdatedNotificationSchema: () => m.wn,
        ResultMetaObjectSchema: () => m.Tn,
        ResultSchema: () => m.En,
        RoleSchema: () => m.Dn,
        RootSchema: () => m.On,
        RootsListChangedNotificationSchema: () => m.kn,
        SamplingContentSchema: () => m.An,
        SamplingMessageContentBlockSchema: () => m.jn,
        SamplingMessageSchema: () => m.Mn,
        ServerCapabilitiesSchema: () => m.Nn,
        ServerNotificationSchema: () => m.Pn,
        ServerRequestSchema: () => m.Fn,
        ServerResultSchema: () => m.In,
        ServerTasksCapabilitySchema: () => m.Ln,
        SetLevelRequestParamsSchema: () => m.Rn,
        SetLevelRequestSchema: () => m.zn,
        SingleSelectEnumSchemaSchema: () => m.Bn,
        StringSchemaSchema: () => m.Vn,
        SubscribeRequestParamsSchema: () => m.Hn,
        SubscribeRequestSchema: () => m.Un,
        SubscriptionFilterSchema: () => m.Wn,
        SubscriptionsAcknowledgedNotificationParamsSchema: () => m.Gn,
        SubscriptionsAcknowledgedNotificationSchema: () => m.Kn,
        SubscriptionsListenRequestParamsSchema: () => m.qn,
        SubscriptionsListenRequestSchema: () => m.Jn,
        SubscriptionsListenResultMetaSchema: () => m.Yn,
        SubscriptionsListenResultSchema: () => m.Xn,
        TaskAugmentedRequestParamsSchema: () => m.Zn,
        TaskCreationParamsSchema: () => m.Qn,
        TaskMetadataSchema: () => m.$n,
        TaskSchema: () => m.er,
        TaskStatusNotificationParamsSchema: () => m.tr,
        TaskStatusNotificationSchema: () => m.nr,
        TaskStatusSchema: () => m.rr,
        TextContentSchema: () => m.ir,
        TextResourceContentsSchema: () => m.ar,
        TitledMultiSelectEnumSchemaSchema: () => m.or,
        TitledSingleSelectEnumSchemaSchema: () => m.sr,
        ToolAnnotationsSchema: () => m.cr,
        ToolChoiceSchema: () => m.lr,
        ToolExecutionSchema: () => m.ur,
        ToolListChangedNotificationSchema: () => m.dr,
        ToolResultContentSchema: () => m.fr,
        ToolSchema: () => m.pr,
        ToolUseContentSchema: () => m.mr,
        UnsubscribeRequestParamsSchema: () => m.hr,
        UnsubscribeRequestSchema: () => m.gr,
        UntitledMultiSelectEnumSchemaSchema: () => m._r,
        UntitledSingleSelectEnumSchemaSchema: () => m.vr,
      })
      let eA = (e) => m.St.safeParse(e).success,
        eL = (e) => m.xt.safeParse(e).success,
        eH = (e) => m.wt.safeParse(e).success,
        eD = (e) => m.yt.safeParse(e).success,
        eV = (e) => "object" == typeof e && null !== e && !Array.isArray(e) && "input_required" === e.resultType,
        eU = (e) => m.mt.safeParse(e).success
      function eK(e) {
        if ("ref/prompt" !== e.params.ref.type)
          throw TypeError(`Expected CompleteRequestPrompt, but got ${e.params.ref.type}`)
      }
      function eJ(e) {
        if ("ref/resource" !== e.params.ref.type)
          throw TypeError(`Expected CompleteRequestResourceTemplate, but got ${e.params.ref.type}`)
      }
      let eB = "x-mcp-header",
        eF = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/,
        eG = new Set(["string", "integer", "boolean", "number"])
      function eZ(e) {
        let t = [],
          r = new Map(),
          o = (e, a, s) => {
            if (null === e || "object" != typeof e) return
            if (eB in e) {
              if (!s || 0 === a.length)
                return `${eQ(a)}: x-mcp-header is only permitted on properties statically reachable via a chain of 'properties' keys (not under items, additionalProperties, oneOf/anyOf/allOf/not, if/then/else, or $ref)`
              let o = e[eB]
              if ("string" != typeof o || 0 === o.length) return `${eQ(a)}: x-mcp-header MUST be a non-empty string`
              if (!eF.test(o))
                return `${eQ(a)}: x-mcp-header '${o}' is not a valid RFC 9110 token (no spaces, control characters or HTTP delimiters)`
              let n = "string" == typeof e.type ? e.type : void 0
              if (void 0 === n || !eG.has(n))
                return `${eQ(a)}: x-mcp-header is only permitted on primitive-typed properties (string, integer, boolean); got ${n ?? "<none>"}`
              let i = o.toLowerCase(),
                l = r.get(i)
              if (void 0 !== l) return `x-mcp-header '${o}' is not case-insensitively unique (also declared as '${l}')`
              ;(r.set(i, o), t.push({ path: a, headerName: o, type: n }))
            }
            let n = e.properties
            if (null !== n && "object" == typeof n)
              for (let [e, t] of Object.entries(n)) {
                let r = o(t, [...a, e], s)
                if (void 0 !== r) return r
              }
            for (let t of eW) {
              let r = e[t]
              if (void 0 !== r)
                for (let e of Array.isArray(r)
                  ? r
                  : null !== r && "object" == typeof r && eX.has(t)
                    ? Object.values(r)
                    : [r]) {
                  let r = o(e, [...a, `<${t}>`], !1)
                  if (void 0 !== r) return r
                }
            }
          },
          a = o(e, [], !0)
        return void 0 === a ? { valid: !0, declarations: t } : { valid: !1, reason: a }
      }
      let eW = [
          "items",
          "prefixItems",
          "contains",
          "additionalProperties",
          "unevaluatedProperties",
          "unevaluatedItems",
          "propertyNames",
          "patternProperties",
          "dependentSchemas",
          "oneOf",
          "anyOf",
          "allOf",
          "not",
          "if",
          "then",
          "else",
          "$defs",
          "definitions",
        ],
        eX = new Set(["patternProperties", "dependentSchemas", "$defs", "definitions"])
      function eQ(e) {
        return 0 === e.length ? "<root>" : e.join(".")
      }
      function e0(e, t, r, o, a) {
        return {
          kind: "reject",
          rung: e,
          cell: t,
          httpStatus: r,
          code: o.code,
          message: o.message,
          ...(void 0 !== o.data && { data: o.data }),
          settled: a,
        }
      }
      function e1(e) {
        if (!eY(e)) return !1
        let t = eM(e)
        if (void 0 === t || !(t >= C)) return !1
        let r = eO(e)
        return void 0 !== r && 0 === eN(r).length
      }
      function e2(e, t) {
        switch (e.reason) {
          case "http-method":
            return e0("http-method", "modern-only-method-not-allowed", 405, new ei(-32e3, "Method not allowed."), !0)
          case "batch":
            return e0(
              "jsonrpc-shape",
              "modern-only-batch-not-supported",
              400,
              new ei(en.InvalidRequest, "Bad Request: JSON-RPC batches are not supported by this endpoint"),
              !0,
            )
          case "response":
            return e0(
              "jsonrpc-shape",
              "modern-only-response-post",
              400,
              new ei(en.InvalidRequest, "Bad Request: JSON-RPC responses cannot be posted to this endpoint"),
              !0,
            )
          case "notification":
            return
          case "initialize":
          case "no-claim": {
            let r = e.requestedVersion
            return e0(
              "era-classification",
              "modern-only-missing-envelope",
              400,
              void 0 === r
                ? new ei(
                    en.UnsupportedProtocolVersion,
                    "Unsupported protocol version: the request did not name a protocol version",
                    { supported: [...t] },
                  )
                : new eu({ supported: [...t], requested: r }),
              !0,
            )
          }
        }
      }
      function e9(e, t) {
        return y.xL(e, t)
      }
      function e5(e) {
        return new Set(e.flatMap((e) => Object.keys(e.shape)))
      }
      function e3(e) {
        if (null == e) return !1
        let t = typeof e
        return ("object" === t || "function" === t) && "~standard" in e && "function" == typeof e["~standard"]?.validate
      }
      ;(en.InvalidRequest,
        en.UnsupportedProtocolVersion,
        en.InvalidParams,
        en.MethodNotFound,
        en.InvalidParams,
        en.MissingRequiredClientCapability,
        en.ParseError,
        en.InvalidRequest,
        en.MethodNotFound,
        en.UnsupportedProtocolVersion,
        en.MissingRequiredClientCapability)
      let e4 = !1,
        e6 = "draft-2020-12"
      function e8(e, t = "input") {
        let r,
          o = e["~standard"]
        if (o.jsonSchema) r = o.jsonSchema[t]({ target: e6 })
        else if ("zod" === o.vendor) {
          if (!("_zod" in e))
            throw Error(
              "Schema appears to be from zod 3, which the SDK cannot convert to JSON Schema. Upgrade to zod >=4.2.0, or wrap your JSON Schema with fromJsonSchema().",
            )
          ;(e4 ||
            ((e4 = !0),
            console.warn(
              "[mcp-sdk] Your zod version does not implement `~standard.jsonSchema` (added in zod 4.2.0). Falling back to z.toJSONSchema(). Upgrade to zod >=4.2.0 to silence this warning.",
            )),
            (r = v.bl(e, { target: e6, io: t })))
        } else
          throw Error(
            `Schema library "${o.vendor}" does not implement StandardJSONSchemaV1 (\`~standard.jsonSchema\`). Upgrade to a version that does, or wrap your JSON Schema with fromJsonSchema().`,
          )
        if ("output" === t)
          return void 0 !== r.type ||
            !(function e(t) {
              if ("properties" in t || "patternProperties" in t || "additionalProperties" in t || "required" in t)
                return !0
              for (let r of ["oneOf", "anyOf", "allOf"]) {
                let o = t[r]
                if (Array.isArray(o) && o.length > 0)
                  return o.every((t) => null !== t && "object" == typeof t && ("object" === t.type || e(t)))
              }
              return !1
            })(r)
            ? r
            : { type: "object", ...r }
        if (void 0 !== r.type && "object" !== r.type)
          throw Error(
            `MCP tool and prompt schemas must describe objects (got type: ${JSON.stringify(r.type)}). Wrap your schema in z.object({...}) or equivalent.`,
          )
        return { type: "object", ...r }
      }
      async function e7(e, t) {
        let r = await e["~standard"].validate(t)
        return r.issues && r.issues.length > 0
          ? {
              success: !1,
              error: r.issues
                .map((e) =>
                  e.path?.length
                    ? `${e.path.map((e) => String("object" == typeof e ? e.key : e)).join(".")}: ${e.message}`
                    : e.message,
                )
                .join(", "),
            }
          : { success: !0, data: r.value }
      }
      let te = /\\\.\\d\{(\d+)\}/
      function tt(e) {
        let t = e8(e, "input"),
          r = t.properties || {},
          o = t.required || []
        return Object.entries(r).map(([e, t]) => ({ name: e, description: t?.description, required: o.includes(e) }))
      }
      function tr(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e)
      }
      let to = new Set(["$comment", "deprecated", "description", "examples", "readOnly", "title", "writeOnly"])
      function ta(e) {
        return to.has(e) || e.startsWith("x-")
      }
      let ts = new Set(["$schema", ...Object.keys(m.K.shape.requestedSchema.shape)]),
        tn = {
          string: e5([m.Vn, m.vr, m.sr, m.Et]),
          number: e5([m.Jt]),
          integer: e5([m.Jt]),
          boolean: e5([m.b]),
          array: e5([m._r, m.or]),
        },
        ti = new Set(m.Vn.shape.format.unwrap().options)
      function tl(e, t) {
        return `Multi-round-trip request '${e}' still required input after ${t} rounds (inputRequired.maxRounds)`
      }
      function tc(e, t) {
        return new Promise((r, o) => {
          if (t?.aborted) return void o(t.reason instanceof R ? t.reason : new R(w.RequestTimeout, String(t.reason)))
          let a = setTimeout(() => {
              ;(t?.removeEventListener("abort", s), r())
            }, e),
            s = () => {
              ;(clearTimeout(a), o(t?.reason instanceof R ? t.reason : new R(w.RequestTimeout, String(t?.reason))))
            }
          t?.addEventListener("abort", s, { once: !0 })
        })
      }
      function tu(e) {
        let t = new AbortController(),
          r = () => t.abort(e?.reason)
        return (
          e?.addEventListener("abort", r, { once: !0 }),
          e?.aborted && t.abort(e.reason),
          { signal: t.signal, abort: (e) => t.abort(e), dispose: () => e?.removeEventListener("abort", r) }
        )
      }
      Object.assign(
        function (e) {
          let t = void 0 !== e.inputRequests && Object.keys(e.inputRequests).length > 0,
            r = "string" == typeof e.requestState
          if (!t && !r)
            throw TypeError(
              "inputRequired() requires at least one of inputRequests (with at least one entry) or requestState (spec: every InputRequiredResult MUST include at least one of the two)",
            )
          return {
            resultType: "input_required",
            ...(void 0 !== e.inputRequests && { inputRequests: e.inputRequests }),
            ...(void 0 !== e.requestState && { requestState: e.requestState }),
          }
        },
        {
          elicit(e) {
            try {
              return {
                method: "elicitation/create",
                params: (function (e) {
                  if (!e3(e.requestedSchema)) return { ...e, mode: "form", requestedSchema: e.requestedSchema }
                  let t = e.requestedSchema["~standard"].vendor,
                    r = (function (e, t) {
                      let r = {},
                        o = []
                      for (let [a, s] of Object.entries(e))
                        "properties" === a && tr(s)
                          ? (r[a] = Object.fromEntries(
                              Object.entries(s).map(([e, r]) => [
                                e,
                                (function (e, t, r, o) {
                                  if (!tr(e)) return e
                                  let a = "string" == typeof e.type && Object.hasOwn(tn, e.type) ? tn[e.type] : void 0
                                  if (void 0 === a) return e
                                  let s = {}
                                  for (let [i, l] of Object.entries(e))
                                    if (a.has(i) || ta(i)) s[i] = l
                                    else if ("pattern" === i && "string" === e.type && "string" == typeof e.format)
                                      if (ti.has(e.format)) {
                                        var n
                                        ;("string" == typeof l &&
                                          ((n = e.format),
                                          "zod" !== r ||
                                            (function (e, t) {
                                              let r
                                              switch (e) {
                                                case "email":
                                                  r = [f.Rpp()]
                                                  break
                                                case "uri":
                                                  r = [f.OZ5()]
                                                  break
                                                case "date":
                                                  r = [g.p6()]
                                                  break
                                                case "date-time":
                                                  let o, a
                                                  ;((o = te.exec(t)),
                                                    (a = [void 0, -1, 0]),
                                                    o && a.push(Number(o[1])),
                                                    (r = [!1, !0].flatMap((e) =>
                                                      [!1, !0].flatMap((t) =>
                                                        a.map((r) => g.w$({ local: e, offset: t, precision: r })),
                                                      ),
                                                    )))
                                              }
                                              return new Set(
                                                r
                                                  .map((e) => {
                                                    let t
                                                    return (
                                                      (t = v.bl(e, { target: e6, io: "input" })),
                                                      "string" == typeof t.pattern ? t.pattern : void 0
                                                    )
                                                  })
                                                  .filter((e) => void 0 !== e),
                                              )
                                            })(n, l).has(l))) ||
                                          o.push(`${t}.${i}`)
                                      } else s[i] = l
                                    else o.push(`${t}.${i}`)
                                  return s
                                })(r, `properties.${e}`, t, o),
                              ]),
                            ))
                          : ts.has(a)
                            ? (r[a] = s)
                            : ta(a) || o.push(a)
                      if (o.length > 0)
                        throw new ei(
                          en.InvalidParams,
                          `Elicitation requestedSchema contains unsupported JSON Schema constraint(s) after Standard Schema conversion: ${o.join(", ")}`,
                        )
                      return r
                    })(
                      (function (e) {
                        try {
                          return e8(e, "input")
                        } catch (t) {
                          let e = t instanceof Error ? t.message : String(t)
                          throw new ei(
                            en.InvalidParams,
                            `Elicitation requestedSchema must describe an object with flat primitive properties: ${e}`,
                          )
                        }
                      })(e.requestedSchema),
                      t,
                    ),
                    o = e9(m.K.shape.requestedSchema, r)
                  if (!o.success)
                    throw new ei(
                      en.InvalidParams,
                      `Elicitation requestedSchema only supports flat primitive properties (string, number, integer, boolean, and string enums): ${(function (
                        e,
                        t,
                      ) {
                        if (!tr(e.properties)) return t
                        let r = Object.entries(e.properties)
                          .filter(([, e]) => !e9(m.$t, e).success)
                          .map(([e]) => `properties.${e}`)
                        return r.length > 0 ? r.join(", ") : t
                      })(r, o.error.message)}`,
                    )
                  let a = (function e(t, r, o = "") {
                    return Array.isArray(t) && Array.isArray(r)
                      ? t.flatMap((t, a) => e(t, r[a], `${o}[${a}]`))
                      : tr(t) && tr(r)
                        ? Object.entries(t).flatMap(([t, a]) => {
                            let s = o ? `${o}.${t}` : t
                            return Object.prototype.hasOwnProperty.call(r, t) ? e(a, r[t], s) : ta(t) ? [] : [s]
                          })
                        : []
                  })(r, o.data)
                  if (a.length > 0)
                    throw new ei(
                      en.InvalidParams,
                      `Elicitation requestedSchema contains unsupported JSON Schema constraint(s) after Standard Schema conversion: ${a.join(", ")}`,
                    )
                  let s = (o.data.required ?? []).filter(
                    (e) => !Object.prototype.hasOwnProperty.call(o.data.properties, e),
                  )
                  if (s.length > 0)
                    throw new ei(
                      en.InvalidParams,
                      `Elicitation requestedSchema lists required properties that are not defined in properties: ${s.join(", ")}`,
                    )
                  return { ...e, mode: "form", requestedSchema: o.data }
                })(e),
              }
            } catch (e) {
              throw e instanceof ei ? TypeError(e.message, { cause: e }) : e
            }
          },
          elicitUrl: (e) => ({ method: "elicitation/create", params: { ...e, mode: "url" } }),
          createMessage: (e) => ({ method: "sampling/createMessage", params: e }),
          listRoots: () => ({ method: "roots/list" }),
        },
      )
      let td = {
          IdJagTokenExchangeResponseSchema: m.t,
          OAuthClientInformationFullSchema: m.n,
          OAuthClientInformationSchema: m.r,
          OAuthClientMetadataSchema: m.i,
          OAuthClientRegistrationErrorSchema: m.a,
          OAuthErrorResponseSchema: m.o,
          OAuthMetadataSchema: m.s,
          OAuthProtectedResourceMetadataSchema: m.c,
          OAuthTokenRevocationRequestSchema: m.l,
          OAuthTokensSchema: m.u,
          OpenIdProviderDiscoveryMetadataSchema: m.d,
          OpenIdProviderMetadataSchema: m.f,
        },
        tp = {},
        th = {}
      function tm(e, t) {
        let r = e.slice(0, -6)
        ;((tp[r] = t), (th[r] = (e) => t.safeParse(e).success))
      }
      for (let e of [
        "AnnotationsSchema",
        "AudioContentSchema",
        "BaseMetadataSchema",
        "BlobResourceContentsSchema",
        "BooleanSchemaSchema",
        "CallToolRequestSchema",
        "CallToolRequestParamsSchema",
        "CallToolResultSchema",
        "CancelledNotificationSchema",
        "CancelledNotificationParamsSchema",
        "CancelTaskRequestSchema",
        "CancelTaskResultSchema",
        "ClientCapabilitiesSchema",
        "ClientNotificationSchema",
        "ClientRequestSchema",
        "ClientResultSchema",
        "CompatibilityCallToolResultSchema",
        "CompleteRequestSchema",
        "CompleteRequestParamsSchema",
        "CompleteResultSchema",
        "ContentBlockSchema",
        "CreateMessageRequestSchema",
        "CreateMessageRequestParamsSchema",
        "CreateMessageResultSchema",
        "CreateMessageResultWithToolsSchema",
        "CreateTaskResultSchema",
        "CursorSchema",
        "DiscoverRequestSchema",
        "DiscoverResultSchema",
        "ElicitationCompleteNotificationSchema",
        "ElicitationCompleteNotificationParamsSchema",
        "ElicitRequestSchema",
        "ElicitRequestFormParamsSchema",
        "ElicitRequestParamsSchema",
        "ElicitRequestURLParamsSchema",
        "ElicitResultSchema",
        "EmbeddedResourceSchema",
        "EmptyResultSchema",
        "EnumSchemaSchema",
        "GetPromptRequestSchema",
        "GetPromptRequestParamsSchema",
        "GetPromptResultSchema",
        "GetTaskPayloadRequestSchema",
        "GetTaskPayloadResultSchema",
        "GetTaskRequestSchema",
        "GetTaskResultSchema",
        "IconSchema",
        "IconsSchema",
        "ImageContentSchema",
        "ImplementationSchema",
        "InitializedNotificationSchema",
        "InitializeRequestSchema",
        "InitializeRequestParamsSchema",
        "InitializeResultSchema",
        "JSONArraySchema",
        "JSONObjectSchema",
        "JSONRPCErrorResponseSchema",
        "JSONRPCMessageSchema",
        "JSONRPCNotificationSchema",
        "JSONRPCRequestSchema",
        "JSONRPCResponseSchema",
        "JSONRPCResultResponseSchema",
        "JSONValueSchema",
        "LegacyTitledEnumSchemaSchema",
        "ListPromptsRequestSchema",
        "ListPromptsResultSchema",
        "ListResourcesRequestSchema",
        "ListResourcesResultSchema",
        "ListResourceTemplatesRequestSchema",
        "ListResourceTemplatesResultSchema",
        "ListRootsRequestSchema",
        "ListRootsResultSchema",
        "ListTasksRequestSchema",
        "ListTasksResultSchema",
        "ListToolsRequestSchema",
        "ListToolsResultSchema",
        "LoggingLevelSchema",
        "LoggingMessageNotificationSchema",
        "LoggingMessageNotificationParamsSchema",
        "ModelHintSchema",
        "ModelPreferencesSchema",
        "MultiSelectEnumSchemaSchema",
        "NotificationSchema",
        "NumberSchemaSchema",
        "PaginatedRequestSchema",
        "PaginatedRequestParamsSchema",
        "PaginatedResultSchema",
        "PingRequestSchema",
        "PrimitiveSchemaDefinitionSchema",
        "ProgressSchema",
        "ProgressNotificationSchema",
        "ProgressNotificationParamsSchema",
        "ProgressTokenSchema",
        "PromptSchema",
        "PromptArgumentSchema",
        "PromptListChangedNotificationSchema",
        "PromptMessageSchema",
        "PromptReferenceSchema",
        "ReadResourceRequestSchema",
        "ReadResourceRequestParamsSchema",
        "ReadResourceResultSchema",
        "RelatedTaskMetadataSchema",
        "RequestSchema",
        "RequestIdSchema",
        "RequestMetaSchema",
        "ResourceSchema",
        "ResourceContentsSchema",
        "ResourceLinkSchema",
        "ResourceListChangedNotificationSchema",
        "ResourceRequestParamsSchema",
        "ResourceTemplateSchema",
        "ResourceTemplateReferenceSchema",
        "ResourceUpdatedNotificationSchema",
        "ResourceUpdatedNotificationParamsSchema",
        "ResultMetaObjectSchema",
        "ResultSchema",
        "RoleSchema",
        "RootSchema",
        "RootsListChangedNotificationSchema",
        "SamplingContentSchema",
        "SamplingMessageSchema",
        "SamplingMessageContentBlockSchema",
        "ServerCapabilitiesSchema",
        "ServerNotificationSchema",
        "ServerRequestSchema",
        "ServerResultSchema",
        "SetLevelRequestSchema",
        "SetLevelRequestParamsSchema",
        "SingleSelectEnumSchemaSchema",
        "StringSchemaSchema",
        "SubscribeRequestSchema",
        "SubscribeRequestParamsSchema",
        "SubscriptionFilterSchema",
        "SubscriptionsAcknowledgedNotificationSchema",
        "SubscriptionsAcknowledgedNotificationParamsSchema",
        "SubscriptionsListenRequestSchema",
        "SubscriptionsListenRequestParamsSchema",
        "SubscriptionsListenResultSchema",
        "SubscriptionsListenResultMetaSchema",
        "TaskAugmentedRequestParamsSchema",
        "TaskCreationParamsSchema",
        "TaskMetadataSchema",
        "TaskSchema",
        "TaskStatusSchema",
        "TaskStatusNotificationSchema",
        "TaskStatusNotificationParamsSchema",
        "TextContentSchema",
        "TextResourceContentsSchema",
        "TitledMultiSelectEnumSchemaSchema",
        "TitledSingleSelectEnumSchemaSchema",
        "ToolSchema",
        "ToolAnnotationsSchema",
        "ToolChoiceSchema",
        "ToolExecutionSchema",
        "ToolListChangedNotificationSchema",
        "ToolResultContentSchema",
        "ToolUseContentSchema",
        "UnsubscribeRequestSchema",
        "UnsubscribeRequestParamsSchema",
        "UntitledMultiSelectEnumSchemaSchema",
        "UntitledSingleSelectEnumSchemaSchema",
      ])
        tm(e, ez[e])
      for (let [e, t] of Object.entries(td)) tm(e, t)
      ;(Object.freeze(tp), Object.freeze(th))
      let tf = [m.jr, m.xr, m.br, m.Or],
        tg = ["inputResponses", "requestState"]
      function ty(e, t) {
        let r = e.params
        if (!tw(r)) return { message: e, lifted: {} }
        let o = r._meta,
          a = tw(o) ? tf.filter((e) => e in o) : [],
          s = "request" === t ? tg.filter((e) => e in r) : []
        if (0 === a.length && 0 === s.length) return { message: e, lifted: {} }
        let n = {},
          i = { ...r }
        if (a.length > 0 && tw(o)) {
          let e = {},
            t = { ...o }
          for (let r of a) ((e[r] = o[r]), delete t[r])
          ;((n.envelope = e), Object.keys(t).length > 0 ? (i._meta = t) : delete i._meta)
        }
        for (let e of s)
          ("inputResponses" === e && (n.inputResponses = i[e]),
            "requestState" === e && (n.requestState = i[e]),
            delete i[e])
        return { message: { ...e, params: i }, lifted: n }
      }
      function tv(e, t) {
        let r = e.validateResult(t, void 0)
        if (r.ok || "not-in-era" !== r.reason)
          return {
            "~standard": {
              version: 1,
              vendor: "mcp-wire-codec",
              validate(r) {
                let o = e.validateResult(t, r)
                return o.ok
                  ? { value: o.value }
                  : { issues: [{ message: "invalid" === o.reason ? o.message : `not-in-era: ${t}` }] }
              },
            },
          }
      }
      function t_(e) {
        return () => e
      }
      let tS = t_(void 0)
      function tb(e, t) {
        return { ...e, mcpReq: { ...e.mcpReq, requestState: t_(t) } }
      }
      function tP(e, t) {
        l(e, t)
      }
      var t$ = class {
        _transport
        _requestMessageId = 0
        _requestHandlers = new Map()
        _customSchemaRequestMethods = new Set()
        _requestHandlerAbortControllers = new Map()
        _notificationHandlers = new Map()
        _responseHandlers = new Map()
        _progressHandlers = new Map()
        _timeoutInfo = new Map()
        _pendingDebouncedNotifications = new Set()
        _negotiatedProtocolVersion
        static {
          l = (e, t) => {
            e._negotiatedProtocolVersion = t
          }
        }
        _supportedProtocolVersions
        onclose
        onerror
        fallbackRequestHandler
        fallbackNotificationHandler
        constructor(e) {
          ;((this._options = e),
            (this._supportedProtocolVersions = e?.supportedProtocolVersions ?? m.Fr),
            this.setNotificationHandler("notifications/cancelled", (e) => {
              this._oncancel(e)
            }),
            this.setNotificationHandler("notifications/progress", (e) => {
              this._onprogress(e)
            }),
            this.setRequestHandler("ping", (e) => ({})))
        }
        _shouldDropInbound(e) {}
        _outboundMetaEnvelope() {}
        _envelopeOutbound(e) {
          let t = this._outboundMetaEnvelope()
          if (void 0 === t) return e
          let r = e.params ?? {}
          return { ...e, params: { ...r, _meta: { ...t, ...r._meta } } }
        }
        _resolveNonCompleteResult(e, t) {
          return Promise.reject(
            new R(w.UnsupportedResultType, `Unsupported result type '${e.kind}' for ${t.request.method}`, {
              resultType: e.kind,
              method: t.request.method,
            }),
          )
        }
        _getRequestHandler(e) {
          return this._requestHandlers.get(e)
        }
        async _oncancel(e) {
          void 0 !== e.params.requestId &&
            this._requestHandlerAbortControllers.get(e.params.requestId)?.abort(e.params.reason)
        }
        _setupTimeout(e, t, r, o, a = !1) {
          this._timeoutInfo.set(e, {
            timeoutId: setTimeout(o, t),
            startTime: Date.now(),
            timeout: t,
            maxTotalTimeout: r,
            resetTimeoutOnProgress: a,
            onTimeout: o,
          })
        }
        _resetTimeout(e) {
          let t = this._timeoutInfo.get(e)
          if (!t) return !1
          let r = Date.now() - t.startTime
          if (t.maxTotalTimeout && r >= t.maxTotalTimeout)
            throw (
              this._timeoutInfo.delete(e),
              new R(w.RequestTimeout, "Maximum total timeout exceeded", {
                maxTotalTimeout: t.maxTotalTimeout,
                totalElapsed: r,
              })
            )
          return (clearTimeout(t.timeoutId), (t.timeoutId = setTimeout(t.onTimeout, t.timeout)), !0)
        }
        _cleanupTimeout(e) {
          let t = this._timeoutInfo.get(e)
          t && (clearTimeout(t.timeoutId), this._timeoutInfo.delete(e))
        }
        async connect(e) {
          this._transport = e
          let t = this.transport?.onclose
          this._transport.onclose = () => {
            try {
              t?.()
            } finally {
              this._onclose()
            }
          }
          let r = this.transport?.onerror
          this._transport.onerror = (e) => {
            ;(r?.(e), this._onerror(e))
          }
          let o = this._transport?.onmessage
          ;((this._transport.onmessage = (e, t) => {
            ;(o?.(e, t),
              eH(e) || eD(e)
                ? this._onresponse(e)
                : eA(e)
                  ? this._onrequest(e, t)
                  : eL(e)
                    ? this._onnotification(e, t)
                    : this._onerror(Error(`Unknown message type: ${JSON.stringify(e)}`)))
          }),
            e.setSupportedProtocolVersions?.(this._supportedProtocolVersions),
            await this._transport.start())
        }
        _onclose() {
          let e = this._responseHandlers
          for (let e of ((this._responseHandlers = new Map()),
          this._progressHandlers.clear(),
          this._pendingDebouncedNotifications.clear(),
          this._timeoutInfo.values()))
            clearTimeout(e.timeoutId)
          this._timeoutInfo.clear()
          let t = this._requestHandlerAbortControllers
          this._requestHandlerAbortControllers = new Map()
          let r = new R(w.ConnectionClosed, "Connection closed")
          this._transport = void 0
          try {
            this.onclose?.()
          } finally {
            for (let t of e.values()) t(r)
            for (let e of t.values()) e.abort(r)
          }
        }
        _onerror(e) {
          this.onerror?.(e)
        }
        _onnotification(e, t) {
          let { message: r } = ty(e, "notification"),
            o = this._negotiatedWireCodec()
          if (t?.classification === void 0 && "drop" === this._shouldDropInbound(e)) return
          if (t?.classification !== void 0) {
            let e = eI(t.classification)
            if (e !== o.era)
              return void this._onerror(
                Error(
                  `Era mismatch on inbound notification '${r.method}': classified as ${e} but this instance serves ${o.era}`,
                ),
              )
          }
          if (eE(r.method) && !o.hasNotificationMethod(r.method)) return
          let a = this._notificationHandlers.get(r.method),
            s = this.fallbackNotificationHandler
          ;(void 0 !== a || void 0 !== s) &&
            Promise.resolve()
              .then(() => (void 0 === a ? s(r) : a(r, o)))
              .catch((e) => this._onerror(Error(`Uncaught error in notification handler: ${e}`)))
        }
        _onrequest(e, t) {
          let { message: r, lifted: o } = ty(e, "request"),
            a = this._negotiatedWireCodec()
          if (t?.classification === void 0 && "drop" === this._shouldDropInbound(e))
            return void this._onerror(
              Error(`Dropped inbound request '${e.method}': not servable on this connection's protocol era`),
            )
          let s = this._transport,
            n = (e, t, o) => {
              let a = { jsonrpc: "2.0", id: r.id, error: { code: e, message: t, ...(void 0 !== o && { data: o }) } }
              s?.send(a).catch((e) => this._onerror(Error(`Failed to send an error response: ${e}`)))
            }
          if (t?.classification !== void 0) {
            let e = eI(t.classification)
            if (e !== a.era) {
              this._onerror(
                Error(
                  `Era mismatch on inbound request '${r.method}': classified as ${e} but this instance serves ${a.era}`,
                ),
              )
              let o = t.classification.revision ?? e
              n(en.UnsupportedProtocolVersion, `Unsupported protocol version: ${o}`, {
                supported: this._supportedProtocolVersions,
                requested: o,
              })
              return
            }
          }
          if (
            eC(r.method) &&
            !a.hasRequestMethod(r.method) &&
            !(ex(r.method) && this._customSchemaRequestMethods.has(r.method))
          )
            return void n(en.MethodNotFound, "Method not found")
          let i = this._requestHandlers.get(r.method) ?? this.fallbackRequestHandler
          if (void 0 === i) return void n(en.MethodNotFound, "Method not found")
          let l = a.checkInboundEnvelope(o)
          if (void 0 !== l) return void n(en.InvalidParams, l)
          let c = (e, t) =>
              this._notificationViaCodec(this._resolveOutboundCodec(e.method), e, { ...t, relatedRequestId: r.id }),
            u = (e, t, o) =>
              this._requestWithSchemaViaCodec(this._resolveOutboundCodec(e.method), e, t, {
                ...o,
                relatedRequestId: r.id,
              }),
            d = new AbortController()
          this._requestHandlerAbortControllers.set(r.id, d)
          let p =
              void 0 === o.inputResponses
                ? void 0
                : (function (e) {
                    let t = {},
                      r = []
                    if (!tj(e)) return { accepted: t, droppedKeys: r }
                    for (let [o, a] of Object.entries(e)) {
                      if (!tj(a) || "method" in a || "result" in a) {
                        r.push(o)
                        continue
                      }
                      t[o] = a
                    }
                    return { accepted: t, droppedKeys: r }
                  })(o.inputResponses),
            h = {
              sessionId: s?.sessionId,
              mcpReq: {
                id: r.id,
                method: r.method,
                _meta: r.params?._meta,
                ...(void 0 !== o.envelope && { envelope: o.envelope }),
                ...(void 0 !== p && { inputResponses: p.accepted }),
                ...(void 0 !== p && p.droppedKeys.length > 0 && { droppedInputResponseKeys: p.droppedKeys }),
                requestState: void 0 === o.requestState ? tS : t_(o.requestState),
                signal: d.signal,
                send: (e, t, r) => {
                  let o = this._resolveOutboundCodec(e.method)
                  if ((this._assertOutboundRequestInEra(o, e.method), e3(t))) return u(e, t, r)
                  let a = tv(o, e.method)
                  if (void 0 === a)
                    throw TypeError(
                      `'${e.method}' is not a spec method; pass a result schema as the second argument to ctx.mcpReq.send().`,
                    )
                  return u(e, a, t)
                },
                notify: c,
              },
              http: t?.authInfo ? { authInfo: t.authInfo } : void 0,
            },
            m = this.buildContext(h, t)
          Promise.resolve()
            .then(() => i(r, m))
            .then(
              async (e) => {
                let t
                if (d.signal.aborted) return
                try {
                  t = a.encodeResult(r.method, e, this._outboundServerInfo())
                } catch (e) {
                  ;(this._onerror(Error(`Failed to encode result for ${r.method}: ${e}`)),
                    n(en.InternalError, "Internal error"))
                  return
                }
                let o = { result: t, jsonrpc: "2.0", id: r.id }
                await s?.send(o)
              },
              async (e) => {
                if (d.signal.aborted) return
                let t = Number.isSafeInteger(e.code) ? e.code : en.InternalError,
                  o = {
                    jsonrpc: "2.0",
                    id: r.id,
                    error: {
                      code: a.encodeErrorCode(t),
                      message: e.message ?? "Internal error",
                      ...(void 0 !== e.data && { data: e.data }),
                    },
                  }
                await s?.send(o)
              },
            )
            .catch((e) => this._onerror(Error(`Failed to send response: ${e}`)))
            .finally(() => {
              this._requestHandlerAbortControllers.get(r.id) === d && this._requestHandlerAbortControllers.delete(r.id)
            })
        }
        _onprogress(e) {
          let { progressToken: t, ...r } = e.params,
            o = Number(t),
            a = this._progressHandlers.get(o)
          if (!a)
            return void this._onerror(
              Error(`Received a progress notification for an unknown token: ${JSON.stringify(e)}`),
            )
          let s = this._responseHandlers.get(o),
            n = this._timeoutInfo.get(o)
          if (n && s && n.resetTimeoutOnProgress)
            try {
              this._resetTimeout(o)
            } catch (e) {
              ;(this._responseHandlers.delete(o), this._progressHandlers.delete(o), this._cleanupTimeout(o), s(e))
              return
            }
          a(r)
        }
        _onresponse(e) {
          let t = Number(e.id),
            r = this._responseHandlers.get(t)
          void 0 === r
            ? this._onerror(Error(`Received a response for an unknown message ID: ${JSON.stringify(e)}`))
            : (this._responseHandlers.delete(t),
              this._cleanupTimeout(t),
              this._progressHandlers.delete(t),
              r(eH(e) ? e : ei.fromError(e.error.code, e.error.message, e.error.data)))
        }
        get transport() {
          return this._transport
        }
        async close() {
          await this._transport?.close()
        }
        request(e, t, r) {
          let o = this._resolveOutboundCodec(e.method)
          if (e3(t))
            return (
              ex(e.method) || this._assertOutboundRequestInEra(o, e.method),
              this._requestWithSchemaViaCodec(o, e, t, r)
            )
          this._assertOutboundRequestInEra(o, e.method)
          let a = tv(o, e.method)
          if (void 0 === a)
            throw TypeError(
              `'${e.method}' is not a spec method; pass a result schema as the second argument to request().`,
            )
          return this._requestWithSchemaViaCodec(o, e, a, t)
        }
        _negotiatedWireCodec() {
          return ek(this._negotiatedProtocolVersion)
        }
        _wireCodec() {
          return this._negotiatedWireCodec()
        }
        _resolveOutboundCodec(e) {
          if (void 0 === this._negotiatedProtocolVersion) {
            let t = (function (e) {
              switch (e) {
                case "initialize":
                case "notifications/initialized":
                  return ek(void 0)
                case "server/discover":
                  return ek(ej)
                default:
                  return
              }
            })(e)
            if (t) return t
          }
          return this._negotiatedWireCodec()
        }
        _assertOutboundRequestInEra(e, t) {
          if (eC(t) && !e.hasRequestMethod(t))
            throw new R(
              w.MethodNotSupportedByProtocolVersion,
              `Method '${t}' is not supported by the negotiated protocol version (wire era ${e.era})`,
              { method: t, era: e.era },
            )
        }
        _requestWithSchema(e, t, r) {
          let o = this._resolveOutboundCodec(e.method)
          return (this._assertOutboundRequestInEra(o, e.method), this._requestWithSchemaViaCodec(o, e, t, r))
        }
        _requestWithSchemaViaCodec(e, t, r, o) {
          let a,
            s,
            { relatedRequestId: n, resumptionToken: i, onresumptiontoken: l, headers: c } = o ?? {},
            u = Date.now()
          return new Promise((d, p) => {
            let h = (e) => {
              p(e)
            }
            if (!this._transport) return void h(Error("Not connected"))
            if (this._options?.enforceStrictCapabilities === !0)
              try {
                this.assertCapabilityForMethod(t.method)
              } catch (e) {
                h(e)
                return
              }
            if (o?.signal?.aborted) {
              let e = o.signal.reason
              throw e instanceof R ? e : new R(w.RequestTimeout, String(e))
            }
            let m = e.era === ej && !0 === this._transport.hasPerRequestStream ? new AbortController() : void 0,
              f = this._requestMessageId++
            s = f
            let g = { ...t, jsonrpc: "2.0", id: f }
            o?.onprogress &&
              (this._progressHandlers.set(f, o.onprogress),
              (g.params = { ...t.params, _meta: { ...t.params?._meta, progressToken: f } }))
            let y = this._envelopeOutbound(g),
              v = !1,
              _ = (e) => {
                v ||
                  (this._progressHandlers.delete(f),
                  void 0 === m
                    ? "initialize" !== t.method &&
                      this._transport
                        ?.send(
                          this._envelopeOutbound({
                            jsonrpc: "2.0",
                            method: "notifications/cancelled",
                            params: { requestId: f, reason: String(e) },
                          }),
                          { relatedRequestId: n, resumptionToken: i, onresumptiontoken: l },
                        )
                        .catch((e) => this._onerror(Error(`Failed to send cancellation: ${e}`)))
                    : m.abort(),
                  p(e instanceof R ? e : new R(w.RequestTimeout, String(e))))
              }
            ;(this._responseHandlers.set(f, (a) => {
              let s
              if (!o?.signal?.aborted) {
                if (((v = !0), a instanceof Error)) return p(a)
                try {
                  s = e.decodeResult(t.method, a.result)
                } catch (e) {
                  return p(e instanceof Error ? e : Error(String(e)))
                }
                if ("invalid" === s.kind) return p(s.error)
                if ("input_required" === s.kind) {
                  var n
                  return o?.allowInputRequired === !0
                    ? d({
                        resultType: "input_required",
                        inputRequests: (n = s).inputRequests,
                        ...(void 0 !== n.requestState && { requestState: n.requestState }),
                        ...(void 0 !== n._meta && { _meta: n._meta }),
                      })
                    : d(
                        this._resolveNonCompleteResult(s, {
                          codec: e,
                          request: t,
                          resultSchema: r,
                          options: o,
                          flowStartedAt: u,
                          retry: (o, a) =>
                            this._requestWithSchemaViaCodec(
                              e,
                              void 0 === o ? { method: t.method } : { method: t.method, params: o },
                              r,
                              a,
                            ),
                        }),
                      )
                }
                e7(r, s.result).then((e) => {
                  e.success ? d(e.data) : p(new R(w.InvalidResult, `Invalid result for ${t.method}: ${e.error}`))
                }, p)
              }
            }),
              (a = () => _(o?.signal?.reason)),
              o?.signal?.addEventListener("abort", a, { once: !0 }))
            let S = o?.timeout ?? 6e4
            ;(this._setupTimeout(
              f,
              S,
              o?.maxTotalTimeout,
              () => _(new R(w.RequestTimeout, "Request timed out", { timeout: S })),
              o?.resetTimeoutOnProgress ?? !1,
            ),
              this._transport
                .send(y, {
                  relatedRequestId: n,
                  resumptionToken: i,
                  onresumptiontoken: l,
                  headers: c,
                  requestSignal: m?.signal,
                })
                .catch((e) => {
                  ;(this._progressHandlers.delete(f), p(e))
                }))
          }).finally(() => {
            ;(a && o?.signal?.removeEventListener("abort", a),
              void 0 !== s && (this._responseHandlers.delete(s), this._cleanupTimeout(s)))
          })
        }
        async notification(e, t) {
          return await this._notificationViaCodec(this._resolveOutboundCodec(e.method), e, t)
        }
        async _notificationViaCodec(e, t, r) {
          if (!this._transport) throw new R(w.NotConnected, "Not connected")
          if (eE(t.method) && !e.hasNotificationMethod(t.method))
            throw new R(
              w.MethodNotSupportedByProtocolVersion,
              `Notification '${t.method}' is not supported by the negotiated protocol version (wire era ${e.era})`,
              { method: t.method, era: e.era },
            )
          this.assertNotificationCapability(t.method)
          let o = this._envelopeOutbound({ jsonrpc: "2.0", ...t })
          if (
            (this._options?.debouncedNotificationMethods ?? []).includes(t.method) &&
            !t.params &&
            r?.relatedRequestId === void 0
          ) {
            if (this._pendingDebouncedNotifications.has(t.method)) return
            ;(this._pendingDebouncedNotifications.add(t.method),
              Promise.resolve().then(() => {
                ;(this._pendingDebouncedNotifications.delete(t.method),
                  this._transport && this._transport?.send(o, r).catch((e) => this._onerror(e)))
              }))
            return
          }
          await this._transport.send(o, r)
        }
        setRequestHandler(e, t, r) {
          let o
          if ((this.assertRequestHandlerCapability(e), "function" == typeof t)) {
            if (!eC(e))
              throw TypeError(
                `'${e}' is not a spec request method; pass schemas as the second argument to setRequestHandler().`,
              )
            o = (r, o) => {
              let a = this._negotiatedWireCodec(),
                s = a.validateRequest(e, r)
              if ((s.ok || "not-in-era" !== s.reason || (s = a.validateInputRequest(e, r)), !s.ok)) {
                if ("not-in-era" === s.reason)
                  throw new ei(en.InternalError, `No wire schema for ${e} in the resolved era`)
                throw Error(s.message)
              }
              return Promise.resolve(t(s.value, o))
            }
          } else if (r)
            o = async (o, a) => {
              let s = await e7(t.params, { ...o.params })
              if (!s.success) throw new ei(en.InvalidParams, `Invalid params for ${e}: ${s.error}`)
              return r(s.data, a)
            }
          else throw TypeError("setRequestHandler: handler is required")
          ;("function" == typeof t
            ? this._customSchemaRequestMethods.delete(e)
            : this._customSchemaRequestMethods.add(e),
            this._requestHandlers.set(e, this._wrapHandler(e, o)))
        }
        _wrapHandler(e, t) {
          return t
        }
        _outboundServerInfo() {}
        removeRequestHandler(e) {
          ;(this._requestHandlers.delete(e), this._customSchemaRequestMethods.delete(e))
        }
        assertCanSetRequestHandler(e) {
          if (this._requestHandlers.has(e))
            throw Error(`A request handler for ${e} already exists, which would be overridden`)
        }
        setNotificationHandler(e, t, r) {
          if ("function" == typeof t) {
            if (!eE(e))
              throw TypeError(
                `'${e}' is not a spec notification method; pass schemas as the second argument to setNotificationHandler().`,
              )
            this._notificationHandlers.set(e, (r, o) => {
              let a = o.validateNotification(e, r)
              if (!a.ok) {
                if ("not-in-era" === a.reason)
                  throw new ei(en.InternalError, `No wire schema for ${e} in the resolved era`)
                throw Error(a.message)
              }
              return Promise.resolve(t(a.value))
            })
            return
          }
          if (!r) throw TypeError("setNotificationHandler: handler is required")
          this._notificationHandlers.set(e, async (o) => {
            let a = await e7(t.params, { ...o.params })
            if (!a.success) throw new ei(en.InvalidParams, `Invalid params for notification ${e}: ${a.error}`)
            await r(a.data, o)
          })
        }
        removeNotificationHandler(e) {
          this._notificationHandlers.delete(e)
        }
      }
      function tw(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e)
      }
      function tR(e, t) {
        let r = { ...e }
        for (let e in t) {
          let o = t[e]
          if (void 0 === o) continue
          let a = r[e]
          r[e] = tw(a) && tw(o) ? { ...a, ...o } : o
        }
        return r
      }
      function tj(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e)
      }
      var tk = (0, p.t)((e) => {
          var t =
              /; *([!#$%&'*+.^_`|~0-9A-Za-z-]+) *= *("(?:[\u000b\u0020\u0021\u0023-\u005b\u005d-\u007e\u0080-\u00ff]|\\[\u000b\u0020-\u00ff])*"|[!#$%&'*+.^_`|~0-9A-Za-z-]+) */g,
            r = /\\([\u000b\u0020-\u00ff])/g,
            o = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+\/[!#$%&'*+.^_`|~0-9A-Za-z-]+$/
          function a(e) {
            ;((this.parameters = Object.create(null)), (this.type = e))
          }
          e.parse = function (e) {
            if (!e) throw TypeError("argument string is required")
            var s,
              n,
              i,
              l =
                "object" == typeof e
                  ? (function (e) {
                      var t
                      if (
                        ("function" == typeof e.getHeader
                          ? (t = e.getHeader("content-type"))
                          : "object" == typeof e.headers && (t = e.headers && e.headers["content-type"]),
                        "string" != typeof t)
                      )
                        throw TypeError("content-type header is missing from object")
                      return t
                    })(e)
                  : e
            if ("string" != typeof l) throw TypeError("argument string is required to be a string")
            var c = l.indexOf(";"),
              u = -1 !== c ? l.slice(0, c).trim() : l.trim()
            if (!o.test(u)) throw TypeError("invalid media type")
            var d = new a(u.toLowerCase())
            if (-1 !== c) {
              for (t.lastIndex = c; (n = t.exec(l));) {
                if (n.index !== c) throw TypeError("invalid parameter format")
                ;((c += n[0].length),
                  (s = n[1].toLowerCase()),
                  34 === (i = n[2]).charCodeAt(0) &&
                    -1 !== (i = i.slice(1, -1)).indexOf("\\") &&
                    (i = i.replace(r, "$1")),
                  (d.parameters[s] = i))
              }
              if (c !== l.length) throw TypeError("invalid parameter format")
            }
            return d
          }
        }),
        tI = (0, p.r)(tk(), 1)
      function tC(e) {
        return (
          "application/json" === e ||
          "application/json" ===
            (function (e) {
              if (e)
                try {
                  return tI.parse(e).type
                } catch {
                  let t = (e.split(";", 1)[0] ?? "").trim().toLowerCase()
                  if ("" === t || e.slice(t.length).includes(",")) return
                  return t
                }
            })(e)
        )
      }
      var tE = class {
        _buffer
        _maxBufferSize
        constructor(e) {
          this._maxBufferSize = e?.maxBufferSize ?? 0xa00000
        }
        append(e) {
          if ((this._buffer?.length ?? 0) + e.length > this._maxBufferSize)
            throw (this.clear(), Error(`ReadBuffer exceeded maximum size of ${this._maxBufferSize} bytes`))
          this._buffer = this._buffer ? Buffer.concat([this._buffer, e]) : e
        }
        readMessage() {
          for (; this._buffer;) {
            let t = this._buffer.indexOf("\n")
            if (-1 === t) break
            let r = this._buffer.toString("utf8", 0, t).replace(/\r$/, "")
            this._buffer = this._buffer.subarray(t + 1)
            try {
              var e
              return ((e = r), m.bt.parse(JSON.parse(e)))
            } catch (e) {
              if (e instanceof SyntaxError) continue
              throw e
            }
          }
          return null
        }
        clear() {
          this._buffer = void 0
        }
      }
      function tx(e) {
        return JSON.stringify(e) + "\n"
      }
      let tT = /^[A-Za-z0-9._-]{1,128}$/
      function tq(e) {
        let t = (function (e) {
          let t = []
          if (0 === e.length) return { isValid: !1, warnings: ["Tool name cannot be empty"] }
          if (e.length > 128)
            return {
              isValid: !1,
              warnings: [`Tool name exceeds maximum length of 128 characters (current: ${e.length})`],
            }
          if (
            (e.includes(" ") && t.push("Tool name contains spaces, which may cause parsing issues"),
            e.includes(",") && t.push("Tool name contains commas, which may cause parsing issues"),
            (e.startsWith("-") || e.endsWith("-")) &&
              t.push("Tool name starts or ends with a dash, which may cause parsing issues in some contexts"),
            (e.startsWith(".") || e.endsWith(".")) &&
              t.push("Tool name starts or ends with a dot, which may cause parsing issues in some contexts"),
            !tT.test(e))
          ) {
            let r = [...e].filter((e) => !/[A-Za-z0-9._-]/.test(e)).filter((e, t, r) => r.indexOf(e) === t)
            return (
              t.push(
                `Tool name contains invalid characters: ${r.map((e) => `"${e}"`).join(", ")}`,
                "Allowed characters are: A-Z, a-z, 0-9, underscore (_), dash (-), and dot (.)",
              ),
              { isValid: !1, warnings: t }
            )
          }
          return { isValid: !0, warnings: t }
        })(e)
        var r = t.warnings
        if (r.length > 0) {
          for (let t of (console.warn(`Tool name validation warning for "${e}":`), r)) console.warn(`  - ${t}`)
          ;(console.warn("Tool registration will proceed, but this may cause compatibility issues."),
            console.warn("Consider updating the tool name to conform to the MCP tool naming standard."),
            console.warn(
              "See SEP: Specify Format for Tool Names (https://github.com/modelcontextprotocol/modelcontextprotocol/issues/986) for more details.",
            ))
        }
        return t.isValid
      }
      function tO(e) {
        if (void 0 !== e) {
          if (
            (function (e) {
              if ("object" != typeof e || null === e || e3(e)) return !1
              let t = Object.getPrototypeOf(e)
              return (
                (t === Object.prototype || null === t) &&
                Object.values(e).every((e) => "object" == typeof e && null !== e && "_zod" in e)
              )
            })(e)
          )
            return f.Ikc(e)
          if (
            "object" == typeof e &&
            null !== e &&
            !e3(e) &&
            Object.values(e).some(
              (e) =>
                "object" == typeof e &&
                null !== e &&
                !("_zod" in e) &&
                "_def" in e &&
                "string" == typeof e._def?.typeName,
            )
          )
            throw TypeError(
              "Raw-shape inputSchema/outputSchema/argsSchema fields must be Zod v4 schemas. Got a Zod v3 field schema. Import from `zod/v4` (or upgrade your zod import), or wrap with `z.object({...})` yourself.",
            )
          if (!e3(e))
            throw TypeError(
              "inputSchema/outputSchema/argsSchema must be a Standard Schema (e.g. z.object({...})) or a raw Zod shape ({ field: z.string() }).",
            )
          return e
        }
      }
    },
  }))
//# sourceMappingURL=app-server-host-66-f74b8c04078ee895.js.map
