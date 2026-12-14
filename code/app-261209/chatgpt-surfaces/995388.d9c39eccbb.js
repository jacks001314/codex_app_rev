export const __rspack_esm_ids = [995388]
export const __webpack_modules__ = {
  iy6j(e, t, r) {
    function n(e, t) {
      return (
        t.throwIfAborted(),
        new Promise((r, n) => {
          let a = setTimeout(() => {
              ;(t.removeEventListener("abort", i), r())
            }, e),
            i = () => {
              ;(clearTimeout(a), n(t.reason))
            }
          t.addEventListener("abort", i, { once: !0 })
        })
      )
    }
    function a(e) {
      if (!/^[\da-f]{8}-[\da-f]{4}-7[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.test(e))
        throw Error("Record requires a UUIDv7 meeting session")
      return e.toLowerCase()
    }
    async function i(e, t, r = !1) {
      for (let a = 1; ; a++) {
        t.throwIfAborted()
        let i = await e(),
          o = i.headers.get("Retry-After") ?? (r ? "1" : "")
        if (503 !== i.status || i.redirected || a >= 4 || !/^\d+$/.test(o) || Number(o) > 10) return i
        await n(1e3 * Number(o), t)
      }
    }
    async function o(e, t, r) {
      let n = a(e.sessionId),
        o = `/record/local-meetings/${n}/end`,
        s = await i(() => t(o, void 0, r), r)
      if (
        null == e.meetingId &&
        !s.redirected &&
        404 === s.status &&
        (e.startRejected || s.headers.get("X-Record-Local-Start-Fenced") === n)
      ) {
        let e = await s.json().catch(() => null)
        if (e?.detail === "Local meeting not found") return
      }
      let l = 202 === s.status && null != e.meetingId,
        d = s.headers.get("X-Record-Local-Meeting-ID")
      if (
        (204 !== s.status && !l) ||
        s.redirected ||
        !d ||
        d.includes(",") ||
        (void 0 !== e.meetingId && d !== e.meetingId)
      )
        throw Error("Record End is unconfirmed")
      return d
    }
    r.d(
      t,
      {},
      {
        Cu: o,
        DM: i,
        YO: function (e, t, r, n, s) {
          let l, d
          if (!0 !== t.consent) throw Error("Record requires explicit meeting consent")
          let c = { ...t },
            u = "/record/local-meetings",
            g = a(e),
            f = `${u}/${g}`,
            p = !1,
            h = { sessionId: g },
            m = !1,
            v = !1
          function w(e, t, r) {
            try {
              s?.(e, t, r)
            } catch {}
            throw t
          }
          async function b(e) {
            try {
              await n?.(h)
            } catch (t) {
              w(e, t)
            }
          }
          function y(e, t, n) {
            return i(
              () => {
                if (m) throw Error("Meeting End was requested")
                return (e === u && (p = !0), r(e, t, n))
              },
              n,
              e !== u,
            ).catch((t) => w(e === u ? "start_request" : "attach_request", t))
          }
          return {
            async start(e, t) {
              ;(t.throwIfAborted(),
                (m || e.client_session_id.toLowerCase() !== g || (void 0 !== l && l !== e.offer_sdp)) &&
                  w("start_offer_validation", Error("Record Start requires the original meeting offer")),
                d || (h = { sessionId: g }),
                (l = e.offer_sdp),
                await b("journal_before_start"))
              let r = await y(u, { ...c, client_session_id: g, offer_sdp: l }, t)
              ;(200 !== r.status || r.redirected) &&
                (m ||
                  d ||
                  r.redirected ||
                  !(r.status >= 400) ||
                  !(r.status < 500) ||
                  408 === r.status ||
                  ((h = { sessionId: g, startRejected: !0 }), await b("journal_start_rejected")),
                w("start_response", Error(`Record did not admit the meeting (HTTP ${r.status})`), {
                  httpStatus: r.status,
                }))
              let n = await r.json().catch((e) => w("start_response_json", e, { httpStatus: r.status }))
              t.throwIfAborted()
              let a =
                "string" != typeof n?.session_id || n.session_id.toLowerCase() !== g
                  ? "session_id"
                  : ["meeting_id", "call_id", "answer_sdp"].find(
                      (e) => "string" != typeof n[e] || !n[e] || (void 0 !== d && d[e] !== n[e]),
                    )
              return (
                (m || void 0 !== a) &&
                  w("start_receipt_validation", Error("Record did not return the original meeting receipt"), {
                    field: a,
                    httpStatus: r.status,
                  }),
                (d = {
                  session_id: g,
                  meeting_id: n.meeting_id,
                  ...("string" == typeof n.note_id && n.note_id ? { note_id: n.note_id } : {}),
                  ...("string" == typeof n.page_id && n.page_id ? { page_id: n.page_id } : {}),
                  call_id: n.call_id,
                  answer_sdp: n.answer_sdp,
                }),
                (h = { sessionId: g, meetingId: d.meeting_id }),
                await b("journal_after_start"),
                t.throwIfAborted(),
                { ...d }
              )
            },
            async attach(e) {
              ;(!d || m) && w("attach_request", Error("Record Attach requires an active meeting receipt"))
              let t = await y(`${f}/attach`, void 0, e)
              ;(m || 204 !== t.status || t.redirected) &&
                w("attach_response", Error("Record Attach is unconfirmed"), { httpStatus: t.status })
            },
            async end(e) {
              if (((m = !0), v || !p)) return
              let t = await o(h, r, e)
              return ((v = !0), t)
            },
          }
        },
        h$: n,
      },
    )
  },
  l6Li(e, t, r) {
    r.d(
      t,
      {},
      {
        g_: function (e, t) {
          return e instanceof CustomEvent && e.detail?.accountId === t.accountId && e.detail?.userId === t.userId
        },
        x2: "codex-meeting-backup-ready",
        yk: "codex-meeting-backup-delivered",
      },
    )
  },
  K3Fz(e, t, r) {
    var n = r("RqCy"),
      a = r("kjzf"),
      i = r("fo2r"),
      o = r("SPnB"),
      s = r("GaA7"),
      l = r("OWtl"),
      d = r("jMec"),
      c = r("otBo")
    let u = (0, i.RD)(l.u, ({ get: e }) => {
        let t = e(d.L),
          r = s.appServices?.recordMeetingAudio
        return {
          queryKey: ["codex-local-recording-owner"],
          queryFn: r ? () => r.getLocalRecordingOwner() : a.hT,
          networkMode: "always",
          staleTime: 1 / 0,
          refetchInterval: ({ state: e }) =>
            !!t?.accountId &&
            !!t.userId &&
            ("error" === e.status || e.data?.accountId !== t.accountId || e.data?.userId !== t.userId) &&
            3e4,
          gcTime: 0,
          retry: !1,
        }
      }),
      g = (0, n.Ee)(l.u, (e, { get: t }) =>
        e.derived$(null, () => {
          let e = t(d.L)
          if (!s.appServices?.recordMeetingAudio || e?.hasEvaluations !== !0 || "chatgpt" !== e.authMethod) return null
          let { data: r, isError: n } = t(u),
            a = t(o.chatGptAuthenticatedAccountId$),
            i = t(o.o8)
          return n ||
            !r ||
            r.accountId !== e.accountId ||
            r.userId !== e.userId ||
            (null != a && r.accountId !== a) ||
            (null != i && r.userId !== i)
            ? null
            : r
        }),
      ),
      f = (0, i.un)(l.u, ({ get: e }) => {
        let t = e(d.L)
        return e(c.v) && t?.hasEvaluations === !0 && t.executionValues.meetingAudioBackupEnabled ? e(g) : null
      })
    r.d(t, {}, { I: f, p: g })
  },
  VqK4(e, t, r) {
    var n = r("alUj"),
      a = r("niyd"),
      i = r("JyQW"),
      o = r("AApV"),
      s = r("ygO2")
    r.d(
      t,
      {},
      {
        q: function (e) {
          let t,
            r,
            l,
            d,
            c,
            u,
            g = (0, a.c)(15)
          g[0] !== e ? (({ help: t, ...r } = e), (g[0] = e), (g[1] = t), (g[2] = r)) : ((t = g[1]), (r = g[2]))
          let f = (0, o.useId)(),
            p = r["aria-describedby"] ?? (null == t ? void 0 : f)
          return (
            g[3] !== r || g[4] !== p
              ? ((l = (0, n.jsx)(s.$, { ...r, "aria-describedby": p })), (g[3] = r), (g[4] = p), (g[5] = l))
              : (l = g[5]),
            g[6] !== f || g[7] !== t
              ? ((d = null != t && (0, n.jsx)("span", { hidden: !0, id: f, children: t })),
                (g[6] = f),
                (g[7] = t),
                (g[8] = d))
              : (d = g[8]),
            g[9] !== l || g[10] !== d
              ? ((c = (0, n.jsxs)("span", { className: "inline-flex max-w-full min-w-0", children: [l, d] })),
                (g[9] = l),
                (g[10] = d),
                (g[11] = c))
              : (c = g[11]),
            g[12] !== t || g[13] !== c
              ? ((u = (0, n.jsx)(i.m, { content: t, children: c })), (g[12] = t), (g[13] = c), (g[14] = u))
              : (u = g[14]),
            u
          )
        },
      },
    )
  },
  EuKM(e, t, r) {
    var n = r("kjzf"),
      a = r("fo2r"),
      i = r("meUz"),
      o = r("RU3e"),
      s = r("SPnB"),
      l = r("Kwur"),
      d = r("LCGF"),
      c = r("w5lF"),
      u = r("OWtl"),
      g = r("eShZ"),
      f = r("lQAr"),
      p = r("FnNI")
    let h = (0, a.bD)(u.u, (e) => 0)
    function m(e) {
      return (
        (e?.dotLocalEnabled === !0 || e?.dotHostedEnabled === !0) &&
        !1 === e.localRecordingDisabled &&
        (!0 === e.featureEnabled || !1 === e.configuredFeatureEnabled)
      )
    }
    let v = (0, a.vU)(u.u, (e, { get: t }) => {
        let r = t(f.jK).data,
          n = _(t, e) && m(r)
        return {
          queryKey: ["dot-meeting-agenda", e],
          queryFn: S(n, (t) =>
            (async function (e, t) {
              try {
                return await b(e, t)
              } catch (r) {
                if (
                  r instanceof g.FetchError &&
                  409 === r.status &&
                  (r.errorCode ?? (0, i.$Cs)(r.message)) === "calendar_cursor_reset_required"
                )
                  return b(e, t)
                throw r
              }
            })(e, t),
          ),
          retry: !1,
          staleTime: 5e3,
          refetchOnMount: !0,
          refetchOnWindowFocus: !1,
          refetchOnReconnect: !1,
        }
      }),
      w = (0, a.vU)(u.u, (e, { get: t }) => {
        let r = t(o.PT),
          n = t(h, e) > 0,
          a = t(f.jK).data,
          i = (0, f.l3)(a),
          s = _(t, e)
        return {
          enabled: s && r,
          queryKey: ["dot-hosted-activity", e],
          queryFn: S(s, (t, r) =>
            (async function (e, t, r) {
              let n = new Map(),
                a = null
              do {
                t.throwIfAborted()
                let r = await l.Request.safeGet("/record/hosted-meetings/active", {
                  ...(0, f.Nu)(e, t),
                  parameters: { query: { dot_id: e.dotId, cursor: a } },
                })
                for (let e of r.items) n.set(e.session_id, e)
                a = r.next_cursor
              } while (null != a)
              let i = r?.items.filter((e) => !n.has(e.session_id)) ?? [],
                o = await Promise.all(
                  i.map(async ({ session_id: r }) => {
                    try {
                      return await I(e, r, t)
                    } catch (e) {
                      if (
                        e instanceof g.FetchError &&
                        404 === e.status &&
                        e.diagnosticError instanceof c.rX &&
                        "Hosted invitation not found" === e.diagnosticError.detail
                      )
                        return null
                      throw e
                    }
                  }),
                ),
                s = r?.latestFailure ?? null
              for (let e of o) e?.state === "failed" ? (s = e) : e && null != (0, p.xS)(e) && n.set(e.session_id, e)
              let d = Array.from(n.values())
              return (
                d.some((e) => e.meeting_resource === s?.meeting_resource) && (s = null),
                { items: d, latestFailure: s }
              )
            })(e, t, r),
          ),
          retry: !n && M,
          retryDelay: d.RH,
          refetchInterval: ({ state: e }) => {
            var t, a
            if (!r || (!n && !i && !e.data?.items.length)) return !1
            let o =
              n ||
              (!e.error &&
                e.data?.items.some((e) => {
                  let t = (0, p.xS)(e)
                  return "joining" === t || "leaving" === t
                }))
            return ((t = e.error), (a = o ? 5e3 : 6e4), t ? !!A(t) && Math.max(a, (0, d.RH)(0, t)) : a)
          },
          staleTime: 0,
          refetchIntervalInBackground: !1,
          refetchOnWindowFocus: !0,
          refetchOnReconnect: !0,
          refetchOnMount: !0,
        }
      })
    async function b(e, t) {
      let r = new Map(),
        n = null,
        a = !1,
        i = !1
      do {
        t.throwIfAborted()
        let o = await l.Request.safeGet("/record/calendar/agenda", {
          ...(0, f.Nu)(e, t),
          parameters: {
            query: {
              start_date: e.startDate,
              end_date: e.endDate,
              time_zone: e.timeZone,
              limit: 50,
              cursor: n,
              ...(!n ? { refresh: !0 } : {}),
            },
          },
        })
        for (let e of o.events) r.set(e.occurrenceId, e)
        ;((a = a || o.incomplete || (o.truncated && null == o.nextCursor)), (i = i || o.stale), (n = o.nextCursor))
      } while (null != n)
      return { events: Array.from(r.values()), incomplete: a, stale: i }
    }
    async function y(e, t, r) {
      ;(await e.query.cancel(w, t),
        _(e.get, t) &&
          (e.query.setData(w, t, (e) => {
            let t = e?.items.find((e) => e.session_id === r.session_id),
              n = e?.items.filter((e) => e !== t) ?? []
            null != (0, p.xS)(r) && n.push("queued" === r.state && null == r.cancel_requested_at && t ? t : r)
            let a = e?.latestFailure ?? null
            return (
              "failed" === r.state ? (a = r) : r.meeting_resource === a?.meeting_resource && (a = null),
              { items: n, latestFailure: a }
            )
          }),
          await e.query.invalidate(w, t)))
    }
    function _(e, t) {
      return e(s.chatGptAuthenticatedAccountId$) === t.accountId && e(s.o8) === t.userId
    }
    function I(e, t, r) {
      return l.Request.safeGet("/record/hosted-meetings/{session_id}", {
        ...(0, f.Nu)(e, r),
        parameters: { path: { session_id: t } },
      })
    }
    function A(e) {
      return e instanceof g.FetchError && ("network" === e.errorKind || 429 === e.status || e.status >= 500)
    }
    let E = new WeakMap()
    function S(e, t) {
      return e
        ? async ({ client: e, queryKey: r, signal: n }) => {
            let a = e.getQueryCache().find({ queryKey: r }),
              i = a && E.get(a)
            if (i && (i.retryAtMs ?? 0) > Date.now()) throw i
            try {
              return await t(n, a?.state.data)
            } catch (e) {
              throw (a && e instanceof g.FetchError && (e.retryAtMs ?? 0) > Date.now() && E.set(a, e), e)
            }
          }
        : n.hT
    }
    function M(e, t) {
      return e < 2 && A(t)
    }
    function k(e) {
      return e instanceof g.FetchError && [401, 403, 404].includes(e.status)
    }
    r.d(
      t,
      {},
      {
        FH: k,
        JX: async function (e, t, r, n) {
          if (r && _(e.get, t) && !n.aborted)
            try {
              let a = await I(t, r, n)
              await y(e, t, a)
              return
            } catch {}
          _(e.get, t) && !n.aborted && (await e.query.invalidate(w, t))
        },
        K0: function (e, t) {
          let r = 1 / 0
          return {
            items:
              e?.items.filter(function (e) {
                let n = Date.parse(e.state_changed_at ?? "")
                if (!Number.isFinite(n)) return !0
                let a = n + 432e5 + 1
                return !(a <= t) && ((r = Math.min(r, a)), !0)
              }) ?? [],
            latestFailure: e?.latestFailure ?? null,
            nextExpiry: r,
          }
        },
        QC: w,
        Q_: v,
        Qo: m,
        Ul: h,
        jX: _,
        m4: async function (e, t, r, n) {
          let a = await l.Request.safePost("/record/hosted-meetings/{session_id}/cancel", {
            ...(0, f.Nu)(t, n),
            parameters: { path: { session_id: r } },
            retry: "never",
          })
          if (a.session_id !== r) throw Error("Meeting invitation changed")
          return (await y(e, t, a), a)
        },
        yD: function (e, t) {
          let { data: r, error: n } = e.get(w, t)
          return k(n) ? void 0 : r
        },
        zK: y,
      },
    )
  },
  FnNI(e, t, r) {
    var n = r("O1eA")
    let a = { meetingUrl: null, responseStatus: null, allDay: !1, localBlockedByRoom: !1 }
    function i({ start: e, end: t }, r) {
      return r >= Date.parse(e) - 3e5 && r < Date.parse(t)
    }
    function o(e) {
      return e.meetingResource ?? (e.meetingUrl ? (0, n.P)(e.meetingUrl) : null)
    }
    function s(e, t, r, n) {
      let a = d(e)
      if (r.some((e) => l(e.calendar_occurrence, a))) return !0
      let s = o(e)
      return (
        !!s &&
        !!i(e, n) &&
        !!r.some((e) => !e.calendar_occurrence && e.meeting_resource === s) &&
        !t.some((e) => !l(d(e), a) && o(e) === s && i(e, n))
      )
    }
    function l(e, t) {
      return (
        null != e &&
        null != t &&
        (e.source ?? "google_calendar") === (t.source ?? "google_calendar") &&
        e.event_id === t.event_id &&
        Date.parse(e.occurrence_start) === Date.parse(t.occurrence_start)
      )
    }
    function d(e) {
      return { source: e.source ?? "google_calendar", event_id: e.eventId, occurrence_start: e.start }
    }
    function c(e) {
      return [e.getFullYear(), String(e.getMonth() + 1).padStart(2, "0"), String(e.getDate()).padStart(2, "0")].join(
        "-",
      )
    }
    r.d(
      t,
      {},
      {
        $x: function (e) {
          return /^agenda_[0-9a-f]{64}$/.test(e)
        },
        Ip: i,
        M9: o,
        N: function (e) {
          let t = new Date(e),
            r = new Date(e)
          return (
            r.setDate(r.getDate() + 1),
            { startDate: c(t), endDate: c(r), timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone }
          )
        },
        Qc: l,
        X9: d,
        Xw: function (e, t, r, c, u = t) {
          let g = [],
            f = [],
            p = new Map(t.map((e) => [e.session_id, e])),
            h = new Date(c)
          h.setHours(24, 0, 0, 0)
          let m = h.getTime(),
            v = m,
            w = !1
          for (let a of [...e].sort((e, t) => Date.parse(e.start) - Date.parse(t.start))) {
            let h = { occurrence: d(a), title: a.title, end: a.end },
              b = l(h.occurrence, r?.occurrence),
              y = null == a.meetingUrl ? null : (0, n.g)(a.meetingUrl),
              _ = o(a),
              I = t.find((e) => l(h.occurrence, e.calendar_occurrence)) ?? null
            ;(null != I && p.delete(I.session_id), (w = w || b))
            let A = Date.parse(a.start),
              E = Date.parse(a.end)
            if (!b && null == I && (E <= c || A >= m)) continue
            for (let e of [A - 3e5, E]) e > c && (v = Math.min(v, e))
            let S = i(a, c),
              M = {
                key: a.occurrenceId,
                title: a.title,
                selection: h,
                hosted: I,
                local: b,
                meetingUrl: y,
                responseStatus: a.responseStatus ?? "unknown",
                allDay: a.isAllDay,
                roomOccupied: u.some((e) => null != _ && e.meeting_resource === _),
                localBlockedByRoom: !I && s(a, e, u, c),
              }
            b ? g.unshift(M) : null != I || S ? g.push(M) : f.push(M)
          }
          for (let e of (r?.end == null ||
            w ||
            g.unshift({
              ...a,
              key: "active-local",
              title: r.title,
              local: !0,
              selection: r,
              hosted: null,
              roomOccupied: !1,
            }),
          p.values())) {
            let t = /^google-meet:([a-z]{3})([a-z]{4})([a-z]{3})$/.exec(e.meeting_resource),
              r = t && `${t[1]}-${t[2]}-${t[3]}`
            g.push({
              ...a,
              key: e.session_id,
              title: e.calendar_occurrence ? e.calendar_title || r || e.meeting_resource : null,
              meetingUrl: r ? (0, n.g)(r) : null,
              hosted: e,
              local: !1,
              selection: null,
              roomOccupied: !0,
            })
          }
          return { active: g, upcoming: f, nextBoundary: v }
        },
        tb: s,
        vs: c,
        xS: function (e) {
          switch (e.state) {
            case "queued":
            case "starting":
            case "joining":
              return null == e.cancel_requested_at ? "joining" : "leaving"
            case "active":
              return null == e.cancel_requested_at ? "active" : "leaving"
            case "stopping":
              return "leaving"
          }
          return null
        },
      },
    )
  },
  ZYNx(e, t, r) {
    r.d(t, { R: () => w, o: () => f })
    var n = r("alUj"),
      a = r("niyd"),
      i = r("HgnK"),
      o = r("AApV"),
      s = r("Uokk"),
      l = r("XYHU"),
      d = r("RaSH")
    let c = new WeakMap(),
      u = new WeakMap(),
      g = [3, 6.5, 10, 13.5, 17]
    function f(e) {
      let t,
        r = (0, a.c)(2),
        { source: i, overviewVisible: s } = e,
        l = (0, o.useSyncExternalStore)(m, v, p),
        d = s && l ? i : null
      return (r[0] !== d ? ((t = (0, n.jsx)(y, { source: d, children: h })), (r[0] = d), (r[1] = t)) : (t = r[1]), t)
    }
    function p() {
      return !1
    }
    function h(e) {
      let t = e?.activity ?? 0
      return (0, n.jsx)("svg", {
        "aria-hidden": "true",
        width: "20",
        height: "20",
        viewBox: "0 0 20 20",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        children: g.map((r, a) => {
          let i = Math.max(0.001, t * (0.22 + 0.78 * ((Math.sin((e?.timestamp ?? 0) * 8 + 0.82 * a) + 1) / 2)))
          return (0, n.jsx)(
            "path",
            {
              d: `M${r} 3v14`,
              vectorEffect: "non-scaling-stroke",
              className:
                "origin-center motion-safe:transition-transform motion-safe:duration-[125ms] motion-safe:ease-linear",
              style: { transform: `scaleY(${i})` },
            },
            r,
          )
        }),
      })
    }
    function m(e) {
      return (
        document.addEventListener("visibilitychange", e),
        () => document.removeEventListener("visibilitychange", e)
      )
    }
    function v() {
      return "visible" === document.visibilityState
    }
    function w(e) {
      let t,
        r,
        i,
        l,
        d,
        c = (0, a.c)(13),
        { source: u, overviewVisible: g } = e,
        [f, p] = (0, o.useState)(!1),
        h = (0, o.useSyncExternalStore)(m, v, b)
      return (
        c[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (e) => p(e.currentTarget.open)),
            (r = (0, n.jsx)("summary", {
              children: (0, n.jsx)(s.A, { id: "meetings.profile.voiceDebug", defaultMessage: "Debug" }),
            })),
            (c[0] = t),
            (c[1] = r))
          : ((t = c[0]), (r = c[1])),
        c[2] !== f || c[3] !== u
          ? ((i =
              f &&
              u &&
              !1 !== u.requiresPlayback &&
              (0, n.jsx)("p", {
                children: (0, n.jsx)(s.A, {
                  id: "meetings.profile.oldSoundHint",
                  defaultMessage: "Play a sound on this Mac during Start so playback can connect.",
                }),
              })),
            (c[2] = f),
            (c[3] = u),
            (c[4] = i))
          : (i = c[4]),
        c[5] !== h || c[6] !== f || c[7] !== g || c[8] !== u
          ? ((l =
              f &&
              g &&
              h &&
              (0, n.jsx)(y, {
                source: u,
                children: (e) =>
                  null == u || u.call.aborted
                    ? (0, n.jsx)(s.A, {
                        id: "meetings.profile.levelsPending",
                        defaultMessage: "Input levels appear while the meeting is sharing audio.",
                      })
                    : (0, n.jsx)(_, { reading: e?.reading }),
              })),
            (c[5] = h),
            (c[6] = f),
            (c[7] = g),
            (c[8] = u),
            (c[9] = l))
          : (l = c[9]),
        c[10] !== i || c[11] !== l
          ? ((d = (0, n.jsxs)("details", { onToggle: t, children: [r, i, l] })), (c[10] = i), (c[11] = l), (c[12] = d))
          : (d = c[12]),
        d
      )
    }
    function b() {
      return !1
    }
    function y(e) {
      let t,
        r,
        n,
        s = (0, a.c)(7),
        { source: l, children: g } = e,
        [f, p] = (0, o.useState)(null),
        h = !0 === (0, i.I)()
      ;(s[0] !== h || s[1] !== l
        ? ((t = () => {
            if (null != l && !l.call.aborted)
              return (function (e, t, r) {
                let n = t ? u : c,
                  a = n.get(e),
                  i = a ?? { frames: (0, d.y)(null), visible: new AbortController(), readers: 0 }
                if (!a) {
                  n.set(e, i)
                  let r = AbortSignal.any([i.visible.signal, e.call])
                  r.addEventListener("abort", () => i.frames.set(null), { once: !0 })
                  try {
                    e.observe(
                      (n) => {
                        var a
                        let o
                        r.aborted ||
                          i.frames.set(
                            null == n
                              ? null
                              : {
                                  source: e,
                                  reading: n,
                                  activity:
                                    ((a = n),
                                    (o = Math.max(a.microphone ?? 0, a.system ?? 0)),
                                    Number.isFinite(o) ? Math.sqrt(Math.max(0, Math.min(1, (o - 0.005) / 0.075))) : 0),
                                  timestamp: t ? 0 : performance.now() / 1e3,
                                },
                          )
                      },
                      r,
                      t,
                    )
                  } catch {
                    i.visible.abort()
                  }
                }
                i.readers++
                let o = () => r(i.frames.get()),
                  s = i.frames.readable.subscribe(o)
                return (
                  o(),
                  () => {
                    ;(s(), 0 == --i.readers && (n.delete(e), i.visible.abort()))
                  }
                )
              })(l, h, p)
          }),
          (r = [l, h]),
          (s[0] = h),
          (s[1] = l),
          (s[2] = t),
          (s[3] = r))
        : ((t = s[2]), (r = s[3])),
        (0, o.useLayoutEffect)(t, r))
      let m = f?.source !== l || l?.call.aborted ? null : f
      return (s[4] !== g || s[5] !== m ? ((n = g(m)), (s[4] = g), (s[5] = m), (s[6] = n)) : (n = s[6]), n)
    }
    function _(e) {
      let t,
        r,
        i,
        o,
        d,
        c = (0, a.c)(9),
        { reading: u } = e,
        g = u?.microphone
      ;(c[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, n.jsx)(s.A, { id: "meetings.profile.micLevel", defaultMessage: "Microphone" })), (c[0] = t))
        : (t = c[0]),
        c[1] !== g ? ((r = (0, n.jsx)(I, { value: g, label: t })), (c[1] = g), (c[2] = r)) : (r = c[2]))
      let f = u?.system
      return (
        c[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((i =
              "macOS" === (0, l.tR)()
                ? (0, n.jsx)(s.A, { id: "meetings.profile.systemLevel", defaultMessage: "Mac playback" })
                : (0, n.jsx)(s.A, { id: "meetings.profile.systemPlaybackLevel", defaultMessage: "System playback" })),
            (c[3] = i))
          : (i = c[3]),
        c[4] !== f ? ((o = (0, n.jsx)(I, { value: f, label: i })), (c[4] = f), (c[5] = o)) : (o = c[5]),
        c[6] !== r || c[7] !== o
          ? ((d = (0, n.jsxs)("div", { className: "flex flex-col gap-1", children: [r, o] })),
            (c[6] = r),
            (c[7] = o),
            (c[8] = d))
          : (d = c[8]),
        d
      )
    }
    function I(e) {
      let t,
        r,
        i,
        l = (0, a.c)(9),
        { label: d, value: c } = e,
        u = (0, o.useId)()
      return (
        l[0] !== u || l[1] !== d
          ? ((t = (0, n.jsx)("span", { id: u, children: d })), (l[0] = u), (l[1] = d), (l[2] = t))
          : (t = l[2]),
        l[3] !== u || l[4] !== c
          ? ((r =
              null != c && Number.isFinite(c)
                ? (0, n.jsx)("meter", { min: 0, max: 1, value: Math.max(0, Math.min(1, c)), "aria-labelledby": u })
                : (0, n.jsx)(s.A, { id: "meetings.profile.noInputReading", defaultMessage: "No reading" })),
            (l[3] = u),
            (l[4] = c),
            (l[5] = r))
          : (r = l[5]),
        l[6] !== t || l[7] !== r
          ? ((i = (0, n.jsxs)("div", { className: "flex items-center gap-2", children: [t, r] })),
            (l[6] = t),
            (l[7] = r),
            (l[8] = i))
          : (i = l[8]),
        i
      )
    }
  },
  W4eN(e, t, r) {
    var n = r("RqCy"),
      a = r("OWtl"),
      i = r("EuKM")
    let o = (0, n.Es)(a.u, (e) => e.signal$(null, null)),
      s = (0, n.Q8)(a.u, (e, t, { get: r }) =>
        e.derived$(null, () => {
          let e = r(o)
          return e?.dotId === t && (0, i.jX)(r, e)
        }),
      )
    r.d(t, {}, { b: s, v: o })
  },
  Bqj4(e, t, r) {
    var n = r("fo2r"),
      a = r("meUz"),
      i = r("WzCE"),
      o = r("Biv6"),
      s = r("ksR2"),
      l = r("skh7"),
      d = r("CLax"),
      c = r("SPnB"),
      u = r("otBo"),
      g = r("dAYd"),
      f = r("OWtl"),
      p = r("OMIV"),
      h = r("eShZ"),
      m = r("QDCl"),
      v = r("kzhd"),
      w = r("vQh4"),
      b = r("TjnS"),
      y = r("imTH"),
      _ = r("TYK1"),
      I = r("jiwy"),
      A = r("QT2E"),
      E = r("lQAr")
    let S = (0, n.vU)(f.u, (e, { scope: t }) => ({
        ...t.query.getOptions(_.jC, e),
        staleTime: 0,
        refetchOnMount: "always",
      })),
      M = (0, n.i1)(f.u, (e, { get: t }) => {
        let { locator: r, dotId: n } = e,
          i = ("active" === e.record || "submitted" === e.record) && t(u.v),
          l = i ? t(I.D5).isCapable : t(I.VK)
        if (
          (e.record ? !t(p.JW, "4117357246") : !t(p.JW, "3464168338") || !t(p.JW, "3360469606")) ||
          !t(p.JW, "548063743") ||
          t(c.chatGptAuthenticatedAccountId$) !== e.accountId ||
          t(c.o8) !== e.userId
        )
          return !1
        let g = !l && i && !t(s.nw) && R(t(d.sE, e.accountId).error)
        if (!l && !g) return !!(e.requirePersonalRoot && C(t(d.sE, e.accountId), e.accountId)) && "withdrawn"
        let f = "submitted" === e.record,
          h = t(_.jC, n, { enabled: f }),
          v = t(y.RU, { enabled: !1 }),
          b = t(w.mK)?.[n],
          A = h.data?.active_root_thread_id,
          E = f ? A && (0, a.JXB)(A) : r.conversationId
        if (E) {
          let n = t(o.qX, E)
          if (
            (!f &&
              "tray" !== e.record &&
              n !== r.hostId &&
              ("active" !== e.record || null != (0, o.Cg)(t, E) || t(o.sZ, E).size > 0 || null != t(o.sb, E))) ||
            t(m.ju, { conversationId: E, executionHostId: f ? n : r.hostId })
          )
            return !1
        }
        return j(e, x(e, h.data) ? t(_.cloudAeonByThreadId$, r.conversationId) : void 0, h, v, b, g)
      })
    function k(e) {
      return e?.localRecordingDisabled === !0 || e?.dotLocalEnabled === !1
    }
    function R(e) {
      return (0, g.NM)(e) || (e instanceof h.FetchError && (0, l.k)(e))
    }
    function C(e, t) {
      let { error: r } = e
      return (
        e.data?.accounts[t]?.account.tbo_config?.tbo_available === !1 ||
        (r instanceof h.FetchError &&
          (401 === r.responseStatus || 403 === r.responseStatus) &&
          "account_changed" !== r.errorCode &&
          "trigger_account_transfer" !== r.errorCode &&
          !R(r))
      )
    }
    function x(e, t) {
      return (
        "submitted" !== e.record ||
        (!0 === e.requirePersonalRoot && t?.active_root_thread_id === e.locator.conversationId)
      )
    }
    function j({ dotId: e, locator: { conversationId: t }, record: r, requirePersonalRoot: n }, o, s, l, d, c = !1) {
      let u = "submitted" === r,
        f = s.data?.active_root_thread_id,
        p = u && f ? (0, a.JXB)(f) : t,
        m = u && d?.status === "denied" && "not-found-or-unavailable" === d.reason,
        { data: w = o?.data } = s,
        y = !!n && "withdrawn",
        _ = [o?.error, s.error, l.error],
        I = d?.status === "denied" && "lookup-unavailable" === d.reason,
        A = l.error instanceof h.FetchError && 404 === l.error.responseStatus
      if (
        (d?.status === "denied" && !I && !m) ||
        (d?.status === "deleted" && d.accepted) ||
        (o?.data === null && !u && !I && ![o?.error, s.error].some(g.fO)) ||
        [o?.error, s.error, A ? null : l.error].some((e) => (0, v.BB)(e) && !(0, g.fO)(e))
      )
        return y
      let E = 0 === l.dataUpdatedAt ? void 0 : l.data?.find((t) => t.id === e),
        S = [o?.data, s.data, E].filter((t) =>
          n
            ? t?.scope === "personal" && (0, b.nI)(t, e, p)
            : null != t && (!o || t.active_root_thread_id === p) && (null != r || "personal" === t.scope),
        )
      if (
        o &&
        d?.status === "available" &&
        d.profile.id === e &&
        d.profile.active_root_thread_id === p &&
        (d.profile.is_paused || d.profile.is_admin_paused)
      )
        return y
      let M = [s.data, E]
      d?.status !== "available" || S.some((e) => (0, i.$)(e.updated_at, d.profile.updated_at) > 0) || M.push(d.profile)
      let k = [o?.data, ...M]
      return k.every(
        (t) =>
          null == t ||
          (t.id === e &&
            "active" === t.status &&
            "shared" !== t.scope &&
            (!r || !1 !== t.created_by_me) &&
            null == t.service_account_account_user_id &&
            !t.is_paused &&
            !t.is_admin_paused &&
            !t.isSafetyFlagged &&
            null == t.safety_flag),
      )
        ? k.every(
            (e) =>
              null == e ||
              ((!n || e.active_root_thread_id === p || S.some((t) => (0, i.$)(t.updated_at, e.updated_at) > 0)) &&
                (!o || void 0 === e.active_root_thread_id || e.active_root_thread_id === p)),
          )
          ? ("active" === r || u) && (I || c || A || _.some(g.fO))
            ? "lookup-unavailable"
            : !(
                (o && (o.data?.id !== e || null == w)) ||
                (null != d && "available" !== d.status && !m) ||
                c ||
                ((!r || n) && 0 === S.length) ||
                (n && u && (m || !f || (p !== t && (!s.dataUpdatedAt || s.data?.scope !== "personal")))) ||
                _.some(v.BB)
              ) &&
              (!o || S.length > 0 || (w?.active_root_thread_id === void 0 && "needs-detail"))
          : !u && y
        : y
    }
    function q(e, t) {
      let r = e.queryClient.getQueryState(t.queryKey)
      return { data: t.getData(), error: r?.error, dataUpdatedAt: r?.dataUpdatedAt }
    }
    function L(e, t) {
      return !0 === e.get(M, t) && !0 === D(e, t)
    }
    function D(e, t) {
      let r = q(e, e.query.snapshot(d.sE, t.accountId))
      if (C(r, t.accountId) || (t.record && k(e.query.getData(E.jK)))) return "withdrawn"
      let n = q(e, e.query.snapshot(_.jC, t.dotId))
      return j(
        t,
        x(t, n.data) ? q(e, e.query.snapshot(_.cloudAeonByThreadId$, t.locator.conversationId)) : void 0,
        n,
        q(e, e.query.snapshot(y.RU)),
        e.get(w.mK)?.[t.dotId],
        (0, g.fO)(r.error),
      )
    }
    r.d(
      t,
      {},
      {
        AH: k,
        B2: async function (e, t, r, n, a, i) {
          ;(0, I.qo)(e)
          let o = () => {
            if (!L(e, t)) {
              if (t.record && e.get(u.v) && !e.get(I.VK) && L(e, { ...t, record: "active", requirePersonalRoot: !0 }))
                throw g.hj
              throw Error("Meeting unavailable")
            }
          }
          if ((o(), !e.get(A.N9, t.locator) || e.get(A.NI) || r.signal.aborted)) throw Error("Meeting unavailable")
          let s = t.record ? { ...t, record: "active" } : t,
            l = e.watch(({ get: e }) => {
              "active" === s.record && i?.(e) && (s = { ...t, record: "submitted" })
              let n = e(M, s)
              !0 !== n && r.abort("lookup-unavailable" === n && e(u.v) ? g.hj : a)
            })
          try {
            ;(r.signal.throwIfAborted(), await n(o))
          } finally {
            l()
          }
        },
        RT: M,
        UL: S,
        is: function (e, t, r) {
          let n = (e) => ({ ...t, record: r(e) ? "submitted" : "active", requirePersonalRoot: !0 })
          return {
            allowed: () => e.get(u.v) && L(e, n(e.get)),
            canContinue: () =>
              e.get(u.v) && r(e.get) && L(e, { ...t, record: "submitted" }) && "withdrawn" !== D(e, n(e.get)),
            denied: () =>
              e.get(c.chatGptAuthenticatedAccountId$) === t.accountId &&
              e.get(c.o8) === t.userId &&
              "withdrawn" === D(e, n(e.get)),
            watch: (t) =>
              e.watch(({ get: e }) => {
                "withdrawn" === e(M, n(e)) && t()
              }),
          }
        },
      },
    )
  },
  fn8e(e, t, r) {
    var n = r("meUz"),
      a = r("ho10"),
      i = r("X6Vn"),
      o = r("GaA7"),
      s = r("lQAr"),
      l = r("vUWk")
    async function d(e, t, { hostedDotName: o, returnFocusTo: s, onPresent: l, signal: c }) {
      let { RecordAgreementDialog: u } = await r.e(112112).then(() => r("Fnc4"))
      if (c?.aborted || (l && ((0, a.flushSync)(l), c?.aborted))) return !1
      let g = (0, n.udX)(),
        f = () => (0, i.Oo)(e, u)
      c?.addEventListener("abort", f, { once: !0 })
      try {
        return (
          (0, i.qf)(
            e,
            u,
            { ...t, hostedDotName: o, returnFocusTo: s, onAgree: () => g.resolve(!0) },
            { onDispose: () => g.resolve(!1) },
          ),
          await g.promise
        )
      } finally {
        c?.removeEventListener("abort", f)
      }
    }
    r.d(
      t,
      {},
      {
        i: function (e, t) {
          let r = e.query.snapshot(l.B),
            n = e.query.snapshot(s.jK),
            a = null
          return {
            present(r, n) {
              let a = t.signal ? AbortSignal.any([t.signal, n]) : n
              return o.appServices?.recordMeetingAudio != null ? d(e, r, { ...t, signal: a }) : Promise.resolve(!1)
            },
            async onConsentRequired(e) {
              let t = !0 === a && !0 !== e
              ;((a = e),
                await r.cancel(),
                r.setData(e),
                t && (await n.invalidate()),
                null == e && (await r.invalidate()))
            },
          }
        },
        n: d,
      },
    )
  },
  GG8m(e, t, r) {
    r.d(t, { E: () => O, RecordStopAction: () => U })
    var n = r("alUj"),
      a = r("niyd"),
      i = r("RqCy"),
      o = r("fo2r"),
      s = r("PGrW"),
      l = r("AApV"),
      d = r("H5Qk"),
      c = r("VsZQ"),
      u = r("Uokk"),
      g = r("Biv6"),
      f = r("SPnB"),
      p = r("gBBO"),
      h = r("ygO2"),
      m = r("fUne"),
      v = r("mUDD"),
      w = r("bVeK"),
      b = r("RNul"),
      y = r("SGsN"),
      _ = r("K3Fz"),
      I = r("OWtl"),
      A = r("OMIV"),
      E = r("om2R"),
      S = r("QT2E"),
      M = r("VqK4"),
      k = r("ZYNx"),
      R = r("Bqj4"),
      C = r("fn8e"),
      x = r("vUWk"),
      j = r("K5m7"),
      q = r("etV4"),
      L = r("cXsl")
    let D = (0, d.YK)({
      resume: { id: "meetings.profile.resumeListening", defaultMessage: "Resume listening" },
      starting: { id: "meetings.profile.cancelRecordingStart", defaultMessage: "Cancel" },
      stopping: { id: "meetings.profile.stoppingRecording", defaultMessage: "Stopping listening" },
      "stop-failed": { id: "meetings.profile.retryStopRecording", defaultMessage: "Retry stop" },
      island: { id: "meetings.island.startListening", defaultMessage: "Listen" },
      listenHelp: {
        id: "meetings.island.listenHelp",
        defaultMessage: "{dotName} listens to your microphone and computer audio",
      },
      profile: { id: "meetings.profile.startRecording", defaultMessage: "Listen" },
    })
    function O(e) {
      let t,
        r,
        i,
        s,
        l,
        d,
        c,
        u = (0, a.c)(22)
      u[0] !== e
        ? (({ conversationId: t, dotId: r, ...i } = e), (u[0] = e), (u[1] = t), (u[2] = r), (u[3] = i))
        : ((t = u[1]), (r = u[2]), (i = u[3]))
      let p = (0, o.Ul)(f.chatGptAuthenticatedAccountId$),
        h = (0, o.Ul)(f.o8),
        m = (0, o._U)(g.qX, t)
      return p && h
        ? (u[4] !== p || u[5] !== t || u[6] !== r || u[7] !== m || u[8] !== h
            ? ((s = JSON.stringify([p, h, r, t, m])),
              (u[4] = p),
              (u[5] = t),
              (u[6] = r),
              (u[7] = m),
              (u[8] = h),
              (u[9] = s))
            : (s = u[9]),
          u[10] !== t || u[11] !== m
            ? ((l = { conversationId: t, hostId: m }), (u[10] = t), (u[11] = m), (u[12] = l))
            : (l = u[12]),
          u[13] !== p || u[14] !== r || u[15] !== l || u[16] !== h
            ? ((d = { accountId: p, userId: h, dotId: r, locator: l }),
              (u[13] = p),
              (u[14] = r),
              (u[15] = l),
              (u[16] = h),
              (u[17] = d))
            : (d = u[17]),
          u[18] !== i || u[19] !== s || u[20] !== d
            ? ((c = (0, n.jsx)(F, { target: d, ...i }, s)), (u[18] = i), (u[19] = s), (u[20] = d), (u[21] = c))
            : (c = u[21]),
          c)
        : null
    }
    function P(e) {
      let t,
        r,
        i,
        s,
        d,
        g,
        f,
        p,
        w,
        b,
        _ = (0, a.c)(24),
        { service: A, principal: E, entry: S, confirmFirst: M, children: k } = e,
        R = void 0 !== M && M,
        C = (0, o.gh)(I.u),
        x = (0, c.A)(),
        q = S.ending,
        [D, O] = (0, l.useState)(!1),
        P = (0, l.useRef)(null)
      _[0] !== S || _[1] !== x || _[2] !== E || _[3] !== C || _[4] !== A
        ? ((t = function () {
            ;(0, j.vW)(C, A, E, S).catch(() => {
              C.get(y.Id).danger(
                (0, n.jsx)("span", {
                  ref: (0, L.B)(C, S.sessionId, "stop_failed", !0),
                  children: x.formatMessage({
                    id: "meetings.island.finishListeningFailed",
                    defaultMessage: "Couldn\u2019t finish listening. Try again.",
                  }),
                }),
                { errorAnalytics: { toastId: "meetings.island.finishListeningFailed" } },
              )
            })
          }),
          (_[0] = S),
          (_[1] = x),
          (_[2] = E),
          (_[3] = C),
          (_[4] = A),
          (_[5] = t))
        : (t = _[5])
      let F = t,
        U = R ? void 0 : F
      _[6] !== k || _[7] !== q || _[8] !== U
        ? ((r = (0, n.jsx)(h.$, {
            color: "secondary",
            size: "actionSm",
            disabled: q,
            loading: q,
            onClick: U,
            children: k,
          })),
          (_[6] = k),
          (_[7] = q),
          (_[8] = U),
          (_[9] = r))
        : (r = _[9])
      let T = r
      return R
        ? (_[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = {
                onOpenAutoFocus: (e) => {
                  ;(e.preventDefault(), P.current?.focus())
                },
              }),
              (_[10] = i))
            : (i = _[10]),
          _[11] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, n.jsx)(m.L3, {
                children: (0, n.jsx)(u.A, {
                  id: "meetings.island.finishListeningQuestion",
                  defaultMessage: "Finish listening to the previous meeting?",
                }),
              })),
              (_[11] = s))
            : (s = _[11]),
          _[12] === Symbol.for("react.memo_cache_sentinel")
            ? ((d = (0, n.jsx)(v.c7, {
                title: s,
                subtitle: (0, n.jsx)(m.rr, {
                  children: (0, n.jsx)(u.A, {
                    id: "meetings.island.finishListeningExplanation",
                    defaultMessage:
                      "You\u2019ll keep your notes and can listen to another meeting. You won\u2019t be able to resume this one.",
                  }),
                }),
              })),
              (_[12] = d))
            : (d = _[12]),
          _[13] === Symbol.for("react.memo_cache_sentinel")
            ? ((g = (0, n.jsx)(h.$, {
                ref: P,
                color: "secondary",
                onClick: () => O(!1),
                children: (0, n.jsx)(u.A, { id: "meetings.island.backFromFinish", defaultMessage: "Go back" }),
              })),
              (_[13] = g))
            : (g = _[13]),
          _[14] !== F
            ? ((f = () => {
                ;(O(!1), F())
              }),
              (_[14] = F),
              (_[15] = f))
            : (f = _[15]),
          _[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((p = (0, n.jsx)(u.A, {
                id: "meetings.island.confirmFinishListening",
                defaultMessage: "Finish listening",
              })),
              (_[16] = p))
            : (p = _[16]),
          _[17] !== q || _[18] !== f
            ? ((w = (0, n.jsxs)(v.R4, {
                children: [
                  d,
                  (0, n.jsxs)(v.Es, {
                    children: [g, (0, n.jsx)(h.$, { color: "primary", disabled: q, onClick: f, children: p })],
                  }),
                ],
              })),
              (_[17] = q),
              (_[18] = f),
              (_[19] = w))
            : (w = _[19]),
          _[20] !== T || _[21] !== D || _[22] !== w
            ? ((b = (0, n.jsx)(m.lG, {
                open: D,
                size: "compact",
                onOpenChange: O,
                triggerContent: T,
                contentProps: i,
                children: w,
              })),
              (_[20] = T),
              (_[21] = D),
              (_[22] = w),
              (_[23] = b))
            : (b = _[23]),
          b)
        : T
    }
    function F(e) {
      let t,
        r,
        i,
        s,
        d,
        g,
        f,
        p,
        h,
        m,
        v,
        y,
        _,
        L = (0, a.c)(80),
        {
          service: O,
          target: F,
          dotName: U,
          overviewVisible: T,
          presentation: N,
          finishOnly: $,
          disabled: B,
          disabledReason: V,
          calendarSelection: X,
          offerInterruptedRecording: G,
          isSelectionCurrent: K,
          returnFocusTo: z,
          onPresentAgreement: H,
        } = e,
        W = void 0 === N ? "profile" : N,
        Y = void 0 !== B && B,
        Q = (0, o.gh)(I.u),
        J = (0, c.A)(),
        Z = (0, l.useId)(),
        ee = (0, l.useRef)(null)
      L[0] !== F ? ((t = { ...F, record: "start" }), (L[0] = F), (L[1] = t)) : (t = L[1])
      let et = (0, o._U)(R.RT, t),
        er = !Y && null != O && !0 === et && T
      L[2] !== er ? ((r = { enabled: er }), (L[2] = er), (L[3] = r)) : (r = L[3])
      let { data: en } = (0, o.Ul)(x.B, r),
        ea = (0, o._U)(S.N9, F.locator),
        ei = (0, o.Ul)(S.NI),
        eo = (0, o.Ul)(q.mq),
        es = (0, o.uO)(q.tD, "window"),
        el = (0, o.Ul)(es.state$),
        ed = "profile" === W ? void 0 : { calendarSelection: X, isSelectionCurrent: K }
      L[4] !== F.accountId || L[5] !== F.userId
        ? ((i = { accountId: F.accountId, userId: F.userId }), (L[4] = F.accountId), (L[5] = F.userId), (L[6] = i))
        : (i = L[6])
      let ec = i,
        {
          suspended: eu,
          finishInHeader: eg,
          blockedByPrevious: ef,
        } = (function (e, t, r, n) {
          let a = e.find((e) => (0, q.V4)(e, t, r))
          if (a) return { suspended: a }
          let i = e.find((e) => (0, q.V4)(e, t))
          if (!i) return {}
          let o = i.active?.calendarOccurrence
          return o && n?.(o) ? { finishInHeader: i } : { blockedByPrevious: !0 }
        })((0, o._U)(j.M6, ec), F, ed, G),
        ep = el.foreground && (0, q.lj)(el.foreground, F, "row" === W ? ed : void 0) ? el.foreground : null,
        eh = (0, o._U)("profile" === W && (null != ep || !0 === et) && A.JW, "3097163988"),
        em = T && "needs-detail" === et
      if (
        (L[7] !== em ? ((s = { enabled: em }), (L[7] = em), (L[8] = s)) : (s = L[8]),
        (0, o._U)(R.UL, F.dotId, s),
        "profile" === W && !ep && !eu && !0 !== et)
      )
        return null
      let ev = ep?.phase === "recording" ? ep.source : null,
        ew = ep?.phase === "starting",
        eb = ep?.phase === "stopping"
      L[9] !== ew
        ? ((d = ew ? (0, n.jsx)(b.y, { as: "span", className: "size-5 shrink-0" }) : (0, n.jsx)(w.rK5, {})),
          (L[9] = ew),
          (L[10] = d))
        : (d = L[10])
      let ey = d,
        e_ = !ef && !eu?.ending && !Y && !0 === et && O && ea && !ei && !eo && !el.foreground,
        eI = V
      if (!eI && !ep && el.foreground) {
        let e
        ;(L[11] !== J
          ? ((e = J.formatMessage({
              id: "meetings.island.listeningElsewhere",
              defaultMessage: "The microphone is in use for another meeting.",
            })),
            (L[11] = J),
            (L[12] = e))
          : (e = L[12]),
          (eI = e))
      }
      if (!eI && ef) {
        let e
        ;(L[13] !== J
          ? ((e = J.formatMessage({
              id: "meetings.island.finishPreviousListen",
              defaultMessage: "Finish listening to the previous meeting first.",
            })),
            (L[13] = J),
            (L[14] = e))
          : (e = L[14]),
          (eI = e))
      }
      let eA = "island" === W && (ew || ep?.phase === "recording"),
        eE = "island" === W ? "island" : "profile"
      L[15] !== ep || L[16] !== eE || L[17] !== J || L[18] !== eA || L[19] !== eu
        ? ((g = J.formatMessage(
            ep?.phase === "recording" || eA ? (0, q.SF)(ep) : D[ep?.phase ?? (eu ? "resume" : eE)],
          )),
          (L[15] = ep),
          (L[16] = eE),
          (L[17] = J),
          (L[18] = eA),
          (L[19] = eu),
          (L[20] = g))
        : (g = L[20])
      let eS = g,
        eM = ep ? void 0 : eI
      if (eg && !el.foreground && O) {
        let e, t
        return (
          L[21] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(u.A, {
                id: "meetings.island.listeningInterrupted",
                defaultMessage: "Listening interrupted",
              })),
              (L[21] = e))
            : (e = L[21]),
          L[22] !== eg || L[23] !== ec || L[24] !== O
            ? ((t = (0, n.jsx)(
                P,
                { service: O, principal: ec, entry: eg, confirmFirst: !0, children: e },
                eg.sessionId,
              )),
              (L[22] = eg),
              (L[23] = ec),
              (L[24] = O),
              (L[25] = t))
            : (t = L[25]),
          t
        )
      }
      L[26] !== ep || L[27] !== ec || L[28] !== O || L[29] !== eu
        ? ((f =
            eu && !ep && O
              ? (0, n.jsx)(
                  P,
                  { service: O, principal: ec, entry: eu, children: (0, n.jsx)(u.A, { ...(0, q.SF)() }) },
                  eu.sessionId,
                )
              : null),
          (L[26] = ep),
          (L[27] = ec),
          (L[28] = O),
          (L[29] = eu),
          (L[30] = f))
        : (f = L[30])
      let ek = f
      if (void 0 !== $ && $ && !ep) return ek
      let eR = e_ && !ep ? "start" : void 0,
        eC = e_ && en ? "dialog" : void 0,
        ex = ew || eb || void 0,
        ej = O || ep ? void 0 : Z,
        eq = eA ? eS : eM,
        eL = eb || (!ep && !e_)
      ;(L[31] !== ep ||
      L[32] !== e_ ||
      L[33] !== H ||
      L[34] !== z ||
      L[35] !== Q ||
      L[36] !== O ||
      L[37] !== es ||
      L[38] !== eu?.sessionId ||
      L[39] !== F ||
      L[40] !== ed
        ? ((p = () => {
            ep
              ? es.hangUp(F, ep)
              : O &&
                e_ &&
                es.start(F, O, {
                  agreement: (0, C.i)(Q, { returnFocusTo: z ?? ee, onPresent: H }),
                  toolbar: ed,
                  resumeId: eu?.sessionId,
                })
          }),
          (L[31] = ep),
          (L[32] = e_),
          (L[33] = H),
          (L[34] = z),
          (L[35] = Q),
          (L[36] = O),
          (L[37] = es),
          (L[38] = eu?.sessionId),
          (L[39] = F),
          (L[40] = ed),
          (L[41] = p))
        : (p = L[41]),
        L[42] !== eM ||
        L[43] !== eR ||
        L[44] !== eC ||
        L[45] !== ex ||
        L[46] !== ej ||
        L[47] !== eq ||
        L[48] !== eL ||
        L[49] !== p
          ? ((h = {
              ref: ee,
              "data-record-meeting-action": eR,
              "aria-haspopup": eC,
              "aria-busy": ex,
              "aria-describedby": ej,
              "aria-description": eM,
              title: eq,
              disabled: eL,
              onClick: p,
            }),
            (L[42] = eM),
            (L[43] = eR),
            (L[44] = eC),
            (L[45] = ex),
            (L[46] = ej),
            (L[47] = eq),
            (L[48] = eL),
            (L[49] = p),
            (L[50] = h))
          : (h = L[50]))
      let eD = h,
        eO = ep?.phase === "stop-failed" ? ep.observeError : void 0
      return (
        L[51] !== ep ||
        L[52] !== eD ||
        L[53] !== U ||
        L[54] !== eM ||
        L[55] !== J ||
        L[56] !== eS ||
        L[57] !== T ||
        L[58] !== W ||
        L[59] !== O ||
        L[60] !== ey ||
        L[61] !== eA ||
        L[62] !== ev ||
        L[63] !== eb ||
        L[64] !== eu
          ? ((m =
              "profile" === W
                ? (0, n.jsx)(
                    E.R,
                    {
                      ...eD,
                      mode: "shortcut",
                      loading: eb,
                      icon: ev ? (0, n.jsx)(k.o, { source: ev, overviewVisible: T }) : ey,
                      children: eS,
                    },
                    ep ? `${ep.id}:${ep.phase}` : "start",
                  )
                : (0, n.jsxs)(
                    M.q,
                    {
                      help: ep || eu || eM || !O ? void 0 : J.formatMessage(D.listenHelp, { dotName: U }),
                      ...eD,
                      color: "row" === W ? "secondary" : "ghostSecondary",
                      size: "actionSm",
                      className: "island" === W ? "max-w-full" : void 0,
                      loading: eb,
                      children: [
                        "island" === W &&
                          !eb &&
                          (eA
                            ? (0, n.jsx)("span", { "aria-hidden": "true", className: "recordingStop-kVrz6I" })
                            : (0, n.jsx)(w.Wvv, {})),
                        "island" === W
                          ? (0, n.jsx)("span", {
                              className: "truncate",
                              children: eA
                                ? (0, n.jsx)(u.A, { id: "meetings.island.stopListening", defaultMessage: "Stop" })
                                : eS,
                            })
                          : eS,
                      ],
                    },
                    ep ? `${ep.id}:${ep.phase}` : "start",
                  )),
            (L[51] = ep),
            (L[52] = eD),
            (L[53] = U),
            (L[54] = eM),
            (L[55] = J),
            (L[56] = eS),
            (L[57] = T),
            (L[58] = W),
            (L[59] = O),
            (L[60] = ey),
            (L[61] = eA),
            (L[62] = ev),
            (L[63] = eb),
            (L[64] = eu),
            (L[65] = m))
          : (m = L[65]),
        L[66] !== T || L[67] !== eh || L[68] !== ev
          ? ((v = eh && (0, n.jsx)(k.R, { source: ev, overviewVisible: T })),
            (L[66] = T),
            (L[67] = eh),
            (L[68] = ev),
            (L[69] = v))
          : (v = L[69]),
        L[70] !== ep || L[71] !== O || L[72] !== Z
          ? ((y =
              !O &&
              !ep &&
              (0, n.jsx)("p", {
                id: Z,
                children: (0, n.jsx)(u.A, {
                  id: "meetings.profile.recordCaptureUnavailable",
                  defaultMessage: "This build doesn\u2019t support listening to microphone and system audio",
                }),
              })),
            (L[70] = ep),
            (L[71] = O),
            (L[72] = Z),
            (L[73] = y))
          : (y = L[73]),
        L[74] !== ek || L[75] !== eO || L[76] !== m || L[77] !== v || L[78] !== y
          ? ((_ = (0, n.jsxs)("div", {
              ref: eO,
              role: "group",
              tabIndex: -1,
              className: "flex flex-col gap-2",
              children: [m, ek, v, y],
            })),
            (L[74] = ek),
            (L[75] = eO),
            (L[76] = m),
            (L[77] = v),
            (L[78] = y),
            (L[79] = _))
          : (_ = L[79]),
        _
      )
    }
    function U() {
      let e,
        t,
        r,
        l,
        d = (0, a.c)(13),
        c = (0, o.gh)(I.u),
        g = (0, o.uO)(q.tD, "window"),
        { foreground: f } = (0, o.Ul)(g.state$),
        m = (0, s.No)((0, i.yv)(f ? _.p : null))
      if (!f || "starting" === f.phase || !(0, p.s)(m, f.target)) return null
      let v = "stopping" === f.phase
      return (
        d[0] !== f || d[1] !== m || d[2] !== c || d[3] !== g
          ? ((e = () => {
              c.get(_.p) === m && g.hangUp(f.target, f)
            }),
            (d[0] = f),
            (d[1] = m),
            (d[2] = c),
            (d[3] = g),
            (d[4] = e))
          : (e = d[4]),
        d[5] !== f ? ((t = "recording" === f.phase ? (0, q.SF)(f) : D[f.phase]), (d[5] = f), (d[6] = t)) : (t = d[6]),
        d[7] !== t ? ((r = (0, n.jsx)(u.A, { ...t })), (d[7] = t), (d[8] = r)) : (r = d[8]),
        d[9] !== v || d[10] !== e || d[11] !== r
          ? ((l = (0, n.jsx)(h.$, { disabled: v, onClick: e, children: r })),
            (d[9] = v),
            (d[10] = e),
            (d[11] = r),
            (d[12] = l))
          : (l = d[12]),
        l
      )
    }
  },
  K5m7(e, t, r) {
    var n = r("iy6j"),
      a = r("fo2r"),
      i = r("meUz"),
      o = r("ASxG"),
      s = r("Kwur"),
      l = r("l6Li"),
      d = r("OWtl"),
      c = r("EuKM")
    let u = (0, a.bD)(d.u, (e) => []),
      g = o.Ikc({
        sessionId: o.YjP(),
        meetingId: o.YjP().min(1).optional(),
        startRejected: o.zMY().optional(),
        cancelPendingStart: o.zMY().optional(),
      })
    function f(e) {
      return `dot-local-record-end:${JSON.stringify([e.accountId, e.userId])}`
    }
    async function p(e, t, r, n) {
      if (!r) return navigator.locks.request(e, { ifAvailable: !0 }, n)
      let a = AbortSignal.timeout(500),
        i = !1
      try {
        await navigator.locks.request(e, { signal: AbortSignal.any([t, a]) }, (e) => ((i = !0), n(e)))
      } catch (e) {
        if (i || !a.aborted || t.aborted) throw e
        await n(null)
      }
    }
    function h(e, t, r, n, a, o) {
      let s = `${f(t)}:${r}`
      return p(s, n, o?.resume === !0, async (l) => {
        n.throwIfAborted()
        let d = o?.finish,
          c = l || d ? await e.listPendingEnds(t) : []
        n.throwIfAborted()
        let u = c.find((e) => e.sessionId === r),
          g = null != localStorage.getItem(s)
        if (d && !g && (!u || (!u.active && u.meetingId === d.meetingId && "legacy" !== u.protocol)))
          return void d.onEnding?.()
        if (!l) throw Error("Another window owns this meeting")
        let f = u?.protocol ?? (u?.active ? "reconnect" : o?.protocol)
        if (
          o?.resume &&
          (!u?.meetingId ||
            u.active?.dotId !== o.dotId ||
            (d && u.meetingId !== d.meetingId) ||
            "reconnect" !== f ||
            (null != o.protocol && o.protocol !== f))
        )
          throw Error("Recording is no longer resumable")
        if ((!o?.resume && (u || (o && c.some(({ active: e }) => e?.dotId === o.dotId)))) || g)
          throw Error("Recording session already exists")
        let p = u ?? { sessionId: r, ...(f && { protocol: f }) },
          h = !1,
          v = Promise.resolve(),
          w = async (n) => {
            if (n.sessionId !== r) throw Error("Recording receipt belongs to another session")
            if ((null != n.protocol && n.protocol !== f) || ("legacy" === f && null != n.active))
              throw Error("Recording protocol changed")
            let a =
                h && n.active
                  ? { sessionId: r, meetingId: n.meetingId, ...(f && { protocol: f }) }
                  : { ...n, ...(f && { protocol: f }) },
              i = e.writePendingEnd(t, r, a)
            if (n.localOnly) return i
            ;((v = i.then(
              () => {
                p = a
              },
              () => {},
            )),
              await i)
          }
        await a({
          resumedMeetingId: u?.meetingId,
          remember: w,
          admitAudio: () => w({ ...p, cancelPendingStart: !1 }),
          async markEnding() {
            ;((h = !0), await v, p.active && (await w(p)))
          },
          clear: () => e.writePendingEnd(t, r, null),
          postEnd: async (r, n) => (await (0, i._qC)(v, r), m(t, p, r, n ? e : void 0)),
        })
      })
    }
    async function m(e, t, r, n) {
      r.throwIfAborted()
      let a = t.cancelPendingStart || null == t.meetingId,
        o = (e) => {
          if (202 === e && a) throw Error("Record End is unconfirmed")
        },
        d = n?.postPendingEnd?.(e, t.sessionId)
      if (d) {
        let { response: t } = await (0, i._qC)(d, r)
        if (null != t)
          return (
            o(t.status),
            t.backupReady && window.dispatchEvent(new CustomEvent(l.x2, { detail: e })),
            new Response(t.body, {
              status: t.status,
              headers: {
                ...(t.meetingId && { "X-Record-Local-Meeting-ID": t.meetingId }),
                ...(t.fencedSessionId && { "X-Record-Local-Start-Fenced": t.fencedSessionId }),
                ...(t.retryAfter && { "Retry-After": t.retryAfter }),
              },
            })
          )
      }
      let c = await s.Request.postResponse("/record/local-meetings/{session_id}/end", {
        parameters: {
          path: { session_id: t.sessionId },
          query: a ? { cancel_pending_start: !0 } : { accept_async: !0 },
        },
        expectedIdentity: e,
        signal: r,
        returnErrorResponse: !0,
        redirect: "error",
      })
      return (o(c.status), c)
    }
    r.d(
      t,
      {},
      {
        $d: async function (e, t, r, a) {
          let o = [],
            s = f(t),
            l = a ? [] : Object.keys(localStorage).filter((e) => e === s || e.startsWith(`${s}:`)),
            d = (await e.listPendingEnds(t)).filter(
              (e) => !a || ((!e.startRejected || e.backupAfterRejectedStart) && !e.active && a.has(e.sessionId)),
            ),
            c = new Set([...l, ...d.map(({ sessionId: e }) => `${s}:${e}`)]),
            u = new Set(d.filter((e) => e.active).map(({ sessionId: e }) => `${s}:${e}`)),
            h = await Promise.allSettled(
              Array.from(c, (l) =>
                p(l, r, u.has(l), async (d) => {
                  if ((r.throwIfAborted(), !d)) return
                  let c = localStorage.getItem(l),
                    u = l === s ? void 0 : (await e.listPendingEnds(t)).find(({ sessionId: e }) => l === `${s}:${e}`)
                  if (a && (!u || (u.startRejected && !u.backupAfterRejectedStart))) return
                  if (u?.active && u.meetingId && "legacy" !== u.protocol) {
                    a || o.push(u)
                    return
                  }
                  let f = u ?? (null == c ? null : g.parse(JSON.parse(c)))
                  if (null == f) return
                  if (l !== s && l !== `${s}:${f.sessionId}`)
                    throw Error("Recording journal belongs to another session")
                  let p = AbortSignal.any([r, AbortSignal.timeout(3e4)])
                  if (u?.localOnly) {
                    let r = e.postPendingEnd?.(t, u.sessionId)
                    if (!r || !(await (0, i._qC)(r, p)).settledLocally)
                      throw Error("Local recording recovery unavailable")
                  } else await (0, n.Cu)(f, (r, n, a) => m(t, f, a, u ? e : void 0), p)
                  ;(null != u && (await e.writePendingEnd(t, f.sessionId, null)),
                    null != c && localStorage.removeItem(l))
                }),
              ),
            )
          r.throwIfAborted()
          let v = h.find((e) => "rejected" === e.status)
          if (v && !o.length) throw v.reason
          return a ? c.size > 0 : o
        },
        M6: u,
        Rc: h,
        tH: class extends Error {},
        vW: async function (e, t, r, a) {
          let i = e.get(u, r)
          if (
            !a.active ||
            !a.meetingId ||
            "legacy" === a.protocol ||
            a.ending ||
            !i.includes(a) ||
            !(0, c.jX)(e.get, r)
          )
            return
          let o = { ...a, ending: !0 }
          e.set(
            u,
            r,
            i.map((e) => (e === a ? o : e)),
          )
          try {
            await (async function (e, t, r, a) {
              if (!r.active || !r.meetingId || "legacy" === r.protocol) return
              let i = AbortSignal.timeout(3e4)
              return h(
                e,
                t,
                r.sessionId,
                i,
                async (e) => {
                  ;(await e.markEnding(), a?.(), await (0, n.Cu)(r, (t, r, n) => e.postEnd(n, !0), i), await e.clear())
                },
                { ...r.active, resume: !0, protocol: "reconnect", finish: { meetingId: r.meetingId, onEnding: a } },
              )
            })(t, r, a, () => {
              let t = e.get(u, r)
              e.set(
                u,
                r,
                t.filter((e) => e !== o),
              )
            })
          } catch (n) {
            let t = e.get(u, r)
            if (t.includes(o))
              throw (
                e.set(
                  u,
                  r,
                  t.map((e) => (e === o ? a : e)),
                ),
                n
              )
          }
        },
      },
    )
  },
  etV4(e, t, r) {
    r.d(t, {
      l5: () => ex,
      M0: () => eI,
      R1: () => eC,
      mq: () => eA,
      lj: () => eS,
      V4: () => eM,
      tD: () => eR,
      SF: () => ey,
    })
    var n = r("RqCy"),
      a = r("fo2r"),
      i = r("F5fM"),
      o = r("meUz"),
      s = r("AApV"),
      l = r("H5Qk"),
      d = r("aPDL"),
      c = r("E8Sp"),
      u = r("gBBO"),
      g = r("SGsN"),
      f = r("kRSx"),
      p = r("svjy"),
      h = r("FIOs"),
      m = r("bUGG"),
      v = r("dAYd"),
      w = r("F2MO"),
      b = r("bAhY"),
      y = r("OWtl"),
      _ = r("OMIV"),
      I = r("liTb"),
      A = r("EuKM"),
      E = r("FnNI"),
      S = r("lQAr")
    let M = (0, n.Es)(y.u, (e) => e.signal$(null, []))
    function k(e, t, r, n) {
      e.resolve(M).set((e) => e.flatMap((e) => (e.sessionId !== t || e.target !== r ? [e] : n ? [{ ...e, ...n }] : [])))
    }
    var R = r("W4eN"),
      C = r("Bqj4"),
      x = r("iy6j")
    async function j(e, t, r, n, a, i) {
      let o,
        s,
        l,
        { peerConnection: d } = e,
        c = t.toLowerCase(),
        u = new AbortController(),
        g = !1,
        f = !1,
        p = (e, t) => {
          try {
            i?.onFailure?.(e, t)
          } catch {}
        },
        h = () => {
          f || ((f = !0), e.stop())
        },
        m = () => {
          ;(b(), i || h())
        },
        v = () => {
          ;(m(), g && i?.onInterrupted(Error("Meeting audio connection interrupted")))
        },
        w = () => {
          ;["closed", "failed", "disconnected"].includes(d.connectionState) &&
            (v(), g || p("peer_disconnected", (s = u.signal.reason)))
        },
        b = () => {
          ;(a.removeEventListener("abort", m),
            d.removeEventListener("connectionstatechange", w),
            o?.track.removeEventListener("ended", v),
            u.abort())
          let e = o
          ;((o = void 0), e?.stop())
        },
        y = () => {
          ;(a.throwIfAborted(), u.signal.throwIfAborted())
        }
      ;(a.addEventListener("abort", m, { once: !0 }), d.addEventListener("connectionstatechange", w))
      let _ = "validate_peer",
        I = (e) => (t) => {
          throw ((l ??= e), t)
        }
      try {
        ;(w(), y())
        let [t, ...a] = d.getTransceivers()
        if (
          a.length > 0 ||
          !t ||
          ("sendonly" !== t.direction && !(i && "sendrecv" === t.direction)) ||
          "audio" !== t.receiver.track.kind ||
          null !== t.sender.track
        )
          throw Error("Meeting requires one empty send-only audio sender")
        _ = "prepare_offer"
        let s = await e.offer
        ;(y(), (_ = "start_request"))
        let l = await r({ client_session_id: c, offer_sdp: s }, u.signal)
        if ((y(), (_ = "validate_admission"), l.session_id.toLowerCase() !== c || !l.call_id || !l.answer_sdp))
          throw Error("Record did not confirm the original meeting session")
        _ = "apply_remote_answer"
        let f = d.setRemoteDescription({ type: "answer", sdp: l.answer_sdp })
        if (i) {
          var A, E
          let e = Promise.resolve(f).catch(I("apply_remote_answer")),
            t = ((A = d),
            ((E = u.signal).throwIfAborted(), "connected" === A.connectionState)
              ? Promise.resolve()
              : new Promise((e, t) => {
                  let r = () => {
                      ;(A.removeEventListener("connectionstatechange", a), E.removeEventListener("abort", n))
                    },
                    n = () => {
                      ;(r(), t(E.reason))
                    },
                    a = () => {
                      "connected" === A.connectionState && (r(), e())
                    }
                  ;(A.addEventListener("connectionstatechange", a), E.addEventListener("abort", n, { once: !0 }))
                })).catch(I("wait_for_connection")),
            r = () => (y(), i.attach(u.signal)),
            n = i.attachAfterConnection ? Promise.all([e, t]).then(r) : r()
          await Promise.all([e, n.catch(I("attach_request")), t])
        } else await f
        if (
          (y(),
          (_ = "validate_negotiated_direction"),
          "sendonly" !== t.currentDirection && !(i && "sendrecv" === t.currentDirection))
        )
          throw Error("Record did not accept a send-only audio track")
        if (
          ((_ = "acquire_input"),
          (o = await n(u.signal)),
          y(),
          (_ = "validate_input"),
          "audio" !== o.track.kind || "live" !== o.track.readyState)
        )
          throw Error("Meeting audio input is unavailable")
        return (
          o.track.addEventListener("ended", v, { once: !0 }),
          (_ = "replace_track"),
          await t.sender.replaceTrack(o.track),
          y(),
          (g = !0),
          {
            callId: l.call_id,
            stop: () => {
              ;(b(), h())
            },
          }
        )
      } catch (e) {
        throw ((void 0 === s || e !== s) && p(l ?? _, e), m(), e)
      }
    }
    var q = r("Kwur"),
      L = r("l6Li"),
      D = r("HSv8"),
      O = r("rBG6"),
      P = r("WFY2"),
      F = r("eShZ"),
      U = r("lENN"),
      T = r.p + "assets/workers/record-audio-worklet.e3543761.js"
    class N extends Error {
      recovery
      constructor(e, t) {
        ;(super("Meeting input could not start", { cause: t }),
          (this.name = t instanceof Error ? t.name : "Error"),
          (this.recovery = "NotAllowedError" === this.name ? e : "other"))
      }
    }
    let $ = { mandatory: { chromeMediaSource: "desktop" } }
    var B = r("LPKZ"),
      V = r.n(B),
      X = r("nv9R")
    class G extends Error {}
    async function K(e, t, r, n, a) {
      n.throwIfAborted()
      let i = new OfflineAudioContext(1, Math.ceil(r.length / 2), 24e3),
        s = i.createBufferSource()
      ;((s.buffer = i.createBuffer(1, r.length, 48e3)),
        s.buffer.copyToChannel(r, 0),
        s.connect(i.destination),
        s.start())
      let l = await i.startRendering()
      n.throwIfAborted()
      let d = (0, X.Du)(l.getChannelData(0)),
        c = (0, X.QD)(d.byteLength, 24e3),
        u = new Uint8Array(c.byteLength + d.byteLength)
      ;(u.set(new Uint8Array(c)), u.set(d, c.byteLength))
      for (let r = 1e3; ; r = Math.min(2 * r, 3e4)) {
        n.throwIfAborted()
        let i = AbortSignal.timeout(45e3)
        try {
          let r = await (function (r) {
            let n
            return (
              "gapId" in a
                ? (n = { "X-Record-Gap-ID": a.gapId, "X-Record-Gap-Start-Ms": String(a.startMs), [o.zBc]: t.accountId })
                : a.continues && (n = { "X-Record-Opening-Continues": "true" }),
              q.Request.postResponse("/record/local-meetings/{session_id}/opening-audio", {
                parameters: { path: { session_id: e } },
                binaryBody: { bytes: u, contentType: "audio/wav" },
                expectedIdentity: t,
                redirect: "error",
                signal: r,
                additionalHeaders: n,
              })
            )
          })(AbortSignal.any([n, i]))
          if (204 !== r.status || r.redirected) throw Error("Record audio upload is unconfirmed")
          return
        } catch (e) {
          if ((n.throwIfAborted(), !i.aborted && !(0, v.NM)(e))) throw e
          await scheduler.postTask(V(), {
            signal: n,
            delay: Math.max(r, e instanceof F.FetchError ? (e.retryAtMs ?? 0) - Date.now() : 0),
          })
        }
      }
    }
    function z(e) {
      return e instanceof F.FetchError && 409 === e.responseStatus && "gap_audio_disabled" === e.errorCode
    }
    class H {
      sessionId
      identity
      failed
      pending = []
      pendingBytes = 0
      lifetime = new AbortController()
      signal
      batch = new AbortController()
      offsetMs
      active
      writable = !1
      expiry
      lostGapAudio = !1
      gateDisabled = !1
      constructor(e, t, r, n) {
        ;((this.sessionId = e),
          (this.identity = t),
          (this.failed = n),
          (this.signal = AbortSignal.any([r, this.lifetime.signal])),
          this.signal.addEventListener("abort", () => this.clear(), { once: !0 }))
      }
      countsAsLoss(e) {
        return !this.gateDisabled || "gapOverflow" === e || !e.liveStopTail
      }
      clear() {
        ;((this.lostGapAudio = this.lostGapAudio || this.pending.some((e) => this.countsAsLoss(e))),
          (this.pending.length = 0),
          (this.pendingBytes = 0),
          clearTimeout(this.expiry),
          (this.expiry = void 0))
      }
      cancel() {
        this.lifetime.abort()
      }
      append(e) {
        if (this.signal.aborted) {
          this.lostGapAudio = this.lostGapAudio || this.countsAsLoss(e)
          return
        }
        if ("gapOverflow" === e) {
          ;((this.lostGapAudio = !0), this.failed(Error("Meeting gap capture exceeded its message limit"), !1))
          return
        }
        if (this.pendingBytes + e.samples.byteLength > 0x8000000) {
          ;((this.lostGapAudio = !0), this.dropBatch(Error("Meeting gap upload memory limit reached")))
          return
        }
        ;(this.expiry || (this.expiry = setTimeout(() => this.dropBatch(Error("Meeting gap upload expired")), 9e5)),
          this.pending.push(e),
          (this.pendingBytes += e.samples.byteLength),
          this.pump())
      }
      get needsOffset() {
        return this.pending.length > 0 && null == this.offsetMs && !this.signal.aborted
      }
      get hasUnconfirmedAudio() {
        return this.lostGapAudio
      }
      setOffset(e) {
        this.offsetMs = e
      }
      pause() {
        this.writable = !1
      }
      async flush() {
        for (this.writable = !0, this.pump(); this.active;) await this.active
      }
      dropBatch(e) {
        ;(this.batch.abort(), this.clear(), (this.batch = new AbortController()), this.failed(e, !1))
      }
      pump() {
        if (!this.active && this.writable && null != this.offsetMs && this.pending.length && !this.signal.aborted) {
          let e = AbortSignal.any([this.signal, this.batch.signal])
          this.active = this.upload(this.offsetMs, e)
            .catch((t) => {
              e.aborted || ((this.gateDisabled = z(t)), this.cancel(), this.failed(t, !0))
            })
            .finally(() => {
              ;((this.active = void 0), this.pump())
            })
        }
      }
      async upload(e, t) {
        for (; this.writable && this.pending.length;) {
          let { startFrame: r, samples: n, chunkCount: a } = this.nextClip(),
            i = Math.max(0, Math.round(e + (1e3 * r) / 48e3))
          ;(await (0, o._qC)(K(this.sessionId, this.identity, n, t, { gapId: (0, d.A)(), startMs: i }), t),
            t.throwIfAborted(),
            this.pending.splice(0, a),
            (this.pendingBytes -= n.byteLength))
        }
        this.pending.length || this.clear()
      }
      nextClip() {
        let e = this.pending[0],
          t = e.samples.length,
          r = 1
        for (; r < this.pending.length; r++) {
          let n = this.pending[r]
          if (n.startFrame !== e.startFrame + t || t + n.samples.length > 288e4) break
          t += n.samples.length
        }
        if (1 === r) return { ...e, chunkCount: r }
        let n = new Float32Array(t)
        for (let t of this.pending.slice(0, r)) n.set(t.samples, t.startFrame - e.startFrame)
        return { startFrame: e.startFrame, samples: n, chunkCount: r }
      }
    }
    var W = r("K5m7"),
      Y = r("ASxG"),
      Q = r("w5lF")
    let J = [0, 2e3, 4e3, 8e3, 16e3, 24e3],
      Z = Y.Ikc({ session_id: Y.YjP(), meeting_id: Y.YjP().min(1) }),
      ee = Z.extend({
        note_id: Y.YjP()
          .min(1)
          .optional()
          .catch(void 0),
        page_id: Y.YjP()
          .min(1)
          .optional()
          .catch(void 0),
      }),
      et = Z.extend({ call_id: Y.YjP().min(1), answer_sdp: Y.YjP().min(1) })
    class er extends Error {}
    class en extends er {}
    class ea extends er {}
    async function ei(e, t = !0) {
      if (403 === e.status && (0, F.ZB)(e.headers))
        throw (e.body?.cancel().catch(() => {}), TypeError("Record challenged by Cloudflare"))
      if (401 === e.status || 403 === e.status) return "access"
      if (![404, 409, 422].includes(e.status) || e.redirected) return
      let r = await e
          .clone()
          .json()
          .catch(() => null),
        n = "object" == typeof r && null != r && "detail" in r ? r.detail : void 0
      return "Dot Voice control unavailable" === n ||
        "Dot Voice allocation rejected" === n ||
        (404 !== e.status && "Dot voice allocation changed" === n)
        ? "voice"
        : 409 === e.status &&
            ("Voice attempt is not available" === n ||
              "Voice attempt predecessor changed" === n ||
              "Voice attempt identity changed" === n ||
              "Voice attempt superseded" === n)
          ? "conflict"
          : eo(n, t)
            ? "access"
            : void 0
    }
    function eo(e, t) {
      return (
        "Personal Dot not found" === e || "Local meetings unavailable" === e || (t && "Local meeting not found" === e)
      )
    }
    function es(e, t, r = !0) {
      return (
        401 === t ||
        403 === t ||
        (e instanceof F.FetchError &&
          !(0, v.NM)(e) &&
          (401 === e.responseStatus ||
            403 === e.responseStatus ||
            (404 === e.responseStatus && e.diagnosticError instanceof Q.rX && eo(e.diagnosticError.detail, r))))
      )
    }
    async function el(e, t, r = !0) {
      let n = await (0, o._qC)(ei(e, r), t)
      if ("conflict" === n) throw new ea("Record can no longer use this Voice attempt")
      return n
    }
    async function ed(e, t) {
      if (!e.ok || e.redirected) {
        if (e.redirected || (e.status >= 400 && e.status < 500 && 408 !== e.status && 429 !== e.status)) {
          if ((await el(e, t)) === "voice") throw new er("Dot Voice control unavailable")
          throw new en("Record declined the voice connection")
        }
        throw Error("Voice connection unavailable")
      }
    }
    async function ec(e, t, r) {
      let n = await (0, o._qC)(
        q.Request.postResponse("/record/local-meetings/{session_id}/voice-attempts/resume", {
          ...(0, S.Nu)(e, r),
          parameters: { path: { session_id: t } },
          redirect: "error",
          returnErrorResponse: !0,
        }),
        r,
      )
      await ed(n, r)
      let a = Y.Ikc({
        generation: Y.aig().int().nonnegative(),
        call_id: Y.YjP().min(1).nullable(),
        elapsed_ms: Y.aig().int().nonnegative(),
      }).parse(await (0, o._qC)(n.json(), r))
      return (r.throwIfAborted(), a)
    }
    class eu extends Error {}
    let eg = new Set([
      "Error",
      "TypeError",
      "SyntaxError",
      "RangeError",
      "AbortError",
      "InvalidAccessError",
      "InvalidModificationError",
      "InvalidStateError",
      "NetworkError",
      "NotAllowedError",
      "NotFoundError",
      "NotReadableError",
      "NotSupportedError",
      "OperationError",
      "OverconstrainedError",
      "QuotaExceededError",
      "RTCError",
      "SecurityError",
      "TimeoutError",
    ])
    class ef extends Error {}
    let ep = new DOMException("Meeting recording is disabled", "AbortError"),
      eh = new DOMException("Meeting access revoked", "AbortError")
    function em(e) {
      if (e instanceof F.FetchError) return "FetchError"
      let t = "object" == typeof e && null != e && "name" in e ? e.name : void 0
      return "string" == typeof t && eg.has(t) ? t : "Unknown"
    }
    var ev = r("cXsl")
    let ew = (0, n.Es)(y.u, (e) => e.signal$(null, null)),
      eb = (0, l.YK)({
        recording: { id: "meetings.profile.endRecording", defaultMessage: "Stop listening" },
        local: { id: "meetings.profile.stopLocalRecording", defaultMessage: "Stop listening" },
      })
    function ey(e) {
      return e?.phase === "recording" && "local" === e.voice ? eb.local : eb.recording
    }
    let e_ = (0, l.YK)({
        voiceUnavailable: {
          id: "meetings.profile.recordVoiceUnavailable",
          defaultMessage: "Live transcription is unavailable. Listening continues on this device.",
        },
        backupIncomplete: {
          id: "meetings.profile.recordBackupIncomplete",
          defaultMessage: "Couldn\u2019t save the full audio backup for this meeting.",
        },
        backupUnavailable: {
          id: "meetings.profile.recordBackupUnavailable",
          defaultMessage: "The audio backup is unavailable.",
        },
        openingMissing: {
          id: "meetings.profile.recordOpeningMissing",
          defaultMessage: "The transcript may be missing the start of this meeting.",
        },
        gapRecoveryUnavailable: {
          id: "meetings.profile.recordGapRecoveryUnavailable",
          defaultMessage: "Audio from interruptions may be missing from this meeting.",
        },
        microphone: {
          id: "meetings.profile.microphoneDenied",
          defaultMessage: "Allow microphone access in your device settings, then try again.",
        },
        systemAudio: {
          id: "meetings.profile.systemAudioDenied",
          defaultMessage: "Allow access to system audio in your device settings, then try again.",
        },
        other: {
          id: "meetings.profile.recordStartFailed",
          defaultMessage: "Couldn\u2019t start listening. Try again.",
        },
        interrupted: {
          id: "meetings.profile.recordInterrupted",
          defaultMessage: "Listening was interrupted. Try again.",
        },
        workspace: {
          id: "meetings.profile.workspaceRecordingUnavailable",
          defaultMessage: "Listening is unavailable in this workspace.",
        },
      }),
      eI = (0, a.bD)(y.u, (e) => null),
      eA = (0, a.un)(y.u, ({ get: e }) => {
        let t = e(w.di)
        return e(f.Yz) || t?.starting === !0 || t?.awaitingRecordingCorrelation === !0 || t?.activeSessionId != null
      })
    function eE(e, t) {
      let { target: r } = e
      return (
        (0, u.s)(r, t) &&
        r.dotId === t.dotId &&
        (!0 === e.followsDot || r.locator.conversationId === t.locator.conversationId)
      )
    }
    function eS(e, t, r) {
      return eE(e, t) && ek(e.calendarSelection?.occurrence, r)
    }
    function eM(e, t, r) {
      return (
        !!e.meetingId && "legacy" !== e.protocol && e.active?.dotId === t.dotId && ek(e.active.calendarOccurrence, r)
      )
    }
    function ek(e, t) {
      if (!t) return !0
      let r = t.calendarSelection?.occurrence
      return e && r ? (0, E.Qc)(e, r) : e === r
    }
    let eR = (0, a.T1)(y.u, (e, { scope: t }) => {
      let r,
        n = new Set(),
        a = t.resolve(R.v),
        l = { foreground: null, workspaceDenial: null },
        f = l,
        w = (0, i.mb)(t, { read: () => f, getServerSnapshot: () => l }),
        y = (e, n) => {
          let a
          r?.()
          let i = t.get(c.gM).pathname,
            o = !1,
            s = !0,
            l = () => {
              ;((s = !1), a?.(), (r = void 0))
            }
          ;((r = l),
            (a = t.watch(({ get: t }) => {
              let { foreground: r } = t(w.at("state"))
              if (r?.id !== e || !(0, A.jX)(t, r.target)) return void l()
              let a = t(c.gM).pathname
              if (a !== (0, I.xP)(r.target.dotId)) {
                ;(o || a !== i) && l()
                return
              }
              o = !0
              let s = t(eI, n)
              s && (l(), s.open())
            })),
            s || a())
        }
      function E(e, t = null) {
        ;((f = { foreground: e, workspaceDenial: t }), a.set(e && eC(e) ? e.target : null), w.publish("state"))
      }
      let B = () => {
        for (let e of (r?.(), n)) e.abort(new W.tH())
      }
      return w.own(
        {
          state$: w.at("state"),
          openControls: y,
          async start(
            e,
            r,
            { link: a, agreement: i, toolbar: l, onStartupResult: b, onReminderCancelled: R, resumeId: X } = {},
          ) {
            var Y
            let Q = f.foreground
            if (Q) return eS(Q, e, l)
            if (t.get(eA) || l?.isSelectionCurrent?.() === !1) return !1
            let Z = { accountId: e.accountId, userId: e.userId },
              eo = t.get(W.M6, Z).find((t) => eM(t, e, l))
            if (eo?.ending || (X && eo?.sessionId !== X)) return !1
            let eg = new AbortController(),
              eb = eo?.sessionId ?? (0, d.A)(),
              ey = (0, ev.X)(t, eb, null != eo),
              eI = (e) => {
                let r = t.get(W.M6, Z).filter((e) => e.sessionId !== eb)
                t.set(W.M6, Z, e ? [...r, e] : r)
              },
              eE = l?.calendarSelection && structuredClone(l.calendarSelection),
              ek = l?.panel,
              eR = { id: eb, target: e, calendarSelection: eE, reminder: ek?.reminder },
              eC = t.watch(({ get: e }) => {
                ;((a && eE && !e(_.JW, "2072018207")) || ((0, A.jX)(e, Z) && (0, C.AH)(e(S.jK).data))) && eg.abort(ep)
              }),
              ex = t.watch(({ get: e }) => {
                e(eA) && eg.abort(eh)
              }),
              ej = !1,
              eq = (e) => {
                let t = e(w.at("state")).foreground
                return t?.id === eb ? !0 === t.followsDot : ej
              },
              eL = (0, C.is)(t, e, eq),
              eD = null != a && "tray" !== a.source,
              eO = !eo && !1,
              eP = (e) =>
                !e.aborted && !eg.signal.aborted && a?.isCurrent() !== !1 && (l?.isSelectionCurrent?.() ?? !ek),
              eF = (0, ev.B)(t, eb, "interrupted"),
              eU = !1,
              eT = !1
            function eN(r) {
              ek
                ? ek.startFailed(r, (0, ev.B)(t, eb, r))
                : !eT &&
                  eB() &&
                  eP(eg.signal) &&
                  ((eT = !0),
                  k(t, eb, e, {
                    stoppedAt: Date.now(),
                    startFailure: r,
                    observeError: (0, ev.B)(t, eb, r),
                    calendarTitle: void 0,
                  }),
                  b?.(!1, !0))
            }
            let e$ = (function (e, t, r, n, a, i, s, l, c) {
                let u = c?.panel,
                  g = l?.telemetry,
                  f = () => i?.allowed() === !0,
                  p = (e) => {
                    if (a && !a("cached" === e ? e : void 0)) {
                      if ("voice" === e && a("cached")) throw new eu("Calendar refresh unavailable")
                      throw Error("Calendar occurrence is no longer available")
                    }
                  }
                async function h(e, t, n = !1) {
                  e.throwIfAborted()
                  try {
                    let t = r?.checkStartTarget()
                    if (t) {
                      let n = AbortSignal.any([e, AbortSignal.timeout(3e4)])
                      do (await (0, o._qC)(t, n), n.throwIfAborted(), (t = r?.checkStartTarget()))
                      while (t)
                    }
                  } catch (t) {
                    if ((e.throwIfAborted(), !r || !(0, v.NM)(t) || r.checkStartTarget("cached"))) throw t
                    if (!n) throw new eu("Primary Dot refresh unavailable", { cause: t })
                  }
                  return t()
                }
                return {
                  async runCall(m, w, b, y = (0, d.A)(), _, I, A = !1, E, M = "reconnect", k) {
                    let R,
                      { accountId: C, userId: B, dotId: X } = m,
                      Y = (e, t) => {
                        try {
                          P.v.info("Record local meeting", { safe: { event: e, sessionId: y, ...t } })
                        } catch {}
                      },
                      Q = { accountId: C, userId: B },
                      Z = (0, W.Rc)(
                        e,
                        Q,
                        y,
                        w,
                        async (C) => {
                          let P = new AbortController(),
                            B = new AbortController(),
                            Z = AbortSignal.any([w, P.signal]),
                            eo = t,
                            eg = (e) => {
                              let t = eo
                              ;((eo = void 0), t?.(e))
                            },
                            ev = !1,
                            ew = async (e) => {
                              ;(B.abort(),
                                ev || R || (w.aborted || eg(!1), P.abort("navigation" === e ? new W.tH() : void 0)))
                            },
                            eb = new AbortController(),
                            ey = c?.preparePanel,
                            e_ = h(Z, () =>
                              (r ?? e).confirm(
                                u ? { ...Q, source: "panel" } : Q,
                                ew,
                                n && ((e) => n.present(e, Z)),
                                n?.onConsentRequired,
                                s && ((e) => s(AbortSignal.any([Z, eb.signal]), e)),
                                ...(ey ? [() => ey(AbortSignal.any([Z, eb.signal]))] : []),
                              ),
                            ),
                            eI = await (0, o._qC)(e_, Z)
                              .finally(() => eb.abort())
                              .catch((e) => {
                                throw (
                                  Z.aborted || Y("startup_failed", { stage: "audio_grant", errorName: em(e) }),
                                  e_.then(
                                    (e) => e?.[Symbol.dispose](),
                                    () => {},
                                  ),
                                  e
                                )
                              })
                          if (!eI) return void g?.end("cancelled")
                          g?.granted(M)
                          let eA = () => {
                            ev ||
                              ((ev = !0), w.removeEventListener("abort", eA), eI[Symbol.dispose](), R?.resolve(void 0))
                          }
                          try {
                            let e, t, r, n, s, eo, ew, eb, ey, e_, eM, ek, eR, eC
                            ;(u && (await (0, o._qC)(u.refreshSelection(), Z)), Z.throwIfAborted(), p(), A && E?.())
                            let ex = { sessionId: y, meetingId: C.resumedMeetingId },
                              ej = !1,
                              eq = new Map(),
                              eL = (e, t, r) => {
                                ;(eq.has(t) || eq.set(t, { stage: e, ...r }),
                                  es(t, r?.httpStatus, null != ex.meetingId) && eE())
                              },
                              eD = (e, t) => {
                                Y("startup_failed", { ...(eq.get(t) ?? { stage: e }), errorName: em(t) })
                              },
                              eO = A,
                              eP = !1,
                              eF = !0,
                              eU = !1
                            function eE() {
                              ;((eU = !0), B.abort(), eo?.discard())
                            }
                            let eT = !1,
                              eN = !1,
                              e$ = () => {
                                if (eN || Z.aborted) return
                                eN = !0
                                let e = "unavailable"
                                eo?.active && (e = e0 ? "active" : "pending")
                                let t = { protocol: M, http_status: "429", backup: e }
                                ;(Y("transcription_start_rate_limited", t),
                                  (0, O.dk)(Error("Meeting transcription start rate limited"), {
                                    level: "warning",
                                    fingerprint: ["meetings", "transcription-start-rate-limited"],
                                    tags: t,
                                  }))
                              },
                              eB = async (t, r = !1) => {
                                if ((r && 429 === t.status && e$(), eo)) {
                                  let n = await ei(t, null != ex.meetingId)
                                  ;("voice" === n && (e = t.status),
                                    r && (eT = 429 === t.status || t.status === e),
                                    "access" === n && eE())
                                }
                                return t
                              },
                              eV = null,
                              eX = (e) =>
                                C.postEnd(e, (null != eo || A) && !eU)
                                  .then(eB)
                                  .then((e) => ((t = e.status), (eV = e.headers.get("X-Record-Local-Meeting-ID")), e)),
                              eG =
                                "legacy" === M
                                  ? (0, x.YO)(
                                      y,
                                      {
                                        dot_id: X,
                                        root_thread_id: m.locator.conversationId,
                                        consent: !0,
                                        ...(m.calendarOccurrence && { calendar_occurrence: m.calendarOccurrence }),
                                      },
                                      (e, t, r) => {
                                        let n = {
                                          expectedIdentity: Q,
                                          signal: r,
                                          redirect: "error",
                                          returnErrorResponse: !0,
                                        }
                                        if (t)
                                          return h(
                                            r,
                                            () => (
                                              eO || (p(eo ? "voice" : void 0), E?.()),
                                              (eO = !0),
                                              q.Request.postResponse("/record/local-meetings", {
                                                ...n,
                                                requestBody: t,
                                              }).then((e) => eB(e, !0))
                                            ),
                                          )
                                        let a = { path: { session_id: y } }
                                        if (e === `/record/local-meetings/${y}/attach`)
                                          return h(r, async () => {
                                            let e = eF && !e3 ? { "X-Record-Opening-Audio": "true" } : void 0
                                            eF = !1
                                            let t = await q.Request.postResponse(
                                              "/record/local-meetings/{session_id}/attach",
                                              { ...n, parameters: a, additionalHeaders: e },
                                            )
                                            return ((eP = "true" === t.headers.get("X-Record-Opening-Audio")), eB(t))
                                          })
                                        if (e === `/record/local-meetings/${y}/end`) return eX(r)
                                        throw Error("Unknown Record operation")
                                      },
                                      (e) => (
                                        (ex = e),
                                        e.meetingId && l?.meeting(e.meetingId),
                                        C.remember({
                                          ...e,
                                          ...(e.startRejected && eT && !eU && { backupAfterRejectedStart: !0 }),
                                          cancelPendingStart: !0,
                                        })
                                      ),
                                      eL,
                                    )
                                  : void 0,
                              eK = f() && null != eI.beginDotBackup
                            if (eG)
                              try {
                                r = new D.U("sendrecv")
                              } catch (e) {
                                if (!eK) throw (eD("prepare_peer", e), e)
                                n = e
                              }
                            let ez = new AbortController(),
                              eH = new AbortController(),
                              eW = (0, o.udX)(),
                              eY = !1,
                              eQ = A,
                              eJ = !1,
                              eZ = !1,
                              e0 = !1,
                              e1 = "reconnect" === M && !A && c?.bufferOpening === !0,
                              e4 = "reconnect" === M && !e1,
                              e2 = () => {
                                let e = !e4 && !eY,
                                  t = e0 && eo?.active === !0
                                ;(l?.retainingAudio(ej || e || (t && f())),
                                  g?.updateAudio({ live: ej && !eY, local: t, buffering: e }))
                              },
                              e3 = !1,
                              e5 = new AbortController(),
                              e6 = AbortSignal.any([Z, e5.signal]),
                              e7 = AbortSignal.any([e6, B.signal]),
                              e8 = e4
                                ? new H(y, Q, e7, (e, t) => {
                                    ;(t && s?.discardGaps(),
                                      Y("gap_audio_unconfirmed", { errorName: em(e) }),
                                      es(e)
                                        ? P.abort(eh)
                                        : F.FetchError.hasStatus(e, 409) && !z(e) && _?.("gapRecoveryUnavailable"))
                                  })
                                : void 0,
                              e9 = () =>
                                (ew =
                                  ew ??
                                  (async () => {
                                    ;(eb &&
                                      (await (0, o._qC)(eb, AbortSignal.any([w, AbortSignal.timeout(1e3)])).catch(
                                        () => {},
                                      )),
                                      await (0, o._qC)(eI.release(), w),
                                      eA(),
                                      R && (Y("local_capture_stopped"), g?.captureStopped()))
                                  })().catch((e) => {
                                    throw ((ew = void 0), e)
                                  })),
                              te = () => {
                                !ez.signal.aborted && (ez.abort(), s?.stop(), R || e9().catch(() => {}))
                              },
                              tt = async (e) => {
                                if (eJ) return !0
                                try {
                                  return await h(
                                    e,
                                    () => {
                                      if (!eO) {
                                        p("cached")
                                        try {
                                          E?.()
                                        } catch (e) {
                                          if (e !== v.hj) throw e
                                        }
                                        return eo?.admit(f)
                                      }
                                    },
                                    !0,
                                  )
                                } catch (t) {
                                  e.aborted || (eE(), to(t, "local_capture_target"))
                                  return
                                }
                              },
                              tr = () => {
                                eo && !eJ && !eU && i?.denied() && (eE(), eY && !e3 && to(eh))
                              },
                              tn = async (e, r = e) => {
                                if (e3) return
                                ;((e3 = !0),
                                  g?.end(e ? "stop_requested" : "start_failed"),
                                  e && (l?.delivery("saving"), e8?.pause(), e8 && !ej && eH.abort()),
                                  (!r || eU) && B.abort(),
                                  tr())
                                let n = eo?.active,
                                  a = eZ && n,
                                  i = Z.aborted || eU ? void 0 : eo?.stop(e)
                                ;((eb = i?.checkpoint), i || e || eo?.cancel())
                                let d =
                                    !eG &&
                                    C.markEnding().catch((e) => {
                                      Y("journal_end_intent_failed", { errorName: em(e) })
                                    }),
                                  c = setTimeout(() => e5.abort(), 45e3),
                                  u = !1
                                try {
                                  if (
                                    ("legacy" === M && e && a && !eJ && !eY && ((eY = !0), s?.detachVoice()),
                                    s && ((r && e8 && !Z.aborted) || (e && !eY && (ej || !e4))))
                                  )
                                    try {
                                      ;(await s.finish(e1), Y("tail_drained"))
                                    } catch {
                                      ;(Y("tail_drain_failed"),
                                        (eM = eM ?? new ef("The final meeting audio could not be sent")))
                                    }
                                  if ((te(), r && e8 && eO && !eU))
                                    try {
                                      if (e_ && e8.needsOffset) {
                                        let { meetingId: e } = await (0, o._qC)(e_, e7)
                                        ;((ex = { sessionId: y, meetingId: e }), l?.meeting(e), e8.setOffset(0))
                                      } else if (A && s && e8.needsOffset) {
                                        let e = await ec(m, y, e7)
                                        e8.setOffset(s.captureStartedAt - performance.now() + e.elapsed_ms)
                                      }
                                      await (0, o._qC)(e8.flush(), e7)
                                    } catch (e) {
                                      ;(e_ && !ex.meetingId && es(e) && eE(),
                                        Y("gap_audio_unconfirmed", { errorName: em(e) }))
                                    }
                                  if ((B.abort(), await eR, await d, eO)) {
                                    ;(i && (await eo?.ready), tr())
                                    let t = AbortSignal.timeout(3e4),
                                      r = eG ? await eG.end(t) : await (0, x.Cu)(ex, (e, t, r) => eX(r), t)
                                    if (e && r)
                                      try {
                                        k?.({ meetingId: r })
                                      } catch (e) {
                                        Y("end_note_binding_failed", { errorName: em(e) })
                                      }
                                    e && !ex.meetingId && (eV ? l?.meeting(eV) : (!i || eU) && l?.noNote())
                                  } else if (eo && !eU) {
                                    let e = i && !Z.aborted && (await tt(Z))
                                    if ((e || tr(), !e && !eU && (!Z.aborted || eS())))
                                      return void (await C.remember({ sessionId: y, localOnly: !0 }))
                                  }
                                  ;(!e || eO || i || l?.noNote(),
                                    (u = !0),
                                    eO ? Y("end_confirmed", { httpStatus: t }) : Y("end_skipped_before_start"),
                                    await C.clear())
                                } catch (e) {
                                  Y(u ? "journal_clear_failed" : "end_unconfirmed", { errorName: em(e) })
                                } finally {
                                  if ((clearTimeout(c), e)) {
                                    let e = eN && n && i && !eU
                                    eM || ek || (eY && !e)
                                      ? l?.delivery("incomplete")
                                      : e
                                        ? l?.delivery("backup")
                                        : l?.delivery(eQ || e8?.hasUnconfirmedAudio || !u ? "uncertain" : "sent")
                                  }
                                  ;(i?.finalize(() => l?.backupSaved()), eW.resolve(void 0))
                                }
                              },
                              ta = () => (
                                w.throwIfAborted(),
                                R || ev || ((R = (0, o.udX)()), w.addEventListener("abort", eA, { once: !0 }), tn(!0)),
                                e9()
                              ),
                              ti = () => {
                                e3 ? te() : tn(!1)
                              },
                              to = (e, t = "input_interrupted") => {
                                if (!ez.signal.aborted) {
                                  eJ ||
                                    (eZ && !eU) ||
                                    (e3 ||
                                      Z.aborted ||
                                      (eU
                                        ? l?.startFailed("workspace")
                                        : l?.startFailed(e instanceof N ? e.recovery : "other"),
                                      eg(!1)),
                                    eD(t, e))
                                  let r = e instanceof Error ? e : Error("Meeting connection failed", { cause: e })
                                  eM =
                                    eM ?? (e3 ? new ef("The final meeting audio could not be sent", { cause: r }) : r)
                                  let n = s && !e3 && !Z.aborted
                                  ;(ti(), n && l?.interrupted(eU))
                                }
                              },
                              ts = () => {
                                ;((ej = !0),
                                  e2(),
                                  (eJ = !0),
                                  Y("recording_established"),
                                  eC?.(),
                                  eg(!0),
                                  eo && !eo.active && !e3 && f() && _?.("backupUnavailable"))
                              },
                              tl = () => {
                                ;(g?.backupOnly(), eg(!0), _?.(eN ? "voiceRateLimited" : "voiceUnavailable"))
                              },
                              td = (e, t) => {
                                ;(async () =>
                                  ey && (await ey)
                                    ? eo?.active && i?.canContinue()
                                    : eO
                                      ? eo?.admit(f)
                                      : tt(ez.signal))().then((r) => {
                                  null == r ||
                                    !eY ||
                                    e3 ||
                                    ez.signal.aborted ||
                                    (r ? ((eJ = !0), eC?.(), tl()) : to(e, t))
                                })
                              },
                              tc = (t, r) => {
                                let n = eq.get(t)?.httpStatus,
                                  a = null != n && n === e,
                                  i =
                                    "start_request" === r &&
                                    null != n &&
                                    n >= 400 &&
                                    n < 500 &&
                                    408 !== n &&
                                    429 !== n &&
                                    !a
                                if (eU || i || es(t, n, null != ex.meetingId)) {
                                  ;(eU || eE(), to(t, r))
                                  return
                                }
                                let o =
                                  t === v.hj ||
                                  t instanceof eu ||
                                  "prepare_peer" === r ||
                                  "prepare_offer" === r ||
                                  "peer_disconnected" === r ||
                                  "connection_timeout" === r ||
                                  "apply_remote_answer" === r ||
                                  "wait_for_connection" === r ||
                                  "validate_negotiated_direction" === r ||
                                  "replace_track" === r ||
                                  (("start_request" === r || "attach_request" === r) &&
                                    (t instanceof TypeError ||
                                      (0, v.NM)(t) ||
                                      (null != n &&
                                        (408 === n ||
                                          (409 === n && "attach_request" === r) ||
                                          a ||
                                          429 === n ||
                                          n >= 500))))
                                if (
                                  (e3 && "start_request" === r && o && td(t, r),
                                  !e3 && (eJ || o) && eo?.active && !ez.signal.aborted)
                                ) {
                                  ;(eY || ((eY = !0), (ej = !1), e2(), s?.detachVoice()),
                                    (!eO || null != ex.meetingId || ("start_request" === r && o)) && td(t, r))
                                  return
                                }
                                eY || ez.signal.aborted || to(t, r)
                              }
                            function eS() {
                              return Z.reason instanceof W.tH || Z.reason === v.hj
                            }
                            let tu = () => {
                              if (
                                ((w.reason !== ep &&
                                  w.reason !== eh &&
                                  (!P.signal.aborted || Z.reason instanceof W.tH) &&
                                  (eO || eJ || (eS() && a?.("cached") !== !1))) ||
                                  eE(),
                                ex.meetingId && "reconnect" === M && !e3 && Z.reason instanceof W.tH)
                              ) {
                                ;(eo?.cancel(), (e3 = !0), te(), eW.resolve(void 0))
                                return
                              }
                              ;(eJ ||
                                e3 ||
                                Y("startup_cancelled", {
                                  reason: P.signal.aborted ? "consent_revoked" : "owner_aborted",
                                }),
                                ti())
                            }
                            Z.addEventListener("abort", tu, { once: !0 })
                            try {
                              let e = h(ez.signal, () =>
                                (async function (e, t, r, n = !0, a, i) {
                                  let s, l, d, c, u
                                  e.throwIfAborted()
                                  let g = new AudioContext({ sampleRate: 48e3, sinkId: { type: "none" } }),
                                    f = g.createMediaStreamDestination(),
                                    [p] = f.stream.getAudioTracks(),
                                    h = [],
                                    m = new AbortController(),
                                    v = new AbortController(),
                                    w = new AbortController()
                                  function b() {
                                    for (let e of (w.abort(), h.splice(0)))
                                      (e.removeEventListener("ended", E), e.stop())
                                  }
                                  function y() {
                                    v.signal.aborted ||
                                      (v.abort(),
                                      d &&
                                        (u?.(),
                                        s?.disconnect(d),
                                        (d.port.onmessage = null),
                                        (d.onprocessorerror = null),
                                        d.port.postMessage("stop"),
                                        d.port.close(),
                                        d.disconnect()),
                                      p.stop())
                                  }
                                  function _() {
                                    if (m.signal.aborted) return
                                    ;(m.abort(), e.removeEventListener("abort", _), b(), y())
                                    let t = () => {
                                      g.close().catch(() => {})
                                    }
                                    l ? l.finishCapture().then(t, t) : t()
                                  }
                                  function I(e) {
                                    m.signal.aborted || (_(), t(e))
                                  }
                                  function A(e) {
                                    l && r ? r(e) : I(e)
                                  }
                                  function E() {
                                    I(Error("A meeting audio input ended"))
                                  }
                                  async function S(e, t) {
                                    let r
                                    try {
                                      r = await t()
                                    } catch (t) {
                                      throw (m.signal.throwIfAborted(), new N(e, t))
                                    }
                                    let [n] = r.getAudioTracks()
                                    if (m.signal.aborted || 1 !== r.getTracks().length || n?.readyState !== "live") {
                                      for (let e of r.getTracks()) e.stop()
                                      throw (m.signal.throwIfAborted(), Error("A meeting audio source was unavailable"))
                                    }
                                    return (
                                      h.push(n),
                                      n.addEventListener("ended", E, { once: !0 }),
                                      { source: g.createMediaStreamSource(r), input: n }
                                    )
                                  }
                                  e.addEventListener("abort", _, { once: !0 })
                                  try {
                                    let e,
                                      t,
                                      r = {
                                        echoCancellation: !1,
                                        noiseSuppression: !1,
                                        autoGainControl: !1,
                                        channelCount: 1,
                                      },
                                      [, { source: E, input: M }, { source: k }] = await (0, o._qC)(
                                        Promise.all([
                                          g.audioWorklet.addModule(T),
                                          S("microphone", () =>
                                            (0, U.QX)(
                                              r,
                                              void 0,
                                              void 0,
                                              void 0,
                                              () => m.signal.throwIfAborted(),
                                              m.signal,
                                            ),
                                          ),
                                          S("systemAudio", () =>
                                            navigator.mediaDevices.getUserMedia({ audio: $, video: !1 }),
                                          ),
                                        ]),
                                        m.signal,
                                      )
                                    m.signal.throwIfAborted()
                                    let R = new AudioWorkletNode(g, "codex-record-meeting-buffer", {
                                      numberOfInputs: 2,
                                      channelCount: 1,
                                      channelCountMode: "explicit",
                                      outputChannelCount: [1],
                                      processorOptions: { liveOnly: n, ...(a && { gaps: !0 }) },
                                    })
                                    d = R
                                    let C = (0, o.udX)(),
                                      x = !1,
                                      j = !1,
                                      q = () => "running" === g.state && "live" === M.readyState && !M.muted,
                                      L = () => {
                                        !w.signal.aborted &&
                                          (u ||
                                            "live" !== M.readyState ||
                                            !M.enabled ||
                                            M.muted ||
                                            (E.connect(R, 0, 1), (u = () => E.disconnect(R))),
                                          x && q()
                                            ? (clearTimeout(e),
                                              (e = void 0),
                                              M.enabled && !j && ((j = !0), C.resolve(void 0)))
                                            : j &&
                                              M.enabled &&
                                              null == e &&
                                              (e = setTimeout(() => {
                                                ;((e = void 0),
                                                  w.signal.aborted ||
                                                    !M.enabled ||
                                                    q() ||
                                                    I(Error("Meeting microphone was interrupted")))
                                              }, 2e3)))
                                      },
                                      D = { signal: w.signal }
                                    ;(w.signal.addEventListener("abort", () => clearTimeout(e), { once: !0 }),
                                      M.addEventListener("mute", L, D),
                                      M.addEventListener("unmute", L, D),
                                      g.addEventListener("statechange", L, D))
                                    let O = (0, o.udX)()
                                    n && O.resolve(0)
                                    let P = (0, o.udX)()
                                    R.onprocessorerror = () => A(Error("Meeting audio processor stopped"))
                                    let F = performance.now()
                                    R.port.onmessage = ({ data: e }) => {
                                      if ("object" == typeof e) {
                                        if ("capturingAt" in e) {
                                          ;((F = performance.now() - 1e3 * (g.currentTime - e.capturingAt)),
                                            (x = !0),
                                            L())
                                          return
                                        }
                                        if ("uncoveredCaptureStartMs" in e) return void i?.(e)
                                        if ("startFrame" in e) {
                                          ;(R.port.postMessage("gapReceived"), a?.(e))
                                          return
                                        }
                                        ;(t?.resolve(e), (t = void 0))
                                      } else
                                        "gapOverflow" === e
                                          ? a?.(e)
                                          : "capturing" === e
                                            ? ((x = !0), L())
                                            : "drained" === e
                                              ? P.resolve(void 0)
                                              : "overflow" === e &&
                                                A(Error("Meeting audio connection exceeded the local buffer"))
                                    }
                                    let N = g.currentTime
                                    return (
                                      (s = (function (e, t, r, n, a = "explicit") {
                                        let i = e.createGain()
                                        return (
                                          (i.gain.value = 0.5),
                                          "explicit" === a && ((i.channelCountMode = "explicit"), (i.channelCount = 1)),
                                          t.connect(i),
                                          r.connect(i),
                                          i.connect(n),
                                          i
                                        )
                                      })(g, E, k, R)),
                                      L(),
                                      R.connect(f),
                                      await (0, o._qC)(
                                        Promise.all([g.resume(), C.promise]),
                                        AbortSignal.any([m.signal, AbortSignal.timeout(5e3)]),
                                      ),
                                      {
                                        track: p,
                                        captureStartedAt: F,
                                        setVoiceLive: (e) => R.port.postMessage(e ? "live" : "gap"),
                                        discardGaps: () => R.port.postMessage("discardGaps"),
                                        recordBackup: (e, t) => {
                                          if ((m.signal.throwIfAborted(), l || c))
                                            throw Error("Meeting backup is unavailable")
                                          return (l = (function (e, t, r, n, a) {
                                            let i,
                                              s = new AudioWorkletNode(e, "meeting-backup-pcm", {
                                                numberOfInputs: 2,
                                                channelCount: 1,
                                                channelCountMode: "explicit",
                                                outputChannelCount: [1],
                                              }),
                                              l = (0, o.udX)(),
                                              d = Promise.resolve(),
                                              c = 0,
                                              u = !1,
                                              g = !1
                                            function f() {
                                              u ||
                                                ((u = !0),
                                                g && s.port.postMessage("cancel"),
                                                clearTimeout(i),
                                                t.disconnect(s),
                                                r.disconnect(s),
                                                s.disconnect(),
                                                s.port.close(),
                                                (s.onprocessorerror = null),
                                                (s.port.onmessage = null),
                                                l.resolve(void 0))
                                            }
                                            function p(e) {
                                              g ||
                                                ((g = !0), f(), a(Error("Could not save meeting audio", { cause: e })))
                                            }
                                            function h() {
                                              return (
                                                u ||
                                                  null != i ||
                                                  (s.port.postMessage("stop"),
                                                  (i = setTimeout(() => p(Error("Meeting audio did not flush")), 1e3))),
                                                l.promise
                                              )
                                            }
                                            return (
                                              (s.port.onmessage = ({ data: e }) => {
                                                "stopped" === e
                                                  ? f()
                                                  : "overflow" === e
                                                    ? p(Error("Meeting audio storage could not keep up"))
                                                    : (d = d
                                                        .then(async () => {
                                                          !g &&
                                                            (await n(c++, new Uint8Array(e)),
                                                            u || s.port.postMessage("written"))
                                                        })
                                                        .catch(p))
                                              }),
                                              (s.onprocessorerror = p),
                                              t.connect(s, 0, 0),
                                              r.connect(s, 0, 1),
                                              s.connect(e.destination),
                                              {
                                                finishCapture: h,
                                                finish: async () => (await h(), await d, !g && c > 0),
                                                cancel() {
                                                  ;((g = !0), f())
                                                },
                                              }
                                            )
                                          })(g, E, k, e, t))
                                        },
                                        detachVoice: y,
                                        setPaused: (e) => {
                                          for (let t of ((n && !a) ||
                                            v.signal.aborted ||
                                            R.port.postMessage(e ? "pause" : "resume"),
                                          h))
                                            t.enabled = !e
                                          L()
                                        },
                                        holdSending: () => {
                                          ;(v.signal.throwIfAborted(), R.port.postMessage("hold"))
                                        },
                                        startSending: () => {
                                          ;(v.signal.throwIfAborted(), R.port.postMessage("send"))
                                          let e = Math.min(90, g.currentTime - N)
                                          O.resolve(Math.ceil(1e3 * e))
                                        },
                                        splitOpening: () => (
                                          v.signal.throwIfAborted(),
                                          (t = (0, o.udX)()),
                                          R.port.postMessage("split"),
                                          O.resolve(0),
                                          (0, o._qC)(t.promise, v.signal)
                                        ),
                                        observe: (e, t, r = !1) => {
                                          !(function (e, t, r, n, a, i) {
                                            let o
                                            if (n.aborted || "closed" === e.state) return (a(null), () => {})
                                            let s = new AbortController(),
                                              l = new Float32Array(512)
                                            function d(t) {
                                              let r
                                              try {
                                                ;(((r = e.createAnalyser()).fftSize = l.length), t.connect(r))
                                              } catch {
                                                return
                                              }
                                              let n = !0,
                                                a = () => {
                                                  if (n) {
                                                    n = !1
                                                    try {
                                                      t.disconnect(r)
                                                    } catch {}
                                                  }
                                                }
                                              return (
                                                s.signal.addEventListener("abort", a, { once: !0 }),
                                                () => {
                                                  if (!n) return null
                                                  try {
                                                    r.getFloatTimeDomainData(l)
                                                  } catch {
                                                    return (a(), null)
                                                  }
                                                  let e = 0
                                                  for (let t of l) e += t * t
                                                  return Math.sqrt(e / l.length)
                                                }
                                              )
                                            }
                                            let c = d(t),
                                              u = d(r),
                                              g = () => {
                                                ;(clearInterval(o), (o = void 0))
                                              },
                                              f = () => {
                                                if (s.signal.aborted) return
                                                if ("closed" === e.state) return void s.abort()
                                                if ("running" !== e.state) {
                                                  ;(g(), a(null))
                                                  return
                                                }
                                                let t = c?.() ?? null,
                                                  r = u?.() ?? null
                                                ;(a({ microphone: t, system: r }), null == t && null == r && g())
                                              },
                                              p = () => {
                                                ;(g(),
                                                  "running" === e.state && (o = setInterval(f, i ? 500 : 125)),
                                                  f())
                                              }
                                            ;(s.signal.addEventListener(
                                              "abort",
                                              () => {
                                                ;(g(), l.fill(0), a(null))
                                              },
                                              { once: !0 },
                                            ),
                                              n.addEventListener("abort", () => s.abort(), {
                                                once: !0,
                                                signal: s.signal,
                                              }),
                                              e.addEventListener("statechange", p, { signal: s.signal }),
                                              p())
                                          })(g, E, k, t, e, r)
                                        },
                                        finish: (e = !1) =>
                                          (c =
                                            c ??
                                            (async function (e) {
                                              if ((b(), m.signal.throwIfAborted(), v.signal.aborted)) return
                                              if ("running" !== g.state)
                                                throw Error("Meeting audio clock is interrupted")
                                              if ((R.port.postMessage("finish"), e))
                                                return void (await (0, o._qC)(
                                                  P.promise,
                                                  AbortSignal.any([v.signal, AbortSignal.timeout(185e3)]),
                                                ))
                                              let t = await (0, o._qC)(
                                                O.promise,
                                                AbortSignal.any([v.signal, AbortSignal.timeout(9e4)]),
                                              )
                                              await (0, o._qC)(
                                                P.promise,
                                                AbortSignal.any([v.signal, AbortSignal.timeout(t + 5e3)]),
                                              )
                                            })(e)),
                                        stop: _,
                                      }
                                    )
                                  } catch (e) {
                                    throw (_(), e)
                                  }
                                })(
                                  ez.signal,
                                  to,
                                  (e) => tc(e, "peer_disconnected"),
                                  e4,
                                  e8 ? (e) => e8.append(e) : void 0,
                                  (e) => Y("gap_audio_unconfirmed", { reason: "reconnect_lookback_limit", ...e }),
                                ),
                              ).then(
                                (e) => {
                                  if (
                                    (ez.signal.aborted && (e.stop(), ez.signal.throwIfAborted()), (s = e), eK && f())
                                  ) {
                                    let t = A ? Promise.resolve() : C.remember({ sessionId: y, localOnly: !0 })
                                    ;((eo = (function (e, t, r, n, a) {
                                      let i,
                                        s,
                                        l = AbortSignal.any([t, AbortSignal.timeout(1e4)]),
                                        d = "recording",
                                        c = null,
                                        u = !1
                                      async function g(e, t) {
                                        try {
                                          await (t ? e.discard() : e.release())
                                        } catch {
                                        } finally {
                                          e[Symbol.dispose]?.()
                                        }
                                      }
                                      let f = () => {
                                          let t = c
                                          ;((c = null),
                                            t &&
                                              ((d = "released"),
                                              g(t, !1).finally(() => {
                                                window.dispatchEvent(new CustomEvent(L.x2, { detail: e }))
                                              })))
                                        },
                                        p = (0, o._qC)(
                                          Promise.resolve()
                                            .then(() => r(l))
                                            .then(
                                              (e) => (
                                                e && ("discarded" === d || "released" === d || l.aborted)
                                                  ? g(e, "discarded" === d)
                                                  : (c = e),
                                                c
                                              ),
                                            ),
                                          l,
                                        ).catch(() => null)
                                      function h(e) {
                                        u ||
                                          ("recording" !== d && "stopping" !== d) ||
                                          ((u = !0), i?.cancel(), "recording" === d && a(e))
                                      }
                                      try {
                                        ;((i = n(async (e, r) => {
                                          let n = await p
                                          if ((await s, !n || t.aborted || "released" === d || "discarded" === d))
                                            throw Error("Meeting audio storage unavailable")
                                          await n.append(e, r)
                                        }, h)),
                                          p.then((e) => {
                                            e || h(Error("Meeting audio storage unavailable"))
                                          }))
                                      } catch (e) {
                                        ;(h(Error("Meeting audio capture unavailable", { cause: e })), (d = "released"))
                                      }
                                      return {
                                        ready: p.then((e) => null != e && null != i),
                                        get active() {
                                          return "recording" === d && !u
                                        },
                                        async admit(e) {
                                          let r = await p
                                          if (!r || "released" === d || "discarded" === d || t.aborted) return !1
                                          try {
                                            if (!e()) return !1
                                            return (await r.admit(), !u)
                                          } catch {
                                            return !1
                                          }
                                        },
                                        cancel() {
                                          "recording" === d && ((d = "released"), i?.cancel(), f())
                                        },
                                        discard() {
                                          if ("discarded" === d) return
                                          ;((d = "discarded"), i?.cancel())
                                          let e = c
                                          ;((c = null), e && g(e, !0))
                                        },
                                        stop(e = !0) {
                                          if ("recording" !== d || !i) return
                                          ;((d = "stopping"),
                                            (s = p.then(async (e) => {
                                              e && "stopping" === d && !t.aborted && (await e.requestStop())
                                            })))
                                          let r = e && !u
                                          r || i.cancel()
                                          let n = Promise.all([s, r && i.finish()]).then(
                                            ([, e]) => e,
                                            () => !1,
                                          )
                                          return {
                                            checkpoint: s,
                                            finalize(e) {
                                              n.then(async (n) => {
                                                if (r && "stopping" === d && !t.aborted) {
                                                  if (!n || u || !c) throw Error("Meeting recording backup incomplete")
                                                  ;(await c.complete(), e?.())
                                                }
                                              })
                                                .catch((e) => {
                                                  "stopping" !== d ||
                                                    t.aborted ||
                                                    a(Error("Could not save meeting audio", { cause: e }))
                                                })
                                                .finally(f)
                                            },
                                          }
                                        },
                                      }
                                    })(
                                      Q,
                                      Z,
                                      async (e) => {
                                        let r = AbortSignal.any([ez.signal, e])
                                        return (
                                          await (0, o._qC)(t, r),
                                          h(
                                            r,
                                            () => (
                                              eO || p(),
                                              f() ? (eI.beginDotBackup?.(y, m.calendarOccurrence, A) ?? null) : null
                                            ),
                                          )
                                        )
                                      },
                                      e.recordBackup,
                                      (e) => {
                                        !Z.aborted &&
                                          !eU &&
                                          ((e0 = !1),
                                          e2(),
                                          Y("local_backup_capture_failed", { errorName: em(e) }),
                                          e3
                                            ? f() && (eN && l?.delivery("uncertain"), _?.("backupIncomplete"))
                                            : eY
                                              ? to(e)
                                              : (eJ || eZ) && f() && _?.("backupUnavailable"))
                                      },
                                    )),
                                      (eC = i?.watch(tr)))
                                    let r = () => {
                                      !eJ &&
                                        !e3 &&
                                        !Z.aborted &&
                                        !eU &&
                                        eo?.active &&
                                        f() &&
                                        (eO || p("cached"),
                                        (eZ = !0),
                                        (e0 = !0),
                                        e2(),
                                        e4 && !ej && (eQ = !0),
                                        Y("local_backup_capture_ready"),
                                        eg(!0))
                                    }
                                    eo.ready.then(async (e) => {
                                      if (e && !e3 && !Z.aborted) {
                                        if (eJ) {
                                          ;((e0 = !0), e2())
                                          return
                                        }
                                        if (!("reconnect" === M && eO))
                                          try {
                                            await h(ez.signal, r, !0)
                                            return
                                          } catch (e) {
                                            if (eJ || e3 || Z.aborted) return
                                            if (!("reconnect" === M && eO)) {
                                              ;(eE(), to(e, "local_capture_target"))
                                              return
                                            }
                                          }
                                        r()
                                      }
                                    })
                                  }
                                  return (
                                    Y("local_capture_ready"),
                                    g?.captureStarted(),
                                    b?.(s.observe, ta, s.setPaused),
                                    e2(),
                                    e
                                  )
                                },
                                (e) => {
                                  throw (eL("acquire_input", e), e)
                                },
                              )
                              if (eG) {
                                let t = setTimeout(() => {
                                  eY || tc(Error("Meeting connection timed out"), "connection_timeout")
                                }, 9e4)
                                try {
                                  if (!r) throw (eL("prepare_peer", n), n)
                                  let t = j(
                                      r,
                                      y,
                                      async (t, r) => {
                                        ;(await e, r.throwIfAborted())
                                        let n = eo ? ez.signal : r,
                                          a = await h(n, () => eG.start(t, n))
                                        return (
                                          td(Error("Meeting audio storage unavailable")),
                                          k?.({ meetingId: a.meeting_id, noteId: a.note_id, pageId: a.page_id }),
                                          a
                                        )
                                      },
                                      async () => ({
                                        track: (await e).track,
                                        stop: () => {
                                          queueMicrotask(() =>
                                            tc(Error("Meeting audio connection interrupted"), "peer_disconnected"),
                                          )
                                        },
                                      }),
                                      ez.signal,
                                      {
                                        attach: (e) => eG.attach(e),
                                        onInterrupted: (e) => tc(e, "peer_disconnected"),
                                        onFailure: (e, t) => {
                                          ;(eL(e, t), (s || !eK) && tc(t, e))
                                        },
                                      },
                                    ),
                                    [a] = await (0, o._qC)(Promise.all([e, t]), ez.signal)
                                  ;(ez.signal.throwIfAborted(),
                                    await h(ez.signal, C.admitAudio),
                                    await h(ez.signal, async () => {
                                      if (eP && !e3) {
                                        let e = await a.splitOpening()
                                        ;(ez.signal.throwIfAborted(),
                                          (eR = (0, o._qC)(
                                            (async function (e, t, r, n) {
                                              ;(n.throwIfAborted(),
                                                r.samples.length &&
                                                  (await K(e, t, r.samples, n, { continues: r.continues })))
                                            })(y, Q, e, e6),
                                            e6,
                                          ).catch((e) => {
                                            if (!Z.aborted) {
                                              if (es(e) && (eE(), !e3)) return void to(e, "opening_audio_unauthorized")
                                              ;(Y("opening_audio_failed", { errorName: em(e) }),
                                                (ek = new G("The opening meeting audio could not be saved", {
                                                  cause: e,
                                                })),
                                                e3 || _?.("openingMissing"))
                                            }
                                          })))
                                      } else a.startSending()
                                      ts()
                                    }))
                                } catch (t) {
                                  ;(!eK || s || ez.signal.aborted || (await e.catch(() => {})),
                                    tc(t, eq.get(t)?.stage ?? "establish_recording"))
                                } finally {
                                  clearTimeout(t)
                                }
                              } else {
                                let t = "acquire_input"
                                try {
                                  let r = await (0, o._qC)(e, ez.signal)
                                  t = "voice_connection"
                                  let n = e8 ? r.captureStartedAt : performance.now()
                                  A || (await C.remember({ sessionId: y, cancelPendingStart: !0 }))
                                  let a =
                                    null != C.resumedMeetingId
                                      ? { meetingId: C.resumedMeetingId }
                                      : await h(ez.signal, () => {
                                          ;(p(eo ? "voice" : void 0), E?.(), (eO = !0))
                                          let e = AbortSignal.any([
                                              e8 && !A ? e7 : ez.signal,
                                              AbortSignal.timeout(9e4),
                                            ]),
                                            t = (async function (e, t, r) {
                                              let n = "/record/local-meetings/sessions",
                                                a = {
                                                  ...(0, S.Nu)(t, r),
                                                  redirect: "error",
                                                  returnErrorResponse: !0,
                                                  requestBody: {
                                                    client_session_id: e,
                                                    dot_id: t.dotId,
                                                    root_thread_id: t.locator.conversationId,
                                                    consent: !0,
                                                    ...(t.calendarOccurrence && {
                                                      calendar_occurrence: t.calendarOccurrence,
                                                    }),
                                                  },
                                                },
                                                i = () => (0, x.DM)(() => q.Request.postResponse(n, a), r),
                                                o = await i().catch(async (e) => {
                                                  if (
                                                    !(e instanceof F.FetchError) ||
                                                    "network" !== e.errorKind ||
                                                    null != e.responseStatus
                                                  )
                                                    throw e
                                                  return (await (0, x.h$)(1e3, r), i())
                                                })
                                              if (200 !== o.status || o.redirected) throw await (0, F.s1)(o, n)
                                              let s = ee.parse(await o.json())
                                              if (s.session_id !== e)
                                                throw Error("Record did not admit the original meeting session")
                                              return { meetingId: s.meeting_id, noteId: s.note_id, pageId: s.page_id }
                                            })(y, m, e)
                                          return (e8 && !A && (e_ = t), I?.(!e1), (0, o._qC)(t, e))
                                        })
                                  ez.signal.throwIfAborted()
                                  let { meetingId: i } = a
                                  ;(k?.(a),
                                    (ex = { sessionId: y, meetingId: i }),
                                    l?.meeting(i),
                                    A ||
                                      (e8?.setOffset(0),
                                      await C.remember({
                                        ...ex,
                                        active: { dotId: X, calendarOccurrence: m.calendarOccurrence },
                                      })),
                                    ez.signal.throwIfAborted(),
                                    (ey = eo?.admit(f)),
                                    A && I?.(!0),
                                    await (async function ({
                                      target: e,
                                      sessionId: t,
                                      meetingId: r,
                                      signal: n,
                                      track: a,
                                      startedAt: i,
                                      bufferedStart: s = !1,
                                      resume: l,
                                      onTimeline: c,
                                      onConnected: u,
                                      onInterrupted: g,
                                    }) {
                                      let f,
                                        p = s ? void 0 : i,
                                        h = 0,
                                        m = () => Math.max(0, Math.round(h + (null == p ? 0 : performance.now() - p))),
                                        v = l,
                                        w = 1,
                                        b = null,
                                        y = +!!l,
                                        _ = async () => {
                                          let i,
                                            s = new AbortController(),
                                            l = setTimeout(() => s.abort(), 9e4),
                                            g = AbortSignal.any([n, s.signal])
                                          try {
                                            if (v) {
                                              let r = await ec(e, t, g)
                                              ;((w = r.generation + 1),
                                                (b = r.call_id),
                                                (h = r.elapsed_ms),
                                                (p = performance.now()),
                                                c?.(p - h),
                                                (v = !1))
                                            }
                                            let n = null != f,
                                              _ = (f = f ?? { id: (0, d.A)(), peer: new D.U("sendrecv"), offset: m() })
                                            i = _.peer
                                            let I = await (0, o._qC)(i.offer, g).catch((e) => {
                                                throw ((f = void 0), e)
                                              }),
                                              A = { ...(0, S.Nu)(e, g), returnErrorResponse: !0, redirect: "error" },
                                              E = await (0, o._qC)(
                                                q.Request.postResponse(
                                                  "/record/local-meetings/{session_id}/voice-attempts",
                                                  {
                                                    ...A,
                                                    ...(n && {
                                                      additionalHeaders: {
                                                        ...A.additionalHeaders,
                                                        "X-Record-Abandon-Pending-Voice": "true",
                                                      },
                                                    }),
                                                    parameters: { path: { session_id: t } },
                                                    requestBody: {
                                                      attempt_id: _.id,
                                                      generation: w,
                                                      expected_call_id: b,
                                                      offer_sdp: I,
                                                      call_start_offset_ms: _.offset,
                                                    },
                                                  },
                                                ),
                                                g,
                                              )
                                            if (409 === E.status && "failed" === E.headers.get("X-Dot-Voice-Attempt"))
                                              throw ((f = void 0), w++, Error("Voice allocation failed"))
                                            await ed(E, g)
                                            let M = et.safeParse(await (0, o._qC)(E.json(), g))
                                            if (!M.success) throw new en("Record returned an invalid voice receipt")
                                            let k = M.data
                                            if ((g.throwIfAborted(), k.session_id !== t || k.meeting_id !== r))
                                              throw new en("Voice connection belongs to a different meeting")
                                            f = void 0
                                            let R = {
                                              ...A,
                                              additionalHeaders: {
                                                ...A.additionalHeaders,
                                                "X-Record-Voice-Generation": String(w),
                                              },
                                            }
                                            throw (
                                              w++,
                                              (b = k.call_id),
                                              await (0, o._qC)(
                                                j(
                                                  i,
                                                  t,
                                                  () => Promise.resolve(k),
                                                  () => Promise.resolve({ track: a, stop: V() }),
                                                  g,
                                                  {
                                                    attachAfterConnection: !0,
                                                    attach: async (e) => {
                                                      let r = {
                                                          ...R,
                                                          signal: e,
                                                          parameters: { path: { session_id: t, attempt_id: _.id } },
                                                          additionalHeaders: {
                                                            ...R.additionalHeaders,
                                                            "X-Record-Voice-Transport-Offset-Ms": String(m()),
                                                          },
                                                        },
                                                        n = await (0, x.DM)(
                                                          () =>
                                                            q.Request.postResponse(
                                                              "/record/local-meetings/{session_id}/voice-attempts/{attempt_id}/attach",
                                                              r,
                                                            ),
                                                          e,
                                                          !0,
                                                        )
                                                      if (
                                                        409 === n.status &&
                                                        "failed" === n.headers.get("X-Dot-Voice-Attempt")
                                                      )
                                                        throw Error("Voice call ended during listener attachment")
                                                      if ((await ed(n, e), 204 !== n.status))
                                                        throw Error("Record did not confirm the listener")
                                                    },
                                                    onInterrupted: (e) => s.abort(e),
                                                  },
                                                ),
                                                g,
                                              ),
                                              g.throwIfAborted(),
                                              (p = p ?? performance.now()),
                                              u(),
                                              clearTimeout(l),
                                              (y = 0),
                                              await (async function (e, t, r, n) {
                                                let a = async () => {
                                                  let a = AbortSignal.any([n, AbortSignal.timeout(1e4)])
                                                  try {
                                                    let n = await (0, o._qC)(
                                                        q.Request.getResponse(
                                                          "/record/local-meetings/{session_id}/voice-attempts/{attempt_id}/status",
                                                          {
                                                            ...e,
                                                            signal: a,
                                                            cache: "no-store",
                                                            redirect: "error",
                                                            returnErrorResponse: !0,
                                                            parameters: { path: { session_id: t, attempt_id: r } },
                                                          },
                                                        ),
                                                        a,
                                                      ),
                                                      i = await el(n, a, !1)
                                                    if ("access" === i || (409 === n.status && "voice" !== i))
                                                      throw new en("Record closed the meeting or the owner lost access")
                                                    return (
                                                      200 === n.status &&
                                                      !n.redirected &&
                                                      (await (0, o._qC)(n.json(), a))?.ended === !0
                                                    )
                                                  } catch (e) {
                                                    if ((n.throwIfAborted(), e instanceof er || es(e))) throw e
                                                    return !1
                                                  }
                                                }
                                                do await (0, x.h$)(5e3, n)
                                                while (!(await a()))
                                              })(R, t, _.id, g),
                                              Error("Voice peer disconnected")
                                            )
                                          } finally {
                                            ;(clearTimeout(l), s.abort(), i !== f?.peer && i?.stop())
                                          }
                                        }
                                      try {
                                        for (;;) {
                                          if ((n.throwIfAborted(), y)) {
                                            let e = J[y - 1]
                                            e && (await (0, x.h$)(e, n))
                                          }
                                          try {
                                            await _()
                                          } catch (e) {
                                            if (
                                              (n.throwIfAborted(),
                                              e instanceof er || es(e) || "live" !== a.readyState || y === J.length)
                                            )
                                              throw e
                                            ;(s && ((h = m()), (p = void 0)), g(++y))
                                          }
                                        }
                                      } finally {
                                        f?.peer.stop()
                                      }
                                    })({
                                      bufferedStart: e1,
                                      target: m,
                                      sessionId: y,
                                      meetingId: i,
                                      signal: AbortSignal.any([ez.signal, eH.signal]),
                                      track: r.track,
                                      startedAt: n,
                                      resume: A,
                                      onTimeline: (e) => e8?.setOffset(n - e),
                                      onConnected: () => {
                                        if (e1) r.startSending()
                                        else if (e8) {
                                          if (e3) return
                                          ;(r.setVoiceLive(!0), e8.flush())
                                        }
                                        ;(ts(), I?.(!1))
                                      },
                                      onInterrupted: (e) => {
                                        if ((e8 && (e8.pause(), r.setVoiceLive(!1)), ej && (eQ = !0), e1))
                                          r.holdSending()
                                        else if (e3) throw new ef("Meeting audio stopped while draining")
                                        ;((ej = !1), e2(), I?.(!0), Y("voice_reconnect", { attempt: e }))
                                      },
                                    }).catch((e) => {
                                      if (!eH.signal.aborted) throw e
                                    }))
                                } catch (e) {
                                  ;(!ez.signal.aborted &&
                                    eO &&
                                    null == ex.meetingId &&
                                    e instanceof F.FetchError &&
                                    null != e.responseStatus &&
                                    e.responseStatus >= 400 &&
                                    e.responseStatus < 500 &&
                                    (429 === e.responseStatus
                                      ? e$()
                                      : (0, v.NM)(e) ||
                                        ((ex = { sessionId: y, startRejected: !0 }),
                                        await C.remember({ ...ex, cancelPendingStart: !0 }).catch(() => {}))),
                                    eU || e instanceof en || ex.startRejected || es(e)
                                      ? (eE(), to(e, t))
                                      : !e8 ||
                                          !(e instanceof Error) ||
                                          e instanceof ea ||
                                          "voice_connection" !== t ||
                                          eo?.active ||
                                          !ex.meetingId ||
                                          e3 ||
                                          Z.aborted
                                        ? !("voice_connection" === t && !(e instanceof ea) && eo?.active) ||
                                          e3 ||
                                          ez.signal.aborted
                                          ? to(e, t)
                                          : ((eY = !0),
                                            e8 && ex.meetingId ? s?.setVoiceLive(!1) : s?.detachVoice(),
                                            ex.meetingId || !eO
                                              ? td(e, t)
                                              : (await eo.ready) && eo.active && f()
                                                ? tl()
                                                : to(e, t))
                                        : (s?.setVoiceLive(!1),
                                          (eM = e),
                                          eJ || (eg(!1), eD(t, e)),
                                          tn(!1, !0),
                                          eJ && l?.interrupted(!1)))
                                }
                              }
                              await eW.promise
                              let t = eM ?? ek
                              if (t && !Z.aborted) throw t
                            } finally {
                              ;(e8?.cancel(), Z.removeEventListener("abort", tu), eC?.(), te(), r?.stop())
                            }
                          } finally {
                            R || eA()
                          }
                        },
                        { dotId: X, resume: A, protocol: M },
                      )
                    try {
                      await Z
                    } finally {
                      await R?.promise
                    }
                  },
                }
              })(
                r,
                (e) => {
                  if (e) {
                    ;(eo && (eI(), t.get(ew) === eb && t.resolve(ew).set(null)),
                      ex(),
                      (0, h.Pg)(t, eb, { phase: "recording" }))
                    let { foreground: e } = f
                    e?.id === eb && "recording" === e.phase && E({ ...e, established: !0, retainingAudio: !0 })
                  } else (0, h.QP)(t, eb)
                  eT || b?.(e)
                },
                a && {
                  checkStartTarget: a.checkStartTarget,
                  async confirm(e, ...t) {
                    if (a.deadline.aborted || !a.isCurrent()) throw Error("Meeting unavailable")
                    let n = await r.confirm({ ...e, source: a.source ?? "deep-link" }, ...t)
                    if (n)
                      try {
                        if (
                          (a.refreshCalendar &&
                            (await (0, o._qC)(
                              a.refreshCalendar(),
                              AbortSignal.any([eg.signal, AbortSignal.timeout(3e4)]),
                            )),
                          !a.isCurrent())
                        )
                          throw Error("Meeting unavailable")
                      } catch (e) {
                        throw (n[Symbol.dispose](), e)
                      }
                    return (a.consentFinished(), n)
                  },
                },
                ek ? void 0 : i,
                l?.isSelectionCurrent,
                eL,
                async (r, n) => {
                  var a
                  let i = f.foreground
                  if (i?.id !== eb || "starting" !== i.phase || !eP(r)) return !1
                  let o =
                    "starting" !== (a = i).phase || !0 === a.fromPanel || null != a.panelReady
                      ? await (0, m.V)(r, (e) => {
                          let r = { ...i, confirm: e, noticeMode: n }
                          return (
                            E(r),
                            !(function ({ id: e, target: r }) {
                              let n = t.get(c.gM),
                                a = (0, I.xP)(r.dotId)
                              null != n.pathname &&
                                (n.pathname === a || n.navigate(a)) &&
                                y(e, r.locator.conversationId)
                            })(r),
                            () => {
                              f.foreground === r && E(i)
                            }
                          )
                        })
                      : await (0, m.t)(t, r, {
                          thread: e.locator.conversationId,
                          meetingTitle: eE?.title,
                          confirmLink: "confirmLink" === n,
                        })
                  return (o || R?.(), o && f.foreground === i && eP(r))
                },
                {
                  telemetry: ey,
                  startFailed: eN,
                  meeting(r) {
                    eg.signal.aborted || k(t, eb, e, { meetingId: r, noNote: !1 })
                  },
                  delivery(r) {
                    eg.signal.aborted || k(t, eb, e, { delivery: r, incompleteError: "incomplete" === r ? eF : void 0 })
                  },
                  backupSaved() {
                    eg.signal.aborted || (ey.backupSaved(), k(t, eb, e, { backupSaved: !0 }))
                  },
                  noNote() {
                    eg.signal.aborted || k(t, eb, e, { noNote: !0 })
                  },
                  retainingAudio(e) {
                    let t = f.foreground
                    eg.signal.aborted ||
                      t?.id !== eb ||
                      "recording" !== t.phase ||
                      t.retainingAudio === e ||
                      E({ ...t, retainingAudio: e }, f.workspaceDenial)
                  },
                  interrupted(r) {
                    let n = f.foreground
                    if (!eg.signal.aborted && n?.id === eb && "recording" === n.phase) {
                      if (r) {
                        ;(eT || k(t, eb, e, null), E({ ...n, retainingAudio: !1, paused: !1 }, f.workspaceDenial))
                        return
                      }
                      ;((eU = !0),
                        n.established
                          ? k(t, eb, e, { stoppedAt: Date.now(), disconnected: !0, observeError: eF })
                          : eT || k(t, eb, e, null),
                        E(null))
                    }
                  },
                },
                void 0,
              ),
              eB = () =>
                f.foreground?.id === eb && ("starting" === f.foreground.phase || "recording" === f.foreground.phase),
              eV = (e) => {
                let r = e_[e]
                t.get(g.Id).danger(
                  (0, s.createElement)("span", { ref: (0, ev.B)(t, eb, e, !0) }, t.get(p.g).formatMessage(r)),
                  { errorAnalytics: { toastId: r.id } },
                )
              },
              eX = () => {
                ey.end("cancelled")
                let { foreground: e } = f
                e?.id === eb &&
                  ("recording" === e.phase && e.established && eg.signal.reason === v.hj && eV("interrupted"),
                  "recording" === e.phase
                    ? E({ ...e, retainingAudio: !1, paused: !1 }, f.workspaceDenial)
                    : eB() || E(null))
              }
            ;((Y = { target: e, sessionId: eb, calendarTitle: ek?.reminder?.title ?? eE?.title }),
              t
                .resolve(M)
                .set((e) => [
                  ...e.filter(
                    (e) =>
                      e.sessionId !== Y.sessionId &&
                      null != e.stoppedAt &&
                      (e.held || null == e.stoppedAt ? 1 / 0 : e.stoppedAt + 3e5) > Date.now() &&
                      !(
                        "other" === e.startFailure &&
                        (0, u.s)(e.target, Y.target) &&
                        e.target.dotId === Y.target.dotId
                      ),
                  ),
                  Y,
                ]),
              E({
                ...eR,
                phase: "starting",
                fromPanel: null != ek,
                cancel: () => {
                  ;(R?.(), eg.abort())
                },
              }),
              n.add(eg),
              window.addEventListener("pagehide", B),
              eg.signal.addEventListener("abort", eX, { once: !0 }))
            let eG = null,
              eK = !1,
              ez = new Set(),
              eH = (e) => {
                if (eg.signal.aborted || ez.has(e) || ("backupIncomplete" === e && !eL.allowed())) return
                ez.add(e)
                let { foreground: r } = f
                ;(("voiceUnavailable" === e || "voiceRateLimited" === e) &&
                  r?.id === eb &&
                  "recording" === r.phase &&
                  E({ ...r, voice: "local" }, f.workspaceDenial),
                  "voiceRateLimited" !== e && t.get(g.Id).warning(t.get(p.g).formatMessage(e_[e])))
              }
            try {
              await (0, C.B2)(
                t,
                { ...e, record: ek ? "tray" : "start" },
                eg,
                async (r) => {
                  let n
                  if (eo) n = eo.protocol ?? "reconnect"
                  else {
                    let e = t.get(S.jK),
                      r =
                        e.data ?? (await (0, o._qC)(e.refetch({ cancelRefetch: !1, throwOnError: !0 }), eg.signal)).data
                    n = r?.localVoiceReconnect === !0 ? "reconnect" : "legacy"
                  }
                  return e$.runCall(
                    { ...e, calendarOccurrence: eo?.active?.calendarOccurrence ?? eE?.occurrence },
                    eg.signal,
                    (r, i, o) => {
                      if (!eB() || eg.signal.aborted) return
                      let s = a && eE && f.foreground?.phase === "starting"
                      ;((0, h.eN)(t, eb, e, eE?.title),
                        E({
                          ...eR,
                          established: !1,
                          retainingAudio: "legacy" === n || eO,
                          paused: !1,
                          setPaused: (e) => {
                            let t = f.foreground
                            eg.signal.aborted ||
                              t?.id !== eb ||
                              "recording" !== t.phase ||
                              (o(e), ey.pause(e), E({ ...t, paused: e }, f.workspaceDenial))
                          },
                          phase: "recording",
                          source: { observe: r, call: eg.signal, requiresPlayback: !1 },
                          hangUp: () => (eg.signal.aborted || (eK = !0), i().then(() => (0, h.YF)(t, eb))),
                        }),
                        s && y(eb, e.locator.conversationId))
                    },
                    eb,
                    eH,
                    (e) => {
                      ej = !0
                      let t = e ? "connecting" : void 0,
                        { foreground: r } = f
                      r?.id !== eb ||
                        "recording" !== r.phase ||
                        (r.followsDot && r.voice === t) ||
                        E({ ...r, voice: t, followsDot: !0 }, f.workspaceDenial)
                    },
                    null != eo,
                    r,
                    n,
                    (e) => (0, h.Pg)(t, eb, e),
                  )
                },
                eh,
                eq,
              )
            } catch (t) {
              if (eU) return !1
              if (!eg.signal.aborted && eB()) {
                let r = f.foreground?.phase === "recording" && f.foreground.established
                t instanceof Error &&
                  t.message === o.yMr &&
                  (eG = { accountId: e.accountId, userId: e.userId, at: Date.now() })
                let n = t instanceof N ? t.recovery : void 0,
                  a = eG ? "workspace" : (n ?? "other")
                return (r || eD || eN(a), eT || (b && !r) || eV(r && !eG ? "interrupted" : a), !1)
              }
            } finally {
              if (
                (ey.end(eg.signal.aborted ? "cancelled" : "start_failed"),
                (!eK || eg.signal.aborted) &&
                  ((0, h.QP)(t, eb), ((eU || eT) && !eg.signal.aborted) || k(t, eb, e, null)),
                eC(),
                ex(),
                eo)
              ) {
                let e = await r.listPendingEnds(Z).catch(() => null)
                e && eI(e.find((e) => e.sessionId === eb && e.active && e.meetingId))
              }
              ;(eB() && E(null, eG),
                eg.signal.removeEventListener("abort", eX),
                n.delete(eg),
                0 === n.size && window.removeEventListener("pagehide", B))
            }
            return eK || (eg.signal.reason !== eh && eg.signal.reason !== v.hj && eg.signal.reason !== ep)
          },
          async hangUp(e, r) {
            let { foreground: n } = f
            if (!n || n.id !== r.id || n.phase !== r.phase || "stopping" === n.phase || !eE(n, e)) return
            if ("starting" === n.phase) {
              ;(n.cancel(), E(null))
              return
            }
            let a = {
              id: n.id,
              target: n.target,
              hangUp: n.hangUp,
              calendarSelection: n.calendarSelection,
              followsDot: n.followsDot,
              reminder: n.reminder,
            }
            E({ ...a, phase: "stopping" })
            let i =
                "visible" !== document.visibilityState
                  ? Promise.resolve()
                  : new Promise((e) => {
                      let t = new AbortController(),
                        r = (0, b.n)(window, n)
                      function n() {
                        ;(t.abort(), r(), e())
                      }
                      ;(document.addEventListener("visibilitychange", n, { signal: t.signal }),
                        window.addEventListener("pagehide", n, { signal: t.signal }))
                    }),
              o = null
            try {
              await a.hangUp()
            } catch {
              o = { ...a, phase: "stop-failed", observeError: (0, ev.B)(t, a.id, "stop_failed") }
            }
            ;(await i,
              f.foreground?.id === a.id &&
                (o || k(t, a.id, a.target, { stoppedAt: Date.now() }), E(o, f.workspaceDenial)))
          },
        },
        B,
      )
    })
    function eC(e) {
      return e?.phase === "recording" && e.retainingAudio && !e.paused
    }
    let ex = (0, a.i1)(y.u, (e, { get: t }) => {
      let { foreground: r } = t(t(eR, "window").state$)
      return r && eE(r, e) ? r : null
    })
  },
  cXsl(e, t, r) {
    var n = r("fVOX")
    let a = {
      microphone: "microphone_permission_denied",
      systemAudio: "system_audio_permission_denied",
      workspace: "workspace_unavailable",
      other: "start_failed",
      interrupted: "interrupted",
      stop_failed: "stop_failed",
    }
    function i(e, t, r) {
      try {
        e.get(n.u).log({
          message: "Orbit meeting stage",
          status: "info",
          context: { ...r, recording_mode: "listen", recording_session_id: t, observed_at_ms: Date.now() },
        })
      } catch {}
    }
    r.d(
      t,
      {},
      {
        B: function (e, t, r, n = !1) {
          let o = new Set()
          return (s) => {
            if (!s) return
            let l = s.ownerDocument,
              d = l === document ? "inline" : "floating_panel",
              c = n ? "toast" : d
            if (o.has(c)) return
            let u = l.defaultView
            if (!u?.IntersectionObserver) return
            let g = !0,
              f = !1,
              p = () => {
                ;((g = !1), m.disconnect(), l.removeEventListener("visibilitychange", h))
              },
              h = () => {
                g &&
                  f &&
                  !l.hidden &&
                  s.isConnected &&
                  (p(),
                  o.has(c) || (o.add(c), i(e, t, { stage: "error_presented", error_type: a[r], error_surface: c })))
              },
              m = new u.IntersectionObserver(([e]) => {
                ;((f = e?.isIntersecting === !0 && e.intersectionRatio > 0), h())
              })
            return (m.observe(s), l.addEventListener("visibilitychange", h), p)
          }
        },
        X: function (e, t, r) {
          let a,
            o,
            s = new Set(),
            l = r ? "resumed_live" : "live",
            d = 0,
            c = !1
          function u(r, n) {
            if ("audio_state" !== r) {
              if (s.has(r)) return
              s.add(r)
            }
            i(e, t, { stage: r, ...n })
          }
          function g(t) {
            let r
            if (c || o === t) return
            let a = Math.round(performance.now())
            if (o && a > d)
              try {
                e.get(n.u).count("orbit_local_meeting", "audio_duration_ms", { audio: o }, a - d)
              } catch {}
            ;((o = t),
              (d = a),
              t &&
                ("live" === t
                  ? (r = s.has("voice_lost") ? "voice_recovered" : l)
                  : "paused" !== t && s.has(l) && (r = "voice_lost"),
                u(r && !s.has(r) ? r : "audio_state", { audio: t })))
          }
          function f(e) {
            ;((a = e), "paused" !== o && g(e))
          }
          return (
            u(r ? "resume_requested" : "clicked"),
            {
              granted: (e) => u("granted", { protocol: e }),
              captureStarted: () => u("capture_started"),
              captureStopped: () => u("capture_stopped"),
              backupSaved: () => u("backup_saved"),
              updateAudio(e) {
                e.live ? f("live") : e.local ? f("local_only") : f(e.buffering ? "buffering" : "unprotected")
              },
              backupOnly() {
                c || (f("local_only"), u("voice_unavailable"))
              },
              pause(e) {
                g(e ? "paused" : a)
              },
              end(e) {
                c || (g(), (c = !0), u("stop_requested" !== e && s.has("capture_started") ? "interrupted" : e))
              },
            }
          )
        },
      },
    )
  },
  O1eA(e, t, r) {
    let n = /^[a-z]{3}-[a-z]{4}-[a-z]{3}$/i,
      a = /^(?:https:\/\/)?(?:www\.)?meet\.google\.com(?::0*443)?\//i
    function i(e) {
      let [t] = e.trim().split(/[?#]/, 1),
        r = t.replace(/\/$/, "")
      if (n.test(r)) return `https://meet.google.com/${r.toLowerCase()}`
      let i = a.exec(t)
      if (!i) return null
      try {
        let e = t.slice(i[0].length).split("/").filter(Boolean).map(decodeURIComponent)
        2 === e.length && "meet" === e[0].toLowerCase() && e.shift()
        let [r] = e
        if (1 !== e.length || !n.test(r)) return null
        return `https://meet.google.com/${r.toLowerCase()}`
      } catch {
        return null
      }
    }
    r.d(
      t,
      {},
      {
        P: function (e) {
          let t = i(e)
          return null == t ? null : `google-meet:${t.slice(t.lastIndexOf("/") + 1).replaceAll("-", "")}`
        },
        g: i,
      },
    )
  },
}
//# sourceMappingURL=995388.d9c39eccbb.js.map
