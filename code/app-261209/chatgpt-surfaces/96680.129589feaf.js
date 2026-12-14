export const __rspack_esm_ids = [96680]
export const __webpack_modules__ = {
  h0qr(e, t, a) {
    var l = a("meUz"),
      n = a("odKs")
    function i(e, t) {
      let a = t.formatMessage({ id: "settings.automations.rruleSummaryFallback", defaultMessage: "Custom schedule" })
      return (0, n.em)({ rrule: e.rrule, nextRunAt: e.nextRunAt, intl: t, fallbackMessage: a }) ?? a
    }
    a.d(
      t,
      {},
      {
        K: function ({ automations: e, intl: t, formatProjectLabel: a, formatRootLabel: n, threadLabelById: s }) {
          let r = new Map()
          for (let o of e)
            r.set(
              o.id,
              (function ({ automation: e, intl: t, formatProjectLabel: a, formatRootLabel: n, threadLabelById: s }) {
                let r,
                  o = i(e, t)
                return {
                  workspaceLabel: (0, l.Qj8)(e)
                    ? ((r = s?.get(e.targetThreadId) ?? e.targetThreadId),
                      t.formatMessage(
                        { id: "inbox.automations.rowSummary.heartbeat", defaultMessage: "Heartbeat \u2022 {thread}" },
                        { thread: r },
                      ))
                    : (() => {
                        if (e.target?.type === "project") return a?.(e.target.projectId) ?? e.target.projectId
                        if (e.target?.type === "projectless")
                          return (
                            n?.(l.m20) ??
                            t.formatMessage({ id: "settings.automations.projectDropdown.none", defaultMessage: "None" })
                          )
                        let i = e.cwds.map((e) => (n ? n(e) : (0, l.tlh)({ root: e, labels: {} })))
                        return i.length > 0 ? t.formatList(i, { type: "conjunction" }) : null
                      })(),
                  scheduleLabel: o,
                }
              })({ automation: o, intl: t, formatProjectLabel: a, formatRootLabel: n, threadLabelById: s }),
            )
          return r
        },
        r: i,
      },
    )
  },
  wpZr(e, t, a) {
    var l = a("fo2r")
    ;(a("SPnB"), a("sSHx"))
    var n = a("OWtl")
    ;(a("khOd"), a("OMIV"))
    var i = a("oPza")
    let s = (0, l.i1)(n.u, (e, { get: t }) => null)
    function r({ automation: e, teamId: t }) {
      if (
        "new_chat" === e.thread_mode ||
        null != e.source_thread_id ||
        null != t ||
        null != e.team_id ||
        "local" === e.executor ||
        (e.current_user_role ?? "owner") !== "owner" ||
        null != e.aeon_id ||
        null != e.plan_file_id
      )
        return null
      let a = e.conversation_id || (0, i.c)({ automation: e })
      return a ? { kind: "task", conversationId: a } : null
    }
    a.d(
      t,
      {},
      {
        KD: "scheduledActivity",
        Vm: function (e, t, a, l) {
          if (null == t || t.automation.id !== e || (null != t.viewerUserId && t.viewerUserId !== a.userId)) return null
          let n = r(t)
          return n?.conversationId === l
            ? {
                sidebarArea: "scheduled",
                sidebarPrimaryContent: !0,
                sidebarAutomationSource: "cloud",
                sidebarAutomationId: e,
                sidebarAutomationAccountId: a.accountId,
                scheduledActivity: { ...n, userId: a.userId },
              }
            : null
        },
        W$: r,
        Xs: function (e, t, a) {
          let l = e?.scheduledActivity
          return null != t &&
            e?.sidebarArea === "scheduled" &&
            "cloud" === e.sidebarAutomationSource &&
            null != e.sidebarAutomationId &&
            e.sidebarAutomationAccountId === t.accountId &&
            l?.userId === t.userId &&
            l.conversationId === a
            ? { ...l, automationId: e.sidebarAutomationId }
            : null
        },
        lS: s,
      },
    )
  },
  MuTk(e, t, a) {
    a.d(t, { ScheduledDirectory: () => eQ })
    var l = a("alUj"),
      n = a("niyd"),
      i = a("RqCy"),
      s = a("PMBx"),
      r = a("CbgQ"),
      o = a("HFi9"),
      d = a.n(o),
      c = a("fo2r"),
      u = a("F5fM"),
      m = a("PGrW"),
      h = a("AApV"),
      g = a("VsZQ"),
      f = a("Uokk"),
      x = a("To5n"),
      p = a("ChYf"),
      y = a("OHD8k"),
      j = a("ZU27"),
      v = a("gbrq"),
      b = a("qKlE"),
      w = a("TZBk"),
      A = a("vHop"),
      _ = a("Ro2M"),
      k = a("sSHx"),
      N = a("n7N2"),
      M = a("OiCI"),
      S = a("LVH0"),
      I = a("ygO2"),
      C = a("aEel"),
      T = a("m9CU"),
      U = a("vfr2"),
      D = a("ATjW"),
      E = a("TCNE"),
      P = a("n06F"),
      L = a("EB0z"),
      B = a("MrQ5"),
      W = a("HOLv"),
      z = a("bVeK"),
      O = a("FrrB"),
      F = a("BB37"),
      R = a("okCa"),
      $ = a("YhpF"),
      H = a("PkPj"),
      Z = a("YXt9"),
      G = a("RNul"),
      q = a("BrP7"),
      V = a("UtcH"),
      K = a("Q8aV"),
      X = a("imTH"),
      Y = a("OWtl"),
      Q = a("tSEg"),
      J = a("khOd"),
      ee = a("XFFc"),
      et = a("cWHY"),
      ea = a("LSe5"),
      el = a("miEA"),
      en = a("otBc"),
      ei = a("J7zZ"),
      es = a("FlC2"),
      er = a("MXHX"),
      eo = a("nvO1"),
      ed = a("OS8d"),
      ec = a("rd65"),
      eu = a("yM0k"),
      em = a("nTrB"),
      eh = a("JyQW"),
      eg = a("on57"),
      ef = a("odKs"),
      ex = a("EwHW"),
      ep = a("BO0A"),
      ey = a("KIKs"),
      ej = a("Hpko"),
      ev = a("OMIV"),
      eb = a("Bc5r"),
      ew = a("UxDG"),
      eA = a("zdvx")
    function e_(e, t) {
      return (0, em.tR)((0, em.Yd)(e.getTime(), "UTC"))
        .toDate(t)
        .getTime()
    }
    function ek(e) {
      let t,
        a = (0, n.c)(10),
        { view: i, calendarEnabled: s, recurrenceEnabled: r, onChange: o } = e,
        d = (0, g.A)()
      if (a[0] !== s || a[1] !== d || a[2] !== o || a[3] !== r || a[4] !== i) {
        let e,
          n,
          c = d.formatMessage({ id: "scheduled.directory.listView", defaultMessage: "List view" }),
          u = d.formatMessage({ id: "scheduled.directory.calendarView", defaultMessage: "Calendar view" }),
          m = d.formatMessage({ id: "scheduled.directory.recurrenceView", defaultMessage: "Group by recurrence" })
        a[6] !== o || a[7] !== i
          ? ((e = function (e, t, a) {
              return (0, l.jsx)(eh.m, {
                content: t,
                children: (0, l.jsx)(I.$, {
                  uniform: !0,
                  size: "iconCircle",
                  color: "ghostActive",
                  "aria-label": t,
                  "aria-pressed": i === e,
                  onClick: () => o(e),
                  children: a,
                }),
              })
            }),
            (a[6] = o),
            (a[7] = i),
            (a[8] = e))
          : (e = a[8])
        let h = e
        ;(a[9] === Symbol.for("react.memo_cache_sentinel") ? ((n = (0, l.jsx)(z.gYX, {})), (a[9] = n)) : (n = a[9]),
          (t = (0, l.jsxs)("div", {
            className: "flex items-center gap-1",
            children: [
              h("list", c, n),
              s && h("calendar", u, (0, l.jsx)(z.KCO, {})),
              r && h("recurrence", m, (0, l.jsx)(z.TVU, {})),
            ],
          })),
          (a[0] = s),
          (a[1] = d),
          (a[2] = o),
          (a[3] = r),
          (a[4] = i),
          (a[5] = t))
      } else t = a[5]
      return t
    }
    function eN(e) {
      let t,
        a,
        i,
        s,
        r,
        o,
        d,
        u,
        m,
        p,
        y = (0, n.c)(21),
        { tasks: j, onEdit: v, switcher: b } = e,
        w = (0, c.gh)(Y.u),
        _ = (0, g.A)(),
        k = (0, ey.wv)(),
        N = _.timeZone ?? (0, eu.Xj)(),
        M = (0, em.gw)((0, em.Bq)(k, N)),
        S = (0, eu.kq)(M, _.locale, "sun"),
        [C, T] = (0, h.useState)(null),
        U = C && C.compare(S) > 0 ? C : S,
        { days: D, partial: E } = (function (e, t, a, l) {
          let n = Array.from({ length: 7 }, (e, a) => ({ date: t.add({ days: a }), runs: [] })),
            i = Math.max(l, t.toDate(a).getTime()),
            s = t.add({ weeks: 1 }).toDate(a).getTime()
          if (i >= s) return { days: n, partial: !1 }
          let r = !1
          for (let l of e) {
            let e = (function (e, t, a, l) {
              let n = (function (e, t) {
                if ("automation" in e) {
                  let { automation: t } = e
                  return "condition_watch" === t.timing_mode
                    ? null
                    : {
                        known: t.next_run_times.map(Date.parse).filter(Number.isFinite),
                        schedule: "once" === t.schedule_components.frequency ? null : t.schedule,
                        zone: t.default_timezone,
                        local: "local" === t.executor,
                      }
                }
                let a = (0, eA.b)(e)
                return null == a ? null : { known: [a], schedule: e.rrule, zone: t, local: !0 }
              })(e, l)
              if (!n) return { times: [], partial: !1 }
              let { known: i, schedule: s } = n,
                r = new Set(i),
                o = Math.max(...i)
              if (!i.length || o >= a || !s) return { times: r, partial: !1 }
              let d = (0, A.wo)(s).split("BEGIN:VEVENT"),
                c = 1 === d.length ? d : d.slice(1),
                u = !1,
                m = 1 === c.length ? o : void 0
              for (let e of c)
                try {
                  let l = (function (e, t, a, l, n) {
                    let i = e.match(/^(?:RRULE:|FREQ=)[^\r\n]+/gim),
                      s = i?.[0]?.toUpperCase().replace(/;UNTIL=(\d{8})(?=;|$)/, ";UNTIL=$1T235959")
                    if (!s || i?.length !== 1 || /^(?:EXDATE|RDATE|EXRULE)[:;]/im.test(e)) return null
                    let { zone: r, anchor: o } = (function (e, t) {
                        let a = /^DTSTART([^:\r\n]*):(\d{8}T\d{6})(Z?)/im.exec(e)
                        if (!a) return { zone: t.zone }
                        let l = a[1] ?? "",
                          n = /;TZID="?([^";]+)"?/i.exec(l)?.[1],
                          i = a[3] ? "UTC" : (n ?? t.zone),
                          s = /;X-OPENAI-RECURRENCE-ZONE=DTSTART(?:;|$)/i.test(l),
                          r = t.local || s ? i : t.zone,
                          o = ew.p3.parseString(`DTSTART:${a[2]}`).dtstart
                        return { zone: r, anchor: o && e_(o, i) }
                      })(e, t),
                      d = e.replace(/;X-OPENAI-RECURRENCE-ZONE=DTSTART/i, "")
                    if (!(0, ef.wp)(s) && !(0, ef.wp)((0, A.TB)(d, r))) return null
                    let c = ew.p3.parseString(s)
                    if ((c.interval ?? 1) <= 0) return null
                    let u =
                        t.local &&
                        null == o &&
                        (c.freq === ew.p3.MINUTELY || (c.freq === ew.p3.HOURLY && null == c.byminute))
                          ? "UTC"
                          : r,
                      m = (e) => (0, em.tR)((0, em.Yd)(e, u)).toDate("UTC"),
                      h = m(l),
                      g = (function (e, t, a, l) {
                        if (null != e) return l(e)
                        let n = (0, ef.RD)(a.replace(/;UNTIL=[^;]+/i, ""))
                        if (n?.interval !== 1) return null
                        let i = new Date(t)
                        return (i.setUTCHours(0, 0, 0, 0), i)
                      })(o ?? a, h, s, m)
                    if (!g) return null
                    if (c.freq === ew.p3.MINUTELY && g < h) {
                      let e = (c.interval ?? 1) * 6e4
                      g = new Date(h.getTime() - ((h.getTime() - g.getTime()) % e))
                    }
                    let f = c.until && /;UNTIL=\d{8}T\d{6}Z/.test(s) ? m(c.until.getTime()) : c.until,
                      x = m(n)
                    return new ew.p3({ ...c, dtstart: g, until: f && f < x ? f : x })
                      .between(h, x, !0)
                      .map((e) => e_(e, u))
                  })(e, n, m, t, a)
                  if (!l) {
                    u = !0
                    continue
                  }
                  for (let e of l) e > o && r.add(e)
                } catch {
                  u = !0
                }
              return { times: r, partial: u }
            })(l, i, s, a)
            for (let o of ((r = r || e.partial), e.times))
              if (o >= i && o < s) {
                let e = (0, em.gw)((0, em.Yd)(o, a)).compare(t)
                n[e]?.runs.push({ task: l, time: o })
              }
          }
          for (let e of n) e.runs.sort((e, t) => e.time - t.time)
          return { days: n, partial: r }
        })(j, U, N, k.getTime()),
        P = (0, x.Zp)(),
        L = (0, eb.M0)(),
        B = (0, c._U)(ev.JW, "3901104270")
      y[0] !== B || y[1] !== _ || y[2] !== P || y[3] !== L || y[4] !== v || y[5] !== w
        ? ((t = function (e) {
            "automation" in e && ((0, ex.B)(e) || (0, A.B4)(e)) ? (0, ej.m)(w, e, (0, ej.Kc)(e, B, _), P, L) : v(e)
          }),
          (y[0] = B),
          (y[1] = _),
          (y[2] = P),
          (y[3] = L),
          (y[4] = v),
          (y[5] = w),
          (y[6] = t))
        : (t = y[6])
      let W = t
      ;(y[7] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, l.jsx)(f.A, { id: "scheduled.directory.calendar", defaultMessage: "Calendar" })), (y[7] = a))
        : (a = y[7]),
        y[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, l.jsx)(I.$, {
              size: "actionSm",
              color: "secondary",
              onClick: () => T(null),
              children: (0, l.jsx)(f.A, { id: "scheduled.directory.today", defaultMessage: "Today" }),
            })),
            (y[8] = i))
          : (i = y[8]),
        y[9] !== _
          ? ((s = _.formatMessage({ id: "scheduled.directory.previousWeek", defaultMessage: "Previous week" })),
            (y[9] = _),
            (y[10] = s))
          : (s = y[10]),
        y[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, l.jsx)(z.z_d, { className: "rtl:rotate-180" })), (y[11] = r))
          : (r = y[11]),
        y[12] !== _
          ? ((o = _.formatMessage({ id: "scheduled.directory.nextWeek", defaultMessage: "Next week" })),
            (y[12] = _),
            (y[13] = o))
          : (o = y[13]),
        y[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, l.jsx)(z.uM3, { className: "rtl:rotate-180" })), (y[14] = d))
          : (d = y[14]),
        y[15] !== b
          ? ((u = (0, l.jsx)("div", { className: "border-s border-subtle ps-1", children: b })),
            (y[15] = b),
            (y[16] = u))
          : (u = y[16]))
      let O = D.map((e, t) => {
        let { date: a, runs: n } = e
        return (0, l.jsx)(
          eM,
          { date: a.toDate(N), today: 0 === M.compare(a), weekend: 0 === t || 6 === t, runs: n, onOpen: W },
          a.toString(),
        )
      })
      return (
        y[17] !== O
          ? ((m = (0, l.jsx)("div", { className: "grid grid-cols-1 @4xl:grid-cols-7", children: O })),
            (y[17] = O),
            (y[18] = m))
          : (m = y[18]),
        y[19] !== E
          ? ((p =
              E &&
              (0, l.jsx)("p", {
                className: "mx-2 mt-2 text-sm text-secondary",
                children: (0, l.jsx)(f.A, {
                  id: "scheduled.directory.partialWeek",
                  defaultMessage:
                    "Some schedules only show their next confirmed runs. Later runs may be missing from this week.",
                }),
              })),
            (y[19] = E),
            (y[20] = p))
          : (p = y[20]),
        (0, l.jsxs)(Z.L, {
          id: "active",
          showDivider: !1,
          title: a,
          action: (0, l.jsxs)("div", {
            className: "flex items-center gap-1",
            children: [
              i,
              (0, l.jsx)(I.$, {
                uniform: !0,
                size: "iconCircle",
                color: "ghost",
                "aria-label": s,
                disabled: 0 === U.compare(S),
                onClick: () => T(U.subtract({ weeks: 1 })),
                children: r,
              }),
              (0, l.jsx)(I.$, {
                uniform: !0,
                size: "iconCircle",
                color: "ghost",
                "aria-label": o,
                onClick: () => T(U.add({ weeks: 1 })),
                children: d,
              }),
              u,
            ],
          }),
          children: [
            (0, l.jsxs)("div", {
              className: "@container mx-2",
              children: [
                (0, l.jsx)("span", {
                  role: "status",
                  className: "sr-only",
                  children: _.formatDateTimeRange(U.toDate(N), U.add({ days: 6 }).toDate(N), {
                    dateStyle: "long",
                    timeZone: N,
                  }),
                }),
                m,
              ],
            }),
            p,
          ],
        })
      )
    }
    function eM(e) {
      let t,
        a,
        i,
        s,
        r,
        o,
        d,
        c,
        u,
        m,
        x,
        p,
        y = (0, n.c)(41),
        { date: j, today: v, weekend: b, runs: w, onOpen: _ } = e,
        k = (0, g.A)(),
        [N, M] = (0, h.useState)(!1)
      ;(y[0] !== j || y[1] !== k
        ? ((t = k.formatDate(j, { dateStyle: "full" })), (y[0] = j), (y[1] = k), (y[2] = t))
        : (t = y[2]),
        y[3] !== j || y[4] !== k
          ? ((a = k.formatDate(j, { weekday: "short" })), (y[3] = j), (y[4] = k), (y[5] = a))
          : (a = y[5]))
      let S = v ? "date" : void 0,
        C = v && "bg-blue text-white"
      ;(y[6] !== C
        ? ((i = (0, eg.A)("grid size-5 place-items-center rounded-full", C)), (y[6] = C), (y[7] = i))
        : (i = y[7]),
        y[8] !== j || y[9] !== k
          ? ((s = k.formatDate(j, { day: "numeric" })), (y[8] = j), (y[9] = k), (y[10] = s))
          : (s = y[10]),
        y[11] !== S || y[12] !== i || y[13] !== s
          ? ((r = (0, l.jsx)("span", { "aria-current": S, className: i, children: s })),
            (y[11] = S),
            (y[12] = i),
            (y[13] = s),
            (y[14] = r))
          : (r = y[14]),
        y[15] !== a || y[16] !== r
          ? ((o = (0, l.jsxs)("div", {
              className:
                "flex h-9 w-20 shrink-0 items-center justify-center gap-1 text-sm text-secondary select-none @4xl:h-auto @4xl:w-auto @4xl:pb-1",
              children: [a, r],
            })),
            (y[15] = a),
            (y[16] = r),
            (y[17] = o))
          : (o = y[17]))
      let T = b && "@4xl:bg-surface-secondary/50"
      if (
        (y[18] !== T
          ? ((d = (0, eg.A)(
              "flex min-w-0 flex-1 flex-col gap-1 border-subtle py-1 pe-1.5 @4xl:min-h-56 @4xl:border-t @4xl:border-s @4xl:py-2 @4xl:ps-1.5",
              T,
            )),
            (y[18] = T),
            (y[19] = d))
          : (d = y[19]),
        y[20] !== N || y[21] !== w ? ((c = N ? w : w.slice(0, 4)), (y[20] = N), (y[21] = w), (y[22] = c)) : (c = y[22]),
        y[23] !== k || y[24] !== _ || y[25] !== c)
      ) {
        let e
        ;(y[27] !== k || y[28] !== _
          ? ((e = (e) => {
              let { task: t, time: a } = e,
                n = "automation" in t ? t.automation : null,
                i = (0, em.Bq)(new Date(a), k.timeZone ?? (0, eu.Xj)()),
                s = "automation" in t ? `cloud-${t.automation.id}` : `local-${t.id}`,
                r = "automation" in t ? (0, A.OK)(t) : t.name
              return (0, l.jsx)(
                eh.m,
                {
                  content: r,
                  children: (0, l.jsxs)("button", {
                    type: "button",
                    className:
                      "flex cursor-interaction items-center gap-1.5 rounded-md bg-text/5 px-1.5 py-1 text-start text-sm hover:bg-text/10 @4xl:items-start",
                    onClick: () => _(t),
                    children: [
                      (0, l.jsx)("span", {
                        "aria-hidden": !0,
                        className: "shrink-0 @4xl:mt-0.5",
                        children: (0, l.jsx)(ep.q, {
                          className: "size-4 object-contain",
                          source: "saved_task",
                          iconUrl: n?.icon_url,
                          fallback: n?.display_emoji || (0, l.jsx)(z.KCO, {}),
                        }),
                      }),
                      (0, l.jsxs)("span", {
                        className:
                          "flex min-w-0 flex-1 items-center justify-between gap-2 @4xl:flex-col @4xl:items-stretch @4xl:gap-0",
                        children: [
                          (0, l.jsx)("span", { className: "truncate font-medium", children: r }),
                          n?.timing_mode === "flexible_schedule"
                            ? (0, l.jsx)("span", {
                                className: "shrink-0 truncate text-xs text-secondary",
                                children: (0, l.jsx)(f.A, {
                                  id: "scheduled.directory.calendar.daypart",
                                  defaultMessage:
                                    "{daypart, select, morning {Morning} afternoon {Afternoon} evening {Evening} other {Night}}",
                                  values: { daypart: (0, ef.C_)(i.hour) },
                                }),
                              })
                            : (0, l.jsx)("time", {
                                className: "shrink-0 text-xs whitespace-nowrap text-secondary",
                                dateTime: new Date(a).toISOString(),
                                children: k.formatTime(a, {
                                  hour: "numeric",
                                  minute: 0 === i.minute ? void 0 : "2-digit",
                                }),
                              }),
                        ],
                      }),
                    ],
                  }),
                },
                `${s}-${a}`,
              )
            }),
            (y[27] = k),
            (y[28] = _),
            (y[29] = e))
          : (e = y[29]),
          (u = c.map(e)),
          (y[23] = k),
          (y[24] = _),
          (y[25] = c),
          (y[26] = u))
      } else u = y[26]
      return (
        y[30] !== N || y[31] !== w.length
          ? ((m =
              w.length > 4 &&
              (0, l.jsx)(I.$, {
                color: "ghost",
                size: "actionSm",
                "aria-expanded": N,
                onClick: () => M(!N),
                children: N
                  ? (0, l.jsx)(f.A, { id: "scheduled.directory.calendar.less", defaultMessage: "Show less" })
                  : (0, l.jsx)(f.A, {
                      id: "scheduled.directory.calendar.more",
                      defaultMessage: "+{count, number} more",
                      values: { count: w.length - 4 },
                    }),
              })),
            (y[30] = N),
            (y[31] = w.length),
            (y[32] = m))
          : (m = y[32]),
        y[33] !== d || y[34] !== u || y[35] !== m
          ? ((x = (0, l.jsxs)("div", { className: d, children: [u, m] })),
            (y[33] = d),
            (y[34] = u),
            (y[35] = m),
            (y[36] = x))
          : (x = y[36]),
        y[37] !== t || y[38] !== x || y[39] !== o
          ? ((p = (0, l.jsxs)("div", {
              className: "flex min-w-0 border-subtle @max-4xl:not-first:border-t @4xl:flex-col",
              role: "group",
              "aria-label": t,
              children: [o, x],
            })),
            (y[37] = t),
            (y[38] = x),
            (y[39] = o),
            (y[40] = p))
          : (p = y[40]),
        p
      )
    }
    var eS = a("IrSs"),
      eI = a("cFNI"),
      eC = a("q3j5"),
      eT = a("oyQi")
    function eU(e) {
      if ("automation" in e) {
        if (null != e.teamId) return "teams"
        if (null != e.automation.aeon_id) return `dot:${e.automation.aeon_id}`
      }
      return "you"
    }
    var eD = a("FHB0"),
      eE = a("mmmg")
    let eP = ["daily", "weekdays", "weekly", "monthly", "other"]
    function eL(e) {
      let t,
        a,
        i,
        s,
        r,
        o = (0, n.c)(11),
        { tasks: c, renderTask: u } = e
      if (o[0] !== u || o[1] !== c) {
        let e = d()(c, eB)
        ;((i = "@container"),
          (t = "grid grid-cols-1 gap-3 @lg:grid-cols-2 @5xl:grid-cols-4"),
          (a = eP.map((t) => {
            let a = e[t]
            return null == a
              ? null
              : (0, l.jsx)(
                  E.Z,
                  {
                    id: t,
                    title: (0, l.jsx)(f.A, {
                      id: "scheduled.directory.recurrenceHeading",
                      defaultMessage:
                        "{cadence, select, daily {Daily} weekdays {Weekdays} weekly {Weekly} monthly {Monthly} other {Other}}",
                      values: { cadence: t },
                    }),
                    children: (0, l.jsx)(F.I, { isSingleColumn: !0, gap: "compact", children: a.map(u) }),
                  },
                  t,
                )
          })),
          (o[0] = u),
          (o[1] = c),
          (o[2] = t),
          (o[3] = a),
          (o[4] = i))
      } else ((t = o[2]), (a = o[3]), (i = o[4]))
      return (
        o[5] !== t || o[6] !== a
          ? ((s = (0, l.jsx)("div", { className: t, children: a })), (o[5] = t), (o[6] = a), (o[7] = s))
          : (s = o[7]),
        o[8] !== i || o[9] !== s
          ? ((r = (0, l.jsx)("div", { className: i, children: s })), (o[8] = i), (o[9] = s), (o[10] = r))
          : (r = o[10]),
        r
      )
    }
    function eB(e) {
      let t = (function (e) {
        if (!("automation" in e)) return (0, ef.RD)(e.rrule)
        let { schedule: t, schedule_components: a, timing_mode: l, default_timezone: n } = e.automation
        if ("condition_watch" === l || "once" === a.frequency || (0, A.nl)(t, n)) return null
        let i = (0, A.TB)(t, n)
        return (0, ef.RD)(i.replace(/;UNTIL=[^;\r\n]+/i, "").replace(/;BYSECOND=0(?=;|$)/g, ""), a)
      })(e)
      if (t?.interval !== 1 || t.monthDays.length > 1) return "other"
      let { frequency: a, weekdays: l } = t
      if ("weekly" === a) {
        if ((0, eE.Gz)(l, eE.GR)) return "daily"
        if ((0, eE.Gz)(l, ["MO", "TU", "WE", "TH", "FR"])) return "weekdays"
        if (l.length > 1) return "other"
      }
      return "daily" === a || "weekly" === a || "monthly" === a ? a : "other"
    }
    var eW = a("qjHn"),
      ez = a("SPnB"),
      eO = a("h0qr"),
      eF = a("wpZr"),
      eR = a("fgWu"),
      e$ = a("njZz"),
      eH = a("Fqgg"),
      eZ = a("YCVA")
    function eG(e) {
      let t,
        a,
        s,
        r,
        o,
        d,
        u,
        m = (0, n.c)(24),
        { item: h, onEdit: p } = e,
        y = (0, c.gh)(Y.u),
        j = (0, g.A)(),
        v = (0, x.Zp)(),
        b = (0, eb.M0)(),
        w = (0, c._U)(ev.JW, "3901104270")
      ;(m[0] !== h ? ((t = (0, ex.s)(h)), (m[0] = h), (m[1] = t)) : (t = m[1]),
        m[2] !== h.automation.id || m[3] !== t
          ? ((a = { tboId: t, automationId: h.automation.id }), (m[2] = h.automation.id), (m[3] = t), (m[4] = a))
          : (a = m[4]))
      let { isEnabled: _ } = (0, i.S2)(eR.b, a),
        k = (0, ej.Kc)(h, w, j, _),
        N = (0, eF.W$)(h),
        M = (0, c._U)(N ? eF.lS : null, N?.kind ?? "task"),
        S = (0, c.Ul)(ez.chatGptAuthenticatedAccountId$),
        I = (0, ej.gZ)(y, h, k, v, b, { target: N, viewer: M, accountId: S }),
        T = (0, A.lZ)(h.automation.schedule)
      m[5] !== h ? ((s = (0, A.aZ)(h)), (m[5] = h), (m[6] = s)) : (s = m[6])
      let U = s,
        D = "flexible_schedule" === h.automation.timing_mode,
        E = k.scheduleLabel
      if (T) {
        let e
        ;(m[7] !== j
          ? ((e = j.formatMessage({
              id: "scheduled.directory.multipleSchedules",
              defaultMessage: "Multiple schedules",
            })),
            (m[7] = j),
            (m[8] = e))
          : (e = m[8]),
          (E = e))
      } else if (k.oneTime) {
        let e
        ;(m[9] !== j
          ? ((e = j.formatMessage({ id: "scheduled.directory.once", defaultMessage: "Once" })), (m[9] = j), (m[10] = e))
          : (e = m[10]),
          (E = e))
      } else if (D) {
        let e
        ;(m[11] !== j
          ? ((e = j.formatMessage({ id: "scheduled.directory.flexibleSchedule", defaultMessage: "Flexible schedule" })),
            (m[11] = j),
            (m[12] = e))
          : (e = m[12]),
          (E = e))
      }
      let P = k.dot
          ? j.formatMessage(
              { id: "scheduled.directory.fromYourDot", defaultMessage: "From your {dot}" },
              { dot: "dot" },
            )
          : null,
        L = !k.dot && !(0, A.B4)(h),
        B = (e) => {
          ;(0, eZ.WT)(e) && (e.preventDefault(), L ? p() : I.open())
        }
      ;(m[13] !== h.automation.display_emoji
        ? ((r = h.automation.display_emoji || (0, l.jsx)(z.yn5, {})), (m[13] = h.automation.display_emoji), (m[14] = r))
        : (r = m[14]),
        m[15] !== h.automation.icon_url || m[16] !== r
          ? ((o = (0, l.jsx)(ep.q, {
              className: "size-6 object-contain",
              source: "saved_task",
              iconUrl: h.automation.icon_url,
              fallback: r,
            })),
            (m[15] = h.automation.icon_url),
            (m[16] = r),
            (m[17] = o))
          : (o = m[17]),
        m[18] !== P
          ? ((d = P
              ? (0, l.jsx)("span", {
                  className:
                    "sr-only shrink-0 text-sm font-normal text-secondary group-has-[>a:focus-visible]:not-sr-only [@media(hover:none)]:not-sr-only",
                  children: P,
                })
              : null),
            (m[18] = P),
            (m[19] = d))
          : (d = m[19]))
      let W = L ? p : void 0,
        O = !L
      return (
        m[20] !== h || m[21] !== W || m[22] !== O
          ? ((u = (0, l.jsx)(ee.Oi, { item: h, directory: !0, onEdit: W, showCopyTaskLink: !1, showRunNow: O })),
            (m[20] = h),
            (m[21] = W),
            (m[22] = O),
            (m[23] = u))
          : (u = m[23]),
        (0, l.jsx)(C.i, {
          icon: o,
          iconBadge: P
            ? (0, l.jsx)(eh.m, {
                content: P,
                children: (0, l.jsx)(x.N_, {
                  "aria-hidden": !0,
                  tabIndex: -1,
                  className: "pointer-events-auto flex",
                  to: I.to,
                  onClick: B,
                  children: (0, l.jsx)(e$.A, { className: "icon-sm text-secondary" }),
                }),
              })
            : null,
          title: (0, l.jsxs)("span", {
            className: "flex min-w-0 items-center gap-2",
            children: [
              (0, l.jsx)("span", { className: "truncate", children: k.title }),
              d,
              k.teamId ? (0, l.jsx)(eq, { teamId: k.teamId }) : null,
            ],
          }),
          description:
            "active" !== k.status || U || "condition_watch" === h.automation.timing_mode
              ? (0, l.jsx)(eH.Z, {
                  ...k,
                  showTime: !D,
                  oneTime: !1,
                  date: U,
                  rrule: T || k.oneTime || (!D && /(?:^|;)BYDAY=/.test(k.rrule)) ? "" : k.rrule,
                  scheduleLabel: E,
                })
              : (0, l.jsx)(f.A, { id: "scheduled.directory.noUpcomingRun", defaultMessage: "No upcoming run" }),
          to: I.to,
          onClick: B,
          actions: u,
        })
      )
    }
    function eq(e) {
      let t,
        a,
        i,
        s,
        r = (0, n.c)(12),
        { teamId: o } = e,
        d = (0, g.A)(),
        u = (0, c.Ul)(ez.chatGptAuthenticatedAccountId$),
        { data: m } = (0, c._U)(eo.IB, u)
      r[0] !== o || r[1] !== m ? ((t = m?.find((e) => e.id === o)), (r[0] = o), (r[1] = m), (r[2] = t)) : (t = r[2])
      let h = t
      r[3] !== d || r[4] !== h?.name
        ? ((a = h?.name ?? d.formatMessage({ id: "scheduled.directory.team", defaultMessage: "Team task" })),
          (r[3] = d),
          (r[4] = h?.name),
          (r[5] = a))
        : (a = r[5])
      let f = a,
        x = h?.avatar,
        p = h?.name
      return (
        r[6] !== x || r[7] !== p
          ? ((i = (0, l.jsx)(eT.n, { avatar: x, name: p, size: "small" })), (r[6] = x), (r[7] = p), (r[8] = i))
          : (i = r[8]),
        r[9] !== f || r[10] !== i
          ? ((s = (0, l.jsx)("span", { role: "img", "aria-label": f, title: f, children: i })),
            (r[9] = f),
            (r[10] = i),
            (r[11] = s))
          : (s = r[11]),
        s
      )
    }
    function eV(e) {
      let t,
        a,
        i,
        s,
        r,
        o,
        d,
        c,
        u = (0, n.c)(24),
        { automation: m, onEdit: h } = e,
        f = (0, g.A)()
      u[0] !== m || u[1] !== f ? ((t = (0, eO.r)(m, f)), (u[0] = m), (u[1] = f), (u[2] = t)) : (t = u[2])
      let x = t
      u[3] === Symbol.for("react.memo_cache_sentinel") ? ((a = (0, l.jsx)(z.yn5, {})), (u[3] = a)) : (a = u[3])
      let p = m.name
      u[4] !== m ? ((i = (0, eA.b)(m)), (u[4] = m), (u[5] = i)) : (i = u[5])
      let y = "PAUSED" === m.status ? "paused" : "active"
      ;(u[6] !== m.rrule || u[7] !== x || u[8] !== i || u[9] !== y
        ? ((s = (0, l.jsx)(eH.Z, { oneTime: !1, date: i, rrule: m.rrule, status: y, scheduleLabel: x })),
          (u[6] = m.rrule),
          (u[7] = x),
          (u[8] = i),
          (u[9] = y),
          (u[10] = s))
        : (s = u[10]),
        u[11] !== m.id
          ? ((r = new URLSearchParams({ automationId: m.id, automationSource: "local" })), (u[11] = m.id), (u[12] = r))
          : (r = u[12]))
      let j = `/scheduled?${r}`
      return (
        u[13] !== h
          ? ((o = (e) => {
              ;(0, eZ.WT)(e) && (e.preventDefault(), h())
            }),
            (u[13] = h),
            (u[14] = o))
          : (o = u[14]),
        u[15] !== m || u[16] !== h
          ? ((d = (0, l.jsx)(ee.WJ, { automation: m, onEdit: h })), (u[15] = m), (u[16] = h), (u[17] = d))
          : (d = u[17]),
        u[18] !== m.name || u[19] !== d || u[20] !== s || u[21] !== j || u[22] !== o
          ? ((c = (0, l.jsx)(C.i, { icon: a, title: p, description: s, to: j, onClick: o, actions: d })),
            (u[18] = m.name),
            (u[19] = d),
            (u[20] = s),
            (u[21] = j),
            (u[22] = o),
            (u[23] = c))
          : (c = u[23]),
        c
      )
    }
    let eK = (0, i.Es)(Y.u, (e) => e.signal$(null, "list")),
      eX = [],
      eY = { all: [...es.AU], active: ["active"], paused: ["paused"], completed: ["completed"], suggested: eX }
    function eQ() {
      let e,
        t,
        a,
        i,
        s,
        r,
        o = (0, n.c)(12),
        d = (0, x.KC)() ?? 0,
        [c, m] = (0, h.useState)(null)
      o[0] !== d ? ((e = (e) => m({ viewActivation: d, attribution: e })), (o[0] = d), (o[1] = e)) : (e = o[1])
      let g = e
      o[2] === Symbol.for("react.memo_cache_sentinel") ? ((t = () => m(null)), (o[2] = t)) : (t = o[2])
      let f = t
      return (
        o[3] === Symbol.for("react.memo_cache_sentinel") ? ((a = (0, l.jsx)(eJ, {})), (o[3] = a)) : (a = o[3]),
        o[4] !== g
          ? ((i = (0, l.jsx)(u.y9, { enabled: !1, children: (0, l.jsx)(e1, { onCreate: g }) })), (o[4] = g), (o[5] = i))
          : (i = o[5]),
        o[6] !== c || o[7] !== d
          ? ((s =
              c?.viewActivation === d ? (0, l.jsx)(eW.q, { creationAttribution: c.attribution, onDismiss: f }) : null),
            (o[6] = c),
            (o[7] = d),
            (o[8] = s))
          : (s = o[8]),
        o[9] !== i || o[10] !== s
          ? ((r = (0, l.jsxs)(F.P, { className: "flex h-full min-h-0 w-full flex-1 flex-col", children: [a, i, s] })),
            (o[9] = i),
            (o[10] = s),
            (o[11] = r))
          : (r = o[11]),
        r
      )
    }
    function eJ() {
      let e,
        t,
        a,
        i,
        o,
        d,
        u = (0, n.c)(15),
        m = (0, c.gh)(Q.GD),
        h = (0, g.A)(),
        f = (0, c.Ul)(v.SZ)
      if (0 === (0, c.Ul)(j.It.tabs$).length) return null
      ;(u[0] !== h
        ? ((e = h.formatMessage({ id: "scheduled.directory.togglePanel", defaultMessage: "Toggle side panel" })),
          (u[0] = h),
          (u[1] = e))
        : (e = u[1]),
        u[2] !== f || u[3] !== m
          ? ((t = () => (f ? (0, ec.u)(m) : (0, ec.m)(m, { activateFallbackTab: !0 }))),
            (u[2] = f),
            (u[3] = m),
            (u[4] = t))
          : (t = u[4]))
      let x = f ? r.s : s._
      return (
        u[5] !== x
          ? ((a = (0, l.jsx)(W.I, { className: "rotate-180", asset: x })), (u[5] = x), (u[6] = a))
          : (a = u[6]),
        u[7] !== f || u[8] !== e || u[9] !== t || u[10] !== a
          ? ((i = (0, l.jsx)(y.G.HeaderAction, {
              actionId: "scheduled-side-panel",
              align: "end",
              slotPosition: "right",
              order: 300,
              children: (0, l.jsx)(ed.j, { label: e, pressed: f, onClick: t, children: a }),
            })),
            (u[7] = f),
            (u[8] = e),
            (u[9] = t),
            (u[10] = a),
            (u[11] = i))
          : (i = u[11]),
        u[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, l.jsx)(y.G.RightPanelTabs, {})), (u[12] = o))
          : (o = u[12]),
        u[13] !== i ? ((d = (0, l.jsxs)(l.Fragment, { children: [i, o] })), (u[13] = i), (u[14] = d)) : (d = u[14]),
        d
      )
    }
    function e0(e) {
      let t,
        a,
        i,
        s,
        r,
        o,
        d,
        u,
        m = (0, n.c)(19),
        { onCreate: h } = e,
        x = (0, c.gh)(Y.u),
        p = (0, g.A)(),
        y = (0, c.Ul)(J.GB),
        j = (0, K.p8)()
      return (
        m[0] !== p
          ? ((t = p.formatMessage({ id: "scheduled.directory.new", defaultMessage: "New" })), (m[0] = p), (m[1] = t))
          : (t = m[1]),
        m[2] !== y || m[3] !== t
          ? ((a = (0, l.jsx)(T.j, { uniformAtMobile: y, label: t })), (m[2] = y), (m[3] = t), (m[4] = a))
          : (a = m[4]),
        m[5] !== p || m[6] !== x || m[7] !== j
          ? ((i = () =>
              (function ({ scheduledPageScope: e, intl: t, startNewConversation: a }) {
                let l = t.formatMessage({
                  id: "inbox.automations.createWithChatGPT.prompt",
                  defaultMessage:
                    "Let's set up a scheduled task together. First, explain how scheduled tasks work in ChatGPT. Then interview me to figure out what I need scheduled and when it should run.",
                })
                a(
                  null == e
                    ? { prefillPrompt: l }
                    : {
                        prefillPrompt: l,
                        freshDraft: !0,
                        onFreshChatDraftCreated: (t) => {
                          let a = e.get(M.Sk)
                          if (null == a) return
                          let n = "scheduled_page_new_task"
                          e.set(S.E5, t, {
                            accountId: a,
                            origin: n,
                            originalText: l,
                            messageMetadata: {
                              automation_creation_attribution: { origin: n, flow_id: crypto.randomUUID() },
                            },
                          })
                        },
                      },
                )
              })({ scheduledPageScope: x, intl: p, startNewConversation: j })),
            (m[5] = p),
            (m[6] = x),
            (m[7] = j),
            (m[8] = i))
          : (i = m[8]),
        m[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, l.jsx)(f.A, { id: "scheduled.directory.inChat", defaultMessage: "Create in chat" })), (m[9] = s))
          : (s = m[9]),
        m[10] !== i
          ? ((r = (0, l.jsx)(B.ms.Item, { onSelect: i, children: s })), (m[10] = i), (m[11] = r))
          : (r = m[11]),
        m[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, l.jsx)(f.A, { id: "scheduled.directory.manual", defaultMessage: "Create manually" })),
            (m[12] = o))
          : (o = m[12]),
        m[13] !== h
          ? ((d = (0, l.jsx)(B.ms.Item, { onSelect: h, children: o })), (m[13] = h), (m[14] = d))
          : (d = m[14]),
        m[15] !== a || m[16] !== r || m[17] !== d
          ? ((u = (0, l.jsxs)(B.Ab, { align: "end", contentWidth: "icon", triggerButton: a, children: [r, d] })),
            (m[15] = a),
            (m[16] = r),
            (m[17] = d),
            (m[18] = u))
          : (u = m[18]),
        u
      )
    }
    function e1(e) {
      var t, a
      let s,
        r,
        o,
        u,
        j,
        v,
        N,
        M,
        S,
        C,
        T,
        B,
        K,
        Q,
        es,
        ed,
        ec,
        eu,
        em,
        eh,
        eg,
        ef,
        ex,
        ep,
        ey,
        ej,
        ev,
        eb,
        ew = (0, n.c)(91),
        { onCreate: eA } = e,
        e_ = (0, c.gh)(Y.u),
        eM = (0, g.A)(),
        eE = (0, c.Ul)(J.GB),
        [eP, eB] = (0, h.useState)(""),
        eW = eP.trim().toLocaleLowerCase(),
        ez = (0, c.Ul)(_.H),
        eO = (0, c.Ul)(k.B),
        eF = (0, c.Ul)(eD.Ax),
        eR = (0, x.zy)(),
        e$ = (0, x.Zp)(),
        eH =
          "active" === (eb = new URLSearchParams(eR.search).get("group")) ||
          "paused" === eb ||
          "completed" === eb ||
          "suggested" === eb
            ? eb
            : "all",
        eZ = eY[eH],
        eq = (0, m.No)((0, i.yv)(eZ.includes("active") ? eD.t2 : void 0)),
        eQ = (0, m.No)((0, i.yv)("active" === eH ? eD.M7 : void 0)),
        eJ = (0, m.No)((0, i.yv)(eq || eQ ? eK : void 0))
      ew[0] !== eq || ew[1] !== eQ || ew[2] !== eJ
        ? ((s = "list"),
          eq && "calendar" === eJ ? (s = "calendar") : eQ && "recurrence" === eJ && (s = "recurrence"),
          (ew[0] = eq),
          (ew[1] = eQ),
          (ew[2] = eJ),
          (ew[3] = s))
        : (s = ew[3])
      let e1 = "suggested" !== eH,
        e4 = (0, c._U)(e1 ? ea.l_ : null, eZ),
        [e5, e6] = (0, h.useState)("all"),
        e7 = eF && e1,
        e8 = (0, c.Ul)(eF ? ea._V : null)
      ew[4] === Symbol.for("react.memo_cache_sentinel") ? ((r = { enabled: !1 }), (ew[4] = r)) : (r = ew[4])
      let e9 = (0, c._U)(e8 ? eo.IB : null, ez, r),
        te = (0, c.Ul)(e7 ? el.L : null),
        tt = (0, c.Ul)(te ? X.Tr : null)
      e7 || "all" === e5 || e6("all")
      let {
          plugins: ta,
          owner: tl,
          triggerLabel: tn,
          groups: ti,
          showFilter: ts,
          teamOnly: tr,
          matchesCreator: to,
        } = (function ({ teams: e = [], profiles: t = [], items: a = [], selected: n, dotsEnabled: i }) {
          let s = (0, l.jsx)(f.A, { id: "scheduled.directory.creator.you", defaultMessage: "You" }),
            r = (0, l.jsx)(f.A, { id: "scheduled.directory.creator.teams", defaultMessage: "Teams" }),
            o = new Map([
              ["you", s],
              ["teams", r],
            ]),
            d = new Map()
          for (let e of t) d.set(`dot:${e.id}`, e.display_name)
          for (let e of a) {
            let t = eU(e)
            t.startsWith("dot:") && !d.has(t) && d.set(t, null)
          }
          i && n.startsWith("dot:") && !d.has(n) && d.set(n, null)
          let c = Array.from(d, ([e, t]) => {
              let a = (0, eC.x)(t)
                ? (0, l.jsx)(f.A, {
                    id: "scheduled.directory.creator.dot",
                    defaultMessage: "Your {dot}",
                    values: { dot: "dot" },
                  })
                : t
              return (o.set(e, a), { value: e, label: a, icon: (0, l.jsx)(W.I, { asset: eS.k }) })
            }),
            u = [
              {
                id: "creator",
                title: (0, l.jsx)(f.A, { id: "scheduled.directory.createdBy", defaultMessage: "Created by" }),
                options: [
                  {
                    value: "all",
                    label: (0, l.jsx)(f.A, { id: "scheduled.directory.owner.all", defaultMessage: "All" }),
                    icon: (0, l.jsx)(z.gYX, {}),
                  },
                  { value: "you", label: s, icon: (0, l.jsx)(W.I, { asset: eI.x }) },
                  ...c,
                  ...(e.length > 0 ? [{ value: "teams", label: r, icon: (0, l.jsx)(z.oJq, {}) }] : []),
                ],
              },
              {
                id: "teams",
                title: (0, l.jsx)(f.A, {
                  id: "scheduled.directory.scheduledByTeam",
                  defaultMessage: "Scheduled by team",
                }),
                options: e
                  .toSorted((e, t) => e.name.localeCompare(t.name))
                  .map((e) => ({
                    value: `team:${e.id}`,
                    label: e.name,
                    icon: (0, l.jsx)(eT.n, { avatar: e.avatar, size: "small" }),
                  })),
              },
            ],
            m = u.flatMap(({ options: e }) => e).find(({ value: e }) => e === n),
            h = m?.value ?? "all"
          return {
            plugins: u,
            groups: o,
            owner: h,
            triggerLabel: "all" === h ? null : m?.label,
            showFilter: e.length > 0 || d.size > 0 || "all" !== h,
            teamOnly: "teams" === h || h.startsWith("team:"),
            matchesCreator: (e) => "all" === h || eU(e) === h || (null != e.teamId && h === `team:${e.teamId}`),
          }
        })({
          teams: e9?.data,
          profiles: tt ?? void 0,
          items: e7 ? (e4 ?? void 0) : void 0,
          selected: e5,
          dotsEnabled: !0 === te,
        }),
        td = e1 && !tr,
        tc = (0, c._U)(eo.lc, ez) && e1 && ("all" === tl || tr),
        tu = (0, c._U)(er.X6, ez, { enabled: tc })
      ew[5] === Symbol.for("react.memo_cache_sentinel")
        ? ((o = { name: "automations.local" }), (ew[5] = o))
        : (o = ew[5])
      let tm = (0, c._U)(p.G, o),
        th = td && !tl.startsWith("dot:") && tm.isCapable
      ew[6] !== th ? ((u = { enabled: th }), (ew[6] = th), (ew[7] = u)) : (u = ew[7])
      let tg = (0, c.Ul)(b.Pu, u),
        tf = th ? tg.data?.items : void 0
      ew[8] !== td || ew[9] !== eZ
        ? ((j = td && eZ.includes("active") ? "active" : []), (ew[8] = td), (ew[9] = eZ), (ew[10] = j))
        : (j = ew[10])
      let tx = (0, c._U)(ea.Ab, j)
      ew[11] !== td || ew[12] !== eZ
        ? ((v = td && eZ.includes("paused") ? "paused" : []), (ew[11] = td), (ew[12] = eZ), (ew[13] = v))
        : (v = ew[13])
      let tp = (0, c._U)(ea.Ab, v)
      ew[14] !== td || ew[15] !== eZ
        ? ((N = td && eZ.includes("completed") ? "completed" : []), (ew[14] = td), (ew[15] = eZ), (ew[16] = N))
        : (N = ew[16])
      let ty = (0, c._U)(ea.Ab, N),
        tj = "suggested" === eH || ("all" === eH && "all" === tl),
        [tv, tb] = (0, h.useState)(null)
      ew[17] !== tv || ew[18] !== e4 || ew[19] !== tf
        ? ((M =
            tv &&
            ("automation" in tv
              ? (e4?.find((e) => {
                  let { automation: t } = e
                  return t.id === tv.automation.id
                }) ?? tv)
              : (tf?.find((e) => {
                  let { id: t } = e
                  return t === tv.id
                }) ?? tv))),
          (ew[17] = tv),
          (ew[18] = e4),
          (ew[19] = tf),
          (ew[20] = M))
        : (M = ew[20])
      let tw = M,
        tA = eW.length > 0,
        t_ = ((t = tA || "all" !== tl), (a = "calendar" === s), td ? (t ? eY[eH] : a ? eY.active : eX) : eX),
        tk = { active: tx, paused: tp, completed: ty },
        tN = eZ.some((e) => tk[e].isError),
        tM =
          tc &&
          (tu.isError || tu.data?.failedTeamIds.some((e) => "all" === tl || "teams" === tl || tl === `team:${e}`)),
        tS = th && tg.isError,
        tI = tN || tM || tS,
        tC =
          e1 &&
          !tI &&
          ((!eO.isCapable && eO.isLoading) ||
            (td && (tm.isLoading || (th && tg.isLoading))) ||
            eZ.some((e) => tk[e].isLoading) ||
            (tc && tu.isLoading)),
        tT = t_.some((e) => !tk[e].isExhausted),
        tU = tC || tT
      ;(ew[21] !== ez || ew[22] !== tN || ew[23] !== t_ || ew[24] !== e_ || ew[25] !== tT
        ? ((S = [e_, ez, tT, tN, t_]),
          (ew[21] = ez),
          (ew[22] = tN),
          (ew[23] = t_),
          (ew[24] = e_),
          (ew[25] = tT),
          (ew[26] = S))
        : (S = ew[26]),
        (0, h.useEffect)(() => {
          if (!tT || tN) return
          let e = new AbortController()
          return ((0, ea.Uv)(e_, t_, () => !e.signal.aborted), () => e.abort())
        }, S))
      let tD = (e) => e.toLocaleLowerCase().includes(eW)
      ew[27] !== e4 ? ((C = e4 ?? []), (ew[27] = e4), (ew[28] = C)) : (C = ew[28])
      let { local: tE, cloud: tP } = (0, ea.iy)(tf, C),
        tL = tP.filter((e) => to(e) && (tD((0, A.OK)(e)) || tD(e.automation.prompt ?? ""))),
        tB = [
          ...tE.filter((e) => eZ.includes("PAUSED" === e.status ? "paused" : "active") && (tD(e.name) || tD(e.prompt))),
          ...tL,
        ].toSorted((e, t) => (0, ei.T)(e, t, void 0, eW))
      ew[29] === Symbol.for("react.memo_cache_sentinel")
        ? ((T = (0, l.jsx)(f.A, { id: "scheduled.directory.loading", defaultMessage: "Loading tasks\u2026" })),
          (ew[29] = T))
        : (T = ew[29])
      let tW = T
      ew[30] !== tW ? ((B = (0, l.jsx)(L.t, { loadingLabel: tW })), (ew[30] = tW), (ew[31] = B)) : (B = ew[31])
      let tz = B,
        tO = (0, m.No)((0, i.yv)("all" !== eH || tA ? void 0 : eD.B8))
      ew[32] === Symbol.for("react.memo_cache_sentinel")
        ? ((K = {
            all: (0, l.jsx)(et.k, {}),
            active: (0, l.jsx)(f.A, { ...w.M.active }),
            paused: (0, l.jsx)(f.A, { ...w.M.paused }),
            completed: (0, l.jsx)(f.A, { ...w.M.completed }),
            suggested: (0, l.jsx)(f.A, { id: "scheduled.directory.suggested", defaultMessage: "Suggested" }),
          }),
          (ew[32] = K))
        : (K = ew[32])
      let tF = K
      ew[33] === Symbol.for("react.memo_cache_sentinel")
        ? ((Q = {
            active: (0, l.jsx)(f.A, { id: "scheduled.directory.noActive", defaultMessage: "No active tasks" }),
            paused: (0, l.jsx)(f.A, { id: "scheduled.directory.noPaused", defaultMessage: "No paused tasks" }),
            completed: (0, l.jsx)(f.A, { id: "scheduled.directory.noCompleted", defaultMessage: "No completed tasks" }),
          }),
          (ew[33] = Q))
        : (Q = ew[33])
      let tR = Q
      ew[34] !== eR.hash || ew[35] !== eR.pathname || ew[36] !== eR.search
        ? ((es = function (e) {
            let t = new URLSearchParams(eR.search)
            return (
              "all" === e ? t.delete("group") : t.set("group", e),
              { pathname: eR.pathname, search: t.toString(), hash: eR.hash }
            )
          }),
          (ew[34] = eR.hash),
          (ew[35] = eR.pathname),
          (ew[36] = eR.search),
          (ew[37] = es))
        : (es = ew[37])
      let t$ = es
      ew[38] !== t$ || ew[39] !== eR.state || ew[40] !== eH || ew[41] !== tF
        ? ((ed = function (e) {
            return "all" === eH ? (0, l.jsx)(P.n, { to: t$(e), state: eR.state, children: tF[e] }) : null
          }),
          (ew[38] = t$),
          (ew[39] = eR.state),
          (ew[40] = eH),
          (ew[41] = tF),
          (ew[42] = ed))
        : (ed = ew[42])
      let tH = ed
      ew[43] === Symbol.for("react.memo_cache_sentinel")
        ? ((ec = (e) =>
            "automation" in e
              ? (0, l.jsx)(eG, { item: e, onEdit: () => tb(e) }, `cloud-${e.automation.id}`)
              : (0, l.jsx)(eV, { automation: e, onEdit: () => tb(e) }, `local-${e.id}`)),
          (ew[43] = ec))
        : (ec = ew[43])
      let tZ = ec,
        tG =
          (!tA && "suggested" !== eH) || 0 !== tB.length || tU || tI
            ? null
            : (0, l.jsx)("div", {
                role: "status",
                children: (0, l.jsx)(O.A, {
                  title: (0, l.jsx)(f.A, { id: "scheduled.directory.noMatches", defaultMessage: "No matching tasks" }),
                }),
              }),
        tq = function (e) {
          if (tC || !eZ.includes(e)) return null
          let t = tk[e],
            a = tB.filter(
              (t) => ("automation" in t ? (0, A.Xr)(t.automation) : "PAUSED" === t.status ? "paused" : "active") === e,
            ),
            n = 0 === a.length && !t.hasNextPage,
            i = n && !tA && !tU && !tI && ("active" === e || eH === e),
            r =
              "active" === e && (eq || eQ)
                ? (0, l.jsx)(ek, {
                    calendarEnabled: !!eq,
                    recurrenceEnabled: !!eQ,
                    view: s,
                    onChange: (e) => e_.resolve(eK).set(e),
                  })
                : void 0
          return !n || i || r
            ? r && "calendar" === s
              ? (0, l.jsx)(eN, { tasks: a, onEdit: tb, switcher: r })
              : (0, l.jsxs)(Z.L, {
                  showDivider: !1,
                  id: e,
                  title: tH(e),
                  action: r,
                  children: [
                    a.length > 0
                      ? ((e) => {
                          if ("recurrence" === s) return (0, l.jsx)(eL, { tasks: e, renderTask: tZ })
                          if (!eF || "all" === eH || e.every(e3)) return (0, l.jsx)(D.G, { children: e.map(tZ) })
                          let t = d()(e, eU)
                          return Array.from(ti, (e) => {
                            let [a, n] = e,
                              i = t[a]
                            return null == i
                              ? null
                              : (0, l.jsx)(
                                  E.Z,
                                  { id: a, title: n, children: (0, l.jsx)(D.G, { children: i.map(tZ) }) },
                                  a,
                                )
                          })
                        })(a.slice(0, tO))
                      : null,
                    i ? (0, l.jsx)(O.A, { title: tR[e] }) : null,
                    "all" !== eH && t.hasNextPage && !t_.includes(e)
                      ? (0, l.jsx)(I.$, {
                          className: "self-start",
                          color: "ghost",
                          loading: t.isFetchingNextPage,
                          onClick: () => void t.fetchNextPage(),
                          children: (0, l.jsx)(f.A, { id: "scheduled.directory.more", defaultMessage: "Show more" }),
                        })
                      : null,
                  ],
                })
            : null
        }
      ;(ew[44] !== tw
        ? ((eu =
            tw &&
            (0, l.jsx)(ee.ScheduledTaskEditDialog, {
              directory: !0,
              navigationSource: "scheduled_page",
              task: "automation" in tw ? { source: "cloud", item: tw } : { source: "local", automation: tw },
              onClose: () => tb(null),
            })),
          (ew[44] = tw),
          (ew[45] = eu))
        : (eu = ew[45]),
        ew[46] !== tH
          ? ((em = (e) =>
              null == e
                ? (0, l.jsx)(E.Z, {
                    id: "suggested",
                    title: tH("suggested"),
                    children: (0, l.jsx)(L.t, {
                      loadingLabel: (0, l.jsx)(f.A, {
                        id: "scheduled.directory.loadingSuggestions",
                        defaultMessage: "Loading suggestions\u2026",
                      }),
                    }),
                  })
                : (0, l.jsx)(E.Z, {
                    id: "suggested",
                    title: tH("suggested"),
                    children: (0, l.jsx)(F.I, { as: "ul", gap: "catalog", children: e.map(e2) }),
                  })),
            (ew[46] = tH),
            (ew[47] = em))
          : (em = ew[47]))
      let tV = (0, l.jsxs)("div", {
        className: "-mx-2 flex min-h-0 flex-1 flex-col gap-8",
        children: [
          tI
            ? (0, l.jsx)("div", {
                role: "alert",
                children: (0, l.jsx)(O.A, {
                  title: (0, l.jsx)(f.A, {
                    id: "scheduled.directory.error",
                    defaultMessage: "Couldn\u2019t load some tasks.",
                  }),
                  actions: (0, l.jsx)(I.$, {
                    color: "secondary",
                    onClick: () => {
                      for (let e of (tS && tg.refetch(), eZ)) tk[e].isError && tk[e].retry()
                      tM && tu.refetch()
                    },
                    children: (0, l.jsx)(f.A, { id: "scheduled.directory.retry", defaultMessage: "Retry" }),
                  }),
                }),
              })
            : null,
          tC &&
            (0, l.jsx)(E.Z, {
              id: "all" === eH ? "active" : eH,
              title:
                "all" === eH
                  ? (0, l.jsx)("div", {
                      "aria-hidden": !0,
                      className: "h-3 w-20 rounded bg-text/10 motion-safe:animate-pulse",
                    })
                  : null,
              children: tz,
            }),
          eu,
          tq("active"),
          tq("paused"),
          (0, l.jsx)(en.n, {
            onSelectExample: eA,
            emptyState: tG,
            visible: tj && !tC,
            selectSuggestions: (e) => e.filter((e) => tD(e.title) || tD(e.description ?? "")).slice(0, tO),
            renderSuggestions: em,
          }),
          tq("completed"),
        ],
      })
      ;(ew[48] !== eF || ew[49] !== t$ || ew[50] !== eR.state || ew[51] !== eH || ew[52] !== tF
        ? ((eh =
            !eF &&
            "all" !== eH &&
            (0, l.jsx)(y.G.Header, {
              desktopPlacement: "titlebar",
              children: (0, l.jsx)(y.G.HeaderToolbar, {
                inset: "primary-title",
                children: (0, l.jsx)(V.V, {
                  textSm: !0,
                  ancestors: [{ id: "scheduled", label: tF.all, to: t$("all"), state: eR.state }],
                  current: tF[eH],
                }),
              }),
            })),
          (ew[48] = eF),
          (ew[49] = t$),
          (ew[50] = eR.state),
          (ew[51] = eH),
          (ew[52] = tF),
          (ew[53] = eh))
        : (eh = ew[53]),
        ew[54] !== eF || ew[55] !== eH
          ? ((eg =
              eF || "all" === eH
                ? (0, l.jsx)(f.A, {
                    id: "scheduled.directory.subtitle",
                    defaultMessage: "Manage chats that run on a schedule",
                  })
                : void 0),
            (ew[54] = eF),
            (ew[55] = eH),
            (ew[56] = eg))
          : (eg = ew[56]))
      let tK = eE ? "plugin-search" : "toolbar-compact"
      return (
        ew[57] !== eM
          ? ((ef = eM.formatMessage({ id: "scheduled.directory.search", defaultMessage: "Search tasks" })),
            (ew[57] = eM),
            (ew[58] = ef))
          : (ef = ew[58]),
        ew[59] !== eM
          ? ((ex = eM.formatMessage({ id: "scheduled.directory.placeholder", defaultMessage: "Search" })),
            (ew[59] = eM),
            (ew[60] = ex))
          : (ex = ew[60]),
        ew[61] !== tI || ew[62] !== tC || ew[63] !== tW || ew[64] !== tT
          ? ((ep =
              tC || tI || !tT
                ? void 0
                : (0, l.jsxs)(l.Fragment, {
                    children: [
                      (0, l.jsx)(G.y, { className: "icon-xs text-secondary" }),
                      (0, l.jsx)("span", { className: "sr-only", role: "status", children: tW }),
                    ],
                  })),
            (ew[61] = tI),
            (ew[62] = tC),
            (ew[63] = tW),
            (ew[64] = tT),
            (ew[65] = ep))
          : (ep = ew[65]),
        ew[66] !== eP || ew[67] !== tK || ew[68] !== ef || ew[69] !== ex || ew[70] !== ep
          ? ((ey = (0, l.jsx)(R.s, {
              autoFocus: !0,
              className: "min-w-0 flex-1",
              variant: tK,
              id: "scheduled-search",
              label: ef,
              placeholder: ex,
              searchQuery: eP,
              onSearchQueryChange: eB,
              statusIndicator: ep,
            })),
            (ew[66] = eP),
            (ew[67] = tK),
            (ew[68] = ef),
            (ew[69] = ex),
            (ew[70] = ep),
            (ew[71] = ey))
          : (ey = ew[71]),
        ew[72] !== eA
          ? ((ej = (0, l.jsx)(e0, {
              onCreate: () => eA({ origin: "scheduled_page_new_task", flow_id: crypto.randomUUID() }),
            })),
            (ew[72] = eA),
            (ew[73] = ej))
          : (ej = ew[73]),
        ew[74] !== eF ||
        ew[75] !== t$ ||
        ew[76] !== e1 ||
        ew[77] !== eM ||
        ew[78] !== eR.state ||
        ew[79] !== e$ ||
        ew[80] !== tl ||
        ew[81] !== ta ||
        ew[82] !== e6 ||
        ew[83] !== ts ||
        ew[84] !== eH ||
        ew[85] !== tF.active ||
        ew[86] !== tF.completed ||
        ew[87] !== tF.paused ||
        ew[88] !== tF.suggested ||
        ew[89] !== tn
          ? ((ev = eF
              ? (0, l.jsxs)(H.uC, {
                  inset: !1,
                  children: [
                    (0, l.jsx)(q.t, {
                      variant: "browse",
                      scrollable: !0,
                      ariaLabel: eM.formatMessage({
                        id: "scheduled.directory.tabs",
                        defaultMessage: "Scheduled chats",
                      }),
                      selectedKey: eH,
                      onSelect: (e) => {
                        e$(t$(e), { state: eR.state })
                      },
                      tabs: [
                        {
                          key: "all",
                          name: (0, l.jsx)(f.A, { id: "scheduled.directory.tabs.all", defaultMessage: "All" }),
                        },
                        { key: "active", name: tF.active },
                        { key: "paused", name: tF.paused },
                        { key: "suggested", name: tF.suggested },
                        { key: "completed", name: tF.completed },
                      ],
                    }),
                    e1 && ts
                      ? (0, l.jsx)(U.j, {
                          label: eM.formatMessage({
                            id: "scheduled.directory.filter",
                            defaultMessage: "Filter scheduled chats",
                          }),
                          triggerLabel: tn,
                          value: tl,
                          defaultValue: "all",
                          plugins: ta,
                          onChange: e6,
                        })
                      : null,
                  ],
                })
              : void 0),
            (ew[74] = eF),
            (ew[75] = t$),
            (ew[76] = e1),
            (ew[77] = eM),
            (ew[78] = eR.state),
            (ew[79] = e$),
            (ew[80] = tl),
            (ew[81] = ta),
            (ew[82] = e6),
            (ew[83] = ts),
            (ew[84] = eH),
            (ew[85] = tF.active),
            (ew[86] = tF.completed),
            (ew[87] = tF.paused),
            (ew[88] = tF.suggested),
            (ew[89] = tn),
            (ew[90] = ev))
          : (ev = ew[90]),
        (0, l.jsxs)(l.Fragment, {
          children: [
            eh,
            (0, l.jsx)($.d, {
              contentWidth: "list" !== s ? "extraWide" : "directory",
              contentClassName: eE ? "pt-2" : void 0,
              wrapActionsAtNarrowWidth: eE,
              title: eF ? tF.all : tF[eH],
              subtitle: eg,
              searchContent: ey,
              headerAction: ej,
              controls: ev,
              children: tV,
            }),
          ],
        })
      )
    }
    function e2(e) {
      let { suggestion: t, icon: a, description: n, disabled: i, onSelect: s, onImpression: r } = e
      return (0, l.jsx)(
        N.z,
        {
          enabled: !0,
          recordId: t.record_id,
          onImpression: r,
          children: (0, l.jsx)(C.i, {
            icon: a,
            title: t.title,
            description: n,
            onClick: s,
            disabled: i || t.is_locked || t.locked?.is_locked,
            actions: (0, l.jsx)(z.ONy, { "aria-hidden": !0 }),
          }),
        },
        t.suggested_automation_type,
      )
    }
    function e3(e) {
      return "you" === eU(e)
    }
  },
  zjpG(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      i = a("on57"),
      s = a("Uokk")
    a.d(
      t,
      {},
      {
        a: function (e) {
          let t,
            a,
            r,
            o = (0, n.c)(5),
            { className: d } = e
          return (
            o[0] !== d ? ((t = (0, i.A)("last:hidden", d)), (o[0] = d), (o[1] = t)) : (t = o[1]),
            o[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, l.jsx)(s.A, { id: "codex.ui.bulletSeparator", defaultMessage: "\xb7" })), (o[2] = a))
              : (a = o[2]),
            o[3] !== t
              ? ((r = (0, l.jsx)("span", { "aria-hidden": !0, className: t, children: a })), (o[3] = t), (o[4] = r))
              : (r = o[4]),
            r
          )
        },
      },
    )
  },
  aEel(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      i = a("JyQW"),
      s = a("on57"),
      r = a("AApV"),
      o = a("To5n"),
      d = a("TjgH")
    let c = { outline: "border border-default bg-transparent", filled: "bg-surface-secondary", plain: "" },
      u = {
        stacked: { gap: "", content: "flex-col", heading: "", description: "" },
        inline: {
          gap: "gap-2",
          content: "items-center gap-3",
          heading: "w-28 shrink-0 sm:w-48",
          description: "min-w-0 flex-1 truncate text-start",
        },
      }
    function m(e) {
      let t,
        a,
        s,
        r,
        o,
        d,
        c,
        u,
        m = (0, n.c)(18)
      ;(m[0] !== e
        ? (({ disabled: t, onClick: a, onKeyDown: s, tooltip: o, ...r } = e),
          (m[0] = e),
          (m[1] = t),
          (m[2] = a),
          (m[3] = s),
          (m[4] = r),
          (m[5] = o))
        : ((t = m[1]), (a = m[2]), (s = m[3]), (r = m[4]), (o = m[5])),
        m[6] !== t || m[7] !== a || m[8] !== s
          ? ((d = t ? {} : { onClick: a, onKeyDown: s }), (m[6] = t), (m[7] = a), (m[8] = s), (m[9] = d))
          : (d = m[9]))
      let h = d
      m[10] !== t || m[11] !== h || m[12] !== a || m[13] !== r
        ? ((c =
            null != a || t
              ? (0, l.jsx)("div", {
                  ...r,
                  "aria-disabled": t || void 0,
                  role: "button",
                  tabIndex: 0,
                  onClick: h.onClick,
                  onKeyDown: h.onKeyDown,
                })
              : (0, l.jsx)("div", { ...r, tabIndex: -1 })),
          (m[10] = t),
          (m[11] = h),
          (m[12] = a),
          (m[13] = r),
          (m[14] = c))
        : (c = m[14])
      let g = c
      return (
        m[15] !== g || m[16] !== o
          ? ((u = null == o ? g : (0, l.jsx)(i.m, { content: o, children: g })), (m[15] = g), (m[16] = o), (m[17] = u))
          : (u = m[17]),
        u
      )
    }
    function h(e) {
      let t,
        a,
        i,
        d,
        h,
        f,
        x,
        p,
        y,
        j,
        v,
        b,
        w,
        A,
        _,
        k,
        N,
        M,
        S,
        I,
        C,
        T = (0, n.c)(101),
        {
          ref: U,
          icon: D,
          title: E,
          description: P,
          contentClassName: L,
          descriptionClassName: B,
          descriptionPlacement: W,
          badges: z,
          actions: O,
          actionsPlacement: F,
          trailing: R,
          disabled: $,
          onClick: H,
          tooltip: Z,
          to: G,
          linkState: q,
          iconContainer: V,
          iconContainerVariant: K,
          iconPlacement: X,
          isHighlighted: Y,
          presentation: Q,
          className: J,
        } = e,
        ee = void 0 !== $ && $,
        et = void 0 === V || V,
        ea = void 0 === K ? "filled" : K,
        el = void 0 === X ? "outside" : X,
        en = void 0 !== Y && Y,
        ei = void 0 === Q ? "card" : Q,
        es = (0, r.useId)()
      T[0] !== H
        ? ((t = (e) => {
            H &&
              e.target === e.currentTarget &&
              ("Enter" === e.key || " " === e.key) &&
              (e.preventDefault(), e.currentTarget.click())
          }),
          (T[0] = H),
          (T[1] = t))
        : (t = T[1])
      let er = t,
        eo = "row" === ei || "directory-row" === ei,
        ed = "compact-row" === ei,
        ec = (ed || "center" === (void 0 === F ? "top" : F)) && !!O,
        eu = u[void 0 === W ? "stacked" : W]
      if (
        T[2] !== O ||
        T[3] !== z ||
        T[4] !== J ||
        T[5] !== L ||
        T[6] !== P ||
        T[7] !== B ||
        T[8] !== ee ||
        T[9] !== er ||
        T[10] !== ec ||
        T[11] !== D ||
        T[12] !== et ||
        T[13] !== ea ||
        T[14] !== el ||
        T[15] !== ed ||
        T[16] !== en ||
        T[17] !== eo ||
        T[18] !== eu.content ||
        T[19] !== eu.description ||
        T[20] !== eu.gap ||
        T[21] !== eu.heading ||
        T[22] !== q ||
        T[23] !== H ||
        T[24] !== ei ||
        T[25] !== U ||
        T[26] !== E ||
        T[27] !== es ||
        T[28] !== G ||
        T[29] !== Z
      ) {
        let e,
          t,
          n,
          r = ed
            ? {
                gap: "gap-4",
                icon: "size-13 rounded-2xl",
                actions: "max-w-1/2",
                title: "min-w-0 text-lg leading-6 wrap-break-word",
                description: "truncate text-suggestion-description",
                clamp: "",
              }
            : {
                gap: "gap-3",
                icon: eo ? "size-9 rounded-lg" : "size-10 rounded-lg",
                actions: "",
                title: "truncate",
                description: "text-sm leading-relaxed",
                clamp: "line-clamp-3",
              },
          u = null != G && "pointer-events-auto relative z-10"
        i = O
          ? (0, l.jsx)("div", { className: (0, s.A)("flex shrink-0 items-center", r.actions, u), children: O })
          : null
        let M = null
        ;(D &&
          (M = et
            ? (0, l.jsx)("span", {
                className: (0, s.A)("flex shrink-0 items-center justify-center", r.icon, c[ea]),
                children: ed
                  ? (0, l.jsx)("span", { className: "flex size-8 items-center justify-center", children: D })
                  : D,
              })
            : (0, l.jsx)("span", { className: "shrink-0", children: D })),
          T[46] !== er || T[47] !== H || T[48] !== G
            ? ((e = null == G ? { onClick: H, onKeyDown: er } : {}),
              (T[46] = er),
              (T[47] = H),
              (T[48] = G),
              (T[49] = e))
            : (e = T[49]))
        let S = e
        ;((a = m),
          (j = U),
          (v = null == G && ee),
          (b = Z),
          T[50] !== J || T[51] !== en || T[52] !== eo || T[53] !== H || T[54] !== ei || T[55] !== G
            ? ((w = (0, s.A)(
                "flex flex-col gap-2.5",
                null != G && "relative",
                {
                  catalog: "h-full min-h-40 rounded-2xl border border-default p-5 hover:bg-secondary-ghost-hover",
                  featured: "h-full rounded-xl bg-surface-secondary px-7 py-8 hover:bg-secondary-ghost-hover",
                  ranked: "min-h-24 rounded-xl px-3 py-4 hover:bg-secondary-ghost-hover",
                  related: "min-h-24 rounded-xl bg-surface px-3 py-4 hover:bg-secondary-ghost-hover",
                  row: "rounded-[var(--radius-token-row)]",
                  "compact-row": "min-h-14 w-full min-w-0 justify-center",
                  "directory-row": "rounded-2xl",
                  card: "border-border/40 rounded-2xl border p-2 hover:bg-text/5",
                }[ei],
                eo &&
                  "min-h-[var(--height-token-row)] w-full min-w-0 justify-center px-[var(--padding-row-x)] py-[var(--padding-row-y)]",
                { "hover:bg-secondary-ghost-hover": eo && H, "bg-text/5": en },
                H &&
                  "cursor-interaction outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset focus-visible:ring-offset-0",
                J,
              )),
              (T[50] = J),
              (T[51] = en),
              (T[52] = eo),
              (T[53] = H),
              (T[54] = ei),
              (T[55] = G),
              (T[56] = w))
            : (w = T[56]),
          (A = en ? "true" : void 0),
          (_ = S.onClick),
          (k = S.onKeyDown),
          T[57] !== ee || T[58] !== q || T[59] !== H || T[60] !== es || T[61] !== G
            ? ((N =
                null == G || ee
                  ? null
                  : (0, l.jsx)(o.N_, {
                      className:
                        "absolute inset-0 cursor-interaction rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 focus-visible:ring-inset",
                      "aria-labelledby": es,
                      to: G,
                      state: q,
                      onClick: H,
                      onAuxClick: (e) => {
                        1 === e.button && H?.(e)
                      },
                    })),
              (T[57] = ee),
              (T[58] = q),
              (T[59] = H),
              (T[60] = es),
              (T[61] = G),
              (T[62] = N))
            : (N = T[62]),
          (p = (0, s.A)(
            "flex",
            r.gap,
            null != G && "pointer-events-none",
            "catalog" === ei ? "items-start" : "items-center",
            eu.gap,
          )),
          (y = "outside" === el ? M : null),
          (x = (0, s.A)("flex min-w-0 flex-1", ec && ["items-center", r.gap])),
          T[63] !== L || T[64] !== eu.content
            ? ((d = (0, s.A)("flex min-w-0 flex-1 justify-center gap-0.5", eu.content, L)),
              (T[63] = L),
              (T[64] = eu.content),
              (T[65] = d))
            : (d = T[65]))
        let I = ec || "inline" === el ? null : "justify-between"
        T[66] !== eu.heading || T[67] !== I
          ? ((t = (0, s.A)("flex min-w-0 items-center gap-2", eu.heading, I)),
            (T[66] = eu.heading),
            (T[67] = I),
            (T[68] = t))
          : (t = T[68])
        let C = "inline" === el ? M : null
        T[69] !== u || T[70] !== z
          ? ((n = z?.length
              ? (0, l.jsx)("div", { className: (0, s.A)("flex shrink-0 items-center gap-1", u), children: z.map(g) })
              : null),
            (T[69] = u),
            (T[70] = z),
            (T[71] = n))
          : (n = T[71])
        let W = (0, l.jsxs)("div", {
            className: "flex min-w-0 items-center gap-2",
            children: [
              (0, l.jsx)("div", {
                id: es,
                className: (0, s.A)(
                  "text-default",
                  r.title,
                  eo ? "text-[length:var(--detail-row-font-size,var(--text-base))]" : "font-medium",
                  "catalog" === ei && "text-base font-semibold",
                ),
                children: E,
              }),
              n,
            ],
          }),
          F = ec ? null : i
        ;(T[72] !== t || T[73] !== C || T[74] !== W || T[75] !== F
          ? ((h = (0, l.jsxs)("div", { className: t, children: [C, W, F] })),
            (T[72] = t),
            (T[73] = C),
            (T[74] = W),
            (T[75] = F),
            (T[76] = h))
          : (h = T[76]),
          (f = P
            ? (0, l.jsx)("div", {
                className: (0, s.A)("text-secondary", r.description, eu.description, B ?? r.clamp),
                children: P,
              })
            : null),
          (T[2] = O),
          (T[3] = z),
          (T[4] = J),
          (T[5] = L),
          (T[6] = P),
          (T[7] = B),
          (T[8] = ee),
          (T[9] = er),
          (T[10] = ec),
          (T[11] = D),
          (T[12] = et),
          (T[13] = ea),
          (T[14] = el),
          (T[15] = ed),
          (T[16] = en),
          (T[17] = eo),
          (T[18] = eu.content),
          (T[19] = eu.description),
          (T[20] = eu.gap),
          (T[21] = eu.heading),
          (T[22] = q),
          (T[23] = H),
          (T[24] = ei),
          (T[25] = U),
          (T[26] = E),
          (T[27] = es),
          (T[28] = G),
          (T[29] = Z),
          (T[30] = a),
          (T[31] = i),
          (T[32] = d),
          (T[33] = h),
          (T[34] = f),
          (T[35] = x),
          (T[36] = p),
          (T[37] = y),
          (T[38] = j),
          (T[39] = v),
          (T[40] = b),
          (T[41] = w),
          (T[42] = A),
          (T[43] = _),
          (T[44] = k),
          (T[45] = N))
      } else
        ((a = T[30]),
          (i = T[31]),
          (d = T[32]),
          (h = T[33]),
          (f = T[34]),
          (x = T[35]),
          (p = T[36]),
          (y = T[37]),
          (j = T[38]),
          (v = T[39]),
          (b = T[40]),
          (w = T[41]),
          (A = T[42]),
          (_ = T[43]),
          (k = T[44]),
          (N = T[45]))
      T[77] !== d || T[78] !== h || T[79] !== f
        ? ((M = (0, l.jsxs)("div", { className: d, children: [h, f] })),
          (T[77] = d),
          (T[78] = h),
          (T[79] = f),
          (T[80] = M))
        : (M = T[80])
      let em = ec ? i : null
      return (
        T[81] !== x || T[82] !== M || T[83] !== em
          ? ((S = (0, l.jsxs)("div", { className: x, children: [M, em] })),
            (T[81] = x),
            (T[82] = M),
            (T[83] = em),
            (T[84] = S))
          : (S = T[84]),
        T[85] !== p || T[86] !== y || T[87] !== S || T[88] !== R
          ? ((I = (0, l.jsxs)("div", { className: p, children: [y, S, R] })),
            (T[85] = p),
            (T[86] = y),
            (T[87] = S),
            (T[88] = R),
            (T[89] = I))
          : (I = T[89]),
        T[90] !== a ||
        T[91] !== j ||
        T[92] !== v ||
        T[93] !== b ||
        T[94] !== w ||
        T[95] !== A ||
        T[96] !== _ ||
        T[97] !== k ||
        T[98] !== N ||
        T[99] !== I
          ? ((C = (0, l.jsxs)(a, {
              ref: j,
              disabled: v,
              tooltip: b,
              className: w,
              "data-search-result-active": A,
              onClick: _,
              onKeyDown: k,
              children: [N, I],
            })),
            (T[90] = a),
            (T[91] = j),
            (T[92] = v),
            (T[93] = b),
            (T[94] = w),
            (T[95] = A),
            (T[96] = _),
            (T[97] = k),
            (T[98] = N),
            (T[99] = I),
            (T[100] = C))
          : (C = T[100]),
        C
      )
    }
    function g(e, t) {
      return "string" == typeof e
        ? (0, l.jsx)(d.E, { variant: "outline", children: e }, e)
        : (0, l.jsx)("span", { className: "flex items-center", children: e }, t)
    }
    a.d(
      t,
      {},
      {
        D: h,
        i: function (e) {
          let t,
            a,
            i,
            s,
            r,
            o,
            d = (0, n.c)(12)
          ;(d[0] !== e
            ? (({ icon: t, iconBadge: a, ...i } = e), (d[0] = e), (d[1] = t), (d[2] = a), (d[3] = i))
            : ((t = d[1]), (a = d[2]), (i = d[3])),
            d[4] !== t
              ? ((s = (0, l.jsx)("span", {
                  className:
                    "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-default bg-surface",
                  children: t,
                })),
                (d[4] = t),
                (d[5] = s))
              : (s = d[5]))
          let c = s
          return (
            d[6] !== c || d[7] !== a
              ? ((r = a
                  ? (0, l.jsxs)("span", {
                      className: "relative flex",
                      children: [
                        c,
                        (0, l.jsx)("span", {
                          className: "absolute -right-1.5 -bottom-1.5 rounded-full bg-surface ring-1 ring-surface",
                          children: a,
                        }),
                      ],
                    })
                  : c),
                (d[6] = c),
                (d[7] = a),
                (d[8] = r))
              : (r = d[8]),
            d[9] !== i || d[10] !== r
              ? ((o = (0, l.jsx)(h, {
                  descriptionClassName: "line-clamp-1 text-codex-description",
                  ...i,
                  className: "group justify-center border-none text-base select-none",
                  actionsPlacement: "center",
                  iconContainer: !1,
                  icon: r,
                })),
                (d[9] = i),
                (d[10] = r),
                (d[11] = o))
              : (o = d[11]),
            o
          )
        },
      },
    )
  },
  m9CU(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      i = a("on57"),
      s = a("ygO2"),
      r = a("bVeK"),
      o = a("UxN3")
    a.d(
      t,
      {},
      {
        j: function (e) {
          let t,
            a,
            d,
            c,
            u,
            m,
            h,
            g,
            f,
            x,
            p = (0, n.c)(27)
          p[0] !== e
            ? (({ className: t, label: a, mode: c, showChevron: u, ...d } = e),
              (p[0] = e),
              (p[1] = t),
              (p[2] = a),
              (p[3] = d),
              (p[4] = c),
              (p[5] = u))
            : ((t = p[1]), (a = p[2]), (d = p[3]), (c = p[4]), (u = p[5]))
          let y = void 0 === c ? "browse" : c,
            j = void 0 === u || u,
            v = d.uniformAtMobile ? "browser:max-md:hidden" : void 0,
            b = "manage" === y ? "default" : "full",
            w = "browse" === y && "browser:md:min-w-20 browser:md:justify-center"
          return (
            p[6] !== t || p[7] !== w ? ((m = (0, i.A)(w, t)), (p[6] = t), (p[7] = w), (p[8] = m)) : (m = p[8]),
            p[9] !== v || p[10] !== a
              ? ((h = (0, l.jsx)("span", { className: v, children: a })), (p[9] = v), (p[10] = a), (p[11] = h))
              : (h = p[11]),
            p[12] !== v || p[13] !== d.loading || p[14] !== j
              ? ((g = !d.loading && j ? (0, l.jsx)(o.b5, { className: v, icon: { 16: r.Aq_, 20: r.Hsq } }) : null),
                (p[12] = v),
                (p[13] = d.loading),
                (p[14] = j),
                (p[15] = g))
              : (g = p[15]),
            p[16] !== d.loading || p[17] !== d.uniformAtMobile
              ? ((f =
                  d.uniformAtMobile && !d.loading
                    ? (0, l.jsx)(r.ONy, { className: "hidden browser:max-md:block" })
                    : null),
                (p[16] = d.loading),
                (p[17] = d.uniformAtMobile),
                (p[18] = f))
              : (f = p[18]),
            p[19] !== a || p[20] !== d || p[21] !== b || p[22] !== m || p[23] !== h || p[24] !== g || p[25] !== f
              ? ((x = (0, l.jsxs)(s.$, {
                  radius: b,
                  "aria-label": a,
                  color: "primary",
                  size: "toolbar",
                  className: m,
                  ...d,
                  children: [h, g, f],
                })),
                (p[19] = a),
                (p[20] = d),
                (p[21] = b),
                (p[22] = m),
                (p[23] = h),
                (p[24] = g),
                (p[25] = f),
                (p[26] = x))
              : (x = p[26]),
            x
          )
        },
      },
    )
  },
  vfr2(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      i = a("oo8q"),
      s = a("nucZ"),
      r = a("AApV"),
      o = a("T1PX"),
      d = a("V8uZ"),
      c = a("ygO2"),
      u = a("MrQ5"),
      m = a("bVeK")
    let h = s.P.create(c.$)
    function g(e) {
      let { options: t } = e
      return t.length > 0
    }
    a.d(
      t,
      {},
      {
        j: function (e) {
          let t,
            a,
            c,
            f,
            x,
            p,
            y,
            j,
            v = (0, n.c)(33),
            { label: b, triggerLabel: w, value: A, defaultValue: _, plugins: k, onChange: N } = e,
            M = (0, o.I)(),
            S = null != w,
            I = 0.15 * !M
          v[0] !== I ? ((t = { duration: I, ease: d.Wu }), (v[0] = I), (v[1] = t)) : (t = v[1])
          let C = t,
            T = +("rtl" !== (0, i.useDirection)()),
            U = !M
          v[2] !== S || v[3] !== T || v[4] !== M || v[5] !== C || v[6] !== w
            ? ((a =
                S &&
                (0, l.jsx)(s.P.span, {
                  className: "max-w-32 shrink-0 truncate ps-2 text-sm",
                  layout: !M && "position",
                  layoutAnchor: { x: T, y: 0.5 },
                  layoutDependency: S,
                  initial: !M && { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { duration: C.duration, ease: "easeIn" },
                  children: w,
                })),
              (v[2] = S),
              (v[3] = T),
              (v[4] = M),
              (v[5] = C),
              (v[6] = w),
              (v[7] = a))
            : (a = v[7])
          let D = !M && "position"
          if (
            (v[8] !== _ || v[9] !== A
              ? ((c = A === _ ? (0, l.jsx)(m.uG0, {}) : (0, l.jsx)(m.$51, {})), (v[8] = _), (v[9] = A), (v[10] = c))
              : (c = v[10]),
            v[11] !== S || v[12] !== D || v[13] !== c
              ? ((f = (0, l.jsx)(s.P.span, {
                  className: "grid size-token-button-composer shrink-0 place-items-center",
                  layout: D,
                  layoutDependency: S,
                  children: c,
                })),
                (v[11] = S),
                (v[12] = D),
                (v[13] = c),
                (v[14] = f))
              : (f = v[14]),
            v[15] !== S || v[16] !== b || v[17] !== U || v[18] !== a || v[19] !== f || v[20] !== C
              ? ((x = (0, l.jsxs)(h, {
                  "aria-label": b,
                  color: "ghost",
                  layout: U,
                  layoutDependency: S,
                  radius: "full",
                  size: "composerDictation",
                  transition: C,
                  children: [a, f],
                })),
                (v[15] = S),
                (v[16] = b),
                (v[17] = U),
                (v[18] = a),
                (v[19] = f),
                (v[20] = C),
                (v[21] = x))
              : (x = v[21]),
            v[22] !== N || v[23] !== k)
          ) {
            let e
            ;(v[25] !== N
              ? ((e = (e, t) => {
                  let { id: a, title: n, options: i } = e
                  return (0, l.jsxs)(
                    r.Fragment,
                    {
                      children: [
                        t > 0 && (0, l.jsx)(u.ms.Separator, {}),
                        null != n && (0, l.jsx)(u.ms.SectionLabel, { children: n }),
                        i.map((e) =>
                          (0, l.jsx)(
                            u.ms.RadioItem,
                            { value: e.value, icon: e.icon, onSelect: () => N(e.value), children: e.label },
                            e.value,
                          ),
                        ),
                      ],
                    },
                    a,
                  )
                }),
                (v[25] = N),
                (v[26] = e))
              : (e = v[26]),
              (p = k.filter(g).map(e)),
              (v[22] = N),
              (v[23] = k),
              (v[24] = p))
          } else p = v[24]
          return (
            v[27] !== p || v[28] !== A
              ? ((y = (0, l.jsx)(u.ms.RadioGroup, { value: A, children: p })), (v[27] = p), (v[28] = A), (v[29] = y))
              : (y = v[29]),
            v[30] !== y || v[31] !== x
              ? ((j = (0, l.jsx)(u.Ab, { align: "end", contentWidth: "menu", triggerButton: x, children: y })),
                (v[30] = y),
                (v[31] = x),
                (v[32] = j))
              : (j = v[32]),
            j
          )
        },
      },
    )
  },
  ATjW(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      i = a("BB37")
    a.d(
      t,
      {},
      {
        G: function (e) {
          let t,
            a = (0, n.c)(2),
            { children: s } = e
          return (
            a[0] !== s
              ? ((t = (0, l.jsx)("div", {
                  className: "@container",
                  children: (0, l.jsx)(i.I, { gap: "catalog", children: s }),
                })),
                (a[0] = s),
                (a[1] = t))
              : (t = a[1]),
            t
          )
        },
      },
    )
  },
  n06F(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      i = a("ygO2"),
      s = a("bVeK")
    a.d(
      t,
      {},
      {
        n: function (e) {
          let t,
            a,
            r,
            o,
            d = (0, n.c)(7)
          return (
            d[0] !== e ? (({ children: t, ...a } = e), (d[0] = e), (d[1] = t), (d[2] = a)) : ((t = d[1]), (a = d[2])),
            d[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((r = (0, l.jsx)(s.uM3, {
                  className:
                    "shrink-0 text-tertiary motion-safe:group-hover/category:ltr:translate-x-0.5 motion-safe:group-hover/category:rtl:-translate-x-0.5",
                  "data-rtl-flip": "",
                })),
                (d[3] = r))
              : (r = d[3]),
            d[4] !== t || d[5] !== a
              ? ((o = (0, l.jsxs)(i.z, {
                  ...a,
                  className: "group/category",
                  color: "ghostMuted",
                  size: "inline",
                  children: [t, r],
                })),
                (d[4] = t),
                (d[5] = a),
                (d[6] = o))
              : (o = d[6]),
            o
          )
        },
      },
    )
  },
  TCNE(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      i = a("YXt9")
    a.d(
      t,
      {},
      {
        Z: function (e) {
          let t,
            a,
            s = (0, n.c)(6),
            { children: r, id: o, title: d } = e
          return (
            s[0] !== r
              ? ((t = (0, l.jsx)("div", { className: "flex min-h-0 flex-1 flex-col", children: r })),
                (s[0] = r),
                (s[1] = t))
              : (t = s[1]),
            s[2] !== o || s[3] !== t || s[4] !== d
              ? ((a = (0, l.jsx)(i.L, { id: o, title: d, showDivider: !1, children: t })),
                (s[2] = o),
                (s[3] = t),
                (s[4] = d),
                (s[5] = a))
              : (a = s[5]),
            a
          )
        },
      },
    )
  },
  EB0z(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      i = a("on57"),
      s = a("aEel"),
      r = a("ATjW")
    let o = [
      { key: "first", descriptionWidth: "w-3/5", titleWidth: "w-20" },
      { key: "second", descriptionWidth: "w-1/2", titleWidth: "w-16" },
      { key: "third", descriptionWidth: "w-2/3", titleWidth: "w-24" },
      { key: "fourth", descriptionWidth: "w-2/5", titleWidth: "w-16" },
      { key: "fifth", descriptionWidth: "w-3/5", titleWidth: "w-20" },
      { key: "sixth", descriptionWidth: "w-1/2", titleWidth: "w-16" },
    ]
    function d(e) {
      return (0, l.jsx)(
        "div",
        {
          "aria-hidden": !0,
          children: (0, l.jsx)(s.D, {
            actions: (0, l.jsx)("div", { className: "h-token-button-composer w-14 rounded-lg bg-text/10" }),
            actionsPlacement: "center",
            className: "pointer-events-none justify-center border-none text-base motion-safe:animate-pulse",
            description: (0, l.jsx)("div", { className: (0, i.A)("h-3 rounded bg-text/10", e.descriptionWidth) }),
            descriptionClassName: "flex flex-col gap-0.5 text-codex-description",
            icon: (0, l.jsx)("div", { className: "size-9 shrink-0 rounded-lg bg-text/10" }),
            iconContainer: !1,
            title: (0, l.jsx)("div", { className: (0, i.A)("h-3 rounded bg-text/10", e.titleWidth) }),
          }),
        },
        e.key,
      )
    }
    a.d(
      t,
      {},
      {
        t: function (e) {
          let t,
            a,
            i,
            s = (0, n.c)(5),
            { loadingLabel: c } = e
          return (
            s[0] !== c
              ? ((t = (0, l.jsx)("span", { className: "sr-only", children: c })), (s[0] = c), (s[1] = t))
              : (t = s[1]),
            s[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, l.jsx)(r.G, { children: o.map(d) })), (s[2] = a))
              : (a = s[2]),
            s[3] !== t
              ? ((i = (0, l.jsxs)("div", { role: "status", children: [t, a] })), (s[3] = t), (s[4] = i))
              : (i = s[4]),
            i
          )
        },
      },
    )
  },
  aBXq(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      i = a("on57")
    a.d(
      t,
      {},
      {
        u: function (e) {
          let t,
            a,
            s,
            r,
            o,
            d,
            c,
            u = (0, n.c)(23),
            { action: m, as: h, count: g, size: f, showDivider: x, title: p } = e,
            y = void 0 === h ? "div" : h,
            j = void 0 === f ? "default" : f,
            v = "summary" === y && "cursor-interaction list-none marker:hidden",
            b = (void 0 === x || x) && "border-b border-subtle"
          u[0] !== v || u[1] !== b
            ? ((t = (0, i.A)(
                "flex items-center justify-between gap-3 pe-0.5 pb-2 text-default [padding-inline-start:var(--sectioned-page-leading-inset,0.5rem)]",
                v,
                b,
              )),
              (u[0] = v),
              (u[1] = b),
              (u[2] = t))
            : (t = u[2])
          let w = t
          ;(u[3] !== g || u[4] !== j
            ? ((a =
                null == g
                  ? null
                  : (0, l.jsx)("span", {
                      className: (0, i.A)("text-tertiary", "compact" === j && "text-sm"),
                      children: g,
                    })),
              (u[3] = g),
              (u[4] = j),
              (u[5] = a))
            : (a = u[5]),
            u[6] !== a || u[7] !== p
              ? ((s = (0, l.jsxs)(l.Fragment, { children: [p, a] })), (u[6] = a), (u[7] = p), (u[8] = s))
              : (s = u[8]))
          let A = s,
            _ = "summary" === y ? "span" : "h2",
            k = "summary" === y ? "span" : "div",
            N = "compact" === j ? "text-base" : "text-lg"
          return (
            u[9] !== N
              ? ((r = (0, i.A)("flex min-h-7 items-center gap-1.5 leading-6 font-medium", N)), (u[9] = N), (u[10] = r))
              : (r = u[10]),
            u[11] !== _ || u[12] !== A || u[13] !== r
              ? ((o = (0, l.jsx)(_, { className: r, children: A })), (u[11] = _), (u[12] = A), (u[13] = r), (u[14] = o))
              : (o = u[14]),
            u[15] !== k || u[16] !== m
              ? ((d = null == m ? null : (0, l.jsx)(k, { className: "shrink-0", children: m })),
                (u[15] = k),
                (u[16] = m),
                (u[17] = d))
              : (d = u[17]),
            u[18] !== y || u[19] !== w || u[20] !== o || u[21] !== d
              ? ((c = (0, l.jsxs)(y, { className: w, "data-slot": "section-header", children: [o, d] })),
                (u[18] = y),
                (u[19] = w),
                (u[20] = o),
                (u[21] = d),
                (u[22] = c))
              : (c = u[22]),
            c
          )
        },
      },
    )
  },
  YXt9(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      i = a("aBXq")
    a.d(
      t,
      {},
      {
        L: function (e) {
          let t,
            a,
            s = (0, n.c)(9),
            { id: r, title: o, action: d, count: c, showDivider: u, children: m } = e
          return (
            s[0] !== d || s[1] !== c || s[2] !== u || s[3] !== o
              ? ((t =
                  null == o && null == d && null == c
                    ? null
                    : (0, l.jsx)(i.u, { action: d, count: c, showDivider: u, title: o })),
                (s[0] = d),
                (s[1] = c),
                (s[2] = u),
                (s[3] = o),
                (s[4] = t))
              : (t = s[4]),
            s[5] !== m || s[6] !== r || s[7] !== t
              ? ((a = (0, l.jsxs)("section", { className: "flex flex-col gap-4", id: r, children: [t, m] })),
                (s[5] = m),
                (s[6] = r),
                (s[7] = t),
                (s[8] = a))
              : (a = s[8]),
            a
          )
        },
      },
    )
  },
  UtcH(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      i = a("MdJ0"),
      s = a("on57"),
      r = a("AApV"),
      o = a("VsZQ"),
      d = a("HOLv"),
      c = a("ygO2")
    a.d(
      t,
      {},
      {
        V: function (e) {
          let t,
            a,
            u,
            m,
            h,
            g = (0, n.c)(17),
            { ancestors: f, current: x, textSm: p } = e,
            y = (0, o.A)()
          g[0] !== y
            ? ((t = y.formatMessage({ id: "toolbarBreadcrumb.label", defaultMessage: "Breadcrumb" })),
              (g[0] = y),
              (g[1] = t))
            : (t = g[1])
          let j = p ? "text-sm" : "text-base"
          if (
            (g[2] !== j
              ? ((a = (0, s.$)("flex min-w-0 items-center gap-1 text-codex-description", j)), (g[2] = j), (g[3] = a))
              : (a = g[3]),
            g[4] !== f || g[5] !== p)
          ) {
            let e
            ;(g[7] !== p
              ? ((e = (e, t) => {
                  let { id: a, ...n } = e,
                    o =
                      "content" in n
                        ? n.content
                        : (0, l.jsx)("span", { className: "min-w-0 truncate", children: n.label }),
                    u = o
                  if (!("content" in n)) {
                    let { label: e, ...t } = n,
                      a = { className: (0, s.$)("min-w-0", p && "text-sm"), color: "ghost", size: "toolbar" }
                    u =
                      null != t.to
                        ? (0, l.jsx)(c.z, { ...t, ...a, children: o })
                        : (0, l.jsx)(c.$, { ...a, onClick: t.onClick, children: o })
                  }
                  return (0, l.jsxs)(
                    r.Fragment,
                    { children: [t > 0 ? (0, l.jsx)(d.I, { className: "shrink-0", asset: i.q }) : null, u] },
                    a,
                  )
                }),
                (g[7] = p),
                (g[8] = e))
              : (e = g[8]),
              (u = f.map(e)),
              (g[4] = f),
              (g[5] = p),
              (g[6] = u))
          } else u = g[6]
          return (
            g[9] !== f.length || g[10] !== x
              ? ((m =
                  null != x
                    ? (0, l.jsxs)(l.Fragment, {
                        children: [
                          f.length > 0 ? (0, l.jsx)(d.I, { className: "shrink-0", asset: i.q }) : null,
                          (0, l.jsx)("span", {
                            "aria-current": "page",
                            className:
                              "flex h-token-button-composer min-w-0 flex-auto items-center truncate px-2 text-default",
                            children: x,
                          }),
                        ],
                      })
                    : null),
                (g[9] = f.length),
                (g[10] = x),
                (g[11] = m))
              : (m = g[11]),
            g[12] !== t || g[13] !== a || g[14] !== u || g[15] !== m
              ? ((h = (0, l.jsxs)("nav", { "aria-label": t, className: a, children: [u, m] })),
                (g[12] = t),
                (g[13] = a),
                (g[14] = u),
                (g[15] = m),
                (g[16] = h))
              : (h = g[16]),
            h
          )
        },
      },
    )
  },
  Hpko(e, t, a) {
    var l = a("SPnB"),
      n = a("vHop"),
      i = a("wpZr"),
      s = a("mgfw"),
      r = a("c7WY"),
      o = a("EwHW"),
      d = a("hBgi"),
      c = a("u0nx"),
      u = a("oPza"),
      m = a("jAnS"),
      h = a("QaUy")
    function g(e, t, { dot: a, isGoal: l, usesRunResults: n }, o, f, { target: x, viewer: p, accountId: y }) {
      let j = {
        sidebarArea: "scheduled",
        sidebarPrimaryContent: !0,
        sidebarAutomationId: t.automation.id,
        sidebarAutomationSource: "cloud",
      }
      if (x && p && (null == t.viewerUserId || t.viewerUserId === p.userId)) {
        let a = new URLSearchParams({ [i.KD]: t.automation.id }),
          l = `${(0, m.mv)(x.conversationId)}?${a}`
        return {
          to: l,
          open: () => {
            ;((0, u.w)(e, t).catch(() => void 0),
              (0, s.sZ)(e, {
                taskId: t.automation.id,
                conversationId: x.conversationId,
                destination: "conversation",
                source: "scheduled_page",
              }),
              o(l, {
                state: {
                  ...j,
                  sidebarAutomationAccountId: p.accountId,
                  scheduledActivity: { ...x, userId: p.userId },
                  navigationSource: "scheduled_page",
                },
              }))
          },
        }
      }
      if (null != a) return { to: a.to, open: () => void o(a.to, { state: { ...j, ...a.state } }) }
      let v = new URLSearchParams({ automationId: t.automation.id, automationSource: "cloud" })
      if (l) {
        let e = (0, d.V)(t, y),
          a = e?.to ?? `/scheduled?${v}`
        return { to: a, open: () => void o(a, { state: e?.state ?? j }) }
      }
      let b = t.automation.source_thread_id
      return null != b
        ? { to: (0, c.qQ)(b), open: () => (0, c.LN)(o, y, t.automation.id, b) }
        : t.automation.conversation_id && !n
          ? {
              to: (0, r.PW)(t.automation.id, t.automation.conversation_id),
              open: () => (0, r.Kh)(e, t, o, { state: j, source: "scheduled_page" }),
            }
          : (v.set("runId", "latest"),
            {
              to: `/scheduled?${v}`,
              open: () =>
                (0, h.oC)(e, {
                  navigationSource: "scheduled_page",
                  automationId: t.automation.id,
                  run: null,
                  navigate: o,
                  navigateToLocalConversation: f,
                }),
            })
    }
    a.d(
      t,
      {},
      {
        Ef: function (e, { dot: t, oneTime: a, status: l, usesRunResults: n }, i, s, r) {
          let o = i?.pages.reduce((e, t) => e + t.runs.length, 0),
            d = null == t && !a && "new_chat" === e.automation.thread_mode && null != o && o > 0,
            c =
              (!d || !r) &&
              (n && !a
                ? i?.pages.some((e) => e.runs.some((e) => e.is_unread)) === !0
                : "active" === l && null != e.automation.last_run_time && s)
          return { canExpand: d, hasUnreadRuns: c }
        },
        Kc: function (e, t, a, l = !1) {
          let i = (0, o.B)(e, l),
            s = t && (0, n.B4)(e),
            r = (0, n.OK)(e),
            d = (0, n.Xr)(e.automation),
            c = e.automation.webhook_triggers,
            u = c?.length === 1 ? c[0]?.presentation?.display_name : null,
            m =
              "condition_watch" === e.automation.timing_mode && u
                ? a.formatMessage(
                    { id: "scheduled.sidebar.triggerEvent", defaultMessage: "Trigger on {app} event" },
                    { app: u },
                  )
                : (0, n.AT)(e, a),
            h = "once" === e.automation.schedule_components.frequency,
            g = null == i && (null != e.teamId || "new_chat" === e.automation.thread_mode),
            f = e.teamId ?? e.automation.team_id
          return {
            dot: i,
            isGoal: s,
            title: r,
            status: d,
            scheduleLabel: m,
            oneTime: h,
            usesRunResults: g,
            teamId: f,
            date:
              "condition_watch" === e.automation.timing_mode
                ? null
                : ((0, n.yq)(e.automation) ?? (0, n.aZ)(e) ?? e.automation.last_run_time ?? null),
            rrule: "condition_watch" === e.automation.timing_mode ? "" : (0, n.TB)(e.automation.schedule),
          }
        },
        gZ: g,
        m: function (e, t, a, n, s) {
          let r = (0, i.W$)(t)
          g(e, t, a, n, s, {
            target: r,
            viewer: r && e.get(i.lS, r.kind),
            accountId: e.get(l.chatGptAuthenticatedAccountId$),
          }).open()
        },
      },
    )
  },
  LSe5(e, t, a) {
    var l = a("fo2r"),
      n = a("ASxG"),
      i = a("SPnB"),
      s = a("vHop"),
      r = a("Ro2M"),
      o = a("sSHx"),
      d = a("nlNF"),
      c = a("OWtl"),
      u = a("QaUy"),
      m = a("miEA"),
      h = a("FlC2"),
      g = a("MXHX"),
      f = a("nvO1")
    let x = n.Ikc({ installation_id: n.YjP(), legacy_automation_id: n.YjP() }),
      p = (0, l.un)(c.u, ({ get: e }) => {
        if (e(o.B).isLoading || e(i.PO).accountLoading || "loading" === e(i.m0).status) return null
        let t = e(r.H)
        if (null == t || !e(o.B).isCapable || !e(f.lc, t)) return !1
        let a = e(f.IB, t).data
        return null == a ? null : a.length > 0
      }),
      y = (0, l.un)(c.u, ({ get: e }) => e(h.gQ, e(i.chatGptAuthenticatedAccountId$)) ?? "all"),
      j = (0, l.un)(c.u, ({ get: e }) => {
        if (!0 !== e(p)) return null
        let t = e(i.chatGptAuthenticatedAccountId$),
          a = e(h.O_, t),
          l = e(f.IB, t).data
        return null != a && a.length > 0 && !a.some((e) => "personal" === e || l?.some((t) => e === `team:${t.id}`))
          ? null
          : a
      }),
      v = (0, l.un)(c.u, ({ get: e }) => {
        let t = (0, u.UP)(e(d.x2)),
          a = e(r.H)
        if (t?.source !== "cloud" || null == a || (null != t.accountId && t.accountId !== a) || !e(o.B).isCapable)
          return
        let l = e(r.jv, t.automationId).data
        return null != l && "paused" === (0, s.Xr)(l.automation) ? l : void 0
      }),
      b = (0, l.i1)(c.u, (e, { get: t }) => {
        let a = t(o.B).isCapable ? N(e).map((e) => t(r.GQ, e)) : [],
          l = (0, h.F0)(e)
        return {
          firstUnfinishedStatus: l[a.findIndex((e) => e.isLoading || e.hasNextPage)],
          items:
            0 === l.length || a.some(({ data: e }) => null != e)
              ? a.flatMap(({ data: e }) => e?.pages.flatMap((e) => e.items) ?? [])
              : void 0,
          isLoading: a.some(({ isLoading: e }) => e),
          isError: a.some(({ error: e }) => null != e),
          isIdle: a.every(({ fetchStatus: e }) => "idle" === e),
          isExhausted: a.every(({ data: e, hasNextPage: t }) => null != e && !t),
          hasNextPage: a.some(({ hasNextPage: e }) => e),
          isFetchingNextPage: a.some(({ isFetchingNextPage: e }) => e),
          fetchNextPage: async () => {
            await a.find(({ hasNextPage: e }) => e)?.fetchNextPage({ cancelRefetch: !1 })
          },
          retry: async () => {
            await Promise.all(a.map(({ isFetchNextPageError: e, fetchNextPage: t, refetch: a }) => (e ? t() : a())))
          },
        }
      }),
      w = (0, l.i1)(c.u, (e, { get: t }) => {
        let a = t(j),
          l = t(
            b,
            null == e.group
              ? e.status
              : (0, h.F0)(e.status).filter((t) => ("active" === e.group ? "active" === t : "active" !== t)),
          )
        return {
          hasNextPage: (null == a || a.includes("personal")) && l.hasNextPage,
          isFetchingNextPage: l.isFetchingNextPage,
          fetchNextPage: l.fetchNextPage,
        }
      }),
      A = (0, l.i1)(c.u, (e, { get: t }) => {
        let a = t(r.H)
        if (null == a || !t(o.B).isCapable) return
        let { items: l } = t(b, e),
          n = t(g.X6, a).data,
          i = t(v)
        if (null == l && null == n && null == i) return
        let d = t(f.lc, a),
          c = d && n?.accountId === a ? n.items : [],
          u = new Map(c.map(({ automation: e, teamId: t }) => [e.id, t]))
        return (0, s.dO)(
          [...(l ?? []), ...(null == i ? [] : [i.automation])],
          c.map(({ automation: e }) => e),
        )
          .map((e) => ({ ...e, teamId: u.get(e.automation.id) ?? e.automation.team_id ?? void 0 }))
          .filter(
            (a) =>
              !((null != a.teamId && !d) || (null == a.teamId && (0, m.c)(a.automation) && !t(m.L))) &&
              (0, h.F0)(e).includes((0, s.Xr)(a.automation)),
          )
      }),
      _ = (0, l.i1)(c.u, (e, { get: t }) => {
        let a = t(A, e),
          l = t(j)
        return null == l ? a : a?.filter(({ teamId: e }) => l.includes(null == e ? "personal" : `team:${e}`))
      }),
      k = (0, l.un)(c.u, ({ get: e }) => null != e(j) || 3 !== (0, h.F0)(e(y)).length)
    function N(e) {
      return (0, h.F0)(e).map((e) => {
        switch (e) {
          case "active":
            return "scheduled"
          case "paused":
            return "paused"
          case "completed":
            return "finished"
        }
      })
    }
    async function M(e, t, a) {
      let l = e.get(r.H)
      await Promise.all(
        N(t).map(async (t) => {
          try {
            for (await e.query.getOrFetch(r.GQ, t); e.get(r.H) === l && a(t);) {
              let a = e.get(r.GQ, t)
              if (!a.hasNextPage || a.isError) return
              await a.fetchNextPage({ cancelRefetch: !1 })
            }
          } catch {}
        }),
      )
    }
    a.d(
      t,
      {},
      {
        Ab: b,
        Oy: w,
        PA: j,
        T4: N,
        Uo: y,
        Uv: M,
        Xo: k,
        _V: p,
        bd: _,
        gt: async function (e, t, a) {
          if (!e.get(o.B).isCapable) return
          let l = e.get(j)
          if (null != l && !l.includes("personal")) return
          let n = e.get(r.H)
          await M(e, t, (t) => {
            if (a?.aborted && null == e.get(h.cN, n)) return !1
            let l = e.get(j)
            return (null == l || !!l.includes("personal")) && !!N(e.get(y)).includes(t)
          })
        },
        iy: function (e = [], t = []) {
          let a = new Set(),
            l = new Map()
          for (let t of e)
            t.isRetainedLegacy ? null != t.desktopInstallationId && l.set(t.id, t.desktopInstallationId) : a.add(t.id)
          return {
            local: e.filter(({ status: e }) => "DELETED" !== e),
            cloud: t.filter(({ automation: e, teamId: t }) => {
              if (a.has(e.id)) return !1
              if (!l.size || null != t || "local" !== e.executor) return !0
              let n = x.safeParse(e).data
              return !n || l.get(n.legacy_automation_id) !== n.installation_id
            }),
          }
        },
        l_: A,
      },
    )
  },
  miEA(e, t, a) {
    var l = a("fo2r"),
      n = a("sSHx"),
      i = a("E61g"),
      s = a("nZBp"),
      r = a("OWtl"),
      o = a("OMIV")
    let d = (0, l.un)(r.u, ({ get: e }) => !e(o.RS) && e(n.B).isCapable && (e(s.aB) || e(i.Gf)))
    a.d(
      t,
      {},
      {
        L: d,
        c: function (e) {
          return null != e.aeon_id
        },
      },
    )
  },
  Fqgg(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      i = a("VsZQ"),
      s = a("Uokk"),
      r = a("odKs"),
      o = a("TZBk"),
      d = a("zjpG"),
      c = a("bVeK"),
      u = a("KIKs"),
      m = a("cSic")
    function h(e) {
      let t,
        a,
        c,
        m,
        h,
        g,
        f,
        x = (0, n.c)(37),
        { showTime: p, date: y, rrule: j, scheduleLabel: v, status: b, oneTime: w } = e,
        A = (0, i.A)(),
        _ = (0, u.wv)()
      if (x[0] !== y || x[1] !== A || x[2] !== _ || x[3] !== w || x[4] !== j || x[5] !== v || x[6] !== p) {
        let e, n
        ;((c = null == y ? null : new Date(y)),
          x[10] !== _ ? ((e = _.toDateString()), (x[10] = _), (x[11] = e)) : (e = x[11]))
        let i = c?.toDateString() === e,
          o = new Date(_)
        o.setDate(o.getDate() + 1)
        let d = c?.toDateString() === o.toDateString(),
          u = p ?? w
        if (
          (x[12] !== A || x[13] !== w || x[14] !== j || x[15] !== v
            ? ((n = w
                ? ""
                : (function (e, t, a) {
                    let l = (0, r.RD)(e)
                    if (l?.interval !== 1) return t
                    let { mode: n } = (0, r.fo)(e)
                    switch ("custom" === n ? l.frequency : n) {
                      case "hourly":
                        return a.formatMessage({ id: "scheduled.sidebar.hourly", defaultMessage: "Hourly" })
                      case "daily":
                        return a.formatMessage({ id: "scheduled.sidebar.daily", defaultMessage: "Daily" })
                      case "weekdays":
                        return a.formatMessage({ id: "scheduled.sidebar.weekdays", defaultMessage: "Weekdays" })
                      case "weekly":
                        return a.formatMessage({ id: "scheduled.sidebar.weekly", defaultMessage: "Weekly" })
                      case "monthly":
                        return a.formatMessage({ id: "scheduled.sidebar.monthly", defaultMessage: "Monthly" })
                      case "yearly":
                        return a.formatMessage({ id: "scheduled.sidebar.yearly", defaultMessage: "Yearly" })
                    }
                  })(j, v, A)),
              (x[12] = A),
              (x[13] = w),
              (x[14] = j),
              (x[15] = v),
              (x[16] = n))
            : (n = x[16]),
          (a = n),
          null != c)
        )
          if ((i || d) && !1 === p) {
            let e
            ;(x[17] !== A || x[18] !== i
              ? ((e = A.formatRelativeTime(+!i, "day", { numeric: "auto" })), (x[17] = A), (x[18] = i), (x[19] = e))
              : (e = x[19]),
              (t = e))
          } else
            t =
              i || d
                ? (0, l.jsx)(s.A, {
                    id: "scheduled.sidebar.dayAt",
                    defaultMessage: "{day, select, today {Today} other {Tomorrow}} {time}",
                    values: {
                      day: i ? "today" : "tomorrow",
                      time: A.formatTime(c, { hour: "numeric", minute: 0 === c.getMinutes() ? void 0 : "2-digit" }),
                    },
                  })
                : A.formatDate(c, {
                    month: "short",
                    day: "numeric",
                    hour: u ? "numeric" : void 0,
                    minute: u ? "2-digit" : void 0,
                  })
        ;((x[0] = y),
          (x[1] = A),
          (x[2] = _),
          (x[3] = w),
          (x[4] = j),
          (x[5] = v),
          (x[6] = p),
          (x[7] = t),
          (x[8] = a),
          (x[9] = c))
      } else ((t = x[7]), (a = x[8]), (c = x[9]))
      return (
        x[20] !== a || x[21] !== w || x[22] !== b || x[23] !== c
          ? ((m =
              "active" !== b
                ? (0, l.jsxs)(l.Fragment, {
                    children: [
                      (0, l.jsx)("span", { children: (0, l.jsx)(s.A, { ...o.M[b] }) }),
                      a || (null != c && ("paused" !== b || w)) ? (0, l.jsx)(d.a, { className: "mx-1" }) : null,
                    ],
                  })
                : null),
            (x[20] = a),
            (x[21] = w),
            (x[22] = b),
            (x[23] = c),
            (x[24] = m))
          : (m = x[24]),
        x[25] !== t || x[26] !== a || x[27] !== w || x[28] !== b || x[29] !== c
          ? ((h =
              ("paused" !== b || w) && null != c
                ? (0, l.jsxs)(l.Fragment, {
                    children: [(0, l.jsx)("span", { children: t }), a ? (0, l.jsx)(d.a, { className: "mx-1" }) : null],
                  })
                : null),
            (x[25] = t),
            (x[26] = a),
            (x[27] = w),
            (x[28] = b),
            (x[29] = c),
            (x[30] = h))
          : (h = x[30]),
        x[31] !== a ? ((g = a ? (0, l.jsx)("span", { children: a }) : null), (x[31] = a), (x[32] = g)) : (g = x[32]),
        x[33] !== m || x[34] !== h || x[35] !== g
          ? ((f = (0, l.jsxs)(l.Fragment, { children: [m, h, g] })), (x[33] = m), (x[34] = h), (x[35] = g), (x[36] = f))
          : (f = x[36]),
        f
      )
    }
    a.d(
      t,
      {},
      {
        Z: h,
        k: function (e) {
          let t,
            a,
            i,
            s,
            r,
            o,
            d,
            u,
            g,
            f,
            x,
            p,
            y,
            j,
            v,
            b,
            w,
            A = (0, n.c)(34)
          A[0] !== e
            ? (({
                date: t,
                rrule: s,
                scheduleLabel: o,
                scheduleIcon: r,
                secondaryLinePrefix: d,
                status: u,
                oneTime: f,
                canExpand: x,
                title: p,
                expanded: a,
                statusState: g,
                ...i
              } = e),
              (A[0] = e),
              (A[1] = t),
              (A[2] = a),
              (A[3] = i),
              (A[4] = s),
              (A[5] = r),
              (A[6] = o),
              (A[7] = d),
              (A[8] = u),
              (A[9] = g),
              (A[10] = f),
              (A[11] = x),
              (A[12] = p))
            : ((t = A[1]),
              (a = A[2]),
              (i = A[3]),
              (s = A[4]),
              (r = A[5]),
              (o = A[6]),
              (d = A[7]),
              (u = A[8]),
              (g = A[9]),
              (f = A[10]),
              (x = A[11]),
              (p = A[12]))
          let _ = void 0 !== f && f,
            k = void 0 !== x && x
          return (
            A[13] !== k || A[14] !== a
              ? ((y = k
                  ? (0, l.jsx)("span", {
                      className: "inline-flex text-tertiary",
                      children: (0, l.jsx)("span", {
                        className: "inline-flex size-5 items-center justify-center",
                        children: a ? (0, l.jsx)(c.Aq_, {}) : (0, l.jsx)(c.uM3, {}),
                      }),
                    })
                  : null),
                (A[13] = k),
                (A[14] = a),
                (A[15] = y))
              : (y = A[15]),
            A[16] !== t || A[17] !== _ || A[18] !== s || A[19] !== o || A[20] !== u
              ? ((j = (0, l.jsx)(h, { date: t, rrule: s, scheduleLabel: o, status: u, oneTime: _ })),
                (A[16] = t),
                (A[17] = _),
                (A[18] = s),
                (A[19] = o),
                (A[20] = u),
                (A[21] = j))
              : (j = A[21]),
            A[22] !== d || A[23] !== j
              ? ((v = (0, l.jsxs)("span", { className: "min-w-0 flex-1 truncate", children: [d, j] })),
                (A[22] = d),
                (A[23] = j),
                (A[24] = v))
              : (v = A[24]),
            A[25] !== r || A[26] !== v
              ? ((b = (0, l.jsxs)("span", {
                  className:
                    "flex w-full min-w-0 items-center gap-1 pe-row-y text-xs leading-4 text-tertiary select-none",
                  "data-thread-secondary-title": !0,
                  children: [r, v],
                })),
                (A[25] = r),
                (A[26] = v),
                (A[27] = b))
              : (b = A[27]),
            A[28] !== i || A[29] !== g || A[30] !== y || A[31] !== b || A[32] !== p
              ? ((w = (0, l.jsx)(m.y, {
                  ...i,
                  title: p,
                  variant: "sidebar",
                  envIconLocation: "none",
                  titleSuffixPosition: "inline",
                  titleSuffix: y,
                  statusState: g,
                  floatStatusIconsEnd: !0,
                  secondaryLine: b,
                })),
                (A[28] = i),
                (A[29] = g),
                (A[30] = y),
                (A[31] = b),
                (A[32] = p),
                (A[33] = w))
              : (w = A[33]),
            w
          )
        },
      },
    )
  },
  J7zZ(e, t, a) {
    var l = a("vHop"),
      n = a("zdvx"),
      i = a("FlC2")
    function s(e) {
      return "automation" in e
        ? i.AU.indexOf((0, l.Xr)(e.automation))
        : i.AU.indexOf("PAUSED" === e.status ? "paused" : "active")
    }
    a.d(
      t,
      {},
      {
        T: function (e, t, a, i) {
          let r = (e) => ("automation" in e ? (0, l.OK)(e) : e.name),
            o = (e) => {
              if ("automation" in e) {
                let t = (0, l.aZ)(e)
                return "active" === (0, l.Xr)(e.automation) && null != t ? Date.parse(t) : 1 / 0
              }
              return "ACTIVE" === e.status ? ((0, n.b)(e) ?? 1 / 0) : 1 / 0
            },
            d = (e) => ("automation" in e ? Date.parse(e.automation.updated_at) : e.updatedAt)
          if ("title_asc" === a) return r(e).localeCompare(r(t))
          if ("next_run_asc" === a) {
            let a = o(e),
              l = o(t)
            return a === l ? r(e).localeCompare(r(t)) : a < l ? -1 : 1
          }
          if ("updated_at_desc" === a) return d(t) - d(e)
          if (i.length > 0) {
            let a = (e) => {
              let t = r(e).toLocaleLowerCase()
              return t === i ? -1 : t.indexOf(i)
            }
            return a(e) - a(t)
          }
          return s(e) - s(t)
        },
        p: s,
      },
    )
  },
  OS8d(e, t, a) {
    var l = a("alUj"),
      n = a("niyd"),
      i = a("JyQW"),
      s = a("ygO2"),
      r = a("MZ1a")
    a.d(
      t,
      {},
      {
        j: function (e) {
          let t,
            a,
            o,
            d = (0, n.c)(15),
            {
              children: c,
              disabled: u,
              label: m,
              tooltipContent: h,
              onClick: g,
              color: f,
              appearance: x,
              size: p,
              pressed: y,
              shortcut: j,
            } = e,
            v = void 0 !== u && u,
            b = void 0 === h ? m : h,
            w = void 0 === f ? "ghost" : f,
            A = void 0 === x ? "toolbar" : x,
            _ = void 0 === p ? "toolbar" : p,
            k = y ? "secondary" : w
          ;("outline" === w && (k = y ? "outlineActive" : "outline"),
            d[0] !== c || d[1] !== v || d[2] !== m || d[3] !== g || d[4] !== y
              ? ((t = { "aria-label": m, "aria-pressed": y, disabled: v, onClick: g, uniform: !0, children: c }),
                (d[0] = c),
                (d[1] = v),
                (d[2] = m),
                (d[3] = g),
                (d[4] = y),
                (d[5] = t))
              : (t = d[5]))
          let N = t
          return (
            d[6] !== A || d[7] !== k || d[8] !== N || d[9] !== _
              ? ((a =
                  "floating" === A
                    ? (0, l.jsx)(r.DW, { ...N })
                    : (0, l.jsx)(s.$, { size: _, color: k, className: "conversation-header-control", ...N })),
                (d[6] = A),
                (d[7] = k),
                (d[8] = N),
                (d[9] = _),
                (d[10] = a))
              : (a = d[10]),
            d[11] !== j || d[12] !== a || d[13] !== b
              ? ((o = (0, l.jsx)(i.m, { content: b, shortcut: j, openDelay: 250, children: a })),
                (d[11] = j),
                (d[12] = a),
                (d[13] = b),
                (d[14] = o))
              : (o = d[14]),
            o
          )
        },
      },
    )
  },
}
//# sourceMappingURL=96680.129589feaf.js.map
