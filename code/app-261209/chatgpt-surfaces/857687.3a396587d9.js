export const __rspack_esm_ids = [857687]
export const __webpack_modules__ = {
  zRH2(e, t, r) {
    var n = r("wts5"),
      a = r("EuSk"),
      l = r("B3f8"),
      o = r("zF2F")
    let s = (0, n.u)({ width: 26, height: 25, strokeWidth: 1.65 })
    encodeURIComponent(
      `<svg width="26" height="25" viewBox="0 0 26 25" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="${s}" fill="${n.o8}" stroke="white" stroke-width="1.65"/></svg>`,
    )
    let i = (0, n.u)({ width: 26, height: 26, strokeWidth: 1.167 }),
      u = `var(--popcorn-annotation-mode-cursor, ${c(l.Ei.reviewCursor)})`
    function d(e) {
      return { "--popcorn-annotation-mode-cursor": c(e) }
    }
    function c(e) {
      let t = `<svg width="26" height="26" viewBox="0 0 26 26" xmlns="http://www.w3.org/2000/svg"><path d="${i}" fill="${e}" stroke="white" stroke-width="1.167"/></svg>`
      return `url("data:image/svg+xml,${encodeURIComponent(t)}") 13 12, crosshair`
    }
    r.d(
      t,
      {},
      {
        Gz: u,
        Lx: function ({
          appearance: e = "selection",
          fillOnly: t = !1,
          borderWidthPx: r = 2,
          borderColor: n = a.ST,
          fillColor: l = a.Cs,
          shadow: s = !t,
          zoomScale: i = 1,
        } = {}) {
          let u = 1 / Math.max(i, Number.EPSILON)
          return "hover" === e
            ? {
                backgroundColor: "transparent",
                borderStyle: "solid",
                borderWidth: 1.25 * u,
                borderColor: `var(--color-text-info, ${o.l})`,
                boxShadow: "none",
              }
            : {
                backgroundColor: l,
                borderStyle: t ? "none" : "dashed",
                borderWidth: t ? 0 : r * u,
                borderRadius: 0,
                borderColor: n,
                boxShadow: t || !s ? "none" : `inset 0 0 0 ${u}px rgba(255,255,255,0.28)`,
              }
        },
        Up: function (e) {
          return d((0, l.TD)(e).reviewCursor)
        },
        bo: d,
      },
    )
  },
  B3f8(e, t, r) {
    var n = r("AApV"),
      a = r("EuSk")
    let l = a.Or,
      o = { accent: null, review: l, reviewCursor: l },
      s = (0, n.createContext)(void 0),
      i = () => o,
      u = { getSnapshot: i, subscribe: () => () => {} },
      d = new WeakMap()
    r.d(
      t,
      {},
      {
        $n: s,
        Ei: o,
        TD: function (e) {
          let t = (0, n.useContext)(s),
            r =
              void 0 !== t || null === e
                ? u
                : (function (e) {
                    let t,
                      r = d.get(e)
                    if (r) return r
                    let n = o,
                      s = new Set(),
                      i = () => {
                        if (0 === s.size) return
                        let t = (function (e) {
                          let t = e.ownerDocument.defaultView
                          if (!t) return o
                          let r = (0, a.VA)(e, null),
                            n = t.getComputedStyle(e),
                            s = n.getPropertyValue("--color-token-text-link-foreground").trim() || l
                          return {
                            accent: r,
                            review: s,
                            reviewCursor: n.getPropertyValue("--color-background-info-solid").trim() || s,
                          }
                        })(e)
                        if (t.accent !== n.accent || t.review !== n.review || t.reviewCursor !== n.reviewCursor)
                          for (let e of ((n = t), s)) e()
                      },
                      u = {
                        getSnapshot: () => n,
                        subscribe: (r) => (
                          s.add(r),
                          t || ((t = (0, a.zY)(e, i)), i()),
                          () => {
                            ;(s.delete(r), 0 === s.size && (t?.(), (t = void 0)))
                          }
                        ),
                      }
                    return (d.set(e, u), u)
                  })(e),
            c = (0, n.useSyncExternalStore)(r.subscribe, r.getSnapshot, i)
          return t ?? c
        },
      },
    )
  },
  sTIw(e, t, r) {
    var n = r("alUj"),
      a = r("niyd"),
      l = r("AApV"),
      o = r("Uokk"),
      s = r("FvYa"),
      i = r("TjgH"),
      u = r("ygO2"),
      d = r("fUne"),
      c = r("mUDD"),
      h = r("EGCJ"),
      f = r("A2O5")
    function p() {
      let e,
        t = (0, a.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(o.A, {
              id: "pages.dashboard.connectDataSources",
              defaultMessage: "Connect data sources",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function m(e) {
      let { open: t } = e
      return null == t
    }
    r.d(
      t,
      {},
      {
        J: function (e) {
          let t,
            r,
            g,
            b,
            v,
            y,
            w,
            x,
            A,
            k,
            I,
            S,
            _,
            q,
            R = (0, a.c)(40),
            { connectors: j, open: M, handingOff: C, returnFocus: P, onClose: E, onSetup: T } = e
          R[0] !== P ? ((t = () => (0, h.f)(P)), (R[0] = P), (R[1] = t)) : (t = R[1])
          let [D] = (0, l.useState)(t),
            O = (0, l.useId)()
          R[2] !== j ? ((r = j.every(m)), (R[2] = j), (R[3] = r)) : (r = R[3])
          let N = r
          if (
            (R[4] !== E
              ? ((g = (e) => {
                  e || E()
                }),
                (R[4] = E),
                (R[5] = g))
              : (g = R[5]),
            R[6] !== D ? ((b = (e) => D.onOpenAutoFocus(e, !0)), (R[6] = D), (R[7] = b)) : (b = R[7]),
            R[8] !== D || R[9] !== C
              ? ((v = (e) => {
                  C ? e.preventDefault() : D.onCloseAutoFocus(e)
                }),
                (R[8] = D),
                (R[9] = C),
                (R[10] = v))
              : (v = R[10]),
            R[11] !== D || R[12] !== b || R[13] !== v
              ? ((y = { ...D, onOpenAutoFocus: b, onCloseAutoFocus: v }),
                (R[11] = D),
                (R[12] = b),
                (R[13] = v),
                (R[14] = y))
              : (y = R[14]),
            R[15] === Symbol.for("react.memo_cache_sentinel")
              ? ((w = (0, n.jsx)(c.c7, { title: (0, n.jsx)(d.L3, { children: (0, n.jsx)(p, {}) }) })), (R[15] = w))
              : (w = R[15]),
            R[16] === Symbol.for("react.memo_cache_sentinel")
              ? ((x = (0, n.jsx)(d.rr, {
                  className: "text-sm text-secondary",
                  children: (0, n.jsx)(o.A, {
                    id: "pages.dashboard.connectDataSourcesDescription",
                    defaultMessage: "Set up a connector and allow its queries to load data from your account.",
                  }),
                })),
                (R[16] = x))
              : (x = R[16]),
            R[17] !== j || R[18] !== O || R[19] !== T)
          ) {
            let e
            ;(R[21] !== O || R[22] !== T
              ? ((e = (e, t) =>
                  (0, n.jsxs)(
                    "li",
                    {
                      className: "flex items-center justify-between gap-3 border-b border-subtle py-3 last:border-0",
                      children: [
                        (0, n.jsxs)("span", {
                          className: "flex min-w-0 items-center gap-2",
                          children: [
                            (0, n.jsx)("span", {
                              "aria-hidden": !0,
                              className: "flex size-5 shrink-0 items-center justify-center",
                              children: (0, n.jsx)(s.R, {
                                alt: "",
                                connectorId: e.connectorId,
                                logoUrl: e.logoUrl,
                                logoDarkUrl: e.logoDarkUrl,
                                size: 20,
                                fallback: (0, n.jsx)(f.A, { className: "icon-sm text-secondary" }),
                              }),
                            }),
                            (0, n.jsx)("bdi", {
                              id: `${O}-${t}`,
                              className: "min-w-0 text-sm font-medium wrap-anywhere",
                              children: e.name,
                            }),
                          ],
                        }),
                        null == e.open
                          ? (0, n.jsx)(i.E, {
                              className: "shrink-0",
                              variant: "success",
                              children: (0, n.jsx)(o.A, {
                                id: "pages.dashboard.dataSourceConnected",
                                defaultMessage: "Connected",
                              }),
                            })
                          : (0, n.jsx)(u.$, {
                              className: "shrink-0",
                              "aria-describedby": `${O}-${t}`,
                              color: "secondary",
                              size: "actionSm",
                              onClick: () => T(e.connectorId),
                              children:
                                "install" === e.action
                                  ? (0, n.jsx)(o.A, {
                                      id: "pages.dashboard.installDataSource",
                                      defaultMessage: "Install",
                                    })
                                  : (0, n.jsx)(o.A, {
                                      id: "pages.dashboard.connectDataSource",
                                      defaultMessage: "Connect",
                                    }),
                            }),
                      ],
                    },
                    e.connectorId,
                  )),
                (R[21] = O),
                (R[22] = T),
                (R[23] = e))
              : (e = R[23]),
              (A = j.map(e)),
              (R[17] = j),
              (R[18] = O),
              (R[19] = T),
              (R[20] = A))
          } else A = R[20]
          R[24] !== A
            ? ((k = (0, n.jsxs)(c.OO, {
                className: "min-h-0",
                children: [
                  x,
                  (0, n.jsx)("ul", {
                    className: "mt-3 max-h-[min(42dvh,22rem)] overflow-y-auto overscroll-contain",
                    children: A,
                  }),
                ],
              })),
              (R[24] = A),
              (R[25] = k))
            : (k = R[25])
          let F = N ? "primary" : "secondary"
          return (
            R[26] !== N
              ? ((I = N
                  ? (0, n.jsx)(o.A, { id: "pages.dashboard.finishDataSourceSetup", defaultMessage: "Done" })
                  : (0, n.jsx)(o.A, { id: "pages.dashboard.deferDataSourceSetup", defaultMessage: "Not now" })),
                (R[26] = N),
                (R[27] = I))
              : (I = R[27]),
            R[28] !== E || R[29] !== F || R[30] !== I
              ? ((S = (0, n.jsx)(c.Es, { children: (0, n.jsx)(u.$, { color: F, onClick: E, children: I }) })),
                (R[28] = E),
                (R[29] = F),
                (R[30] = I),
                (R[31] = S))
              : (S = R[31]),
            R[32] !== k || R[33] !== S
              ? ((_ = (0, n.jsxs)(c.R4, { variant: "confirmation", size: "scrollable", children: [w, k, S] })),
                (R[32] = k),
                (R[33] = S),
                (R[34] = _))
              : (_ = R[34]),
            R[35] !== M || R[36] !== _ || R[37] !== g || R[38] !== y
              ? ((q = (0, n.jsx)(d.lG, { open: M, size: "medium", onOpenChange: g, contentProps: y, children: _ })),
                (R[35] = M),
                (R[36] = _),
                (R[37] = g),
                (R[38] = y),
                (R[39] = q))
              : (q = R[39]),
            q
          )
        },
        d: p,
      },
    )
  },
  YQ0J(e, t, r) {
    var n = r("ASxG")
    let a = n
        .YOg(
          n.rej({
            id: n.YjP().min(1),
            row: n.aig().int().nonnegative(),
            span: n.aig().int().min(1).max(12),
            height: n.aig().int().min(0).max(792).multipleOf(24),
          }),
        )
        .refine((e) => new TextEncoder().encode(JSON.stringify(e)).byteLength <= 16384),
      l = n.rej({ resetKey: n.YjP(), layout: a })
    r.d(t, {}, { I: l, _: a })
  },
  An4S(e, t, r) {
    var n = r("ASxG"),
      a = r("HjmE")
    let l = n.YjP().min(1).max(256),
      o = n.YjP().min(1).max(64),
      s = n.YjP().max(256),
      i = n.YjP().max(512),
      u = n.aig().int().positive(),
      d = n.gMt("action", [
        n.rej({ action: n.euz("load"), key: u, asset: n.euz("highlighter").optional() }),
        n.rej({ action: n.euz("ready"), key: u }),
        n.rej({ action: n.euz("failed"), key: u }),
        n.rej({ action: n.euz("sources"), key: u }),
        n.rej({ action: n.euz("close"), key: u, infoBlockId: l.optional(), focusVisible: n.zMY().optional() }),
        n.rej({ action: n.euz("selectBlock"), key: u, id: l.nullable() }),
        n.rej({ action: n.euz("selectQuery"), key: u, name: o.nullable() }),
        n.rej({ action: n.euz("refresh"), key: u, name: o, openTask: n.euz(!0).optional() }),
      ]),
      c = "dash-block[id], experimental-dash-block[id], [data-dashboard-block][id]",
      h = n.Ikc({ spec: n.Ikc({ type: n.YjP().max(32) }) }),
      f = n.YOg(n.YjP().trim().min(1).max(256)).max(16),
      p = n.rej({ labels: n.YOg(n.rej({ value: l, label: l })).max(128) }),
      m = n.rej({
        selection: n.gMt("kind", [
          n.rej({ kind: n.euz("all") }),
          n.rej({ kind: n.euz("block"), id: l, refresh: n.KCZ([n.euz(!0), n.euz("failed")]).optional() }),
          n.rej({ kind: n.euz("source"), id: o }),
        ]),
        blocks: n.YOg(n.rej({ id: l, title: s, description: i.optional(), sources: n.YOg(o).max(256) })).max(128),
        metadata: n
          .YOg(
            n.rej({
              name: o,
              title: s.optional(),
              description: i.optional(),
              entity: s.optional(),
              rows: o.optional(),
            }),
          )
          .max(256)
          .optional(),
      })
    async function g(e, t) {
      if (null != t) return (await t()) === !0
      let r = e.ownerDocument
      return r.activeElement === e && r.defaultView?.navigator.userActivation?.isActive === !0
    }
    r.d(
      t,
      {},
      {
        A$: d,
        DS: "__codex_dashboard_source_inspection__",
        Ut: function (e, t) {
          let r = new Map()
          for (let { value: e, label: n } of t) {
            let t = r.get(e) ?? n
            r.set(e, t === n ? n : e)
          }
          let n = new Map(e.sections)
          for (let [t, a] of e.viewKeys) n.set(t, r.get(a) ?? a)
          return n
        },
        Z_: function (e) {
          return e?.dashboardVisible === !0 && !0 !== e.dashboardAnnotateMode
        },
        hG: async function ({ args: e, getHandler: t, frame: r, consumeNativeGesture: n }) {
          if (null == t()) return !1
          let a = m.safeParse(e)
          if (!a.success || !(await g(r, n))) return !1
          let l = t()
          return null != l && (l(a.data), !0)
        },
        ou: p,
        qZ: g,
        readDashboardSourceCatalog: function (e) {
          let t = [],
            r = [],
            n = new Map(),
            l = new Map(),
            o = new Map(),
            s = new Map(),
            i = new Map(),
            u = {
              selection: { kind: "all" },
              blocks: t,
              metadata: r,
              content: n,
              computedInputs: l,
              sections: o,
              viewKeys: s,
              notes: i,
            }
          if (e.length > a.M) return u
          let d = document.createElement("template")
          d.innerHTML = e
          let p = d.content,
            m = new Map()
          for (let e of p.querySelectorAll("[id]")) m.set(e.id, m.has(e.id) ? null : e)
          function g(e) {
            let t = e?.getAttribute("aria-label")?.trim() ?? "",
              r = t ? null : e?.getAttribute("aria-labelledby")
            for (let e of new Set(r?.match(/[^ \t\n\f\r]+/g))) {
              let r = m.get(e)?.textContent?.trim() ?? ""
              if ((t = `${t} ${r}`.trim()).length >= 256) break
            }
            return t.slice(0, 256)
          }
          for (let e of p.querySelectorAll(c)) {
            if (!e.id || e.id.length > 256 || null == m.get(e.id)) continue
            let r =
                e.getAttribute("heading")?.trim() ||
                g(e) ||
                e.querySelector("h1,h2,h3,h4,h5,h6")?.textContent?.trim() ||
                e.id,
              a = (e.getAttribute("sources") ?? "").split(/\s+/).filter((e) => e.length > 0 && e.length <= 64)
            t.push({
              id: e.id,
              title: r.slice(0, 256),
              description: e.getAttribute("description")?.trim().slice(0, 512),
              sources: [...new Set(a)].slice(0, 256),
            })
            let i = e.getAttribute("data-inputs")?.match(/\S+/g)
            i && l.set(e.id, [...new Set(i)])
            let u = (function (e) {
              if (e.matches('dash-block[variant="metric"], experimental-dash-block[variant="metric"]'))
                return { type: "value" }
              let t = "table, experimental-dash-table",
                r = `[data-chart], [data-viz-container], script[type="application/json"][data-viz-chart], ${t}, output`,
                n = [e, ...e.querySelectorAll(r)].filter((t) => t.closest(c) === e),
                a = n.filter((e) => e.hasAttribute("data-chart"))
              if (1 === a.length) {
                let e = a[0].getAttribute("data-type") ?? "bar"
                return e.length <= 32 ? { type: "chart", family: e } : { type: "chart" }
              }
              if (a.length > 1) return { type: "chart" }
              let l = n.filter((e) => e.hasAttribute("data-viz-container"))
              if (l.length > 0) {
                let e = n.filter((e) => "script" === e.localName)
                if (1 === l.length && 1 === e.length)
                  try {
                    let t = h.safeParse(JSON.parse(e[0].textContent ?? ""))
                    if (t.success) {
                      if ("sparkline" === t.data.spec.type && n.some((e) => "output" === e.localName))
                        return { type: "value" }
                      return { type: "chart", family: t.data.spec.type }
                    }
                  } catch {}
                return { type: "chart" }
              }
              return n.some((e) => e.matches(t))
                ? { type: "table" }
                : n.some((e) => "output" === e.localName)
                  ? { type: "value" }
                  : void 0
            })(e)
            null != u && n.set(e.id, u)
            let d = e.parentElement?.closest(
                'section[aria-label], section[aria-labelledby], [role="tabpanel"][aria-label], [role="tabpanel"][aria-labelledby]',
              ),
              f = e.getAttribute("data-view")?.trim() || e.getAttribute("data-views")?.trim().match(/^\S+$/)?.[0],
              p = g(d)
            if (p) o.set(e.id, p)
            else if (f) {
              let t = f.slice(0, 256)
              ;(o.set(e.id, t), s.set(e.id, t))
            }
            if (128 === t.length) break
          }
          let b = new Set()
          for (let e of p.querySelectorAll('meta[name="visualize-source"]')) {
            let t = e.content
            if (!t || t.length > 64 || b.has(t)) continue
            b.add(t)
            let n = e.dataset.rows?.trim(),
              a = e.dataset.dateRange?.trim().slice(0, 256),
              l = e.dataset.caveats?.trim().slice(0, 512),
              o = (function (e) {
                if (e && !(e.length > 8192))
                  try {
                    let t = f.safeParse(JSON.parse(e))
                    return t.success && t.data.length > 0 ? [...new Set(t.data)] : void 0
                  } catch {
                    return
                  }
              })(e.dataset.tables)
            if (
              ((a || l || null != o) && i.set(t, { dateRange: a, caveats: l, tables: o }),
              r.push({
                name: t,
                title: e.dataset.title?.trim().slice(0, 256),
                description: e.dataset.description?.trim().slice(0, 512),
                entity: e.dataset.entity?.trim().slice(0, 256),
                rows: n && n.length <= 64 ? n : void 0,
              }),
              256 === r.length)
            )
              break
          }
          return u
        },
      },
    )
  },
  IYQY(e, t, r) {
    r.d(t, {
      nK: () => A,
      wQ: () => q,
      _2: () => I,
      MC: () => z,
      Ku: () => _,
      k0: () => M,
      Z8: () => R,
      tr: () => V,
      Pw: () => K,
      DS: () => S,
      gS: () => j,
      n3: () => k,
    })
    var n = r("OZum"),
      a = r("Nwo4"),
      l = r("PgGO"),
      o = r("ASxG"),
      s = r("fDv2"),
      i = r("pZ3S"),
      u = r("rAW3"),
      d = r("lZYQ"),
      c = r("h5V8"),
      h = r("cMQ6"),
      f = r("V6Hu")
    let p = new Map([
        ["[", "]"],
        ["{", "}"],
      ]),
      m = new Set(p.values())
    function g(e, t) {
      let r = e.split(/\r?\n/, 81)
      return { text: r.slice(0, 80).join("\n"), clipped: t || r.length > 80 }
    }
    var b = r("An4S"),
      v = r("pPZv")
    let y = o.Ikc({ status: o.euz("done").optional(), completed_at: s.w$({ offset: !0 }).transform(Date.parse) }),
      w = (0, d.yE)("grapheme"),
      x = [
        ["amplitude", "Amplitude"],
        ["bigquery", "BigQuery"],
        ["databricks", "Databricks"],
        ["github_enterprise", "GitHub Enterprise"],
        ["github", "GitHub"],
        ["google_calendar", "Google Calendar"],
        ["google_drive", "Google Drive"],
        ["kepler", "Kepler"],
        ["linear", "Linear"],
        ["metabase", "Metabase"],
        ["microsoft_sharepoint", "Microsoft SharePoint"],
        ["microsoft_teams", "Microsoft Teams"],
        ["mixpanel", "Mixpanel"],
        ["posthog", "PostHog"],
        ["slack", "Slack"],
        ["snowflake", "Snowflake"],
      ]
    function A(e) {
      return e.restoring ? "restoring" : "pending" !== e.state || e.pendingReceipt ? void 0 : "refreshing"
    }
    function k(e) {
      return e?.type === "file" && /\.(?:csv|json)$/i.test(e.path) && !e.path.startsWith("./dashboard/saved/")
        ? e.path
        : void 0
    }
    function I(e, t) {
      return e.metadata[t]?.title || e.files[t]?.name || (0, n.g)(t)
    }
    function S(e, t, r) {
      let n = (0, l.HO)(e, "dashboard"),
        a = { blocks: [], metadata: C(), states: C(), toolFailures: C(), previews: C(), runs: C(), files: C() }
      if ("invalid" === n.state) return { bindings: {}, index: a }
      let o = "ready" === n.state ? n.bindings : {},
        s = r ?? (0, b.readDashboardSourceCatalog)(e),
        { blocks: i, metadata: u } = t ?? s,
        d = new Set(),
        c = new Set()
      for (let { id: e } of i) (d.has(e) && c.add(e), d.add(e))
      for (let { name: e, ...t } of ((a.blocks = i
        .filter(({ id: e }) => !c.has(e))
        .map((e) => ({
          ...e,
          content: s.content.get(e.id),
          computedInputs: s.computedInputs.get(e.id),
          section: s.sections.get(e.id),
          sources: [...new Set(e.sources.filter((e) => Object.hasOwn(o, e)))],
        }))),
      u ?? []))
        Object.hasOwn(o, e) && !Object.hasOwn(a.metadata, e) && (a.metadata[e] = t)
      for (let [e, t] of s.notes) Object.hasOwn(o, e) && (a.metadata[e] = { ...a.metadata[e], ...t })
      return { bindings: o, index: a }
    }
    function _(e, t) {
      let r = new Map()
      for (let [n, a] of Object.entries(e)) {
        let e = (function (e, t, r) {
            if ("tool" === e.type) {
              let r = e.tool.replace(/^mcp__codex_apps__/, ""),
                [n, a] = x.find(([e]) => r.startsWith(e + "_") || r.startsWith(e + ".")) ?? [],
                l = t?.provider ?? t?.attemptProvider ?? a,
                o = /^\/([^/]+)\/([^/]+)\/[^/]+$/u.exec(e.tool),
                s = e.connector?.id ?? o?.[1] ?? n ?? e.tool,
                i = e.arguments.link_id
              return {
                key: JSON.stringify([s, o?.[2], "string" == typeof i ? i : null]),
                kind: "connector",
                provider: l,
                names: [],
                tables: [],
              }
            }
            let n = "file" === e.type ? e.path : r?.name,
              a = ("file" === e.type || "library" === e.type) && null != n && B(r?.mimeType ?? "", n) ? "csv" : e.type
            return { key: a, kind: a, names: [], tables: [] }
          })(a, t.runs[n], t.files[n]),
          l = r.get(e.key) ?? e
        if (
          (r.set(l.key, l),
          l.names.push(n),
          ("file" === a.type || "library" === a.type) &&
            ((l.files = l.files ?? new Set()), l.files.add("file" === a.type ? a.path : a.libraryFileId)),
          "tool" === a.type)
        )
          for (let r of ((l.provider = l.provider ?? e.provider), t.metadata[n]?.tables ?? [])) {
            let e = l.tables.find((e) => e.name === r)
            null == e ? l.tables.push({ name: r, queries: [n] }) : e.queries.push(n)
          }
      }
      return [...r.values()]
    }
    function q(e, t) {
      if ("tool" === e.type) {
        if (t.querySource?.sharedKeplerResult || j(e)) {
          let e = t.value?.type === "json" ? R(t.value.value) : void 0
          return null == e ? void 0 : { at: e }
        }
        return null == t.succeededAt ? void 0 : { at: t.succeededAt, byViewer: t.refreshedByViewer }
      }
    }
    function R(e) {
      return y.safeParse(e).data?.completed_at
    }
    function j(e) {
      if ("tool" !== e.type || (null != e.connector && !(0, a.A)(e.connector.id))) return !1
      let t = (0, h.CD)(e)
      return "kepler_fetch_query_results" === t || "kepler_fetch_query_execution_results" === t
    }
    function M(e, t, r, n) {
      let a = C(),
        l = C(),
        o = C(),
        s = C(),
        d = C(),
        f = C(),
        p = new Map(n?.resultTimes?.map((e) => [e.name, e]))
      for (let [n, m] of Object.entries(r ?? {})) {
        let r
        if (!Object.hasOwn(t, n) || m.name !== n) continue
        let g = t[n]
        if (
          ((a[n] = "tool" === g.type ? (A(m) ?? m.state) : m.state),
          "tool" === g.type &&
            ("unavailable" === m.state || ("stopped" === m.state && "refreshRequired" === m.toolFailure)) &&
            null != m.toolFailure &&
            ((l[n] = m.toolFailure), null == m.value && null != m.connectorSetup && (o[n] = m.connectorSetup)),
          "tool" === g.type)
        ) {
          let e = (function (e) {
            let t
            return (
              null != e.textPreview
                ? (t = { attemptProvider: e.textPreview.provider, textPreview: e.textPreview.text })
                : null != e.queryReceipt &&
                  (t = {
                    acceptedExecution: e.queryReceipt.acceptedExecution,
                    attemptProvider: e.queryReceipt.provider,
                    attemptRequestId: e.queryReceipt.requestId,
                    submissionRecovery: e.queryReceipt.submissionRecovery,
                  }),
              "unavailable" === e.state &&
                null != e.toolErrorMessage &&
                (t = { ...t, errorMessage: e.toolErrorMessage }),
              null != e.lastFailure && (t = { ...t, lastFailure: e.lastFailure }),
              null != e.execution && (t = { ...t, execution: e.execution }),
              t
            )
          })(m)
          null != e && (d[n] = e)
        }
        let { value: b } = m,
          y = e.metadata[n]?.rows
        if ("tool" === g.type && b?.type === "json") {
          let e = b.value,
            t = (function (e, t, r) {
              let n = null == e.firstReceivedAt && null == e.succeededAt ? r : void 0
              return {
                ...t,
                ...e.querySource,
                succeededAt: e.succeededAt ?? n?.asOf,
                sharedSnapshot: n,
                firstReceivedAt: e.firstReceivedAt,
              }
            })(m, d[n], p.get(n))
          ;(m.querySource?.sharedKeplerResult && (t.succeededAt = R(e)), j(g) && (t.fixedResultTime = R(e)))
          let a = g.arguments,
            l =
              null != a.page_id && a.page_id === T(e, "page_id")
                ? (0, v.Sl)(g.connector ?? g.tool, a)?.selection
                : void 0,
            o = l?.kind === "slide" && l.slideId === T(e, "slide_id") ? T(e, "text") : e
          null == t.textPreview && "string" == typeof o && (t.textPreview = (0, c.el)(o))
          let s = null == y || "values" === y
          if (l?.kind === "sheet" && s) {
            let t = O(e, "values"),
              n = (0, v.jc)(l.range)
            null != n.ref &&
              t?.length === n.rows &&
              (r = G(n.columnLabels(8), F(t), t.length, { expectedColumns: n.cols }))
          }
          null == m.querySource &&
            g.tool.startsWith("mcp__codex_apps__kepler_") &&
            i.Gv(e) &&
            Object.hasOwn(e, "request_id") &&
            "string" == typeof e.request_id &&
            (t.requestId = E(e.request_id, 256))
          let u = null == r ? N(e, y) : null
          if (null != u) {
            let a = (0, h.CD)(g),
              l =
                "kepler_submit_statsig_query" === a
                  ? (function (e) {
                      let t
                      for (let [r, n] of e.entries()) {
                        let e = T(n, "ts"),
                          a = T(n, "value")
                        if (
                          ("number" != typeof e && "string" != typeof e) ||
                          ("number" != typeof a && "string" != typeof a) ||
                          "" === String(a).trim() ||
                          !Number.isFinite(Number(a))
                        )
                          continue
                        let l = new Date(e).getTime()
                        Number.isFinite(l) && (null == t || l > t.time) && (t = { time: l, index: r })
                      }
                      return t
                    })(u.rows)
                  : void 0
            ;((t.latestBucketAt = l?.time),
              (r =
                ("snowflake_execute_sql_statement" === a
                  ? (function (e, t) {
                      let r = O(e, "rows"),
                        n = O(e, "data"),
                        a = O(e, "columns")
                      if (!("data" === t || (null == t && !O(e, "results"))) || !n || !a || r?.length !== n.length)
                        return
                      let l = a.slice(0, 8).map(D),
                        o = new Map(l.map((e, t) => [e, t])),
                        s = [...o],
                        u = F(r),
                        d = F(n)
                      if (
                        o.size < l.length &&
                        !o.has("") &&
                        d.every(
                          (e, t) =>
                            Array.isArray(e) &&
                            e.length === a.length &&
                            i.Gv(u[t]) &&
                            Object.keys(u[t]).length === o.size &&
                            s.every(([r, n]) => T(u[t], r) === e[n]),
                        )
                      )
                        return G(a, d, n.length)
                    })(e, y)
                  : null) ?? U(u, y ?? n, l?.index)))
          }
          d[n] = t
        } else if (("json" === g.type || "library" === g.type) && b?.type === "json") {
          let e = N(b.value, y)
          null != e && (r = U(e, y ?? n))
        } else
          ("file" === g.type || "library" === g.type) &&
            b?.type === "file" &&
            ((f[n] = { name: b.name, mimeType: b.mimeType }),
            B(b.mimeType, "file" === g.type ? g.path : b.name) &&
              (r = (function (e) {
                try {
                  let [t = [], ...r] = (0, u.FO)(e),
                    n = t.slice(0, 8)
                  if (0 === r.length && n.every((e) => "" === e.trim())) return
                  let a = (e, t) => n.map((r, n) => E(e[n], t))
                  return { columns: a(n, 48), rows: F(r).map((e) => a(e, 80)), totalRows: r.length }
                } catch {
                  return
                }
              })(b.bytes)))
        null != r && (s[n] = r)
      }
      return { ...e, states: a, toolFailures: l, connectorSetups: o, previews: s, runs: d, files: f }
    }
    function C() {
      let e = {}
      return (Object.setPrototypeOf(e, null), e)
    }
    function P(e) {
      return ["string", "number", "boolean", "bigint"].includes(typeof e)
    }
    function E(e, t) {
      let r = P(e) ? String(e) : "\u2014"
      if (r.length <= t) return r
      let n = r.slice(0, t + 1),
        a = w?.segment(n).containing(t - 1)
      return r.slice(0, a?.index ?? t - 1) + "\u2026"
    }
    function T(e, t) {
      return i.Gv(e) && Object.hasOwn(e, t) ? e[t] : void 0
    }
    function D(e) {
      let t = P(e) ? String(e) : T(e, "name")
      return "string" == typeof t && t.trim() ? t : ""
    }
    function O(e, ...t) {
      let r = t.reduce(T, e)
      return Array.isArray(r) ? r : void 0
    }
    function N(e, t) {
      let r = ((...t) => O(e, ...t))("results"),
        n = t ?? (r ? "results" : "rows"),
        a = null == t && Array.isArray(e) ? e : ((...t) => O(e, ...t))(n)
      if (a) {
        let t = "rows" === n ? ((...t) => O(e, ...t))("schema", "fields") : void 0,
          l = "rows" === n || "results" === n,
          o = !r && !((...t) => O(e, ...t))("rows") && !("index" === n && ((...t) => O(e, ...t))("data")),
          s = l || (o && (!a.length || F(a).some(Array.isArray))) ? ((...t) => O(e, ...t))("columns") : void 0
        return { rows: a, columns: t ?? s, wrappedCells: null != t }
      }
      function l(t, r, n = !1) {
        let a = ((...t) => O(e, ...t))(...t.split(".")),
          o = ((...t) => O(e, ...t))(...r.split("."))
        return a && o ? { columns: a, rows: o, wrappedCells: n } : void 0
      }
      return null != t
        ? void 0
        : (l("results.columns", "results.results") ??
            l("data.cols", "data.rows") ??
            l("result_set.resultSetMetaData.rowType", "result_set.data") ??
            l("result.schema.fields", "result.rows", !0))
    }
    function F(e, t = e.length - 1) {
      let r = e.slice(0, 10)
      return (t >= 10 && (r[9] = e[t]), r)
    }
    function U({ rows: e, columns: t, wrappedCells: r }, n, a) {
      let l = F(e, a)
      if (l.every((e) => null == e || P(e)) && l.length > 0 && !r)
        return G(
          t ?? [n],
          l.map((e) => [e]),
          e.length,
        )
      let o = l.filter((e) => i.Gv(e)),
        s = r && o.some((e) => O(e, "f"))
      if (null != t && (s || 0 === o.length)) return G(t, l, e.length, { wrappedCells: s })
      let u = null == a ? [] : ["ts", "value"]
      return L(o, e.length, { columns: u })
    }
    function z(e) {
      if (P(e) || "symbol" == typeof e) return String(e)
      try {
        let t = JSON.stringify(e, null, 2)
        if (Array.isArray(e) && t?.length <= 80)
          return (function (e, t) {
            if (!t) return g(e, !0)
            try {
              JSON.parse(e)
            } catch {
              return g(e, !1)
            }
            let r = (0, f.z1)(e, !0),
              n = []
            for (r.scan(); r.getTokenLength() > 0; r.scan()) {
              let t = r.getTokenOffset()
              n.push(e.slice(t, t + r.getTokenLength()))
            }
            let a = [],
              l = 0,
              o = ""
            function s() {
              ;("" !== o && a.push(o), (o = ""))
            }
            for (let e = 0; e < n.length; e++) {
              let t = n[e]
              if ((m.has(t) && (s(), l--), 80 === a.length)) return { text: a.join("\n"), clipped: !0 }
              "" === o && (o = "  ".repeat(l))
              let r = p.get(t)
              if (null == r) {
                ;((o += ":" === t ? ": " : t), "," === t && s())
                continue
              }
              if (n[e + 1] === r) {
                ;((o += t + r), e++)
                continue
              }
              if ("[" === t) {
                let t = (function (e, t, r) {
                  let n = "["
                  for (let a = t + 1; n.length < r && a < e.length; a++) {
                    let t = e[a]
                    if (p.has(t)) break
                    if ("]" === t) {
                      let t = "," === e[a + 1] ? 2 : 1
                      return n.length + t <= r ? { text: n + "]", end: a } : null
                    }
                    n += "," === t ? ", " : t
                  }
                  return null
                })(n, e, 44 - o.length)
                if (null != t) {
                  ;((o += t.text), (e = t.end))
                  continue
                }
              }
              ;((o += t), s(), l++)
            }
            return (s(), { text: a.join("\n"), clipped: !1 })
          })(t, !0).text
        return t ?? "\u2014"
      } catch {
        return "\u2014"
      }
    }
    function K(e) {
      return E(e, 512)
    }
    function V(e, t) {
      return L(
        F(e).map((e) => (i.Gv(e) ? e : { [t]: e })),
        e.length,
        { computed: !0 },
      )
    }
    function L(e, t, { columns: r = [], computed: n = !1 }) {
      let a = (e, t) => (Object.hasOwn(e, t) ? e[t] : null),
        l = () => ({
          columns: r.map((e) => E(e, 48)),
          rows: e.map((e) =>
            r.map((t) => {
              let r
              return ((r = a(e, t)), n ? z(r ?? "\u2014") : E(r, 80))
            }),
          ),
          totalRows: t,
        })
      for (let t of [(t) => e.some((e) => P(a(e, t))), (t) => n || e.every((e) => Object.is(a(e, t), null))]) {
        let n = new Set(r)
        for (let a of e)
          for (let e of Object.keys(a)) {
            if (!n.has(e) && t(e) && (r.push(e), 8 === r.length)) return l()
            n.add(e)
          }
      }
      return 0 === r.length && t > 0 ? void 0 : l()
    }
    function G(e, t, r, { wrappedCells: n = !1, expectedColumns: a = e.length } = {}) {
      let l = e
        .slice(0, 8)
        .map(D)
        .map((e) => E(e, 48))
      if (0 === l.length || l.includes("")) return 0 === r ? { columns: [], rows: [], totalRows: r } : void 0
      let o = []
      for (let e of t) {
        let t = n ? O(e, "f") : e
        if (!Array.isArray(t) || t.length !== a) continue
        let r = t.slice(0, l.length)
        n
          ? r.every((e) => i.Gv(e) && Object.hasOwn(e, "v")) && o.push(r.map((e) => E(T(e, "v"), 80)))
          : o.push(r.map((e) => E(e, 80)))
      }
      return 0 === o.length && r > 0 ? void 0 : { columns: l, rows: o, totalRows: r }
    }
    function B(e, t) {
      let r = e.split(";", 1)[0].trim().toLowerCase()
      return (
        "text/csv" === r ||
        "application/csv" === r ||
        (("" === r || "text/plain" === r || "application/octet-stream" === r) && /\.csv$/i.test(t))
      )
    }
  },
  rAW3(e, t, r) {
    var n = r("AbZk")
    function a(e, t = 1e6, r) {
      let l = null == r ? /^("?)sep=([^"\r\n])\1(?:\r\n?|\n)(?=[\r\n]*[^\r\n])/i.exec(e) : null,
        [o, s = ","] = l ? [e.slice(l[0].length), l[2]] : [e, r],
        i = 1,
        u = 1,
        d = 1,
        c = 1,
        h = !1
      for (let e = 0; e < o.length; e += 1) {
        let r = o[e]
        if (('"' === r && (h = !h), h)) continue
        let n = "\n" === r || ("\r" === r && "\n" !== o[e + 1])
        if (
          (r === s
            ? ((i += 1), (u = Math.max(u, i)), (c += 1))
            : n && e + 1 < o.length && ((i = 1), (d += 1), (c += 1)),
          i > 100 || d > 1e4 || c > 1e5 || d * u > t)
        )
          throw RangeError("CSV exceeds preview shape limits")
      }
      return (0, n.planCsvImport)(o, { separator: s }).values
    }
    r.d(
      t,
      {},
      {
        FO: function (e, t) {
          if (e.byteLength > 1e6) throw RangeError("CSV exceeds the preview size limit")
          let r = new TextDecoder("utf-8", { fatal: !0 }).decode(e)
          if (r.includes("\0")) throw Error("CSV contains binary data")
          return a(r, 1e5, t)
        },
        Fb: a,
        MAX_INLINE_CSV_PREVIEW_BYTES: 1e6,
      },
    )
  },
  ijhs(e, t, r) {
    r.d(t, { m: () => P, z: () => T })
    var n = r("alUj"),
      a = r("niyd"),
      l = r("gLTP"),
      o = r("YdA6"),
      s = r.n(o),
      i = r("fo2r"),
      u = r("AApV"),
      d = r("Uokk"),
      c = r("MM0V"),
      h = r("OWtl"),
      f = r("SZCv"),
      p = r.n(f),
      m = r("l8eZ"),
      g = r.n(m),
      b = r("OZum"),
      v = r("VsZQ"),
      y = r("SGsN"),
      w = r("aXWg"),
      x = r("bIvi"),
      A = r("mCdG"),
      k = r("mSKC")
    function I(e) {
      let t,
        r,
        n,
        l,
        o,
        s,
        d = (0, a.c)(24),
        {
          dataId: c,
          expired: h,
          invalid: f,
          isActive: m,
          handlesConnectorSetup: I,
          selectedQuery: j,
          sourceTitle: M,
          onInspectDashboardSource: C,
        } = e,
        P = void 0 !== I && I,
        E = (0, v.A)(),
        T = (0, i.Ul)(y.Id),
        D = (0, i.Ul)(w.s),
        O = (0, i._U)(k.pg, c),
        N = null != C
      d[0] !== m || d[1] !== C || d[2] !== D
        ? ((t = (e) => {
            m && D && C?.(e)
          }),
          (d[0] = m),
          (d[1] = C),
          (d[2] = D),
          (d[3] = t))
        : (t = d[3])
      let F = (0, x.K)(t)
      d[4] === Symbol.for("react.memo_cache_sentinel") ? ((r = new Set()), (d[4] = r)) : (r = d[4])
      let U = (0, u.useRef)(r),
        z = (0, u.useRef)(null)
      return (
        d[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = () => (
              (U.current = new Set()),
              () => {
                ;(z.current?.handle.close(), (z.current = null))
              }
            )),
            (d[5] = n))
          : (n = d[5]),
        d[6] !== c || d[7] !== T ? ((l = [c, T]), (d[6] = c), (d[7] = T), (d[8] = l)) : (l = d[8]),
        (0, u.useEffect)(n, l),
        d[9] !== N ||
        d[10] !== c ||
        d[11] !== h ||
        d[12] !== P ||
        d[13] !== F ||
        d[14] !== E ||
        d[15] !== f ||
        d[16] !== m ||
        d[17] !== j ||
        d[18] !== M ||
        d[19] !== T ||
        d[20] !== O ||
        d[21] !== D
          ? ((o = () => {
              let e = !1
              return (
                queueMicrotask(() => {
                  let t, r, n
                  if (e) return
                  let a = Object.values(O ?? {}).filter(
                    (e) => !e.sharedRefresh && !(P && null != e.connectorSetup && null == e.value) && (0, k.jC)(e),
                  )
                  f ? (t = "invalid") : h && (t = "expired")
                  let l = new Set(null == t ? a.map(R) : [t]),
                    o = m && D
                  o || z.current?.handle.close()
                  let s = U.current
                  for (let e of s) l.has(e) || s.delete(e)
                  if (!o) return
                  let i = a.find((e) => {
                    let { name: t } = e
                    return t === j
                  })
                  null != i && null == t && s.add(R(i))
                  let u = new Set([...l].filter((e) => !s.has(e)))
                  if (p()(u, z.current?.keys)) return
                  let d = z.current
                  if (((z.current = null), 0 === u.size)) return void d?.handle.close()
                  let v = a.filter((e) => u.has(R(e))),
                    y = v.find(q) ?? v.find(_) ?? v[0],
                    w = g()(null == y ? "" : (M ?? b.g)(y.name), { length: 48, omission: "\u2026" })
                  ;((r = f
                    ? E.formatMessage({
                        id: "codex.dashboard.invalidDataSourcesWarning",
                        defaultMessage: "This dashboard's data sources are configured incorrectly.",
                      })
                    : h
                      ? E.formatMessage({
                          id: "codex.dashboard.dataSessionEndedWarning",
                          defaultMessage: "Dashboard data disconnected. Reload to reconnect.",
                        })
                      : y?.connectorSetup != null
                        ? E.formatMessage(
                            {
                              id: "codex.dashboard.sourceNeedsConnection",
                              defaultMessage: "Set up {connector} to load {source}",
                            },
                            { connector: y.connectorSetup.name, source: w },
                          )
                        : v.every(S)
                          ? E.formatMessage(
                              {
                                id: "codex.dashboard.workspacePolicyBlockedSources",
                                defaultMessage:
                                  "Workspace check blocked {count, plural, one {# source} other {# sources}}",
                              },
                              { count: v.length },
                            )
                          : v.length > 1
                            ? E.formatMessage(
                                {
                                  id: "codex.dashboard.multipleSourcesFailed",
                                  defaultMessage:
                                    "Couldn't update {name} and {others, plural, one {# other source} other {# other sources}}",
                                },
                                { name: w, others: v.length - 1 },
                              )
                            : y?.value != null
                              ? E.formatMessage(
                                  {
                                    id: "codex.dashboard.staleSourceWarning",
                                    defaultMessage: "Couldn't refresh {name}. Showing the last result.",
                                  },
                                  { name: w },
                                )
                              : E.formatMessage(
                                  {
                                    id: "codex.dashboard.missingSourceWarning",
                                    defaultMessage: "Couldn't load {name}",
                                  },
                                  { name: w },
                                )),
                    y?.toolFailure == null || y?.toolErrorMessage
                      ? y?.toolErrorMessage &&
                        N &&
                        (n = E.formatMessage({
                          id: "codex.dashboard.inspectQueryError",
                          defaultMessage: "View the source for query error details",
                        }))
                      : (n = (0, A.K)(E, y.toolFailure, { action: y.dashboardTool?.name ?? w })))
                  let x = T.warning(r, {
                    description: n,
                    id: `dashboard-data-warning:${c}`,
                    duration: null != y && N ? 0 : void 0,
                    onRemove: () => {
                      if (z.current?.handle === x) for (let e of ((z.current = null), u)) s.add(e)
                    },
                    primaryAction:
                      null != y && N
                        ? {
                            label: E.formatMessage({
                              id: "codex.dashboard.inspectSourceWarning",
                              defaultMessage: "View source",
                            }),
                            onClick: () => {
                              z.current?.handle === x && (x.close(), F(y.name))
                            },
                          }
                        : void 0,
                  })
                  z.current = { handle: x, keys: u }
                }),
                () => {
                  e = !0
                }
              )
            }),
            (s = [c, h, P, E, f, m, j, M, N, F, T, O, D]),
            (d[9] = N),
            (d[10] = c),
            (d[11] = h),
            (d[12] = P),
            (d[13] = F),
            (d[14] = E),
            (d[15] = f),
            (d[16] = m),
            (d[17] = j),
            (d[18] = M),
            (d[19] = T),
            (d[20] = O),
            (d[21] = D),
            (d[22] = o),
            (d[23] = s))
          : ((o = d[22]), (s = d[23])),
        (0, u.useEffect)(o, s),
        null
      )
    }
    function S(e) {
      let { toolFailure: t } = e
      return "workspacePolicyUnsupported" === t
    }
    function _(e) {
      let { toolFailure: t } = e
      return null != t && "queryFailed" !== t
    }
    function q(e) {
      let { connectorSetup: t } = e
      return null != t
    }
    function R({ name: e, connectorSetup: t, toolFailure: r }) {
      return "workspacePolicyUnsupported" === r ? `policy:${e}` : null == t ? `source:${e}` : `connect:${e}`
    }
    var j = r("AUaN"),
      M = r("c41v"),
      C = r("etlu")
    function P(e) {
      let t,
        r,
        l,
        o,
        d,
        c,
        f,
        p,
        m,
        g,
        b,
        v,
        y,
        w,
        x,
        A,
        S,
        _,
        q,
        R,
        C,
        P = (0, a.c)(85),
        {
          document: D,
          livePanelThreadId: O,
          externalResourcesAllowed: N,
          isActive: F,
          onIdentityInvalidated: U,
          sourcesRef: z,
          sandboxApi: K,
          sandboxId: V,
        } = e,
        L = void 0 === O ? null : O,
        G = (0, i.gh)(h.u),
        B = (0, u.useId)(),
        Q = D.dashboardPreloadOwner ?? null,
        $ = Q?.dataId ?? `${V}:${B}`,
        Y = (0, u.useRef)(null),
        W = (0, u.useRef)(null)
      P[0] !== D ? ((t = () => D), (P[0] = D), (P[1] = t)) : (t = P[1])
      let Z = (0, u.useEffectEvent)(t)
      P[2] !== D ? ((r = () => D.onDashboardConnectorRead?.()), (P[2] = D), (P[3] = r)) : (r = P[3])
      let J = (0, u.useEffectEvent)(r),
        H = (0, u.useEffectEvent)(U),
        X = (0, i._U)(k.mw, $),
        ee = (0, u.useContext)(M.m),
        et = ee?.setDataSession,
        er = "ready" === D.parsed.state ? $ : null,
        en = null != D.embeddedFiles,
        ea = D.source?.path
      ;(P[4] !== L || P[5] !== ea ? ((l = () => {}), (P[4] = L), (P[5] = ea), (P[6] = l)) : (l = P[6]),
        P[7] !== $ || P[8] !== L || P[9] !== ea || P[10] !== G
          ? ((o = [G, L, $, ea]), (P[7] = $), (P[8] = L), (P[9] = ea), (P[10] = G), (P[11] = o))
          : (o = P[11]),
        (0, u.useEffect)(l, o),
        P[12] !== $ || P[13] !== Z || P[14] !== J || P[15] !== H || P[16] !== Q || P[17] !== G || P[18] !== z
          ? ((d = () => {
              let e = { ...Z(), onDashboardConnectorRead: J }
              if (null != Q && !Q.controller.confirmDashboardDocument(e)) {
                ;(Q.controller[Symbol.dispose](), H())
                return
              }
              let t = Q?.controller ?? (0, k.l0)(G, $, e, H),
                r = Q?.retain()
              return (
                (W.current = t),
                (z.current = t),
                () => {
                  ;((W.current = null), (z.current = null), null != r ? r() : t[Symbol.dispose]())
                }
              )
            }),
            (P[12] = $),
            (P[13] = Z),
            (P[14] = J),
            (P[15] = H),
            (P[16] = Q),
            (P[17] = G),
            (P[18] = z),
            (P[19] = d))
          : (d = P[19]),
        P[20] !== $ || P[21] !== Q || P[22] !== G || P[23] !== z
          ? ((c = [$, Q, G, z]), (P[20] = $), (P[21] = Q), (P[22] = G), (P[23] = z), (P[24] = c))
          : (c = P[24]),
        (0, u.useEffect)(d, c),
        P[25] !== D.dashboardArtifactKey || P[26] !== D.embeddedFiles || P[27] !== D.pageSnapshot
          ? ((f = () => {
              W.current?.setPageInputs(D.embeddedFiles, D.pageSnapshot, D.dashboardArtifactKey)
            }),
            (p = [D.embeddedFiles, D.pageSnapshot, D.dashboardArtifactKey]),
            (P[25] = D.dashboardArtifactKey),
            (P[26] = D.embeddedFiles),
            (P[27] = D.pageSnapshot),
            (P[28] = f),
            (P[29] = p))
          : ((f = P[28]), (p = P[29])),
        (0, u.useLayoutEffect)(f, p),
        P[30] !== D.dashboardCreatorSnapshots
          ? ((m = () => {
              W.current?.setCreatorSnapshots(D.dashboardCreatorSnapshots)
            }),
            (g = [D.dashboardCreatorSnapshots]),
            (P[30] = D.dashboardCreatorSnapshots),
            (P[31] = m),
            (P[32] = g))
          : ((m = P[31]), (g = P[32])),
        (0, u.useLayoutEffect)(m, g))
      let el = D.registerToolRefresh
      P[33] !== D.dashboardArtifactKey
        ? ((b = s()(D.dashboardArtifactKey)), (P[33] = D.dashboardArtifactKey), (P[34] = b))
        : (b = P[34])
      let eo = !b
      ;(P[35] !== er ||
      P[36] !== eo ||
      P[37] !== $ ||
      P[38] !== D.dashboardPageId ||
      P[39] !== X ||
      P[40] !== N ||
      P[41] !== en ||
      P[42] !== F ||
      P[43] !== el ||
      P[44] !== et ||
      P[45] !== K ||
      P[46] !== G
        ? ((v = () => {
            W.current?.setExternalResourcesAllowed(N)
            let e = window.document,
              t = () => {
                let t =
                  F && null != W.current && (null != D.dashboardPageId || null != K) && "visible" === e.visibilityState
                W.current?.setActive(t)
                let r = !X && !G.get(k.mw, $),
                  n = en && null != G.get(k.pg, $),
                  a = t && (r || n) ? er : null
                ;(el?.(t && r && eo ? (W.current?.dashboardRefresh ?? null) : null),
                  et?.(
                    a,
                    r && eo && null != a && W.current?.refreshQuery != null
                      ? (e, t) => W.current?.refreshQuery?.(e, "host" === t)
                      : void 0,
                  ))
              }
            return (
              t(),
              e.addEventListener("visibilitychange", t),
              () => {
                ;(e.removeEventListener("visibilitychange", t), el?.(null), et?.(null))
              }
            )
          }),
          (y = [er, eo, $, D.dashboardPageId, X, N, en, F, el, et, K, G]),
          (P[35] = er),
          (P[36] = eo),
          (P[37] = $),
          (P[38] = D.dashboardPageId),
          (P[39] = X),
          (P[40] = N),
          (P[41] = en),
          (P[42] = F),
          (P[43] = el),
          (P[44] = et),
          (P[45] = K),
          (P[46] = G),
          (P[47] = v),
          (P[48] = y))
        : ((v = P[47]), (y = P[48])),
        (0, u.useEffect)(v, y),
        P[49] !== $ || P[50] !== K || P[51] !== G
          ? ((w = () => {
              if (null != K && null != W.current) return (0, j.X8)(G, $, K)
            }),
            (x = [$, K, G]),
            (P[49] = $),
            (P[50] = K),
            (P[51] = G),
            (P[52] = w),
            (P[53] = x))
          : ((w = P[52]), (x = P[53])),
        (0, u.useEffect)(w, x),
        P[54] !== $ || P[55] !== Q || P[56] !== G
          ? ((A = () => (
              (Y.current = $),
              () => {
                ;((Y.current = null),
                  queueMicrotask(() => {
                    null == Q && Y.current !== $ && (0, k.sQ)(G, $)
                  }))
              }
            )),
            (S = [$, Q, G]),
            (P[54] = $),
            (P[55] = Q),
            (P[56] = G),
            (P[57] = A),
            (P[58] = S))
          : ((A = P[57]), (S = P[58])),
        (0, u.useEffect)(A, S))
      let es = "invalid" === D.parsed.state,
        ei = X || es
      return (
        P[59] !== ee?.handlesConnectorSetup ||
        P[60] !== ee?.inspectSource ||
        P[61] !== ee?.selectedQuery ||
        P[62] !== ee?.sourceTitle ||
        P[63] !== $ ||
        P[64] !== D.dashboardPageId ||
        P[65] !== X ||
        P[66] !== es ||
        P[67] !== F
          ? ((_ =
              null != D.dashboardPageId
                ? (0, n.jsx)(I, {
                    dataId: $,
                    isActive: F,
                    expired: X,
                    invalid: es,
                    selectedQuery: ee?.selectedQuery,
                    sourceTitle: ee?.sourceTitle,
                    onInspectDashboardSource: ee?.inspectSource,
                    handlesConnectorSetup: ee?.handlesConnectorSetup,
                  })
                : null),
            (P[59] = ee?.handlesConnectorSetup),
            (P[60] = ee?.inspectSource),
            (P[61] = ee?.selectedQuery),
            (P[62] = ee?.sourceTitle),
            (P[63] = $),
            (P[64] = D.dashboardPageId),
            (P[65] = X),
            (P[66] = es),
            (P[67] = F),
            (P[68] = _))
          : (_ = P[68]),
        P[69] !== $ || P[70] !== D.dashboardPageId || P[71] !== en || P[72] !== F || P[73] !== ei
          ? ((q =
              null == D.dashboardPageId && F ? (0, n.jsx)(E, { dataId: $, hasPageInputs: en, unavailable: ei }) : null),
            (P[69] = $),
            (P[70] = D.dashboardPageId),
            (P[71] = en),
            (P[72] = F),
            (P[73] = ei),
            (P[74] = q))
          : (q = P[74]),
        P[75] !== $ || P[76] !== D || P[77] !== F || P[78] !== Q || P[79] !== ei
          ? ((R =
              F && null == Q && !ei && (0, k.m7)(D)
                ? (0, n.jsx)(T, { dataId: $, isDashboard: null != D.dashboardToolHostId })
                : null),
            (P[75] = $),
            (P[76] = D),
            (P[77] = F),
            (P[78] = Q),
            (P[79] = ei),
            (P[80] = R))
          : (R = P[80]),
        P[81] !== _ || P[82] !== q || P[83] !== R
          ? ((C = (0, n.jsxs)(n.Fragment, { children: [_, q, R] })), (P[81] = _), (P[82] = q), (P[83] = R), (P[84] = C))
          : (C = P[84]),
        C
      )
    }
    function E(e) {
      let t,
        r = (0, a.c)(10),
        { dataId: l, hasPageInputs: o, unavailable: s } = e,
        u = (0, i._U)(k.fn, l),
        h = null
      if (s) {
        let e
        ;(r[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(c.l, {
              variant: "callout",
              content: (0, n.jsx)("span", {
                className: "select-none",
                children: (0, n.jsx)(d.A, {
                  id: "codex.liveVisualization.dataUnavailable",
                  defaultMessage: "Live data is unavailable. Reload this window to reconnect",
                }),
              }),
            })),
            (r[0] = e))
          : (e = r[0]),
          (h = e))
      } else if (u.names.length > 0) {
        let e, t
        r[1] !== u.names || r[2] !== o
          ? ((e =
              o && u.names.length > 3
                ? (0, n.jsx)(d.A, {
                    id: "codex.dashboard.unavailableSourceCount",
                    defaultMessage: "{count, plural, one {# source} other {# sources}}",
                    values: { count: u.names.length },
                  })
                : u.names.join(", ")),
            (r[1] = u.names),
            (r[2] = o),
            (r[3] = e))
          : (e = r[3])
        let a = e
        ;(r[4] !== u.hasPreviousValue || r[5] !== o || r[6] !== a
          ? ((t = (0, n.jsx)(c.l, {
              variant: "callout",
              role: "status",
              content: (0, n.jsx)("span", {
                className: "select-none",
                children:
                  o && !u.hasPreviousValue
                    ? (0, n.jsx)(d.A, {
                        id: "codex.dashboard.sourcesNotLoaded",
                        defaultMessage: "Couldn't load {names}. Open Sources for details.",
                        values: { names: a },
                      })
                    : (0, n.jsx)(d.A, {
                        id: "codex.liveVisualization.sourcesUnavailable",
                        defaultMessage: "Updates unavailable for {names}; displayed values may be out of date",
                        values: { names: a },
                      }),
              }),
            })),
            (r[4] = u.hasPreviousValue),
            (r[5] = o),
            (r[6] = a),
            (r[7] = t))
          : (t = r[7]),
          (h = t))
      }
      return (
        r[8] !== h
          ? ((t =
              null == h
                ? null
                : (0, n.jsx)("div", {
                    className:
                      "pointer-events-auto absolute inset-x-2 top-2 z-40 mt-[var(--visualize-banner-inset,0px)]",
                    children: h,
                  })),
            (r[8] = h),
            (r[9] = t))
          : (t = r[9]),
        t
      )
    }
    function T(e) {
      let t,
        r,
        o,
        s,
        u = (0, a.c)(10),
        { dataId: c, isDashboard: h } = e,
        f = (0, i._U)(C.x, c)
      ;(u[0] !== h || u[1] !== f
        ? ((t =
            null != f &&
            (h
              ? (0, n.jsx)(
                  "span",
                  {
                    children: (0, n.jsx)(d.A, {
                      id: "codex.dashboard.pluginPermissionAnnouncement",
                      defaultMessage: "This dashboard is asking for permission to run plugin queries.",
                    }),
                  },
                  f.sheet.key,
                )
              : (0, n.jsx)(d.A, {
                  id: "liveVisualization.toolConsent.announcement",
                  defaultMessage: "{tool} needs permission to refresh this live panel",
                  values: { tool: f.toolName },
                }))),
          (u[0] = h),
          (u[1] = f),
          (u[2] = t))
        : (t = u[2]),
        u[3] !== t
          ? ((r = (0, n.jsx)("span", { role: "status", className: "sr-only", children: t })), (u[3] = t), (u[4] = r))
          : (r = u[4]))
      let p = f?.sheet
      return (
        u[5] !== p ? ((o = (0, n.jsx)(l.N, { mode: "wait", children: p })), (u[5] = p), (u[6] = o)) : (o = u[6]),
        u[7] !== r || u[8] !== o
          ? ((s = (0, n.jsxs)(n.Fragment, { children: [r, o] })), (u[7] = r), (u[8] = o), (u[9] = s))
          : (s = u[9]),
        s
      )
    }
  },
  VNwC(e, t, r) {
    var n = r("LMwm"),
      a = r("hAXn"),
      l = r("KUdL"),
      o = r.n(l),
      s = r("pZ3S"),
      i = r("KJ1J"),
      u = r("geS6"),
      d = r("kpIY"),
      c = r("ZRhf"),
      h = r("rzjV"),
      f = r("qFot")
    let p = "dashboard-query-consent-v3:",
      m = "allow"
    function g(e, t) {
      try {
        return (0, d.TB)(e + ":page-readers") === m || ("viewer" === t && (0, d.TB)(e) === m)
      } catch {
        return null
      }
    }
    r.d(
      t,
      {},
      {
        hasDashboardPreviewGrant: function (e, t) {
          let r = t.slice(0, t.lastIndexOf(":"))
          return (
            r.startsWith(p) &&
            /^[0-9a-f]{64}$/u.test(r.slice(p.length)) &&
            (0, h.Vk)(r, e) === t &&
            !0 === g(r, "viewer")
          )
        },
        lookupDashboardConsentGrant: function (e, t, r, l) {
          let { hostId: h, signal: b, keplerRefresh: v } = t,
            { tool: y, binding: w } = v ?? t,
            x = v ? (0, u.AM)(y) : r
          if (null == x || !e?.pageId || !e.accountId || !e.userId || !e.requestUserId || null == l) return null
          let A = JSON.stringify(
              [
                e.accountId,
                e.userId,
                e.requestUserId,
                e.pageId,
                h,
                x.resourceUri,
                y.name,
                y._meta?.link_id ?? null,
                l,
                (0, f.EL)(y),
                w.arguments,
                ...((0, i.zo)(y) ? [] : [y.annotations?.destructiveHint ?? null, y.annotations?.openWorldHint ?? null]),
              ],
              (e, t) => (s.Gv(t) ? Object.fromEntries(o()(Object.entries(t), ([e]) => e)) : t),
            ),
            k = p + (0, a.My)((0, n.sc)(new TextEncoder().encode(A))),
            I = k + ":page-readers",
            S = g(k, e.audience)
          if (null == S) return null
          function _(e, t) {
            b.throwIfAborted()
            try {
              ;(0, d.jx)(e, t)
            } catch {}
          }
          return {
            key: k,
            approved: S,
            rememberApproval: () => _("page-readers" === e.audience ? I : k, m),
            forget: () => {
              ;((0, c.KK)(k), _(I, void 0), _(k, void 0))
            },
          }
        },
      },
    )
  },
  mCdG(e, t, r) {
    var n = r("PgGO")
    let a = (0, r("H5Qk").YK)({
      automaticRefreshUnavailable: {
        id: "codex.dashboard.sourceAutomaticRefreshUnavailable",
        defaultMessage: "This source can't refresh automatically",
      },
      refreshRequired: { id: "codex.dashboard.sourceRefreshRequired", defaultMessage: "Refresh to load your results." },
      sheetFormulaResultUnavailable: {
        id: "codex.dashboard.sheetFormulaResultUnavailable",
        defaultMessage: "This range contains a formula without a saved result.",
      },
      sheetResultTooLarge: {
        id: "codex.dashboard.sheetResultExceedsLimit",
        defaultMessage: "This worksheet result exceeds {limitKiB, number} KiB. Select a smaller range.",
      },
      toolUnavailable: {
        id: "codex.dashboard.sourceToolUnavailable",
        defaultMessage: "This connector tool is unavailable to your account.",
      },
      connectorReconnectRequired: {
        id: "codex.dashboard.connectorReconnectRequired",
        defaultMessage: "Reconnect your account in Plugins, then refresh this query",
      },
      connectorPermissionMissing: {
        id: "codex.dashboard.connectorPermissionMissing",
        defaultMessage: "This query needs additional permissions. Review your connection in Plugins.",
      },
      connectorCatalogUnavailable: {
        id: "codex.dashboard.connectorCatalogUnavailable",
        defaultMessage: "Couldn't load your connector actions. Try refreshing the dashboard again.",
      },
      hostPermissionsUnavailable: {
        id: "codex.dashboard.hostPermissionsUnavailable",
        defaultMessage: "This app version can't verify connector permissions for dashboards",
      },
      workspacePolicyUnsupported: {
        id: "codex.dashboard.workspacePolicyUnsupported",
        defaultMessage:
          "This app version can\u2019t verify your workspace\u2019s connector policy. {surface, select, browser {Reload the page to get the latest version.} other {Update the app and reopen the dashboard.}}",
      },
      workspacePolicyBlocked: {
        id: "codex.dashboard.workspacePolicyBlocked",
        defaultMessage:
          "Your workspace blocks {action} in dashboards. Ask a workspace admin to check its connector permissions.",
      },
      workspaceApprovalRequired: {
        id: "codex.dashboard.workspaceApprovalRequired",
        defaultMessage:
          "Your workspace requires additional approval for {action} because it may write data. Ask a workspace admin to check its approval policy.",
      },
      readOnlyActionRequired: {
        id: "codex.dashboard.readOnlyActionRequired",
        defaultMessage: "Browser dashboards require a read-only connector action",
      },
      connectorActionDisabled: {
        id: "codex.dashboard.connectorActionDisabled",
        defaultMessage: "Your connector settings disable {action}. Check its permissions before refreshing.",
      },
      perCallApprovalRequired: {
        id: "codex.dashboard.perCallApprovalRequired",
        defaultMessage:
          "Your connector requires a separate approval for {action} that the dashboard cannot provide. Check the action in connector settings.",
      },
      queryFailed: {
        id: "codex.dashboard.queryResultsMissingForAction",
        defaultMessage:
          "Space couldn\u2019t get a result from {action}. Check your connector access and the query arguments.",
      },
      textResult: {
        id: "codex.dashboard.sourceReturnedText",
        defaultMessage: "This source returned text. Chart data requires JSON.",
      },
      submissionNeedsRecovery: {
        id: "codex.dashboard.submissionNeedsRecovery",
        defaultMessage: "Check this submission in Kepler before starting another query",
      },
      permissionNotGranted: {
        id: "codex.dashboard.sourcePermissionNotGranted",
        defaultMessage: "Permission to run this query wasn't granted. Choose Refresh for me to review it.",
      },
    })
    r.d(
      t,
      {},
      {
        E: function (e, { reason: t, retrieving: r, providerCode: n }) {
          return "object" == typeof t && "requestFailed" === t.type
            ? e.formatMessage(
                {
                  id: "codex.dashboard.previousRequestFailure",
                  defaultMessage:
                    "{stage, select, policy {Space couldn\u2019t load the workspace connector policy} preparation {Space couldn\u2019t start the connector request} retrieval {Space couldn\u2019t retrieve the query results} other {The connector request failed}}{hasCode, select, yes { ({code})} other {}}.{problem, select, invalidRequest { The request was invalid.} invalidResponse { The response was unreadable.} connection { The connection failed.} access { Access was denied.} notFound { The requested resource was unavailable.} rateLimit { The request was rate limited.} timeout { The request timed out.} service { The service returned an error.} other {}}",
                },
                { ...t, hasCode: t.code ? "yes" : "no", code: t.code ?? "" },
              )
            : "queryFailed" === t
              ? e.formatMessage(
                  {
                    id: "codex.dashboard.previousQueryFailure",
                    defaultMessage:
                      "{retrieving, select, yes {The connector didn\u2019t return results for the submitted query} other {The connector didn\u2019t return a query result}}{hasCode, select, yes { ({code})} other {}}.",
                  },
                  { retrieving: r ? "yes" : "no", hasCode: n ? "yes" : "no", code: n ?? "" },
                )
              : e.formatMessage(
                  {
                    id: "codex.dashboard.previousSourceFailure",
                    defaultMessage:
                      "{reason, select, resultTooLarge {The result exceeded the size limit.} sheetResultTooLarge {The worksheet exceeded the size limit.} sheetFormulaResultUnavailable {The range contained a formula without a saved result.} textResult {The connector returned text instead of chart data.} submissionNeedsRecovery {Kepler couldn\u2019t confirm the submission.} connectorCatalogUnavailable {Space couldn\u2019t load the connector catalog.} hostPermissionsUnavailable {Space couldn\u2019t check connector permissions.} toolUnavailable {The connector tool was unavailable.} connectorReconnectRequired {The connector needed to be reconnected.} other {The connector\u2019s access or approval policy prevented the refresh.}}",
                  },
                  { reason: "string" == typeof t ? t : t.type },
                )
        },
        K: function (e, t, { action: r, providerMessage: l }) {
          if ("queryFailed" === t && null != l) return l
          if ("string" == typeof t)
            return e.formatMessage(a[t], { action: r, limitKiB: n.Mb / 1024, surface: "electron" })
          if ("requestFailed" === t.type) {
            let r = { hasCode: t.code ? "yes" : "no", code: t.code ?? "" }
            return "policy" === t.stage
              ? e.formatMessage(
                  {
                    id: "codex.dashboard.workspacePolicyLoadFailed",
                    defaultMessage:
                      "Space couldn\u2019t load your workspace\u2019s connector policy{hasCode, select, yes { ({code})} other {}}. Refresh the dashboard to try again.",
                  },
                  r,
                )
              : e.formatMessage(
                  {
                    id: "codex.dashboard.sourceRequestFailure",
                    defaultMessage:
                      "{stage, select, preparation {Space couldn\u2019t start the connector request} retrieval {Space couldn\u2019t retrieve the query results} other {The connector request failed}}{hasCode, select, yes { ({code})} other {}}. {problem, select, invalidRequest {Check the tool and its arguments in Sources.} invalidResponse {The response was unreadable. Check that the tool returns JSON rows.} connection {Check your network connection before refreshing.} access {Check your account\u2019s access to the connector and the data.} notFound {Verify that the tool and the requested data are still available.} rateLimit {Too many requests. Wait before refreshing.} timeout {The request timed out. Check the original run before retrying.} service {The service encountered an error. Try again later.} preparation {Review the source and its connector permissions, then refresh.} other {Check the query in the connector before retrying.}}",
                  },
                  {
                    stage: t.stage,
                    ...r,
                    problem: "preparation" === t.stage && "unknown" === t.problem ? "preparation" : t.problem,
                  },
                )
          }
          return e.formatMessage(
            {
              id: "codex.dashboard.sourceResultTooLarge",
              defaultMessage:
                "The result exceeds the {limit, number} KiB limit. Reduce the rows or columns returned by the query, then refresh.",
            },
            { limit: t.maxBytes / 1024 },
          )
        },
      },
    )
  },
  BGPZ(e, t, r) {
    let n = new (r("VpTR").q)({
      max: 32,
      ttlAutopurge: !0,
      dispose(e) {
        ;(e.owner.removeEventListener("abort", e.forget), e.release?.())
      },
    })
    r.d(
      t,
      {},
      {
        l: function (e, t) {
          let r = e.resultOwner?.signal ?? e.signal
          if (!e.signal.aborted && !r.aborted) {
            for (let e of n.values())
              if (e.owner === r && (null == t || (e.name === t.name && e.artifact === t.artifact))) return e
          }
        },
        t: function ({ admission: e, ...t }, r, a) {
          let { key: l } = t,
            o = e.resultOwner?.signal ?? e.signal
          o.throwIfAborted()
          let s = {
            ...t,
            owner: o,
            response: r(o),
            isCurrent: () => n.peek(l) === s,
            forget() {
              s.isCurrent() && n.delete(l)
            },
            release: e.resultOwner?.retain() ?? e.retainOwner?.(),
          }
          return (n.set(l, s, { ttl: a + 6e4 }), o.addEventListener("abort", s.forget, { once: !0 }), s)
        },
      },
    )
  },
  h5V8(e, t, r) {
    r.d(t, { mB: () => E, UK: () => P, i4: () => T, el: () => l.el })
    var n = r("Nwo4"),
      a = r("NlUQ"),
      l = r("Dsqi")
    let o = new Set(["get_query_results", "execute_sql_readonly", "run_query"])
    function s(e) {
      return "connector_7c3f2c8cdbf64bb0b183ff52f527a06e" === e
    }
    function i(e) {
      let t = (0, l.Ik)(e)
      return "boolean" == typeof t?.jobComplete ? t : (0, l.Ik)(t?.result)
    }
    function u(e) {
      let { jobComplete: t, rows: r, totalRows: n, pageToken: a } = e
      if (!0 === t && (Array.isArray(r) || "0" === n) && (null == a || ("string" == typeof a && !(a.length > 4096))))
        return { body: e, rows: Array.isArray(r) ? r : [], next: "string" == typeof a && "" !== a ? a : void 0 }
    }
    function d(e, t) {
      return null == e.totalRows || e.totalRows === String(t)
    }
    let c = "connector_5969e7c99a7b47a5bd6b28863d6e3d3a",
      h = new Set([c, "connector_49f0d7c0f7b34a859f4a63d02d65f2ac"]),
      f = new Set(["run_query", "execute_sql_statement", "get_query_status", "fetch_query_results"]),
      p = new Map([
        ["PENDING", "running"],
        ["RUNNING", "running"],
        ["SUCCEEDED", "complete"],
        ["FAILED", "failed"],
        ["CANCELED", "failed"],
        ["CLOSED", "failed"],
      ]),
      m = new Set(["genie_ask", "genie_poll_response"]),
      g = new Map([
        ["in_progress", "running"],
        ["completed", "complete"],
        ["incomplete", "failed"],
        ["failed", "failed"],
        ["canceled", "failed"],
      ])
    function b(e) {
      return h.has(e)
    }
    function v(e) {
      return !0 === e.truncated || (0, l.Ik)(e.manifest)?.truncated === !0
    }
    function y(e, t, r, n = v(e)) {
      if (n && t !== r) return !1
      let a = (0, l.Ik)(e.manifest)?.total_row_count,
        o = null != r && "number" == typeof a ? Math.min(r, a) : a
      return (null == r || t <= r) && (null == o || o === t)
    }
    function w(e) {
      let t = (0, l.Ik)(e?.status)?.state
      return "string" == typeof t ? p.get(t) : void 0
    }
    function x(e, t, r) {
      let n = (0, l.Ik)(e.result) ?? {},
        a = (0, l.Ik)(e.manifest),
        o = e.next_chunk_index ?? n.next_chunk_index,
        s = (0, l.RN)(o),
        i = a?.total_chunk_count
      if (
        !("complete" !== w(e) || (null == r && v(e))) &&
        (Array.isArray(n.data_array) || a?.total_row_count === 0) &&
        (null == n.chunk_index || n.chunk_index === t) &&
        (null == o || s === t + 1) &&
        (null == n.next_chunk_index || n.next_chunk_index === s) &&
        ("number" != typeof i || !(i > t + 1) || null != s) &&
        (null == n.next_chunk_internal_link || null != s)
      )
        return { body: e, rows: Array.isArray(n.data_array) ? n.data_array : [], next: s }
    }
    function A(e) {
      return Array.isArray(e?.query_items)
        ? [
            ...new Set(
              e.query_items.flatMap((e) => {
                let t = (0, l.qp)((0, l.Ik)(e)?.item_id)
                return null == t ? [] : [t]
              }),
            ),
          ]
        : []
    }
    var k = r("ASxG")
    let I = new Set(["execute_sql_statement", "get_sql_statement", "get_sql_statement_result_chunk"]),
      S = "333334",
      _ = "090001",
      q = k.aig().int().nonnegative().optional(),
      R = k.Ikc({ numRows: q, partitionInfo: k.YOg(k.Ikc({ rowCount: q })).optional() })
    function j(e) {
      return "connector_69f111749130819091fd8c008199d149" === e
    }
    function M(e) {
      let t = R.safeParse(e.result_set_metadata ?? {}).data
      if (null == t || e.code !== _) return t
      if (!Array.isArray(e.data)) return
      let r = t.partitionInfo?.[0]?.rowCount
      if (
        (null == r || r === e.data.length) &&
        (!((t.partitionInfo?.length ?? 0) <= 1) || null == t.numRows || t.numRows === e.data.length)
      )
        return t
    }
    let C = [
      {
        provider: "Kepler",
        matches: n.A,
        pagedActions: a.a6,
        read: (e, t, r, n, o) => (0, a.gY)(e, t, r, n, o) ?? { requestId: (0, l.qp)((0, l.Ik)(t)?.request_id) },
      },
      {
        provider: "BigQuery",
        matches: s,
        pagedActions: o,
        read: function ({ connectorId: e, actionName: t }, r, n, a = !1, c = !0) {
          var h
          if (!s(e) || !o.has(t)) return
          let f = i(r)
          if ("boolean" != typeof f?.jobComplete) return
          let p = (0, l.Ik)(f.jobReference),
            m = (0, l.qp)(p?.jobId),
            g = n ?? {},
            b = g.maxResults ?? g.max_results,
            v = "get_query_results" === t && (null != g.page_token || null != g.start_index)
          if (f.jobComplete) {
            if (!c || v || 0 === b) return { status: "complete", requestId: m }
            if (null == f.pageToken || "" === f.pageToken) {
              let e = Array.isArray(f.rows) ? f.rows.length : 0
              return { status: d(f, e) ? "complete" : "failed", requestId: m }
            }
            if (null == u(f)) return { status: "failed", requestId: m }
          }
          let y = g.projectId ?? g.project_id,
            w = "string" == typeof (h = p?.projectId ?? y) && /^[A-Za-z0-9_:.-]{1,128}$/u.test(h) ? h : void 0,
            x = p?.location ?? f.location,
            A = (0, l.qp)(x ?? g.location),
            k = (0, l.Ik)(g.formatOptions ?? g.format_options)?.useInt64Timestamp,
            I =
              null != m &&
              null != w &&
              (null == x || null != A) &&
              (0, l.N_)(y, w) &&
              (0, l.N_)(g.job_id, m) &&
              (null == g.location ||
                ("string" == typeof g.location && g.location.toLowerCase() === A?.toLowerCase())) &&
              !v
          return {
            status: f.jobComplete && !I ? "failed" : "running",
            firstPageReady: f.jobComplete && I,
            requestId: m,
            continuation: I
              ? {
                  kind: "bigquery",
                  jobId: m,
                  projectId: w,
                  location: A,
                  useInt64Timestamp: "boolean" == typeof k ? k : void 0,
                  pageSize: 0 === b ? 0 : Math.min(100, (0, l.RN)(b) ?? 100),
                  wrapped: (0, l.Ik)(r)?.result === f,
                }
              : void 0,
          }
        },
      },
      {
        provider: "Databricks",
        matches: b,
        pagedActions: f,
        read: function ({ connectorId: e, actionName: t }, r, n, a = !1, o = !0) {
          if (!b(e)) return
          let s = (0, l.Ik)(r),
            i = n ?? {}
          if (f.has(t)) {
            let e = w(s),
              r = (0, l.qp)(s?.statement_id),
              n = o && ("execute_sql_statement" === t || "run_query" === t) ? (0, l.RN)(i.row_limit) : void 0,
              a = null != n && n <= 1e4 ? n : void 0,
              u =
                null != r && (0, l.N_)(i.statement_id, r) && null == i.chunk_index
                  ? { kind: "databricks-sql", statementId: r, rowLimit: a }
                  : void 0
            if (o && "complete" === e && null != s && null == i.chunk_index) {
              let e = x(s, 0, a)
              if (null == e || (null == e.next && !y(s, e.rows.length, a)) || (null != e.next && null == u))
                return { status: "failed", requestId: r }
              if (null != e.next) return { status: "running", requestId: r, continuation: u, firstPageReady: !0 }
            }
            return { status: e, requestId: null == e ? void 0 : r, continuation: "running" === e ? u : void 0 }
          }
          if (e === c && m.has(t)) {
            let e = "string" == typeof s?.status ? g.get(s.status) : void 0,
              t = (0, l.qp)(s?.conversation_id),
              r = (0, l.qp)(s?.response_id),
              n = A(s),
              a = "complete" === e && !Array.isArray(s?.rows) && n.length > 0,
              o = "running" === e || a
            return {
              status: o ? "running" : e,
              requestId: null == e ? void 0 : r,
              continuation:
                o && null != t && null != r && (0, l.N_)(i.conversation_id, t) && (0, l.N_)(i.response_id, r)
                  ? {
                      kind: "databricks-genie",
                      conversationId: t,
                      responseId: r,
                      resultItemId: 1 === n.length ? n[0] : void 0,
                    }
                  : void 0,
            }
          }
        },
      },
      {
        provider: "Snowflake",
        matches: j,
        pagedActions: I,
        read: function ({ connectorId: e, actionName: t }, r, n, a = !1, o = !0) {
          if (!j(e) || !I.has(t)) return
          let s = (0, l.Ik)(r),
            i = (0, l.qp)(s?.statement_handle),
            u = s?.code === S
          if ((!u && !o) || null == s || "get_sql_statement_result_chunk" === t || n?.chunk_index != null)
            return { status: u ? "running" : "complete", requestId: i }
          let d = M(s)
          if (null == d) return { status: "failed", requestId: i }
          let c = (d.partitionInfo?.length ?? 0) > 1 && !u
          return u || c
            ? null == i || !(0, l.N_)(n?.statement_handle, i) || (c && s.code !== _)
              ? { status: "failed", requestId: i }
              : {
                  status: "running",
                  requestId: i,
                  firstPageReady: c,
                  continuation: { kind: "snowflake", statementHandle: i },
                }
            : { status: "complete", requestId: i }
        },
      },
    ]
    function P(e) {
      return C.some(({ matches: t, pagedActions: r }) => t(e.connectorId) && r.has(e.actionName))
    }
    function E(e, t, r, n, a = !1, o = !0) {
      var s
      let i,
        u = C.find(({ matches: t }) => t(e.connectorId)),
        d =
          u?.provider ??
          ((i = "string" == typeof (s = r) ? s.trim() : "") && i.length <= 128 && !/\p{Cc}/u.test(i) ? i : void 0)
      if (null == d) return
      let c = u?.read(e, t, n, a, o) ?? {},
        h = c.status ?? "complete",
        f = c.requestId,
        p = c.value ?? { type: "json", value: t }
      return {
        type: "dashboard-tool-result",
        displayMessage: "failed" === h ? (0, l.N5)(p.value) : void 0,
        status: h,
        submissionRecovery: c.submissionRecovery,
        source: null == f ? { provider: d } : { provider: d, requestId: f },
        value: p,
        acceptedExecution: c.acceptedExecution,
        continuation: c.continuation,
        firstPageReady: c.firstPageReady,
      }
    }
    function T(e, t, r = l.tq, n) {
      switch (e.kind) {
        case "bigquery":
          return (async function (
            { jobId: e, projectId: t, location: r, useInt64Timestamp: n, pageSize: a, wrapped: o },
            s,
            c,
            h,
          ) {
            let f = (l) =>
                s("get_query_results", {
                  job_id: e,
                  project_id: t,
                  ...(null == r ? {} : { location: r }),
                  ...(null == n ? {} : { format_options: { useInt64Timestamp: n } }),
                  max_results: a,
                  timeout_ms: 1,
                  ...(null == l ? {} : { page_token: l }),
                }),
              p = i(void 0 === h ? await f() : h)
            if (null == p || !v(p)) return { state: "failed", message: "BigQuery returned an invalid job result." }
            if (!1 === p.jobComplete) return { state: "running" }
            if (0 === a && !0 === p.jobComplete) return (0, l.Mo)(o ? { result: p } : p)
            let m = u(p)
            if (null == m)
              return (0, l.eQ)(
                (0, l.Ik)(Array.isArray(p.errors) ? p.errors[0] : void 0) ?? p,
                "BigQuery did not return completed rows.",
              )
            let g = await (0, l.ft)(
              m,
              async (e) => {
                let t = i(await f(e))
                return null != t && v(t) ? u(t) : void 0
              },
              c,
            )
            if ("state" in g) return g
            if (!d(p, g.rows.length) || !d(g.last, g.rows.length)) return (0, l.wK)()
            let b = { ...p, rows: g.rows }
            return (
              delete b.pageToken,
              null != b.pageRowCount && (b.pageRowCount = String(g.rows.length)),
              (0, l.Mo)(o ? { result: b } : b, c.maxBytes)
            )
            function v(n) {
              let a = (0, l.Ik)(n.jobReference),
                o = a?.location ?? n.location
              return (
                (0, l.N_)(a?.jobId, e) &&
                (0, l.N_)(a?.projectId, t) &&
                (null == r || (0, l.N_)("string" == typeof o ? o.toLowerCase() : o, r.toLowerCase()))
              )
            }
          })(e, t, r, n)
        case "databricks-sql":
        case "databricks-genie":
          return "databricks-genie" === e.kind
            ? (async function (e, t) {
                let r = { conversation_id: e.conversationId, response_id: e.responseId },
                  n = await t("genie_poll_response", r),
                  a = (0, l.Ik)(n)
                if (
                  null == a ||
                  !(0, l.N_)(a.conversation_id, r.conversation_id) ||
                  !(0, l.N_)(a.response_id, r.response_id)
                )
                  return { state: "failed", message: "Genie returned an invalid response." }
                let o = A(a)
                if ("in_progress" === a.status)
                  return {
                    state: "running",
                    continuation:
                      o.length > 0 && (1 !== o.length || o[0] !== e.resultItemId)
                        ? { ...e, resultItemId: 1 === o.length ? o[0] : void 0 }
                        : void 0,
                  }
                if ("completed" !== a.status) return (0, l.eQ)(a, "Genie did not complete the request.")
                let s = o[0] ?? e.resultItemId
                if (null == s || o.length > 1) return (0, l.eQ)(a, "Use a Genie question that returns one SQL result.")
                let i = await t("genie_get_query_result", { ...r, item_id: s }),
                  u = (0, l.Ik)(i)
                return Array.isArray(u?.rows) && u?.truncated !== !0 ? (0, l.Mo)(i) : (0, l.wK)()
              })(e, t)
            : (async function ({ statementId: e, rowLimit: t }, r, n, a) {
                let o = a ?? (await r("get_query_status", { statement_id: e })),
                  s = (0, l.Ik)(o)
                if (null == s || !(0, l.N_)(s.statement_id, e))
                  return { state: "failed", message: "Databricks returned an invalid statement result." }
                if ("running" === w(s)) return { state: "running" }
                let i = x(s, 0, t)
                if (null == i)
                  return "complete" === w(s) ? (0, l.wK)() : (0, l.eQ)(s, "Databricks did not return completed rows.")
                if (null == i.next) return y(s, i.rows.length, t) ? (0, l.Mo)(s, n.maxBytes) : (0, l.wK)()
                let u = v(s),
                  d = await (0, l.ft)(
                    i,
                    async (n) => {
                      let a = (0, l.Ik)(await r("fetch_query_results", { statement_id: e, chunk_index: n }))
                      if (null != a && (0, l.N_)(a.statement_id, e)) return ((u = u || v(a)), x(a, n, t))
                    },
                    n,
                  )
                if ("state" in d) return d
                if (!y(s, d.rows.length, t, u)) return (0, l.wK)()
                let c = Array.isArray(s.columns) ? s.columns : [],
                  h = d.rows.flatMap((e) =>
                    Array.isArray(e)
                      ? [
                          Object.fromEntries(
                            c.flatMap((t, r) => ("string" == typeof t && r < e.length ? [[t, e[r]]] : [])),
                          ),
                        ]
                      : [],
                  ),
                  f = {
                    ...(0, l.Ik)(s.result),
                    data_array: d.rows,
                    row_count: d.rows.length,
                    next_chunk_index: null,
                    next_chunk_internal_link: null,
                  }
                return (0, l.Mo)(
                  { ...s, result: f, rows: h, results: h, row_count: h.length, next_chunk_index: null },
                  n.maxBytes,
                )
              })(e, t, r, n)
        case "kepler-saved":
        case "kepler-v1":
        case "kepler-spark":
        case "kepler-v2":
          return (0, a.JR)(e, t, r, n)
        case "snowflake":
          return (async function ({ statementHandle: e }, t, r, n) {
            let a = n ?? (await t("get_sql_statement", { statement_handle: e })),
              o = (0, l.Ik)(a)
            if (null == o || !(0, l.N_)(o.statement_handle, e))
              return { state: "failed", message: "Snowflake returned an invalid statement result." }
            if (o.code === S) return { state: "running" }
            if (o.code !== _ || !Array.isArray(o.data)) return (0, l.eQ)(a, "Snowflake did not return completed rows.")
            let s = M(o)
            if (null == s) return (0, l.wK)()
            let i = s.partitionInfo?.length ?? 1
            if (i <= 1) return (0, l.Mo)(o, r.maxBytes)
            let u = await (0, l.ft)(
              { body: o, rows: o.data, next: 1 },
              async (r) => {
                let n = (0, l.Ik)(await t("get_sql_statement_result_chunk", { statement_handle: e, chunk_index: r })),
                  a = s.partitionInfo?.[r]?.rowCount
                if (
                  null != n &&
                  (0, l.N_)(n.statement_handle, e) &&
                  (null == n.code || n.code === _) &&
                  Array.isArray(n.data) &&
                  (null == a || a === n.data.length)
                )
                  return { body: n, rows: n.data, next: r + 1 < i ? r + 1 : void 0 }
              },
              r,
            )
            if ("state" in u) return u
            if (null != s.numRows && s.numRows !== u.rows.length) return (0, l.wK)()
            let d = Array.isArray(o.columns) ? o.columns.map((e) => (0, l.Ik)(e)?.name) : []
            return (0, l.Mo)(
              {
                ...o,
                data: u.rows,
                rows: u.rows.flatMap((e) => {
                  if (!Array.isArray(e)) return null == (0, l.Ik)(e) ? [] : [e]
                  let t = Object.fromEntries(
                    d.flatMap((t, r) => ("string" == typeof t && r < e.length ? [[t, e[r]]] : [])),
                  )
                  return [Object.keys(t).length > 0 ? t : { values: e }]
                }),
              },
              r.maxBytes,
            )
          })(e, t, r, n)
      }
    }
  },
  NIgv(e, t, r) {
    r.d(
      t,
      {},
      {
        t: function (e, t, { partial: r = !1 } = {}) {
          let n = document.createElement("template")
          n.innerHTML = e
          let a = n.content
          if (null == a.querySelector("experimental-dash-tabs, dash-tabs, [role=tablist]")) return
          let l = Array.from(
              a.querySelectorAll(
                "experimental-dash-block[sources]:is([data-view],[data-views]), dash-block[sources]:is([data-view],[data-views]), [data-dashboard-block][sources]:is([data-view],[data-views])",
              ),
            ),
            o = new Set(),
            s = new Set(),
            i = new Set(),
            u = new Set()
          for (let e of l) {
            let r = (e.dataset.views ?? e.dataset.view ?? "").split(/\s+/).filter(Boolean)
            if (0 === r.length) continue
            if (e.parentElement?.closest("[hidden]") != null) return
            let n = e.hasAttribute("hidden")
            for (let e of r) (n ? s : o).add(e)
            for (let r of e.getAttribute("sources")?.split(/\s+/) ?? [])
              Object.hasOwn(t, r) && (i.add(r), n || u.add(r))
          }
          if (0 === o.size && s.size > 0)
            for (let e of a.querySelectorAll(
              ':is(experimental-dash-block, dash-block, [data-dashboard-block], [role=tabpanel], section):is([data-view],[data-views]):not([sources]), :is(experimental-dash-tabs, dash-tabs, [role=tablist]) [role=tab][aria-selected="true"]',
            )) {
              if (null != e.closest("[hidden]")) continue
              let t = e.dataset.views ?? e.dataset.view ?? (e.matches("[role=tab]") ? e.getAttribute("value") : null)
              for (let e of t?.split(/\s+/).filter(Boolean) ?? []) o.add(e)
            }
          if (!(1 !== o.size || 0 === s.size || [...o].some((e) => s.has(e))))
            return Object.keys(t).filter((e) => (r ? t[e]?.type === "tool" && u.has(e) : !i.has(e) || u.has(e)))
        },
      },
    )
  },
  AUaN(e, t, r) {
    var n = r("yI91"),
      a = r("mSKC")
    let l = new WeakMap()
    function o(e) {
      return {
        name: e.name,
        state: e.state,
        revision: e.revision,
        dispatchedAt: "pending" === e.state && e.execution?.settledAt == null ? e.execution?.dispatchedAt : void 0,
        value: e.value,
      }
    }
    r.d(
      t,
      {},
      {
        Ip: o,
        X8: function (e, t, r) {
          let s = null,
            i = new Map(),
            u = !1,
            d = !1,
            c = !1,
            h = e.watch(({ get: e }) => {
              let h = e(a.pg, t),
                f = l.get(r)
              if (null != f) {
                l.delete(r)
                let e = Object.entries(h ?? {}).filter(([, e]) => f.rows.has(e))
                e.length === f.count ? (s = Object.fromEntries(e)) : (u = !0)
              }
              if (null == h) ((u = !0), i.clear())
              else
                for (let [e, t] of Object.entries(h))
                  if (s?.[e] !== t) {
                    let r = o(t),
                      n = r.value,
                      a = t.clear ? void 0 : i.get(e)
                    i.set(e, { ...r, clear: t.clear ?? a?.clear, value: s?.[e]?.value === n ? a?.value : n })
                  }
              ;((s = h),
                (async () => {
                  if (!d) {
                    d = !0
                    try {
                      for (; !c && (u || i.size > 0);) {
                        let e = [...i.values()].map((e) => {
                            let t = e.value
                            return {
                              name: e.name,
                              state: e.state,
                              revision: e.revision,
                              dispatchedAt: e.dispatchedAt,
                              ...(e.clear ? { clear: !0 } : {}),
                              value:
                                t?.type === "file"
                                  ? { type: t.type, name: t.name, mimeType: t.mimeType, base64: (0, n.i)(t.bytes) }
                                  : t,
                            }
                          }),
                          t = u
                        ;((u = !1),
                          i.clear(),
                          await r
                            .setAdditionalGlobals({
                              additionalGlobals: { visualizationData: { reset: t, updates: e } },
                            })
                            .catch(() => {}))
                      }
                    } finally {
                      d = !1
                    }
                  }
                })())
            })
          return () => {
            ;((c = !0), h(), i.clear())
          }
        },
        tg: function (e, t) {
          let r = t.filter((e) => "ready" === e.state && e.value?.type === "json")
          return 0 === r.length
            ? null
            : (l.set(e, { rows: new WeakSet(r), count: r.length }), { visualizationData: { updates: r.map(o) } })
        },
      },
    )
  },
  c41v(e, t, r) {
    let n = (0, r("AApV").createContext)(null)
    r.d(t, {}, { m: n })
  },
  mSKC(e, t, r) {
    var n = r("ZG9f"),
      a = r("SZCv"),
      l = r.n(a),
      o = r("YdA6"),
      s = r.n(o),
      i = r("VpTR"),
      u = r("fo2r"),
      d = r("meUz"),
      c = r("N2rm"),
      h = r("PgGO"),
      f = r("l00C"),
      p = r("rljs"),
      m = r("CfsC"),
      g = r("Biv6"),
      b = r("KJ1J"),
      v = r("S7fj"),
      y = r("SPnB"),
      w = r("CWeU"),
      x = r("wKT5"),
      A = r("rP0s"),
      k = r("geS6"),
      I = r("NRR1"),
      S = r("xS4d"),
      _ = r("GaA7"),
      q = r("OWtl")
    r("G5p6")
    var R = r("fEwQ"),
      j = r("VNwC"),
      M = r("ZRhf"),
      C = r("BGPZ"),
      P = r("a8X9"),
      E = r("NIgv"),
      T = r("ye5w"),
      D = r("Dsqi"),
      O = r("eQls")
    let N = new i.q({ max: 64 }),
      F = (0, u.bD)(q.u, (e) => null),
      U = (0, u.bD)(q.u, (e) => !1),
      z = (0, u.i1)(
        q.u,
        (e, { get: t }) => {
          let r = Object.values(t(F, e) ?? {}).filter(({ state: e }) => "unavailable" === e || "stopped" === e)
          return { names: r.map(({ name: e }) => e), hasPreviousValue: r.some(({ value: e }) => null != e) }
        },
        { isEqual: l() },
      )
    function K(e, t) {
      return null != e && Object.hasOwn(e.results, t) ? { type: "json", value: e.results[t] } : void 0
    }
    function V(e, t, r, n) {
      if ("file" === n.type) {
        let t = e.get(n.path.slice(2))
        return null == t || t.bytes.byteLength <= h.YN ? t : void 0
      }
      return "tool" === n.type ? K(t, r) : void 0
    }
    function L(e) {
      return void 0 === e ? "unavailable" : null == e ? "pending" : "ready"
    }
    function G(e) {
      return "ready" === e.state && Object.values(e.bindings).some((e) => "tool" === e.type)
    }
    function B(e) {
      return JSON.stringify([e.tool, e.arguments, "connector" in e ? e.connector : void 0, e.keplerRequestId])
    }
    function Q(e, t, r = !1) {
      if (null != t && e?.toolUri != null) {
        if ((0, k.AM)(t)?.resourceUri !== e.toolUri) return
      } else if (r) return
      return e?.current ? { ...e, current: !1 } : e
    }
    r.d(
      t,
      {},
      {
        fn: z,
        jC: function ({ state: e, toolFailure: t }) {
          return (
            "permissionNotGranted" !== t &&
            ("unavailable" === e || ("stopped" === e && null != t && "refreshRequired" !== t))
          )
        },
        kP: function (
          e,
          {
            files: t,
            dashboardArtifactKey: r,
            dashboardPreviewKey: n,
            dashboardCreatorSnapshots: a,
            dashboardKeplerRuns: l,
            dashboardPreloadOwner: o,
            dashboardPreload: s,
            dashboardPageId: i,
            pageSnapshot: u,
            getRequestedQueries: d,
            onDashboardConnectorRead: c,
            accountId: p,
            userId: m,
            requestUserId: g,
            registerToolRefresh: b,
            dashboardAdmission: y,
            dashboardVisit: w,
            dashboardInitialToolResolver: x,
          },
          A,
        ) {
          let k = (0, h.HO)(e, null != i || null != u || null != A ? "dashboard" : "artifact")
          if ("ready" === k.state && null != l)
            for (let [e, t] of Object.entries(l)) {
              let r = k.bindings[e]
              r?.type === "tool" && (r.keplerRequestId = t)
            }
          let I = G(k),
            S = I ? A : void 0
          return {
            accountId: p,
            userId: m,
            requestUserId: g,
            parsed: k,
            dashboardInitialDemand: I && null != i && "ready" === k.state ? (0, E.t)(k.fragment, k.bindings) : void 0,
            embeddedFiles: t,
            dashboardArtifactKey: r,
            dashboardPreviewKey: n,
            dashboardCreatorSnapshots: a,
            dashboardPreloadOwner: o,
            dashboardPreload: s,
            dashboardPageId: i,
            pageSnapshot: u,
            getRequestedQueries: null == S ? void 0 : d,
            onDashboardConnectorRead: c,
            dashboardToolHostId: S?.hostId,
            dashboardAdmission: y,
            dashboardVisit: w,
            dashboardInitialToolResolver: x,
            registerToolRefresh: null == S ? void 0 : b,
            source: void 0,
            client: null == S || (0, v.N)(S.hostId) ? void 0 : S.scope.get(f.u$, S.hostId),
          }
        },
        l0: function (e, t, a, o) {
          let i,
            u,
            h,
            q,
            E,
            z,
            $,
            Y,
            W,
            Z,
            J,
            { parsed: H, source: X, client: ee, dashboardToolHostId: et } = a,
            er = a.embeddedFiles,
            en = a.pageSnapshot,
            ea = new Set(),
            el = (r) => e.get(F, t)?.[r],
            eo = a.dashboardArtifactKey,
            es = new Map(),
            ei = new WeakMap()
          function eu(e, t) {
            let r = "ready" === H.state ? H.bindings[e] : void 0
            if (r?.type !== "tool" || null == r.keplerRequestId)
              return null != a.dashboardAdmission && null != t ? (0, M.WW)(a.dashboardAdmission, t, e) : void 0
          }
          function ed(e, t = es.get(e)) {
            null != t && (t.forget(), ec(e))
          }
          function ec(e) {
            ;(es.delete(e), ti({ name: e, state: "pending", clear: !0 }))
          }
          async function eh(e, t, r, n) {
            let l = await r.load()
            if (null == l) return
            let o = () =>
              (eo ?? a.dashboardPreviewKey) === t && l.current() && (0, j.hasDashboardPreviewGrant)(e, r.key)
            if (n.aborted || es.get(e) !== r || !o()) return
            let s = el(e)
            s?.dashboardTool == null || l.matchesTool(s.dashboardTool)
              ? s?.value !== l.result.value && (ei.set(l.result.value, o), tq(e, l.result))
              : ed(e, r)
          }
          let ef = !0 !== a.dashboardPreload,
            ep = null == a.dashboardPageId,
            em = null != a.dashboardInitialDemand,
            eg = new AbortController(),
            eb = new Set(),
            ev = new Set(),
            ey = new Set(),
            ew = new Map(),
            ex = new Map(),
            eA = null != et && (0, v.N)(et),
            ek = null != X || (null != et && !eA),
            eI = eA || null != ee,
            eS =
              null == a.embeddedFiles &&
              "ready" === H.state &&
              Object.values(H.bindings).some((e) => "image" === e.type),
            e_ = new AbortController(),
            { signal: eq } = e_,
            eR = new Map(),
            ej = !1,
            eM = (0, R.o)(8),
            eC = (0, R.o)(3),
            eP = a.getRequestedQueries?.() ?? new Map(),
            eE = (e) => eP.get(e)?.state === "running",
            eT = new Set(),
            eD = new Map(),
            eO = !1,
            eN = (e) => {
              eD.delete(e) && 0 === eD.size && q?.resolve(void 0)
            },
            eF = ee?.hostId ?? X?.hostId ?? et ?? "local",
            eU = _.appServices?.liveVisualizationData,
            ez = [],
            eK = new Map(),
            eV = new Set()
          a.dashboardPreload
            ? (z = new Set())
            : null != a.dashboardInitialDemand && (z = new Set(a.dashboardInitialDemand))
          let eL = !1,
            eG = (e) => null == z || z.has(e),
            eB = (e) => eL && ep && $?.has(e) === !0,
            eQ = !1,
            e$ = !1,
            eY = "ready",
            eW = eA,
            eZ = !1,
            eJ = !1,
            eH = 0,
            eX = new Map(),
            e0 = () => a.dashboardVisit?.get(a.dashboardAdmission, eo),
            e1 = (e) => e0()?.queries.get(e) ?? eq,
            e2 = () => eL && e$,
            e6 = () => e2() && eW,
            e5 = () => (null == Z && (Z = (0, d.udX)()), Z.promise),
            e3 = () => {
              eH++
              let e = Z
              ;((Z = void 0), e?.resolve(void 0))
            },
            e4 = () => {
              for (let e of ((eL = !1), e_.abort(), e3(), W?.(), (W = void 0), eK.values())) clearTimeout(e)
              ;(eK.clear(), ex.clear(), ew.clear(), eg.abort(), u?.(), ez.splice(0).forEach((e) => e()))
            },
            e8 = () => {
              ;(e4(), e.set(U, t, !0))
            },
            e7 = () => {
              eq.aborted || (e8(), e.set(F, t, null))
            },
            e9 = () => {
              eJ || eZ || ((eZ = !0), e7(), e.set(F, t, null), o())
            },
            te =
              null != a.dashboardPageId || null != en || (null != et && eI)
                ? { id: e.get(I.jv), generation: e.get(w.EE) }
                : void 0,
            tt = (e) => null == te || (e(I.jv) === te.id && e(w.EE) === te.generation),
            tr = (e) => {
              let t = a.dashboardAdmission?.accountUserId
              return null == t || null == e || t === e
            },
            tn = () =>
              tt(e.get) &&
              e.get(y.chatGptAuthenticatedAccountId$) === a.accountId &&
              (null == a.dashboardAdmission || (!a.dashboardAdmission.signal.aborted && tr(e.get(y.Kw)))) &&
              e.get(y.chatGptAuthenticatedUserId$) === a.userId &&
              e.get(y.o8) === a.requestUserId &&
              (!ek || e.get(f.u$, eF) === ee),
            ta = () =>
              tn() &&
              (!(eS || null != a.embeddedFiles) ||
                ("chatgpt" === e.get(y.PO).authMethod && !0 === e.get(y.PO).hasChatGptToken)),
            tl = () => {
              if ((eq.throwIfAborted(), !ta())) throw (e9(), Error("Live visualization identity changed"))
            },
            to = async (e) => {
              for (tl(); !e2() || (e && !eW);) (await e5(), tl())
            },
            ts = (e) => {
              ;(ea.delete(e), clearTimeout(eK.get(e)), eK.delete(e))
            },
            ti = (r, n) => {
              if (!eq.aborted) {
                if (!ta()) return void e9()
                if ("unavailable" === r.state && eR.get(r.name)?.preload != null && !eG(r.name) && null == el(r.name))
                  return void ew.set(r.name, r)
                ;(ew.delete(r.name),
                  (null != r.value || r.clear || (0, O.jb)(r.toolFailure)) && ts(r.name),
                  e.set(F, t, (e) => {
                    let t = e?.[r.name],
                      a = r.dashboardTool ?? (null == n ? void 0 : eR.get(r.name)?.preload?.tool),
                      l = !0 === r.clear || (null != et && (0, O.jb)(r.toolFailure)),
                      o = l ? void 0 : t,
                      s = null == r.value ? o : void 0,
                      i = eR.get(r.name),
                      u = (function (e, t, r, n) {
                        let a = e.execution ?? r?.execution ?? t?.execution
                        if (n) {
                          null != r && (r.execution = void 0)
                          return
                        }
                        if (
                          null == a ||
                          null == r ||
                          r.execution !== a ||
                          null != a.settledAt ||
                          e.restoring ||
                          ("ready" !== e.state &&
                            "unavailable" !== e.state &&
                            "stopped" !== e.state &&
                            !0 !== e.pendingReceipt)
                        )
                          return a
                        let l = Date.now(),
                          o = null == a.dispatchedAt ? void 0 : Math.max(0, l - a.dispatchedAt)
                        return (
                          (r.execution = { ...a, settledAt: l, durationMs: o, lastDurationMs: o ?? a.lastDurationMs }),
                          r.execution
                        )
                      })(r, t, i, l && (0, O.jb)(r.toolFailure)),
                      d = l && "sheetFormulaResultUnavailable" !== r.toolFailure ? K(en, r.name) : void 0
                    return {
                      ...e,
                      [r.name]: {
                        ...r,
                        execution: u,
                        ...("unavailable" === r.state && eR.get(r.name)?.shared
                          ? { sharedRefresh: !0, toolErrorMessage: void 0 }
                          : {}),
                        revision: (t?.revision ?? 0) + 1,
                        ...(null == et
                          ? {}
                          : {
                              clear: l || void 0,
                              lastFailure:
                                r.lastFailure ?? Q(t?.lastFailure, a, l && "refreshRequired" !== r.toolFailure),
                              dashboardTool: a ?? (null != n ? o : s)?.dashboardTool,
                              firstReceivedAt: r.firstReceivedAt ?? (null == n ? s?.firstReceivedAt : void 0),
                            }),
                        value: r.value ?? s?.value ?? d,
                        succeededAt: n ?? s?.succeededAt,
                        refreshedByViewer: r.refreshedByViewer ?? s?.refreshedByViewer,
                        querySource: (null == r.value ? o : r)?.querySource,
                      },
                    }
                  }))
              }
            },
            tu = (r, n) => {
              e.set(F, t, (e) => {
                let t = e?.[r]
                return null == t && null == n
                  ? e
                  : {
                      ...e,
                      [r]: {
                        ...t,
                        name: r,
                        state: t?.state ?? "pending",
                        revision: (t?.revision ?? 0) + 1,
                        execution: n,
                      },
                    }
              })
            },
            td = (e, t, r) => {
              if (!r) return t ? e : { requestedAt: Date.now(), lastDurationMs: e?.durationMs ?? e?.lastDurationMs }
            },
            tc =
              null != et && eI
                ? {
                    dataId: t,
                    refreshForMe: (e, t) =>
                      tx({
                        callerSignal: e,
                        cacheReferences: t,
                        manualRefresh: !0,
                        names: null == z ? void 0 : [...z],
                      }),
                    refreshForEveryone: (e, t) =>
                      tx({
                        callerSignal: t,
                        async publishSnapshot(t, r, n) {
                          let a = en?.id
                          ;(null == n ? await e(t, r) : await e(t, r, n),
                            r.aborted ||
                              ((ea = new Set(t.map(({ name: e }) => e))), th.setPageInputs(er, en, eo, a !== en?.id)))
                        },
                      }),
                  }
                : void 0,
            th = {
              dashboardRefresh: tc,
              getInitialDashboardUpdates: () =>
                eq.aborted || !ta() || "ready" !== H.state
                  ? []
                  : Object.values(e.get(F, t) ?? {}).filter((e) => null != e.value && ei.get(e.value)?.()),
              confirmDashboardDocument(e) {
                if (
                  eq.aborted ||
                  !ta() ||
                  "ready" !== e.parsed.state ||
                  "ready" !== H.state ||
                  null == e.dashboardArtifactKey ||
                  e.dashboardPageId !== a.dashboardPageId ||
                  e.dashboardAdmission !== a.dashboardAdmission ||
                  e.dashboardVisit !== a.dashboardVisit ||
                  e.accountId !== a.accountId ||
                  e.userId !== a.userId ||
                  e.requestUserId !== a.requestUserId ||
                  e.client !== a.client ||
                  e.dashboardToolHostId !== et ||
                  !l()(e.parsed.bindings, H.bindings)
                )
                  return !1
                if (ef)
                  return (
                    eo === e.dashboardArtifactKey &&
                    (th.setPageInputs(e.embeddedFiles, e.pageSnapshot, e.dashboardArtifactKey), !0)
                  )
                for (let t of ((ef = !0),
                (em = null != e.dashboardInitialDemand),
                (z = null == e.dashboardInitialDemand ? void 0 : new Set(e.dashboardInitialDemand)),
                th.setPageInputs(e.embeddedFiles, e.pageSnapshot, e.dashboardArtifactKey),
                ex.values()))
                  t(e.dashboardArtifactKey)
                return (ex.clear(), null != Y && (eV.add(Y), Y()), !0)
              },
              setEstimatedDashboardDemand(e) {
                ep || eJ || eZ || ((z = new Set(e)), null != Y && (eV.add(Y), Y()))
              },
              setDashboardDemand(e) {
                if (eJ || eZ) return
                let t = new Set("ready" === H.state ? e.filter((e) => Object.hasOwn(H.bindings, e)) : []),
                  r = $
                if (!(ep && null != r && t.size === r.size && [...t].every((e) => r.has(e)))) {
                  if ((eg.abort(), (eg = new AbortController()), (ep = !0), ($ = t), em))
                    for (let e of ((z = t), t)) ey.delete(e)
                  else z = void 0
                  ;(u?.(), (u = void 0), (i = void 0), null != Y && (eV.add(Y), Y()))
                }
              },
              setCreatorSnapshots(e) {
                if (0 !== eD.size && !eq.aborted) {
                  for (let [t, r] of eD) {
                    let n = e?.get(t)
                    ;(null != n && "pending" in n) ||
                      (eN(t), eo === a.dashboardArtifactKey && void 0 === K(en, t) && tS(t, r, n))
                  }
                  Y?.()
                }
              },
              setPageInputs(r, n, o, i = en?.id !== n?.id) {
                if (
                  (er === r && !i && eo === o) ||
                  null == r ||
                  null == er ||
                  (null == a.dashboardPageId && null == en && null == n) ||
                  "ready" !== H.state ||
                  eJ ||
                  eZ
                )
                  return
                if (!ta()) return void e9()
                let u = s()(eo) && !s()(o)
                ;(null == o && null != eo
                  ? es.forEach((e, t) => ec(t))
                  : null != o && o !== (eo ?? a.dashboardPreviewKey) && es.forEach((e, t) => ed(t)),
                  (eo = o),
                  s()(eo) && (eR.forEach(({ run: e }) => e.abort()), e3()))
                let d = er,
                  c = en
                ;((er = r),
                  (en = n),
                  e.set(F, t, (e) => {
                    let t
                    if (null == e && eq.aborted) return e
                    for (let [a, o] of Object.entries(H.bindings)) {
                      let s = e?.[a],
                        u = V(r, n, a, o),
                        h = i && null != u && ea.has(a),
                        f = h ? s?.value : V(d, c, a, o)
                      if (l()(f, u)) continue
                      if ("tool" === o.type && null != u) {
                        let e = B(o)
                        eP.get(a)?.declaration !== e && eP.set(a, { declaration: e, state: "requested" })
                      }
                      let p = ey.delete(a) || h
                      if (s?.succeededAt != null && !p) continue
                      let m =
                        s?.queryReceipt != null || s?.toolFailure === "submissionNeedsRecovery" || eR.has(a)
                          ? s
                          : void 0
                      ;(ts(a),
                        ew.delete(a),
                        null == t && (t = { ...e }),
                        (t[a] = {
                          ...m,
                          lastFailure: m?.lastFailure ?? Q(s?.lastFailure),
                          ...(p && { succeededAt: void 0, firstReceivedAt: void 0, querySource: void 0 }),
                          name: a,
                          state: m?.state ?? L(u),
                          revision: (s?.revision ?? 0) + 1,
                          clear: null == u || void 0,
                          value: u ?? void 0,
                        }))
                    }
                    return t ?? e
                  }),
                  u && eV.forEach((e) => e()))
              },
              requestDashboardRefresh(e) {
                let t = el(e)
                return (
                  !(
                    null == tc ||
                    null == a.dashboardPageId ||
                    !ef ||
                    s()(eo) ||
                    !eB(e) ||
                    "ready" !== H.state ||
                    H.bindings[e]?.type !== "tool" ||
                    t?.state !== "ready" ||
                    null == t.dashboardTool ||
                    !(0, b.zo)(t.dashboardTool) ||
                    eR.has(e)
                  ) && (tx({ names: [e], mode: "automatic" }).catch(() => {}), !0)
                )
              },
              refreshQuery:
                null == tc
                  ? void 0
                  : (e, t = !1) => {
                      tx({
                        names: "string" == typeof e ? [e] : e,
                        manualRefresh: t,
                        cardRefresh: "string" != typeof e,
                      }).catch(() => {})
                    },
              setExternalResourcesAllowed(e) {
                ;((eQ = e), !e && eS && e7())
              },
              setActive(e) {
                if (!eq.aborted && eL !== e) {
                  if (!ta()) return void e9()
                  ;((eL = e) || null == a.dashboardPageId
                    ? eL && eg.signal.aborted && (eg = new AbortController())
                    : (eg.abort(), (ep = !1)),
                    u?.(),
                    (u = void 0),
                    (i = void 0),
                    eL ||
                      eR.forEach(({ run: e }, t) => {
                        e !== h && (eP.get(t)?.accepted != null && eT.add(t), e.abort())
                      }),
                    e3(),
                    tj(),
                    eV.forEach((e) => e()))
                }
              },
              [Symbol.dispose]() {
                ;((eJ = !0), a.dashboardAdmission?.signal.removeEventListener("abort", e9), e4(), E?.())
              },
            }
          if ((a.dashboardAdmission?.signal.addEventListener("abort", e9, { once: !0 }), !tn())) return (e9(), th)
          if (
            (ta() || e7(),
            (E = e.watch(({ get: e }) => {
              if (
                tt(e) &&
                ((eq.aborted && null == et) ||
                  (!eS && null == a.embeddedFiles) ||
                  ("chatgpt" === e(y.PO).authMethod && e(y.PO).hasChatGptToken)) &&
                (null == a.dashboardAdmission || tr(e(y.Kw))) &&
                e(y.chatGptAuthenticatedAccountId$) === a.accountId &&
                e(y.chatGptAuthenticatedUserId$) === a.userId &&
                e(y.o8) === a.requestUserId &&
                (!ek || e(f.u$, eF) === ee)
              ) {
                if (eA) {
                  let t = !e(y.PO).accountLoading
                  e$ !== t && ((e$ = t), e3(), eV.forEach((e) => e()))
                }
              } else e9()
            })),
            eq.aborted || "ready" !== H.state || e.get(U, t))
          )
            return (e4(), th)
          let { bindings: tf, header: tp } = H,
            tm = Object.entries(tf)
              .filter(([, e]) => "file" === e.type)
              .map(([e]) => e),
            tg = Object.entries(tf).flatMap(([e, t]) =>
              "file" === t.type || "json" === t.type || (null == X && "tool" !== t.type)
                ? []
                : [{ name: e, binding: t }],
            ),
            tb = (e, t) => {
              let r = eP.get(e)
              return r?.declaration === B(t) ? r.state : void 0
            },
            tv = (e, t) => null == t || ("completed" === t && el(e)?.value == null),
            ty = () =>
              tg.flatMap(({ name: e, binding: t }) =>
                "tool" === t.type && !eG(e) && !eR.has(e) && (es.has(e) || (void 0 === K(en, e) && tv(e, tb(e, t))))
                  ? [{ name: e, binding: t }]
                  : [],
              )
          for (let [e, t] of Object.entries(tf))
            if ("json" === t.type && null == el(e)) ti({ name: e, state: "ready", value: t })
            else if ("tool" === t.type && null != a.embeddedFiles) {
              let r = eu(e, a.dashboardPreviewKey),
                n = K(en, e),
                l = null == t.keplerRequestId ? a.dashboardCreatorSnapshots?.get(e) : void 0,
                o = B(t),
                s = eP.get(e),
                i = s?.state === "running" && s.declaration === o
              s?.state === "submissionNeedsRecovery" && s.declaration === o
                ? (null != s.accepted && eT.add(e),
                  ti({
                    name: e,
                    state: null == s.accepted ? "unavailable" : "pending",
                    toolFailure: null == s.accepted ? "submissionNeedsRecovery" : void 0,
                    value: n,
                  }))
                : null != r
                  ? (es.set(e, r),
                    ti({ name: e, state: "pending", restoring: !i || void 0, clear: !0, value: n }),
                    null == a.dashboardPreviewKey ||
                      null != n ||
                      i ||
                      z?.has(e) === !1 ||
                      e0()?.pending.get(e)?.decision === "decline" ||
                      eh(e, a.dashboardPreviewKey, r, eq).catch(() => {}))
                  : i
                    ? ti({ name: e, state: "pending", value: n })
                    : void 0 !== n
                      ? (eP.set(e, { declaration: o, state: "saved" }), ti({ name: e, state: "ready", value: n }))
                      : null != l && "pending" in l
                        ? eD.set(e, o)
                        : tS(e, o, l)
            } else if (null != a.embeddedFiles && "json" !== t.type) {
              let r = V(a.embeddedFiles, en, e, t)
              ti({ name: e, state: L(r), value: r ?? void 0 })
            } else
              null != X &&
                ("file" === t.type || "tool" === t.type || "image" === t.type) &&
                null == el(e) &&
                ti({ name: e, state: "pending" })
          if (ek) {
            if (null == ee) return (null != X && e7(), th)
            let t = () => {
              if (!eq.aborted) {
                if (
                  null == et ||
                  !Object.entries(tf).some(([e, t]) => "file" === t.type || "json" === t.type || void 0 !== K(en, e))
                )
                  return void e7()
                if (!ta()) return void e9()
                for (let { name: e } of tg) {
                  let t = K(en, e)
                  ti({
                    name: e,
                    state: void 0 === t ? "stopped" : "ready",
                    clear: null != en || eK.has(e) || void 0,
                    value: t,
                  })
                }
                e8()
              }
            }
            if (
              (tm.length > 0 &&
                null != X &&
                ("local" !== eF || (X.hostId ?? "local") !== "local") &&
                ez.push(
                  e.watch(({ get: e }) => {
                    let t = (function (e, t, r) {
                      if (t.hostId !== r) return "unavailable"
                      let n = e(A.fm, r)
                      return n.id === r && (0, c.Ti)(n)
                        ? "connected" === e(p.y2, r) && "resumed" === e(g.l5, { hostId: r, threadId: t.threadId })
                          ? "ready"
                          : "pending"
                        : n.id !== r && null == e(S.EP)
                          ? "pending"
                          : "unavailable"
                    })(e, X, eF)
                    t !== eY && ((eY = t), tj())
                  }),
                ),
              G(H))
            ) {
              let r = !1
              ez.push(
                e.watch(({ get: e }) => {
                  let n = "connected" === e(p.y2, eF)
                  if (r && !n) return void t()
                  r = n
                  let a = n && (null == X || "resumed" === e(g.l5, { hostId: eF, threadId: X.threadId }))
                  eW !== a && ((eW = a), e3(), eV.forEach((e) => e()))
                }),
              )
            }
            let r = ee.rpc.subscribe({
              type: "event",
              key: { hostId: eF },
              event: "auth-status",
              listener: null == et ? e7 : e9,
            })
            if (
              (ez.push(() => r[Symbol.dispose]()),
              r.onRpcBroken(t),
              r.then((e) => {
                if (eq.aborted || !ta()) {
                  ;(e[Symbol.dispose](), ta() || e9())
                  return
                }
                ;(ez.push(() => e[Symbol.dispose]()),
                  e.onRpcBroken(t),
                  eq.aborted || ((e$ = !0), e3(), tj(), eV.forEach((e) => e())))
              }, t),
              eq.aborted)
            )
              return th
          }
          if (ek || eA) {
            if (null != et) {
              let r = () => {
                if (
                  !e6() ||
                  eq.aborted ||
                  (!ep && a.dashboardInitialToolResolver?.disclosureOnly === !0) ||
                  (s()(eo) &&
                    (!a.dashboardPreload ||
                      null == a.dashboardAdmission ||
                      (0, M.oA)(a.dashboardAdmission) ||
                      null != (0, C.l)(a.dashboardAdmission))) ||
                  (eD.size > 0 && [...eD.keys()].some(eG))
                )
                  return
                let n = [],
                  l = !1,
                  o = e.get(F, t)
                for (let { name: e, binding: t } of tg) {
                  if (!eG(e)) continue
                  if (eR.has(e)) {
                    let t = eR.get(e)?.preload?.tool
                    null != t && o?.[e] == null && ti({ name: e, state: "pending", dashboardTool: t })
                    continue
                  }
                  if (!ep && eb.has(e)) continue
                  if (eT.delete(e)) {
                    n.push(e)
                    continue
                  }
                  if ("tool" !== t.type) continue
                  let r = tb(e, t)
                  if ("running" === r && eP.get(e)?.automatic) {
                    eB(e) && tx({ names: [e], mode: "automatic" }).catch(() => {})
                    continue
                  }
                  let a = "running" === r || ("submissionNeedsRecovery" !== r && null != tw(e))
                  if (es.has(e)) {
                    n.push(e)
                    continue
                  }
                  if (a || void 0 === K(en, e)) {
                    if (!ef && null != r) {
                      l = !0
                      continue
                    }
                    a || tv(e, r)
                      ? n.push(e)
                      : o?.[e] == null && ti(ew.get(e) ?? { name: e, state: "stopped", toolFailure: "refreshRequired" })
                  }
                }
                if (!(ep && [...ev].some(eG))) {
                  if (n.length > 0 || (ef && ep && !l && !eO && 0 === eR.size && ty().length > 0))
                    tx({ names: n, initialLoad: !0, mode: ep ? "interactive" : "speculative" }).catch(() => {})
                  else if (!l && 0 === eR.size && (eV.delete(r), ep && null != z)) {
                    let e = new Map()
                    for (let { name: t } of tg) {
                      if (z.has(t) || o?.[t] != null || eP.has(t) || eb.has(t)) continue
                      let r = tA(t),
                        n = null == r ? void 0 : N.get(r)
                      null != n && n.expiresAt > Date.now() && e.set(t, n)
                    }
                    e.size > 0 && tx({ names: [...e.keys()], initialLoad: !0, preloadReads: e }).catch(() => {})
                  }
                }
              }
              return ((Y = r), eV.add(r), th)
            }
            for (let { name: n, binding: l } of tg) {
              let o,
                s,
                i = !1,
                u = !1,
                d = !1,
                c = 0,
                h = () => to("tool" === l.type),
                f = () => {
                  ;(clearTimeout(s),
                    (s = void 0),
                    !e2() ||
                      eq.aborted ||
                      i ||
                      u ||
                      d ||
                      null == c ||
                      ("image" === l.type && !eQ) ||
                      ("tool" === l.type && !eW) ||
                      (s = setTimeout(
                        () => {
                          ;((s = void 0), p())
                        },
                        Math.max(0, c - Date.now()),
                      )))
                },
                p = async () => {
                  i = !0
                  let s = !1
                  try {
                    if (null == o)
                      if ("image" === l.type) {
                        if (null == a.accountId || null == a.userId)
                          throw Error("Visualization remote images are unavailable")
                        let { readVisualizationImage: e } = await r.e(506187).then(() => r("mvEP")),
                          t = l.url
                        o = (r) => e({ url: t, signal: r, assertActive: tl, waitUntilActive: h })
                      } else {
                        let { createVisualizationRemoteSource: s } = await Promise.all([r.e(665702), r.e(827800)]).then(
                          () => r("QbcC"),
                        )
                        ;(tl(),
                          (o = s(e, {
                            dataId: t,
                            dashboardSource:
                              null == a.dashboardAdmission ? void 0 : { admission: a.dashboardAdmission, name: n },
                            binding: l,
                            hostId: eF,
                            threadId: X?.threadId ?? null,
                            assertActive: tl,
                            waitUntilActive: h,
                            getActivityRevision: () => eH,
                          })))
                      }
                    if (!eL || ("tool" === l.type && !eW)) {
                      s = !0
                      return
                    }
                    ;(tl(), "tool" === l.type && ti({ name: n, state: "pending" }))
                    let i = await o(eq)
                    ;(eq.throwIfAborted(),
                      (d =
                        "image" === l.type ||
                        "dashboard-text" === i.type ||
                        ("dashboard-tool-result" === i.type && "complete" !== i.status)),
                      tq(n, i, "tool" === l.type ? Date.now() : void 0))
                  } catch (e) {
                    if (!eq.aborted) {
                      u = "tool" === l.type || "image" === l.type
                      let t = e instanceof O.bj ? e : void 0
                      ti({
                        name: n,
                        state: "unavailable",
                        clear: (0, O.L1)(t?.reason) || void 0,
                        toolFailure: t?.reason,
                        toolErrorMessage: t?.displayMessage,
                        queryReceipt: tk(t?.querySource),
                      })
                    }
                  } finally {
                    ;((i = !1),
                      s ||
                        "image" === l.type ||
                        (c = null == l.refreshIntervalSeconds ? null : Date.now() + 1e3 * l.refreshIntervalSeconds),
                      f())
                  }
                }
              ;(eV.add(f), ez.push(() => clearTimeout(s)))
            }
          }
          return th
          function tw(e) {
            if (null != a.dashboardAdmission && null != eo)
              return (0, C.l)(a.dashboardAdmission, { name: e, artifact: eo })
          }
          async function tx({
            callerSignal: n,
            names: o,
            manualRefresh: c = !1,
            cardRefresh: f = !1,
            initialLoad: p = !1,
            onConsentSettled: g,
            preloadReads: v,
            mode: y = null == v ? "interactive" : "speculative",
            publishSnapshot: w,
            cacheReferences: A,
          } = {}) {
            let I, S
            ;(tl(), n?.throwIfAborted())
            let _ = "speculative" === y,
              R = "automatic" === y,
              j = () => s()(eo) && !(a.dashboardPreload && !ef && p && _)
            if (!eL || j() || !eI || null == et || "ready" !== H.state) throw Error("Dashboard refresh is unavailable")
            let C = e.get(F, t),
              E = Object.entries(H.bindings).flatMap(([e, t]) => {
                if ("tool" !== t.type || (p && eD.has(e)) || (null != o && !o.includes(e))) return []
                let r = B(t),
                  n = eP.get(e),
                  a = n?.state === "submissionNeedsRecovery" && n.declaration === r
                return [
                  {
                    name: e,
                    binding: t,
                    declaration: r,
                    held: a,
                    heldTool: a ? (n.accepted?.tool ?? C?.[e]?.dashboardTool) : void 0,
                    accepted: a ? n.accepted?.execution : void 0,
                  },
                ]
              }),
              D = p && null == w && !_ && ef && null != z,
              U = D && 0 === E.length
            if (0 === E.length && !U) throw Error("Dashboard has no matching query")
            let V = null == w ? [] : E.filter(({ held: e }) => e),
              G = (0 === V.length ? E : V)
                .filter(({ held: e, heldTool: t }) => !e || null != t)
                .filter(({ name: e, held: t }) => {
                  let r = eR.get(e)
                  if (null == r) return !0
                  let n = eE(e)
                  if (null == w && (null != r.preload || n)) return !1
                  if (null != r.preload && !n && !t) return !0
                  throw Error("Dashboard query is already running")
                })
            if (0 === G.length && null == w && !U) return
            U || a.onDashboardConnectorRead?.()
            let Q = new AbortController(),
              $ = eg,
              W = p && null == w,
              Z = e0()?.pending ?? eX
            for (let { name: e, held: t } of G) {
              ;(W || Z.delete(e), eN(e), null != v ? ey.add(e) : ey.delete(e))
              let r = eR.get(e)
              null != r && (r.run.abort(), ev.delete(e))
              let n = el(e)?.execution,
                a = td(n, t, null != v)
              ;(eR.set(e, {
                run: Q,
                shared: null != w,
                preload: null == v ? void 0 : {},
                execution: a,
                previousExecution: n,
              }),
                null != a && tu(e, a))
            }
            let J = AbortSignal.any(null == n ? [eq, Q.signal] : [eq, Q.signal, n]),
              X = eo,
              ee = () => {
                if ((J.throwIfAborted(), tl(), null != v && eo !== X)) throw new T.m5()
                if (j()) throw Error("Dashboard attachments are still being checked")
              },
              er = async () => {
                for (ee(); !e6();) (await (0, d._qC)(e5(), J), ee())
              },
              ea = new Map(),
              ei = (t, r, n, l = !1) => {
                let o = null == w ? n : void 0,
                  s = p && null == v && null == o,
                  i = ea.get(o)
                return (
                  null == i &&
                    (s && (h = Q),
                    (i = (async function () {
                      let r = Error("Dashboard catalog inputs changed")
                      for (;;) {
                        await er()
                        let n = eH,
                          i = e.get(m.B, eF),
                          u = () => n === eH && i === e.get(m.B, eF)
                        try {
                          if (
                            s &&
                            !l &&
                            null == w &&
                            G.every(({ held: e }) => !e) &&
                            null != a.dashboardInitialToolResolver
                          ) {
                            let e = await a.dashboardInitialToolResolver.take(
                              eF,
                              J,
                              G.map(({ binding: e }) => e),
                            )
                            if ((ee(), null != e && u()))
                              return (
                                a.dashboardInitialToolResolver.disclosureOnly || (I = { select: e, current: u }),
                                e
                              )
                          }
                          let n = await t(e, {
                            hostId: eF,
                            threadId: null,
                            signal: J,
                            connectorId: o,
                            allowConnectorSetup: null == o && null == v && null != a.dashboardAdmission && null == w,
                            waitUntilActive: async () => {
                              if ((await er(), !u())) throw r
                            },
                          })
                          if ((ee(), u())) return (s && (I = { select: n, current: u }), n)
                        } catch (e) {
                          if ((ee(), e !== r)) throw e
                        }
                      }
                    })().finally(() => {
                      ;(s && h === Q && (h = void 0), ea.delete(o))
                    })),
                    ea.set(o, i)),
                  (0, d._qC)(i, r)
                )
              },
              em = [],
              ew = [],
              ek = new Map(),
              eS = new Map(),
              e_ = tR(
                ee,
                null == w ? "viewer" : "page-readers",
                J,
                D
                  ? {
                      pending: Z,
                      hasCurrentResult: (e, t, r) =>
                        null != a.dashboardAdmission &&
                        null != X &&
                        X === eo &&
                        (0, M.F6)(
                          t,
                          {
                            admission: a.dashboardAdmission,
                            view: e1(e),
                            name: e,
                            authoredQuery: a.dashboardCreatorSnapshots?.get(e)?.authoredQuery,
                          },
                          X,
                          r,
                        ),
                      allowSpaceReads: e.get(x.IN),
                      otherRequests: async () => {
                        let e = new Map()
                        if (X !== eo || 0 === ty().length) return e
                        let n = AbortSignal.any([J, $.signal])
                        if (
                          (n.throwIfAborted(),
                          eD.size > 0 &&
                            (null == q && (q = (0, d.udX)()),
                            await (0, d._qC)(q.promise, n),
                            X !== eo || 0 === ty().length))
                        )
                          return e
                        let { loadVisualizationToolResolver: a, selectDashboardViewerTool: l } = await Promise.all([
                            r.e(665702),
                            r.e(687220),
                          ]).then(() => r("g5sz")),
                          o = I?.current() ? I.select : void 0
                        if (null == o) {
                          try {
                            o = await ei(a, n, void 0, !0)
                          } catch {
                            return (n.throwIfAborted(), e)
                          }
                          if (X !== eo) return e
                        }
                        for (let { name: r, binding: a } of ty())
                          try {
                            let { offer: s, binding: i } = l(o, a, !0)
                            s.disclosureOnly ||
                              e.set(r, {
                                binding: i,
                                tool: s.tool,
                                keplerRefresh: s.keplerRefresh,
                                requiresFreshApproval: s.requiresFreshApproval,
                                dataId: t,
                                hostId: eF,
                                signal: n,
                              })
                          } catch {}
                        return e
                      },
                    }
                  : void 0,
              ),
              eT = null == w ? e_ : tR(ee, "viewer", J),
              eU = G.map((e) => {
                let t = null != w && null != e.binding.keplerRequestId,
                  r = t ? eT : e_
                return { ...e, linkedRefresh: t, ticket: r.register(e.name, W) }
              }),
              ez = 0,
              eK = W && !_ && eU.length > 8 ? z : void 0,
              eQ = new Map(),
              e$ = new Set(null == g ? [] : eU.map(({ name: e }) => e)),
              eY = (e) => {
                e$.delete(e) && 0 === e$.size && g?.()
              }
            if (_) for (let { name: e, heldTool: t } of eU) null == t && ev.add(e)
            let eW = (e) => {
                ev.delete(e) && eV.forEach((e) => e())
              },
              eZ = (e) => {
                eR.get(e)?.run === Q && eR.delete(e)
              },
              eJ = (e) => {
                let t = eR.get(e)
                t?.run === Q && null != t.execution && ((t.execution = void 0), tu(e, t.previousExecution))
              }
            try {
              let o = D && !eO
              o && (eO = !0)
              let s = o
                  ? e_.reviewOtherTabs().catch(() => {
                      $.signal.aborted && (eO = !1)
                    })
                  : void 0,
                h = await Promise.allSettled(
                  eU.map(async (o) => {
                    let s,
                      h,
                      p,
                      { name: m, binding: x, declaration: q, heldTool: j, accepted: M, ticket: E } = o,
                      D = c || o.linkedRefresh,
                      U = null != w && !o.linkedRefresh,
                      z = !1,
                      V = es.get(m) ?? eu(m, X)
                    if (null != j) {
                      ;(E.skip(), eY(m))
                      let e = null != M && !l()(M, C?.[m]?.queryReceipt?.acceptedExecution)
                      try {
                        let { loadVisualizationToolResolver: t } = await Promise.all([r.e(665702), r.e(687220)]).then(
                            () => r("g5sz"),
                          ),
                          n = await ei(t, J)
                        if ((ee(), l()(j, n(x).tool))) {
                          e &&
                            ti({
                              name: m,
                              state: "pending",
                              pendingReceipt: !0,
                              dashboardTool: j,
                              queryReceipt: { provider: "Kepler", acceptedExecution: M },
                            })
                          return
                        }
                      } catch (t) {
                        if ((ee(), !(t instanceof O.bj) || !(0, O.jb)(t.reason))) {
                          e && ti({ name: m, state: "unavailable", toolFailure: "automaticRefreshUnavailable" })
                          return
                        }
                      }
                      ;(V?.forget(),
                        ti({
                          name: m,
                          state: "unavailable",
                          clear: !0,
                          toolFailure: null == M ? "submissionNeedsRecovery" : "automaticRefreshUnavailable",
                        }))
                      return
                    }
                    let G = tw(m),
                      B = W && null != x.keplerRequestId && null == G && "running" !== tb(m, x),
                      et = W && !_ && !B,
                      ea = U ? void 0 : G?.forget,
                      ev = v?.get(m),
                      ey = tA(m),
                      eI = () => {
                        U || B || eP.set(m, { declaration: q, state: "running", automatic: R })
                      },
                      e_ = !1
                    null != ev || es.has(m) || ti({ name: m, state: "pending", restoring: (W && null != V) || void 0 })
                    try {
                      let c
                      ;(await er(),
                        W &&
                          ef &&
                          null != X &&
                          null != V &&
                          null == G &&
                          eP.get(m)?.state !== "running" &&
                          Z.get(m)?.decision !== "decline" &&
                          (es.set(m, V), eh(m, X, V, J).catch(() => {})),
                        null == S &&
                          (S = Promise.all([r.e(665702), r.e(827800)])
                            .then(() => r("QbcC"))
                            .then((e) => e.createVisualizationRemoteSource)))
                      let v = await S
                      ee()
                      let k = ev?.expiresAt ?? Date.now() + P.N,
                        j = v(e, {
                          dataId: t,
                          dashboardBindings: H.bindings,
                          dashboardSource:
                            null == a.dashboardAdmission
                              ? void 0
                              : {
                                  admission: a.dashboardAdmission,
                                  get view() {
                                    return e1(m)
                                  },
                                  name: m,
                                  artifact: eo ?? void 0,
                                  authoredQuery: a.dashboardCreatorSnapshots?.get(m)?.authoredQuery,
                                  approvalExpiresAt: k,
                                  retainRead:
                                    (D || et) && null == n
                                      ? (e) => {
                                          ea = e
                                        }
                                      : void 0,
                                  deferRemember: (e) => {
                                    null != eo && ef ? e(eo) : a.dashboardPreload && ex.set(m, e)
                                  },
                                },
                          binding: x,
                          hostId: eF,
                          threadId: null,
                          assertActive: () => {
                            if ((ee(), Date.now() >= k)) throw tI()
                          },
                          waitUntilActive: () => {
                            if ((ee(), !e6())) throw Error("Dashboard is no longer ready")
                            return Promise.resolve()
                          },
                          getActivityRevision: () => eH,
                          useSharedKeplerResult: B,
                          resumeDashboardRun: (!U && null != G) || "running" === tb(m, x),
                          getDashboardInteractionSignal:
                            null == w
                              ? () =>
                                  (async (e) => {
                                    if (R) throw new O.bj("refreshRequired", "Refresh to answer the connector request")
                                    for (;;) {
                                      if ((ee(), eL && ep && eG(e))) return eg.signal
                                      ;(null == i &&
                                        (i = new Promise((e) => {
                                          u = e
                                        })),
                                        await (0, d._qC)(i, J))
                                    }
                                  })(m)
                              : void 0,
                          dashboardConsent: {
                            ...E,
                            async present(e, t) {
                              var r, n, a
                              null != eK && (0, b.zo)(e.tool) && ez++
                              let l = _ || R || null != w ? J : AbortSignal.any([J, $.signal]),
                                o = () => {
                                  eE(m) || eP.set(m, { declaration: q, state: "requested" })
                                },
                                s = W && ef && eP.get(m)?.declaration !== q,
                                i = f && (0, T.Lu)(e.tool, e.binding.arguments),
                                u = await E.present(
                                  { ...e, signal: l },
                                  {
                                    ...t,
                                    onRefresh:
                                      !U && (null != V || t?.resumeDashboardRun)
                                        ? (e) => {
                                            ;(ee(), X !== eo)
                                              ? ed(m, V)
                                              : null == e
                                                ? ed(m, V)
                                                : (es.delete(m),
                                                  el(m)?.value === e.value
                                                    ? ti({ name: m, state: "pending" })
                                                    : tq(m, e, void 0, !0))
                                          }
                                        : void 0,
                                    requiresFreshApproval: t?.requiresFreshApproval || (f && !i),
                                    mode: y,
                                    preloadKey: ev?.resultKey,
                                    beginViewerSubmission:
                                      D || s || i
                                        ? () => {
                                            if (!D && (!ep || !eG(m))) throw new T.m5()
                                            o()
                                          }
                                        : void 0,
                                  },
                                )
                              ;("accept" === u.action &&
                                eK?.has(m) &&
                                ez === eU.length &&
                                (await ((r = m),
                                (n = eK),
                                (a = eQ),
                                new Promise((e) => {
                                  ;(a.set(r, e),
                                    1 === a.size &&
                                      queueMicrotask(() => {
                                        for (let e of n) a.get(e)?.()
                                        a.clear()
                                      }))
                                }))),
                                ee(),
                                "displayed" !== u.action && null != ey && N.delete(ey),
                                "accept" === u.action && !U && (0, b.zo)(e.tool) && (p = u.displayedResultKey))
                              let d = eR.get(m)?.preload
                              return null != d && "accept" === u.action
                                ? {
                                    ...u,
                                    beginViewerSubmission: () => {
                                      ;((z = !0), (d.tool = e.tool), eW(m))
                                    },
                                  }
                                : (null != d && "displayed" === u.action && (d.tool = e.tool),
                                    (z = "accept" === u.action || "displayed" === u.action),
                                    eW(m),
                                    ("accept" !== u.action || null == u.beginViewerSubmission) && o(),
                                    eY(m),
                                    "accept" === u.action && (D || f || R))
                                  ? {
                                      ...u,
                                      beginViewerSubmission: () => {
                                        if (R && (!eB(m) || X !== eo)) throw new T.m5()
                                        ;(u.beginViewerSubmission?.(), (e_ = !R))
                                      },
                                    }
                                  : u
                            },
                          },
                          initialDashboardOffer: ei,
                          restoreDashboardOffer: (...e) => (!eA && I?.current() ? Promise.resolve(I.select) : ei(...e)),
                          retrySetupLookup: null != g,
                          withDashboardQueryConcurrency: eM,
                          onDashboardToolDispatch() {
                            let e = eR.get(m)
                            e?.run === Q &&
                              null != e.execution &&
                              null == e.execution.dispatchedAt &&
                              ((e.execution = { ...e.execution, dispatchedAt: Date.now() }), tu(m, e.execution))
                          },
                          onDashboardRunAccepted: eI,
                          onDashboardRunPending(e, t) {
                            h = e.source
                            let r = e.acceptedExecution
                            ;((s = { executionId: r?.execution_id ?? t, submissionId: r?.submission_id }),
                              eI(),
                              tq(m, e, void 0, !0))
                          },
                          onDashboardExecutionAccepted(e, t) {
                            eP.set(m, {
                              declaration: q,
                              state: "submissionNeedsRecovery",
                              accepted: { tool: e, execution: t },
                            })
                          },
                          onDashboardToolOffered(e) {
                            if (null != ev) return
                            let t = es.get(m)
                            t?.matchesTool?.(e) === !1 && ed(m)
                            let r = el(m)
                            l()(r?.dashboardTool, e) ||
                              ti({
                                name: m,
                                state: r?.restoring ? r.state : "pending",
                                restoring: r?.restoring,
                                dashboardTool: e,
                                clear: r?.dashboardTool != null || void 0,
                              })
                          },
                        }),
                        M = new AbortController(),
                        C = setTimeout(() => M.abort(tI()), Math.max(0, k - Date.now())),
                        F = AbortSignal.any([J, M.signal])
                      try {
                        if (
                          ((c = await (0, d._qC)(
                            j(
                              F,
                              !U
                                ? void 0
                                : (e) => {
                                    eS.set(m, e)
                                  },
                            ),
                            F,
                          )),
                          ee(),
                          "dashboard-result" === c.type && null != c.displayUntil && null != X && eo !== X)
                        ) {
                          let e = K(en, m)
                          ti({
                            name: m,
                            state: L(e),
                            clear: !0,
                            value: e,
                            toolFailure: null == e ? "refreshRequired" : void 0,
                          })
                          return
                        }
                        if (Date.now() >= k) throw tI()
                      } finally {
                        clearTimeout(C)
                      }
                      if (
                        "json" !== c.type &&
                        "dashboard-result" !== c.type &&
                        "dashboard-tool-result" !== c.type &&
                        "dashboard-text" !== c.type
                      )
                        throw Error("Dashboard query did not return JSON")
                      let Y =
                        "json" === c.type ||
                        "dashboard-result" === c.type ||
                        ("dashboard-tool-result" === c.type && "complete" === c.status)
                          ? c
                          : null
                      "dashboard-tool-result" === c.type && null != c.submissionRecovery
                        ? eP.set(m, { declaration: q, state: "submissionNeedsRecovery" })
                        : null != Y
                          ? (null != ey && null != p && N.set(ey, { resultKey: p, expiresAt: k }),
                            eP.set(m, { declaration: q, state: "completed" }))
                          : eP.get(m)?.accepted == null && eP.set(m, { declaration: q, state: "requested" })
                      let eu = "dashboard-result" === c.type ? c.receivedAt : Date.now()
                      if (
                        (null != A || o.linkedRefresh) &&
                        null != x.keplerRequestId &&
                        e_ &&
                        null != Y &&
                        "json" !== Y.type
                      ) {
                        let { shareableKeplerRun: e } = await Promise.resolve().then(() => r("NlUQ"))
                        ee()
                        let t = e(x.arguments, Y.value.value)
                        null != t && (o.linkedRefresh || t !== x.keplerRequestId) && ek.set(m, t)
                      }
                      if (U && null != Y) {
                        let e = eS.get(m)
                        if (null == e) throw Error("A Dashboard query could not be authorized for sharing")
                        ;(G?.forget(),
                          ew.push({
                            name: m,
                            connectorId: e.connectorId,
                            actionName: e.actionName,
                            binding: x,
                            value: "json" === Y.type ? Y.value : Y.value.value,
                            fetchedAt: eu,
                          }))
                      }
                      ;(null != ea && em.push(ea), es.delete(m), tq(m, c, eu, !1, e_), eW(m))
                    } catch (u) {
                      if (
                        (E.skip(),
                        !J.aborted && u instanceof O.bj && (0, O.jb)(u.reason)
                          ? ed(m, V)
                          : null != V && es.get(m) === V && ec(m),
                        null != ev && eR.get(m)?.run !== Q)
                      )
                        return
                      null == ey || J.aborted || N.delete(ey)
                      let n = eP.get(m)
                      if (
                        R &&
                        !eq.aborted &&
                        (J.aborted || u instanceof T.m5) &&
                        n?.state !== "running" &&
                        n?.state !== "submissionNeedsRecovery" &&
                        X === eo &&
                        C?.[m]?.value != null &&
                        el(m)?.value === C[m].value
                      ) {
                        ;(eJ(m), eP.set(m, { declaration: q, state: "completed" }), ti({ name: m, state: "ready" }))
                        return
                      }
                      if ((!R && u instanceof T.m5) || (_ && !z && !J.aborted)) {
                        ;(eb.add(m), eJ(m), eZ(m), eW(m), eV.forEach((e) => e()))
                        return
                      }
                      if ((eW(m), !_ && !R && !z && null == w && !J.aborted && $.signal.aborted)) {
                        ;(eJ(m), eZ(m), eV.forEach((e) => e()))
                        return
                      }
                      let l = n?.accepted
                      if (J.aborted && (n?.state === "running" || (null != ea && null != tw(m)))) {
                        ;(eR.get(m)?.run === Q &&
                          ti({ name: m, state: "pending", pendingReceipt: !0, queryReceipt: el(m)?.queryReceipt }),
                          null != Y && eV.add(Y))
                        return
                      }
                      let o =
                          u instanceof O.mD &&
                          !J.aborted &&
                          null == w &&
                          null != a.dashboardAdmission &&
                          null == l &&
                          void 0 === K(en, m)
                            ? await eC(async () => {
                                let { resolveDashboardConnectorSetup: t } = await r.e(569694).then(() => r("Nlyi"))
                                return t(e, u, J)
                              }, J).catch(() => null)
                            : null,
                        i = u instanceof O.bj ? u : void 0
                      if (
                        (J.aborted || ea?.(),
                        J.aborted ||
                          null != l ||
                          eP.set(m, { declaration: q, state: i?.reason === "refreshRequired" ? "saved" : "requested" }),
                        !eq.aborted && eP.get(m)?.declaration === q)
                      ) {
                        var eT, eD, eO, eN
                        let n,
                          a,
                          u,
                          d =
                            J.aborted || null == o || void 0 !== K(en, m)
                              ? void 0
                              : {
                                  ...o,
                                  open: () =>
                                    (async function (n, a, l, o) {
                                      let s = () =>
                                        !eq.aborted &&
                                        ta() &&
                                        null != o &&
                                        el(n)?.connectorSetup === o &&
                                        void 0 === K(en, n) &&
                                        !eR.has(n)
                                      if (ej || !eL || !s()) return !1
                                      ej = !0
                                      try {
                                        let { loadVisualizationToolResolver: n } = await Promise.all([
                                            r.e(665702),
                                            r.e(687220),
                                          ]).then(() => r("g5sz")),
                                          o = await n(e, {
                                            hostId: eF,
                                            threadId: null,
                                            signal: eq,
                                            allowConnectorSetup: !0,
                                            waitUntilActive: () => to(!0),
                                          }),
                                          i = !1
                                        try {
                                          let { tool: e } = o(a),
                                            t = (0, k.AM)(e)
                                          i = t?.connectorId === l.connectorId && t.actionName === l.actionName
                                        } catch (o) {
                                          if (!(o instanceof O.mD) || !eL || !s()) return !1
                                          let { openDashboardConnectorSetup: t, resolveDashboardConnectorSetup: n } =
                                              await r.e(569694).then(() => r("Nlyi")),
                                            a = await n(e, o, eq)
                                          if (
                                            !eL ||
                                            !s() ||
                                            (a?.connectorId === l.connectorId &&
                                              a.actionName === l.actionName &&
                                              a.name === l.name &&
                                              a.pluginId === l.pluginId &&
                                              !(i = await t(e, a, eF, eq)))
                                          )
                                            return !1
                                        }
                                        if ((await to(!0), s())) {
                                          let r = Object.values(e.get(F, t) ?? {})
                                            .filter(
                                              (e) =>
                                                e.connectorSetup?.connectorId === l.connectorId &&
                                                void 0 === K(en, e.name) &&
                                                !eR.has(e.name),
                                            )
                                            .map((e) => e.name)
                                          await new Promise((e) => {
                                            tx({ names: r, initialLoad: !0, onConsentSettled: e }).then(e, e)
                                          })
                                        }
                                        return i && !eq.aborted && ta()
                                      } finally {
                                        ej = !1
                                      }
                                    })(m, x, o, d).catch(() => !1),
                                },
                          c =
                            J.aborted || (null != l && null == h)
                              ? void 0
                              : ((eT = m),
                                (eD = i),
                                (eO = h),
                                (eN = s),
                                (n = eD?.reason ?? "queryFailed"),
                                {
                                  queryReceipt: (u = (a =
                                    (0, O.jb)(n) ||
                                    ("object" == typeof n && "requestFailed" === n.type && "access" === n.problem))
                                    ? void 0
                                    : tk(eO ?? eD?.querySource)),
                                  lastFailure: t_(eT, n, {
                                    source: u,
                                    submissionRecovery: a ? void 0 : eN,
                                    retrieving: null != eO,
                                    providerCode: eD?.providerCode,
                                  }),
                                })
                        ti({
                          name: m,
                          state: "unavailable",
                          ...c,
                          clear: null != x.keplerRequestId || void 0,
                          toolFailure: null == l ? i?.reason : "automaticRefreshUnavailable",
                          connectorSetup: d,
                          toolErrorMessage: J.aborted ? void 0 : i?.displayMessage,
                        })
                      }
                      if (!(u instanceof T.vo)) throw u
                    } finally {
                      ;(E.skip(), null != ev && eZ(m), eY(m))
                    }
                  }),
                )
              if ((await s, ee(), null != A && ek.size > 0)) {
                if (X !== eo) throw Error("Dashboard source changed during refresh")
                await A(Object.fromEntries(ek))
              }
              let p = h.find((e) => "rejected" === e.status)
              if (null != p) throw p.reason
              if (null != w) {
                if (V.length > 0) throw Error("A Dashboard query needs recovery before publishing")
                if (ew.length + ek.size !== E.length)
                  throw Error("Publishing requires fresh results for every Dashboard query")
                let e = await Promise.allSettled(
                  Array.from(eS, async ([e, t]) => {
                    try {
                      await (0, d._qC)(t.assertCurrent(ei), J)
                    } catch (t) {
                      throw (
                        !J.aborted &&
                          t instanceof O.bj &&
                          (0, O.jb)(t.reason) &&
                          ti({ name: e, state: "unavailable", toolFailure: t.reason }),
                        t
                      )
                    }
                  }),
                )
                ee()
                let t = e.find((e) => "rejected" === e.status)
                if (null != t) throw t.reason
                let r = w(ew, J, 0 === ek.size ? void 0 : Object.fromEntries(ek))
                await (0, d._qC)(r, J)
              }
            } finally {
              for (let { name: e } of (J.aborted || em.forEach((e) => e()), Q.abort(), G)) eZ(e)
              eV.forEach((e) => e())
            }
          }
          function tA(e) {
            if (ef && em && a.dashboardAdmission?.accountUserId != null && null != eo)
              return JSON.stringify([
                a.accountId,
                a.userId,
                a.requestUserId,
                a.dashboardAdmission.accountUserId,
                te?.generation,
                a.dashboardAdmission.pageId,
                eF,
                eo,
                e,
              ])
          }
          function tk(e) {
            return e?.requestId == null ? void 0 : e
          }
          function tI() {
            return new O.bj(
              "queryFailed",
              "Dashboard query approval expired",
              "The one-hour approval expired before the dashboard received the results.",
            )
          }
          function tS(e, t, r) {
            let n = eP.get(e)
            if (
              r?.value === void 0 ||
              r.authoredQuery?.seedSuperseded ||
              r.authoredQuery !== a.dashboardCreatorSnapshots?.get(e)?.authoredQuery ||
              !ef ||
              null == eo ||
              null == a.dashboardAdmission ||
              (null != r.displayUntil && r.displayUntil <= Date.now()) ||
              (n?.declaration === t && "completed" !== n.state) ||
              (0, M.oA)(a.dashboardAdmission, { name: e, artifact: eo })
            ) {
              eI || ti({ name: e, state: "unavailable" })
              return
            }
            ;(a.onDashboardConnectorRead?.(),
              eP.set(e, { declaration: t, state: "completed" }),
              tq(e, {
                type: "dashboard-result",
                value: { type: "json", value: r.value },
                firstReceivedAt: r.fetchedAt,
                receivedAt: r.fetchedAt,
                displayUntil: r.displayUntil ?? Date.now() + P.N,
              }))
          }
          function t_(e, t, { source: r, providerCode: n, retrieving: a, submissionRecovery: l } = {}) {
            if ("refreshRequired" === t || "permissionNotGranted" === t || "automaticRefreshUnavailable" === t) return
            let o = eR.get(e)?.preload?.tool ?? el(e)?.dashboardTool
            return {
              at: Date.now(),
              current: !0,
              toolUri: (0, k.AM)(o)?.resourceUri,
              reason: t,
              providerCode: n,
              retrieving: a,
              submissionRecovery: l,
              run: r?.requestId == null ? void 0 : { provider: r.provider, requestId: r.requestId },
            }
          }
          function tq(e, t, r, n = !1, a = !1) {
            if ("dashboard-text" === t.type)
              return void ti({
                name: e,
                state: "unavailable",
                toolFailure: "textResult",
                lastFailure: t_(e, "textResult"),
                textPreview: t.preview,
              })
            if ("dashboard-tool-result" === t.type && "complete" !== t.status) {
              let r,
                a = "running" === t.status
              ;(a || (r = null == t.submissionRecovery ? "queryFailed" : "submissionNeedsRecovery"),
                ti({
                  name: e,
                  state: a ? "pending" : "unavailable",
                  pendingReceipt: (a && !n) || void 0,
                  queryReceipt: {
                    ...t.source,
                    acceptedExecution: t.acceptedExecution,
                    submissionRecovery: t.submissionRecovery,
                  },
                  toolFailure: r,
                  lastFailure:
                    null == r
                      ? void 0
                      : t_(e, r, {
                          source: t.source,
                          submissionRecovery: t.submissionRecovery,
                          providerCode: (0, D.cs)(t.value.value),
                        }),
                  toolErrorMessage: t.displayMessage,
                }))
              return
            }
            if ("dashboard-result" === t.type) {
              let r = () => {
                ti({ name: e, state: "unavailable", clear: !0, toolFailure: "refreshRequired" })
              }
              if (null != t.displayUntil && t.displayUntil <= Date.now()) return void r()
              let l = null == t.refreshFailure ? "ready" : "unavailable"
              if (
                (ti(
                  {
                    name: e,
                    state: n ? "pending" : l,
                    restoring: es.has(e) || void 0,
                    toolFailure: n ? void 0 : t.refreshFailure,
                    value: t.value,
                    querySource: t.querySource,
                    refreshedByViewer: a || void 0,
                    firstReceivedAt: t.firstReceivedAt,
                  },
                  t.receivedAt,
                ),
                null != t.displayUntil)
              ) {
                let n = setTimeout(
                  () => {
                    eK.get(e) === n && r()
                  },
                  Math.max(0, t.displayUntil - Date.now()),
                )
                eK.set(e, n)
              }
              return
            }
            ti(
              {
                name: e,
                state: "ready",
                ...("dashboard-tool-result" === t.type ? { value: t.value, querySource: t.source } : { value: t }),
                refreshedByViewer: a || void 0,
              },
              r,
            )
          }
          function tR(t, n, l, o) {
            let s =
              null == a.dashboardPageId
                ? void 0
                : {
                    pageId: a.dashboardPageId,
                    audience: n,
                    accountId: a.accountId,
                    userId: a.userId,
                    requestUserId: a.requestUserId,
                  }
            return (0, T.Pn)(
              async (a) => {
                let [{ presentDashboardToolConsent: l }, { readDashboardSourceCatalog: o }] = await Promise.all([
                  r.e(363863).then(() => r("j2E4")),
                  Promise.resolve().then(() => r("An4S")),
                ])
                if ((t(), null == J)) {
                  let { metadata: e } = o(H.fragment)
                  J = new Map(e?.map(({ name: e, title: t }) => [e, t]))
                }
                return l(
                  e,
                  a.map(({ connectorId: e, items: t }) => ({
                    connectorId: e,
                    items: t.map((e) => ({ ...e, title: J?.get(e.name) })),
                  })),
                  n,
                )
              },
              s,
              async (a) => {
                let { getConnectorApprovalReusePolicy: o } = await r.e(46499).then(() => r("janC"))
                t()
                let s = await o(e, a, l, n)
                if ((t(), "viewer" === n))
                  for (let [e, { tool: t }] of es)
                    null == t || (0, k.AM)(t)?.connectorId !== a || s.allowsReuse(t) || ed(e)
                return s
              },
              o,
            )
          }
          function tj() {
            if ((W?.(), (W = void 0), e2()))
              if ("ready" === eY)
                W = (function () {
                  let e
                  if (null == X || eq.aborted) return
                  if (!ta()) return void e9()
                  if (0 === tm.length) return
                  if (null == eU) {
                    for (let e of tm) ti({ name: e, state: "unavailable" })
                    return
                  }
                  let t = !1
                  for (let e of tm) ti({ name: e, state: "pending" })
                  let r = new Map(),
                    a = new n.AX(async (e) => {
                      t || e.revision <= (r.get(e.name) ?? -1) || (r.set(e.name, e.revision), ti(e))
                    })
                  return (
                    eU
                      .subscribeFiles({ visualization: X, header: tp }, a)
                      .then((r) => {
                        t || eq.aborted ? r[Symbol.dispose]() : (e = r)
                      })
                      .catch(() => {
                        if (!t) for (let e of tm) ti({ name: e, state: "unavailable" })
                      }),
                    () => {
                      ;((t = !0), e?.[Symbol.dispose](), a[Symbol.dispose]())
                    }
                  )
                })()
              else for (let e of tm) ti({ name: e, state: eY })
          }
        },
        m7: function (e) {
          return (
            null != e &&
            !s()(e.dashboardArtifactKey) &&
            (null != e.source || null != e.dashboardToolHostId) &&
            G(e.parsed)
          )
        },
        mw: U,
        pg: F,
        sQ: function (e, t) {
          ;((0, u.st)(e, F, t), (0, u.st)(e, U, t), (0, u.st)(e, z, t))
        },
      },
    )
  },
  etlu(e, t, r) {
    var n = r("fo2r"),
      a = r("OWtl")
    let l = (0, n.vP)(a.u, []),
      o = (0, n.i1)(a.u, (e, { get: t }) => t(l).find((t) => t.dataId === e) ?? null, { autoDispose: !0 })
    r.d(t, {}, { t: l, x: o })
  },
}
//# sourceMappingURL=857687.3a396587d9.js.map
