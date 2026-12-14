export const __rspack_esm_ids = [333817]
export const __webpack_modules__ = {
  hCxS(e, n, t) {
    var l = t("alUj")
    ;(t("AApV"),
      (n.A = (e) =>
        (0, l.jsxs)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: 20,
          height: 20,
          fill: "currentColor",
          viewBox: "0 0 20 20",
          ...e,
          children: [
            (0, l.jsx)("path", {
              d: "M9.995 12.315c.489 0 .875.37.875.842 0 .473-.386.843-.875.843-.488 0-.875-.37-.875-.843 0-.472.387-.842.875-.842ZM10.001 6c.478 0 .778.295.778.79 0 .042 0 .107-.006.16l-.08 3.716c-.016.456-.252.725-.698.725-.445 0-.681-.269-.692-.725L9.217 6.95c0-.053-.006-.118-.006-.16 0-.495.307-.79.79-.79Z",
            }),
            (0, l.jsx)("path", {
              fillRule: "evenodd",
              d: "M10 2.085a7.915 7.915 0 1 1 0 15.83 7.915 7.915 0 0 1 0-15.83Zm0 1.33a6.585 6.585 0 1 0 0 13.17 6.585 6.585 0 0 0 0-13.17Z",
              clipRule: "evenodd",
            }),
          ],
        })))
  },
  StdV(e, n, t) {
    var l = t("alUj"),
      a = t("niyd"),
      i = t("on57")
    let s = "flex flex-col gap-[var(--detail-page-section-gap)]"
    t.d(
      n,
      {},
      {
        P: function (e) {
          let n,
            t,
            r = (0, a.c)(3),
            { children: o } = e
          return (
            r[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, i.A)(
                  s,
                  "@container mx-auto w-full max-w-[var(--thread-content-max-width)] [--detail-page-inline-inset:var(--padding-row-x)] [--detail-page-section-gap:calc(var(--spacing)*6)]",
                )),
                (r[0] = n))
              : (n = r[0]),
            r[1] !== o ? ((t = (0, l.jsx)("div", { className: n, children: o })), (r[1] = o), (r[2] = t)) : (t = r[2]),
            t
          )
        },
        m: s,
      },
    )
  },
  ksAc(e, n, t) {
    var l = t("iRMi"),
      a = t("yGJW"),
      i = t("F6Qh")
    t.d(
      n,
      {},
      {
        p: function (e, n) {
          let t = [n.screen, n.event, n.action, n.provider, n.task, "outcome" === n.event ? n.result : void 0]
            .filter(Boolean)
            .join("_")
          try {
            ;(0, a.yy)(e, l.CodexMcpExtensionAction, {
              feature: "accounting_setup",
              pluginId: i._5,
              source: n.source,
              action: t,
            })
          } catch {}
        },
      },
    )
  },
  F6Qh(e, n, t) {
    t.d(n, {}, { _5: "Plugin_60db802073a48191b7256d1c268d7a47", fI: "2953245170", zN: "132517534" })
  },
  wLje(e, n, t) {
    var l = t("RqCy"),
      a = t("OWtl"),
      i = t("OMIV"),
      s = t("O666"),
      r = t("F6Qh"),
      o = t("zyWd")
    let d = "1366007249",
      c = "setup_enabled",
      u = (0, l.Ee)(a.u, (e, { get: n }) =>
        e.derived$(
          null,
          () =>
            null != n(o.Vm) &&
            n(s.H$, { layer: d, parameter: "experiment_enabled", disableExposureLog: !0 }) &&
            n(i.JW, r.zN),
        ),
      ),
      p = (0, l.Ee)(a.u, (e, { get: n }) =>
        e.derived$(null, () => n(u) && n(s.H$, { layer: d, parameter: c, disableExposureLog: !0 })),
      ),
      m = (0, l.Ee)(a.u, (e, { get: n }) =>
        e.derived$(null, () => {
          let e = n(i.M9)
          if (null == e || n(i.RS) || !n(u)) return null
          let t = n(s.$Q, d)
          return null != t && (0, o.s7)(n, e) ? () => t.get(c, !1) : null
        }),
      )
    t.d(n, {}, { Ee: u, Om: m, kI: p })
  },
  plSN(e, n, t) {
    var l = t("RqCy"),
      a = t("meUz"),
      i = t("SPnB"),
      s = t("g2p6"),
      r = t("X6Vn"),
      o = t("OWtl"),
      d = t("WFY2"),
      c = t("IkoU"),
      u = t("zyWd"),
      p = t("ZrPI")
    let m = "oai/apps/hasSeenAccountingPluginWelcome",
      g = (0, l.Es)(o.u, (e) => e.signal$(null, null))
    async function f(e, n, l, o = () => !0, c) {
      let h = AbortSignal.timeout(3e4),
        x = () => !h.aborted && o() && (0, u.jX)(e.get(u.Vm), l)
      try {
        let o = "install" === n,
          f = await (0, a._qC)((0, p.uC)(e, l, x, o), h)
        if (null == f) return !1
        let y = () => {
          if (!x() || !(0, p.YM)(e.get(p.YN), l, f)) return !1
          let n = (0, p.nJ)(e, l)
          return n.installedAt === f && n.settled
        }
        if (!y()) return !1
        let { AccountingSetupDialog: b } = await (0, a._qC)(
          t.e(96707).then(() => t("aTST")),
          h,
        )
        if (
          !y() ||
          (o &&
            !(await (async function (e, n, t) {
              if ((0, u.jX)(e.get(g), n)) return !1
              await (0, s.jP)(e, { bypassServerCache: !0, signal: t })
              let l = e.query.snapshot(s.s6).getData()?.seenAnnouncements
              return null != l && null == l[m] && !(0, u.jX)(e.get(g), n)
            })(e, l, h))) ||
          (c?.(e) === "checking" &&
            (await (0, a._qC)(
              e.when((e) => "checking" !== c(e)),
              h,
            )),
          !y() || (c && "eligible" !== c(e)) || (0, r.oY)(e, b))
        )
          return !1
        let v = o
        return (
          (0, r.qf)(
            e,
            b,
            {
              source: n,
              owner: l,
              installedAt: f,
              onPresented: o
                ? () => {
                    if (v) {
                      let n
                      ;((v = !1),
                        (n = e.get(i.o8)),
                        !(null == n || (0, u.jX)(e.get(g), l)) &&
                          (0, p.YM)(e.get(p.YN), l, f) &&
                          (0, p.nJ)(e, l).installedAt === f &&
                          (e.set(g, l),
                          (0, s.hs)(e, l.accountId, m, { userId: n, signal: AbortSignal.timeout(3e4) }).catch((e) => {
                            d.v.warning("Failed to record Accounting welcome", { safe: {}, sensitive: { error: e } })
                          })))
                    }
                  }
                : void 0,
            },
            {
              onDispose: () => {
                v = !1
              },
            },
          ),
          !0
        )
      } catch (e) {
        return (d.v.warning("Failed to open Accounting setup", { safe: {}, sensitive: { error: e } }), !1)
      }
    }
    t.d(
      n,
      {},
      {
        D: f,
        Q: function (e, n, t) {
          if (
            null != n.origin ||
            null != n.conversation ||
            null != n.pendingElicitationReply ||
            null != n.pluginRedirect ||
            n.appConnectOptions?.redirectAfter != null ||
            n.appConnectOptions?.redirectAfterNavigation != null ||
            null != n.postInstallPluginSuggestion ||
            null != n.postInstallConnectorSetup ||
            null != n.postInstallComposerPrefill ||
            null != n.postInstallNewConversation ||
            n.incentiveDecision?.accepted ||
            (null != n.incentiveDecision && !(0, c.KH)(e, n.incentiveDecision.identity))
          )
            return !1
          let l = e.get(u.Vm)
          return (
            null != l &&
            (null == n.requestId || n.membershipGeneration === l.generation) &&
            (null == n.hostedAccountId || n.hostedAccountId === l.accountId) &&
            f(e, "install", l, t)
          )
        },
      },
    )
  },
  zyWd(e, n, t) {
    var l = t("RqCy"),
      a = t("OiCI"),
      i = t("CWeU"),
      s = t("OWtl"),
      r = t("Qg7S")
    let o = (0, l.Ee)(s.u, (e, { get: n }) =>
      e.derived$(null, () => {
        let e = n(i.PO),
          t = n(a.Sk)
        return "chatgpt" !== e.authMethod ||
          e.authLoading ||
          e.accountLoading ||
          null == t ||
          e.authenticatedAccountId !== t ||
          e.accountId !== t ||
          null == e.authenticatedUserId
          ? null
          : { accountId: t, key: JSON.stringify([e.authenticatedUserId, t]), generation: n(i.EE) }
      }),
    )
    t.d(
      n,
      {},
      {
        Vm: o,
        jX: function (e, n) {
          return e?.key === n.key && e.generation === n.generation
        },
        s7: function (e, n) {
          let { user: t } = n.getContextHandle(),
            l = e(i.PO)
          return (
            t.userID === (l.userId ?? l.authenticatedUserId) &&
            (t.customIDs?.account_id ?? t.custom?.account_id) === l.accountId &&
            (0, r.z)(n)
          )
        },
      },
    )
  },
  ZrPI(e, n, t) {
    var l = t("RqCy"),
      a = t("OAVU"),
      i = t("OWtl"),
      s = t("loz7"),
      r = t("Epxj"),
      o = t("F6Qh"),
      d = t("wLje"),
      c = t("zyWd")
    function u(e) {
      return { accountId: e.accountId, hostId: r.h4, roots: void 0 }
    }
    let p = (0, l.vU)(i.u, (e, { scope: n }) => ({
      queryKey: ["accounting-setup", "membership", e.key, e.generation],
      staleTime: 1 / 0,
      retry: !1,
      queryFn: async () => {
        let t = n.get(r.qF, u(e))
        return (
          t.isFetching && (await t.refetch({ cancelRefetch: !1 })),
          !!(0, c.jX)(n.get(c.Vm), e) && (await t.refetch({ cancelRefetch: !1, throwOnError: !0 }), !0)
        )
      },
    }))
    function m({ plugin: e }) {
      return (
        e.remotePluginId === o._5 &&
        e.installed &&
        e.enabled &&
        "AVAILABLE" === e.installPolicy &&
        "AVAILABLE" === e.availability &&
        null == e.disabledReason &&
        null != e.installedAt &&
        e.installedAt > 0 &&
        Number.isFinite(e.installedAt)
      )
    }
    let g = (0, l.Ee)(i.u, (e, { get: n }) =>
        e.derived$(null, () => {
          let e = n(c.Vm)
          if (null == e || !n(d.Ee)) return null
          if (e.generation > 0 && !n(p, e).data) return
          let t = n(r.qF, u(e))
          return t.isSuccess ? (t.data.find(m) ?? null) : void 0
        }),
      ),
      f = (0, l.Ee)(i.u, (e, { get: n }) => e.derived$(null, () => "closed" !== n(s.Tx).kind)),
      h = (0, l.Ee)(i.u, (e, { get: n }) =>
        e.derived$(null, () => {
          let e = n(c.Vm),
            t = n(d.Om)
          return null == e || null == t || null == n(g) || n(f) ? null : { owner: n(d.kI) ? e : null, expose: t }
        }),
      ),
      x = (0, l.Ee)(i.u, (e, { get: n }) =>
        e.derived$(null, () => {
          let e = n(c.Vm)
          if (null == e || !n(d.kI) || null == n(d.Om)) return null
          let t = n(g)?.plugin.installedAt
          return null == t ? null : { owner: e, installedAt: t }
        }),
      )
    function y(e, n) {
      let { queryKey: t } = e.query.getOptions(r.qF, u(n)),
        l = e.queryClient.getQueryState(t)
      return {
        installedAt: l?.status === "success" ? l.data?.find(m)?.plugin.installedAt : null,
        settled: l?.fetchStatus === "idle" && !l.isInvalidated,
      }
    }
    t.d(
      n,
      {},
      {
        An: g,
        Mx: f,
        YM: function (e, n, t) {
          return e?.installedAt === t && (0, c.jX)(e.owner, n)
        },
        YN: x,
        nJ: y,
        uC: async function (e, n, t, l) {
          if (!t() || null == e.get(d.Om)) return null
          let i = e.get(g)?.plugin.installedAt
          if (
            (!l && null == i) ||
            (n.generation > 0 && (await e.queryClient.fetchQuery(e.query.getOptions(p, n)), !t()))
          )
            return null
          let s = e.get(r.qF, u(n)),
            o = y(e, n)
          if (
            ((s.isStale || !o.settled || null == o.installedAt) &&
              (await s.refetch({ cancelRefetch: !1 }),
              l && s.isFetching && t() && null == y(e, n).installedAt && (await s.refetch({ cancelRefetch: !1 }))),
            await new Promise((e) => a.jG.schedule(e)),
            !t())
          )
            return null
          let c = e.get(g)?.plugin.installedAt,
            m = y(e, n)
          return null != c && (l || c === i) && m.settled && m.installedAt === c && (!l || e.get(d.Om)?.()) ? c : null
        },
        vc: h,
      },
    )
  },
  bPLJ(e, n, t) {
    t.d(n, { W: () => M })
    var l = t("alUj"),
      a = t("niyd"),
      i = t("on57"),
      s = t("D0fc"),
      r = t("xs0G"),
      o = t("nucZ"),
      d = t("AApV"),
      c = t("Uokk"),
      u = t("VsZQ"),
      p = t("ZtSy"),
      m = t("bVeK"),
      g = t("T1PX"),
      f = t("NvEJ"),
      h = t("U6mT"),
      x = t("rCiO"),
      y = t("oeA4"),
      b = t("lsky"),
      v = t("B8LQ"),
      j = t("NCTS"),
      A = t("zWK0"),
      k = t("v2mk")
    let w = /^ {0,3}\[\^(?:\\[^\s]|[^\s[\]\\])+\]:/,
      _ = { extensions: [(0, A.T)()], mdastExtensions: [(0, j.C)()] },
      S = new b.Dz({
        gfm: !0,
        breaks: !0,
        extensions: [
          {
            name: "plugin-description-footnote",
            level: "block",
            start: (e) => /\n {0,3}\[\^(?:\\[^\s]|[^\s[\]\\])+\]:/.exec(e)?.index,
            tokenizer(e) {
              let n = w.exec(e)?.[0]
              if (null == n || (0, v.Y)(n, _).children[0]?.type !== "footnoteDefinition") return
              let t = e.length
              for (let n of e.matchAll(/\n {0,3}\[\^(?:\\[^\s]|[^\s[\]\\])+\]:/g))
                if ((0, v.Y)(n[0], _).children[0]?.type === "footnoteDefinition") {
                  t = n.index
                  break
                }
              let l = (0, v.Y)(e.slice(0, t), _).children[0],
                a = l?.type === "footnoteDefinition" ? l.position?.end.offset : void 0
              if (null != a) return { type: "plugin-description-footnote", raw: e.slice(0, a) }
            },
          },
        ],
      }),
      I = {
        ...(0, f.K)({ allowWideBlocks: !1, mediaComponent: void 0 }),
        img: () => null,
        table: function (e) {
          let n,
            t,
            i,
            s = (0, a.c)(7),
            { children: r } = e,
            o = (0, u.A)()
          return (
            s[0] !== o
              ? ((n = o.formatMessage({ id: "plugins.description.table", defaultMessage: "Description table" })),
                (s[0] = o),
                (s[1] = n))
              : (n = s[1]),
            s[2] !== r ? ((t = (0, l.jsx)(x.jh, { children: r })), (s[2] = r), (s[3] = t)) : (t = s[3]),
            s[4] !== n || s[5] !== t
              ? ((i = (0, l.jsx)("div", {
                  className: "my-3 max-w-full overflow-x-auto",
                  role: "region",
                  "aria-label": n,
                  tabIndex: 0,
                  "data-plugin-description-table": !0,
                  dir: "auto",
                  children: t,
                })),
                (s[4] = n),
                (s[5] = t),
                (s[6] = i))
              : (i = s[6]),
            i
          )
        },
        p: ({ children: e }) => (0, l.jsx)("p", { className: "my-2 font-content", dir: "auto", children: e }),
        pre: ({ children: e }) =>
          (0, l.jsx)("pre", {
            className:
              "my-3 overflow-x-auto rounded-lg bg-token-text-code-block-background p-3 [&>code]:rounded-none [&>code]:bg-transparent [&>code]:p-0",
            children: e,
          }),
        code: ({ children: e, inline: n }) =>
          n
            ? (0, l.jsx)("span", {
                className: "inline-markdown",
                "data-markdown-copy": "inline-code",
                dir: "ltr",
                children: e,
              })
            : (0, l.jsx)("code", { className: "font-mono text-sm", children: e }),
      }
    function M(e) {
      let n,
        t,
        u,
        f,
        x,
        b,
        v,
        j,
        A,
        w,
        _,
        M,
        P,
        C,
        E,
        R,
        U,
        T,
        L,
        D,
        O,
        $,
        z = (0, a.c)(53),
        { children: q, openTarget: W } = e,
        F = (0, d.useId)(),
        V = (0, d.useRef)(null),
        B = (0, d.useRef)(null),
        Y = (0, d.useRef)(!1)
      z[0] === Symbol.for("react.memo_cache_sentinel") ? ((n = new Set()), (z[0] = n)) : (n = z[0])
      let Q = (0, d.useRef)(n),
        K = (0, d.useRef)(0),
        G = (0, g.I)(),
        [H, J] = (0, d.useState)(!1),
        [X, Z] = (0, d.useState)(!1),
        ee = H ? 0.18 : 0.16,
        en = H ? 0.09 : 0.16,
        [et, el] = (0, d.useState)(null),
        ea = null != et && et.full > et.collapsed
      z[1] !== H
        ? ((t = (e) => {
            for (let e of Q.current) e.removeAttribute("inert")
            Q.current.clear()
            let n = V.current
            if (null == n || H) return
            let t = n.getBoundingClientRect(),
              l = 0 === n.offsetHeight ? 1 : t.height / n.offsetHeight,
              a = t.top + e * l
            for (let e of n.querySelectorAll(
              "a[href], p, ul, ol, li, blockquote, pre, tr, th, td, [data-plugin-description-table]",
            )) {
              let n = e.getBoundingClientRect(),
                t = e.matches("a[href]") ? n.bottom > a : n.top >= a
              !e.hasAttribute("inert") && t && (e.setAttribute("inert", ""), Q.current.add(e))
            }
          }),
          (z[1] = H),
          (z[2] = t))
        : (t = z[2])
      let ei = (0, d.useEffectEvent)(t)
      ;(z[3] !== ei
        ? ((u = () => {
            let e = V.current
            if (null == e) return
            let n = () => {
              let n = e.classList.contains("line-clamp-[15]")
              e.classList.remove("line-clamp-[15]")
              let t = e.scrollHeight,
                l = Array.from(e.querySelectorAll("pre"), N)
              for (let { element: e } of l) e.style.overflow = "visible"
              e.classList.add("line-clamp-[15]")
              let a = e.clientHeight
              if (null != e.querySelector("table")) {
                let n = Number.parseFloat(
                  getComputedStyle(e.querySelector("[data-markdown-text-style]") ?? e).lineHeight,
                )
                Number.isFinite(n) && (a = Math.min(a, 15 * n))
              }
              for (let { element: t, style: a } of (n || e.classList.remove("line-clamp-[15]"), l))
                null == a ? t.removeAttribute("style") : t.setAttribute("style", a)
              ;(el((e) => (e?.full === t && e.collapsed === a ? e : { full: t, collapsed: a })), ei(a))
            }
            n()
            let t = new ResizeObserver(n)
            return (t.observe(e), () => t.disconnect())
          }),
          (z[3] = ei),
          (z[4] = u))
        : (u = z[4]),
        z[5] !== q ? ((f = [q]), (z[5] = q), (z[6] = f)) : (f = z[6]),
        (0, d.useLayoutEffect)(u, f),
        z[7] !== et || z[8] !== ei
          ? ((x = () => {
              null != et && ei(et.collapsed)
            }),
            (z[7] = et),
            (z[8] = ei),
            (z[9] = x))
          : (x = z[9]),
        z[10] !== et || z[11] !== H ? ((b = [et, H]), (z[10] = et), (z[11] = H), (z[12] = b)) : (b = z[12]),
        (0, d.useLayoutEffect)(x, b),
        z[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = () => {
              let e = B.current
              Y.current && null != e && e.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" })
            }),
            (z[13] = v))
          : (v = z[13]))
      let es = v,
        er = X || void 0
      z[14] === Symbol.for("react.memo_cache_sentinel")
        ? ((j = (0, i.A)("overflow-clip", "viewport-fxNDLQ")), (z[14] = j))
        : (j = z[14])
      let eo = (H ? et?.full : et?.collapsed) ?? "auto",
        ed = H || !ea ? 1 : 0
      z[15] !== eo || z[16] !== ed
        ? ((A = { height: eo, "--description-fade": ed }), (z[15] = eo), (z[16] = ed), (z[17] = A))
        : (A = z[17])
      let ec = G ? 0 : ee
      z[18] === Symbol.for("react.memo_cache_sentinel") ? ((w = [0.22, 1, 0.36, 1]), (z[18] = w)) : (w = z[18])
      let eu = G ? 0 : en
      ;(z[19] !== eu ? ((_ = { duration: eu }), (z[19] = eu), (z[20] = _)) : (_ = z[20]),
        z[21] !== ec || z[22] !== _
          ? ((M = { duration: ec, ease: w, "--description-fade": _ }), (z[21] = ec), (z[22] = _), (z[23] = M))
          : (M = z[23]),
        z[24] === Symbol.for("react.memo_cache_sentinel")
          ? ((P = () => {
              let e = K.current
              r.Gt.postRender(() => {
                e === K.current && (es(), (Y.current = !1), Z(!1))
              })
            }),
            (z[24] = P))
          : (P = z[24]))
      let ep = null == et && "line-clamp-[15]"
      if (
        (z[25] !== ep ? ((C = (0, i.A)(ep)), (z[25] = ep), (z[26] = C)) : (C = z[26]),
        z[27] === Symbol.for("react.memo_cache_sentinel") ? ((E = { kind: "small" }), (z[27] = E)) : (E = z[27]),
        z[28] !== q)
      )
        ((R = (function e(n) {
          return n
            .filter((e) => !(0, k.E)(e.type, "html", "image"))
            .map((n) => {
              if ((0, k.E)(n.type, "heading", "hr", "plugin-description-footnote")) {
                let e = n.raw.trimEnd()
                return {
                  type: "paragraph",
                  raw: n.raw,
                  text: e,
                  tokens: e
                    .split("\n")
                    .flatMap((e, n) => [
                      ...(0 === n ? [] : [{ type: "br", raw: "\n" }]),
                      { type: "text", raw: e, text: (0, y.encodeXML)(e) },
                    ]),
                }
              }
              return "table" === n.type
                ? {
                    ...n,
                    header: n.header.map((n) => ({ ...n, tokens: e(n.tokens) })),
                    rows: n.rows.map((n) => n.map((n) => ({ ...n, tokens: e(n.tokens) }))),
                  }
                : "checkbox" === n.type
                  ? { type: "text", raw: n.raw, text: n.raw }
                  : "list" === n.type
                    ? {
                        ...n,
                        items: n.items.map((n) => {
                          let t = e(n.tokens),
                            l = t[0]
                          if ((0, k.E)(l?.type, "text", "paragraph")) {
                            let e = l.tokens,
                              n = e?.[0]
                            null != e &&
                              n?.type === "text" &&
                              /^\[[ xX]\]$/.test(n.raw) &&
                              (1 === e.length || (e[1]?.type === "br" && e[1].raw.startsWith(" "))) &&
                              e.splice(0, 2, { type: "text", raw: n.raw, text: n.raw + " " })
                          }
                          return { ...n, task: !1, checked: void 0, tokens: t }
                        }),
                      }
                    : "tokens" in n && n.tokens
                      ? { ...n, tokens: e(n.tokens) }
                      : n
            })
            .filter(
              (e) =>
                "link" !== e.type ||
                (function e(n) {
                  return "tokens" in n && n.tokens
                    ? n.tokens.some(e)
                    : "text" in n &&
                        "string" == typeof n.text &&
                        ("codespan" === n.type ? n.text : (0, s.hl)(n.text)).trim().length > 0
                })(e),
            )
        })(S.lexer(q))),
          (z[28] = q),
          (z[29] = R))
      else R = z[29]
      return (
        z[30] !== W
          ? ((U = () => ({
              ...I,
              a: (e) => {
                let { children: n, href: t, title: a } = e
                return t
                  ? (0, l.jsx)(p.G, {
                      className: "hover:opacity-70 focus-visible:opacity-70",
                      href: t,
                      title: a,
                      initiator: "markdown_link_click",
                      openTarget: W,
                      underline: "always",
                      children: n,
                    })
                  : (0, l.jsx)(l.Fragment, { children: n })
              },
            })),
            (z[30] = W),
            (z[31] = U))
          : (U = z[31]),
        z[32] !== R || z[33] !== U
          ? ((T = (0, l.jsx)(h.T, { textStyle: E, renderText: s.hl, tokens: R, getDefaultComponents: U })),
            (z[32] = R),
            (z[33] = U),
            (z[34] = T))
          : (T = z[34]),
        z[35] !== C || z[36] !== T
          ? ((L = (0, l.jsx)("div", { ref: V, className: C, children: T })), (z[35] = C), (z[36] = T), (z[37] = L))
          : (L = z[37]),
        z[38] !== F || z[39] !== A || z[40] !== M || z[41] !== L
          ? ((D = (0, l.jsx)(o.P.div, {
              id: F,
              className: j,
              initial: !1,
              animate: A,
              transition: M,
              onUpdate: es,
              onAnimationComplete: P,
              children: L,
            })),
            (z[38] = F),
            (z[39] = A),
            (z[40] = M),
            (z[41] = L),
            (z[42] = D))
          : (D = z[42]),
        z[43] !== F || z[44] !== ee || z[45] !== ea || z[46] !== H || z[47] !== G
          ? ((O =
              ea || H
                ? (0, l.jsxs)("button", {
                    ref: B,
                    className:
                      "mt-4 flex cursor-interaction scroll-my-4 items-center gap-1 text-sm text-secondary select-none hover:underline",
                    type: "button",
                    "aria-controls": F,
                    "aria-expanded": H,
                    onClick: () => {
                      ;((K.current = K.current + 1), Z(!0), (Y.current = H), J(!H))
                    },
                    children: [
                      H
                        ? (0, l.jsx)(c.A, { id: "plugins.description.showLess", defaultMessage: "Show less" })
                        : (0, l.jsx)(c.A, { id: "plugins.description.showMore", defaultMessage: "Show more" }),
                      (0, l.jsx)(o.P.span, {
                        "aria-hidden": !0,
                        initial: !1,
                        animate: { rotate: 180 * !!H },
                        transition: { duration: G ? 0 : ee, ease: [0.22, 1, 0.36, 1] },
                        children: (0, l.jsx)(m.Aq_, {}),
                      }),
                    ],
                  })
                : null),
            (z[43] = F),
            (z[44] = ee),
            (z[45] = ea),
            (z[46] = H),
            (z[47] = G),
            (z[48] = O))
          : (O = z[48]),
        z[49] !== D || z[50] !== O || z[51] !== er
          ? (($ = (0, l.jsxs)("div", { "data-plugin-description-transitioning": er, children: [D, O] })),
            (z[49] = D),
            (z[50] = O),
            (z[51] = er),
            (z[52] = $))
          : ($ = z[52]),
        $
      )
    }
    function N(e) {
      return { element: e, style: e.getAttribute("style") }
    }
  },
  oVqR(e, n, t) {
    var l = t("alUj"),
      a = t("niyd"),
      i = t("H5Qk"),
      s = t("Uokk"),
      r = t("FrrB"),
      o = t("TOYJ")
    let d = (0, i.YK)({
      missing: { id: "plugins.detail.missing", defaultMessage: "Plugin not found" },
      missingDescription: {
        id: "plugins.detail.missingDescription",
        defaultMessage: "This plugin could not be loaded from its marketplace entry.",
      },
      error: { id: "plugins.detail.errorTitle", defaultMessage: "Failed to load plugin" },
      editDenied: { id: "plugins.editor.editDenied", defaultMessage: "You don't have edit access to this plugin" },
    })
    t.d(
      n,
      {},
      {
        PluginDetailEmptyState: function (e) {
          let n,
            t,
            i,
            c,
            u = (0, a.c)(9),
            { description: p, state: m } = e,
            g = d[m]
          return (
            u[0] !== g ? ((n = (0, l.jsx)(s.A, { ...g })), (u[0] = g), (u[1] = n)) : (n = u[1]),
            u[2] !== p || u[3] !== m
              ? ((t = p ?? ("missing" === m ? (0, l.jsx)(s.A, { ...d.missingDescription }) : void 0)),
                (u[2] = p),
                (u[3] = m),
                (u[4] = t))
              : (t = u[4]),
            u[5] === Symbol.for("react.memo_cache_sentinel")
              ? ((i = (0, l.jsx)(o.A, { "aria-hidden": !0, className: "h-20 w-auto text-tertiary" })), (u[5] = i))
              : (i = u[5]),
            u[6] !== n || u[7] !== t
              ? ((c = (0, l.jsx)("div", {
                  className: "flex min-h-0 flex-1 items-center justify-center py-8",
                  children: (0, l.jsx)(r.A, { title: n, description: t, illustration: i }),
                })),
                (u[6] = n),
                (u[7] = t),
                (u[8] = c))
              : (c = u[8]),
            c
          )
        },
      },
    )
  },
  LLDK(e, n, t) {
    t.d(n, { o: () => e5 })
    var l = t("alUj"),
      a = t("niyd"),
      i = t("bTvG"),
      s = t("JyQW"),
      r = t("UK4N"),
      o = t("hdtQ"),
      d = t("Ab4H"),
      c = t("aIId"),
      u = t("Qj3r"),
      p = t("on57"),
      m = t("fo2r"),
      g = t("meUz"),
      f = t("OZum"),
      h = t("AApV"),
      x = t("H5Qk"),
      y = t("VsZQ"),
      b = t("Uokk"),
      v = t("To5n")
    t("fVOX")
    var j = t("Xjxo"),
      A = t("oo2L"),
      k = t("hOO0"),
      w = t("u2dk"),
      _ = t("uc7r"),
      S = t("tqYT"),
      I = t("OiCI"),
      M = t("odKs"),
      N = t("FvYa"),
      P = t("ygO2"),
      C = t("aEel"),
      E = t("StdV"),
      R = t("OXR4"),
      U = t("Ot7V"),
      T = t("aQvR"),
      L = t("HOLv"),
      D = t("bVeK"),
      O = t("UxN3"),
      $ = t("F0xz"),
      z = t("oQwr"),
      q = t("w31X"),
      W = t("Xi11"),
      F = t("FWqt"),
      V = t("A2O5"),
      B = t("gR6t"),
      Y = t("b5zp"),
      Q = t("JSKx"),
      K = t("hCxS"),
      G = t("xI9w"),
      H = t("yHWn"),
      J = t("WU1E"),
      X = t("bPLJ"),
      Z = t("E9TF"),
      ee = t("EEop"),
      en = t("OWtl"),
      et = t("AN2V")
    t("G5p6")
    var el = t("bb3f"),
      ea = t("hZax"),
      ei = t("WFY2"),
      es = t("F6Qh"),
      er = t("RqCy"),
      eo = t("PGrW"),
      ed = t("SGsN"),
      ec = t("aXWg"),
      eu = t("nlNF"),
      ep = t("ksAc"),
      em = t("plSN"),
      eg = t("zyWd"),
      ef = t("ZrPI")
    function eh() {
      let e,
        n,
        t,
        i,
        s,
        r,
        o,
        d,
        c,
        u = (0, a.c)(23),
        p = (0, er.gh)(en.u),
        m = (0, y.A)(),
        [g, f] = (0, h.useState)(null),
        x = (0, eo.L7)((0, er.yv)(ef.vc)),
        v = (0, eo.No)((0, er.yv)(null != x ? ec.s : null)) ?? !1
      ;(u[0] !== x || u[1] !== p || u[2] !== v
        ? ((e = () => {
            v && p.get(ef.vc) === x && x?.expose()
          }),
          (n = [x, p, v]),
          (u[0] = x),
          (u[1] = p),
          (u[2] = v),
          (u[3] = e),
          (u[4] = n))
        : ((e = u[3]), (n = u[4])),
        (0, h.useEffect)(e, n))
      let j = x?.owner
      if (
        (u[5] !== j || u[6] !== p || u[7] !== v
          ? ((t = () => {
              v && null != j && (0, ep.p)(p, { source: "detail", screen: "plugin_detail", event: "view" })
            }),
            (i = [j, p, v]),
            (u[5] = j),
            (u[6] = p),
            (u[7] = v),
            (u[8] = t),
            (u[9] = i))
          : ((t = u[8]), (i = u[9])),
        (0, h.useEffect)(t, i),
        null == j)
      )
        return null
      u[10] !== m || u[11] !== j || u[12] !== p
        ? ((s = async () => {
            let e = p.get(eu.Jw),
              n = () => p.get(eu.Jw) === e && !p.get(ef.Mx)
            ;(f(j), (0, ep.p)(p, { source: "detail", screen: "plugin_detail", event: "click", action: "open" }))
            let t = await (0, em.D)(p, "detail", j, n)
            ;(f((e) => (e === j ? null : e)),
              !t &&
                n() &&
                (0, eg.jX)(p.get(eg.Vm), j) &&
                p
                  .get(ed.Id)
                  .danger(
                    m.formatMessage({
                      id: "plugins.accountingSetup.reopenError",
                      defaultMessage: "Couldn\u2019t open Accounting setup. Refresh and try again.",
                    }),
                    { errorAnalytics: { toastId: "plugins.accountingSetup.reopenError" } },
                  ))
          }),
          (u[10] = m),
          (u[11] = j),
          (u[12] = p),
          (u[13] = s))
        : (s = u[13])
      let A = s
      return (
        u[14] !== g || u[15] !== j ? ((r = (0, eg.jX)(g, j)), (u[14] = g), (u[15] = j), (u[16] = r)) : (r = u[16]),
        u[17] !== A ? ((o = () => void A()), (u[17] = A), (u[18] = o)) : (o = u[18]),
        u[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, l.jsx)(b.A, { id: "plugins.accountingSetup.reopen", defaultMessage: "Set up Accounting" })),
            (u[19] = d))
          : (d = u[19]),
        u[20] !== r || u[21] !== o
          ? ((c = (0, l.jsx)(P.$, { color: "secondary", size: "toolbar", loading: r, onClick: o, children: d })),
            (u[20] = r),
            (u[21] = o),
            (u[22] = c))
          : (c = u[22]),
        c
      )
    }
    var ex = t("SaEY"),
      ey = t("Bfv4"),
      eb = t("h2u4"),
      ev = t("MX3C"),
      ej = t("sRVH"),
      eA = t("tlx5"),
      ek = t("Epxj")
    function ew(e) {
      let n,
        t,
        i,
        s,
        r,
        o,
        d,
        c = (0, a.c)(21)
      c[0] !== e
        ? (({ className: n, muted: i, ...t } = e), (c[0] = e), (c[1] = n), (c[2] = t), (c[3] = i))
        : ((n = c[1]), (t = c[2]), (i = c[3]))
      let u = void 0 !== i && i
      if (c[4] !== n || c[5] !== u || c[6] !== t) {
        r = Symbol.for("react.early_return_sentinel")
        e: if (
          ((s = (0, p.A)(
            "h-8 min-w-0 items-center gap-1 rounded-full border ps-2 pe-3 py-0 text-sm leading-[18px] whitespace-nowrap select-none",
            u ? "border-transparent bg-text/5 text-tertiary" : "border-default bg-surface",
            "span" !== t.as &&
              (u
                ? "not-disabled:not-aria-disabled:hover:bg-text/10 data-[state=open]:bg-text/10"
                : "not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover"),
            n,
          )),
          "span" === t.as)
        ) {
          let e
          if (c[9] !== t) {
            let { as: n, ...l } = t
            ;((e = l), (c[9] = t), (c[10] = e))
          } else e = c[10]
          r = (0, l.jsx)("span", { className: (0, p.A)("inline-flex", s), ...e })
          break e
        }
        ;((c[4] = n), (c[5] = u), (c[6] = t), (c[7] = s), (c[8] = r))
      } else ((s = c[7]), (r = c[8]))
      if (r !== Symbol.for("react.early_return_sentinel")) return r
      if ("a" === t.as) {
        let e, n
        if (c[11] !== t) {
          let { as: n, ...l } = t
          ;((e = l), (c[11] = t), (c[12] = e))
        } else e = c[12]
        return (
          c[13] !== s || c[14] !== e
            ? ((n = (0, l.jsx)(P.z, { className: s, ...e, unstyled: !0 })), (c[13] = s), (c[14] = e), (c[15] = n))
            : (n = c[15]),
          n
        )
      }
      if (c[16] !== t) {
        let { as: e, ...n } = t
        ;((o = n), (c[16] = t), (c[17] = o))
      } else o = c[17]
      return (
        c[18] !== o || c[19] !== s
          ? ((d = (0, l.jsx)(P.$, { className: s, ...o, unstyled: !0 })), (c[18] = o), (c[19] = s), (c[20] = d))
          : (d = c[20]),
        d
      )
    }
    function e_(e) {
      let n,
        t,
        i,
        s,
        r,
        o,
        d,
        c,
        u,
        m,
        g,
        f,
        x,
        v,
        j,
        A,
        k,
        w,
        _,
        S = (0, a.c)(63),
        { group: I, hostId: M } = e,
        N = (0, y.A)()
      S[0] !== M ? ((n = { hostId: M, roots: void 0, resolveActiveRoots: !0 }), (S[0] = M), (S[1] = n)) : (n = S[1])
      let { data: P } = (0, ek.Kj)(n)
      if (S[2] !== I.providers || S[3] !== P) {
        let e
        ;(S[5] !== P
          ? ((e = (e) => ({
              ...e,
              is_installed:
                P?.some((n) => {
                  let { plugin: t } = n
                  return t.installed && (t.remotePluginId ?? t.shareContext?.remotePluginId) === e.plugin_id
                }) ?? null,
            })),
            (S[5] = P),
            (S[6] = e))
          : (e = S[6]),
          (t = I.providers.map(e)),
          (S[2] = I.providers),
          (S[3] = P),
          (S[4] = t))
      } else t = S[4]
      let C = t,
        E = (0, h.useId)(),
        R = (0, h.useRef)(null),
        U = (0, h.useRef)(null),
        T = (0, h.useRef)(null),
        L = (0, h.useRef)(null),
        [D, O] = (0, h.useState)(C.length),
        [$, z] = (0, h.useState)(!1)
      ;(S[7] !== $ || S[8] !== C.length
        ? ((i = () => {
            let e = R.current,
              n = U.current
            if (null == e || null == n) return
            let t = () => {
              let t = Array.from(n.children),
                l = t.pop()
              if (!(l instanceof HTMLElement)) return
              let a = (function (e, n, t, l) {
                if (e.reduce((e, n) => e + n, 0) + Math.max(0, e.length - 1) * l <= n) return e.length
                let a = t,
                  i = 0
                for (let t of e) {
                  if (a + l + t > n) break
                  ;((a += l + t), i++)
                }
                return i
              })(t.map(eI), e.clientWidth, l.offsetWidth, Number.parseFloat(getComputedStyle(e).columnGap) || 0)
              if (!$) {
                let n = Array.from(e.querySelectorAll("[data-dependency-chip]")).findIndex(
                  (n) => n === e.ownerDocument.activeElement,
                )
                ;(n >= a && n >= 0 && (L.current = "overflow"),
                  a === C.length && e.ownerDocument.activeElement === T.current && (L.current = 0))
              }
              O(a)
            }
            t()
            let l = new ResizeObserver(t)
            for (let t of (l.observe(e), n.children)) l.observe(t)
            return () => l.disconnect()
          }),
          (S[7] = $),
          (S[8] = C.length),
          (S[9] = i))
        : (i = S[9]),
        S[10] !== $ || S[11] !== C ? ((s = [C, $]), (S[10] = $), (S[11] = C), (S[12] = s)) : (s = S[12]),
        (0, h.useLayoutEffect)(i, s),
        S[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = () => {
              let e = L.current
              if (((L.current = null), "overflow" === e)) T.current?.focus()
              else if (null != e) {
                let n = Array.from(R.current?.querySelectorAll("[data-dependency-chip]") ?? [])
                ;(n[e] ?? T.current ?? R.current)?.focus()
              }
            }),
            (S[13] = r))
          : (r = S[13]),
        S[14] !== $ || S[15] !== D ? ((o = [D, $]), (S[14] = $), (S[15] = D), (S[16] = o)) : (o = S[16]),
        (0, h.useLayoutEffect)(r, o),
        S[17] !== C.length || S[18] !== D
          ? ((d = (e) => {
              ;((L.current = e ? D : 0), !e && D < C.length && (L.current = "overflow"), z(e))
            }),
            (S[17] = C.length),
            (S[18] = D),
            (S[19] = d))
          : (d = S[19]))
      let q = d,
        W = Math.max(0, C.length - D),
        F = $ ? "items-start" : "items-center"
      ;(S[20] !== F ? ((c = (0, p.A)("flex min-w-0 gap-4", F)), (S[20] = F), (S[21] = c)) : (c = S[21]),
        S[22] !== I.label || S[23] !== E
          ? ((u = (0, l.jsx)("dt", {
              id: E,
              className: "w-1/3 shrink-0 text-sm break-words text-secondary sm:w-32",
              children: I.label,
            })),
            (S[22] = I.label),
            (S[23] = E),
            (S[24] = u))
          : (u = S[24]))
      let V = $ && "flex-wrap"
      if (
        (S[25] !== V ? ((m = (0, p.A)("flex min-w-0 items-center gap-2", V)), (S[25] = V), (S[26] = m)) : (m = S[26]),
        S[27] !== q || S[28] !== $
          ? ((g = (e) => {
              $ && "Escape" === e.key && (e.preventDefault(), q(!1))
            }),
            (S[27] = q),
            (S[28] = $),
            (S[29] = g))
          : (g = S[29]),
        S[30] !== M || S[31] !== $ || S[32] !== C || S[33] !== D)
      ) {
        let e
        ;(S[35] !== M
          ? ((e = (e) => (0, l.jsx)(eM, { provider: e, hostId: M }, e.plugin_id)), (S[35] = M), (S[36] = e))
          : (e = S[36]),
          (f = C.slice(0, $ ? C.length : D).map(e)),
          (S[30] = M),
          (S[31] = $),
          (S[32] = C),
          (S[33] = D),
          (S[34] = f))
      } else f = S[34]
      return (
        S[37] !== q || S[38] !== I.label || S[39] !== W || S[40] !== N || S[41] !== $
          ? ((x =
              (W > 0 || $) &&
              (0, l.jsx)(ew, {
                ref: T,
                className: "max-w-full shrink-0",
                "aria-expanded": $,
                "aria-label": $
                  ? N.formatMessage(
                      { id: "plugins.dependencies.collapseLabel", defaultMessage: "Show fewer plugins in {category}" },
                      { category: I.label },
                    )
                  : N.formatMessage(
                      {
                        id: "plugins.dependencies.expandLabel",
                        defaultMessage:
                          "{count, plural, one {Show # more plugin in {category}} other {Show # more plugins in {category}}}",
                      },
                      { count: W, category: I.label },
                    ),
                onClick: () => q(!$),
                children: $
                  ? (0, l.jsx)(b.A, { id: "plugins.dependencies.collapse", defaultMessage: "Show less" })
                  : (0, l.jsx)(b.A, {
                      id: "plugins.dependencies.overflow",
                      defaultMessage: "+{count, number}",
                      values: { count: W },
                    }),
              })),
            (S[37] = q),
            (S[38] = I.label),
            (S[39] = W),
            (S[40] = N),
            (S[41] = $),
            (S[42] = x))
          : (x = S[42]),
        S[43] !== E || S[44] !== m || S[45] !== g || S[46] !== f || S[47] !== x
          ? ((v = (0, l.jsxs)("div", {
              ref: R,
              role: "group",
              "aria-labelledby": E,
              tabIndex: -1,
              className: m,
              onKeyDown: g,
              children: [f, x],
            })),
            (S[43] = E),
            (S[44] = m),
            (S[45] = g),
            (S[46] = f),
            (S[47] = x),
            (S[48] = v))
          : (v = S[48]),
        S[49] !== C ? ((j = C.map(eS)), (S[49] = C), (S[50] = j)) : (j = S[50]),
        S[51] !== C.length
          ? ((A = (0, l.jsx)(ew, {
              className: "shrink-0",
              tabIndex: -1,
              children: (0, l.jsx)(b.A, {
                id: "plugins.dependencies.overflow",
                defaultMessage: "+{count, number}",
                values: { count: C.length },
              }),
            })),
            (S[51] = C.length),
            (S[52] = A))
          : (A = S[52]),
        S[53] !== j || S[54] !== A
          ? ((k = (0, l.jsxs)("div", {
              ref: U,
              "aria-hidden": !0,
              inert: !0,
              className:
                "pointer-events-none invisible absolute inset-x-0 top-0 flex h-0 items-center gap-2 overflow-hidden",
              children: [j, A],
            })),
            (S[53] = j),
            (S[54] = A),
            (S[55] = k))
          : (k = S[55]),
        S[56] !== v || S[57] !== k
          ? ((w = (0, l.jsxs)("dd", { className: "relative min-w-0 flex-1", children: [v, k] })),
            (S[56] = v),
            (S[57] = k),
            (S[58] = w))
          : (w = S[58]),
        S[59] !== u || S[60] !== w || S[61] !== c
          ? ((_ = (0, l.jsxs)("div", { className: c, children: [u, w] })),
            (S[59] = u),
            (S[60] = w),
            (S[61] = c),
            (S[62] = _))
          : (_ = S[62]),
        _
      )
    }
    function eS(e) {
      return (0, l.jsx)(
        ew,
        { className: "shrink-0", as: "span", children: (0, l.jsx)(eN, { provider: e }) },
        e.plugin_id,
      )
    }
    function eI(e) {
      return e instanceof HTMLElement ? e.offsetWidth : 0
    }
    function eM(e) {
      let n,
        t,
        i,
        r,
        o,
        d,
        c,
        u,
        p,
        m = (0, a.c)(36),
        { provider: f, hostId: x } = e,
        b = (0, y.A)(),
        j = (0, v.Zp)(),
        A = (0, v.zy)(),
        k = (0, h.useRef)(!1)
      m[0] !== b || m[1] !== f
        ? ((n = (function (e, n) {
            switch (n.availability_status?.reason) {
              case "disabled_by_admin":
                return e.formatMessage({ id: "plugins.dependencies.adminStatus", defaultMessage: "Disabled by admin" })
              case "plan_not_eligible":
                return e.formatMessage({
                  id: "plugins.dependencies.planStatus",
                  defaultMessage: "Not available on your plan",
                })
              case "workspace_setup_required":
                return e.formatMessage({
                  id: "plugins.dependencies.setupStatus",
                  defaultMessage: "Requires admin setup",
                })
              case "workspace_required":
                return e.formatMessage({
                  id: "plugins.dependencies.workspaceStatus",
                  defaultMessage: "Requires a workspace",
                })
              case "unavailable":
                return e.formatMessage({
                  id: "plugins.dependencies.unavailableStatus",
                  defaultMessage: "Not available",
                })
              case void 0:
                if (!1 === n.is_enabled)
                  return e.formatMessage({ id: "plugins.dependencies.disabledStatus", defaultMessage: "Not available" })
                return !0 === n.is_installed
                  ? e.formatMessage({ id: "plugins.dependencies.installedStatus", defaultMessage: "Installed" })
                  : void 0
            }
          })(b, f)),
          (m[0] = b),
          (m[1] = f),
          (m[2] = n))
        : (n = m[2])
      let w = n,
        _ = !1 === f.is_enabled || null != f.availability_status,
        S = _ ? w : void 0,
        I = f.navigation?.kind === "plugin_detail" && f.navigation.plugin_id === f.plugin_id
      m[3] !== x || m[4] !== A.search || m[5] !== f.plugin_id
        ? ((t = (0, g.Ctf)({ hostId: x, pluginId: f.plugin_id, browseSearch: A.search })),
          (m[3] = x),
          (m[4] = A.search),
          (m[5] = f.plugin_id),
          (m[6] = t))
        : (t = m[6])
      let M = (0, v.$P)(t)
      m[7] === Symbol.for("react.memo_cache_sentinel")
        ? ((i = (e) => {
            if (null == e) return
            let n = e.parentElement
            return (
              k.current && n?.focus(),
              (k.current = !1),
              () => {
                k.current = n === e.ownerDocument.activeElement
              }
            )
          }),
          (m[7] = i))
        : (i = m[7])
      let N = i
      if (!I && null == S) {
        let e, n
        return (
          m[8] !== f ? ((e = (0, l.jsx)(eN, { provider: f, onNameMount: N })), (m[8] = f), (m[9] = e)) : (e = m[9]),
          m[10] !== w || m[11] !== e
            ? ((n = (0, l.jsx)(ew, {
                className: "max-w-full shrink-0",
                as: "span",
                "data-dependency-chip": !0,
                "aria-description": w,
                tabIndex: -1,
                children: e,
              })),
              (m[10] = w),
              (m[11] = e),
              (m[12] = n))
            : (n = m[12]),
          n
        )
      }
      return (
        m[13] !== I || m[14] !== M
          ? ((r = I ? { as: "a", href: M } : { as: "button" }), (m[13] = I), (m[14] = M), (m[15] = r))
          : (r = m[15]),
        m[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (e) => {
              k.current && e.preventDefault()
            }),
            (m[16] = o))
          : (o = m[16]),
        m[17] !== I ||
        m[18] !== x ||
        m[19] !== A.search ||
        m[20] !== j ||
        m[21] !== f.display_name ||
        m[22] !== f.plugin_id
          ? ((d = I
              ? (e) => {
                  ;(0, eA.y)(e, () => {
                    j((0, g.Ctf)({ hostId: x, pluginId: f.plugin_id, browseSearch: A.search }), {
                      state: { pluginDisplayName: f.display_name },
                    })
                  })
                }
              : void 0),
            (m[17] = I),
            (m[18] = x),
            (m[19] = A.search),
            (m[20] = j),
            (m[21] = f.display_name),
            (m[22] = f.plugin_id),
            (m[23] = d))
          : (d = m[23]),
        m[24] !== f ? ((c = (0, l.jsx)(eN, { provider: f, onNameMount: N })), (m[24] = f), (m[25] = c)) : (c = m[25]),
        m[26] !== w || m[27] !== _ || m[28] !== f.display_name || m[29] !== r || m[30] !== d || m[31] !== c
          ? ((u = (0, l.jsx)(ew, {
              className: "max-w-full shrink-0",
              ...r,
              allowShrink: !0,
              muted: _,
              "data-dependency-chip": !0,
              "aria-label": f.display_name,
              "aria-description": w,
              onFocus: o,
              onClick: d,
              children: c,
            })),
            (m[26] = w),
            (m[27] = _),
            (m[28] = f.display_name),
            (m[29] = r),
            (m[30] = d),
            (m[31] = c),
            (m[32] = u))
          : (u = m[32]),
        m[33] !== S || m[34] !== u
          ? ((p = (0, l.jsx)(s.m, { content: S, children: u })), (m[33] = S), (m[34] = u), (m[35] = p))
          : (p = m[35]),
        p
      )
    }
    function eN(e) {
      let n,
        t,
        i,
        s,
        r,
        o,
        d,
        c = (0, a.c)(20),
        { provider: u, onNameMount: m } = e,
        g = !1 === u.is_enabled || null != u.availability_status,
        f = g && "opacity-40 grayscale"
      ;(c[0] !== f ? ((n = (0, p.A)("size-5 shrink-0", f)), (c[0] = f), (c[1] = n)) : (n = c[1]),
        c[2] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, l.jsx)(D.wdY, {})), (c[2] = t)) : (t = c[2]),
        c[3] !== u.icon_url || c[4] !== u.icon_url_dark || c[5] !== n
          ? ((i = (0, l.jsx)(N.R, {
              className: n,
              alt: "",
              logoUrl: u.icon_url,
              logoDarkUrl: u.icon_url_dark,
              fallback: t,
            })),
            (c[3] = u.icon_url),
            (c[4] = u.icon_url_dark),
            (c[5] = n),
            (c[6] = i))
          : (i = c[6]))
      let h = g && "text-tertiary"
      return (
        c[7] !== h ? ((s = (0, p.A)("truncate", h)), (c[7] = h), (c[8] = s)) : (s = c[8]),
        c[9] !== m || c[10] !== u.display_name || c[11] !== s
          ? ((r = (0, l.jsx)("span", { ref: m, className: s, children: u.display_name })),
            (c[9] = m),
            (c[10] = u.display_name),
            (c[11] = s),
            (c[12] = r))
          : (r = c[12]),
        c[13] !== g || c[14] !== u.is_installed
          ? ((o = g || !0 !== u.is_installed ? null : (0, l.jsx)(D.ALZ, { className: "text-tertiary" })),
            (c[13] = g),
            (c[14] = u.is_installed),
            (c[15] = o))
          : (o = c[15]),
        c[16] !== i || c[17] !== r || c[18] !== o
          ? ((d = (0, l.jsxs)(l.Fragment, { children: [i, r, o] })), (c[16] = i), (c[17] = r), (c[18] = o), (c[19] = d))
          : (d = c[19]),
        d
      )
    }
    function eP(e) {
      let n,
        t = (0, a.c)(8),
        { dependencies: i, hostId: s, isError: r, onRetry: o } = e
      if (r) {
        let e, n, a, i
        return (
          t[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(b.A, { id: "plugins.dependencies.heading", defaultMessage: "Works with" })), (t[0] = e))
            : (e = t[0]),
          t[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, l.jsx)(b.A, {
                id: "plugins.dependencies.error",
                defaultMessage: "Couldn\u2019t load dependencies",
              })),
              (t[1] = n))
            : (n = t[1]),
          t[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, l.jsx)(b.A, { id: "plugins.dependencies.retry", defaultMessage: "Retry" })), (t[2] = a))
            : (a = t[2]),
          t[3] !== o
            ? ((i = (0, l.jsx)(R.J, {
                showDivider: !1,
                title: e,
                children: (0, l.jsxs)("div", {
                  className: "flex items-center justify-between gap-4 text-sm text-secondary",
                  children: [n, (0, l.jsx)(P.$, { color: "secondary", onClick: o, children: a })],
                }),
              })),
              (t[3] = o),
              (t[4] = i))
            : (i = t[4]),
          i
        )
      }
      return (
        t[5] !== i || t[6] !== s
          ? ((n = (0, l.jsx)(eC, { hostId: s, dependencies: i })), (t[5] = i), (t[6] = s), (t[7] = n))
          : (n = t[7]),
        n
      )
    }
    function eC(e) {
      let n,
        t,
        i,
        s,
        r,
        o,
        d,
        c,
        u,
        p = (0, a.c)(21),
        { dependencies: m, hostId: g } = e
      if (null == m) return null
      if (p[0] !== m || p[1] !== g) {
        d = Symbol.for("react.early_return_sentinel")
        e: {
          let e,
            a = (function (e) {
              let n = new Map()
              for (let t of e)
                for (let e of t.categories) {
                  let l = n.get(e.id)
                  ;(null == l && ((l = { ...e, providers: [] }), n.set(e.id, l)),
                    l.providers.some((e) => e.plugin_id === t.plugin_id) || l.providers.push(t))
                }
              return [...n.values()]
            })(m)
          if (0 === a.length) {
            d = null
            break e
          }
          ;((n = R.J),
            (s = "plugin-dependencies"),
            (r = !1),
            p[9] === Symbol.for("react.memo_cache_sentinel")
              ? ((o = (0, l.jsx)(b.A, { id: "plugins.dependencies.heading", defaultMessage: "Works with" })),
                (p[9] = o))
              : (o = p[9]),
            (t = "flex min-w-0 flex-col gap-3 select-none"),
            p[10] !== g
              ? ((e = (e) => (0, l.jsx)(e_, { group: e, hostId: g }, e.id)), (p[10] = g), (p[11] = e))
              : (e = p[11]),
            (i = a.map(e)))
        }
        ;((p[0] = m), (p[1] = g), (p[2] = n), (p[3] = t), (p[4] = i), (p[5] = s), (p[6] = r), (p[7] = o), (p[8] = d))
      } else ((n = p[2]), (t = p[3]), (i = p[4]), (s = p[5]), (r = p[6]), (o = p[7]), (d = p[8]))
      return d !== Symbol.for("react.early_return_sentinel")
        ? d
        : (p[12] !== t || p[13] !== i
            ? ((c = (0, l.jsx)("dl", { className: t, children: i })), (p[12] = t), (p[13] = i), (p[14] = c))
            : (c = p[14]),
          p[15] !== n || p[16] !== s || p[17] !== r || p[18] !== o || p[19] !== c
            ? ((u = (0, l.jsx)(n, { id: s, showDivider: r, title: o, children: c })),
              (p[15] = n),
              (p[16] = s),
              (p[17] = r),
              (p[18] = o),
              (p[19] = c),
              (p[20] = u))
            : (u = p[20]),
          u)
    }
    var eE = t("oVqR"),
      eR = t("AdEf"),
      eU = t("rCAN")
    function eT(e) {
      var n, t
      let i,
        r,
        o,
        c,
        u,
        p,
        m = (0, a.c)(16),
        { actions: g, badge: f, developerName: h, iconPaths: x, tagline: y, title: b } = e
      return (
        m[0] !== x
          ? ((r = (0, l.jsx)(d.S0, {
              children:
                null == x
                  ? (0, l.jsx)("span", { className: "size-full bg-text/10" })
                  : (0, l.jsx)(N.R, {
                      alt: "",
                      className: "size-full object-contain",
                      logoDarkUrl: x.logoDarkPath,
                      logoUrl: x.logoPath,
                      fallback: (0, l.jsx)(L.I, { className: "text-secondary", "aria-hidden": !1, asset: eR.B }),
                    }),
            })),
            (m[0] = x),
            (m[1] = r))
          : (r = m[1]),
        m[2] !== b
          ? ((o =
              null == b
                ? (0, l.jsx)("span", { className: "h-4 w-24 rounded bg-text/10" })
                : (0, l.jsx)("span", { className: "min-w-0 break-words", children: b })),
            (m[2] = b),
            (m[3] = o))
          : (o = m[3]),
        m[4] !== f || m[5] !== o
          ? ((c = (0, l.jsxs)("h1", {
              className: "heading-base electron:heading-lg flex min-w-0 items-center gap-2 text-default",
              children: [o, f],
            })),
            (m[4] = f),
            (m[5] = o),
            (m[6] = c))
          : (c = m[6]),
        m[7] !== h || m[8] !== y || m[9] !== b
          ? ((u =
              null == b
                ? (0, l.jsx)("div", { className: "h-3 w-3/5 rounded bg-text/10" })
                : ((n = h),
                  (t = y),
                  null == (i = (0, eU.o)(n, t))
                    ? null
                    : (0, l.jsx)(s.m, {
                        enabledWhen: "target-overflows",
                        content: i,
                        children: (0, l.jsx)("span", {
                          id: "plugin-description",
                          className: "block truncate text-sm",
                          children: i,
                        }),
                      }))),
            (m[7] = h),
            (m[8] = y),
            (m[9] = b),
            (m[10] = u))
          : (u = m[10]),
        m[11] !== g || m[12] !== r || m[13] !== c || m[14] !== u
          ? ((p = (0, l.jsx)(d.k2, { actions: g, asset: r, assetPlacement: "beside", title: c, subtitle: u })),
            (m[11] = g),
            (m[12] = r),
            (m[13] = c),
            (m[14] = u),
            (m[15] = p))
          : (p = m[15]),
        p
      )
    }
    var eL = t("jEyg"),
      eD = t("JZ8t"),
      eO = t("UwQs"),
      e$ = t("QHGm"),
      ez = t("mYWF"),
      eq = t("X86b"),
      eW = t("ijQK"),
      eF = t("cRci"),
      eV = t("SPnB"),
      eB = t("k7G6"),
      eY = t("RIvt"),
      eQ = t("gYdj")
    function eK(e) {
      let n,
        t = (0, a.c)(6),
        { templatePluginId: i, templateName: s, newSetupAction: r } = e,
        o = (0, m.Ul)(eV.chatGptAuthenticatedAccountId$),
        d = (0, m.Ul)(I.tT),
        c = (0, m.Ul)(eV.kf)
      if (null == o || d !== o || "loaded" !== c.status) return null
      let u = "workspace" === c.structure ? "WORKSPACE" : "USER"
      return (
        t[0] !== o || t[1] !== r || t[2] !== u || t[3] !== s || t[4] !== i
          ? ((n = (0, l.jsx)(eG, {
              accountId: o,
              templatePluginId: i,
              templateName: s,
              newSetupAction: r,
              instanceScope: u,
            })),
            (t[0] = o),
            (t[1] = r),
            (t[2] = u),
            (t[3] = s),
            (t[4] = i),
            (t[5] = n))
          : (n = t[5]),
        n
      )
    }
    function eG(e) {
      let n,
        t,
        i,
        s,
        r,
        o,
        c,
        u,
        p = (0, a.c)(32),
        { accountId: g, templatePluginId: f, templateName: h, newSetupAction: x, instanceScope: y } = e
      p[0] !== g || p[1] !== y || p[2] !== f
        ? ((n = { accountId: g, templatePluginId: f, instanceScope: y }),
          (p[0] = g),
          (p[1] = y),
          (p[2] = f),
          (p[3] = n))
        : (n = p[3])
      let {
        data: v,
        isPending: j,
        isError: A,
        isFetchNextPageError: k,
        isFetchingNextPage: w,
        hasNextPage: _,
        fetchNextPage: S,
        refetch: I,
      } = (0, m._U)(eQ.PJ, n)
      p[4] !== v ? ((t = (0, eY.jq)(v)), (p[4] = v), (p[5] = t)) : (t = p[5])
      let M = t
      if (v?.pages[0] === null || (null != v && !A && 0 === M.length && !_)) return null
      let N = null == v || _ ? void 0 : M.length
      ;(p[6] !== y || p[7] !== h
        ? ((i =
            "USER" === y
              ? (0, l.jsx)(b.A, {
                  id: "plugins.detail.instances.personalTitle",
                  defaultMessage: "Your {templateName} setups",
                  values: { templateName: h },
                })
              : (0, l.jsx)(b.A, { id: "plugins.detail.instances.title", defaultMessage: "Plugins" })),
          (p[6] = y),
          (p[7] = h),
          (p[8] = i))
        : (i = p[8]),
        p[9] !== j
          ? ((s = j
              ? (0, l.jsx)("p", {
                  className: "px-[var(--padding-row-x)] text-sm text-secondary",
                  role: "status",
                  children: (0, l.jsx)(b.A, {
                    id: "plugins.detail.instances.loading",
                    defaultMessage: "Loading plugins\u2026",
                  }),
                })
              : null),
            (p[9] = j),
            (p[10] = s))
          : (s = p[10]),
        p[11] !== y || p[12] !== M
          ? ((r = M.length > 0 ? (0, l.jsx)(eH, { instances: M, instanceScope: y }) : null),
            (p[11] = y),
            (p[12] = M),
            (p[13] = r))
          : (r = p[13]),
        p[14] !== S || p[15] !== A || p[16] !== k || p[17] !== I
          ? ((o = A
              ? (0, l.jsxs)("div", {
                  className: "flex items-center justify-between gap-4 px-[var(--padding-row-x)] text-sm text-secondary",
                  children: [
                    (0, l.jsx)(b.A, {
                      id: "plugins.detail.instances.error",
                      defaultMessage: "Couldn\u2019t load plugins",
                    }),
                    (0, l.jsx)(P.$, {
                      color: "secondary",
                      onClick: () => void (k ? S() : I()),
                      children: (0, l.jsx)(b.A, { id: "plugins.detail.instances.retry", defaultMessage: "Retry" }),
                    }),
                  ],
                })
              : null),
            (p[14] = S),
            (p[15] = A),
            (p[16] = k),
            (p[17] = I),
            (p[18] = o))
          : (o = p[18]),
        p[19] !== S || p[20] !== _ || p[21] !== A || p[22] !== w
          ? ((c =
              _ && !A
                ? (0, l.jsx)(P.$, {
                    color: "secondary",
                    loading: w,
                    onClick: () => void S(),
                    children: (0, l.jsx)(b.A, { id: "plugins.detail.instances.loadMore", defaultMessage: "Load more" }),
                  })
                : null),
            (p[19] = S),
            (p[20] = _),
            (p[21] = A),
            (p[22] = w),
            (p[23] = c))
          : (c = p[23]))
      let C = "USER" === y && M.length > 0 ? x : null
      return (
        p[24] !== N || p[25] !== i || p[26] !== s || p[27] !== r || p[28] !== o || p[29] !== c || p[30] !== C
          ? ((u = (0, l.jsxs)(d.Ay, {
              id: "plugin-template-instances",
              inset: !1,
              count: N,
              title: i,
              children: [s, r, o, c, C],
            })),
            (p[24] = N),
            (p[25] = i),
            (p[26] = s),
            (p[27] = r),
            (p[28] = o),
            (p[29] = c),
            (p[30] = C),
            (p[31] = u))
          : (u = p[31]),
        u
      )
    }
    function eH(e) {
      let n,
        t,
        i,
        s,
        r = (0, a.c)(12),
        { instances: o, instanceScope: d } = e
      ;(r[0] !== o ? ((n = o.map(eJ)), (r[0] = o), (r[1] = n)) : (n = r[1]),
        r[2] !== d || r[3] !== n
          ? ((t = { instanceScope: d, pluginIds: n }), (r[2] = d), (r[3] = n), (r[4] = t))
          : (t = r[4]))
      let { data: c } = (0, m._U)(eY.vY, t)
      if (r[5] !== o || r[6] !== c) {
        let e
        ;(r[8] !== c
          ? ((e = (e) => {
              let n = c?.get(e.pluginId)
              return (0, l.jsx)(
                C.D,
                {
                  to: (0, eB.l$)(e.pluginId),
                  title: e.name ?? n?.displayName ?? e.pluginId,
                  description: e.description ?? void 0,
                  descriptionClassName: "line-clamp-1",
                  presentation: "row",
                  iconContainerVariant: "outline",
                  icon: (0, l.jsx)(N.R, {
                    alt: "",
                    className: "icon-md [&:is(img)]:size-full [&:is(img)]:rounded-[inherit]",
                    logoUrl: n?.logoPath,
                    logoDarkUrl: n?.logoDarkPath,
                    fallback: (0, l.jsx)(D.wdY, {}),
                  }),
                  trailing: (0, l.jsx)(D.uM3, {
                    "aria-hidden": !0,
                    className: "shrink-0 text-tertiary",
                    "data-rtl-flip": "",
                  }),
                },
                e.pluginId,
              )
            }),
            (r[8] = c),
            (r[9] = e))
          : (e = r[9]),
          (i = o.map(e)),
          (r[5] = o),
          (r[6] = c),
          (r[7] = i))
      } else i = r[7]
      return (r[10] !== i ? ((s = (0, l.jsx)(eq.R, { children: i })), (r[10] = i), (r[11] = s)) : (s = r[11]), s)
    }
    function eJ(e) {
      return e.pluginId
    }
    var eX = t("aFrt"),
      eZ = t("Pqsd"),
      e1 = t("ueue")
    let e0 = (0, x.YK)({
        capabilities: { id: "plugins.detail.information.capabilities", defaultMessage: "Capabilities" },
        category: { id: "plugins.detail.information.category", defaultMessage: "Category" },
        developer: { id: "plugins.detail.information.developer", defaultMessage: "Developer" },
        information: { id: "plugins.detail.information", defaultMessage: "Information" },
        unavailable: { id: "plugins.detail.information.unavailable", defaultMessage: "Unavailable" },
        version: { id: "plugins.detail.information.version", defaultMessage: "Version" },
        disabledByAdminBadge: {
          id: "plugins.detail.includes.disabledByAdminBadge",
          defaultMessage: "Disabled by admin",
        },
        mcpServerDisable: { id: "plugins.detail.mcp.disable", defaultMessage: "Disable MCP server" },
        mcpServerEnable: { id: "plugins.detail.mcp.enable", defaultMessage: "Enable MCP server" },
        mcpServerSettings: { id: "plugins.detail.mcp.settings", defaultMessage: "Open MCP settings" },
        mcpServerSetup: { id: "plugins.detail.mcp.setup", defaultMessage: "Set up in MCP settings" },
        mcpServerToggleAria: { id: "plugins.detail.mcp.toggleAria", defaultMessage: "Toggle MCP server enabled state" },
        hooksSettings: { id: "plugins.detail.hooks.settings", defaultMessage: "Manage in settings" },
        hooksTitle: { id: "plugins.detail.includes.hooks.title", defaultMessage: "Hooks" },
        otherAppCategory: { id: "plugins.detail.includes.apps.otherCategory", defaultMessage: "Other" },
        privacyPolicy: { id: "plugins.detail.information.privacyPolicy", defaultMessage: "Privacy Policy" },
        website: { id: "plugins.detail.information.website", defaultMessage: "Website" },
        termsOfService: { id: "plugins.detail.information.termsOfService", defaultMessage: "Terms of Service" },
      }),
      e2 = new Set([
        "connector_gmail",
        "connector_google_bigquery",
        "connector_google_calendar",
        "connector_google_contacts",
        "connector_google_docs",
        "connector_google_drive",
        "connector_google_sheets",
        "connector_google_slides",
      ])
    function e5(e) {
      let n,
        t,
        i,
        s,
        r,
        o,
        d = (0, a.c)(23),
        c = (0, m.gh)(en.u)
      d[0] !== e.errorMessage || d[1] !== e.state
        ? ((n = null),
          "error" === e.state &&
            (n = e.errorMessage?.includes("path does not exist or is not a directory")
              ? "missing_plugin_path"
              : "other"),
          (d[0] = e.errorMessage),
          (d[1] = e.state),
          (d[2] = n))
        : (n = d[2])
      let u = (0, h.useRef)(null)
      switch (
        (d[3] !== n || d[4] !== c
          ? ((t = () => {
              n !== u.current &&
                ((u.current = n), null != n && ei.v.warning("plugin_detail_error_shown", { safe: { reason: n } }))
            }),
            (d[3] = n),
            (d[4] = c),
            (d[5] = t))
          : (t = d[5]),
        d[6] !== n || d[7] !== c ? ((i = [n, c]), (d[6] = n), (d[7] = c), (d[8] = i)) : (i = d[8]),
        (0, h.useEffect)(t, i),
        e.state)
      ) {
        case "loading": {
          let n
          ;(d[9] !== e.plugin || d[10] !== e.presentation
            ? ((n = (0, l.jsx)(nc, { plugin: e.plugin, presentation: e.presentation })),
              (d[9] = e.plugin),
              (d[10] = e.presentation),
              (d[11] = n))
            : (n = d[11]),
            (s = n))
          break
        }
        case "error": {
          let n,
            t = e.errorMessage ?? void 0
          ;(d[12] !== t
            ? ((n = (0, l.jsx)(eE.PluginDetailEmptyState, { state: "error", description: t })),
              (d[12] = t),
              (d[13] = n))
            : (n = d[13]),
            (s = n))
          break
        }
        case "missing": {
          let n
          ;(d[14] !== e.description
            ? ((n = (0, l.jsx)(eE.PluginDetailEmptyState, { state: "missing", description: e.description })),
              (d[14] = e.description),
              (d[15] = n))
            : (n = d[15]),
            (s = n))
          break
        }
        case "ready": {
          let n
          ;(d[16] !== e ? ((n = (0, l.jsx)(e3, { ...e })), (d[16] = e), (d[17] = n)) : (n = d[17]), (s = n))
        }
      }
      let g =
        "presentation" in e && "dialog" === e.presentation ? "p-6" : "px-toolbar electron:pt-panel electron:pb-panel"
      return (
        d[18] !== g
          ? ((r = (0, p.A)("mx-auto w-full max-w-[var(--thread-content-max-width)] flex min-h-full flex-col", g)),
            (d[18] = g),
            (d[19] = r))
          : (r = d[19]),
        d[20] !== s || d[21] !== r
          ? ((o = (0, l.jsx)("div", {
              className: "flex min-h-0 w-full flex-1 flex-col gap-8 [--sectioned-page-leading-inset:0.5rem]",
              children: (0, l.jsx)("div", {
                className: "flex min-h-0 w-full flex-1 flex-col",
                children: (0, l.jsx)("div", {
                  className:
                    "relative min-h-0 w-full flex-1 [scrollbar-gutter:stable] overflow-y-auto lg:h-full [&:has([data-plugin-description-transitioning])]:[overflow-anchor:none]",
                  children: (0, l.jsx)("div", { className: r, children: s }),
                }),
              }),
            })),
            (d[20] = s),
            (d[21] = r),
            (d[22] = o))
          : (o = d[22]),
        o
      )
    }
    function e3(e) {
      var n
      let t,
        r,
        o,
        p,
        f,
        x,
        I,
        M,
        N,
        P,
        C,
        R,
        U,
        T,
        L,
        D,
        O,
        $,
        z,
        F,
        V,
        B,
        Y,
        Q,
        K,
        ee,
        et,
        el,
        ea,
        ei,
        er,
        eo,
        ed,
        ec,
        eu,
        ep,
        em,
        eg,
        ef,
        ex,
        eb,
        eA,
        ew,
        e_,
        eS,
        eI,
        eM,
        eN,
        eP,
        eC,
        eE,
        eR,
        eU,
        eL,
        e$,
        ez,
        eq,
        eF,
        eV,
        eB,
        eY,
        eQ = (0, a.c)(170)
      eQ[0] !== e
        ? (({
            presentation: Q,
            appInstallBlockedReasonsById: o,
            actions: t,
            newSetupAction: D,
            banner: x,
            apps: f,
            appToolsDialog: p,
            canonicalAppId: Y,
            appConnections: r,
            browserExtensions: K,
            connectedAccounts: I,
            effectiveConfig: M,
            hostId: N,
            installBlockedReason: C,
            isConfigPending: ee,
            isPromptInstallBlocked: U,
            promptBlockedTooltipOverride: V,
            isPublicTemplate: et,
            isTemplate: el,
            hideTemplateBadge: ea,
            isV2Template: ei,
            isAppConnectPending: R,
            isUpdatingEnabled: L,
            isUninstalling: T,
            onActivatePrompt: O,
            onInstallApp: $,
            plugin: z,
            pluginScope: F,
            showInPluginAppList: B,
            ...P
          } = e),
          (eQ[0] = e),
          (eQ[1] = t),
          (eQ[2] = r),
          (eQ[3] = o),
          (eQ[4] = p),
          (eQ[5] = f),
          (eQ[6] = x),
          (eQ[7] = I),
          (eQ[8] = M),
          (eQ[9] = N),
          (eQ[10] = P),
          (eQ[11] = C),
          (eQ[12] = R),
          (eQ[13] = U),
          (eQ[14] = T),
          (eQ[15] = L),
          (eQ[16] = D),
          (eQ[17] = O),
          (eQ[18] = $),
          (eQ[19] = z),
          (eQ[20] = F),
          (eQ[21] = V),
          (eQ[22] = B),
          (eQ[23] = Y),
          (eQ[24] = Q),
          (eQ[25] = K),
          (eQ[26] = ee),
          (eQ[27] = et),
          (eQ[28] = el),
          (eQ[29] = ea),
          (eQ[30] = ei))
        : ((t = eQ[1]),
          (r = eQ[2]),
          (o = eQ[3]),
          (p = eQ[4]),
          (f = eQ[5]),
          (x = eQ[6]),
          (I = eQ[7]),
          (M = eQ[8]),
          (N = eQ[9]),
          (P = eQ[10]),
          (C = eQ[11]),
          (R = eQ[12]),
          (U = eQ[13]),
          (T = eQ[14]),
          (L = eQ[15]),
          (D = eQ[16]),
          (O = eQ[17]),
          ($ = eQ[18]),
          (z = eQ[19]),
          (F = eQ[20]),
          (V = eQ[21]),
          (B = eQ[22]),
          (Y = eQ[23]),
          (Q = eQ[24]),
          (K = eQ[25]),
          (ee = eQ[26]),
          (et = eQ[27]),
          (el = eQ[28]),
          (ea = eQ[29]),
          (ei = eQ[30]))
      let eG = void 0 === Q ? "page" : Q
      eQ[31] !== K ? ((er = void 0 === K ? [] : K), (eQ[31] = K), (eQ[32] = er)) : (er = eQ[32])
      let eH = er,
        eJ = void 0 !== ee && ee,
        e0 = void 0 !== et && et,
        e2 = void 0 !== el && el,
        e5 = void 0 !== ea && ea,
        e3 = void 0 !== ei && ei,
        e8 = (0, m.gh)(en.u),
        e9 = (0, m._U)(eD.V, N),
        ne = "dialog" === eG ? "external-browser" : void 0,
        nt = (0, y.A)(),
        nl = (0, v.zy)(),
        ns = (0, v.Zp)(),
        nr = (0, h.useRef)(null),
        no = I?.accountId,
        nd = I?.userId,
        nc = I?.isConnectorSetupReady
      if (
        eQ[33] !== no ||
        eQ[34] !== f ||
        eQ[35] !== z.summary.installed ||
        eQ[36] !== z.summary.remotePluginId ||
        eQ[37] !== nd
      ) {
        let e
        ;(eQ[39] !== no || eQ[40] !== z.summary.installed || eQ[41] !== z.summary.remotePluginId || eQ[42] !== nd
          ? ((e = (e) => ({
              ...(0, A.rJ)(e.id),
              enabled: !!no && !!nd && z.summary.installed && null != z.summary.remotePluginId,
              retry: !1,
            })),
            (eQ[39] = no),
            (eQ[40] = z.summary.installed),
            (eQ[41] = z.summary.remotePluginId),
            (eQ[42] = nd),
            (eQ[43] = e))
          : (e = eQ[43]),
          (eo = f.map(e)),
          (eQ[33] = no),
          (eQ[34] = f),
          (eQ[35] = z.summary.installed),
          (eQ[36] = z.summary.remotePluginId),
          (eQ[37] = nd),
          (eQ[38] = eo))
      } else eo = eQ[38]
      eQ[44] !== eo ? ((ed = { queries: eo }), (eQ[44] = eo), (eQ[45] = ed)) : (ed = eQ[45])
      let nu = (0, c.E)(ed)
      eQ[46] !== f ||
      eQ[47] !== I ||
      eQ[48] !== nu ||
      eQ[49] !== z.summary.installed ||
      eQ[50] !== z.summary.remotePluginId
        ? ((ec =
            null != I &&
            z.summary.installed &&
            null != z.summary.remotePluginId &&
            nu.some((e, n) => null == e.data || e.isError || (0, k.aW)(f[n].id, e.data))),
          (eQ[46] = f),
          (eQ[47] = I),
          (eQ[48] = nu),
          (eQ[49] = z.summary.installed),
          (eQ[50] = z.summary.remotePluginId),
          (eQ[51] = ec))
        : (ec = eQ[51])
      let np = ec,
        nm = g.iwv
      eQ[52] !== np || eQ[53] !== nm
        ? ((eu = { enabled: np, hostId: nm, roots: void 0, resolveActiveRoots: !0 }),
          (eQ[52] = np),
          (eQ[53] = nm),
          (eQ[54] = eu))
        : (eu = eQ[54])
      let { data: ng } = (0, ek.Kj)(eu)
      eQ[55] !== z ? ((ep = nx(z)), (eQ[55] = z), (eQ[56] = ep)) : (ep = eQ[56])
      let nf = ep
      eQ[57] !== z ? ((em = nv(z)), (eQ[57] = z), (eQ[58] = em)) : (em = eQ[58])
      let nh = em
      eQ[59] !== z ? ((eg = nb(z)), (eQ[59] = z), (eQ[60] = eg)) : (eg = eQ[60])
      let ny = eg,
        nj = ny === nh ? null : ny
      eQ[61] !== z.summary.interface?.defaultPrompt
        ? ((ef = z.summary.interface?.defaultPrompt ?? []),
          (eQ[61] = z.summary.interface?.defaultPrompt),
          (eQ[62] = ef))
        : (ef = eQ[62])
      let nA = ef.map(e6).filter(e7),
        nk = 1 === z.apps.length ? f[0] : void 0,
        nw = (0, e1.zY)(z.summary, nk),
        n_ = nw.composerIconPath ?? nw.logoPath ?? nw.logoDarkPath,
        nS = L || T
      if (eQ[63] !== C || eQ[64] !== z.summary.disabledReason || eQ[65] !== V) {
        if (void 0 !== V) ex = V
        else if ("installation-unavailable" === C) ex = (0, l.jsx)(b.A, { ...H.H.unavailableExplanation })
        else if ("connector-unavailable" === C)
          ex = (0, l.jsx)(b.A, { id: "plugins.install.connectorUnavailable", defaultMessage: "App unavailable" })
        else {
          let e
          ;(eQ[67] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(b.A, { id: "plugins.install.disabledByAdmin", defaultMessage: "Disabled by admin" })),
              (eQ[67] = e))
            : (e = eQ[67]),
            (ex = (0, l.jsx)(eO.z, { disabledReason: z.summary.disabledReason, children: e })))
        }
        ;((eQ[63] = C), (eQ[64] = z.summary.disabledReason), (eQ[65] = V), (eQ[66] = ex))
      } else ex = eQ[66]
      let nI = nA.length > 0 || !!nj
      eQ[68] !== z
        ? ((eb = Array.isArray((n = z).appTemplates)
            ? n.appTemplates.filter((e) => 0 === e.materializedAppIds.length)
            : []),
          (eQ[68] = z),
          (eQ[69] = eb))
        : (eb = eQ[69])
      let nM = eb,
        nN = np
          ? ng?.find((e) => {
              let { plugin: n } = e
              return n.remotePluginId === z.summary.remotePluginId
            })?.canonicalAppId
          : void 0,
        nP = Y ?? nN,
        nC = B
          ? f
              .map((e, n) =>
                (function (e, n, t, l) {
                  if (
                    null == t ||
                    (0, k.$)(e.id) !== (0, k.$)(t) ||
                    n?.connector_type !== "MCP" ||
                    null != n.template_id ||
                    ("ONLY_ME" !== n.status && n.app_metadata?.review?.status !== "DEVELOPMENT") ||
                    null != e.logoUrl ||
                    null != e.logoUrlDark
                  )
                    return e
                  let a = (0, w.ad)(n),
                    { logoPath: i, logoDarkPath: s } = null != a.logoPath || null != a.logoDarkPath ? a : l
                  return { ...e, logoUrl: i, logoUrlDark: s }
                })(e, nu[n]?.data, nP, nw),
              )
              .filter(na)
          : [],
        nE = (0, _.dZ)({ accountId: no, userId: nd, linkRefreshStrategy: "NONE" }),
        { data: nR } = (0, u.I)({
          ...nE,
          enabled: !!nE.enabled && null != nN,
          staleTime: nE.staleTime,
          select: (e) => null != nN && (0, ev.Tm)(e, nN).length > 0,
        })
      np && null == ng && (nE.enabled || f.some((e) => I.isAppReauthPending(e.id)))
        ? (eA = null)
        : null != I &&
          z.summary.installed &&
          null != nN &&
          (nE.enabled ||
            f.some((e) => (e.isAccessible || I.isAppReauthPending(e.id) || !1) && (0, k.$)(e.id) === (0, k.$)(nN))) &&
          !1 !== nR &&
          (eA = nN)
      let nU = (0, h.useEffectEvent)(() => {
        if (nc && (z.summary.installed || e0) && void 0 === eA && !U && !eJ)
          for (let e of f) {
            let n = r?.get((0, k.$)(e.id))
            e.isEnabled &&
              (z.summary.installed || (n?.canConnect === !0 && !n.isUnavailable && !n.isDisabledByAdmin)) &&
              null == o[e.id] &&
              null == (0, j.e$)(e.id, M) &&
              (0, J.q)({
                scope: e8,
                accountId: no,
                userId: nd,
                connectorId: e.id,
                location: nl,
                navigate: ns,
                handledKey: nr,
                intl: nt,
                onSetup: (n) => $(e, n),
              })
          }
      })
      eQ[70] !== nU
        ? ((ew = () => {
            nU()
          }),
          (eQ[70] = nU),
          (eQ[71] = ew))
        : (ew = eQ[71])
      let nT = eA
      ;(eQ[72] !== no ||
      eQ[73] !== r ||
      eQ[74] !== o ||
      eQ[75] !== f ||
      eQ[76] !== M ||
      eQ[77] !== eJ ||
      eQ[78] !== nc ||
      eQ[79] !== U ||
      eQ[80] !== e0 ||
      eQ[81] !== nl ||
      eQ[82] !== z.summary.installed ||
      eQ[83] !== nT ||
      eQ[84] !== nd
        ? ((e_ = [f, r, o, nT, no, nd, nc, M, eJ, U, e0, nl, z.summary.installed]),
          (eQ[72] = no),
          (eQ[73] = r),
          (eQ[74] = o),
          (eQ[75] = f),
          (eQ[76] = M),
          (eQ[77] = eJ),
          (eQ[78] = nc),
          (eQ[79] = U),
          (eQ[80] = e0),
          (eQ[81] = nl),
          (eQ[82] = z.summary.installed),
          (eQ[83] = nT),
          (eQ[84] = nd),
          (eQ[85] = e_))
        : (e_ = eQ[85]),
        (0, h.useEffect)(ew, e_))
      let nL =
          !e9 && null != I && z.summary.installed && !1 !== nR && null != nN
            ? f
                .filter((e) => (0, k.$)(e.id) === (0, k.$)(nN) && e.isEnabled && null == (0, j.e$)(e.id, M))
                .map((e) => (0, l.jsx)(ej.VU, { accountContext: I, app: e, hostId: N }, e.id))
            : null,
        nD = d.hD,
        nO = z.summary.shareContext?.remotePluginId
      ;(eQ[86] !== z.summary.id || eQ[87] !== z.summary.remotePluginId || eQ[88] !== nO
        ? ((eS = [z.summary.id, z.summary.remotePluginId, nO]),
          (eQ[86] = z.summary.id),
          (eQ[87] = z.summary.remotePluginId),
          (eQ[88] = nO),
          (eQ[89] = eS))
        : (eS = eQ[89]),
        eQ[90] !== nf || eQ[91] !== N || eQ[92] !== eS
          ? ((eI = (0, l.jsx)(ey.f, { hostId: N, pluginIds: eS, pluginName: nf, surface: "detail" })),
            (eQ[90] = nf),
            (eQ[91] = N),
            (eQ[92] = eS),
            (eQ[93] = eI))
          : (eI = eQ[93]),
        eQ[94] !== z.summary.id || eQ[95] !== z.summary.installed || eQ[96] !== z.summary.remotePluginId
          ? ((eM = z.summary.installed && (z.summary.remotePluginId ?? z.summary.id) === es._5 && (0, l.jsx)(eh, {})),
            (eQ[94] = z.summary.id),
            (eQ[95] = z.summary.installed),
            (eQ[96] = z.summary.remotePluginId),
            (eQ[97] = eM))
          : (eM = eQ[97]),
        eQ[98] !== t || eQ[99] !== eI || eQ[100] !== eM
          ? ((eN = (0, l.jsxs)(l.Fragment, { children: [eI, eM, t] })),
            (eQ[98] = t),
            (eQ[99] = eI),
            (eQ[100] = eM),
            (eQ[101] = eN))
          : (eN = eQ[101]),
        eQ[102] !== z ? ((eP = (0, eX.w8)((0, e1.qA)(z))), (eQ[102] = z), (eQ[103] = eP)) : (eP = eQ[103]),
        eQ[104] !== F || eQ[105] !== eP
          ? ((eC = { ...eP, scope: F }), (eQ[104] = F), (eQ[105] = eP), (eQ[106] = eC))
          : (eC = eQ[106]),
        eQ[107] !== N || eQ[108] !== eC
          ? ((eE = (0, l.jsx)(eZ.T, { hostId: N, plugin: eC, size: "large" })),
            (eQ[107] = N),
            (eQ[108] = eC),
            (eQ[109] = eE))
          : (eE = eQ[109]),
        eQ[110] !== e5 || eQ[111] !== e2
          ? ((eR = e2 && !e5 ? (0, l.jsx)(Z.L, {}) : null), (eQ[110] = e5), (eQ[111] = e2), (eQ[112] = eR))
          : (eR = eQ[112]),
        eQ[113] !== eE || eQ[114] !== eR
          ? ((eU = (0, l.jsxs)(l.Fragment, { children: [eE, eR] })), (eQ[113] = eE), (eQ[114] = eR), (eQ[115] = eU))
          : (eU = eQ[115]))
      let n$ = z.summary.interface?.developerName
      eQ[116] !== nf || eQ[117] !== nw || eQ[118] !== eN || eQ[119] !== eU || eQ[120] !== n$ || eQ[121] !== nh
        ? ((eL = (0, l.jsx)(eT, { actions: eN, badge: eU, developerName: n$, iconPaths: nw, tagline: nh, title: nf })),
          (eQ[116] = nf),
          (eQ[117] = nw),
          (eQ[118] = eN),
          (eQ[119] = eU),
          (eQ[120] = n$),
          (eQ[121] = nh),
          (eQ[122] = eL))
        : (eL = eQ[122])
      let nz = nI
        ? (0, l.jsxs)("div", {
            className: E.m,
            children: [
              nA.length > 0
                ? (0, l.jsx)("div", {
                    className: "flex flex-col",
                    children: (0, l.jsx)(d.Tg, {
                      background: `url("${S}")`,
                      children: nA.map((e, n) =>
                        (0, l.jsx)(
                          s.m,
                          {
                            content: ex,
                            disabled: !U,
                            children: (0, l.jsxs)(d.mr, {
                              disabled: U,
                              pending: nS,
                              arrow: (0, l.jsx)(W.A, { "aria-hidden": !0, className: "icon-2xs -scale-x-100" }),
                              onClick: (t) => O(e, n, t),
                              children: [
                                (0, l.jsx)(G.VE, {
                                  brandColor: z.summary.interface?.brandColor ?? void 0,
                                  displayName: nf,
                                  fallbackIcon: q.A,
                                  fallbackName: z.summary.id,
                                  iconSmall: n_ ?? "",
                                }),
                                " ",
                                e,
                              ],
                            }),
                          },
                          `${e}-${n}`,
                        ),
                      ),
                    }),
                  })
                : null,
              nj
                ? (0, l.jsx)("div", {
                    className: "min-w-0 px-[var(--detail-page-inline-inset)]",
                    children: (0, l.jsx)(X.W, { openTarget: ne, children: nj }, nj),
                  })
                : null,
            ],
          })
        : null
      return (
        eQ[123] !== eH || eQ[124] !== z
          ? ((e$ = (0, l.jsx)(eW.s, { plugin: z, browserExtensions: eH })),
            (eQ[123] = eH),
            (eQ[124] = z),
            (eQ[125] = e$))
          : (e$ = eQ[125]),
        eQ[126] !== nf || eQ[127] !== e3 || eQ[128] !== D || eQ[129] !== z.summary.remotePluginId
          ? ((ez =
              e3 && null != z.summary.remotePluginId
                ? (0, l.jsx)(eK, { templatePluginId: z.summary.remotePluginId, templateName: nf, newSetupAction: D })
                : null),
            (eQ[126] = nf),
            (eQ[127] = e3),
            (eQ[128] = D),
            (eQ[129] = z.summary.remotePluginId),
            (eQ[130] = ez))
          : (ez = eQ[130]),
        eQ[131] !== r ||
        eQ[132] !== o ||
        eQ[133] !== nC ||
        eQ[134] !== eA ||
        eQ[135] !== nL ||
        eQ[136] !== nP ||
        eQ[137] !== M ||
        eQ[138] !== N ||
        eQ[139] !== nw.logoPath ||
        eQ[140] !== P ||
        eQ[141] !== R ||
        eQ[142] !== eJ ||
        eQ[143] !== e0 ||
        eQ[144] !== $ ||
        eQ[145] !== z ||
        eQ[146] !== nM
          ? ((eq = (0, l.jsx)(ni, {
              ...P,
              connectButtonImpressionSurface: i.do.CHATGPT_PLUGIN_MARKETPLACE_SURFACE_DETAILS,
              appInstallBlockedReasonsById: o,
              apps: nC,
              appConnections: r,
              unconfiguredAppTemplates: nM,
              connectedAccountsSection: nL,
              canonicalAppId: nP,
              effectiveConfig: M,
              connectedAccountCanonicalAppId: eA,
              hostId: N,
              isConfigPending: eJ,
              isAppConnectPending: R,
              isPublicTemplate: e0,
              onInstallApp: $,
              plugin: z,
              pluginLogoUrl: nw.logoPath,
            })),
            (eQ[131] = r),
            (eQ[132] = o),
            (eQ[133] = nC),
            (eQ[134] = eA),
            (eQ[135] = nL),
            (eQ[136] = nP),
            (eQ[137] = M),
            (eQ[138] = N),
            (eQ[139] = nw.logoPath),
            (eQ[140] = P),
            (eQ[141] = R),
            (eQ[142] = eJ),
            (eQ[143] = e0),
            (eQ[144] = $),
            (eQ[145] = z),
            (eQ[146] = nM),
            (eQ[147] = eq))
          : (eq = eQ[147]),
        eQ[148] !== ne || eQ[149] !== z
          ? ((eF = (0, l.jsx)(nn, { plugin: z, openTarget: ne })), (eQ[148] = ne), (eQ[149] = z), (eQ[150] = eF))
          : (eF = eQ[150]),
        eQ[151] !== f || eQ[152] !== ne || eQ[153] !== z || eQ[154] !== nM
          ? ((eV = (0, l.jsx)(e4, { openTarget: ne, apps: f, appTemplates: nM, plugin: z })),
            (eQ[151] = f),
            (eQ[152] = ne),
            (eQ[153] = z),
            (eQ[154] = nM),
            (eQ[155] = eV))
          : (eV = eQ[155]),
        eQ[156] !== p || eQ[157] !== nC
          ? ((eB = p?.render(nC.find((e) => e.id === p.app.id) ?? p.app)),
            (eQ[156] = p),
            (eQ[157] = nC),
            (eQ[158] = eB))
          : (eB = eQ[158]),
        eQ[159] !== nD ||
        eQ[160] !== x ||
        eQ[161] !== eL ||
        eQ[162] !== nz ||
        eQ[163] !== e$ ||
        eQ[164] !== ez ||
        eQ[165] !== eq ||
        eQ[166] !== eF ||
        eQ[167] !== eV ||
        eQ[168] !== eB
          ? ((eY = (0, l.jsxs)(nD, { children: [x, eL, nz, e$, ez, eq, eF, eV, eB] })),
            (eQ[159] = nD),
            (eQ[160] = x),
            (eQ[161] = eL),
            (eQ[162] = nz),
            (eQ[163] = e$),
            (eQ[164] = ez),
            (eQ[165] = eq),
            (eQ[166] = eF),
            (eQ[167] = eV),
            (eQ[168] = eB),
            (eQ[169] = eY))
          : (eY = eQ[169]),
        eY
      )
    }
    function e7(e) {
      return e.length > 0
    }
    function e6(e) {
      return e.trim()
    }
    function e4(e) {
      let n,
        t,
        i,
        s,
        r,
        o,
        d,
        c = (0, a.c)(24),
        { openTarget: u, apps: p, appTemplates: m, plugin: g } = e,
        f = p.length + m.length
      if (0 === f) return null
      let h = g.summary.interface
      c[0] !== m || c[1] !== p ? ((n = p.some(e9) || m.some(e8)), (c[0] = m), (c[1] = p), (c[2] = n)) : (n = c[2])
      let x = n
      c[3] !== u
        ? ((t = (e) =>
            (0, l.jsx)(ne, {
              openTarget: u,
              href: "https://help.openai.com/en/articles/8590148-memory-faq",
              children: e,
            })),
          (c[3] = u),
          (c[4] = t))
        : (t = c[4])
      let y = t
      c[5] !== u
        ? ((i = (e) =>
            (0, l.jsx)(ne, {
              openTarget: u,
              href: "https://help.openai.com/en/articles/20001062-elevated-risk-labels",
              children: e,
            })),
          (c[5] = u),
          (c[6] = i))
        : (i = c[6])
      let v = i
      c[7] !== u
        ? ((s = (e) =>
            (0, l.jsx)(ne, {
              openTarget: u,
              href: "https://help.openai.com/en/articles/11487775-apps-in-chatgpt",
              children: e,
            })),
          (c[7] = u),
          (c[8] = s))
        : (s = c[8])
      let j = s
      return (
        c[9] !== f ||
        c[10] !== v ||
        c[11] !== j ||
        c[12] !== y ||
        c[13] !== u ||
        c[14] !== g ||
        c[15] !== h?.privacyPolicyUrl ||
        c[16] !== h?.termsOfServiceUrl
          ? ((r = (0, l.jsx)("p", {
              children:
                1 === f
                  ? (0, l.jsx)(b.A, {
                      id: "plugins.detail.legalNotice.singleApp",
                      defaultMessage:
                        "When connected to {pluginName}, ChatGPT may share relevant chats and memories with this app to help provide context for your requests. {pluginName}\u2019s use of this data is subject to their <termsLink>terms</termsLink> and <privacyPolicyLink>privacy policy</privacyPolicyLink>. If you have <memoryLink>Memory</memoryLink> enabled, data from the app may be used to proactively provide helpful information or suggestions. ChatGPT always respects your training data preferences, including for data from connected apps. Use of apps may come with <elevatedRiskLink>elevated risk</elevatedRiskLink>. You can manage your preferences or disconnect from apps anytime in your settings. <learnMoreLink>Learn more</learnMoreLink>",
                      values: {
                        pluginName: nx(g),
                        termsLink: (e) => (0, l.jsx)(ne, { openTarget: u, href: h?.termsOfServiceUrl, children: e }),
                        privacyPolicyLink: (e) =>
                          (0, l.jsx)(ne, { openTarget: u, href: h?.privacyPolicyUrl, children: e }),
                        memoryLink: y,
                        elevatedRiskLink: v,
                        learnMoreLink: j,
                      },
                    })
                  : (0, l.jsx)(b.A, {
                      id: "plugins.detail.legalNotice.multipleApps",
                      defaultMessage:
                        "This plugin may contain one or more apps, as listed above. When connected to an app, ChatGPT may share relevant chats and memories with the app to help provide context for your requests. An app\u2019s use of this data is subject to their terms and privacy policy, which can be found on the app\u2019s page. If you have <memoryLink>Memory</memoryLink> enabled, data from the app may be used to proactively provide helpful information or suggestions. ChatGPT always respects your training data preferences, including for data from connected apps. Use of apps may come with <elevatedRiskLink>elevated risk</elevatedRiskLink>. You can manage your preferences or disconnect from apps anytime in your settings. <learnMoreLink>Learn more</learnMoreLink>",
                      values: { memoryLink: y, elevatedRiskLink: v, learnMoreLink: j },
                    }),
            })),
            (c[9] = f),
            (c[10] = v),
            (c[11] = j),
            (c[12] = y),
            (c[13] = u),
            (c[14] = g),
            (c[15] = h?.privacyPolicyUrl),
            (c[16] = h?.termsOfServiceUrl),
            (c[17] = r))
          : (r = c[17]),
        c[18] !== x || c[19] !== u
          ? ((o = x
              ? (0, l.jsx)("p", {
                  children: (0, l.jsx)(b.A, {
                    id: "plugins.detail.legalNotice.googleApps",
                    defaultMessage:
                      "Note on Google apps: This plugin may contain one or more Google apps, as listed above. Any data synced from these apps may be used to provide you with relevant and personalized information. We do not train generalized models on this data or derivations of it, except those submitted in feedback or included in ChatGPT\u2019s response. You can delete your conversations, which will also delete any app data used in those conversations. <learnMoreLink>Learn more</learnMoreLink>",
                    values: {
                      learnMoreLink: (e) =>
                        (0, l.jsx)(ne, {
                          openTarget: u,
                          href: "https://help.openai.com/en/articles/10408842-google-app-for-chatgpt-data-controls-faq",
                          children: e,
                        }),
                    },
                  }),
                })
              : null),
            (c[18] = x),
            (c[19] = u),
            (c[20] = o))
          : (o = c[20]),
        c[21] !== r || c[22] !== o
          ? ((d = (0, l.jsxs)("div", {
              className:
                "flex flex-col gap-3 px-[var(--detail-page-inline-inset)] text-sm leading-5 text-tertiary select-text",
              children: [r, o],
            })),
            (c[21] = r),
            (c[22] = o),
            (c[23] = d))
          : (d = c[23]),
        d
      )
    }
    function e8(e) {
      return null != e.canonicalConnectorId && e2.has(e.canonicalConnectorId)
    }
    function e9(e) {
      return e.branding?.developer?.trim().toLowerCase() === "google" || e2.has(e.id)
    }
    function ne(e) {
      let n,
        t,
        i = (0, a.c)(7),
        { children: s, href: r, openTarget: o } = e
      return null == r
        ? s
        : (i[0] !== r || i[1] !== o
            ? ((n = (e) => {
                ;(0, U.PQ)({ event: e, href: r, openTarget: o, initiator: "open_in_browser_bridge" })
              }),
              (i[0] = r),
              (i[1] = o),
              (i[2] = n))
            : (n = i[2]),
          i[3] !== s || i[4] !== r || i[5] !== n
            ? ((t = (0, l.jsx)("a", {
                className: "cursor-interaction text-link-primary! underline! underline-offset-2",
                href: r,
                onClick: n,
                children: s,
              })),
              (i[3] = s),
              (i[4] = r),
              (i[5] = n),
              (i[6] = t))
            : (t = i[6]),
          t)
    }
    function nn(e) {
      let n,
        t,
        i,
        s,
        r,
        o,
        c,
        u,
        p,
        m,
        g,
        f,
        h,
        x,
        v,
        j = (0, a.c)(41),
        { plugin: A, openTarget: k } = e,
        w = (0, y.A)(),
        _ = A.summary.interface
      if (null == _) return null
      j[0] !== _.category ? ((n = _.category?.trim()), (j[0] = _.category), (j[1] = n)) : (n = j[1])
      let S = n
      j[2] !== _.developerName ? ((t = _.developerName?.trim()), (j[2] = _.developerName), (j[3] = t)) : (t = j[3])
      let I = t
      j[4] !== _.capabilities ? ((i = _.capabilities?.join(", ")), (j[4] = _.capabilities), (j[5] = i)) : (i = j[5])
      let M = i
      j[6] !== A.summary.localVersion || j[7] !== A.summary.version
        ? ((s = (A.summary.localVersion ?? A.summary.version)?.trim()),
          (j[6] = A.summary.localVersion),
          (j[7] = A.summary.version),
          (j[8] = s))
        : (s = j[8])
      let N = s
      if (!(I || S || M || N || _.websiteUrl || _.privacyPolicyUrl || _.termsOfServiceUrl)) return null
      ;(j[9] !== M
        ? ((r = M
            ? (0, l.jsx)(d.M2, {
                align: "start",
                label: (0, l.jsx)(b.A, { ...e0.capabilities }),
                children: (0, l.jsx)(nt, { text: M }),
              })
            : null),
          (j[9] = M),
          (j[10] = r))
        : (r = j[10]),
        j[11] !== I
          ? ((o = I ? (0, l.jsx)(d.M2, { label: (0, l.jsx)(b.A, { ...e0.developer }), children: I }) : null),
            (j[11] = I),
            (j[12] = o))
          : (o = j[12]),
        j[13] !== S
          ? ((c = S ? (0, l.jsx)(d.M2, { label: (0, l.jsx)(b.A, { ...e0.category }), children: S }) : null),
            (j[13] = S),
            (j[14] = c))
          : (c = j[14]),
        j[15] !== N
          ? ((u = N ? (0, l.jsx)(d.M2, { label: (0, l.jsx)(b.A, { ...e0.version }), children: N }) : null),
            (j[15] = N),
            (j[16] = u))
          : (u = j[16]),
        j[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, l.jsx)(b.A, { ...e0.website })), (j[17] = p))
          : (p = j[17]),
        j[18] !== w || j[19] !== k || j[20] !== _.websiteUrl
          ? ((m = (0, l.jsx)(d.M2, {
              label: p,
              children: _.websiteUrl
                ? (0, l.jsx)(nh, { openTarget: k, ariaLabel: w.formatMessage(e0.website), href: _.websiteUrl })
                : (0, l.jsx)(b.A, { ...e0.unavailable }),
            })),
            (j[18] = w),
            (j[19] = k),
            (j[20] = _.websiteUrl),
            (j[21] = m))
          : (m = j[21]),
        j[22] !== w || j[23] !== k || j[24] !== _.privacyPolicyUrl
          ? ((g = _.privacyPolicyUrl
              ? (0, l.jsx)(d.M2, {
                  label: (0, l.jsx)(b.A, { ...e0.privacyPolicy }),
                  children: (0, l.jsx)(nh, {
                    openTarget: k,
                    ariaLabel: w.formatMessage(e0.privacyPolicy),
                    href: _.privacyPolicyUrl,
                  }),
                })
              : null),
            (j[22] = w),
            (j[23] = k),
            (j[24] = _.privacyPolicyUrl),
            (j[25] = g))
          : (g = j[25]),
        j[26] !== w || j[27] !== k || j[28] !== _.termsOfServiceUrl
          ? ((f = _.termsOfServiceUrl
              ? (0, l.jsx)(d.M2, {
                  label: (0, l.jsx)(b.A, { ...e0.termsOfService }),
                  children: (0, l.jsx)(nh, {
                    openTarget: k,
                    ariaLabel: w.formatMessage(e0.termsOfService),
                    href: _.termsOfServiceUrl,
                  }),
                })
              : null),
            (j[26] = w),
            (j[27] = k),
            (j[28] = _.termsOfServiceUrl),
            (j[29] = f))
          : (f = j[29]),
        j[30] !== m || j[31] !== g || j[32] !== f || j[33] !== r || j[34] !== o || j[35] !== c || j[36] !== u
          ? ((h = (0, l.jsxs)(l.Fragment, { children: [r, o, c, u, m, g, f] })),
            (j[30] = m),
            (j[31] = g),
            (j[32] = f),
            (j[33] = r),
            (j[34] = o),
            (j[35] = c),
            (j[36] = u),
            (j[37] = h))
          : (h = j[37]))
      let P = h
      return (
        j[38] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, l.jsx)(b.A, { ...e0.information })), (j[38] = x))
          : (x = j[38]),
        j[39] !== P
          ? ((v = (0, l.jsx)(d.Ay, {
              id: "plugin-information",
              title: x,
              children: (0, l.jsx)("dl", { children: P }),
            })),
            (j[39] = P),
            (j[40] = v))
          : (v = j[40]),
        v
      )
    }
    function nt(e) {
      let n,
        t,
        i,
        s,
        r,
        o = (0, a.c)(14),
        { text: d } = e
      o[0] !== d
        ? ((n = { text: d, collapsedLineCount: 3, fallbackFontSizePx: 13 }), (o[0] = d), (o[1] = n))
        : (n = o[1])
      let { setTextContentMeasurementRef: c, collapseState: u, handleToggleExpansion: m } = (0, z.ee)(n),
        g = "collapsed" === u && "line-clamp-3"
      return (
        o[2] !== g ? ((t = (0, p.A)(g)), (o[2] = g), (o[3] = t)) : (t = o[3]),
        o[4] !== c || o[5] !== t || o[6] !== d
          ? ((i = (0, l.jsx)("div", { ref: c, className: t, children: d })),
            (o[4] = c),
            (o[5] = t),
            (o[6] = d),
            (o[7] = i))
          : (i = o[7]),
        o[8] !== u || o[9] !== m
          ? ((s =
              "uncollapsible" !== u
                ? (0, l.jsx)("button", {
                    className:
                      "mt-1.5 inline-flex cursor-interaction items-center gap-1 self-start text-base text-codex-description select-none hover:text-default",
                    type: "button",
                    "aria-expanded": "expanded" === u,
                    onClick: m,
                    children:
                      "expanded" === u
                        ? (0, l.jsx)(b.A, {
                            id: "plugins.detail.information.capabilities.showLess",
                            defaultMessage: "Show less",
                          })
                        : (0, l.jsx)(b.A, {
                            id: "plugins.detail.information.capabilities.showMore",
                            defaultMessage: "Show more",
                          }),
                  })
                : null),
            (o[8] = u),
            (o[9] = m),
            (o[10] = s))
          : (s = o[10]),
        o[11] !== i || o[12] !== s
          ? ((r = (0, l.jsxs)("div", { children: [i, s] })), (o[11] = i), (o[12] = s), (o[13] = r))
          : (r = o[13]),
        r
      )
    }
    function nl(e) {
      let n,
        t,
        i,
        r,
        o,
        d,
        c,
        u,
        m,
        g,
        f,
        h,
        x,
        j,
        A = (0, a.c)(38),
        { enabled: k, installed: w, logoUrl: _, name: S, onOpenSettings: I, onToggleEnabled: M } = e,
        E = (0, y.A)(),
        R = (0, v.$P)("/settings/mcp-settings"),
        U = w && !k && "opacity-60"
      return (
        A[0] !== U ? ((n = (0, p.A)("group", U)), (A[0] = U), (A[1] = n)) : (n = A[1]),
        A[2] !== S ? ((t = ny(S)), (A[2] = S), (A[3] = t)) : (t = A[3]),
        A[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, l.jsx)(B.A, { className: "icon-xs text-secondary" })), (A[4] = i))
          : (i = A[4]),
        A[5] !== _ || A[6] !== t
          ? ((r = (0, l.jsx)(np, {
              children: (0, l.jsx)(N.R, { alt: t, className: "icon-sm", logoUrl: _, fallback: i }),
            })),
            (A[5] = _),
            (A[6] = t),
            (A[7] = r))
          : (r = A[7]),
        A[8] !== S ? ((o = ny(S)), (A[8] = S), (A[9] = o)) : (o = A[9]),
        A[10] !== w
          ? ((d = w ? (0, l.jsx)(b.A, { ...e0.mcpServerSettings }) : (0, l.jsx)(b.A, { ...e0.mcpServerSetup })),
            (A[10] = w),
            (A[11] = d))
          : (d = A[11]),
        A[12] !== w || A[13] !== E
          ? ((c = w ? E.formatMessage(e0.mcpServerSettings) : E.formatMessage(e0.mcpServerSetup)),
            (A[12] = w),
            (A[13] = E),
            (A[14] = c))
          : (c = A[14]),
        A[15] !== I ? ((u = (e) => (0, eA.y)(e, I)), (A[15] = I), (A[16] = u)) : (u = A[16]),
        A[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, l.jsx)(Q.A, { className: "icon-sm" })), (A[17] = m))
          : (m = A[17]),
        A[18] !== R || A[19] !== c || A[20] !== u
          ? ((g = (0, l.jsx)(P.z, {
              href: R,
              color: "ghost",
              size: "toolbar",
              uniform: !0,
              "aria-label": c,
              onClick: u,
              children: m,
            })),
            (A[18] = R),
            (A[19] = c),
            (A[20] = u),
            (A[21] = g))
          : (g = A[21]),
        A[22] !== g || A[23] !== d
          ? ((f = (0, l.jsx)(s.m, { content: d, children: g })), (A[22] = g), (A[23] = d), (A[24] = f))
          : (f = A[24]),
        A[25] !== k || A[26] !== w || A[27] !== E || A[28] !== M
          ? ((h = w
              ? (0, l.jsx)(s.m, {
                  content: k ? (0, l.jsx)(b.A, { ...e0.mcpServerDisable }) : (0, l.jsx)(b.A, { ...e0.mcpServerEnable }),
                  children: (0, l.jsx)($.l, {
                    checked: k,
                    ariaLabel: E.formatMessage(e0.mcpServerToggleAria),
                    onChange: M,
                  }),
                })
              : null),
            (A[25] = k),
            (A[26] = w),
            (A[27] = E),
            (A[28] = M),
            (A[29] = h))
          : (h = A[29]),
        A[30] !== f || A[31] !== h
          ? ((x = (0, l.jsxs)(l.Fragment, { children: [f, h] })), (A[30] = f), (A[31] = h), (A[32] = x))
          : (x = A[32]),
        A[33] !== x || A[34] !== n || A[35] !== r || A[36] !== o
          ? ((j = (0, l.jsx)(C.D, {
              actionsPlacement: "center",
              className: n,
              icon: r,
              iconContainer: !1,
              iconPlacement: "inline",
              presentation: "row",
              title: o,
              actions: x,
            })),
            (A[33] = x),
            (A[34] = n),
            (A[35] = r),
            (A[36] = o),
            (A[37] = j))
          : (j = A[37]),
        j
      )
    }
    function na(e) {
      let n = e.name.trim()
      return n.length > 0 && n !== e.id && n !== (0, k.$)(e.id)
    }
    function ni(e) {
      let n,
        t,
        i,
        o,
        c,
        f,
        h,
        x,
        v,
        A,
        w,
        _,
        S,
        P,
        C,
        U,
        T,
        D,
        O,
        $,
        z,
        q,
        W,
        F,
        V,
        B = (0, a.c)(158),
        {
          loadsCatalogMetadata: Q,
          connectButtonImpressionSurface: K,
          settings: G,
          appInstallBlockedReasonsById: H,
          apps: J,
          appConnections: X,
          unconfiguredAppTemplates: Z,
          connectedAccountsSection: en,
          canonicalAppId: et,
          effectiveConfig: ei,
          connectedAccountCanonicalAppId: es,
          hooksNeedingReviewCount: er,
          hostId: eo,
          installedSkills: ed,
          isConfigPending: ec,
          isAppConnectPending: eu,
          mcpServers: ep,
          isPersonalAccount: em,
          isPublicTemplate: eg,
          onInstallApp: ef,
          onOpenHooksSettings: eh,
          onTrustAllHooks: ey,
          onOpenMcpSettings: ev,
          onOpenAppTools: ej,
          onDisconnectApp: eA,
          onOpenPluginSettingsUrl: ew,
          canManageTemplates: e_,
          serviceAppTemplates: eS,
          onManageApps: eI,
          onSetAppEnabled: eM,
          plugin: eN,
          pluginLogoUrl: eC,
          scheduledTasks: eE,
          onSkillsUpdated: eR,
          onToggleMcpServerEnabled: eU,
          unavailableSkills: eT,
          updatingAppId: eW,
        } = e,
        eV = void 0 === er ? 0 : er,
        eB = void 0 !== em && em,
        eY = void 0 === e_ || e_,
        eQ = (0, y.A)(),
        eK = (0, ea.Zj)("3449856777"),
        eG = (0, m._U)(eD.V, eo),
        eH = (0, ea.Zj)("1064857188"),
        eJ = (0, ea.Fj)("2029197928"),
        eX = (0, m.Ul)(I.tT),
        eZ = (0, m.Ul)(I.Sk),
        e1 = eN.summary.remotePluginId ?? eN.summary.shareContext?.remotePluginId,
        e2 = e1 ?? ((0, g.PWx)(eN.summary.id) ? eN.summary.id : null)
      B[0] !== eX || B[1] !== eK || B[2] !== e2 || B[3] !== eo
        ? ((n = eK && ("local" === eo || (0, ek.hE)(eo)) && null != eX && null != e2),
          (B[0] = eX),
          (B[1] = eK),
          (B[2] = e2),
          (B[3] = eo),
          (B[4] = n))
        : (n = B[4])
      let e5 = n
      ;(B[5] !== eX || B[6] !== e2
        ? ((t = (0, ee.K0)(eX, e2, void 0, "catalog")), (B[5] = eX), (B[6] = e2), (B[7] = t))
        : (t = B[7]),
        B[8] !== e5 || B[9] !== eo ? ((i = e5 && !(0, ek.hE)(eo)), (B[8] = e5), (B[9] = eo), (B[10] = i)) : (i = B[10]))
      let e3 = !(void 0 !== Q && Q) && "always"
      B[11] !== t || B[12] !== i || B[13] !== e3
        ? ((o = { ...t, enabled: i, staleTime: 0, refetchOnMount: e3 }),
          (B[11] = t),
          (B[12] = i),
          (B[13] = e3),
          (B[14] = o))
        : (o = B[14])
      let { data: e7, isError: e6, isLoading: e4, refetch: e8 } = (0, u.I)(o)
      B[15] !== e5 || B[16] !== e7 || B[17] !== e6
        ? ((c = e5 && (e6 || e7?.plugin.dependencies?.some(nd) === !0)),
          (B[15] = e5),
          (B[16] = e7),
          (B[17] = e6),
          (B[18] = c))
        : (c = B[18])
      let e9 = c
      B[19] !== e2 || B[20] !== eJ || B[21] !== e9
        ? ((f = e9 && null != e2 && eJ.get("plugin_ids", []).includes(e2)),
          (B[19] = e2),
          (B[20] = eJ),
          (B[21] = e9),
          (B[22] = f))
        : (f = B[22])
      let ne = !f && !e4
      ;(B[23] !== J || B[24] !== ne ? ((h = ne ? J : []), (B[23] = J), (B[24] = ne), (B[25] = h)) : (h = B[25]),
        B[26] !== h ? ((x = new Set(h.map(no))), (B[26] = h), (B[27] = x)) : (x = B[27]))
      let nn = x
      if (
        B[28] !== X ||
        B[29] !== H ||
        B[30] !== J ||
        B[31] !== eY ||
        B[32] !== et ||
        B[33] !== K ||
        B[34] !== es ||
        B[35] !== en ||
        B[36] !== e7 ||
        B[37] !== eH ||
        B[38] !== eG ||
        B[39] !== ei ||
        B[40] !== eV ||
        B[41] !== eo ||
        B[42] !== ed ||
        B[43] !== eQ ||
        B[44] !== eu ||
        B[45] !== ec ||
        B[46] !== e6 ||
        B[47] !== e4 ||
        B[48] !== eB ||
        B[49] !== eg ||
        B[50] !== ep ||
        B[51] !== eA ||
        B[52] !== ef ||
        B[53] !== eI ||
        B[54] !== ej ||
        B[55] !== ev ||
        B[56] !== ew ||
        B[57] !== eM ||
        B[58] !== eR ||
        B[59] !== eU ||
        B[60] !== ey ||
        B[61] !== eN ||
        B[62] !== eC ||
        B[63] !== e8 ||
        B[64] !== e1 ||
        B[65] !== eE ||
        B[66] !== eS ||
        B[67] !== G ||
        B[68] !== eZ ||
        B[69] !== ne ||
        B[70] !== e9 ||
        B[71] !== eT ||
        B[72] !== Z ||
        B[73] !== eW ||
        B[74] !== nn
      ) {
        q = Symbol.for("react.early_return_sentinel")
        e: {
          let e, n, t, a, i, o
          B[89] !== nn
            ? ((e = (e) =>
                ("app" !== e.kind || na(e.app)) && (null == e.manifestAppId || !nn.has((0, k.$)(e.manifestAppId)))),
              (B[89] = nn),
              (B[90] = e))
            : (e = B[90])
          let c = ep.filter(e)
          if (!(
            null != G ||
            (en?.length ?? 0) > 0 ||
            (null != eE && eE.items.length > 0) ||
            (ne && (J.length > 0 || Z.length > 0)) ||
            c.length > 0 ||
            ed.length > 0 ||
            eT.length > 0 ||
            eN.hooks.length > 0 ||
            e4 ||
            e9
          )) {
            q = null
            break e
          }
          B[91] !== eY || B[92] !== eo || B[93] !== eB || B[94] !== eN.appTemplates?.length || B[95] !== e1
            ? ((n = eY && null != e1 && 1 ? (0, ez.x1)(e1, eN.appTemplates?.length ?? 0) : void 0),
              (B[91] = eY),
              (B[92] = eo),
              (B[93] = eB),
              (B[94] = eN.appTemplates?.length),
              (B[95] = e1),
              (B[96] = n))
            : (n = B[96])
          let u = n,
            m = J.length
          if (B[97] !== eS || B[98] !== u || B[99] !== Z) {
            let e
            ;(B[101] !== eS || B[102] !== u
              ? ((e = (e) => null == u || !eS?.some((n) => n.template_id === e.templateId && !0 === n.can_setup)),
                (B[101] = eS),
                (B[102] = u),
                (B[103] = e))
              : (e = B[103]),
              (t = Z.filter(e)),
              (B[97] = eS),
              (B[98] = u),
              (B[99] = Z),
              (B[100] = t))
          } else t = B[100]
          let g = m + t.length,
            f = Z.length > 1 || (1 === Z.length && "required_app_unavailable" !== eN.summary.disabledReason)
          B[104] !== H ? ((a = (e) => "disabled-by-admin" !== H[e.id]), (B[104] = H), (B[105] = a)) : (a = B[105])
          let h = J.filter(a)
          B[106] !== H ? ((i = (e) => "disabled-by-admin" === H[e.id]), (B[106] = H), (B[107] = i)) : (i = B[107])
          let x = J.filter(i),
            y = eQ.formatMessage(e0.otherAppCategory),
            I = (function (e) {
              let n = new Map()
              for (let t of e) {
                let e = n.get(t.category)
                if (null == e) {
                  n.set(t.category, [t])
                  continue
                }
                e.push(t)
              }
              return [...n].map(([e, n]) => ({ category: e, items: n }))
            })([
              ...h.map((e) => ({ app: e, category: ng(e.branding?.category, y), isDisabledByAdmin: !1, kind: "app" })),
              ...x.map((e) => ({ app: e, category: ng(e.branding?.category, y), isDisabledByAdmin: !0, kind: "app" })),
              ...Z.map((e) => ({ category: ng(e.category, y), kind: "template", template: e })),
            ]),
            W = I.length > 1
          v = eV > 0 && null != ey
          let F = eQ.formatMessage({
            id: "plugins.detail.scheduledTasks.customSchedule",
            defaultMessage: "Custom schedule",
          })
          ;(($ = "plugin-includes"),
            (z = "contents [--radius-token-row:var(--radius-lg)]"),
            B[108] === Symbol.for("react.memo_cache_sentinel")
              ? ((A = (0, p.A)(E.m, "empty:hidden")), (B[108] = A))
              : (A = B[108]),
            B[109] !== e4
              ? ((w = e4 ? (0, l.jsx)(nu, { announceLoading: !0 }) : null), (B[109] = e4), (B[110] = w))
              : (w = B[110]),
            (_ =
              ne && (g > 0 || f)
                ? (0, l.jsx)(d.Ay, {
                    inset: !1,
                    count: g > 0 ? g : void 0,
                    title:
                      0 === g
                        ? (0, l.jsx)(b.A, { id: "plugins.detail.includes.appSetup.title", defaultMessage: "App setup" })
                        : (0, l.jsx)(b.A, { id: "plugins.detail.includes.apps.title", defaultMessage: "Apps" }),
                    children: (0, l.jsx)("div", {
                      className: "flex flex-col gap-3",
                      children: I.map((e, n) =>
                        (0, l.jsxs)(
                          "div",
                          {
                            className: (0, p.A)("flex flex-col gap-2", W && n > 0 && "pt-2"),
                            children: [
                              W
                                ? (0, l.jsx)("div", {
                                    className: "px-[var(--padding-row-x)] text-sm text-tertiary",
                                    children: e.category,
                                  })
                                : null,
                              (0, l.jsx)(eq.R, {
                                previewItems: e.items.map(nm),
                                children: e.items.map((e) => {
                                  var n, t, a
                                  let i
                                  if ("template" === e.kind)
                                    return (0, l.jsx)(
                                      eb.D,
                                      {
                                        template: e.template,
                                        managementUrl: eS?.some(
                                          (n) => n.template_id === e.template.templateId && !0 === n.can_setup,
                                        )
                                          ? u
                                          : void 0,
                                        onManageApps: eI,
                                      },
                                      `app-template-${e.template.templateId}`,
                                    )
                                  let r = (0, k.$)(e.app.id),
                                    {
                                      canConnect: o,
                                      canReconnect: d,
                                      requiresReauth: c,
                                      isUnavailable: p,
                                    } = X?.get(r) ?? {},
                                    m = null != et && r === (0, k.$)(et)
                                  return (
                                    eG && m && e.app.isAccessible
                                      ? (i = !1)
                                      : !e.isDisabledByAdmin &&
                                        null != u &&
                                        eS?.some((e) =>
                                          e.instances?.some((e) => "USER" === e.scope && (0, k.$)(e.id) === r),
                                        ) &&
                                        (i = (0, l.jsx)(eb.u, { href: u, onManageApps: eI })),
                                    (0, l.jsx)(
                                      el.S,
                                      {
                                        app: e.app,
                                        connectButtonImpressionSurface: K,
                                        connectionAction: i,
                                        appRestriction: (0, j.e$)(e.app.id, ei),
                                        cardIconContainerVariant: "outline",
                                        cardIconFillsContainer: !0,
                                        disabledTooltip:
                                          ((n = e.isDisabledByAdmin),
                                          (t = "connector-unavailable" === H[e.app.id] || !0 === p),
                                          (a = eN.summary),
                                          n
                                            ? (0, l.jsx)(b.A, {
                                                id: "plugins.detail.includes.appAdminDisabledExplanation",
                                                defaultMessage:
                                                  "This app isn\u2019t enabled for your workspace. Contact your admin to enable it",
                                              })
                                            : t
                                              ? (0, l.jsx)(b.A, {
                                                  id: "plugins.detail.includes.appUnavailableExplanation",
                                                  defaultMessage: "This app isn\u2019t available",
                                                })
                                              : (0, ex.Ei)(a)
                                                ? (0, l.jsx)(eO.z, {
                                                    disabledReason: a.disabledReason,
                                                    children: (0, l.jsx)(b.A, {
                                                      id: "plugins.detail.includes.pluginDisabledExplanation",
                                                      defaultMessage:
                                                        "This app can\u2019t be used while the plugin is disabled",
                                                    }),
                                                  })
                                                : null),
                                        blockedStatusLabel: e.isDisabledByAdmin
                                          ? (0, l.jsx)(s.m, {
                                              content: (0, l.jsx)(b.A, { ...e0.disabledByAdminBadge }),
                                              children: (0, l.jsx)("span", {
                                                role: "img",
                                                "aria-label": eQ.formatMessage(e0.disabledByAdminBadge),
                                                onPointerMove: nr,
                                                children: (0, l.jsx)(Y.A, { className: "icon-sm shrink-0" }),
                                              }),
                                            })
                                          : void 0,
                                        installBlockedReason: e.isDisabledByAdmin ? "disabled-by-admin" : null,
                                        isConfigPending: ec,
                                        isConnectingApp: eu(e.app.id),
                                        canReconnect: d,
                                        requiresReauth: c,
                                        isConnectionUnavailable: p,
                                        hideAppConnectionDropdown: null === es || (null != es && r === (0, k.$)(es)),
                                        installedStateAction: eN.summary.installed ? "toggle" : "check",
                                        manageAction: "menu",
                                        remotePluginId: e1,
                                        presentation: "row",
                                        showInstallAction: eN.summary.installed ? !1 !== o : eg && !0 === o,
                                        updatingAppId: eW,
                                        onInstallApp: ef,
                                        onOpenAppTools: ej,
                                        onDisconnectApp: eA,
                                        onOpenPluginSettingsUrl: ew,
                                        onSetAppEnabled: eM,
                                      },
                                      `app-${e.app.id}`,
                                    )
                                  )
                                }),
                              }),
                            ],
                          },
                          e.category,
                        ),
                      ),
                    }),
                  })
                : null),
            (S = en),
            (P =
              c.length > 0
                ? (0, l.jsx)(R.J, {
                    disableContentInlineInset: !0,
                    count: c.length,
                    title: (0, l.jsx)(b.A, {
                      id: "plugins.detail.includes.mcpServers.title",
                      defaultMessage: "MCP servers",
                    }),
                    children: (0, l.jsx)(eq.R, {
                      children: c.map((e) =>
                        "app" === e.kind
                          ? (0, l.jsx)(
                              el.S,
                              {
                                app: e.app,
                                connectButtonImpressionSurface: K,
                                appRestriction: (0, j.e$)(e.app.id, ei),
                                cardIcon: (0, l.jsx)(np, {
                                  children: (0, l.jsx)(N.R, {
                                    alt: e.app.name,
                                    appInfo: e.app,
                                    className: "icon-sm",
                                    fallback: (0, l.jsx)(L.I, {
                                      className: "text-secondary",
                                      "aria-hidden": !1,
                                      asset: r.W,
                                    }),
                                  }),
                                }),
                                cardIconContainer: !1,
                                cardIconPlacement: "inline",
                                cardDescriptionPlacement: "inline",
                                isConfigPending: ec,
                                isConnectingApp: eu(e.app.id),
                                canReconnect: X?.get((0, k.$)(e.app.id))?.canReconnect,
                                installedStateAction: eN.summary.installed ? "toggle" : "check",
                                manageAction: "menu",
                                remotePluginId: e1,
                                presentation: "row",
                                showInstallAction:
                                  eN.summary.installed && X?.get((0, k.$)(e.app.id))?.canConnect !== !1,
                                updatingAppId: eW,
                                onInstallApp: ef,
                                onOpenAppTools: ej,
                                onDisconnectApp: eA,
                                onOpenPluginSettingsUrl: ew,
                                onSetAppEnabled: eM,
                              },
                              `mcp-app-${e.app.id}`,
                            )
                          : (0, l.jsx)(
                              nl,
                              {
                                enabled: e.enabled,
                                installed: e.installed,
                                logoUrl: eC,
                                name: e.name,
                                onOpenSettings: ev,
                                onToggleEnabled: (n) => {
                                  null != e.configKey && eU(e.configKey, n)
                                },
                              },
                              `mcp-config-${e.name}`,
                            ),
                      ),
                    }),
                  })
                : null),
            (C = G),
            B[111] !== e4 ? ((U = e4 ? (0, l.jsx)(nu, {}) : null), (B[111] = e4), (B[112] = U)) : (U = B[112]),
            B[113] !== e7 || B[114] !== eo || B[115] !== e6 || B[116] !== e4 || B[117] !== e8 || B[118] !== e9
              ? ((T =
                  !e4 && e9
                    ? (0, l.jsx)(eP, {
                        dependencies: e7?.plugin.dependencies,
                        hostId: eo,
                        isError: e6,
                        onRetry: () => void e8(),
                      })
                    : null),
                (B[113] = e7),
                (B[114] = eo),
                (B[115] = e6),
                (B[116] = e4),
                (B[117] = e8),
                (B[118] = e9),
                (B[119] = T))
              : (T = B[119]),
            B[120] !== eH || B[121] !== eG || B[122] !== eo || B[123] !== eN.summary || B[124] !== eZ
              ? ((o = eG && eH && (null != eZ || null == (0, eL.qP)(eN.summary, eo))),
                (B[120] = eH),
                (B[121] = eG),
                (B[122] = eo),
                (B[123] = eN.summary),
                (B[124] = eZ),
                (B[125] = o))
              : (o = B[125]),
            B[126] !== eo || B[127] !== ed || B[128] !== eR || B[129] !== eN || B[130] !== o || B[131] !== eT
              ? ((D = (0, l.jsx)(eF.j, {
                  hostId: eo,
                  hideCardActions: o,
                  plugin: eN,
                  installedSkills: ed,
                  unavailableSkills: eT,
                  onSkillsUpdated: eR,
                })),
                (B[126] = eo),
                (B[127] = ed),
                (B[128] = eR),
                (B[129] = eN),
                (B[130] = o),
                (B[131] = eT),
                (B[132] = D))
              : (D = B[132]),
            (O =
              null != eE && eE.items.length > 0
                ? (0, l.jsx)(R.J, {
                    id: "plugin-scheduled-tasks",
                    disableContentInlineInset: !0,
                    count: eE.items.length,
                    title: (0, l.jsx)(b.A, { id: "plugins.detail.scheduledTasks", defaultMessage: "Scheduled" }),
                    children: (0, l.jsx)(eq.R, {
                      previewItems: eE.items.map(ns),
                      children: eE.items.map((e) =>
                        (0, l.jsx)(
                          e$.I,
                          {
                            hostId: eo,
                            scheduleLabel: (0, M.em)({ rrule: e.rrule, intl: eQ, fallbackMessage: F }) ?? F,
                            template: e,
                            onSetUpTemplate: eE.onSetUpTemplate,
                          },
                          e.key,
                        ),
                      ),
                    }),
                  })
                : null))
        }
        ;((B[28] = X),
          (B[29] = H),
          (B[30] = J),
          (B[31] = eY),
          (B[32] = et),
          (B[33] = K),
          (B[34] = es),
          (B[35] = en),
          (B[36] = e7),
          (B[37] = eH),
          (B[38] = eG),
          (B[39] = ei),
          (B[40] = eV),
          (B[41] = eo),
          (B[42] = ed),
          (B[43] = eQ),
          (B[44] = eu),
          (B[45] = ec),
          (B[46] = e6),
          (B[47] = e4),
          (B[48] = eB),
          (B[49] = eg),
          (B[50] = ep),
          (B[51] = eA),
          (B[52] = ef),
          (B[53] = eI),
          (B[54] = ej),
          (B[55] = ev),
          (B[56] = ew),
          (B[57] = eM),
          (B[58] = eR),
          (B[59] = eU),
          (B[60] = ey),
          (B[61] = eN),
          (B[62] = eC),
          (B[63] = e8),
          (B[64] = e1),
          (B[65] = eE),
          (B[66] = eS),
          (B[67] = G),
          (B[68] = eZ),
          (B[69] = ne),
          (B[70] = e9),
          (B[71] = eT),
          (B[72] = Z),
          (B[73] = eW),
          (B[74] = nn),
          (B[75] = v),
          (B[76] = A),
          (B[77] = w),
          (B[78] = _),
          (B[79] = S),
          (B[80] = P),
          (B[81] = C),
          (B[82] = U),
          (B[83] = T),
          (B[84] = D),
          (B[85] = O),
          (B[86] = $),
          (B[87] = z),
          (B[88] = q))
      } else
        ((v = B[75]),
          (A = B[76]),
          (w = B[77]),
          (_ = B[78]),
          (S = B[79]),
          (P = B[80]),
          (C = B[81]),
          (U = B[82]),
          (T = B[83]),
          (D = B[84]),
          (O = B[85]),
          ($ = B[86]),
          (z = B[87]),
          (q = B[88]))
      return q !== Symbol.for("react.early_return_sentinel")
        ? q
        : (B[133] !== eV ||
          B[134] !== eo ||
          B[135] !== eh ||
          B[136] !== ey ||
          B[137] !== eN.hooks.length ||
          B[138] !== eN.summary.id ||
          B[139] !== eN.summary.installed ||
          B[140] !== v
            ? ((W =
                eN.hooks.length > 0
                  ? (0, l.jsx)(R.J, {
                      disableContentInlineInset: !0,
                      title: (0, l.jsx)(b.A, { ...e0.hooksTitle }),
                      children: (0, l.jsx)(nf, {
                        hostId: eo,
                        pluginId: eN.summary.id,
                        hooksNeedingReviewCount: eV,
                        installed: eN.summary.installed,
                        onOpenHooksSettings: eh,
                        onTrustAllHooks: ey,
                        shouldShowReviewActions: v,
                      }),
                    })
                  : null),
              (B[133] = eV),
              (B[134] = eo),
              (B[135] = eh),
              (B[136] = ey),
              (B[137] = eN.hooks.length),
              (B[138] = eN.summary.id),
              (B[139] = eN.summary.installed),
              (B[140] = v),
              (B[141] = W))
            : (W = B[141]),
          B[142] !== A ||
          B[143] !== w ||
          B[144] !== _ ||
          B[145] !== S ||
          B[146] !== P ||
          B[147] !== C ||
          B[148] !== U ||
          B[149] !== T ||
          B[150] !== D ||
          B[151] !== O ||
          B[152] !== W
            ? ((F = (0, l.jsxs)("div", { className: A, children: [w, _, S, P, C, U, T, D, O, W] })),
              (B[142] = A),
              (B[143] = w),
              (B[144] = _),
              (B[145] = S),
              (B[146] = P),
              (B[147] = C),
              (B[148] = U),
              (B[149] = T),
              (B[150] = D),
              (B[151] = O),
              (B[152] = W),
              (B[153] = F))
            : (F = B[153]),
          B[154] !== $ || B[155] !== z || B[156] !== F
            ? ((V = (0, l.jsx)("div", { id: $, className: z, children: F })),
              (B[154] = $),
              (B[155] = z),
              (B[156] = F),
              (B[157] = V))
            : (V = B[157]),
          V)
    }
    function ns(e) {
      return { icon: (0, l.jsx)(F.A, { className: "size-3.5 text-secondary" }), key: e.key, label: e.name }
    }
    function nr(e) {
      e.stopPropagation()
    }
    function no(e) {
      return (0, k.$)(e.id)
    }
    function nd(e) {
      return e.categories.length > 0
    }
    function nc(e) {
      let n,
        t,
        i,
        s,
        r,
        o,
        d,
        c,
        u,
        m,
        g,
        f,
        h = (0, a.c)(32),
        { plugin: x, presentation: y } = e
      h[0] !== x ? ((n = null == x ? null : (0, e1.zY)(x.summary)), (h[0] = x), (h[1] = n)) : (n = h[1])
      let b = n
      h[2] !== x ? ((t = null == x ? null : nb(x)), (h[2] = x), (h[3] = t)) : (t = h[3])
      let v = t
      h[4] !== x ? ((i = null == x ? null : nv(x)), (h[4] = x), (h[5] = i)) : (i = h[5])
      let j = i,
        A = "dialog" === y ? "external-browser" : void 0,
        k = null == x || void 0,
        w = null == x && "motion-safe:animate-pulse"
      ;(h[6] !== w ? ((s = (0, p.A)(w)), (h[6] = w), (h[7] = s)) : (s = h[7]),
        h[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, l.jsx)("div", {
              "aria-hidden": !0,
              className: "h-token-button-composer w-14 rounded-lg bg-text/10 motion-safe:animate-pulse",
            })),
            (h[8] = r))
          : (r = h[8]))
      let _ = x?.summary.interface?.developerName
      return (
        h[9] !== x ? ((o = null == x ? void 0 : nx(x)), (h[9] = x), (h[10] = o)) : (o = h[10]),
        h[11] !== b || h[12] !== _ || h[13] !== o || h[14] !== j
          ? ((d = (0, l.jsx)(eT, { actions: r, developerName: _, iconPaths: b, tagline: j, title: o })),
            (h[11] = b),
            (h[12] = _),
            (h[13] = o),
            (h[14] = j),
            (h[15] = d))
          : (d = h[15]),
        h[16] !== d || h[17] !== k || h[18] !== s
          ? ((c = (0, l.jsx)("div", { "aria-hidden": k, className: s, children: d })),
            (h[16] = d),
            (h[17] = k),
            (h[18] = s),
            (h[19] = c))
          : (c = h[19]),
        h[20] !== v || h[21] !== A || h[22] !== j
          ? ((u =
              v && v !== j
                ? (0, l.jsx)("div", {
                    className: "min-w-0 px-[var(--detail-page-inline-inset)]",
                    children: (0, l.jsx)(X.W, { openTarget: A, children: v }),
                  })
                : null),
            (h[20] = v),
            (h[21] = A),
            (h[22] = j),
            (h[23] = u))
          : (u = h[23]),
        h[24] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, l.jsxs)("div", {
              className: E.m,
              children: [(0, l.jsx)(nu, { announceLoading: !0 }), (0, l.jsx)(nu, {})],
            })),
            (h[24] = m))
          : (m = h[24]),
        h[25] !== A || h[26] !== x
          ? ((g = null == x ? null : (0, l.jsx)(nn, { plugin: x, openTarget: A })),
            (h[25] = A),
            (h[26] = x),
            (h[27] = g))
          : (g = h[27]),
        h[28] !== c || h[29] !== u || h[30] !== g
          ? ((f = (0, l.jsxs)(E.P, { children: [c, u, m, g] })), (h[28] = c), (h[29] = u), (h[30] = g), (h[31] = f))
          : (f = h[31]),
        f
      )
    }
    function nu(e) {
      let n,
        t,
        i,
        s,
        r = (0, a.c)(8),
        { announceLoading: o } = e,
        d = void 0 !== o && o,
        c = d ? "status" : void 0,
        u = !d || void 0
      return (
        r[0] !== d
          ? ((n = d
              ? (0, l.jsx)("span", {
                  className: "sr-only",
                  children: (0, l.jsx)(b.A, {
                    id: "plugins.detail.includes.loading",
                    defaultMessage: "Loading plugin details\u2026",
                  }),
                })
              : null),
            (r[0] = d),
            (r[1] = n))
          : (n = r[1]),
        r[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)("div", { "aria-hidden": !0, className: "h-4 w-24 rounded bg-text/10" })),
            (i = (0, l.jsx)("div", { "aria-hidden": !0, className: "h-12 rounded-lg bg-text/10" })),
            (r[2] = t),
            (r[3] = i))
          : ((t = r[2]), (i = r[3])),
        r[4] !== c || r[5] !== u || r[6] !== n
          ? ((s = (0, l.jsxs)("div", {
              className: "flex flex-col gap-4 px-[var(--detail-page-inline-inset)] motion-safe:animate-pulse",
              role: c,
              "aria-hidden": u,
              children: [n, t, i],
            })),
            (r[4] = c),
            (r[5] = u),
            (r[6] = n),
            (r[7] = s))
          : (s = r[7]),
        s
      )
    }
    function np(e) {
      let n,
        t = (0, a.c)(2),
        { children: i } = e
      return (
        t[0] !== i
          ? ((n = (0, l.jsx)("span", {
              className: "flex size-10 shrink-0 items-center justify-center rounded-md",
              children: i,
            })),
            (t[0] = i),
            (t[1] = n))
          : (n = t[1]),
        n
      )
    }
    function nm(e) {
      return "app" === e.kind
        ? {
            icon: (0, l.jsx)(N.R, {
              alt: "",
              appInfo: e.app,
              className: "icon-xs",
              fallback: (0, l.jsx)(O.bF, {
                className: "text-secondary",
                "aria-hidden": !1,
                asset16: r.W,
                legacyIcon: V.A,
                legacyClassName: "icon-2xs",
              }),
            }),
            key: `app-${e.app.id}`,
            label: e.app.name,
          }
        : {
            icon: (0, l.jsx)(N.R, {
              alt: "",
              className: "icon-xs",
              logoDarkUrl: e.template.logoUrlDark,
              logoUrl: e.template.logoUrl,
              fallback: (0, l.jsx)(O.bF, {
                className: "text-secondary",
                "aria-hidden": !1,
                asset16: r.W,
                legacyIcon: V.A,
                legacyClassName: "icon-2xs",
              }),
            }),
            key: `template-${e.template.templateId}`,
            label: e.template.name,
          }
    }
    function ng(e, n) {
      return (0, f.g)(e?.trim() || n, { style: "sentence" })
    }
    function nf(e) {
      let n,
        t,
        i,
        r,
        d,
        c,
        u,
        p = (0, a.c)(36),
        {
          hostId: m,
          pluginId: g,
          hooksNeedingReviewCount: f,
          installed: h,
          onOpenHooksSettings: x,
          onTrustAllHooks: j,
          shouldShowReviewActions: A,
        } = e,
        k = (0, y.A)()
      p[0] !== m || p[1] !== g
        ? ((n = (0, et.NZ)({ hostId: m, pluginId: g, source: "plugin" })), (p[0] = m), (p[1] = g), (p[2] = n))
        : (n = p[2])
      let w = (0, v.$P)(n),
        _ = null
      if (h && A) {
        let e, n, t, a, i, s
        ;(p[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(b.A, { id: "plugins.detail.includes.hooks.trustAll", defaultMessage: "Trust all" })),
            (p[3] = e))
          : (e = p[3]),
          p[4] !== j
            ? ((n = (0, l.jsx)(P.$, { color: "secondary", onClick: j, children: e })), (p[4] = j), (p[5] = n))
            : (n = p[5]),
          p[6] !== x ? ((t = (e) => (0, eA.y)(e, x)), (p[6] = x), (p[7] = t)) : (t = p[7]),
          p[8] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, l.jsx)(b.A, { id: "plugins.detail.includes.hooks.review", defaultMessage: "Review" })),
              (p[8] = a))
            : (a = p[8]),
          p[9] !== w || p[10] !== t
            ? ((i = (0, l.jsx)(P.z, { color: "secondary", href: w, onClick: t, children: a })),
              (p[9] = w),
              (p[10] = t),
              (p[11] = i))
            : (i = p[11]),
          p[12] !== n || p[13] !== i
            ? ((s = (0, l.jsxs)("span", { className: "flex items-center gap-2", children: [n, i] })),
              (p[12] = n),
              (p[13] = i),
              (p[14] = s))
            : (s = p[14]),
          (_ = s))
      } else if (h) {
        let e, n, t, a, i
        ;(p[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(b.A, { ...e0.hooksSettings })), (p[15] = e))
          : (e = p[15]),
          p[16] !== k ? ((n = k.formatMessage(e0.hooksSettings)), (p[16] = k), (p[17] = n)) : (n = p[17]),
          p[18] !== x ? ((t = (e) => (0, eA.y)(e, x)), (p[18] = x), (p[19] = t)) : (t = p[19]),
          p[20] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, l.jsx)(Q.A, { className: "icon-sm" })), (p[20] = a))
            : (a = p[20]),
          p[21] !== w || p[22] !== n || p[23] !== t
            ? ((i = (0, l.jsx)(s.m, {
                content: e,
                children: (0, l.jsx)(P.z, {
                  href: w,
                  color: "ghost",
                  size: "toolbar",
                  uniform: !0,
                  "aria-label": n,
                  onClick: t,
                  children: a,
                }),
              })),
              (p[21] = w),
              (p[22] = n),
              (p[23] = t),
              (p[24] = i))
            : (i = p[24]),
          (_ = i))
      }
      return (
        p[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)(b.A, {
              id: "plugins.detail.includes.hooks.description",
              defaultMessage: "Run deterministic scripts during the task lifecycle",
            })),
            (p[25] = t))
          : (t = p[25]),
        p[26] !== f || p[27] !== A
          ? ((i = A
              ? (0, l.jsxs)("span", {
                  className: "flex items-center gap-1 text-default",
                  children: [
                    (0, l.jsx)(O.bF, {
                      className: "shrink-0 text-warning",
                      "aria-hidden": !1,
                      asset16: o.c,
                      legacyIcon: K.A,
                      legacyClassName: "icon-2xs",
                    }),
                    (0, l.jsx)(b.A, {
                      id: "plugins.detail.includes.hooks.needsReview",
                      defaultMessage:
                        "{count, plural, one {# hook needs review before it can run} other {# hooks need review before they can run}}",
                      values: { count: f },
                    }),
                  ],
                })
              : null),
            (p[26] = f),
            (p[27] = A),
            (p[28] = i))
          : (i = p[28]),
        p[29] !== i
          ? ((r = (0, l.jsxs)("div", { className: "flex flex-col gap-1", children: [t, i] })), (p[29] = i), (p[30] = r))
          : (r = p[30]),
        p[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, l.jsx)(D.Kgi, { className: "text-secondary" })), (p[31] = d))
          : (d = p[31]),
        p[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, l.jsx)(b.A, { ...e0.hooksTitle })), (p[32] = c))
          : (c = p[32]),
        p[33] !== _ || p[34] !== r
          ? ((u = (0, l.jsx)(C.D, {
              actions: _,
              actionsPlacement: "center",
              description: r,
              descriptionClassName: "text-xs leading-4",
              icon: d,
              iconContainerVariant: "outline",
              presentation: "row",
              title: c,
            })),
            (p[33] = _),
            (p[34] = r),
            (p[35] = u))
          : (u = p[35]),
        u
      )
    }
    function nh(e) {
      let n,
        t,
        i,
        s = (0, a.c)(9),
        { ariaLabel: r, href: o, openTarget: d } = e
      return (
        s[0] !== o || s[1] !== d
          ? ((n = (e) => {
              ;(0, U.PQ)({ event: e, href: o, openTarget: d, initiator: "open_in_browser_bridge" })
            }),
            (t = (0, l.jsx)(T.g, { size: 16, href: o, openTarget: d })),
            (s[0] = o),
            (s[1] = d),
            (s[2] = n),
            (s[3] = t))
          : ((n = s[2]), (t = s[3])),
        s[4] !== r || s[5] !== o || s[6] !== n || s[7] !== t
          ? ((i = (0, l.jsx)("a", {
              "aria-label": r,
              className:
                "relative isolate inline-flex size-5 cursor-interaction items-center justify-center rounded-md text-default! outline-none before:absolute before:-inset-1 before:-z-10 before:rounded-md before:content-[''] hover:before:bg-secondary-ghost-hover focus-visible:before:ring-1 focus-visible:before:ring-ring",
              href: o,
              onClick: n,
              children: t,
            })),
            (s[4] = r),
            (s[5] = o),
            (s[6] = n),
            (s[7] = t),
            (s[8] = i))
          : (i = s[8]),
        i
      )
    }
    function nx(e) {
      return e.summary.interface?.displayName ?? e.summary.name
    }
    function ny(e) {
      return 0 === e.length ? e : `${e[0].toUpperCase()}${e.slice(1)}`
    }
    function nb(e) {
      return (
        [e.summary.interface?.longDescription, e.description, e.summary.interface?.shortDescription].find((e) =>
          e?.trim(),
        ) ?? null
      )
    }
    function nv(e) {
      return (
        [e.summary.interface?.shortDescription, e.description, e.summary.interface?.longDescription].find((e) =>
          e?.trim(),
        ) ?? null
      )
    }
  },
  UK4N(e, n, t) {
    let l = (0, t("xvF4").a)({
      name: "circle-grid-2x2-connect-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.974609, y: 1.974609, width: 12.050781, height: 12.047852 },
        visualBounds: { x: 1.974609, y: 1.974609, width: 12.050781, height: 12.047852 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.974609, y: 1.974609, width: 12.050781, height: 12.047852 },
        center: { x: 8, y: 7.998535 },
        insets: { top: 1.974609, right: 1.97461, bottom: 1.977539, left: 1.974609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 7.998535 }, foreground: { x: 8, y: 7.998535 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M11.3375 1.975c1.4875 0 2.6875 1.2 2.6875 2.6875 0 1.4875-1.2 2.7-2.6875 2.7-0.5625 0-1.075-0.175-1.5-0.4625l-2.9375 2.9375c0.2875 0.425 0.4625 0.9375 0.4625 1.4875 0 1.4875-1.2125 2.7-2.7 2.7-1.4875 0-2.6875-1.2125-2.6875-2.7 0-1.475 1.2-2.6875 2.6875-2.6875 0.5625 0 1.075 0.175 1.5 0.4625l2.9375-2.9375c-0.2875-0.425-0.4625-0.9375-0.4625-1.5 0-1.4875 1.2125-2.6875 2.7-2.6875zM4.6625 9.6875c-0.9 0-1.6375 0.7375-1.6375 1.6375 0 0.9125 0.7375 1.65 1.6375 1.65 0.9125 0 1.65-0.7375 1.65-1.65 0-0.9-0.7375-1.6375-1.65-1.6375zM11.3375 3.025c-0.9125 0-1.65 0.7375-1.65 1.6375 0 0.9125 0.7375 1.65 1.65 1.65 0.9 0 1.6375-0.7375 1.6375-1.65 0-0.9-0.7375-1.6375-1.6375-1.6375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M11.3375 8.6375c1.4875 0 2.6875 1.2125 2.6875 2.6875 0 1.4875-1.2 2.7-2.6875 2.7-1.4875 0-2.7-1.2125-2.7-2.7 0-1.475 1.2125-2.6875 2.7-2.6875zM11.3375 9.6875c-0.9125 0-1.65 0.7375-1.65 1.6375 0 0.9125 0.7375 1.65 1.65 1.65 0.9 0 1.6375-0.7375 1.6375-1.65 0-0.9-0.7375-1.6375-1.6375-1.6375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M4.6625 1.975c1.4875 0 2.7 1.2 2.7 2.6875 0 1.4875-1.2125 2.7-2.7 2.7-1.4875 0-2.6875-1.2125-2.6875-2.7 0-1.4875 1.2-2.6875 2.6875-2.6875zM4.6625 3.025c-0.9 0-1.6375 0.7375-1.6375 1.6375 0 0.9125 0.7375 1.65 1.6375 1.65 0.9125 0 1.65-0.7375 1.65-1.65 0-0.9-0.7375-1.6375-1.65-1.6375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    t.d(n, {}, { W: l })
  },
}
//# sourceMappingURL=333817.7b21cccd15.js.map
