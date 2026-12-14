export const __rspack_esm_ids = [847618]
export const __webpack_modules__ = {
  lpDn(e, t, s) {
    s.d(t, { NativePhoneFrame: () => ew })
    var a = s("alUj"),
      n = s("niyd"),
      l = s("Npf1"),
      i = s("zlTw"),
      r = s("cntB"),
      c = s("pmIL"),
      o = s("fo2r"),
      d = s("AApV"),
      u = s("VsZQ"),
      p = s("Uokk"),
      f = s("ygO2"),
      m = s("HOLv"),
      h = s("bVeK"),
      g = s("aXWg"),
      x = s("T1PX"),
      b = s("v2mk"),
      v = s("meUz"),
      y = s("ASxG"),
      j = s("OWtl"),
      w = s("VDGE"),
      _ = s("nQiX"),
      k = s("yI91"),
      N = s.p + "assets/workers/audio-worklet.88d49175.js"
    class A {
      context = null
      nodes = new Map()
      async start(e) {
        let t = new AudioContext({ sampleRate: 24e3 })
        this.context = t
        try {
          if ((await Promise.all([t.resume(), t.audioWorklet.addModule(N)]), this.context !== t)) return
          for (let s of ["session.input_audio.append", "session.output_audio.delta"]) {
            let a = new AudioWorkletNode(t, "phone-audio", { numberOfInputs: 0, outputChannelCount: [1] })
            ;((a.onprocessorerror = e), this.nodes.set(s, a), a.connect(t.destination))
          }
        } catch (e) {
          if (this.context !== t) return
          throw (this.stop(), e)
        }
      }
      play(e, t) {
        let s = this.nodes.get(e)
        if (null != s && this.context?.state === "running")
          try {
            let e = (0, k.K)(t)
            if (e.length % 2 != 0) return
            let a = new DataView(e.buffer, Math.max(0, e.length - 48e3)),
              n = new Float32Array(a.byteLength / 2)
            for (let e = 0; e < n.length; e++) n[e] = a.getInt16(2 * e, !0) / 32768
            s.port.postMessage(n, [n.buffer])
          } catch {}
      }
      clear() {
        for (let e of this.nodes.values()) e.port.postMessage(null)
      }
      stop() {
        for (let e of this.nodes.values()) ((e.onprocessorerror = null), e.disconnect(), e.port.close())
        ;(this.nodes.clear(), null != this.context && this.context.close().catch(() => {}), (this.context = null))
      }
    }
    var S = s("SPnB"),
      M = s("Kwur")
    s("SClg")
    let C = y.Ikc({ started_at: y.YjP().nullish(), ended_at: y.YjP().nullish(), server_time: y.YjP().nullish() }),
      I = C.extend({ phone_id: y.YjP(), call_status: y.YjP() }),
      q = y.Ikc({
        type: y.euz("response.output_item.done"),
        item: y.Ikc({ type: y.euz("function_call"), name: y.euz("hangup"), call_id: y.YjP().min(1) }),
      }),
      P = C.extend({
        type: y.YjP(),
        reason: y.L5J().optional(),
        call_id: y.YjP().optional(),
        sequence: y.aig().int().nonnegative(),
        status: y.YjP().optional(),
        truncated: y.zMY().optional(),
        delta: y.YjP().optional(),
        audio: y.YjP().optional(),
        event: y.L5J().optional(),
        events: y.YOg(y.L5J()).optional(),
      }),
      E = { status: "accepted", sequence: 0, lines: [], truncated: !1, sessionClosed: !1 }
    function $(e) {
      return ["ended", "failed", "cancelled", "timed_out", "owner_initiation_expired", "expired"].includes(e)
    }
    function T(e, t, s) {
      var a, n
      let l = P.safeParse(t)
      if (!l.success) return e
      let i = l.data
      if (null != i.call_id && i.call_id !== s) return e
      if ("call.snapshot" === i.type) {
        if (i.call_id !== s) return e
        let t = (i.events ?? []).reduce((e, t) => T(e, t, s), E)
        return {
          ...t,
          ...O(i),
          sequence: i.sequence,
          snapshotSequence: i.sequence,
          status: "accepted" === i.status && "ringing" === t.status ? "ringing" : (i.status ?? t.status),
          truncated: i.truncated ?? !1,
          sessionClosed: e.sessionClosed || t.sessionClosed,
          ...z(e, t),
        }
      }
      if (i.sequence <= e.sequence) return e
      let r = { ...e, sequence: i.sequence }
      if (
        ((a = r),
        "hangup_call" === (n = i).type || ("response.event" === n.type && q.safeParse(n.event).success)
          ? (a.hangupRequestSequence = a.hangupRequestSequence ?? n.sequence)
          : ("session.closed" === n.type || "call.ended" === n.type) &&
            ("remote_hangup" === n.reason || "close_requested" === n.reason) &&
            (a.close = { reason: n.reason, sequence: n.sequence }),
        "transport.answered" === i.type)
      )
        ((r.status = "active"), Object.assign(r, O(i)))
      else if ("transport.ringing" === i.type) r.status = "ringing"
      else if ("session.closed" === i.type) r.sessionClosed = !0
      else if (["call.ended", "call.failed"].includes(i.type))
        ((r.status = i.status ?? ("call.failed" === i.type ? "failed" : "ended")),
          Object.assign(r, O(i)),
          void 0 === r.endedAt && void 0 !== r.serverOffset && (r.endedAt = r.serverOffset + performance.now()))
      else if (
        ("transport.dtmf.sent" === i.type || "transport.dtmf.send" === i.type) &&
        "string" == typeof i.event &&
        i.event
      ) {
        let t = e.lines.at(-1)
        r.lines =
          t?.event === "keypad"
            ? e.lines.with(-1, { ...t, text: t.text + " " + i.event })
            : [...e.lines, { speaker: "agent", event: "keypad", text: i.event }]
      } else if (i.delta && ["session.input_transcript.delta", "session.output_transcript.delta"].includes(i.type)) {
        let t = "session.input_transcript.delta" === i.type ? "callee" : "agent",
          s = e.lines.at(-1)
        if (s?.speaker === t && null == s.event) r.lines = e.lines.with(-1, { speaker: t, text: s.text + i.delta })
        else {
          let s = i.delta.trimStart()
          s && (r.lines = [...e.lines, { speaker: t, text: s }])
        }
      }
      return r
    }
    function z(e, t) {
      let s = (e.hangupRequestSequence ?? 1 / 0) < (t.hangupRequestSequence ?? 1 / 0) ? e : t,
        a = (e.close?.sequence ?? -1) > (t.close?.sequence ?? -1) ? e : t
      return { hangupRequestSequence: s.hangupRequestSequence, close: a.close }
    }
    function O(e) {
      let t = Date.parse(e.started_at ?? ""),
        s = Date.parse(e.ended_at ?? ""),
        a = Date.parse(e.server_time ?? "")
      return {
        ...(Number.isFinite(t) ? { startedAt: t } : {}),
        ...(Number.isFinite(s) ? { endedAt: s } : {}),
        ...(Number.isFinite(a) ? { serverOffset: a - performance.now() } : {}),
      }
    }
    let L = y.Ikc({ call_id: y.YjP(), status: y.YjP() }),
      U = y.Ikc({
        call_id: y.YjP(),
        call_status: y.YjP(),
        transcript_truncated: y.zMY(),
        transcript_status: y.k5n(["partial", "collecting", "ready", "unavailable"]).optional(),
        transcript: y.YOg(y.L5J()),
      }),
      R = y.Ikc({
        type: y.k5n(["call.snapshot", "session.input_audio.append", "session.output_audio.delta"]),
        audio: y.YjP().optional(),
        delta: y.YjP().optional(),
      }),
      Y = (0, o.T1)(j.u, (e, { scope: t, signal: s, derived: a }) => {
        let n,
          l,
          i,
          r,
          c,
          o,
          d,
          u = s(() => E),
          p = a(
            (e) => {
              let t = e(u)
              return {
                ...t,
                lines: (function (e) {
                  let { lines: t, close: s, hangupRequestSequence: a } = e
                  return "ended" !== e.status || null == s
                    ? t
                    : "remote_hangup" === s.reason
                      ? [...t, { speaker: "callee", event: "ended", text: "" }]
                      : null != a && a < s.sequence
                        ? [...t, { speaker: "agent", event: "ended", text: "" }]
                        : t
                })(t),
              }
            },
            {
              isEqual: (e, t) =>
                e.status === t.status &&
                e.lines === t.lines &&
                e.truncated === t.truncated &&
                e.startedAt === t.startedAt &&
                e.endedAt === t.endedAt &&
                e.serverOffset === t.serverOffset,
            },
          ),
          f = s(null),
          m = s("loading"),
          h = s("disconnected"),
          g = s("muted"),
          x = s("idle"),
          y = s(!1),
          j = s(!1),
          k = s(void 0),
          N = new A(),
          C = !1,
          q = null,
          P = null,
          Y = 0
        function D() {
          return null != i && i > 0 && Date.now() - i >= 2592e6
        }
        function F(e = "muted") {
          ;(N.stop(), t.set(g, e))
        }
        function H() {
          ;((C = !1), (P = null), t.set(j, !1), t.set(h, "disconnected"), clearTimeout(o))
          let e = q
          ;((q = null), e?.close(), F(), d?.(), (d = void 0), window.removeEventListener("pagehide", V))
        }
        function V() {
          ;(l.abort(), (r = void 0), H(), t.set(x, "idle"), t.set(f, null), t.set(u, E))
        }
        async function B(...s) {
          let a = l.signal
          try {
            let l = await (async function (e, t, s, a, ...[n, l]) {
              t.assertActive()
              let i = t.accountId,
                r = e.get(S.o8)
              if (null == i || null == r) throw Error("Phone account unavailable")
              let c = {
                parameters: { path: { call_id: a } },
                additionalHeaders: { "OAI-Product-Sku": "aeon", "ChatGPT-Account-ID": i, [v.zBc]: i },
                signal: s,
                assertRequestCurrent: t.assertActive,
                expectedIdentity: { accountId: i, userId: r },
                retry: "never",
                redirect: "error",
              }
              if ("feedback" === n) {
                let e
                return M.Request.safePost("/phone/calls/{call_id}/feedback", {
                  ...c,
                  additionalHeaders: {
                    ...c.additionalHeaders,
                    ...((e = window.electronBridge?.sentryInitOptions),
                    {
                      ...(e?.appVersion && { "OAI-Client-Version": e.appVersion }),
                      ...(e?.buildNumber && { "OAI-Client-Build-Number": e.buildNumber }),
                    }),
                  },
                  requestBody: l,
                })
              }
              return "confirm" === n || "cancel" === n
                ? M.Request.safePost(`/phone/calls/{call_id}/${n}`, {
                    ...c,
                    additionalHeaders: { ...c.additionalHeaders, "X-Phone-Observer-Ticket": l },
                  })
                : M.Request.safeGet(`/phone/calls/{call_id}/${n}`, c)
            })(t, n.access, a, e.callId, ...s)
            return (a.throwIfAborted(), n.access.assertActive(), l)
          } catch (e) {
            throw (
              a.throwIfAborted(),
              n.access.assertActive(),
              ("status" === s[0] || "transcript" === s[0]) &&
                D() &&
                e instanceof w.fk &&
                404 === e.status &&
                (e.errorCode ?? (0, v.$Cs)(e.message)) === "phone_call_not_found" &&
                (l.abort(), t.set(u, { ...E, status: "expired" }), t.set(f, null), Z("expired")),
              e
            )
          }
        }
        function X(e) {
          ;(t.set(f, "connection"), ++Y > 6)
            ? J()
            : (o = setTimeout(
                () => {
                  ;((o = void 0), e())
                },
                Math.min(2e3 * 2 ** (Y - 1), 2e4),
              ))
        }
        function G() {
          ;(F(), t.set(f, "connection"), K(() => X(Q)))
        }
        async function W(s) {
          try {
            var a
            let n,
              l = await B("status")
            if (s.aborted || null != q) return
            let i = t.get(u),
              r =
                ((a = e.callId),
                (n = I.safeParse(l)).success && n.data.phone_id === a
                  ? { ...i, ...O(n.data), status: $(i.status) ? i.status : n.data.call_status }
                  : i)
            if (r === i || ("awaiting_owner_initiation" === r.status && t.get(j))) return
            return (t.set(u, r), r.status)
          } catch {
            return
          }
        }
        function J() {
          if (null != q) return Promise.resolve(!1)
          if (null != r) return r
          let s = l.signal,
            a = $(t.get(u).status) && "partial" === t.get(m)
          a || t.set(m, "loading")
          let n = (async function () {
            try {
              let l = U.parse(await B("transcript"))
              if (s.aborted || r !== n) return !1
              if (l.call_id !== e.callId) return (t.set(m, a ? "partial" : "failed"), !1)
              let i = l.transcript.reduce((t, s) => T(t, s, e.callId), E),
                c = t.get(u),
                o = $(c.status),
                d = $(l.call_status),
                p = l.transcript_status ?? "ready",
                f = l.transcript_truncated || i.truncated,
                h = d && "ready" === p && !f,
                g = c.lines.length > 0 && (o || c.sequence > i.sequence) && !h
              ;(t.set(u, {
                ...(g ? c : i),
                startedAt: i.startedAt ?? c.startedAt,
                endedAt: i.endedAt ?? c.endedAt,
                status: o || (t.get(j) && !d) ? c.status : l.call_status,
                truncated: g ? c.truncated : f,
                sessionClosed: c.sessionClosed || i.sessionClosed,
                ...z(c, i),
              }),
                t.set(m, a && !h ? "partial" : p))
              let x = t.get(u)
              return ($(x.status) && (null == x.startedAt || null == x.endedAt) && (await W(s)), !0)
            } catch {
              if (s.aborted || r !== n || a) return !1
              return (t.set(m, "failed"), (await W(s)) != null)
            } finally {
              r === n && ((r = void 0), C && $(t.get(u).status) && (t.set(f, null), H()))
            }
          })()
          return ((r = n), n)
        }
        async function K(e = Q) {
          let s = l.signal
          if (c === s || null != q) return
          ;(clearTimeout(o), (o = void 0), (c = s))
          let a = await W(s)
          if (!s.aborted && ((c = void 0), C && null == q)) {
            if ("awaiting_owner_initiation" === a) {
              ;(t.set(j, !1), t.set(m, "unavailable"), "connection" === t.get(f) && t.set(f, null))
              return
            }
            null != a && $(a)
              ? (t.set(f, null), Z(a))
              : (0, b.E)(a, "accepted", "active")
                ? e()
                : null == P
                  ? (H(), await J())
                  : (t.get(j) || t.set(m, "failed"), X(() => void K()))
          }
        }
        function Z(e) {
          ;(H(), (0, b.E)(e, "owner_initiation_expired", "expired") ? t.set(m, "unavailable") : J())
        }
        function Q() {
          if (C && null == q) {
            if (null == P) {
              ;(t.set(f, "connection"), H(), J())
              return
            }
            ;(t.set(f, null), t.get(j) || ((Y = 0), t.set(j, !0), t.set(m, "collecting")))
            try {
              let s = new WebSocket(P.websocketUrl, ["phone", `phone-ticket.${P.ticket}`])
              ;((q = s),
                (r = void 0),
                t.set(h, "connecting"),
                (s.onopen = () => {
                  q === s && C ? s.send(JSON.stringify({ type: "observe_call", call_id: e.callId })) : s.close()
                }),
                (s.onmessage = (a) => {
                  let n
                  if (q !== s || !C) return
                  try {
                    n = JSON.parse(a.data)
                  } catch {
                    return
                  }
                  let l = t.get(u),
                    i = T(l, n, e.callId)
                  if (i === l) return
                  ;((Y = 0), t.set(f, null), t.set(u, i))
                  let r = R.safeParse(n)
                  ;(r.success && "call.snapshot" === r.data.type
                    ? (t.set(h, "live"), t.set(m, "collecting"), N.clear())
                    : r.success && !$(i.status) && N.play(r.data.type, r.data.audio ?? r.data.delta ?? ""),
                    $(i.status) && (t.set(m, i.sessionClosed && !i.truncated ? "ready" : "partial"), H()))
                }),
                (s.onclose = () => {
                  q === s && ((q = null), t.set(h, "disconnected"), G())
                }))
            } catch {
              G()
            }
          }
        }
        return {
          view$: p,
          error$: a((e) => e(f) ?? ("failed" === e(g) ? "audio" : null)),
          listening$: a((e) => "listening" === e(g)),
          observerStatus$: h,
          transcriptStatus$: m,
          retryUpdates() {
            l.signal.aborted || null != q || (C ? (Y > 6 && (Y = 0), K()) : J())
          },
          confirmation$: x,
          async confirm() {
            if (!C || !P || "idle" !== t.get(x) || "awaiting_owner_initiation" !== t.get(u).status) return
            let s = l.signal
            t.set(x, "submitting")
            try {
              let a = await B("confirm", P.ticket)
              if (s.aborted) return
              let n = L.parse(a)
              if (n.call_id !== e.callId) throw Error("Mismatched confirmation")
              if ("accepted" === n.status || "active" === n.status) {
                let s = (0, _.pI)(e.callId, a)
                if (!s) throw Error("Invalid observer connection")
                ;((P = s), t.set(u, { ...t.get(u), status: n.status }), Q())
              } else if ($(n.status)) (t.set(u, { ...t.get(u), status: n.status }), Z(n.status))
              else throw Error("Unexpected confirmation status")
            } catch {
              s.aborted || (t.set(x, "uncertain"), await K())
            }
          },
          ending$: y,
          canEnd$: j,
          expanded$: k,
          start(e, s) {
            if (C) return
            ;((n = e), (i = s.requestedAtMs))
            let { status: a } = t.get(u)
            if (!($(a) && ((0, b.E)(a, "expired", "owner_initiation_expired") || !D()))) {
              if (((l = new AbortController()), null == t.get(k))) {
                let s = e.widgetStatePersistence?.getState(t) ?? e.initialWidgetState
                "boolean" == typeof s?.expanded && t.set(k, s.expanded)
              }
              ;((P = s.connection),
                (C = !0),
                (Y = 0),
                (d = t.watch(({ get: t }) => {
                  "current" !== e.access.status(t) && V()
                })),
                window.addEventListener("pagehide", V),
                K())
            }
          },
          async toggleAudio() {
            try {
              if ((n.access.assertActive(), "listening" === t.get(g))) return void F()
              if ("live" !== t.get(h)) return
              ;(t.set(g, "listening"), await N.start(() => F("failed")))
            } catch {
              F("failed")
            }
          },
          async end() {
            if (!(null == P || !t.get(j) || t.get(y))) {
              t.set(y, !0)
              try {
                await B("cancel", P.ticket)
              } catch {
                ;(t.set(f, "cancel"), t.set(y, !1))
              }
            }
          },
          async setExpanded(e) {
            ;(t.set(k, e), e && $(t.get(u).status) && "ready" !== t.get(m) && J())
            let s = n.widgetStatePersistence
            if (null != s)
              try {
                await s.save({ ...s.getState(t), expanded: e }, !1)
              } catch {
                t.set(f, "persistence")
              }
          },
          async submitFeedback(e) {
            try {
              let t = await B("feedback", e)
              return "status" in t && "submitted" === t.status
            } catch {
              return !1
            }
          },
        }
      })
    var D = "cardEdge-UxyvIN",
      F = "status-OVKuSe",
      H = "rowArrival-buUYji",
      V = "hangup-AxBxbV"
    function B(e) {
      let t,
        s,
        l,
        i,
        r,
        c,
        o,
        p,
        f = (0, n.c)(20),
        { state: m, finished: h } = e,
        { startedAt: g, endedAt: x, serverOffset: b } = m,
        v = (0, u.A)(),
        y = (0, d.useRef)(null),
        [j, w] = (0, d.useState)(G)
      ;(f[0] !== x || f[1] !== h || f[2] !== b || f[3] !== g
        ? ((t = () => {
            let e,
              t = y.current
            if (!t || h || null == g || null == b || null != x) return
            let s = b - g,
              a = !1
            function n() {
              if ((clearTimeout(e), document.hidden || !a)) return
              let t = performance.now()
              ;(w(t), (e = setTimeout(n, 1e3 - (Math.max(0, t + s) % 1e3))))
            }
            let l = new IntersectionObserver((e) => {
              let [t] = e
              ;((a = t?.isIntersecting === !0), n())
            })
            return (
              l.observe(t),
              document.addEventListener("visibilitychange", n),
              () => {
                ;(l.disconnect(), clearTimeout(e), document.removeEventListener("visibilitychange", n))
              }
            )
          }),
          (s = [g, x, b, h]),
          (f[0] = x),
          (f[1] = h),
          (f[2] = b),
          (f[3] = g),
          (f[4] = t),
          (f[5] = s))
        : ((t = f[4]), (s = f[5])),
        (0, d.useEffect)(t, s))
      let _ = x ?? (void 0 === b || h ? void 0 : j + b),
        k = null == g || null == _ ? void 0 : Math.floor(Math.max(0, _ - g) / 1e3)
      if ((h || null == g) && void 0 === k) return null
      f[6] !== v || f[7] !== k
        ? ((l =
            void 0 === k
              ? "--:--"
              : v.formatMessage(
                  { id: "phone.card.elapsed", defaultMessage: "{minutes}:{seconds}" },
                  {
                    minutes: v.formatNumber(Math.floor(k / 60), { useGrouping: !1 }),
                    seconds: v.formatNumber(k % 60, { minimumIntegerDigits: 2 }),
                  },
                )),
          (f[6] = v),
          (f[7] = k),
          (f[8] = l))
        : (l = f[8])
      let N = l
      return (
        f[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, a.jsx)("span", {
              "aria-hidden": "true",
              className: "size-0.5 self-center rounded-full bg-current",
            })),
            (f[9] = i))
          : (i = f[9]),
        f[10] !== v
          ? ((r = v.formatMessage({ id: "phone.card.duration", defaultMessage: "Call duration" })),
            (f[10] = v),
            (f[11] = r))
          : (r = f[11]),
        f[12] !== N
          ? ((c = (0, a.jsx)("span", { className: "sr-only", children: N })), (f[12] = N), (f[13] = c))
          : (c = f[13]),
        f[14] !== N
          ? ((o = (0, a.jsx)("span", { "aria-hidden": "true", children: Array.from(N, X) })), (f[14] = N), (f[15] = o))
          : (o = f[15]),
        f[16] !== r || f[17] !== c || f[18] !== o
          ? ((p = (0, a.jsxs)(a.Fragment, {
              children: [
                i,
                (0, a.jsxs)("span", {
                  ref: y,
                  role: "timer",
                  className: "whitespace-nowrap tabular-nums",
                  "aria-label": r,
                  children: [c, o],
                }),
              ],
            })),
            (f[16] = r),
            (f[17] = c),
            (f[18] = o),
            (f[19] = p))
          : (p = f[19]),
        p
      )
    }
    function X(e, t) {
      return (0, a.jsx)("span", { className: "inline-block digit-ohSdlI", children: e }, `${t}-${e}`)
    }
    function G() {
      return performance.now()
    }
    var W = s("ZqXf"),
      J = s("nXPU"),
      K = s("eyZ0"),
      Z = s("gcHm"),
      Q = s("H5Qk"),
      ee = s("NXhR"),
      et = s("fUne"),
      es = s("mUDD"),
      ea = s("zLIa")
    let en = (0, Q.YK)({
        task_incomplete: { id: "phone.feedback.taskIncomplete", defaultMessage: "Task not completed" },
        followed_instructions: { id: "phone.feedback.followed", defaultMessage: "Followed instructions" },
        missed_instructions: { id: "phone.feedback.missed", defaultMessage: "Missed instructions" },
        audio_issues: { id: "phone.feedback.audioIssues", defaultMessage: "Audio issues" },
        keypad_issues: { id: "phone.feedback.keypadIssues", defaultMessage: "Keypad issues" },
        call_failed: { id: "phone.feedback.callFailed", defaultMessage: "Call failed" },
      }),
      el = [
        "task_incomplete",
        "followed_instructions",
        "missed_instructions",
        "audio_issues",
        "keypad_issues",
        "call_failed",
      ]
    function ei(e) {
      let t,
        s,
        l,
        i,
        r,
        c,
        o,
        h,
        g,
        x,
        b,
        v,
        y,
        j,
        w,
        _,
        k,
        N,
        A,
        S,
        M,
        C,
        I,
        q,
        P,
        E,
        $,
        T = (0, n.c)(66),
        { onClose: z, onSubmit: O } = e,
        L = (0, u.A)(),
        [U, R] = (0, d.useState)()
      T[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = []), (T[0] = t)) : (t = T[0])
      let [Y, D] = (0, d.useState)(t),
        [F, H] = (0, d.useState)(""),
        [V, B] = (0, d.useState)(!0),
        [X, G] = (0, d.useState)("idle"),
        Q = (0, d.useId)(),
        ei = (0, d.useId)()
      T[1] !== F ? ((s = F.trim()), (T[1] = F), (T[2] = s)) : (s = T[2])
      let ec = s,
        eo = "pending" === X,
        ed = !eo && null != U && ec.length > 0
      T[3] !== ed || T[4] !== z || T[5] !== O || T[6] !== U || T[7] !== Y || T[8] !== V || T[9] !== ec
        ? ((l = async function () {
            ed &&
              (G("pending"),
              (await O({ feedback: U, text: ec, share_voice_session: V, reasons: Y }).catch(er))
                ? z("submitted")
                : G("failed"))
          }),
          (T[3] = ed),
          (T[4] = z),
          (T[5] = O),
          (T[6] = U),
          (T[7] = Y),
          (T[8] = V),
          (T[9] = ec),
          (T[10] = l))
        : (l = T[10])
      let eu = l
      ;(T[11] === Symbol.for("react.memo_cache_sentinel")
        ? ((i = { "aria-describedby": void 0 }), (T[11] = i))
        : (i = T[11]),
        T[12] !== z
          ? ((r = (e) => {
              e || z("closed")
            }),
            (T[12] = z),
            (T[13] = r))
          : (r = T[13]),
        T[14] !== eu
          ? ((c = (e) => {
              ;(e.preventDefault(), eu())
            }),
            (T[14] = eu),
            (T[15] = c))
          : (c = T[15]),
        T[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, a.jsxs)("header", {
              className: "flex items-center justify-between gap-3",
              children: [
                (0, a.jsx)(et.L3, {
                  className: "text-lg leading-7 font-semibold select-none",
                  children: (0, a.jsx)(p.A, { id: "phone.feedback.title", defaultMessage: "How did this call go?" }),
                }),
                (0, a.jsx)(et.De, { inline: !0, variant: "chatgpt" }),
              ],
            })),
            (T[16] = o))
          : (o = T[16]),
        T[17] !== L
          ? ((h = L.formatMessage({ id: "phone.feedback.rating", defaultMessage: "Overall rating" })),
            (T[17] = L),
            (T[18] = h))
          : (h = T[18]),
        T[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = ["thumbs_up", "thumbs_down"]), (T[19] = g))
          : (g = T[19]),
        T[20] !== U || T[21] !== Q
          ? ((x = g.map((e) =>
              (0, a.jsxs)(
                "label",
                {
                  className:
                    "relative inline-flex min-h-9 items-center gap-2.5 rounded-full border border-gray-1000/15 ps-4 pe-3 text-sm font-medium text-gray-1000 select-none hover:bg-secondary-ghost-hover has-checked:bg-gray-1000 has-checked:text-gray-0 has-focus-visible:ring-2 has-focus-visible:ring-ring",
                  children: [
                    (0, a.jsx)("input", {
                      className: "absolute inset-0 size-full cursor-interaction opacity-0",
                      type: "radio",
                      name: Q,
                      required: !0,
                      checked: U === e,
                      onChange: () => R(e),
                    }),
                    "thumbs_up" === e
                      ? (0, a.jsxs)(a.Fragment, {
                          children: [
                            (0, a.jsx)(m.I, { asset: K.Y }),
                            (0, a.jsx)(p.A, { id: "phone.feedback.positive", defaultMessage: "Good" }),
                          ],
                        })
                      : (0, a.jsxs)(a.Fragment, {
                          children: [
                            (0, a.jsx)(m.I, { asset: J.f }),
                            (0, a.jsx)(p.A, { id: "phone.feedback.negative", defaultMessage: "Bad" }),
                          ],
                        }),
                  ],
                },
                e,
              ),
            )),
            (T[20] = U),
            (T[21] = Q),
            (T[22] = x))
          : (x = T[22]),
        T[23] !== x || T[24] !== h
          ? ((b = (0, a.jsx)("div", {
              className: "flex flex-wrap gap-2",
              role: "radiogroup",
              "aria-required": "true",
              "aria-label": h,
              children: x,
            })),
            (T[23] = x),
            (T[24] = h),
            (T[25] = b))
          : (b = T[25]),
        T[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, a.jsx)("legend", {
              className: "mb-1.5 text-sm font-semibold select-none",
              children: (0, a.jsx)(p.A, { id: "phone.feedback.categories", defaultMessage: "Categories (optional)" }),
            })),
            (T[26] = v))
          : (v = T[26]),
        T[27] !== Y
          ? ((y = el.map((e) => {
              let t = en[e],
                s = Y.includes(e)
              return (0, a.jsxs)(
                f.$,
                {
                  type: "button",
                  size: "dialogAction",
                  radius: "full",
                  color: s ? "outlineActive" : "outlineGhost",
                  "aria-pressed": s,
                  onClick: () => D((t) => (t.includes(e) ? t.filter((t) => t !== e) : [...t, e])),
                  children: [(0, a.jsx)(m.I, { asset: s ? Z.Q : W.f }), (0, a.jsx)(p.A, { ...t })],
                },
                e,
              )
            })),
            (T[27] = Y),
            (T[28] = y))
          : (y = T[28]),
        T[29] !== y
          ? ((j = (0, a.jsxs)("fieldset", {
              className: "min-w-0",
              children: [v, (0, a.jsx)("div", { className: "flex flex-wrap gap-2", children: y })],
            })),
            (T[29] = y),
            (T[30] = j))
          : (j = T[30]),
        T[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, a.jsx)("span", {
              className: "text-sm font-semibold select-none",
              children: (0, a.jsx)(p.A, {
                id: "phone.feedback.placeholder",
                defaultMessage: "Share details (required)",
              }),
            })),
            (T[31] = w))
          : (w = T[31]),
        T[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (e) => H(e.currentTarget.value)), (T[32] = _))
          : (_ = T[32]),
        T[33] !== F
          ? ((k = (0, a.jsxs)("label", {
              className: "flex flex-col gap-1.5",
              children: [
                w,
                (0, a.jsx)(ea.TM, {
                  variant: "feedback",
                  rows: 3,
                  required: !0,
                  maxLength: 2e3,
                  value: F,
                  onChange: _,
                }),
              ],
            })),
            (T[33] = F),
            (T[34] = k))
          : (k = T[34]),
        T[35] !== eo || T[36] !== V || T[37] !== ei
          ? ((N = (0, a.jsx)(ee.S, {
              id: ei,
              variant: "choice",
              className:
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid",
              checked: V,
              disabled: eo,
              onCheckedChange: B,
            })),
            (T[35] = eo),
            (T[36] = V),
            (T[37] = ei),
            (T[38] = N))
          : (N = T[38]),
        T[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, a.jsx)(p.A, { id: "phone.feedback.share", defaultMessage: "Share call session with the team" })),
            (T[39] = A))
          : (A = T[39]),
        T[40] !== ei
          ? ((S = (0, a.jsx)("label", {
              htmlFor: ei,
              className: "cursor-interaction text-sm select-none",
              children: A,
            })),
            (T[40] = ei),
            (T[41] = S))
          : (S = T[41]),
        T[42] !== N || T[43] !== S
          ? ((M = (0, a.jsxs)("div", { className: "mt-1 flex items-center gap-2", children: [N, S] })),
            (T[42] = N),
            (T[43] = S),
            (T[44] = M))
          : (M = T[44]),
        T[45] !== eo || T[46] !== b || T[47] !== j || T[48] !== k || T[49] !== M
          ? ((C = (0, a.jsxs)("fieldset", {
              className: "flex min-w-0 flex-col gap-4",
              disabled: eo,
              children: [b, j, k, M],
            })),
            (T[45] = eo),
            (T[46] = b),
            (T[47] = j),
            (T[48] = k),
            (T[49] = M),
            (T[50] = C))
          : (C = T[50]),
        T[51] !== X
          ? ((I =
              "failed" === X &&
              (0, a.jsx)("p", {
                role: "alert",
                className: "text-sm text-danger",
                children: (0, a.jsx)(p.A, {
                  id: "phone.feedback.failed",
                  defaultMessage: "Feedback could not be submitted. Please try again",
                }),
              })),
            (T[51] = X),
            (T[52] = I))
          : (I = T[52]))
      let ep = !ed
      return (
        T[53] !== eo
          ? ((q = (0, a.jsx)(p.A, {
              id: "phone.feedback.submit",
              defaultMessage: "{pending, select, true {Submitting\u2026} other {Submit}}",
              values: { pending: eo },
            })),
            (T[53] = eo),
            (T[54] = q))
          : (q = T[54]),
        T[55] !== ep || T[56] !== q
          ? ((P = (0, a.jsx)(es.Es, {
              expandSingleButton: !1,
              children: (0, a.jsx)(f.$, {
                type: "submit",
                color: "chatgptPrimary",
                size: "dialog",
                radius: "full",
                disabled: ep,
                disabledAppearance: "unchanged",
                children: q,
              }),
            })),
            (T[55] = ep),
            (T[56] = q),
            (T[57] = P))
          : (P = T[57]),
        T[58] !== C || T[59] !== I || T[60] !== P || T[61] !== c
          ? ((E = (0, a.jsxs)(es.R4, {
              as: "form",
              variant: "chatgpt",
              size: "viewport",
              className: "gap-5 bg-surface p-6 dark:bg-surface-tertiary",
              onSubmit: c,
              children: [o, C, I, P],
            })),
            (T[58] = C),
            (T[59] = I),
            (T[60] = P),
            (T[61] = c),
            (T[62] = E))
          : (E = T[62]),
        T[63] !== E || T[64] !== r
          ? (($ = (0, a.jsx)(et.lG, {
              open: !0,
              size: "feedback",
              variant: "form",
              showDialogClose: !1,
              contentProps: i,
              onOpenChange: r,
              children: E,
            })),
            (T[63] = E),
            (T[64] = r),
            (T[65] = $))
          : ($ = T[65]),
        $
      )
    }
    function er() {
      return !1
    }
    var ec = s("Jm5C"),
      eo = s("f4Vb")
    let ed = {
      card: { stiffness: 385, damping: 36, restDelta: 0.2, restSpeed: 2 },
      bubble: { stiffness: 204, damping: 28.6, restDelta: 0.1, restSpeed: 1 },
    }
    function eu(e) {
      let t,
        s,
        l,
        i,
        r = (0, n.c)(9),
        { kind: c, animate: o, className: u, children: p } = e,
        f = (0, d.useRef)(null),
        m = (0, d.useRef)(null)
      ;(r[0] !== o || r[1] !== c
        ? ((t = () => {
            let e,
              t = f.current
            if (!o || !t || !m.current) return
            let s = (0, ec.X)(0, ed[c]),
              a = (0, ec.X)(0, ed[c])
            ;(s.on("change", (e) => {
              ;((t.style.width = e + "px"), "card" === c && t.style.setProperty("--phone-card-width", t.style.width))
            }),
              a.on("change", (e) => {
                t.style.height = e + "px"
              }))
            let n = new ResizeObserver((t) => {
              let [n] = t,
                l = (0, eo.q)(n)
              ;(null == e
                ? (s.jump(l.width), a.jump(l.height))
                : (l.width !== e.width && s.set(l.width), l.height !== e.height && a.set(l.height)),
                (e = l))
            })
            return (
              n.observe(m.current, { box: "border-box" }),
              () => {
                ;(n.disconnect(),
                  s.destroy(),
                  a.destroy(),
                  t.style.removeProperty("width"),
                  t.style.removeProperty("height"),
                  t.style.removeProperty("--phone-card-width"))
              }
            )
          }),
          (s = [o, c]),
          (r[0] = o),
          (r[1] = c),
          (r[2] = t),
          (r[3] = s))
        : ((t = r[2]), (s = r[3])),
        (0, d.useLayoutEffect)(t, s))
      let h = `w-fit max-w-full overflow-hidden ${u}`
      return (
        r[4] !== p
          ? ((l = (0, a.jsx)("div", { ref: m, className: "w-max max-w-[100cqi]", children: p })),
            (r[4] = p),
            (r[5] = l))
          : (l = r[5]),
        r[6] !== h || r[7] !== l
          ? ((i = (0, a.jsx)("div", { ref: f, className: h, children: l })), (r[6] = h), (r[7] = l), (r[8] = i))
          : (i = r[8]),
        i
      )
    }
    var ep = s("EdPG"),
      ef = s("on57"),
      em = s("LhhH")
    function eh(e) {
      let t,
        s,
        l = (0, n.c)(5),
        { name: i, size: r } = e,
        c = `flex shrink-0 items-center justify-center rounded-full bg-surface font-normal text-secondary select-none dark:bg-surface-tertiary ${"sm" === r ? "size-6 text-xs" : "size-10 text-sm"}`
      return (
        l[0] !== i ? ((t = i?.trim() ? (0, ep.IM)(i) : (0, a.jsx)(h.MEe, {})), (l[0] = i), (l[1] = t)) : (t = l[1]),
        l[2] !== c || l[3] !== t
          ? ((s = (0, a.jsx)("span", { "aria-hidden": "true", className: c, children: t })),
            (l[2] = c),
            (l[3] = t),
            (l[4] = s))
          : (s = l[4]),
        s
      )
    }
    function eg(e) {
      let t,
        s,
        l,
        i,
        r,
        c = (0, n.c)(11)
      c[0] !== e
        ? (({ lines: t, live: s, ...l } = e), (c[0] = e), (c[1] = t), (c[2] = s), (c[3] = l))
        : ((t = c[1]), (s = c[2]), (l = c[3]))
      let [o] = (0, d.useState)(t),
        u = s ? o : t,
        p = s ? t.length - 1 : void 0
      if (c[4] !== t) {
        for (let [e, s] of ((i = []), t.entries())) {
          let t = i.at(-1)?.lines
          t?.[0].speaker === s.speaker ? t.push(s) : i.push({ start: e, lines: [s] })
        }
        ;((c[4] = t), (c[5] = i))
      } else i = c[5]
      return (
        c[6] !== i || c[7] !== p || c[8] !== u || c[9] !== l
          ? ((r = (0, a.jsx)(a.Fragment, {
              children: i.map((e) => {
                let { start: t, lines: s } = e
                return (0, a.jsx)(ex, { group: s, start: t, history: u, growingLine: p, ...l }, t)
              }),
            })),
            (c[6] = i),
            (c[7] = p),
            (c[8] = u),
            (c[9] = l),
            (c[10] = r))
          : (r = c[10]),
        r
      )
    }
    function ex(e) {
      let t,
        s,
        l,
        i,
        r,
        c,
        o,
        d = (0, n.c)(28),
        { group: u, history: f, start: m, growingLine: g, destination: x, name: b, agent: v } = e,
        [y] = u,
        j = "callee" === y.speaker,
        w = m >= f.length,
        _ = "ended" === y.event,
        k = `flex min-w-0 items-end gap-1 ${w ? H : ""} ${_ ? V : ""}`
      if (
        (d[0] !== v?.avatar || d[1] !== j || d[2] !== b
          ? ((t = j
              ? (0, a.jsx)(eh, { name: b, size: "sm" })
              : (v?.avatar ??
                (0, a.jsx)(em.e, { src: null, name: null, alt: "", size: "sm", fallbackIcon: (0, a.jsx)(h.ZDC, {}) }))),
            (d[0] = v?.avatar),
            (d[1] = j),
            (d[2] = b),
            (d[3] = t))
          : (t = d[3]),
        d[4] !== t
          ? ((s = (0, a.jsx)("span", { className: "size-6 shrink-0", "aria-hidden": "true", children: t })),
            (d[4] = t),
            (d[5] = s))
          : (s = d[5]),
        d[6] !== v?.name || d[7] !== j || d[8] !== x
          ? ((l = j
              ? x || (0, a.jsx)(p.A, { id: "phone.card.callee", defaultMessage: "Callee" })
              : (v?.name ?? (0, a.jsx)(p.A, { id: "phone.card.agent", defaultMessage: "Agent" }))),
            (d[6] = v?.name),
            (d[7] = j),
            (d[8] = x),
            (d[9] = l))
          : (l = d[9]),
        d[10] !== l
          ? ((i = (0, a.jsx)("p", { className: "ps-3 text-xs font-medium text-secondary", children: l })),
            (d[10] = l),
            (d[11] = i))
          : (i = d[11]),
        d[12] !== u || d[13] !== g || d[14] !== f || d[15] !== m)
      ) {
        let e
        ;(d[17] !== g || d[18] !== f || d[19] !== m
          ? ((e = (e, t) =>
              null != e.event
                ? (0, a.jsx)(
                    "p",
                    {
                      className: (0, ef.A)(
                        "w-fit rounded-full border border-default px-3 py-1.5 text-sm italic",
                        t > 0 && m + t >= f.length && H,
                        "ended" === e.event && V,
                      ),
                      children: (0, a.jsx)(p.A, {
                        id: "phone.card.agentEvent",
                        defaultMessage: "{event, select, keypad {Pressed {digits}} other {Ended the call}}",
                        values: { event: e.event, digits: e.text },
                      }),
                    },
                    t,
                  )
                : (0, a.jsx)(
                    eu,
                    {
                      kind: "bubble",
                      animate: m + t === g,
                      className: "rounded-2xl bg-surface dark:bg-surface-tertiary",
                      children: (0, a.jsx)("p", {
                        className: "px-3 py-2 text-sm leading-snug",
                        children: (0, a.jsx)(eb, { text: e.text, initialText: f[m + t]?.text ?? "" }),
                      }),
                    },
                    t,
                  )),
            (d[17] = g),
            (d[18] = f),
            (d[19] = m),
            (d[20] = e))
          : (e = d[20]),
          (r = u.map(e)),
          (d[12] = u),
          (d[13] = g),
          (d[14] = f),
          (d[15] = m),
          (d[16] = r))
      } else r = d[16]
      return (
        d[21] !== i || d[22] !== r
          ? ((c = (0, a.jsxs)("div", {
              className: "@container flex min-w-0 flex-1 flex-col items-start gap-1",
              children: [i, r],
            })),
            (d[21] = i),
            (d[22] = r),
            (d[23] = c))
          : (c = d[23]),
        d[24] !== k || d[25] !== s || d[26] !== c
          ? ((o = (0, a.jsxs)("div", { className: k, "data-dd-privacy": "mask", children: [s, c] })),
            (d[24] = k),
            (d[25] = s),
            (d[26] = c),
            (d[27] = o))
          : (o = d[27]),
        o
      )
    }
    function eb(e) {
      let t,
        s,
        l = (0, n.c)(8),
        { text: i, initialText: r } = e
      if (i === r || !i.startsWith(r)) {
        let e
        return (l[0] !== i ? ((e = (0, a.jsx)(a.Fragment, { children: i })), (l[0] = i), (l[1] = e)) : (e = l[1]), e)
      }
      return (
        l[2] !== r.length || l[3] !== i
          ? ((t = Array.from(i.slice(r.length).matchAll(/\S+|\s+/gu), ev)), (l[2] = r.length), (l[3] = i), (l[4] = t))
          : (t = l[4]),
        l[5] !== r || l[6] !== t
          ? ((s = (0, a.jsxs)(a.Fragment, { children: [r, t] })), (l[5] = r), (l[6] = t), (l[7] = s))
          : (s = l[7]),
        s
      )
    }
    function ev(e) {
      let { 0: t, index: s } = e
      return t.trim() ? (0, a.jsx)("span", { className: "wordArrival-q7ex9c", children: t }, s) : t
    }
    function ey(e) {
      let t,
        s,
        l,
        i,
        r = (0, n.c)(11),
        { animate: c, finished: o, visible: u, empty: p, label: f, children: m } = e,
        h = (0, d.useRef)(null),
        g = (0, d.useRef)(null),
        x = (0, d.useRef)(!o)
      ;(r[0] !== c || r[1] !== u
        ? ((t = () => {
            let e = h.current,
              t = g.current
            if (!u || !e || !t) return
            let s = () => Math.max(0, e.scrollHeight - e.clientHeight)
            x.current && (e.scrollTop = s())
            let a = e.scrollTop,
              n = (0, ec.X)(a, { stiffness: 50, damping: 14.15, restDelta: 0.5 })
            n.on("change", (t) => {
              ;((e.scrollTop = t), (a = e.scrollTop))
            })
            let l = () => {
                1 >= Math.abs(e.scrollTop - Math.min(a, s())) ||
                  ((a = e.scrollTop), (x.current = s() - a < 12), n.jump(a))
              },
              i = (t) => {
                t.deltaY < 0 && e.scrollTop > 0
                  ? ((x.current = !1), n.jump(e.scrollTop))
                  : t.deltaY > 0 && s() - e.scrollTop < 12 && (x.current = !0)
              },
              r = new ResizeObserver(() => {
                x.current && (c ? n.set(s()) : n.jump(s()))
              })
            return (
              r.observe(t),
              r.observe(e),
              e.addEventListener("scroll", l, { passive: !0 }),
              e.addEventListener("wheel", i, { passive: !0 }),
              () => {
                ;(r.disconnect(), n.destroy(), e.removeEventListener("scroll", l), e.removeEventListener("wheel", i))
              }
            )
          }),
          (s = [c, u]),
          (r[0] = c),
          (r[1] = u),
          (r[2] = t),
          (r[3] = s))
        : ((t = r[2]), (s = r[3])),
        (0, d.useLayoutEffect)(t, s))
      let b = `vertical-scroll-fade-mask overflow-auto overscroll-contain wrap-anywhere whitespace-pre-wrap [overflow-anchor:none] ${o ? "max-h-80" : "max-h-65"}`
      return (
        r[4] !== m
          ? ((l = (0, a.jsx)("div", { ref: g, className: "flex flex-col gap-5 p-4", children: m })),
            (r[4] = m),
            (r[5] = l))
          : (l = r[5]),
        r[6] !== p || r[7] !== f || r[8] !== b || r[9] !== l
          ? ((i = (0, a.jsx)("div", {
              ref: h,
              className: b,
              hidden: p,
              role: "log",
              "aria-live": "polite",
              "aria-label": f,
              children: l,
            })),
            (r[6] = p),
            (r[7] = f),
            (r[8] = b),
            (r[9] = l),
            (r[10] = i))
          : (i = r[10]),
        i
      )
    }
    let ej = (0, a.jsx)("span", {
      className: "dots-TpORdG",
      children: [0, 1, 2, 3].map((e) => (0, a.jsx)("span", { className: "dot-IsV9sb" }, e)),
    })
    function ew(e) {
      let t,
        s,
        l,
        i = (0, n.c)(10),
        c = (0, d.useRef)(null),
        u = (0, r.W)(c),
        p = (0, x.I)(),
        f = (0, o.Ul)(!!u && g.s),
        m = f && !p,
        h = `@container w-114 max-w-full min-w-0 ${m ? "motion-tn9DUM" : ""}`
      return (
        i[0] !== m || i[1] !== e || i[2] !== f
          ? ((t = (0, a.jsx)(e_, { ...e, animate: m, visible: f })), (i[0] = m), (i[1] = e), (i[2] = f), (i[3] = t))
          : (t = i[3]),
        i[4] !== m || i[5] !== t
          ? ((s = (0, a.jsx)(eu, {
              kind: "card",
              animate: m,
              className: "rounded-2xl bg-(--color-background-activity-soft)",
              children: t,
            })),
            (i[4] = m),
            (i[5] = t),
            (i[6] = s))
          : (s = i[6]),
        i[7] !== h || i[8] !== s
          ? ((l = (0, a.jsx)("div", { ref: c, className: h, children: s })), (i[7] = h), (i[8] = s), (i[9] = l))
          : (l = i[9]),
        l
      )
    }
    function e_(e) {
      let t,
        s,
        r,
        g,
        x,
        v,
        y,
        j,
        w,
        _,
        k,
        N,
        A,
        S,
        M,
        C,
        I,
        q,
        P,
        E,
        T,
        z,
        O,
        L,
        U,
        R,
        H,
        V,
        X,
        G,
        W,
        J = (0, n.c)(153),
        { animate: K, visible: Z, agent: Q, call: ee, content: et } = e,
        es = (0, u.A)()
      J[0] !== ee.destination_number
        ? ((t = (0, c.l)(ee.destination_number)?.formatInternational() ?? ee.destination_number),
          (J[0] = ee.destination_number),
          (J[1] = t))
        : (t = J[1])
      let ea = t,
        en = ee.destination_name ?? ea
      J[2] !== ee.call_id || J[3] !== et.access.key
        ? ((s = { accessKey: et.access.key, callId: ee.call_id }),
          (J[2] = ee.call_id),
          (J[3] = et.access.key),
          (J[4] = s))
        : (s = J[4])
      let el = (0, o.uO)(Y, s),
        er = (0, o.Ul)(el.view$),
        ec = (0, o.Ul)(el.error$),
        eo = (0, o.Ul)(el.listening$),
        ed = (0, o.Ul)(el.observerStatus$),
        eu = "live" === ed,
        ep = (0, o.Ul)(el.transcriptStatus$),
        ef = (0, o.Ul)(el.confirmation$),
        em = "awaiting_owner_initiation" === er.status,
        ex = "owner_initiation_expired" === er.status || "expired" === er.status,
        eb = (0, o.Ul)(el.ending$),
        ev = (0, o.Ul)(el.canEnd$),
        ew =
          !ex &&
          ("disconnected" !== ed ||
            er.lines.length > 0 ||
            (0, b.E)(ep, "ready", "partial") ||
            ("collecting" === ep && "connection" !== ec)),
        e_ = ew || "loading" === ep,
        ek = !0 === (0, o.Ul)(el.expanded$) && ew
      J[5] !== er.status ? ((r = $(er.status)), (J[5] = er.status), (J[6] = r)) : (r = J[6])
      let eN = r,
        eA = "loading" === ep && 0 === er.sequence && !eN,
        [eS, eM] = (0, d.useState)("closed"),
        eC = (0, d.useId)(),
        eI = (0, d.useId)(),
        eq = (0, d.useRef)(null)
      J[7] !== ee || J[8] !== et || J[9] !== el
        ? ((g = () => {
            el.start(et, ee)
          }),
          (J[7] = ee),
          (J[8] = et),
          (J[9] = el),
          (J[10] = g))
        : (g = J[10])
      let eP = (0, d.useEffectEvent)(g)
      ;(J[11] !== eP
        ? ((x = () => {
            eP()
          }),
          (J[11] = eP),
          (J[12] = x))
        : (x = J[12]),
        J[13] !== et || J[14] !== el ? ((v = [el, et]), (J[13] = et), (J[14] = el), (J[15] = v)) : (v = J[15]),
        (0, d.useEffect)(x, v),
        J[16] !== es
          ? ((y = es.formatMessage({ id: "phone.card.rate", defaultMessage: "Rate Call" })), (J[16] = es), (J[17] = y))
          : (y = J[17]))
      let eE = y,
        e$ = es.formatMessage(
          {
            id: "phone.card.transcript",
            defaultMessage: "{expanded, select, true {Hide transcript} other {Show transcript}}",
          },
          { expanded: ek },
        ),
        eT = er.status
      ;(ex
        ? (eT = "expired")
        : "cancelled" === eT
          ? (eT = "ended")
          : eN ||
            em ||
            (eb
              ? (eT = "ending")
              : "connection" !== ec && (ev || "failed" !== ep)
                ? "connecting" === ed
                  ? (eT = "connecting")
                  : eA && (eT = "loading")
                : (eT = "unavailable")),
        J[18] !== ee.connection ||
        J[19] !== ed ||
        J[20] !== er.lines ||
        J[21] !== er.status ||
        J[22] !== eT ||
        J[23] !== ep
          ? ((j =
              null != ee.connection &&
              0 === er.lines.length &&
              "active" !== er.status &&
              ["accepted", "connecting", "ringing"].includes(eT) &&
              ("disconnected" !== ed || "failed" !== ep)),
            (J[18] = ee.connection),
            (J[19] = ed),
            (J[20] = er.lines),
            (J[21] = er.status),
            (J[22] = eT),
            (J[23] = ep),
            (J[24] = j))
          : (j = J[24]))
      let ez = j,
        eO = "disconnected" === ed && !ez
      if (
        (eO && ("ready" !== ep ? (w = ep) : er.lines.length || (w = "empty")),
        er.truncated && (eu || "ready" === ep) && (w = eu ? "truncated" : "partial"),
        em)
      ) {
        let e, t, s, n, l, r, c, o, d, u
        ;(J[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)("span", {
              className:
                "flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface dark:bg-surface-tertiary",
              children: (0, a.jsx)(m.I, { asset: i.a, className: "text-green" }),
            })),
            (J[25] = e))
          : (e = J[25]),
          J[26] !== ea
            ? ((t = (0, a.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [
                  e,
                  (0, a.jsx)("span", {
                    className: "min-w-0 text-sm font-semibold wrap-anywhere",
                    "data-dd-privacy": "mask",
                    children: ea,
                  }),
                ],
              })),
              (J[26] = ea),
              (J[27] = t))
            : (t = J[27]),
          J[28] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, a.jsx)(p.A, {
                id: "phone.card.ownerConfirmation",
                defaultMessage:
                  "By placing this call, you confirm the recipient agreed to receive an AI voice call on your behalf",
              })),
              (J[28] = s))
            : (s = J[28]),
          J[29] !== eI
            ? ((n = (0, a.jsx)("p", { id: eI, className: "max-w-64 text-xs text-secondary", children: s })),
              (J[29] = eI),
              (J[30] = n))
            : (n = J[30]))
        let h = "idle" !== ef || !ee.connection
        return (
          J[31] !== el ? ((l = () => void el.confirm()), (J[31] = el), (J[32] = l)) : (l = J[32]),
          J[33] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, a.jsx)(p.A, { id: "phone.card.placeCall", defaultMessage: "Place call" })), (J[33] = r))
            : (r = J[33]),
          J[34] !== eI || J[35] !== h || J[36] !== l
            ? ((c = (0, a.jsx)(f.$, {
                type: "button",
                color: "secondary",
                size: "actionSm",
                className: "w-full",
                "aria-describedby": eI,
                disabled: h,
                onClick: l,
                children: r,
              })),
              (J[34] = eI),
              (J[35] = h),
              (J[36] = l),
              (J[37] = c))
            : (c = J[37]),
          J[38] !== ee.connection
            ? ((o =
                !ee.connection &&
                (0, a.jsx)("p", {
                  className: "text-xs text-secondary",
                  role: "status",
                  children: (0, a.jsx)(p.A, {
                    id: "phone.card.confirmationUnavailable",
                    defaultMessage: "Confirmation unavailable",
                  }),
                })),
              (J[38] = ee.connection),
              (J[39] = o))
            : (o = J[39]),
          J[40] !== ef || J[41] !== el
            ? ((d =
                "uncertain" === ef &&
                (0, a.jsxs)("div", {
                  role: "status",
                  className: "max-w-64 space-y-2 text-xs text-secondary",
                  children: [
                    (0, a.jsx)(p.A, {
                      id: "phone.card.confirmationUnknown",
                      defaultMessage: "The call may have started. Check its status before placing another call.",
                    }),
                    (0, a.jsx)(f.$, {
                      type: "button",
                      color: "secondary",
                      size: "actionSm",
                      onClick: () => el.retryUpdates(),
                      children: (0, a.jsx)(p.A, { id: "phone.card.refreshStatus", defaultMessage: "Check status" }),
                    }),
                  ],
                })),
              (J[40] = ef),
              (J[41] = el),
              (J[42] = d))
            : (d = J[42]),
          J[43] !== t || J[44] !== n || J[45] !== c || J[46] !== o || J[47] !== d
            ? ((u = (0, a.jsxs)("section", {
                className: "w-fit max-w-full space-y-2 rounded-2xl bg-(--color-background-activity-soft) p-3",
                children: [t, n, c, o, d],
              })),
              (J[43] = t),
              (J[44] = n),
              (J[45] = c),
              (J[46] = o),
              (J[47] = d),
              (J[48] = u))
            : (u = J[48]),
          u
        )
      }
      J[49] !== ek || J[50] !== el
        ? ((_ = function () {
            el.setExpanded(!ek)
          }),
          (J[49] = ek),
          (J[50] = el),
          (J[51] = _))
        : (_ = J[51])
      let eL = _
      J[52] === Symbol.for("react.memo_cache_sentinel")
        ? ((k = (0, a.jsx)(p.A, { id: "phone.card.retry", defaultMessage: "Try again" })), (J[52] = k))
        : (k = J[52])
      let eU = k
      J[53] !== ee.connection || J[54] !== ev || J[55] !== eb || J[56] !== ek || J[57] !== eN || J[58] !== el
        ? ((N =
            null != ee.connection &&
            (0, a.jsxs)(f.$, {
              color: "imageSurface",
              radius: "large",
              unstyled: ek,
              className: ek
                ? "min-h-7 shrink-0 justify-center gap-1 rounded-lg border border-transparent bg-danger-solid-active px-2.5 py-0 text-xs leading-4 font-medium text-danger-solid not-disabled:not-aria-disabled:hover:brightness-90 pointer-coarse:min-h-10"
                : "min-h-8 justify-center compactEnd-hLUaPE",
              disabled: eN || eb || !ev,
              onClick: () => void el.end(),
              children: [
                ek && (0, a.jsx)(h.mCZ, {}),
                (0, a.jsx)("span", {
                  className: ek ? void 0 : "text-danger",
                  children: (0, a.jsx)(p.A, { id: "phone.card.end", defaultMessage: "End call" }),
                }),
              ],
            })),
          (J[53] = ee.connection),
          (J[54] = ev),
          (J[55] = eb),
          (J[56] = ek),
          (J[57] = eN),
          (J[58] = el),
          (J[59] = N))
        : (N = J[59])
      let eR = N,
        eY = eu && K,
        eD = `max-w-[100cqi] min-w-0 text-default ${ek ? "w-114" : "w-58.5"}`
      J[60] !== es
        ? ((A = es.formatMessage({ id: "phone.card.label", defaultMessage: "Phone call" })), (J[60] = es), (J[61] = A))
        : (A = J[61])
      let eF = ek ? eC : void 0,
        eH = !ew,
        eV = ew ? ek : void 0,
        eB = ew ? e$ : void 0
      ;(J[62] !== ex || J[63] !== eN
        ? ((S = (0, a.jsx)("span", {
            className:
              "flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface dark:bg-surface-tertiary",
            children:
              eN && !ex
                ? (0, a.jsx)(h.mCZ, { className: `text-secondary ${F}` })
                : (0, a.jsx)(m.I, { asset: i.a, className: ex ? "text-tertiary" : "text-green" }),
          })),
          (J[62] = ex),
          (J[63] = eN),
          (J[64] = S))
        : (S = J[64]),
        J[65] !== en
          ? ((M = en || (0, a.jsx)(p.A, { id: "phone.card.unknownDestination", defaultMessage: "Phone call" })),
            (J[65] = en),
            (J[66] = M))
          : (M = J[66]),
        J[67] !== M
          ? ((C = (0, a.jsx)("span", {
              className: "block text-sm font-semibold wrap-anywhere",
              "data-dd-privacy": "mask",
              children: M,
            })),
            (J[67] = M),
            (J[68] = C))
          : (C = J[68]))
      let eX = "active" === eT,
        eG = ez && K ? "loading-shimmer-pure-text" : void 0
      return (
        J[69] !== eT
          ? ((I = (0, a.jsx)(p.A, {
              id: "phone.card.lifecycle",
              defaultMessage:
                "{status, select, loading {Checking call status\u2026} expired {Call request expired} accepted {Placing call} connecting {Connecting to call\u2026} unavailable {Error connecting to call} ringing {Ringing\u2026} active {Call in progress} ending {Ending call\u2026} failed {Call failed} timed_out {Call timed out} other {Call ended}}",
              values: { status: eT },
            })),
            (J[69] = eT),
            (J[70] = I))
          : (I = J[70]),
        J[71] !== eG || J[72] !== I
          ? ((q = (0, a.jsx)("span", { className: eG, children: I })), (J[71] = eG), (J[72] = I), (J[73] = q))
          : (q = J[73]),
        J[74] !== eT || J[75] !== q
          ? ((P = (0, a.jsx)("span", {
              role: "status",
              children: (0, a.jsx)("span", { className: F, children: q }, eT),
            })),
            (J[74] = eT),
            (J[75] = q),
            (J[76] = P))
          : (P = J[76]),
        J[77] !== eN || J[78] !== er
          ? ((E = (0, a.jsx)(B, { state: er, finished: eN }, er.serverOffset)), (J[77] = eN), (J[78] = er), (J[79] = E))
          : (E = J[79]),
        J[80] !== eX || J[81] !== P || J[82] !== E
          ? ((T = (0, a.jsxs)("span", {
              className: "flex flex-wrap items-baseline gap-x-1 text-xs text-secondary data-[active=true]:text-success",
              "data-active": eX,
              children: [P, E],
            })),
            (J[80] = eX),
            (J[81] = P),
            (J[82] = E),
            (J[83] = T))
          : (T = J[83]),
        J[84] !== C || J[85] !== T
          ? ((z = (0, a.jsxs)("span", { className: "min-w-0 flex-1", children: [C, T] })),
            (J[84] = C),
            (J[85] = T),
            (J[86] = z))
          : (z = J[86]),
        J[87] !== eF || J[88] !== eH || J[89] !== eV || J[90] !== eB || J[91] !== S || J[92] !== z || J[93] !== eL
          ? ((O = (0, a.jsxs)("button", {
              type: "button",
              className:
                "flex min-w-0 flex-1 items-center gap-2 rounded-2xl p-2 text-start focus-visible:-outline-offset-2 enabled:cursor-interaction",
              ref: eq,
              "aria-controls": eF,
              disabled: eH,
              "aria-expanded": eV,
              title: eB,
              onClick: eL,
              children: [S, z],
            })),
            (J[87] = eF),
            (J[88] = eH),
            (J[89] = eV),
            (J[90] = eB),
            (J[91] = S),
            (J[92] = z),
            (J[93] = eL),
            (J[94] = O))
          : (O = J[94]),
        J[95] !== ek || J[96] !== eN || J[97] !== eE || J[98] !== eM
          ? ((L =
              eN &&
              ek &&
              (0, a.jsx)(f.$, {
                color: "ghostSecondary",
                size: "iconCircle",
                className: `me-2 ${F}`,
                "aria-label": eE,
                title: eE,
                "aria-haspopup": "dialog",
                onClick: () => eM("open"),
                children: (0, a.jsx)(h.Mfm, {}),
              })),
            (J[95] = ek),
            (J[96] = eN),
            (J[97] = eE),
            (J[98] = eM),
            (J[99] = L))
          : (L = J[99]),
        J[100] !== O || J[101] !== L
          ? ((U = (0, a.jsxs)("header", { className: `flex items-center ${D}`, children: [O, L] })),
            (J[100] = O),
            (J[101] = L),
            (J[102] = U))
          : (U = J[102]),
        J[103] !== ew ||
        J[104] !== eR ||
        J[105] !== ek ||
        J[106] !== ex ||
        J[107] !== eN ||
        J[108] !== el ||
        J[109] !== e_ ||
        J[110] !== eL ||
        J[111] !== ep
          ? ((R =
              !ek &&
              !ex &&
              (0, a.jsxs)("div", {
                className: "flex flex-col gap-2 px-2 pt-0.5 pb-2",
                children: [
                  (0, a.jsx)(f.$, {
                    color: "imageSurface",
                    size: "default",
                    radius: "large",
                    className: "min-h-8 justify-center",
                    disabled: !ew && "loading" === ep,
                    "aria-expanded": !ew && void 0,
                    onClick: () => {
                      ew ? (eq.current?.focus({ preventScroll: !0 }), eL()) : el.retryUpdates()
                    },
                    children: e_
                      ? (0, a.jsx)(p.A, { id: "phone.card.viewConversation", defaultMessage: "View conversation" })
                      : eU,
                  }),
                  e_ && !eN && eR,
                ],
              })),
            (J[103] = ew),
            (J[104] = eR),
            (J[105] = ek),
            (J[106] = ex),
            (J[107] = eN),
            (J[108] = el),
            (J[109] = e_),
            (J[110] = eL),
            (J[111] = ep),
            (J[112] = R))
          : (R = J[112]),
        J[113] !== Q ||
        J[114] !== K ||
        J[115] !== ee.destination_name ||
        J[116] !== en ||
        J[117] !== eR ||
        J[118] !== ek ||
        J[119] !== eN ||
        J[120] !== es ||
        J[121] !== eo ||
        J[122] !== w ||
        J[123] !== eu ||
        J[124] !== el ||
        J[125] !== ez ||
        J[126] !== eY ||
        J[127] !== eO ||
        J[128] !== er.lines ||
        J[129] !== er.snapshotSequence ||
        J[130] !== eC ||
        J[131] !== ep ||
        J[132] !== Z
          ? ((H =
              ek &&
              (0, a.jsxs)("div", {
                id: eC,
                className: "disclosure-POSBtE",
                children: [
                  (0, a.jsxs)("div", {
                    className: "relative border-t border-subtle",
                    children: [
                      (0, a.jsxs)("div", {
                        "aria-hidden": "true",
                        "data-dd-privacy": "mask",
                        "data-placing": ez,
                        className: "dialing-ODnp6n",
                        children: [
                          (0, a.jsx)("span", {
                            className: "flex size-10 items-center justify-center",
                            children: Q?.avatar ?? (0, a.jsx)(h.CHX, {}),
                          }),
                          (0, a.jsxs)("span", {
                            className: "flex items-center gap-1",
                            children: [
                              ej,
                              (0, a.jsx)(m.I, { asset: l.H, className: "shrink-0 text-green handset-VbmydH" }),
                              ej,
                            ],
                          }),
                          (0, a.jsx)(eh, { name: ee.destination_name, size: "row" }),
                        ],
                      }),
                      0 === er.lines.length && !w && (0, a.jsx)("div", { className: "h-26" }),
                      (0, a.jsx)(ey, {
                        empty: 0 === er.lines.length,
                        finished: eN,
                        visible: Z,
                        animate: K,
                        label: es.formatMessage({ id: "phone.card.log", defaultMessage: "Call transcript" }),
                        children: (0, a.jsx)(
                          eg,
                          { live: eY, lines: er.lines, destination: en, name: ee.destination_name, agent: Q },
                          `${er.snapshotSequence ?? 0}-${eY}`,
                        ),
                      }),
                      w &&
                        (0, a.jsx)("p", {
                          className: "px-4 py-2 text-xs text-secondary",
                          role: "status",
                          children: (0, a.jsx)(p.A, {
                            id: "phone.card.transcriptStatus",
                            defaultMessage:
                              "{notice, select, loading {Loading transcript\u2026} failed {Could not load transcript. Try again} unavailable {Transcript unavailable} partial {Transcript is incomplete.} truncated {Earlier transcript is unavailable.} collecting {Transcript is still being collected. Live updates are unavailable.} other {No speech was captured.}}",
                            values: { notice: w },
                          }),
                        }),
                      eO &&
                        "loading" !== ep &&
                        (!eN || ["failed", "collecting", "unavailable"].includes(ep)) &&
                        (0, a.jsx)(f.$, {
                          type: "button",
                          color: "secondary",
                          size: "actionSm",
                          className: "mx-4 mb-3 self-start",
                          onClick: () => el.retryUpdates(),
                          children: eU,
                        }),
                    ],
                  }),
                  (0, a.jsx)("div", {
                    className: `sticky bottom-0 ${D} controls-LsnBRL`,
                    "aria-hidden": eN,
                    inert: eN,
                    children: (0, a.jsx)("div", {
                      className: "min-h-0 overflow-hidden",
                      children: (0, a.jsxs)("footer", {
                        className:
                          "flex items-center justify-between gap-2 border-t border-subtle bg-(--color-background-activity-soft) p-2",
                        children: [
                          (0, a.jsx)(f.$, {
                            color: eo ? "primary" : "imageSurface",
                            size: "actionSm",
                            radius: "large",
                            className: "min-w-27",
                            "aria-pressed": eo,
                            disabled: !eu,
                            onClick: () => void el.toggleAudio(),
                            children: (0, a.jsx)(p.A, {
                              id: "phone.card.listen",
                              defaultMessage: "{listening, select, true {Stop listening} other {Listen in}}",
                              values: { listening: eo },
                            }),
                          }),
                          eR,
                        ],
                      }),
                    }),
                  }),
                ],
              })),
            (J[113] = Q),
            (J[114] = K),
            (J[115] = ee.destination_name),
            (J[116] = en),
            (J[117] = eR),
            (J[118] = ek),
            (J[119] = eN),
            (J[120] = es),
            (J[121] = eo),
            (J[122] = w),
            (J[123] = eu),
            (J[124] = el),
            (J[125] = ez),
            (J[126] = eY),
            (J[127] = eO),
            (J[128] = er.lines),
            (J[129] = er.snapshotSequence),
            (J[130] = eC),
            (J[131] = ep),
            (J[132] = Z),
            (J[133] = H))
          : (H = J[133]),
        J[134] !== ec || J[135] !== er.status
          ? ((V =
              "connection" !== ec &&
              (ec || "failed" === er.status) &&
              (0, a.jsx)("p", {
                className: "px-4 pb-3 text-xs text-danger",
                role: "alert",
                children: (0, a.jsx)(p.A, {
                  id: "phone.card.error",
                  defaultMessage:
                    "{error, select, audio {Could not play call audio. Try turning the speaker on again.} persistence {Could not save the transcript view.} cancel {Cancellation was not confirmed. The call may still be active.} other {The call failed.}}",
                  values: { error: ec ?? "failed" },
                }),
              })),
            (J[134] = ec),
            (J[135] = er.status),
            (J[136] = V))
          : (V = J[136]),
        J[137] !== eS || J[138] !== el || J[139] !== eM
          ? ((X = "open" === eS && (0, a.jsx)(ei, { onClose: eM, onSubmit: (e) => el.submitFeedback(e) })),
            (J[137] = eS),
            (J[138] = el),
            (J[139] = eM),
            (J[140] = X))
          : (X = J[140]),
        J[141] !== eS
          ? ((G =
              "submitted" === eS &&
              (0, a.jsx)("p", {
                role: "status",
                className: "px-4 pb-3 text-xs text-secondary",
                children: (0, a.jsx)(p.A, { id: "phone.feedback.thanks", defaultMessage: "Thanks for your feedback" }),
              })),
            (J[141] = eS),
            (J[142] = G))
          : (G = J[142]),
        J[143] !== ek ||
        J[144] !== eD ||
        J[145] !== A ||
        J[146] !== U ||
        J[147] !== R ||
        J[148] !== H ||
        J[149] !== V ||
        J[150] !== X ||
        J[151] !== G
          ? ((W = (0, a.jsxs)("section", {
              className: eD,
              "data-expanded": ek,
              "aria-label": A,
              children: [U, R, H, V, X, G],
            })),
            (J[143] = ek),
            (J[144] = eD),
            (J[145] = A),
            (J[146] = U),
            (J[147] = R),
            (J[148] = H),
            (J[149] = V),
            (J[150] = X),
            (J[151] = G),
            (J[152] = W))
          : (W = J[152]),
        W
      )
    }
  },
}
//# sourceMappingURL=847618.2599704c09.js.map
