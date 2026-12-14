export const __rspack_esm_ids = [215702]
export const __webpack_modules__ = {
  hCxS(e, t, a) {
    var n = a("alUj")
    ;(a("AApV"),
      (t.A = (e) =>
        (0, n.jsxs)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: 20,
          height: 20,
          fill: "currentColor",
          viewBox: "0 0 20 20",
          ...e,
          children: [
            (0, n.jsx)("path", {
              d: "M9.995 12.315c.489 0 .875.37.875.842 0 .473-.386.843-.875.843-.488 0-.875-.37-.875-.843 0-.472.387-.842.875-.842ZM10.001 6c.478 0 .778.295.778.79 0 .042 0 .107-.006.16l-.08 3.716c-.016.456-.252.725-.698.725-.445 0-.681-.269-.692-.725L9.217 6.95c0-.053-.006-.118-.006-.16 0-.495.307-.79.79-.79Z",
            }),
            (0, n.jsx)("path", {
              fillRule: "evenodd",
              d: "M10 2.085a7.915 7.915 0 1 1 0 15.83 7.915 7.915 0 0 1 0-15.83Zm0 1.33a6.585 6.585 0 1 0 0 13.17 6.585 6.585 0 0 0 0-13.17Z",
              clipRule: "evenodd",
            }),
          ],
        })))
  },
  y2YS(e, t, a) {
    var n = a("iRMi"),
      l = a("yGJW")
    a.d(
      t,
      {},
      {
        i: function (e, t, a) {
          ;(0, l.yy)(e, n.CodexElicitationEvent, { ...t, stage: "interacted", action: a })
        },
      },
    )
  },
  WZIn(e, t, a) {
    var n = a("alUj"),
      l = a("niyd"),
      s = a("qRqa"),
      o = a("iFSw")
    a.d(
      t,
      {},
      {
        V: function (e) {
          let t,
            a,
            i,
            r,
            d,
            u,
            c = (0, l.c)(40),
            {
              actions: m,
              autoFocusName: h,
              children: g,
              closeAction: f,
              footer: p,
              name: x,
              onKeyDown: y,
              onNameChange: b,
              renderSlots: v,
              statusLabel: A,
            } = e,
            _ = void 0 !== h && h,
            j = void 0 === p ? null : p
          c[0] !== A
            ? ((t =
                null == A
                  ? null
                  : (0, n.jsx)("div", {
                      className: "text-sm font-medium text-info electron:ms-1 extension:-ms-1",
                      children: A,
                    })),
              (c[0] = A),
              (c[1] = t))
            : (t = c[1])
          let S = t,
            w =
              null == v || null != m || null != S
                ? "h-full overflow-y-auto px-panel pb-panel"
                : "h-full overflow-y-auto p-panel"
          ;(c[2] !== _ || c[3] !== x || c[4] !== b
            ? ((a =
                null == b
                  ? (0, n.jsx)(o.Mx, { id: "automation-detail-panel-title", readOnly: !0, value: x })
                  : (0, n.jsx)(o.Mx, { id: "automation-detail-panel-title", autoFocus: _, value: x, onChange: b })),
              (c[2] = _),
              (c[3] = x),
              (c[4] = b),
              (c[5] = a))
            : (a = c[5]),
            c[6] !== g || c[7] !== a
              ? ((i = (0, n.jsxs)("div", { className: "flex flex-col gap-6", children: [a, g] })),
                (c[6] = g),
                (c[7] = a),
                (c[8] = i))
              : (i = c[8]),
            c[9] !== w || c[10] !== i
              ? ((r = (0, n.jsx)("div", { className: w, children: i })), (c[9] = w), (c[10] = i), (c[11] = r))
              : (r = c[11]))
          let I = r
          if (null != v) {
            let e
            if (c[12] !== m || c[13] !== I || c[14] !== j || c[15] !== S || c[16] !== y || c[17] !== v) {
              let t, a, l, s
              ;(c[19] !== m || c[20] !== S
                ? ((t =
                    null == m && null == S
                      ? null
                      : (0, n.jsxs)("div", {
                          className: "flex h-toolbar min-w-0 shrink-0 items-center gap-2 px-toolbar",
                          children: [
                            S,
                            (0, n.jsx)("div", {
                              className: "ms-auto flex min-w-0 shrink-0 items-center gap-1.5",
                              children: m,
                            }),
                          ],
                        })),
                  (c[19] = m),
                  (c[20] = S),
                  (c[21] = t))
                : (t = c[21]),
                c[22] !== I
                  ? ((a = (0, n.jsx)("div", { className: "min-h-0 flex-1", children: I })), (c[22] = I), (c[23] = a))
                  : (a = c[23]),
                c[24] !== j
                  ? ((l =
                      null == j
                        ? null
                        : (0, n.jsx)("div", { className: "shrink-0 border-t border-default p-panel", children: j })),
                    (c[24] = j),
                    (c[25] = l))
                  : (l = c[25]),
                c[26] !== y || c[27] !== a || c[28] !== l || c[29] !== t
                  ? ((s = (0, n.jsxs)("div", {
                      className: "flex h-full min-h-0 flex-col bg-surface",
                      role: "presentation",
                      onKeyDown: y,
                      children: [t, a, l],
                    })),
                    (c[26] = y),
                    (c[27] = a),
                    (c[28] = l),
                    (c[29] = t),
                    (c[30] = s))
                  : (s = c[30]),
                (e = v({ headerRows: [], content: s })),
                (c[12] = m),
                (c[13] = I),
                (c[14] = j),
                (c[15] = S),
                (c[16] = y),
                (c[17] = v),
                (c[18] = e))
            } else e = c[18]
            return e
          }
          return (
            c[31] !== f
              ? ((d = null == f ? { showCloseButton: !1 } : { closeLabel: f.label, onClose: f.onClose }),
                (c[31] = f),
                (c[32] = d))
              : (d = c[32]),
            c[33] !== m || c[34] !== I || c[35] !== j || c[36] !== S || c[37] !== y || c[38] !== d
              ? ((u = (0, n.jsx)(s.JR, { actions: m, footer: j, leading: S, onKeyDown: y, ...d, children: I })),
                (c[33] = m),
                (c[34] = I),
                (c[35] = j),
                (c[36] = S),
                (c[37] = y),
                (c[38] = d),
                (c[39] = u))
              : (u = c[39]),
            u
          )
        },
      },
    )
  },
  cKcF(e, t, a) {
    a.d(t, { AutomationsLayoutPage: () => a$ })
    var n = a("alUj"),
      l = a("niyd"),
      s = a("UUMA"),
      o = a("V6y6"),
      i = a("wBBm"),
      r = a("fo2r"),
      d = a("meUz"),
      u = a("FQih"),
      c = a("AApV"),
      m = a("VsZQ"),
      h = a("Uokk"),
      g = a("To5n"),
      f = a("lQHi"),
      p = a("y2YS"),
      x = a("eYlV"),
      y = a("ChYf"),
      b = a("Dgwo"),
      v = a("lqHG"),
      A = a("OHD8k"),
      _ = a("SPnB"),
      j = a("sNfo"),
      S = a("qKlE"),
      w = a("NVPY"),
      I = a("odKs"),
      M = a("GIgU"),
      C = a("sn2N"),
      T = a("MM0V"),
      N = a("ygO2"),
      k = a("fUne"),
      E = a("mUDD"),
      O = a("jHtb"),
      U = a("FWqt"),
      R = a("rGeA"),
      D = a("AWNZ"),
      P = a("ZEx5"),
      L = a("hobO"),
      F = a("cOBD")
    function G(e) {
      let t,
        a,
        s,
        o,
        i,
        r,
        d,
        u,
        c,
        m,
        g,
        f,
        p,
        x,
        y,
        b = (0, l.c)(31),
        { hostId: v, name: A, prompt: _, rrule: j, onConfirm: S, onOpenChange: w } = e
      return (
        b[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)(h.A, { id: "common.close", defaultMessage: "Close" })), (b[0] = t))
          : (t = b[0]),
        b[1] !== S || b[2] !== w
          ? ((a = (e) => {
              ;(e.preventDefault(), S(), w(!1))
            }),
            (b[1] = S),
            (b[2] = w),
            (b[3] = a))
          : (a = b[3]),
        b[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, n.jsx)(U.A, { className: "icon-md text-secondary" })), (b[4] = s))
          : (s = b[4]),
        b[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, n.jsx)(h.A, { id: "inbox.automations.pluginTemplatePreview.kind", defaultMessage: "Scheduled" })),
            (b[5] = o))
          : (o = b[5]),
        b[6] !== A
          ? ((i = (0, n.jsx)(E.c7, {
              icon: s,
              title: (0, n.jsx)(k.L3, { children: (0, n.jsx)(L.Rv, { kind: o, title: A }) }),
            })),
            (b[6] = A),
            (b[7] = i))
          : (i = b[7]),
        b[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, n.jsx)(T.l, {
              Icon: R.A,
              type: "infoAccent",
              content: (0, n.jsx)(k.rr, {
                children: (0, n.jsx)(h.A, {
                  id: "inbox.automations.pluginTemplatePreview.resetDescription",
                  defaultMessage: "Your customized title, prompt, and schedule will be replaced",
                }),
              }),
            })),
            (b[8] = r))
          : (r = b[8]),
        b[9] !== v || b[10] !== _
          ? ((d = (0, n.jsx)(P.t, {
              variant: "secondary",
              children: (0, n.jsx)("div", {
                className: "vertical-scroll-fade-mask max-h-80 overflow-y-auto p-4",
                children: (0, n.jsx)(O.J, {
                  cwd: null,
                  hostId: v,
                  pluginMentionPresentation: "static",
                  text: _,
                  variant: "compact",
                }),
              }),
            })),
            (b[9] = v),
            (b[10] = _),
            (b[11] = d))
          : (d = b[11]),
        b[12] !== j ? ((u = (0, n.jsx)(q, { rrule: j })), (b[12] = j), (b[13] = u)) : (u = b[13]),
        b[14] !== w
          ? ((c = () => {
              w(!1)
            }),
            (b[14] = w),
            (b[15] = c))
          : (c = b[15]),
        b[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, n.jsx)(h.A, { id: "inbox.automations.pluginTemplatePreview.cancel", defaultMessage: "Cancel" })),
            (b[16] = m))
          : (m = b[16]),
        b[17] !== c
          ? ((g = (0, n.jsx)(N.$, { color: "outline", type: "button", onClick: c, children: m })),
            (b[17] = c),
            (b[18] = g))
          : (g = b[18]),
        b[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, n.jsx)(N.$, {
              color: "primary",
              type: "submit",
              children: (0, n.jsx)(h.A, {
                id: "inbox.automations.pluginTemplatePreview.reset",
                defaultMessage: "Reset to defaults",
              }),
            })),
            (b[19] = f))
          : (f = b[19]),
        b[20] !== g
          ? ((p = (0, n.jsxs)(E.Es, { className: E.Hu, children: [g, f] })), (b[20] = g), (b[21] = p))
          : (p = b[21]),
        b[22] !== p || b[23] !== a || b[24] !== i || b[25] !== d || b[26] !== u
          ? ((x = (0, n.jsxs)(E.R4, {
              as: "form",
              className: "gap-4",
              size: "viewport",
              onSubmit: a,
              children: [i, r, d, u, p],
            })),
            (b[22] = p),
            (b[23] = a),
            (b[24] = i),
            (b[25] = d),
            (b[26] = u),
            (b[27] = x))
          : (x = b[27]),
        b[28] !== w || b[29] !== x
          ? ((y = (0, n.jsx)(k.lG, { dialogCloseLabel: t, open: !0, size: "wide", onOpenChange: w, children: x })),
            (b[28] = w),
            (b[29] = x),
            (b[30] = y))
          : (y = b[30]),
        y
      )
    }
    function q(e) {
      let t,
        a,
        s,
        o,
        i,
        r,
        d,
        u,
        c,
        g = (0, l.c)(21),
        { rrule: f } = e,
        p = (0, m.A)()
      if (g[0] !== p || g[1] !== f) {
        let e,
          l = (0, I.fo)(f),
          u = "custom" === l.mode ? (0, I.RD)(l.customRrule) : null,
          c = u?.frequency ?? l.mode,
          m = F.f0.find((e) => e.id === c),
          x = u?.weekdays ?? l.weekdays,
          y = F.O0.filter((e) => x.includes(e.id)),
          b =
            1 === y.length && null != y[0]
              ? p.formatMessage(y[0].longLabelMessage)
              : p.formatList(y.map((e) => p.formatMessage(e.labelMessage))),
          v = "hourly" === c || null == m ? ((0, I.lm)(l, p) ?? f) : p.formatMessage(m.labelMessage),
          A = u?.time ?? l.time
        ;((a = C.C),
          g[9] === Symbol.for("react.memo_cache_sentinel")
            ? ((d = (0, n.jsx)(h.A, { id: "inbox.automations.frequency", defaultMessage: "Frequency" })), (g[9] = d))
            : (d = g[9]),
          (t = P.t),
          (s = "secondary"),
          g[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(h.A, { id: "inbox.automations.repeat.label", defaultMessage: "Repeat" })), (g[10] = e))
            : (e = g[10]),
          (o = (0, n.jsx)(D.ic, { control: v, label: e, variant: "nested" })),
          (i =
            "weekly" === c
              ? (0, n.jsx)(D.ic, {
                  control: b,
                  label: (0, n.jsx)(h.A, { id: "inbox.automations.day.label", defaultMessage: "On" }),
                  variant: "nested",
                })
              : null),
          (r =
            "daily" === c || "weekdays" === c || "weekly" === c
              ? (0, n.jsx)(D.ic, {
                  control: (0, F.T6)(A, p),
                  label: (0, n.jsx)(h.A, { id: "inbox.automations.time.label", defaultMessage: "At" }),
                  variant: "nested",
                })
              : null),
          (g[0] = p),
          (g[1] = f),
          (g[2] = t),
          (g[3] = a),
          (g[4] = s),
          (g[5] = o),
          (g[6] = i),
          (g[7] = r),
          (g[8] = d))
      } else ((t = g[2]), (a = g[3]), (s = g[4]), (o = g[5]), (i = g[6]), (r = g[7]), (d = g[8]))
      return (
        g[11] !== t || g[12] !== s || g[13] !== o || g[14] !== i || g[15] !== r
          ? ((u = (0, n.jsxs)(t, { variant: s, children: [o, i, r] })),
            (g[11] = t),
            (g[12] = s),
            (g[13] = o),
            (g[14] = i),
            (g[15] = r),
            (g[16] = u))
          : (u = g[16]),
        g[17] !== a || g[18] !== d || g[19] !== u
          ? ((c = (0, n.jsx)(a, { title: d, children: u })), (g[17] = a), (g[18] = d), (g[19] = u), (g[20] = c))
          : (c = g[20]),
        c
      )
    }
    var B = a("m22M"),
      z = a("OWtl")
    let $ = (0, r.i1)(z.u, (e, { get: t }) => new Map(e.map((e) => [e, t(B.NE, (0, d.JXB)(e)) ?? e])))
    var H = a("gBBO"),
      K = a("OMIV"),
      V = a("K3qr"),
      W = a("JyQW"),
      X = a("hdtQ"),
      Y = a("H5Qk"),
      Z = a("HOLv"),
      J = a("sMz9")
    let Q = (0, Y.YK)({
      title: { id: "automations.syncDetails.title", defaultMessage: "Sync details" },
      issueLabel: { id: "automations.syncDetails.issueLabel", defaultMessage: "Sync details, review sync issues" },
      eligible: { id: "automations.syncDetails.ready", defaultMessage: "Ready to sync" },
      declined: { id: "automations.syncDetails.declined", defaultMessage: "Sync was declined" },
      migrating: { id: "automations.syncDetails.inProgress", defaultMessage: "Sync in progress" },
      complete: { id: "automations.syncDetails.complete", defaultMessage: "Sync complete" },
      error: { id: "automations.syncDetails.attention", defaultMessage: "Sync needs attention" },
      unavailable: {
        id: "automations.syncDetails.unavailable",
        defaultMessage: "Sync is unavailable for this account",
      },
      readFailed: {
        id: "automations.syncDetails.readFailed",
        defaultMessage: "Couldn\u2019t check sync status. Retry to check again.",
      },
      appUnavailable: {
        id: "automations.syncDetails.appUnavailable",
        defaultMessage: "The Automations app is unavailable. Retry when it\u2019s available.",
      },
      actionFailed: {
        id: "automations.syncDetails.actionFailed",
        defaultMessage: "Sync couldn\u2019t finish. Retry to continue.",
      },
    })
    function ee(e) {
      let t,
        a,
        s,
        o,
        i,
        d,
        u,
        c,
        g,
        f,
        p,
        x,
        y,
        b,
        v = (0, l.c)(38),
        { open: A, onOpenChange: _, state: j, isReadError: S, localAutomationCount: w } = e,
        I = (0, m.A)(),
        M = (0, r.Ul)(V.W6)
      v[0] !== j?.issues ? ((t = j?.issues ?? []), (v[0] = j?.issues), (v[1] = t)) : (t = v[1])
      let C = t,
        T = C.length > 0,
        O = j?.status,
        U = Q[O ?? "unavailable"]
      ;(S
        ? (U = Q.readFailed)
        : !(0, V.ZT)(O) &&
          ("app_unavailable" === M
            ? (U = Q.appUnavailable)
            : ("error" === O || M) && (U = T ? Q.error : Q.actionFailed)),
        v[2] !== T || v[3] !== I
          ? ((a = I.formatMessage(T ? Q.issueLabel : Q.title)), (v[2] = T), (v[3] = I), (v[4] = a))
          : (a = v[4]))
      let R = a
      v[5] !== I ? ((s = I.formatMessage(Q.title)), (v[5] = I), (v[6] = s)) : (s = v[6])
      let D = A || T,
        P = T ? "outline" : "ghost",
        L = !T
      return (
        v[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, n.jsx)(Z.I, { asset: X.c })), (v[7] = o))
          : (o = v[7]),
        v[8] !== T
          ? ((i =
              T &&
              (0, n.jsx)(h.A, {
                id: "inbox.automations.habitatMigration.reviewIssues",
                defaultMessage: "Review sync issues",
              })),
            (v[8] = T),
            (v[9] = i))
          : (i = v[9]),
        v[10] !== R || v[11] !== P || v[12] !== L || v[13] !== i
          ? ((d = (0, n.jsxs)(N.$, { "aria-label": R, color: P, size: "toolbar", uniform: L, children: [o, i] })),
            (v[10] = R),
            (v[11] = P),
            (v[12] = L),
            (v[13] = i),
            (v[14] = d))
          : (d = v[14]),
        v[15] !== s || v[16] !== D || v[17] !== d
          ? ((u = (0, n.jsx)(W.m, { content: s, disabled: D, children: d })),
            (v[15] = s),
            (v[16] = D),
            (v[17] = d),
            (v[18] = u))
          : (u = v[18]),
        v[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, n.jsx)(k.L3, { children: (0, n.jsx)(h.A, { ...Q.title }) })), (v[19] = c))
          : (c = v[19]),
        v[20] !== U
          ? ((g = (0, n.jsx)(E.c7, {
              title: c,
              subtitle: (0, n.jsx)(k.rr, { role: "status", children: (0, n.jsx)(h.A, { ...U }) }),
            })),
            (v[20] = U),
            (v[21] = g))
          : (g = v[21]),
        v[22] !== w
          ? ((f =
              null != w &&
              (0, n.jsx)("p", {
                className: "text-sm text-secondary",
                children: (0, n.jsx)(h.A, {
                  id: "automations.syncDetails.visibleLocalCount",
                  defaultMessage:
                    "{count, plural, one {# local automation in Scheduled} other {# local automations in Scheduled}}",
                  values: { count: w },
                }),
              })),
            (v[22] = w),
            (v[23] = f))
          : (f = v[23]),
        v[24] !== g || v[25] !== f
          ? ((p = (0, n.jsxs)(E.OO, { children: [g, f] })), (v[24] = g), (v[25] = f), (v[26] = p))
          : (p = v[26]),
        v[27] !== T || v[28] !== C
          ? ((x =
              T &&
              (0, n.jsxs)(n.Fragment, {
                children: [
                  (0, n.jsxs)(E.OO, {
                    children: [
                      (0, n.jsx)("p", {
                        className: "text-sm text-secondary",
                        children: (0, n.jsx)(h.A, {
                          id: "automations.syncDetails.repairHelp",
                          defaultMessage:
                            "Check the listed fields in each automation.toml file, then retry sync. For a request error, retry when the service is available.",
                        }),
                      }),
                      (0, n.jsx)("ul", {
                        className: "max-h-64 list-disc space-y-1 overflow-auto ps-5 text-sm break-words",
                        children: C.map(et),
                      }),
                    ],
                  }),
                  (0, n.jsx)(E.OO, {
                    children: (0, n.jsx)(E.Es, {
                      children: (0, n.jsx)(N.$, {
                        color: "outline",
                        onClick: () => void (0, J.lW)(JSON.stringify(C, null, 2)),
                        children: (0, n.jsx)(h.A, {
                          id: "inbox.automations.habitatMigration.copyIssues",
                          defaultMessage: "Copy repair details",
                        }),
                      }),
                    }),
                  }),
                ],
              })),
            (v[27] = T),
            (v[28] = C),
            (v[29] = x))
          : (x = v[29]),
        v[30] !== p || v[31] !== x
          ? ((y = (0, n.jsxs)(E.R4, { children: [p, x] })), (v[30] = p), (v[31] = x), (v[32] = y))
          : (y = v[32]),
        v[33] !== _ || v[34] !== A || v[35] !== u || v[36] !== y
          ? ((b = (0, n.jsx)(k.lG, { open: A, onOpenChange: _, size: "compact", triggerContent: u, children: y })),
            (v[33] = _),
            (v[34] = A),
            (v[35] = u),
            (v[36] = y),
            (v[37] = b))
          : (b = v[37]),
        b
      )
    }
    function et(e, t) {
      return (0, n.jsxs)(
        "li",
        {
          children: [
            null != e.automationId && (0, n.jsx)("code", { className: "block", children: e.automationId }),
            (0, n.jsx)("code", { children: [e.field, e.reason, e.value].filter(ea).join(" \xb7 ") }),
            null != e.limit &&
              (0, n.jsx)("span", {
                className: "ms-2",
                children: (0, n.jsx)(h.A, {
                  id: "automations.syncDetails.limit",
                  defaultMessage: "Limit {limit, number}",
                  values: { limit: e.limit },
                }),
              }),
          ],
        },
        t,
      )
    }
    function ea(e) {
      return null != e
    }
    function en(e) {
      let t,
        a,
        s,
        o = (0, l.c)(10)
      o[0] !== e ? ((t = void 0 === e ? {} : e), (o[0] = e), (o[1] = t)) : (t = o[1])
      let { localAutomationCount: i } = t,
        d = (0, r.Ul)(_.chatGptAuthenticatedAccountId$),
        u = (0, r.Ul)(_.chatGptAuthenticatedUserId$)
      return null == d || null == u
        ? null
        : (o[2] !== d || o[3] !== u ? ((a = JSON.stringify([d, u])), (o[2] = d), (o[3] = u), (o[4] = a)) : (a = o[4]),
          o[5] !== d || o[6] !== i || o[7] !== a || o[8] !== u
            ? ((s = (0, n.jsx)(el, { accountId: d, userId: u, localAutomationCount: i }, a)),
              (o[5] = d),
              (o[6] = i),
              (o[7] = a),
              (o[8] = u),
              (o[9] = s))
            : (s = o[9]),
          s)
    }
    function el(e) {
      let t,
        a,
        s,
        o,
        i,
        d,
        u,
        m,
        g = (0, l.c)(32),
        { accountId: f, userId: p, localAutomationCount: x } = e,
        y = (0, r.gh)(z.u),
        [b, v] = (0, c.useState)(!1),
        [A, _] = (0, c.useState)(null),
        j = (0, r._U)(K.JW, "4020418403"),
        { data: S, isError: w, isFetching: I } = (0, r.Ul)(V.Ys),
        { isPending: M } = (0, r.Ul)(V.jn),
        C = (0, r.Ul)(V.W6)
      g[0] !== S ? ((t = S ?? {}), (g[0] = S), (g[1] = t)) : (t = g[1])
      let { status: T, consentAccepted: k } = t
      if ((!j && !k) || (null == S && !w)) return null
      let E = (0, V.ZT)(T),
        O = k || E ? null : x
      g[2] !== w || g[3] !== b || g[4] !== S || g[5] !== O
        ? ((a = (0, n.jsx)(ee, { open: b, onOpenChange: v, state: S, isReadError: w, localAutomationCount: O })),
          (g[2] = w),
          (g[3] = b),
          (g[4] = S),
          (g[5] = O),
          (g[6] = a))
        : (a = g[6])
      let U = a
      g[7] !== f || g[8] !== A || g[9] !== p
        ? ((s = (0, H.s)(A, { accountId: f, userId: p })), (g[7] = f), (g[8] = A), (g[9] = p), (g[10] = s))
        : (s = g[10])
      let R = s,
        D = "error" === T || C || w,
        P = "eligible" === T || "declined" === T
      return E || M || I || (!P && !D)
        ? U
        : (g[11] !== f || g[12] !== k || g[13] !== w || g[14] !== y || g[15] !== p
            ? ((o = () => {
                ;(v(!1),
                  w || k ? (0, V.zb)(y, { accountId: f, userId: p }, "retry_click") : _({ accountId: f, userId: p }))
              }),
              (g[11] = f),
              (g[12] = k),
              (g[13] = w),
              (g[14] = y),
              (g[15] = p),
              (g[16] = o))
            : (o = g[16]),
          g[17] !== D
            ? ((i = D
                ? (0, n.jsx)(h.A, { id: "inbox.automations.habitatMigration.retry", defaultMessage: "Retry sync" })
                : (0, n.jsx)(h.A, {
                    id: "inbox.automations.habitatMigration.reopen",
                    defaultMessage: "Sync local automations",
                  })),
              (g[17] = D),
              (g[18] = i))
            : (i = g[18]),
          g[19] !== o || g[20] !== i
            ? ((d = (0, n.jsx)(N.$, { color: "outline", size: "toolbar", onClick: o, children: i })),
              (g[19] = o),
              (g[20] = i),
              (g[21] = d))
            : (d = g[21]),
          g[22] !== f || g[23] !== D || g[24] !== y || g[25] !== R || g[26] !== p
            ? ((u =
                R &&
                (0, n.jsx)(es, {
                  onClose: () => _(null),
                  onConfirm: () => {
                    ;(_(null), (0, V.zb)(y, { accountId: f, userId: p }, D ? "retry_click" : "sync_click"))
                  },
                })),
              (g[22] = f),
              (g[23] = D),
              (g[24] = y),
              (g[25] = R),
              (g[26] = p),
              (g[27] = u))
            : (u = g[27]),
          g[28] !== U || g[29] !== d || g[30] !== u
            ? ((m = (0, n.jsxs)(n.Fragment, { children: [U, d, u] })),
              (g[28] = U),
              (g[29] = d),
              (g[30] = u),
              (g[31] = m))
            : (m = g[31]),
          m)
    }
    function es(e) {
      let t,
        a,
        s,
        o,
        i,
        r,
        d,
        u,
        c,
        m,
        g = (0, l.c)(17),
        { onClose: f, onConfirm: p } = e
      return (
        g[0] !== f
          ? ((t = (e) => {
              e || f()
            }),
            (g[0] = f),
            (g[1] = t))
          : (t = g[1]),
        g[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, n.jsx)(k.L3, {
              children: (0, n.jsx)(h.A, {
                id: "inbox.automations.habitatMigration.title",
                defaultMessage: "Sync your local automations",
              }),
            })),
            (g[2] = a))
          : (a = g[2]),
        g[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, n.jsx)(E.OO, {
              children: (0, n.jsx)(E.c7, {
                title: a,
                subtitle: (0, n.jsx)(k.rr, {
                  children: (0, n.jsx)(h.A, {
                    id: "inbox.automations.habitatMigration.description",
                    defaultMessage:
                      "Store your local automations securely in your ChatGPT account while keeping them available on this device",
                  }),
                }),
              }),
            })),
            (g[3] = s))
          : (s = g[3]),
        g[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, n.jsx)(E.OO, {
              children: (0, n.jsxs)("div", {
                className: "flex flex-col gap-3 text-sm text-secondary",
                children: [
                  (0, n.jsx)("p", {
                    children: (0, n.jsx)(h.A, {
                      id: "inbox.automations.habitatMigration.privacyDisclosure",
                      defaultMessage:
                        "Your automation settings and identifiers will be stored in the cloud, with titles, prompts, and local project paths encrypted",
                    }),
                  }),
                  (0, n.jsx)("p", {
                    children: (0, n.jsx)(h.A, {
                      id: "inbox.automations.habitatMigration.executionDisclosure",
                      defaultMessage: "Schedules and execution stay on this device",
                    }),
                  }),
                ],
              }),
            })),
            (g[4] = o))
          : (o = g[4]),
        g[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, n.jsx)(h.A, { id: "inbox.automations.habitatMigration.decline", defaultMessage: "Not now" })),
            (g[5] = i))
          : (i = g[5]),
        g[6] !== f
          ? ((r = (0, n.jsx)(N.$, { color: "outline", onClick: f, children: i })), (g[6] = f), (g[7] = r))
          : (r = g[7]),
        g[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, n.jsx)(h.A, {
              id: "inbox.automations.habitatMigration.confirm",
              defaultMessage: "Sync automations",
            })),
            (g[8] = d))
          : (d = g[8]),
        g[9] !== p
          ? ((u = (0, n.jsx)(N.$, { color: "primary", onClick: p, children: d })), (g[9] = p), (g[10] = u))
          : (u = g[10]),
        g[11] !== r || g[12] !== u
          ? ((c = (0, n.jsxs)(E.R4, {
              children: [s, o, (0, n.jsx)(E.OO, { children: (0, n.jsxs)(E.Es, { children: [r, u] }) })],
            })),
            (g[11] = r),
            (g[12] = u),
            (g[13] = c))
          : (c = g[13]),
        g[14] !== t || g[15] !== c
          ? ((m = (0, n.jsx)(k.lG, { open: !0, onOpenChange: t, children: c })), (g[14] = t), (g[15] = c), (g[16] = m))
          : (m = g[16]),
        m
      )
    }
    var eo = a("rXSP"),
      ei = a("HmRF"),
      er = a("d9i7"),
      ed = a("sSHx"),
      eu = a("UeCG"),
      ec = a("mgfw"),
      em = a("hGAU"),
      eh = a("LTLZ"),
      eg = a("V91c"),
      ef = a("c7WY"),
      ep = a("BfTB"),
      ex = a("NUpP"),
      ey = a("MJuY"),
      eb = a("vHop"),
      ev = a("Ro2M"),
      eA = a("GaA7"),
      e_ = a("kfGJ")
    async function ej(e, t) {
      let a = e.get(_.chatGptAuthenticatedAccountId$),
        n = "local" === t.source ? t.automation.name : t.automation.title
      try {
        let l = await (async function (e, t) {
          let a
          try {
            let n = eA.appServices.threadMetadataGeneration?.generateTitle({
                hostId: e_.fI,
                prompt: (0, ey.f)(e),
                cwd: null,
                readOnlyAppToolAllowlist: [],
              }),
              l = await Promise.race([
                n,
                new Promise((e) => {
                  a = setTimeout(() => e(null), 5e3)
                }),
              ])
            return l?.title.trim().slice(0, 250) || t
          } catch {
            return t
          } finally {
            clearTimeout(a)
          }
        })(t.automation.prompt, n)
        if (l === n || e.get(_.chatGptAuthenticatedAccountId$) !== a) return
        if ("cloud" === t.source) {
          let { automation: s } = await e.queryClient.fetchQuery({ ...(0, ev.XZ)(t.automation.id, a), staleTime: 0 })
          if (s.title !== n || s.prompt !== t.automation.prompt || e.get(_.chatGptAuthenticatedAccountId$) !== a) return
          await e.get(ev.dz).mutateAsync({ requestBody: (0, eb.N5)(s, { ...(0, eb.QQ)(s), name: l }), team: t.team })
          return
        }
        let { items: s } = await (0, w.$k)(),
          o = s.find((e) => e.id === t.automation.id)
        if (
          null == o ||
          "DELETED" === o.status ||
          o.name !== n ||
          o.updatedAt !== t.automation.updatedAt ||
          e.get(_.chatGptAuthenticatedAccountId$) !== a
        )
          return
        let { item: i } = await er.t.update(
          "cron" === o.kind
            ? { ...o, name: l, projectId: o.target?.type === "project" ? o.target.projectId : null }
            : { ...o, name: l },
        )
        ;(e.queryClient.setQueryData(w.YL, (e) =>
          null == e ? e : { ...e, items: e.items.map((e) => (e.id === i.id ? i : e)) },
        ),
          "heartbeat" === i.kind &&
            (await (0, b.V)(e, e_.fI).setThreadTitle((0, d.JXB)(i.targetThreadId), l, { expectedTitle: n })))
      } catch {}
    }
    var eS = a("HzCW"),
      ew = a("rL0w"),
      eI = a("i5ac"),
      eM = a.n(eI),
      eC = a("bVeK"),
      eT = a("pIbZ"),
      eN = a("khOd"),
      ek = a("nvO1"),
      eE = a("GEsy"),
      eO = a("VDGE"),
      eU = a("Kwur"),
      eR = a("rvFo")
    let eD = (0, r.N3)(z.u, (e, { get: t }) => {
      let a = t(_.chatGptAuthenticatedAccountId$)
      return {
        enabled: null != a && t(ed.B).isCapable,
        initialPageParam: null,
        queryKey: ["cloud-automations", "table", a, e],
        queryFn: ({ pageParam: t, signal: a }) =>
          eU.Request.safePost("/automations/query", {
            requestBody: { ...e, cursor: t },
            signal: a,
            expectedErrorStatuses: [400, 403, 404, 409, 422, 503],
          }),
        getNextPageParam: (e) => e.cursor ?? void 0,
        refetchOnMount: !0,
        retry: !1,
        staleTime: eR.D.ONE_MINUTE,
      }
    })
    var eP = a("on57"),
      eL = a("h0qr"),
      eF = a("SY7h"),
      eG = a("zdvx")
    let eq = (0, Y.YK)({
      owner: { id: "automations.scheduled.table.owner", defaultMessage: "Owner" },
      tooBroad: {
        id: "automations.scheduled.table.tooBroad",
        defaultMessage: "Too many tasks to load. Try Personal; a specific status may also help there.",
      },
    })
    var eB = a("fnPc"),
      ez = a("MXHX")
    function e$(e) {
      let t,
        a,
        s,
        o,
        i,
        d,
        u = (0, l.c)(20),
        { automationId: c, name: h } = e,
        f = (0, r.gh)(z.u),
        p = (0, m.A)(),
        x = (0, g.Zp)(),
        y = (0, r.Ul)(ev.H),
        { data: b } = (0, r._U)(ez.X6, y)
      u[0] !== y || u[1] !== c || u[2] !== b
        ? ((t = b?.accountId === y ? b.items.find((e) => e.automation.id === c)?.teamId : void 0),
          (u[0] = y),
          (u[1] = c),
          (u[2] = b),
          (u[3] = t))
        : (t = u[3])
      let v = t
      if (null == v) {
        let e
        return (
          u[4] !== h
            ? ((e = (0, n.jsx)("span", { className: "truncate", children: h })), (u[4] = h), (u[5] = e))
            : (e = u[5]),
          e
        )
      }
      return (
        u[6] !== p || u[7] !== h
          ? ((a = p.formatMessage(
              {
                id: "automations.scheduled.table.openNamedTeamSettings",
                defaultMessage: "Open {teamName} Team settings",
              },
              { teamName: h },
            )),
            (u[6] = p),
            (u[7] = h),
            (u[8] = a))
          : (a = u[8]),
        u[9] !== x || u[10] !== f || u[11] !== v
          ? ((s = () => {
              ;((0, eB.aY)(f, e_.fI), x(`/settings/teams/${encodeURIComponent(v)}`))
            }),
            (u[9] = x),
            (u[10] = f),
            (u[11] = v),
            (u[12] = s))
          : (s = u[12]),
        u[13] !== h
          ? ((o = (0, n.jsx)("span", { className: "truncate", children: h })), (u[13] = h), (u[14] = o))
          : (o = u[14]),
        u[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, n.jsx)(eC.$XR, {
              className: "group-hover:opacity-100 group-focus-visible:opacity-100 @2xl:opacity-0",
            })),
            (u[15] = i))
          : (i = u[15]),
        u[16] !== a || u[17] !== s || u[18] !== o
          ? ((d = (0, n.jsxs)(N.$, {
              className: "group relative",
              color: "ghostMuted",
              size: "inline",
              allowShrink: !0,
              "aria-label": a,
              onClick: s,
              children: [o, i],
            })),
            (u[16] = a),
            (u[17] = s),
            (u[18] = o),
            (u[19] = d))
          : (d = u[19]),
        d
      )
    }
    var eH = a("BO0A"),
      eK = a("LhhH"),
      eV = a("zjpG"),
      eW = a("wZQ4"),
      eX = a("YhpF"),
      eY = a("zWqe"),
      eZ = a("KIKs"),
      eJ = a("cWHY"),
      eQ = a("DEA6"),
      e0 = a("yuJX"),
      e1 = a("O666"),
      e2 = a("j89V"),
      e3 = a("Qj3r"),
      e5 = a("Bl5Q"),
      e4 = a("N2rm"),
      e7 = a("l00C")
    function e8(e) {
      let t,
        a,
        n,
        s,
        o = (0, l.c)(15),
        { automationIds: i } = e,
        d = (0, r.gh)(z.u),
        u = (0, r.Ul)(_.chatGptAuthenticatedAccountId$),
        c = (0, r._U)(K.JW, "1153277950"),
        m = (0, r._U)(ek.lc, u),
        { status: h } = (0, r._U)(e7.M4, e4.iw)
      o[0] !== i ? ((t = i.slice(0, 10)), (o[0] = i), (o[1] = t)) : (t = o[1])
      let g = t,
        f = g.length > 0 && m && "ready" === h
      return (
        o[2] !== u || o[3] !== c || o[4] !== g
          ? ((a = ["team-latest-run-history-prefetch", u, g, c]), (o[2] = u), (o[3] = c), (o[4] = g), (o[5] = a))
          : (a = o[5]),
        o[6] !== u || o[7] !== c || o[8] !== g || o[9] !== d
          ? ((n = async (e) => {
              let { signal: t } = e
              return (
                await (0, e5.Ay)(
                  g,
                  async (e) => {
                    if ((await e6(t), t.throwIfAborted(), d.get(_.chatGptAuthenticatedAccountId$) !== u)) return
                    let a = await eU.Request.safeGet("/automation/{automation_id}/runs/latest", {
                      parameters: { path: { automation_id: e } },
                      signal: t,
                      expectedErrorStatuses: [403, 404, 503],
                    })
                    t.throwIfAborted()
                    let n = a.last_run?.chat_ref ?? a.latest_update?.run?.chat_ref
                    n?.type === "codex" &&
                      (await e6(t),
                      t.throwIfAborted(),
                      d.get(_.chatGptAuthenticatedAccountId$) === u &&
                        (await (0, b.V)(d, e4.iw).prefetchSharedThreadTurns(n.id, c)))
                  },
                  { concurrency: 2, signal: t, stopOnError: !1 },
                ),
                !0
              )
            }),
            (o[6] = u),
            (o[7] = c),
            (o[8] = g),
            (o[9] = d),
            (o[10] = n))
          : (n = o[10]),
        o[11] !== f || o[12] !== a || o[13] !== n
          ? ((s = { enabled: f, queryKey: a, queryFn: n, retry: !1, staleTime: eR.D.ONE_MINUTE }),
            (o[11] = f),
            (o[12] = a),
            (o[13] = n),
            (o[14] = s))
          : (s = o[14]),
        (0, e3.I)(s, d.queryClient),
        null
      )
    }
    function e6(e) {
      return (
        e.throwIfAborted(),
        new Promise((t, a) => {
          let n = () => {
              ;(window.cancelIdleCallback(l), a(new DOMException("Aborted", "AbortError")))
            },
            l = window.requestIdleCallback(() => {
              ;(e.removeEventListener("abort", n), t())
            })
          e.addEventListener("abort", n, { once: !0 })
        })
      )
    }
    var e9 = a("MrQ5"),
      te = a("EShr")
    function tt(e) {
      let t,
        a,
        s,
        o,
        i = (0, l.c)(12),
        { query: r, onChangeQuery: d, team: u } = e,
        c = (0, m.A)()
      i[0] !== c
        ? ((t = c.formatMessage({ id: "automations.scheduled.table.scopeLabel", defaultMessage: "Task ownership" })),
          (i[0] = c),
          (i[1] = t))
        : (t = i[1])
      let h = u?.id ?? r.scope ?? "all"
      return (
        i[2] !== d || i[3] !== r
          ? ((a = (e) => d({ ...r, ...ti(e) })), (i[2] = d), (i[3] = r), (i[4] = a))
          : (a = i[4]),
        i[5] !== u ? ((s = to(u)), (i[5] = u), (i[6] = s)) : (s = i[6]),
        i[7] !== t || i[8] !== h || i[9] !== a || i[10] !== s
          ? ((o = (0, n.jsx)(te.T, { ariaLabel: t, size: "toolbar", selectedId: h, onSelect: a, options: s })),
            (i[7] = t),
            (i[8] = h),
            (i[9] = a),
            (i[10] = s),
            (i[11] = o))
          : (o = i[11]),
        o
      )
    }
    function ta(e) {
      let t,
        a,
        s,
        o,
        i,
        r,
        d,
        u,
        c,
        g,
        f,
        p,
        x,
        y,
        b,
        v,
        A = (0, l.c)(34),
        { query: _, onChangeQuery: j } = e,
        S = (0, m.A)(),
        w = _.q ?? ""
      A[0] !== w ? ((t = w.trim()), (A[0] = w), (A[1] = t)) : (t = A[1])
      let I = t.length > 0
      ;(A[2] === Symbol.for("react.memo_cache_sentinel") ? ((a = { 16: eC.uG0, 20: eC.FuZ }), (A[2] = a)) : (a = A[2]),
        A[3] !== S
          ? ((s = S.formatMessage({
              id: "automations.scheduled.table.filters",
              defaultMessage: "Filter and sort tasks",
            })),
            (A[3] = S),
            (A[4] = s))
          : (s = A[4]),
        A[5] !== s
          ? ((o = (0, n.jsx)(eT.p, { color: "secondary", variant: "ghost", icon: a, uniform: !0, "aria-label": s })),
            (A[5] = s),
            (A[6] = o))
          : (o = A[6]),
        A[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, n.jsx)(e9.ms.SectionLabel, {
              children: (0, n.jsx)(h.A, { id: "automations.scheduled.table.filterBy", defaultMessage: "Filter by" }),
            })),
            (A[7] = i))
          : (i = A[7]),
        A[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, n.jsx)(h.A, { id: "automations.scheduled.table.status", defaultMessage: "Status" })), (A[8] = r))
          : (r = A[8]))
      let M = _.status ?? "active"
      ;(A[9] === Symbol.for("react.memo_cache_sentinel")
        ? ((d = ["all", "active", "paused", "finished"]), (A[9] = d))
        : (d = A[9]),
        A[10] !== j || A[11] !== _
          ? ((u = d.map((e) =>
              (0, n.jsx)(
                e9.ms.RadioItem,
                {
                  value: e,
                  onSelect: () => j({ ..._, status: e }),
                  children: (0, n.jsx)(h.A, {
                    id: "automations.scheduled.table.statusOption",
                    defaultMessage:
                      "{status, select, active {Active} paused {Paused} finished {Completed} other {All}}",
                    values: { status: e },
                  }),
                },
                e,
              ),
            )),
            (A[10] = j),
            (A[11] = _),
            (A[12] = u))
          : (u = A[12]),
        A[13] !== M || A[14] !== u
          ? ((c = (0, n.jsx)(e9.ms.FlyoutSubmenuItem, {
              contentWidth: "menu",
              label: r,
              children: (0, n.jsx)(e9.ms.RadioGroup, { value: M, children: u }),
            })),
            (A[13] = M),
            (A[14] = u),
            (A[15] = c))
          : (c = A[15]),
        A[16] !== e ? ((g = e.showScopes && (0, n.jsx)(tn, { ...e })), (A[16] = e), (A[17] = g)) : (g = A[17]),
        A[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, n.jsx)(e9.ms.Separator, {})), (A[18] = f))
          : (f = A[18]),
        A[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, n.jsx)(h.A, { id: "automations.scheduled.table.sort", defaultMessage: "Sort by" })), (A[19] = p))
          : (p = A[19]))
      let C = _.sort ?? "automatic"
      A[20] !== I
        ? ((x = ["automatic", "next_run_asc", "updated_at_desc", "title_asc", ...(I ? ["relevance"] : [])]),
          (A[20] = I),
          (A[21] = x))
        : (x = A[21])
      let T = x
      return (
        A[22] !== j || A[23] !== _ || A[24] !== T
          ? ((y = T.map((e) =>
              (0, n.jsx)(
                e9.ms.RadioItem,
                {
                  value: e,
                  onSelect: () => j({ ..._, sort: "automatic" === e ? void 0 : e }),
                  children: (0, n.jsx)(h.A, {
                    id: "automations.scheduled.table.sortOption",
                    defaultMessage:
                      "{sort, select, automatic {Default} next_run_asc {Next run} updated_at_desc {Recently updated} title_asc {Name} other {Relevance}}",
                    values: { sort: e },
                  }),
                },
                e,
              ),
            )),
            (A[22] = j),
            (A[23] = _),
            (A[24] = T),
            (A[25] = y))
          : (y = A[25]),
        A[26] !== C || A[27] !== y
          ? ((b = (0, n.jsx)(e9.ms.FlyoutSubmenuItem, {
              contentWidth: "menu",
              label: p,
              children: (0, n.jsx)(e9.ms.RadioGroup, { value: C, children: y }),
            })),
            (A[26] = C),
            (A[27] = y),
            (A[28] = b))
          : (b = A[28]),
        A[29] !== c || A[30] !== g || A[31] !== b || A[32] !== o
          ? ((v = (0, n.jsxs)(e9.Ab, {
              align: "end",
              contentWidth: "menu",
              triggerButton: o,
              children: [i, c, g, f, b],
            })),
            (A[29] = c),
            (A[30] = g),
            (A[31] = b),
            (A[32] = o),
            (A[33] = v))
          : (v = A[33]),
        v
      )
    }
    function tn(e) {
      let t,
        a,
        s,
        o,
        i,
        r,
        d,
        u = (0, l.c)(17),
        { query: c, onChangeQuery: m, team: g, teams: f } = e
      u[0] !== f || u[1] !== g
        ? ((t = void 0 === f ? (g ? [g] : []) : f), (u[0] = f), (u[1] = g), (u[2] = t))
        : (t = u[2])
      let p = t
      u[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, n.jsx)(h.A, { ...eq.owner })), (u[3] = a))
        : (a = u[3])
      let x = g?.id ?? c.scope
      return (
        u[4] !== m || u[5] !== c
          ? ((s = (e) => m({ ...c, ...ti(e) })), (u[4] = m), (u[5] = c), (u[6] = s))
          : (s = u[6]),
        u[7] === Symbol.for("react.memo_cache_sentinel") ? ((o = to().map(ts)), (u[7] = o)) : (o = u[7]),
        u[8] !== p.length
          ? ((i = p.length ? (0, n.jsx)(e9.ms.Separator, {}) : null), (u[8] = p.length), (u[9] = i))
          : (i = u[9]),
        u[10] !== p ? ((r = p.map(tl)), (u[10] = p), (u[11] = r)) : (r = u[11]),
        u[12] !== x || u[13] !== s || u[14] !== i || u[15] !== r
          ? ((d = (0, n.jsx)(e9.ms.FlyoutSubmenuItem, {
              contentWidth: "menu",
              label: a,
              children: (0, n.jsxs)(e9.ms.RadioGroup, { value: x, onValueChange: s, children: [o, i, r] }),
            })),
            (u[12] = x),
            (u[13] = s),
            (u[14] = i),
            (u[15] = r),
            (u[16] = d))
          : (d = u[16]),
        d
      )
    }
    function tl(e) {
      let { id: t, name: a } = e
      return (0, n.jsx)(e9.ms.RadioItem, { value: t, children: a }, t)
    }
    function ts(e) {
      let { id: t, label: a } = e
      return (0, n.jsx)(e9.ms.RadioItem, { value: t, children: a }, t)
    }
    let to = (e) =>
      ["all", "personal", "team"].map((t) => ({
        id: "team" === t && e ? e.id : t,
        label:
          "team" === t && e
            ? (0, n.jsx)("span", { className: "max-w-32 truncate", children: e.name })
            : (0, n.jsx)(h.A, {
                id: "automations.scheduled.table.scopeOption",
                defaultMessage: "{scope, select, all {All} personal {Personal} other {Team}}",
                values: { scope: t },
              }),
      }))
    function ti(e) {
      return "all" === e || "team" === e || "personal" === e
        ? { scope: e, team_ids: void 0 }
        : { scope: "team", team_ids: [e] }
    }
    var tr = a("jNb5")
    function td(e) {
      let t,
        a,
        s,
        o,
        i,
        d,
        u,
        c,
        g,
        f,
        p,
        x,
        y,
        b,
        v,
        A,
        _,
        j,
        S,
        w,
        I,
        M,
        C = (0, l.c)(95),
        {
          query: T,
          items: k,
          selectedTask: E,
          showRecommendations: O,
          localTasks: U,
          error: R,
          isLoading: D,
          isRefreshing: P,
          hasNextPage: L,
          isFetchingNextPage: F,
          isFetchNextPageError: G,
          teamsEnabled: q,
          teams: B,
          team: z,
          createAction: $,
          onChangeQuery: H,
          onSearchInput: K,
          onOpen: V,
          onRetry: W,
          onLoadNextPage: X,
        } = e,
        Y = (0, m.A)()
      C[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = { layer: "3435160418", parameter: "use_tasks_label" }), (C[0] = t))
        : (t = C[0])
      let Z = (0, r._U)(e1.H$, t),
        J = q && B?.length !== 0
      C[1] !== H || C[2] !== T || C[3] !== J || C[4] !== z || C[5] !== B
        ? ((a = { showScopes: J, teams: B, team: z, query: T, onChangeQuery: H }),
          (C[1] = H),
          (C[2] = T),
          (C[3] = J),
          (C[4] = z),
          (C[5] = B),
          (C[6] = a))
        : (a = C[6])
      let Q = a,
        ee = T.q ?? ""
      C[7] !== ee ? ((s = ee.trim()), (C[7] = ee), (C[8] = s)) : (s = C[8])
      let et = s.length > 0,
        ea = null == T.sort && !et,
        en = null != U && "team" !== T.scope,
        el = q && "personal" !== T.scope
      if (
        C[9] !== ea ||
        C[10] !== en ||
        C[11] !== Y ||
        C[12] !== k ||
        C[13] !== U ||
        C[14] !== T.sort ||
        C[15] !== T.status ||
        C[16] !== ee
      ) {
        let e,
          t,
          a,
          n = new Set(),
          l = new Map(),
          s = U?.unreadAutomationIds
        ;(C[19] !== s ? ((e = new Set(s)), (C[19] = s), (C[20] = e)) : (e = C[20]), (i = e))
        let r = [],
          d = T.status ?? "active"
        for (let e of (C[21] !== U?.automations
          ? ((t = U?.automations ?? []), (C[21] = U?.automations), (C[22] = t))
          : (t = C[22]),
        t)) {
          if (
            (e.isRetainedLegacy ? null != e.desktopInstallationId && l.set(e.id, e.desktopInstallationId) : n.add(e.id),
            !en || "DELETED" === e.status)
          )
            continue
          let t = "PAUSED" === e.status ? "paused" : "active"
          if ("all" !== d && d !== t) continue
          let a = U.automationRowSummaries.get(e.id)
          ;(0, eF.d)(ee, [
            e.name,
            e.prompt,
            U.sourcePluginsByAutomationId.get(e.id)?.displayName,
            a?.workspaceLabel,
            a?.scheduleLabel,
          ]) &&
            r.push({
              automation: e,
              source: "local",
              title: e.name,
              status: t,
              nextRunAt: "ACTIVE" === e.status ? (0, eG.b)(e) : null,
              scheduleLabel: e.rrule ? (a?.scheduleLabel ?? (0, eL.r)(e, Y)) : null,
            })
        }
        ;("updated_at_desc" === T.sort ? r.sort(tf) : ea && r.sort(tg), (o = [...r]))
        let u = en ? T.sort : void 0
        for (let e of (C[23] !== k ? ((a = k ?? []), (C[23] = k), (C[24] = a)) : (a = C[24]), a)) {
          if (
            n.has(e.id) ||
            (en &&
              e.owner.is_current_user &&
              null != e.installation_id &&
              null != e.legacy_automation_id &&
              l.get(e.legacy_automation_id) === e.installation_id)
          )
            continue
          let { schedule: t } = e
          o.push({
            automation: e,
            source: "cloud",
            title: e.title,
            status: e.status,
            nextRunAt:
              "scheduled" === t.kind && null != t.next_run_at && ("active" === e.status || "next_run_asc" === u)
                ? Date.parse(t.next_run_at)
                : null,
          })
        }
        ;(ea ? o.sort(th) : "title_asc" === u ? o.sort(tm) : "next_run_asc" === u && o.sort(tc),
          (C[9] = ea),
          (C[10] = en),
          (C[11] = Y),
          (C[12] = k),
          (C[13] = U),
          (C[14] = T.sort),
          (C[15] = T.status),
          (C[16] = ee),
          (C[17] = o),
          (C[18] = i))
      } else ((o = C[17]), (i = C[18]))
      let es = 0 === o.length,
        eo = D || null == k,
        ei = es && !eo && !L && null == R,
        er = ei && void 0 !== O && O && !et && "all" === T.status && "all" === T.scope
      return (
        C[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, n.jsx)(eJ.k, {
              children: (0, n.jsx)(h.A, { id: "automations.scheduled.page.title", defaultMessage: "Scheduled" }),
            })),
            (C[25] = d))
          : (d = C[25]),
        C[26] !== $
          ? ((u = (0, n.jsx)("div", { className: "flex items-center gap-2", children: $ })), (C[26] = $), (C[27] = u))
          : (u = C[27]),
        C[28] !== Q ? ((c = (0, n.jsx)(ta, { ...Q })), (C[28] = Q), (C[29] = c)) : (c = C[29]),
        C[30] !== Q || C[31] !== J
          ? ((g = J ? (0, n.jsx)(tt, { ...Q }) : null), (C[30] = Q), (C[31] = J), (C[32] = g))
          : (g = C[32]),
        C[33] !== Y
          ? ((f = Y.formatMessage({
              id: "automations.scheduled.table.searchLabel",
              defaultMessage: "Search scheduled tasks",
            })),
            (C[33] = Y),
            (C[34] = f))
          : (f = C[34]),
        C[35] !== Y
          ? ((p = Y.formatMessage({ id: "automations.scheduled.table.searchPlaceholder", defaultMessage: "Search" })),
            (C[35] = Y),
            (C[36] = p))
          : (p = C[36]),
        C[37] !== H || C[38] !== T
          ? ((x = (e) => H({ ...T, q: e, sort: "" === e.trim() && "relevance" === T.sort ? void 0 : T.sort })),
            (C[37] = H),
            (C[38] = T),
            (C[39] = x))
          : (x = C[39]),
        C[40] !== K || C[41] !== ee || C[42] !== p || C[43] !== x || C[44] !== f
          ? ((y = {
              className: "ms-auto w-full",
              autoFocus: !1,
              id: "scheduled-table-search",
              inputRole: "searchbox",
              maxLength: 256,
              label: f,
              placeholder: p,
              searchQuery: ee,
              onInput: K,
              onSearchQueryChange: x,
            }),
            (C[40] = K),
            (C[41] = ee),
            (C[42] = p),
            (C[43] = x),
            (C[44] = f),
            (C[45] = y))
          : (y = C[45]),
        C[46] !== k || C[47] !== o || C[48] !== q
          ? ((b = q && null != k ? (0, n.jsx)(e8, { automationIds: o.flatMap(tu) }) : null),
            (C[46] = k),
            (C[47] = o),
            (C[48] = q),
            (C[49] = b))
          : (b = C[49]),
        C[50] !== R || C[51] !== F || C[52] !== W
          ? ((v =
              null == R
                ? null
                : (0, n.jsxs)("div", {
                    className: "flex items-center justify-between gap-4 py-4",
                    role: "alert",
                    children: [
                      (0, n.jsx)(tb, { error: R }),
                      (0, n.jsx)(N.$, {
                        color: "outline",
                        size: "toolbar",
                        loading: F,
                        onClick: W,
                        children: (0, n.jsx)(h.A, { id: "automations.scheduled.retry", defaultMessage: "Retry" }),
                      }),
                    ],
                  })),
            (C[50] = R),
            (C[51] = F),
            (C[52] = W),
            (C[53] = v))
          : (v = C[53]),
        C[54] !== D || C[55] !== es
          ? ((A =
              D && es
                ? (0, n.jsx)(eY.W, {
                    loadingLabel: (0, n.jsx)(h.A, {
                      id: "automations.scheduled.loading",
                      defaultMessage: "Loading tasks",
                    }),
                  })
                : null),
            (C[54] = D),
            (C[55] = es),
            (C[56] = A))
          : (A = C[56]),
        C[57] !== Y ||
        C[58] !== U ||
        C[59] !== es ||
        C[60] !== V ||
        C[61] !== o ||
        C[62] !== E ||
        C[63] !== el ||
        C[64] !== er ||
        C[65] !== Z ||
        C[66] !== i ||
        C[67] !== eo
          ? ((_ =
              es && (eo || er)
                ? null
                : (0, n.jsxs)("div", {
                    role: "table",
                    className: "select-none",
                    "aria-label": Z
                      ? Y.formatMessage(eQ.U.tasks)
                      : Y.formatMessage({ id: "automations.scheduled.table.label", defaultMessage: "Scheduled tasks" }),
                    children: [
                      (0, n.jsx)("div", {
                        className: "sr-only @2xl:not-sr-only",
                        children: (0, n.jsxs)("div", {
                          role: "row",
                          className: (0, eP.A)(
                            "grid min-h-11 items-center gap-3 px-3 py-3 text-sm text-secondary",
                            el ? "grid-cols-5" : "grid-cols-4",
                          ),
                          children: [
                            (0, n.jsx)("div", {
                              role: "columnheader",
                              className: "col-span-2",
                              children: (0, n.jsx)("span", {
                                className: "inline-flex w-8 justify-center",
                                children: (0, n.jsx)(h.A, {
                                  id: "automations.scheduled.table.tasks",
                                  defaultMessage: "Task",
                                }),
                              }),
                            }),
                            el
                              ? (0, n.jsx)("div", { role: "columnheader", children: (0, n.jsx)(h.A, { ...eq.owner }) })
                              : null,
                            (0, n.jsx)("div", {
                              role: "columnheader",
                              children: (0, n.jsx)(h.A, {
                                id: "automations.scheduled.table.nextRun",
                                defaultMessage: "Next run",
                              }),
                            }),
                            (0, n.jsx)("div", {
                              role: "columnheader",
                              children: (0, n.jsx)(h.A, {
                                id: "automations.scheduled.table.schedule",
                                defaultMessage: "Scheduled",
                              }),
                            }),
                          ],
                        }),
                      }),
                      o.map((e) => {
                        let t = e.source === E?.source && e.automation.id === E.id
                        return (0, n.jsx)(
                          "div",
                          {
                            className: "grid min-h-15 border-b border-subtle py-1",
                            children: (0, n.jsxs)("div", {
                              className: (0, eP.A)(
                                "relative grid min-w-0 grid-cols-1 items-center gap-1 rounded-xl px-3 py-2 text-sm text-secondary @2xl:gap-3",
                                el ? "@2xl:grid-cols-5" : "@2xl:grid-cols-4",
                                t ? "bg-primary-soft-active" : "hover:bg-secondary-ghost-hover",
                              ),
                              role: "row",
                              children: [
                                (0, n.jsxs)("div", {
                                  role: "cell",
                                  className: "flex min-w-0 items-center gap-3 text-default @2xl:col-span-2",
                                  children: [
                                    (0, n.jsxs)("span", {
                                      className: "flex min-w-0 items-center gap-4",
                                      children: [
                                        "cloud" === e.source && e.automation.display_emoji
                                          ? (0, n.jsx)(eH.q, {
                                              className: "h-4.5 w-8 shrink-0 object-contain",
                                              iconUrl: e.automation.icon_url,
                                              source: "saved_task",
                                              fallback: (0, n.jsx)("span", {
                                                className:
                                                  "inline-flex h-4.5 w-8 shrink-0 items-center justify-center text-lg leading-none",
                                                "aria-hidden": !0,
                                                children: e.automation.display_emoji,
                                              }),
                                            })
                                          : null,
                                        (0, n.jsx)("span", { className: "truncate", children: e.title }),
                                      ],
                                    }),
                                    "local" === e.source && i.has(e.automation.id)
                                      ? (0, n.jsx)(e2.N, { statusState: { type: "idle", unread: !0 } })
                                      : null,
                                    (0, n.jsx)("button", {
                                      type: "button",
                                      className:
                                        "absolute inset-0 cursor-interaction rounded-xl bg-transparent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset",
                                      "aria-label": e.title,
                                      "aria-current": !!t || void 0,
                                      onClick: () => {
                                        "cloud" === e.source ? V(e.automation.id) : U?.onOpen(e.automation)
                                      },
                                    }),
                                  ],
                                }),
                                (0, n.jsxs)("div", {
                                  className: "flex min-w-0 items-center gap-2 text-xs @2xl:contents @2xl:text-sm",
                                  children: [
                                    el
                                      ? (0, n.jsxs)(n.Fragment, {
                                          children: [
                                            (0, n.jsx)(tp, { ...e }),
                                            (0, n.jsx)(eV.a, { className: "shrink-0 @2xl:hidden" }),
                                          ],
                                        })
                                      : null,
                                    (0, n.jsx)("div", {
                                      role: "cell",
                                      className: "min-w-0 shrink-0 truncate @2xl:shrink",
                                      children: (0, n.jsx)(tx, { row: e }),
                                    }),
                                    (0, n.jsx)(eV.a, { className: "shrink-0 @2xl:hidden" }),
                                    (0, n.jsx)("div", {
                                      role: "cell",
                                      className: "min-w-0 truncate @sm:shrink-0 @2xl:shrink",
                                      children:
                                        "cloud" === e.source
                                          ? (0, n.jsx)(ty, { schedule: e.automation.schedule })
                                          : e.scheduleLabel,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          },
                          `${e.source}:${e.automation.id}`,
                        )
                      }),
                    ],
                  })),
            (C[57] = Y),
            (C[58] = U),
            (C[59] = es),
            (C[60] = V),
            (C[61] = o),
            (C[62] = E),
            (C[63] = el),
            (C[64] = er),
            (C[65] = Z),
            (C[66] = i),
            (C[67] = eo),
            (C[68] = _))
          : (_ = C[68]),
        C[69] !== er ? ((j = er ? (0, n.jsx)(e0.B, {}) : null), (C[69] = er), (C[70] = j)) : (j = C[70]),
        C[71] !== ei || C[72] !== er
          ? ((S =
              ei && !er
                ? (0, n.jsx)("div", {
                    role: "status",
                    className: "py-6 text-sm text-secondary",
                    children: (0, n.jsx)(h.A, {
                      id: "automations.scheduled.table.empty",
                      defaultMessage: "No tasks match your filters",
                    }),
                  })
                : null),
            (C[71] = ei),
            (C[72] = er),
            (C[73] = S))
          : (S = C[73]),
        C[74] !== R || C[75] !== L || C[76] !== G || C[77] !== F || C[78] !== X
          ? ((w =
              null != R || G ? null : (0, n.jsx)(eW.D, { hasNextPage: L, isFetchingNextPage: F, onLoadNextPage: X })),
            (C[74] = R),
            (C[75] = L),
            (C[76] = G),
            (C[77] = F),
            (C[78] = X),
            (C[79] = w))
          : (w = C[79]),
        C[80] !== P || C[81] !== v || C[82] !== A || C[83] !== _ || C[84] !== j || C[85] !== S || C[86] !== w
          ? ((I = (0, n.jsxs)("div", { className: "@container", "aria-busy": P, children: [v, A, _, j, S, w] })),
            (C[80] = P),
            (C[81] = v),
            (C[82] = A),
            (C[83] = _),
            (C[84] = j),
            (C[85] = S),
            (C[86] = w),
            (C[87] = I))
          : (I = C[87]),
        C[88] !== y || C[89] !== b || C[90] !== I || C[91] !== u || C[92] !== c || C[93] !== g
          ? ((M = (0, n.jsxs)(eX.d, {
              contentWidth: "extraWide",
              title: d,
              headerAction: u,
              searchToolbar: c,
              controls: g,
              search: y,
              children: [b, I],
            })),
            (C[88] = y),
            (C[89] = b),
            (C[90] = I),
            (C[91] = u),
            (C[92] = c),
            (C[93] = g),
            (C[94] = M))
          : (M = C[94]),
        M
      )
    }
    function tu(e) {
      return "cloud" !== e.source || e.automation.owner.is_current_user ? [] : [e.automation.id]
    }
    function tc(e, t) {
      return (e.nextRunAt ?? 1 / 0) - (t.nextRunAt ?? 1 / 0) || e.title.localeCompare(t.title)
    }
    function tm(e, t) {
      return e.title.localeCompare(t.title)
    }
    function th(e, t) {
      return Number("active" !== e.status) - Number("active" !== t.status)
    }
    function tg(e, t) {
      return t.automation.createdAt - e.automation.createdAt
    }
    function tf(e, t) {
      return t.automation.updatedAt - e.automation.updatedAt
    }
    function tp(e) {
      let t,
        a,
        s,
        o = (0, l.c)(10),
        { automation: i, source: r } = e,
        d = "cloud" === r ? i.owner : null,
        u = d?.is_current_user || null == d,
        c = d?.display_name ?? null,
        m = u && "shrink-0"
      return (
        o[0] !== m ? ((t = (0, eP.A)("flex min-w-0 items-center gap-2", m)), (o[0] = m), (o[1] = t)) : (t = o[1]),
        o[2] !== i || o[3] !== u || o[4] !== c || o[5] !== d
          ? ((a = u
              ? (0, n.jsx)(h.A, { id: "automations.scheduled.table.you", defaultMessage: "Me" })
              : (0, n.jsxs)(n.Fragment, {
                  children: [
                    (0, n.jsx)(eK.e, { alt: "", name: c, src: d.avatar_url ?? null, size: "xs" }),
                    null == c
                      ? (0, n.jsx)("span", {
                          className: "truncate",
                          children: (0, n.jsx)(h.A, {
                            id: "automations.scheduled.table.ownerUnavailable",
                            defaultMessage: "Owner unavailable",
                          }),
                        })
                      : (0, n.jsx)(e$, { automationId: i.id, name: c }),
                  ],
                })),
            (o[2] = i),
            (o[3] = u),
            (o[4] = c),
            (o[5] = d),
            (o[6] = a))
          : (a = o[6]),
        o[7] !== t || o[8] !== a
          ? ((s = (0, n.jsx)("div", { role: "cell", className: t, children: a })), (o[7] = t), (o[8] = a), (o[9] = s))
          : (s = o[9]),
        s
      )
    }
    function tx(e) {
      let t,
        a = (0, l.c)(7),
        { row: s } = e,
        o = (0, m.A)(),
        i = (0, eZ.wv)()
      if ("active" !== s.status) {
        let e
        return (
          a[0] !== s.status
            ? ((e = (0, n.jsx)(h.A, {
                id: "automations.scheduled.table.inactive",
                defaultMessage: "{status, select, paused {Paused} other {Completed}}",
                values: { status: s.status },
              })),
              (a[0] = s.status),
              (a[1] = e))
            : (e = a[1]),
          e
        )
      }
      if ("cloud" === s.source && "scheduled" !== s.automation.schedule.kind) {
        let e
        return (
          a[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(h.A, { id: "automations.scheduled.table.alwaysOn", defaultMessage: "Always on" })),
              (a[2] = e))
            : (e = a[2]),
          e
        )
      }
      return null == s.nextRunAt
        ? "\u2014"
        : (a[3] !== o || a[4] !== i || a[5] !== s.nextRunAt
            ? ((t = (0, tr.Q)({ intl: o, timestamp: s.nextRunAt, now: i })),
              (a[3] = o),
              (a[4] = i),
              (a[5] = s.nextRunAt),
              (a[6] = t))
            : (t = a[6]),
          t)
    }
    function ty(e) {
      let t,
        a = (0, l.c)(6),
        { schedule: s } = e
      if ("condition_watch" === s.kind) {
        let e
        return (
          a[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(h.A, { id: "automations.scheduled.table.monitoring", defaultMessage: "Monitoring" })),
              (a[0] = e))
            : (e = a[0]),
          e
        )
      }
      if ("webhook" === s.kind) {
        let e,
          t = s.event_sources[0] ?? ""
        return (
          a[1] !== s.event_sources.length || a[2] !== t
            ? ((e = (0, n.jsx)(h.A, {
                id: "automations.scheduled.table.events",
                defaultMessage:
                  "{count, plural, =0 {On events} one {On {provider} events} other {On events from # apps}}",
                values: { count: s.event_sources.length, provider: t },
              })),
              (a[1] = s.event_sources.length),
              (a[2] = t),
              (a[3] = e))
            : (e = a[3]),
          e
        )
      }
      return (
        a[4] !== s.frequency
          ? ((t = (0, n.jsx)(h.A, {
              id: "automations.scheduled.table.frequency",
              defaultMessage:
                "{frequency, select, once {Once} hourly {Hourly} daily {Daily} weekly {Weekly} monthly {Monthly} yearly {Yearly} custom {Custom} other {\u2014}}",
              values: { frequency: s.frequency },
            })),
            (a[4] = s.frequency),
            (a[5] = t))
          : (t = a[5]),
        t
      )
    }
    function tb(e) {
      let t,
        a = (0, l.c)(4),
        { error: s } = e
      if (s instanceof eO.fk) {
        if ("automation_table_query_too_broad" === s.errorCode) {
          let e
          return (
            a[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(h.A, { ...eq.tooBroad })), (a[0] = e))
              : (e = a[0]),
            e
          )
        }
        if (400 === s.status || 409 === s.status) {
          let e
          return (
            a[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(h.A, {
                  id: "automations.scheduled.table.expired",
                  defaultMessage: "This list has changed or expired. Retry to load it again.",
                })),
                (a[1] = e))
              : (e = a[1]),
            e
          )
        }
        if (403 === s.status) {
          let e
          return (
            a[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(h.A, {
                  id: "automations.scheduled.table.denied",
                  defaultMessage: "You no longer have access to this view",
                })),
                (a[2] = e))
              : (e = a[2]),
            e
          )
        }
      }
      return (
        a[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)(h.A, {
              id: "automations.scheduled.loadError",
              defaultMessage: "Couldn\u2019t load scheduled tasks",
            })),
            (a[3] = t))
          : (t = a[3]),
        t
      )
    }
    function tv(e) {
      let t,
        a,
        s,
        o,
        i,
        d,
        u,
        m,
        g,
        f,
        p,
        x,
        y = (0, l.c)(54),
        { onOpen: b, onCreate: v, localTasks: A, selectedTask: j, showRecommendations: S, toolbarActions: w } = e,
        I = void 0 !== S && S,
        M = (0, r.gh)(z.u),
        C = (0, r.Ul)(_.chatGptAuthenticatedAccountId$),
        T = (0, r.Ul)(ed.B),
        N = (0, r.Ul)(eN.GB),
        k = I ? "all" : "active"
      y[0] !== k ? ((t = { query: { scope: "all", status: k } }), (y[0] = k), (y[1] = t)) : (t = y[1])
      let [E, O] = (0, c.useState)(t),
        U = (0, r._U)(ek.lc, C) && T.isCapable,
        R = (0, r._U)(U ? ek.eN : null, C ?? "")?.data
      ;(y[2] !== C || y[3] !== E.account || y[4] !== R || y[5] !== U
        ? ((a = U && E.account === C ? R : []), (y[2] = C), (y[3] = E.account), (y[4] = R), (y[5] = U), (y[6] = a))
        : (a = y[6]),
        y[7] !== E || y[8] !== a ? ((s = t_(E, a)), (y[7] = E), (y[8] = a), (y[9] = s)) : (s = y[9]))
      let { team: D, query: P } = s
      P !== E.query && O({ query: P })
      let [L, F] = (0, c.useState)(!1),
        G = P.q ?? "",
        q = (0, eE.o)(G, G && !L ? 250 : 0),
        B = U ? P.scope : "personal"
      y[10] !== q || y[11] !== P || y[12] !== B
        ? ((o = { ...P, scope: B, q, limit: 25 }), (y[10] = q), (y[11] = P), (y[12] = B), (y[13] = o))
        : (o = y[13])
      let $ = o,
        {
          data: H,
          error: K,
          isPending: V,
          isFetching: W,
          hasNextPage: X,
          isFetchingNextPage: Y,
          isFetchNextPageError: Z,
          fetchNextPage: J,
        } = (0, r._U)(eD, $),
        Q = eO.fk.hasStatus(K, 400, 403, 404, 409)
      y[14] !== J ? ((i = () => void J()), (y[14] = J), (y[15] = i)) : (i = y[15])
      let ee = i
      y[16] !== C || y[17] !== $ || y[18] !== M
        ? ((d = () => {
            M.queryClient.resetQueries({ queryKey: ["cloud-automations", "table", C, $], exact: !0 })
          }),
          (y[16] = C),
          (y[17] = $),
          (y[18] = M),
          (y[19] = d))
        : (d = y[19])
      let et = d
      if (T.isCapable || T.isLoading) {
        if (null != H && !Q) {
          let e
          ;(y[21] !== H.pages ? ((e = eM()(H.pages.flatMap(tA), "id")), (y[21] = H.pages), (y[22] = e)) : (e = y[22]),
            (u = e))
        }
      } else {
        let e
        ;(y[20] === Symbol.for("react.memo_cache_sentinel") ? ((e = []), (y[20] = e)) : (e = y[20]), (u = e))
      }
      y[23] !== C || y[24] !== D || y[25] !== R
        ? ((m = (e) => O(t_({ query: e, team: D, account: C }, R))), (y[23] = C), (y[24] = D), (y[25] = R), (y[26] = m))
        : (m = y[26])
      let ea = (V && null == u) || A?.isLoading === !0,
        en = W || G !== q
      ;(y[27] !== N || y[28] !== v
        ? ((g =
            null == v
              ? null
              : (0, n.jsx)(eT.p, {
                  color: "primary",
                  icon: { 16: eC.xFs, 20: eC.ONy },
                  squareOnMobile: N,
                  onClick: v,
                  children: (0, n.jsx)(h.A, {
                    id: "automations.scheduled.table.add",
                    tagName: "span",
                    defaultMessage: "Add",
                  }),
                })),
          (y[27] = N),
          (y[28] = v),
          (y[29] = g))
        : (g = y[29]),
        y[30] !== g || y[31] !== w
          ? ((f = (0, n.jsxs)(n.Fragment, { children: [w, g] })), (y[30] = g), (y[31] = w), (y[32] = f))
          : (f = y[32]),
        y[33] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (e) => F("insertFromPaste" === e.nativeEvent.inputType)), (y[33] = p))
          : (p = y[33]))
      let el = Z && !Q ? ee : et
      return (
        y[34] !== K ||
        y[35] !== X ||
        y[36] !== Z ||
        y[37] !== Y ||
        y[38] !== u ||
        y[39] !== ee ||
        y[40] !== A ||
        y[41] !== b ||
        y[42] !== P ||
        y[43] !== j ||
        y[44] !== I ||
        y[45] !== m ||
        y[46] !== ea ||
        y[47] !== en ||
        y[48] !== f ||
        y[49] !== el ||
        y[50] !== D ||
        y[51] !== R ||
        y[52] !== U
          ? ((x = (0, n.jsx)(td, {
              query: P,
              onChangeQuery: m,
              teamsEnabled: U,
              teams: R,
              team: D,
              items: u,
              localTasks: A,
              selectedTask: j,
              showRecommendations: I,
              error: K,
              isLoading: ea,
              isRefreshing: en,
              hasNextPage: X,
              isFetchingNextPage: Y,
              isFetchNextPageError: Z,
              createAction: f,
              onSearchInput: p,
              onOpen: b,
              onRetry: el,
              onLoadNextPage: ee,
            })),
            (y[34] = K),
            (y[35] = X),
            (y[36] = Z),
            (y[37] = Y),
            (y[38] = u),
            (y[39] = ee),
            (y[40] = A),
            (y[41] = b),
            (y[42] = P),
            (y[43] = j),
            (y[44] = I),
            (y[45] = m),
            (y[46] = ea),
            (y[47] = en),
            (y[48] = f),
            (y[49] = el),
            (y[50] = D),
            (y[51] = R),
            (y[52] = U),
            (y[53] = x))
          : (x = y[53]),
        x
      )
    }
    function tA(e) {
      return e.items
    }
    function t_(e, t = e.team && [e.team]) {
      let { query: a } = e,
        n = a.team_ids?.[0],
        l = t?.find((e) => e.id === n)
      return "team" !== a.scope || !t || (n ? l : t.length)
        ? { ...e, team: l }
        : { query: { ...a, scope: "all", team_ids: void 0 } }
    }
    var tj = a("odG7"),
      tS = a("DWA0"),
      tw = a("iCOy"),
      tI = a("LLIt"),
      tM = a("jAnS"),
      tC = a("T8X0"),
      tT = a("FrrB"),
      tN = a("SGsN"),
      tk = a("IIEq"),
      tE = a("jWaO"),
      tO = a("yrds"),
      tU = a("Vyeu"),
      tR = a("Yq5H"),
      tD = a("ay73"),
      tP = a("vj6P"),
      tL = a("Epxj"),
      tF = a("ueue"),
      tG = a("yGJW"),
      tq = a("j44z"),
      tB = a("RjsN"),
      tz = a("tSEg"),
      t$ = a("ndjw"),
      tH = a("QaUy"),
      tK = a("KPuM"),
      tV = a("pasN"),
      tW = a("tCrR"),
      tX = a("WFY2"),
      tY = a("Bc5r"),
      tZ = a("nbxo"),
      tJ = a("taVj"),
      tQ = a("fyx9"),
      t0 = a("gbrq"),
      t1 = a("Haiv"),
      t2 = a("jEyg"),
      t3 = a("kKJi"),
      t5 = a("FvYa")
    function t4(e) {
      let t,
        a,
        s,
        o,
        i,
        r,
        d,
        u = (0, l.c)(19),
        { sourcePlugin: c, onOpenSourcePlugin: g } = e,
        f = (0, m.A)()
      ;(u[0] !== f || u[1] !== c.detailPath || u[2] !== c.displayName
        ? ((t =
            null == c.detailPath || null == c.displayName
              ? void 0
              : f.formatMessage(
                  { id: "inbox.automations.openPluginSource", defaultMessage: "Open {plugin} plugin" },
                  { plugin: c.displayName },
                )),
          (u[0] = f),
          (u[1] = c.detailPath),
          (u[2] = c.displayName),
          (u[3] = t))
        : (t = u[3]),
        u[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, n.jsx)(h.A, { id: "inbox.automations.pluginSourceLabel", defaultMessage: "From" })), (u[4] = a))
          : (a = u[4]),
        u[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, n.jsx)(Z.I, { "aria-hidden": !1, asset: t3.t })), (u[5] = s))
          : (s = u[5]),
        u[6] !== c.logoDarkUrl || u[7] !== c.logoUrl
          ? ((o = (0, n.jsx)(t5.R, {
              className: "size-4 shrink-0",
              alt: "",
              fallback: s,
              logoDarkUrl: c.logoDarkUrl,
              logoUrl: c.logoUrl,
            })),
            (u[6] = c.logoDarkUrl),
            (u[7] = c.logoUrl),
            (u[8] = o))
          : (o = u[8]),
        u[9] !== c
          ? ((i = (0, n.jsx)("span", { className: "min-w-0 truncate", children: (0, n.jsx)(t7, { sourcePlugin: c }) })),
            (u[9] = c),
            (u[10] = i))
          : (i = u[10]),
        u[11] !== o || u[12] !== i
          ? ((r = (0, n.jsxs)("span", {
              className: "flex max-w-80 min-w-0 items-center justify-end gap-1.5 text-sm text-default",
              children: [o, i],
            })),
            (u[11] = o),
            (u[12] = i),
            (u[13] = r))
          : (r = u[13]))
      let p = null == c.detailPath
      return (
        u[14] !== g || u[15] !== t || u[16] !== r || u[17] !== p
          ? ((d = (0, n.jsx)(D.kG, {
              ariaLabel: t,
              label: a,
              trailing: r,
              variant: "nested",
              disabled: p,
              onClick: g,
            })),
            (u[14] = g),
            (u[15] = t),
            (u[16] = r),
            (u[17] = p),
            (u[18] = d))
          : (d = u[18]),
        d
      )
    }
    function t7(e) {
      let t = (0, l.c)(8),
        { sourcePlugin: a } = e,
        s = a.displayName
      if ("loading" === a.state) {
        let e
        return (
          t[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(h.A, {
                id: "inbox.automations.pluginSourceLoading",
                defaultMessage: "Loading plugin\u2026",
              })),
              (t[0] = e))
            : (e = t[0]),
          e
        )
      }
      if (null == s) {
        let e
        return (
          t[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)("span", {
                className: "text-warning",
                children: (0, n.jsx)(h.A, {
                  id: "inbox.automations.pluginSourceUnavailable",
                  defaultMessage: "Plugin unavailable",
                }),
              })),
              (t[1] = e))
            : (e = t[1]),
          e
        )
      }
      if ("disabled" === a.state) {
        let e
        return (
          t[2] !== s
            ? ((e = (0, n.jsx)(h.A, {
                id: "inbox.automations.pluginSourceDisabled",
                defaultMessage: "{plugin} \xb7 <warning>Disabled</warning>",
                values: { plugin: s, warning: t8 },
              })),
              (t[2] = s),
              (t[3] = e))
            : (e = t[3]),
          e
        )
      }
      if ("uninstalled" === a.state) {
        let e
        return (
          t[4] !== s
            ? ((e = (0, n.jsx)(h.A, {
                id: "inbox.automations.pluginSourceUninstalled",
                defaultMessage: "{plugin} \xb7 <warning>Uninstalled</warning>",
                values: { plugin: s, warning: t8 },
              })),
              (t[4] = s),
              (t[5] = e))
            : (e = t[5]),
          e
        )
      }
      if ("unavailable" === a.state) {
        let e
        return (
          t[6] !== s
            ? ((e = (0, n.jsx)(h.A, {
                id: "inbox.automations.pluginSourceUnavailableStatus",
                defaultMessage: "{plugin} \xb7 <warning>Unavailable</warning>",
                values: { plugin: s, warning: t8 },
              })),
              (t[6] = s),
              (t[7] = e))
            : (e = t[7]),
          e
        )
      }
      return s
    }
    function t8(e) {
      return (0, n.jsx)("span", { className: "text-warning", children: e })
    }
    var t6 = a("hCxS")
    function t9(e) {
      let t,
        a,
        s,
        o = (0, l.c)(9),
        { sourcePlugin: i, onOpenSourcePlugin: r } = e
      if (null == i || "available" === i.state || "loading" === i.state) return null
      switch (i.state) {
        case "disabled": {
          let e
          ;(o[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(h.A, {
                id: "inbox.automations.pluginUnavailable.disabled",
                defaultMessage:
                  "The source plugin for this scheduled task is disabled. This task may not work properly.",
              })),
              (o[0] = e))
            : (e = o[0]),
            (t = e))
          break
        }
        case "uninstalled": {
          let e
          ;(o[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(h.A, {
                id: "inbox.automations.pluginUnavailable.uninstalled",
                defaultMessage:
                  "The source plugin for this scheduled task is uninstalled. This task may not work properly.",
              })),
              (o[1] = e))
            : (e = o[1]),
            (t = e))
          break
        }
        case "unavailable": {
          let e
          ;(o[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(h.A, {
                id: "inbox.automations.pluginUnavailable.unavailable",
                defaultMessage:
                  "The source plugin for this scheduled task is unavailable. This task may not work properly.",
              })),
              (o[2] = e))
            : (e = o[2]),
            (t = e))
        }
      }
      return (
        o[3] !== i.detailPath
          ? ((a =
              null == i.detailPath
                ? null
                : (0, n.jsx)(h.A, {
                    id: "inbox.automations.pluginUnavailable.openPlugin",
                    defaultMessage: "Open plugin",
                  })),
            (o[3] = i.detailPath),
            (o[4] = a))
          : (a = o[4]),
        o[5] !== t || o[6] !== r || o[7] !== a
          ? ((s = (0, n.jsx)(T.l, {
              Icon: t6.A,
              type: "warning",
              content: t,
              primaryCtaText: a,
              onPrimaryCtaClick: r,
            })),
            (o[5] = t),
            (o[6] = r),
            (o[7] = a),
            (o[8] = s))
          : (s = o[8]),
        s
      )
    }
    var ae = a("dgsD"),
      at = a("qFJj"),
      aa = a("d6kw"),
      an = a("l8z4"),
      al = a("DD2M"),
      as = a("OOaz"),
      ao = a("isVw"),
      ai = a("TDVu"),
      ar = a("KoXI")
    function ad(e) {
      let t,
        a,
        s,
        o,
        i,
        r,
        d,
        u,
        c,
        g,
        f,
        p = (0, l.c)(33),
        { variant: x, teamSelected: y, teamsAvailable: b, onSelect: v } = e,
        A = (0, m.A)()
      ;(p[0] !== A
        ? ((t = A.formatMessage({ id: "automations.configuration.personal", defaultMessage: "Personal" })),
          (p[0] = A),
          (p[1] = t))
        : (t = p[1]),
        p[2] !== t ? ((a = { id: "personal", label: t }), (p[2] = t), (p[3] = a)) : (a = p[3]),
        p[4] !== A || p[5] !== b
          ? ((s = b
              ? [
                  {
                    id: "team",
                    label: A.formatMessage({ id: "automations.configuration.team", defaultMessage: "Team" }),
                  },
                ]
              : []),
            (p[4] = A),
            (p[5] = b),
            (p[6] = s))
          : (s = p[6]),
        p[7] !== a || p[8] !== s ? ((o = [a, ...s]), (p[7] = a), (p[8] = s), (p[9] = o)) : (o = p[9]))
      let _ = o,
        j = y ? "team" : "personal"
      if ("tabs" === (void 0 === x ? "dropdown" : x)) {
        let e, t
        return (
          p[10] !== A
            ? ((e = A.formatMessage({ id: "automations.configuration.audience", defaultMessage: "Task ownership" })),
              (p[10] = A),
              (p[11] = e))
            : (e = p[11]),
          p[12] !== v || p[13] !== _ || p[14] !== j || p[15] !== e
            ? ((t = (0, n.jsx)(te.T, {
                fullWidth: !0,
                variant: "form",
                selectedId: j,
                options: _,
                onSelect: v,
                ariaLabel: e,
              })),
              (p[12] = v),
              (p[13] = _),
              (p[14] = j),
              (p[15] = e),
              (p[16] = t))
            : (t = p[16]),
          t
        )
      }
      ;(p[17] !== A
        ? ((i = A.formatMessage({ id: "automations.configuration.audience", defaultMessage: "Task ownership" })),
          (p[17] = A),
          (p[18] = i))
        : (i = p[18]),
        p[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, n.jsx)(h.A, { id: "automations.configuration.forWho", defaultMessage: "For who" })), (p[19] = r))
          : (r = p[19]))
      let S = _.find((e) => {
        let { id: t } = e
        return t === j
      })?.label
      return (
        p[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, n.jsx)(Z.I, { asset: ar.K })), (p[20] = d))
          : (d = p[20]),
        p[21] !== S
          ? ((u = (0, n.jsx)(D.ic, {
              variant: "nested",
              className: "w-full",
              label: r,
              control: (0, n.jsxs)("span", { className: "flex items-center gap-1.5 text-tertiary", children: [S, d] }),
            })),
            (p[21] = S),
            (p[22] = u))
          : (u = p[22]),
        p[23] !== u || p[24] !== i
          ? ((c = (0, n.jsx)(N.$, {
              className: "w-full text-start",
              size: "inline",
              color: "ghostActive",
              "aria-label": i,
              children: u,
            })),
            (p[23] = u),
            (p[24] = i),
            (p[25] = c))
          : (c = p[25]),
        p[26] !== v || p[27] !== _ || p[28] !== j
          ? ((g = _.map((e) => {
              let { id: t, label: a } = e
              return (0, n.jsx)(
                e9.ms.Item,
                { rightIconAsset: t === j ? ai.G : void 0, onSelect: () => v(t), children: a },
                t,
              )
            })),
            (p[26] = v),
            (p[27] = _),
            (p[28] = j),
            (p[29] = g))
          : (g = p[29]),
        p[30] !== c || p[31] !== g
          ? ((f = (0, n.jsx)(P.t, {
              variant: "outlined",
              children: (0, n.jsx)(e9.Ab, { align: "end", contentWidth: "menu", triggerButton: c, children: g }),
            })),
            (p[30] = c),
            (p[31] = g),
            (p[32] = f))
          : (f = p[32]),
        f
      )
    }
    var au = a("R2L4"),
      ac = a("rCoD"),
      am = a("X6Vn"),
      ah = a("qaaZ"),
      ag = a("rYAI"),
      af = a("hTIG")
    function ap(e) {
      let t,
        a,
        s,
        o,
        i,
        d,
        u,
        c = (0, l.c)(15),
        { accountId: m, onSelect: g } = e,
        f = (0, r.gh)(z.u),
        p = (0, r._U)(ag.j, m)
      ;(c[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, n.jsx)(eC.ixU, {})), (c[0] = t)) : (t = c[0]),
        c[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, n.jsx)(h.A, {
              id: "automations.configuration.createTeamDescription",
              defaultMessage: "Create a team to share tasks with your colleagues",
            })),
            (c[1] = a))
          : (a = c[1]),
        c[2] !== p ? ((s = null == p ? void 0 : (0, n.jsx)(h.A, { ...ah.x[p] })), (c[2] = p), (c[3] = s)) : (s = c[3]))
      let x = null != p
      return (
        c[4] !== m || c[5] !== g || c[6] !== f
          ? ((o = () => {
              null == f.get(ag.j, m) &&
                (0, am.qf)(f, af.c6, { accountId: m, team: null, onSaved: (e) => g({ accountId: m, teamId: e.id }) })
            }),
            (c[4] = m),
            (c[5] = g),
            (c[6] = f),
            (c[7] = o))
          : (o = c[7]),
        c[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, n.jsx)(h.A, { id: "automations.configuration.createTeam", defaultMessage: "Create" })),
            (c[8] = i))
          : (i = c[8]),
        c[9] !== x || c[10] !== o
          ? ((d = (0, n.jsx)(N.$, { "aria-disabled": x, radius: "full", onClick: o, children: i })),
            (c[9] = x),
            (c[10] = o),
            (c[11] = d))
          : (d = c[11]),
        c[12] !== s || c[13] !== d
          ? ((u = (0, n.jsx)(tT.A, {
              layout: "page",
              illustration: t,
              title: null,
              description: a,
              actions: (0, n.jsx)(W.m, { content: s, children: d }),
            })),
            (c[12] = s),
            (c[13] = d),
            (c[14] = u))
          : (u = c[14]),
        u
      )
    }
    function ax(e = null) {
      return { ...M.ae, cloudTeam: e }
    }
    function ay(e, t, { teamsAvailable: a = !0 } = {}) {
      return (a && null != e.cloudTeam) ||
        null != e.scheduleConfig.oneTimeDate ||
        null != e.scheduleConfig.untilDate ||
        e.webhookTriggers?.length
        ? "cloud"
        : t
    }
    function ab(e) {
      let t,
        a,
        s,
        o,
        i,
        d,
        u,
        g,
        f,
        p,
        x,
        b,
        v,
        A,
        j,
        S,
        w,
        I,
        C,
        T,
        N = (0, l.c)(115),
        {
          requestCloseRef: k,
          getOAuthReturnTo: E,
          scheduleSelection: O,
          draft: U,
          modelSettings: R,
          teamSelection: D,
          initialDraft: L,
          setDraft: F,
          canSave: G,
          missingRequirements: q,
          promptForSave: B,
          executionLocation: $,
          isSaving: H,
          onGoalChatCreated: V,
          onCancel: W,
          onSubmit: X,
        } = e,
        Y = (0, r.gh)(z.u),
        Z = (0, m.A)(),
        J = (0, r._U)(K.JW, "3901104270"),
        [Q, ee] = (0, c.useState)("task"),
        et = J && "goal" === Q
      N[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = { model: null, reasoningEffort: null }), (N[0] = t))
        : (t = N[0])
      let [ea, en] = (0, c.useState)(t),
        [el, es] = (0, c.useState)(!1),
        eo = (0, c.useRef)(null)
      ;(N[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = () => () => eo.current?.abort()), (s = []), (N[1] = a), (N[2] = s))
        : ((a = N[1]), (s = N[2])),
        (0, c.useEffect)(a, s))
      let ei = (0, r.Ul)(_.chatGptAuthenticatedAccountId$)
      N[3] === Symbol.for("react.memo_cache_sentinel") ? ((o = { name: "automations.team" }), (N[3] = o)) : (o = N[3])
      let er = (0, r._U)(y.G, o),
        ed = (0, r._U)(ek.jz, ei) && er.isCapable,
        ec = (0, c.useRef)(null),
        ex = ed && (D.requested || null != U.cloudTeam),
        ey = !et && ex,
        { data: eb } = (0, em.AR)(et && ex),
        ev = (0, r.Ul)(tB.p)
      if (
        N[4] !== $?.selectedLocation ||
        N[5] !== ea ||
        N[6] !== et ||
        N[7] !== R ||
        N[8] !== eb ||
        N[9] !== ev ||
        N[10] !== ex ||
        N[11] !== U
      ) {
        let e = (0, M.ef)({ draft: U, executionLocation: $?.selectedLocation, modelSettings: R })
        ;((i =
          et && (ex || null != ea.model)
            ? (0, M.ef)({ draft: { ...e, ...ea }, executionLocation: "cloud", modelSettings: (0, em.Ws)(eb, null, ev) })
            : e),
          (N[4] = $?.selectedLocation),
          (N[5] = ea),
          (N[6] = et),
          (N[7] = R),
          (N[8] = eb),
          (N[9] = ev),
          (N[10] = ex),
          (N[11] = U),
          (N[12] = i))
      } else i = N[12]
      let eA = i
      N[13] !== eA || N[14] !== $?.selectedLocation || N[15] !== et || N[16] !== R || N[17] !== F
        ? ((d = (e) => {
            if (et) {
              let t = "function" == typeof e ? e(eA) : e
              ;((t.model !== eA.model || t.reasoningEffort !== eA.reasoningEffort) &&
                en({ model: t.model, reasoningEffort: t.reasoningEffort }),
                F((e) => ({ ...e, prompt: t.prompt })))
            } else
              F((t) =>
                "function" == typeof e
                  ? e((0, M.ef)({ draft: t, executionLocation: $?.selectedLocation, modelSettings: R }))
                  : e,
              )
          }),
          (N[13] = eA),
          (N[14] = $?.selectedLocation),
          (N[15] = et),
          (N[16] = R),
          (N[17] = F),
          (N[18] = d))
        : (d = N[18])
      let e_ = d,
        { data: ej, isSuccess: eS } = (0, r._U)(ek.IB, ei ?? "", { enabled: ey }) ?? { data: void 0, isSuccess: !1 }
      N[19] !== G || N[20] !== et || N[21] !== q
        ? ((u = G || et ? void 0 : (0, n.jsx)(aa.Q, { missingRequirements: q })),
          (N[19] = G),
          (N[20] = et),
          (N[21] = q),
          (N[22] = u))
        : (u = N[22])
      let ew = u,
        eI = $?.selectedLocation ?? "local",
        eM = J ? "dropdown" : "tabs"
      ;(N[23] !== eA || N[24] !== $ || N[25] !== eI || N[26] !== F || N[27] !== ey || N[28] !== D
        ? ((g = (e) => {
            if (("team" === e) === ey) return
            D.onSelect("team" === e)
            let t = {
              ...eA,
              cloudTeam: null,
              environments: void 0,
              eventTrigger: null == eA.eventTrigger ? void 0 : { ...eA.eventTrigger, selected: !1 },
              threadMode: eA.eventTrigger?.selected ? void 0 : eA.threadMode,
              model: null,
              reasoningEffort: null,
              webhookTriggers: void 0,
            }
            ;(F(t),
              "team" === e
                ? ((ec.current = eI), $?.onSelect?.("cloud"))
                : $?.onSelect?.(ay(t, ec.current ?? $.defaultPersonalLocation)))
          }),
          (N[23] = eA),
          (N[24] = $),
          (N[25] = eI),
          (N[26] = F),
          (N[27] = ey),
          (N[28] = D),
          (N[29] = g))
        : (g = N[29]),
        N[30] !== eM || N[31] !== g || N[32] !== ey || N[33] !== ed
          ? ((f = (0, n.jsx)(ad, { variant: eM, teamSelected: ey, teamsAvailable: ed, onSelect: g })),
            (N[30] = eM),
            (N[31] = g),
            (N[32] = ey),
            (N[33] = ed),
            (N[34] = f))
          : (f = N[34]))
      let eC = f
      ;(N[35] !== ei || N[36] !== eA || N[37] !== F || N[38] !== ey || N[39] !== ej?.length || N[40] !== eS
        ? ((p =
            ey && eS && ej?.length === 0 && null != ei
              ? (0, n.jsx)(ap, {
                  accountId: ei,
                  onSelect: (e) => F({ ...eA, cloudTeam: e, environments: void 0, webhookTriggers: void 0 }),
                })
              : void 0),
          (N[35] = ei),
          (N[36] = eA),
          (N[37] = F),
          (N[38] = ey),
          (N[39] = ej?.length),
          (N[40] = eS),
          (N[41] = p))
        : (p = N[41]),
        N[42] !== Q || N[43] !== J
          ? ((x = J ? { type: Q, onTypeChange: ee } : void 0), (N[42] = Q), (N[43] = J), (N[44] = x))
          : (x = N[44]))
      let eT = !J && ed ? eC : void 0
      ;(N[45] !== L || N[46] !== eI || N[47] !== O.selected
        ? ((b = { triggerMode: "create", executionLocation: eI, hasSelectedSchedule: O.selected, initialDraft: L }),
          (N[45] = L),
          (N[46] = eI),
          (N[47] = O.selected),
          (N[48] = b))
        : (b = N[48]),
        N[49] !== eA || N[50] !== Z || N[51] !== et || N[52] !== V || N[53] !== X || N[54] !== Y
          ? ((v = et
              ? (e) => {
                  if ((e.preventDefault(), null != eo.current)) return
                  let t = new AbortController()
                  ;((eo.current = t),
                    es(!0),
                    (async function (e, { instructions: t, model: a, reasoningEffort: n, signal: l }) {
                      let s = (0, ef.MY)(e, l),
                        o = (0, al.A)()
                      try {
                        if (!(0, K.ie)(e, "3901104270")) throw Error("Goal creation is not enabled")
                        let l = await (0, ep.S)(e, { model: a, reasoningEffort: n, signal: s.signal })
                        ;(0, tG.yy)(e, an.AS, {
                          type: "CHATGPT_TASKS_EVENT_TYPE_COMPOSER_SUBMITTED",
                          source: "CHATGPT_TASKS_INTERACTION_SOURCE_TASKS_PAGE",
                          automationKind: "CHATGPT_TASKS_AUTOMATION_KIND_GOAL",
                          assistantMode:
                            "tpp" === l.conversationOrigin
                              ? "CHATGPT_TASKS_ASSISTANT_MODE_WORK"
                              : "CHATGPT_TASKS_ASSISTANT_MODE_CHAT",
                          flowCorrelationId: o,
                        })
                        let i = t.trim(),
                          r = await (0, ao.submitChatGPTCompletion)(e, {
                            conversationId: (0, as.co)(),
                            ...l,
                            prompt: i,
                            messageMetadata: {
                              automation_creation_attribution: { origin: "scheduled_page_new_task", flow_id: o },
                            },
                            systemHints: ["goal_creation"],
                            startupSignal: s.signal,
                          })
                        if ((s.signal.throwIfAborted(), null == r)) throw Error("The goal chat did not start")
                        return r.serverConversationId ?? r.conversationId
                      } finally {
                        s.dispose()
                      }
                    })(Y, {
                      instructions: eA.prompt,
                      model: eA.model,
                      reasoningEffort: eA.reasoningEffort,
                      signal: t.signal,
                    })
                      .then((e) => {
                        t.signal.aborted || ((eo.current = null), V(e))
                      })
                      .catch((e) => {
                        t.signal.aborted ||
                          Y.get(tN.Id).danger(
                            Z.formatMessage({
                              id: "automations.configuration.goalStartError",
                              defaultMessage: "Couldn\u2019t start this goal",
                            }),
                            {
                              errorAnalytics: { toastId: "automations.configuration.goalStartError" },
                              description: e instanceof Error ? e.message : void 0,
                            },
                          )
                      })
                      .finally(() => {
                        t.signal.aborted || ((eo.current = null), es(!1))
                      }))
                }
              : X),
            (N[49] = eA),
            (N[50] = Z),
            (N[51] = et),
            (N[52] = V),
            (N[53] = X),
            (N[54] = Y),
            (N[55] = v))
          : (v = N[55]),
        N[56] !== ei ||
        N[57] !== G ||
        N[58] !== eA ||
        N[59] !== et ||
        N[60] !== O.selected ||
        N[61] !== ey ||
        N[62] !== ej ||
        N[63] !== eS
          ? ((A = et
              ? null != ei && eA.prompt.trim().length > 0
              : G &&
                (!ey ||
                  (O.selected &&
                    eS &&
                    eA.cloudTeam?.accountId === ei &&
                    ej?.some((e) => e.id === eA.cloudTeam?.teamId) === !0))),
            (N[56] = ei),
            (N[57] = G),
            (N[58] = eA),
            (N[59] = et),
            (N[60] = O.selected),
            (N[61] = ey),
            (N[62] = ej),
            (N[63] = eS),
            (N[64] = A))
          : (A = N[64]))
      let eN = H || el
      N[65] !== ew || N[66] !== O.selected || N[67] !== ey
        ? ((j =
            !ey || O.selected
              ? ew
              : (0, n.jsx)(h.A, {
                  id: "automations.configuration.chooseSchedule",
                  defaultMessage: "Choose a schedule",
                })),
          (N[65] = ew),
          (N[66] = O.selected),
          (N[67] = ey),
          (N[68] = j))
        : (j = N[68])
      let eE = !ey,
        eO = $?.onSelect
      ;(N[69] !== eA || N[70] !== eI || N[71] !== O || N[72] !== F || N[73] !== eE || N[74] !== eO
        ? ((S = (0, n.jsx)(eg.q, {
            personal: eE,
            draft: eA,
            onChange: F,
            executionLocation: eI,
            onSelectLocation: eO,
            selection: O,
          })),
          (N[69] = eA),
          (N[70] = eI),
          (N[71] = O),
          (N[72] = F),
          (N[73] = eE),
          (N[74] = eO),
          (N[75] = S))
        : (S = N[75]),
        N[76] !== eA || N[77] !== J || N[78] !== et || N[79] !== eC || N[80] !== F || N[81] !== ey
          ? ((w = et
              ? null
              : (0, n.jsxs)(n.Fragment, {
                  children: [
                    J ? eC : null,
                    ey
                      ? (0, n.jsx)(P.t, {
                          variant: "outlined",
                          children: (0, n.jsx)(ac.v, {
                            includePersonal: !1,
                            variant: "form",
                            selection: eA.cloudTeam,
                            onSelect: (e) => F({ ...eA, cloudTeam: e, environments: void 0, webhookTriggers: void 0 }),
                          }),
                        })
                      : null,
                  ],
                })),
            (N[76] = eA),
            (N[77] = J),
            (N[78] = et),
            (N[79] = eC),
            (N[80] = F),
            (N[81] = ey),
            (N[82] = w))
          : (w = N[82]),
        N[83] !== eA || N[84] !== E || N[85] !== ey
          ? ((I = ey ? (0, n.jsx)(au.n, { draft: eA, getOAuthReturnTo: E }) : null),
            (N[83] = eA),
            (N[84] = E),
            (N[85] = ey),
            (N[86] = I))
          : (I = N[86]))
      let eU = ey ? void 0 : $?.onSelect
      return (
        N[87] !== eA || N[88] !== et || N[89] !== eI || N[90] !== eU || N[91] !== ey || N[92] !== e_
          ? ((C = (0, n.jsx)(eu.u, {
              isGoal: et,
              isTeam: ey,
              draft: eA,
              setDraft: e_,
              executionLocation: eI,
              onSelectLocation: eU,
            })),
            (N[87] = eA),
            (N[88] = et),
            (N[89] = eI),
            (N[90] = eU),
            (N[91] = ey),
            (N[92] = e_),
            (N[93] = C))
          : (C = N[93]),
        N[94] !== eA ||
        N[95] !== E ||
        N[96] !== eI ||
        N[97] !== W ||
        N[98] !== B ||
        N[99] !== k ||
        N[100] !== p ||
        N[101] !== x ||
        N[102] !== eT ||
        N[103] !== b ||
        N[104] !== v ||
        N[105] !== A ||
        N[106] !== eN ||
        N[107] !== j ||
        N[108] !== S ||
        N[109] !== w ||
        N[110] !== I ||
        N[111] !== C ||
        N[112] !== ey ||
        N[113] !== e_
          ? ((T = (0, n.jsx)(eh.L, {
              requestCloseRef: k,
              promptForSave: B,
              executionLocation: eI,
              isTeam: ey,
              emptyState: p,
              creation: x,
              audience: eT,
              setup: b,
              getOAuthReturnTo: E,
              draft: eA,
              onChange: e_,
              onSubmit: v,
              onClose: W,
              canSave: A,
              isSaving: eN,
              submitTooltip: j,
              schedule: S,
              owner: w,
              plugins: I,
              advanced: C,
            })),
            (N[94] = eA),
            (N[95] = E),
            (N[96] = eI),
            (N[97] = W),
            (N[98] = B),
            (N[99] = k),
            (N[100] = p),
            (N[101] = x),
            (N[102] = eT),
            (N[103] = b),
            (N[104] = v),
            (N[105] = A),
            (N[106] = eN),
            (N[107] = j),
            (N[108] = S),
            (N[109] = w),
            (N[110] = I),
            (N[111] = C),
            (N[112] = ey),
            (N[113] = e_),
            (N[114] = T))
          : (T = N[114]),
        T
      )
    }
    var av = a("MPVJ"),
      aA = a("Biv6")
    function a_(e) {
      return "ARCHIVED" !== e.status && "IN_PROGRESS" !== e.status && null != e.threadId
    }
    var aj = a("f38C")
    function aS(e) {
      let t,
        a,
        s,
        o,
        i,
        r,
        d,
        u,
        g,
        f,
        p = (0, l.c)(23),
        { archiveableItemCount: x, hasUnreadItems: y, isArchiving: b, onArchiveAll: v, onMarkAllRead: A } = e,
        _ = (0, m.A)(),
        [j, S] = (0, c.useState)(!1)
      ;(p[0] !== _
        ? ((t = _.formatMessage({ id: "inbox.automations.history.actions", defaultMessage: "Previous run actions" })),
          (p[0] = _),
          (p[1] = t))
        : (t = p[1]),
        p[2] !== t
          ? ((a = (0, n.jsx)(aj.p, { label: t, variant: "transparent", size: "xs" })), (p[2] = t), (p[3] = a))
          : (a = p[3]))
      let w = !y
      ;(p[4] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = (0, n.jsx)(h.A, { id: "inbox.automations.history.markAllRead", defaultMessage: "Mark all as read" })),
          (p[4] = s))
        : (s = p[4]),
        p[5] !== A || p[6] !== w
          ? ((o = (0, n.jsx)(e9.ms.Item, { leftIconAsset: ai.G, disabled: w, onSelect: A, children: s })),
            (p[5] = A),
            (p[6] = w),
            (p[7] = o))
          : (o = p[7]))
      let I = 0 === x || b
      return (
        p[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = () => S(!0)),
            (r = (0, n.jsx)(h.A, { id: "inbox.automations.history.archiveAll", defaultMessage: "Archive all" })),
            (p[8] = i),
            (p[9] = r))
          : ((i = p[8]), (r = p[9])),
        p[10] !== I
          ? ((d = (0, n.jsx)(e9.ms.Item, { leftIconAsset: av.u, disabled: I, onSelect: i, children: r })),
            (p[10] = I),
            (p[11] = d))
          : (d = p[11]),
        p[12] !== a || p[13] !== o || p[14] !== d
          ? ((u = (0, n.jsxs)(e9.Ab, { align: "end", contentWidth: "xs", triggerButton: a, children: [o, d] })),
            (p[12] = a),
            (p[13] = o),
            (p[14] = d),
            (p[15] = u))
          : (u = p[15]),
        p[16] !== x || p[17] !== j || p[18] !== v
          ? ((g = (0, n.jsx)(aw, { count: x, open: j, onConfirm: v, onOpenChange: S })),
            (p[16] = x),
            (p[17] = j),
            (p[18] = v),
            (p[19] = g))
          : (g = p[19]),
        p[20] !== u || p[21] !== g
          ? ((f = (0, n.jsxs)(n.Fragment, { children: [u, g] })), (p[20] = u), (p[21] = g), (p[22] = f))
          : (f = p[22]),
        f
      )
    }
    function aw(e) {
      let t,
        a,
        s,
        o,
        i,
        r,
        d,
        u,
        c,
        m,
        g,
        f = (0, l.c)(28),
        { count: p, open: x, onConfirm: y, onOpenChange: b } = e
      return (
        f[0] !== y || f[1] !== b
          ? ((t = (e) => {
              ;(e.preventDefault(), b(!1), y())
            }),
            (f[0] = y),
            (f[1] = b),
            (f[2] = t))
          : (t = f[2]),
        f[3] !== p
          ? ((a = (0, n.jsx)(k.L3, {
              className: "contents",
              children: (0, n.jsx)(h.A, {
                id: "inbox.automations.history.archiveAllConfirmTitleNatural",
                defaultMessage: "{count, plural, one {Archive this run?} other {Archive # runs?}}",
                values: { count: p },
              }),
            })),
            (f[3] = p),
            (f[4] = a))
          : (a = f[4]),
        f[5] !== p
          ? ((s = (0, n.jsx)(k.rr, {
              className: "contents",
              children: (0, n.jsx)(h.A, {
                id: "inbox.automations.history.archiveAllConfirmSubtitleNatural",
                defaultMessage:
                  "{count, plural, one {You can find this run\u2019s chat later in archived chats} other {You can find these runs\u2019 chats later in archived chats}}",
                values: { count: p },
              }),
            })),
            (f[5] = p),
            (f[6] = s))
          : (s = f[6]),
        f[7] !== a || f[8] !== s
          ? ((o = (0, n.jsx)(E.OO, { children: (0, n.jsx)(E.c7, { title: a, subtitle: s }) })),
            (f[7] = a),
            (f[8] = s),
            (f[9] = o))
          : (o = f[9]),
        f[10] !== b ? ((i = () => b(!1)), (f[10] = b), (f[11] = i)) : (i = f[11]),
        f[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, n.jsx)(h.A, { id: "inbox.automations.history.archiveAllCancel", defaultMessage: "Cancel" })),
            (f[12] = r))
          : (r = f[12]),
        f[13] !== i
          ? ((d = (0, n.jsx)(N.$, { color: "ghost", type: "button", onClick: i, children: r })),
            (f[13] = i),
            (f[14] = d))
          : (d = f[14]),
        f[15] !== p
          ? ((u = (0, n.jsx)(N.$, {
              color: "danger",
              type: "submit",
              children: (0, n.jsx)(h.A, {
                id: "inbox.automations.history.archiveAllConfirm",
                defaultMessage: "{count, plural, one {Archive} other {Archive all}}",
                values: { count: p },
              }),
            })),
            (f[15] = p),
            (f[16] = u))
          : (u = f[16]),
        f[17] !== d || f[18] !== u
          ? ((c = (0, n.jsx)(E.OO, { children: (0, n.jsxs)(E.Es, { children: [d, u] }) })),
            (f[17] = d),
            (f[18] = u),
            (f[19] = c))
          : (c = f[19]),
        f[20] !== t || f[21] !== o || f[22] !== c
          ? ((m = (0, n.jsxs)(E.R4, { as: "form", onSubmit: t, children: [o, c] })),
            (f[20] = t),
            (f[21] = o),
            (f[22] = c),
            (f[23] = m))
          : (m = f[23]),
        f[24] !== b || f[25] !== x || f[26] !== m
          ? ((g = (0, n.jsx)(k.lG, { open: x, onOpenChange: b, size: "compact", children: m })),
            (f[24] = b),
            (f[25] = x),
            (f[26] = m),
            (f[27] = g))
          : (g = f[27]),
        g
      )
    }
    var aI = a("AZW7"),
      aM = a("rmk3"),
      aC = a("dUfi"),
      aT = a("xs0e"),
      aN = a("RNul"),
      ak = a("DVfE"),
      aE = a("A0eJ")
    function aO(e) {
      let t,
        a,
        s,
        o,
        i,
        u,
        g,
        f,
        p,
        x,
        y,
        v,
        A,
        j = (0, l.c)(48),
        { automation: S, formatRootLabel: I } = e,
        M = (0, r.gh)(tz.GD),
        C = (0, r.Ul)(_.chatGptAuthenticatedAccountId$),
        T = (0, m.A)(),
        [N, k] = (0, c.useState)(!1),
        [E, O] = (0, c.useState)(null),
        U = (0, tY.M0)(),
        { items: R, query: D, hasData: P, markRead: L, markUnread: F } = (0, tS.BJ)(),
        { isLoading: G, isError: q, fetchStatus: B } = D
      j[0] !== S.id ? ((t = (e) => e.automationId === S.id), (j[0] = S.id), (j[1] = t)) : (t = j[1])
      let z = R.filter(t).sort(aR),
        $ = z[0],
        H = z.slice(1),
        K = (0, c.useEffectEvent)(() => {
          null != $ && null == $.readAt && L($.id)
        })
      j[2] !== K
        ? ((a = () => {
            K()
          }),
          (j[2] = K),
          (j[3] = a))
        : (a = j[3])
      let V = $?.id,
        W = $?.status,
        X = $?.description,
        Y = $?.archivedAssistantMessage
      ;(j[4] !== V || j[5] !== W || j[6] !== X || j[7] !== Y
        ? ((s = [V, W, X, Y]), (j[4] = V), (j[5] = W), (j[6] = X), (j[7] = Y), (j[8] = s))
        : (s = j[8]),
        (0, c.useEffect)(a, s))
      let Z = z.some(aU),
        J = z.filter(a_).length
      j[9] !== T || j[10] !== M
        ? ((o = async (e) => {
            try {
              await (async function ({ scope: e, queryClient: t, threadId: a }) {
                ;(await (0, b.V)(e, e_.fI).unarchiveConversation((0, d.JXB)(a), { useAppServerPins: e.get(tD.XF) }),
                  await t.invalidateQueries({ queryKey: (0, w.ng)() }))
              })({ scope: M, queryClient: M.queryClient, threadId: e })
            } catch {
              M.get(tN.Id).danger(
                T.formatMessage({
                  id: "inbox.automations.history.unarchiveError",
                  defaultMessage: "Failed to unarchive chat",
                }),
                { errorAnalytics: { toastId: "inbox.automations.history.unarchiveError" } },
              )
            }
          }),
          (j[9] = T),
          (j[10] = M),
          (j[11] = o))
        : (o = j[11])
      let Q = o
      j[12] !== M
        ? ((i = async (e) => {
            await (0, b.V)(M, e_.fI).archiveConversation((0, d.JXB)(e), {
              useAppServerPins: M.get(tD.XF),
              source: "automation_history",
            })
          }),
          (j[12] = M),
          (j[13] = i))
        : (i = j[13])
      let ee = i
      j[14] !== M.queryClient
        ? ((u = () => {
            M.queryClient.invalidateQueries({ queryKey: (0, w.ng)() })
          }),
          (j[14] = M.queryClient),
          (j[15] = u))
        : (u = j[15])
      let et = u
      j[16] !== ee || j[17] !== T || j[18] !== et || j[19] !== M
        ? ((g = async (e) => {
            try {
              ;(await ee(e), et())
            } catch {
              M.get(tN.Id).danger(
                T.formatMessage({
                  id: "inbox.automations.history.archiveError",
                  defaultMessage: "Could not archive run",
                }),
                { errorAnalytics: { toastId: "inbox.automations.history.archiveError" } },
              )
            }
          }),
          (j[16] = ee),
          (j[17] = T),
          (j[18] = et),
          (j[19] = M),
          (j[20] = g))
        : (g = j[20])
      let ea = g
      j[21] !== S.id || j[22] !== U || j[23] !== M
        ? ((f = (e) => {
            U(e, void 0, {
              state:
                "work" === M.get(tV.lP) && M.get(eN.GB)
                  ? { sidebarArea: "scheduled", sidebarAutomationId: S.id, sidebarAutomationSource: "local" }
                  : void 0,
            })
          }),
          (j[21] = S.id),
          (j[22] = U),
          (j[23] = M),
          (j[24] = f))
        : (f = j[24])
      let en = f
      j[25] !== I || j[26] !== ea || j[27] !== L || j[28] !== F || j[29] !== en || j[30] !== E || j[31] !== Q
        ? ((p = (e, t) => {
            let a = void 0 !== t && t
            return (0, n.jsx)(
              aD,
              {
                item: e,
                expanded: a ? void 0 : E === e.id,
                formatRootLabel: I,
                onArchive: ea,
                onMarkRead: L,
                onMarkUnread: F,
                onToggleRun: a
                  ? void 0
                  : () => {
                      let t = E !== e.id
                      ;(O(t ? e.id : null), t && null == e.readAt && L(e.id))
                    },
                onUnarchive: (e) => {
                  Q(e)
                },
                onSelect: en,
              },
              e.id,
            )
          }),
          (j[25] = I),
          (j[26] = ea),
          (j[27] = L),
          (j[28] = F),
          (j[29] = en),
          (j[30] = E),
          (j[31] = Q),
          (j[32] = p))
        : (p = j[32])
      let el = p
      j[33] !== C || j[34] !== S.id
        ? ((x = JSON.stringify([C, S.id])), (j[33] = C), (j[34] = S.id), (j[35] = x))
        : (x = j[35])
      let es = z.length > 0 || (P && !q),
        eo = q && "idle" === B
      j[36] !== x || j[37] !== es || j[38] !== eo
        ? ((y = (0, n.jsx)(aI.z, { name: "scheduled_history_load", ready: es, failed: eo }, x)),
          (j[36] = x),
          (j[37] = es),
          (j[38] = eo),
          (j[39] = y))
        : (y = j[39])
      let ei = null != $ ? el($, !0) : null,
        er =
          null == $ && G
            ? (0, n.jsxs)("div", {
                role: "status",
                className: "flex items-center gap-2 text-sm text-secondary select-none",
                children: [
                  (0, n.jsx)(aN.y, { className: "icon-xs" }),
                  (0, n.jsx)(h.A, {
                    id: "automations.scheduled.localRun.loading",
                    defaultMessage: "Loading runs\u2026",
                  }),
                ],
              })
            : null,
        ed = null == $ && P && !q ? (0, n.jsx)(aE.i, { item: void 0, onOpenChat: en }) : null
      j[40] !== ei || j[41] !== er || j[42] !== ed
        ? ((v = (0, n.jsxs)("div", { className: "px-3", children: [ei, er, ed] })),
          (j[40] = ei),
          (j[41] = er),
          (j[42] = ed),
          (j[43] = v))
        : (v = j[43])
      let eu =
        H.length > 0
          ? (0, n.jsxs)("div", {
              className: "flex min-w-0 flex-col gap-4 border-t border-default pt-6",
              children: [
                (0, n.jsxs)("div", {
                  className: "flex items-center justify-between px-3 text-sm font-medium text-secondary select-none",
                  children: [
                    (0, n.jsx)("span", {
                      className: "opacity-75",
                      children: (0, n.jsx)(h.A, { id: "inbox.automations.history", defaultMessage: "Previous runs" }),
                    }),
                    (0, n.jsx)(aS, {
                      archiveableItemCount: J,
                      hasUnreadItems: Z,
                      isArchiving: N,
                      onArchiveAll: async () => {
                        0 === J ||
                          N ||
                          (k(!0),
                          await (async () => {
                            let { failedCount: e, succeededCount: t } = await (async function ({
                              archiveThread: e,
                              items: t,
                            }) {
                              let a = t.filter(a_).map((e) => e.threadId),
                                n = await Promise.all(
                                  a.map(async (t) => {
                                    try {
                                      return (await e(t), !0)
                                    } catch (e) {
                                      return (
                                        tX.v.warning("automation_history_archive_failed", {
                                          safe: {},
                                          sensitive: { error: e, threadId: t },
                                        }),
                                        !1
                                      )
                                    }
                                  }),
                                ),
                                l = n.filter(Boolean).length
                              return { succeededCount: l, failedCount: n.length - l }
                            })({ items: z, archiveThread: ee })
                            ;(et(), 0 === e)
                              ? M.get(tN.Id).success(
                                  T.formatMessage(
                                    {
                                      id: "inbox.automations.history.archiveAllSuccess",
                                      defaultMessage: "Archived {count, plural, one {# run} other {# runs}}",
                                    },
                                    { count: t },
                                  ),
                                )
                              : M.get(tN.Id).danger(
                                  T.formatMessage(
                                    {
                                      id: "inbox.automations.history.archiveAllPartialError",
                                      defaultMessage: "Archived {succeededCount}; could not archive {failedCount}",
                                    },
                                    { failedCount: e, succeededCount: t },
                                  ),
                                  { errorAnalytics: { toastId: "inbox.automations.history.archiveAllPartialError" } },
                                )
                          })().finally(() => {
                            k(!1)
                          }))
                      },
                      onMarkAllRead: () => {
                        z.forEach((e) => {
                          null == e.readAt && L(e.id)
                        })
                      },
                    }),
                  ],
                }),
                (0, n.jsx)("div", { className: "flex min-w-0 flex-col", children: H.map((e) => el(e)) }),
              ],
            })
          : null
      return (
        j[44] !== y || j[45] !== v || j[46] !== eu
          ? ((A = (0, n.jsxs)(n.Fragment, { children: [y, v, eu] })),
            (j[44] = y),
            (j[45] = v),
            (j[46] = eu),
            (j[47] = A))
          : (A = j[47]),
        A
      )
    }
    function aU(e) {
      return null == e.readAt
    }
    function aR(e, t) {
      return t.createdAt - e.createdAt
    }
    function aD(e) {
      let t,
        a,
        s,
        o,
        i,
        u,
        g,
        f,
        p,
        x,
        y,
        b = (0, l.c)(43),
        {
          item: v,
          formatRootLabel: A,
          expanded: _,
          onToggleRun: j,
          onArchive: S,
          onMarkRead: w,
          onMarkUnread: I,
          onUnarchive: M,
          onSelect: C,
        } = e,
        T = (0, m.A)(),
        [k, E] = (0, c.useState)(!1),
        [O, U] = (0, c.useState)(!1),
        R = v.threadId
      b[0] !== R ? ((t = null == R ? null : (0, d.JXB)(R)), (b[0] = R), (b[1] = t)) : (t = b[1])
      let D = t,
        P = (0, r._U)(B.NE, D),
        L = (0, r._U)(aA.kc, D),
        F = "ARCHIVED" === v.status,
        G = null == v.readAt,
        q = F && null != R,
        z = a_(v) && !L && !O
      b[2] !== j ? ((a = { onSelect: j }), (b[2] = j), (b[3] = a)) : (a = b[3])
      let $ = (0, ak.D)(a)
      b[4] !== F || b[5] !== L || b[6] !== G
        ? ((s = L
            ? (0, n.jsx)(aN.y, { className: "icon-xs shrink-0" })
            : G
              ? (0, n.jsx)("span", { className: (0, eP.A)("h-2 w-2 rounded-full", F ? "bg-text-danger" : "bg-accent") })
              : F
                ? (0, n.jsx)(Z.I, { className: "shrink-0 text-disabled", "aria-hidden": !1, asset: av.u })
                : (0, n.jsx)("span", { className: "h-2 w-2 rounded-full bg-codex-description" })),
          (b[4] = F),
          (b[5] = L),
          (b[6] = G),
          (b[7] = s))
        : (s = b[7])
      let H = s
      b[8] === Symbol.for("react.memo_cache_sentinel") ? ((o = () => E(!0)), (b[8] = o)) : (o = b[8])
      let K = (function ({
        canArchive: e,
        isArchived: t,
        isUnread: a,
        itemId: n,
        threadId: l,
        onArchive: s,
        onMarkRead: o,
        onMarkUnread: i,
        onUnarchive: r,
      }) {
        return [
          ...(t && null != l
            ? [
                {
                  id: "unarchive",
                  message: (0, Y.zR)({ id: "inbox.automations.history.unarchive", defaultMessage: "Unarchive" }),
                  onSelect: () => {
                    r(l)
                  },
                },
              ]
            : []),
          a
            ? {
                id: "mark-read",
                message: (0, Y.zR)({ id: "inbox.contextMenu.markRead", defaultMessage: "Mark as read" }),
                onSelect: () => {
                  o(n)
                },
              }
            : {
                id: "mark-unread",
                message: (0, Y.zR)({ id: "inbox.contextMenu.markUnread", defaultMessage: "Mark as unread" }),
                onSelect: () => {
                  i(n)
                },
              },
          ...(e
            ? [
                {
                  id: "archive-run",
                  message: (0, Y.zR)({ id: "inbox.contextMenu.archiveRun", defaultMessage: "Archive" }),
                  onSelect: s,
                },
              ]
            : []),
        ]
      })({
        isArchived: F,
        isUnread: G,
        itemId: v.id,
        threadId: R,
        canArchive: z,
        onArchive: o,
        onMarkRead: w,
        onMarkUnread: I,
        onUnarchive: M,
      })
      ;(b[9] !== $ ||
      b[10] !== q ||
      b[11] !== P ||
      b[12] !== _ ||
      b[13] !== A ||
      b[14] !== H ||
      b[15] !== T ||
      b[16] !== v ||
      b[17] !== K ||
      b[18] !== C ||
      b[19] !== M ||
      b[20] !== R
        ? ((i = (0, n.jsx)("div", {
            role: "listitem",
            children:
              null == _
                ? (0, n.jsx)(aE.i, {
                    item: v,
                    onOpenChat: C,
                    isLatest: !0,
                    actions: (0, n.jsx)(aM.t, {
                      items: K,
                      trigger: "click",
                      children: (0, n.jsx)(aj.p, {
                        label: T.formatMessage({
                          id: "automations.scheduled.localRun.actions",
                          defaultMessage: "Run actions",
                        }),
                        variant: "transparent",
                        size: "xs",
                      }),
                    }),
                  })
                : (0, n.jsxs)("div", {
                    className:
                      "group relative -ms-3 flex cursor-interaction items-center gap-2 rounded-md py-2 ps-6 pe-3 text-sm select-none hover:bg-secondary-ghost-hover",
                    ...$,
                    "aria-expanded": _,
                    children: [
                      (0, n.jsx)("div", {
                        className:
                          "pointer-events-none absolute start-0 top-1/2 flex w-5 -translate-y-1/2 items-center justify-center text-codex-description",
                        children: H,
                      }),
                      (0, n.jsxs)("div", {
                        className: "flex min-w-0 flex-1 items-center gap-2",
                        children: [
                          (0, n.jsx)("div", {
                            className: "flex min-w-0 flex-1 flex-col gap-0.5 leading-tight",
                            children: (0, n.jsxs)("div", {
                              className: "flex min-w-0 items-center gap-2",
                              children: [
                                (0, n.jsx)("span", {
                                  className: "truncate font-normal text-default",
                                  children:
                                    P ??
                                    v.title ??
                                    v.automationName ??
                                    T.formatMessage({
                                      id: "inbox.automations.history.untitled",
                                      defaultMessage: "Untitled",
                                    }),
                                }),
                                null != v.sourceCwd
                                  ? (0, n.jsx)("span", {
                                      className: "truncate text-sm text-codex-description",
                                      children: A(v.sourceCwd),
                                    })
                                  : null,
                              ],
                            }),
                          }),
                          (0, n.jsx)("div", {
                            className: (0, eP.A)(
                              "flex min-w-[4.5rem] items-center justify-end self-center",
                              q && "group-hover:opacity-0 group-focus-within:opacity-0",
                            ),
                            children: (0, n.jsx)("span", {
                              className: "text-sm whitespace-nowrap text-codex-description tabular-nums",
                              children: (0, n.jsx)(aT.A, { dateString: new Date(v.createdAt).toISOString() }),
                            }),
                          }),
                        ],
                      }),
                      q
                        ? (0, n.jsx)(N.$, {
                            color: "ghostActive",
                            size: "composerSm",
                            className:
                              "pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 opacity-0 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 focus:pointer-events-auto focus:opacity-100",
                            onClick: (e) => {
                              ;(e.stopPropagation(), M(R))
                            },
                            children: (0, n.jsx)(h.A, {
                              id: "inbox.automations.history.unarchive",
                              defaultMessage: "Unarchive",
                            }),
                          })
                        : null,
                    ],
                  }),
          })),
          (b[9] = $),
          (b[10] = q),
          (b[11] = P),
          (b[12] = _),
          (b[13] = A),
          (b[14] = H),
          (b[15] = T),
          (b[16] = v),
          (b[17] = K),
          (b[18] = C),
          (b[19] = M),
          (b[20] = R),
          (b[21] = i))
        : (i = b[21]),
        b[22] !== K || b[23] !== i
          ? ((u = (0, n.jsx)(aM.t, { items: K, children: i })), (b[22] = K), (b[23] = i), (b[24] = u))
          : (u = b[24]))
      let V = u
      b[25] !== F || b[26] !== V
        ? ((g = F
            ? (0, n.jsx)(W.m, {
                content: (0, n.jsx)(h.A, {
                  id: "inbox.automations.history.archivedTooltip",
                  defaultMessage: "Run was archived",
                }),
                children: (0, n.jsx)("div", { children: V }),
              })
            : V),
          (b[25] = F),
          (b[26] = V),
          (b[27] = g))
        : (g = b[27])
      let X = g
      return (
        b[28] !== _ || b[29] !== v || b[30] !== C
          ? ((f =
              null != _
                ? (0, n.jsx)(aC.Q, {
                    className: "px-3 pb-4",
                    expanded: _,
                    children: (0, n.jsx)(aE.i, { item: v, onOpenChat: C }),
                  })
                : null),
            (b[28] = _),
            (b[29] = v),
            (b[30] = C),
            (b[31] = f))
          : (f = b[31]),
        b[32] !== O || b[33] !== S || b[34] !== R
          ? ((p = async () => {
              null == R ||
                O ||
                (U(!0),
                await S(R).finally(() => {
                  U(!1)
                }))
            }),
            (b[32] = O),
            (b[33] = S),
            (b[34] = R),
            (b[35] = p))
          : (p = b[35]),
        b[36] !== k || b[37] !== p
          ? ((x = (0, n.jsx)(aw, { count: 1, open: k, onOpenChange: E, onConfirm: p })),
            (b[36] = k),
            (b[37] = p),
            (b[38] = x))
          : (x = b[38]),
        b[39] !== X || b[40] !== x || b[41] !== f
          ? ((y = (0, n.jsxs)(n.Fragment, { children: [X, f, x] })), (b[39] = X), (b[40] = x), (b[41] = f), (b[42] = y))
          : (y = b[42]),
        y
      )
    }
    var aP = a("v2mk"),
      aL = a("qgas"),
      aF = a("EwHW"),
      aG = a("u0nx")
    let aq = (0, r.un)(z.u, ({ get: e }) => e(S.Pu).data?.items.some(({ id: t }) => e(aG.Dx, t).isPending) ?? !1)
    function aB(e, t) {
      ;(0, b.V)(e, e_.fI)
        .archiveConversation((0, d.JXB)(t), { useAppServerPins: e.get(tD.XF), source: "automation_history" })
        .catch((e) => {
          tX.v.warning("automation_dedicated_thread_archive_failed", { safe: { threadId: t }, sensitive: { error: e } })
        })
    }
    function az(e, t) {
      null != t && (t.controller.abort(), null != t.threadId && (aB(e, t.threadId), (t.threadId = null)))
    }
    function a$(e) {
      let t,
        a,
        s,
        o,
        i,
        d,
        u,
        m,
        h,
        f,
        p,
        x = (0, l.c)(37),
        { presentation: b, creationAttribution: v, standardCreation: A, onDismiss: j, onCreated: w } = e,
        I = (0, r.gh)(z.u)
      x[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { name: "automations.local" }), (x[0] = t)) : (t = x[0])
      let { isCapable: M } = (0, r._U)(y.G, t)
      x[1] === Symbol.for("react.memo_cache_sentinel") ? ((a = { name: "automations.cloud" }), (x[1] = a)) : (a = x[1])
      let { isCapable: C } = (0, r._U)(y.G, a),
        { accountId: T } = (0, r.Ul)(_.PO),
        N = C ? T : null,
        { state: k } = (0, g.zy)(),
        E = (0, c.useRef)(!1)
      x[2] !== I || x[3] !== k
        ? ((s = () => {
            ;(0, ec.bK)(I, (0, eS.q)(k))
          }),
          (x[2] = I),
          (x[3] = k),
          (x[4] = s))
        : (s = x[4])
      let O = (0, c.useEffectEvent)(s)
      ;(x[5] !== C || x[6] !== O || x[7] !== b
        ? ((o = () => {
            "create-dialog" !== b && C && !E.current && ((E.current = !0), O())
          }),
          (x[5] = C),
          (x[6] = O),
          (x[7] = b),
          (x[8] = o))
        : (o = x[8]),
        x[9] !== C || x[10] !== b ? ((i = [C, b]), (x[9] = C), (x[10] = b), (x[11] = i)) : (i = x[11]),
        (0, c.useEffect)(o, i))
      let U = "create-dialog" !== b,
        R = U && M,
        D = (0, r.Ul)(_.chatGptAuthenticatedAccountId$),
        P = (0, r.Ul)(_.chatGptAuthenticatedUserId$)
      x[12] !== R ? ((d = { enabled: R }), (x[12] = R), (x[13] = d)) : (d = x[13])
      let { data: L, isLoading: F } = (0, r.Ul)(S.Pu, d),
        G =
          null != D &&
          null != P &&
          L?.fetchedFor?.accountId === D &&
          L.fetchedFor.userId === P &&
          null == L.habitatMigrationComplete
      x[14] === Symbol.for("react.memo_cache_sentinel") ? ((u = { enabled: !1 }), (x[14] = u)) : (u = x[14])
      let { data: q } = (0, r.Ul)(ev._x, u)
      x[15] !== U ? ((m = { enabled: U }), (x[15] = U), (x[16] = m)) : (m = x[16])
      let { items: B, unreadRunCounts: $ } = (0, tS.BJ)(m),
        H = R ? L : void 0
      x[17] !== B || x[18] !== R ? ((h = R ? B : []), (x[17] = B), (x[18] = R), (x[19] = h)) : (h = x[19])
      let K = null != N
      x[20] !== N || x[21] !== q
        ? ((f = q?.accountId === N && null != N ? q.items : []), (x[20] = N), (x[21] = q), (x[22] = f))
        : (f = x[22])
      let V = M ? $?.automationIds : void 0,
        W = M && F
      return (
        x[23] !== M ||
        x[24] !== v ||
        x[25] !== G ||
        x[26] !== w ||
        x[27] !== j ||
        x[28] !== b ||
        x[29] !== A ||
        x[30] !== h ||
        x[31] !== K ||
        x[32] !== f ||
        x[33] !== V ||
        x[34] !== W ||
        x[35] !== H
          ? ((p = (0, n.jsx)(aH, {
              presentation: b,
              creationAttribution: v,
              standardCreation: A,
              onDismiss: j,
              onCreated: w,
              localAutomationList: H,
              hasCurrentLocalList: G,
              automationHistoryItems: h,
              canCreateLocalAutomations: M,
              canCreateCloudAutomations: K,
              cloudAutomations: f,
              unreadAutomationIds: V,
              isAutomationsLoading: W,
            })),
            (x[23] = M),
            (x[24] = v),
            (x[25] = G),
            (x[26] = w),
            (x[27] = j),
            (x[28] = b),
            (x[29] = A),
            (x[30] = h),
            (x[31] = K),
            (x[32] = f),
            (x[33] = V),
            (x[34] = W),
            (x[35] = H),
            (x[36] = p))
          : (p = x[36]),
        p
      )
    }
    function aH({
      presentation: e,
      creationAttribution: t,
      standardCreation: a,
      onDismiss: l,
      onCreated: C,
      localAutomationList: N,
      hasCurrentLocalList: k,
      automationHistoryItems: E,
      canCreateLocalAutomations: O,
      canCreateCloudAutomations: U,
      cloudAutomations: R,
      unreadAutomationIds: D,
      isAutomationsLoading: L,
    }) {
      let F,
        q = (0, r.gh)(tz.GD),
        B = (0, r.gh)(z.u),
        H = N?.items ?? [],
        V = k
          ? H.filter((e) => "DELETED" !== e.status && ("heartbeat" !== e.kind || null == e.remoteHost)).length
          : null,
        W = (0, c.useRef)(!1),
        X = (0, r.Ul)(ev.dz),
        Y = (0, m.A)(),
        Z = (0, r._U)(K.JW, "881731870"),
        J = (0, r.Ul)(_.chatGptAuthenticatedAccountId$),
        Q = (0, r.Ul)(_.chatGptAuthenticatedUserId$),
        ee = (0, r._U)(y.G, { name: "automations.team" }),
        et = (0, r._U)(ek.jz, J) && ee.isCapable,
        { isCapable: ea } = (0, r.Ul)(ed.U),
        el = (0, r.Ul)(tG.YV),
        es = (0, o.jE)(),
        ey = (0, r.Ul)(t$.zk, { enabled: O }),
        eA = (0, tw.m)({ hostId: e_.fI }),
        eS = eA?.groups,
        eI = (0, g.Zp)(),
        eM = (0, tY.M0)(),
        eC = (0, r.Ul)(tV.lP),
        eT = (0, r.Ul)(eN.GB),
        eE = "work" === eC && eT,
        eU = (0, g.zy)(),
        [eR, eD] = (0, g.ok)(),
        [eP, eF] = (0, c.useState)(null),
        [eG, eq] = (0, c.useState)(!1),
        [eB, ez] = (0, c.useState)(!1),
        e$ = (0, c.useRef)(null),
        eH = (0, c.useRef)(null)
      ;(0, c.useEffect)(
        () => () => {
          ;(az(q, e$.current), (e$.current = null))
        },
        [q],
      )
      let [eK] = (0, c.useState)(() => (0, ew.R4)(q, eR)),
        eV = eU.state?.scheduledTaskCreationFlowId,
        eW =
          "create" === eR.get("automationMode") && "string" == typeof eV
            ? { origin: "scheduled_page_new_task", flow_id: eV }
            : (eK?.creationAttribution ?? t),
        [eX, eY] = (0, c.useState)(() => {
          if (null != eK) return eK.draft
          let e = (0, j.$)(eU.state)
          if (null != e) return (0, M.c4)(M.ae, e)
          let t = q.get(_.PO).accountId,
            a = eR.get("automationTeamId"),
            n = ax(null != t && null != a ? { accountId: t, teamId: a } : null),
            l = eW?.suggestion_id
          return null == l
            ? n
            : (function (e, t, a) {
                let n = (0, aL.c)(e).find((e) => e.suggested_automation_type === a)
                if (null == n) return t
                let l = (0, I.zF)()
                return (
                  (0, aP.E)(
                    a,
                    "scheduled_landing_meal_plan",
                    "scheduled_landing_finances",
                    "scheduled_landing_flights",
                  ) && ((l.mode = "weekly"), (l.weekdays = ["MO"])),
                  (0, M.c4)(t, {
                    name: n.title,
                    prompt:
                      "scheduled_landing_flights" === a
                        ? e.formatMessage({
                            id: "scheduled.directory.flights.instructions",
                            defaultMessage:
                              "Look for good flight deals between New York and Los Angeles. Summarize the price, dates, and any tradeoffs.",
                          })
                        : n.description,
                    scheduleConfig: l,
                  })
                )
              })(Y, n, l)
        }),
        [eZ, eJ] = (0, c.useState)(eK?.initialDraft ?? eX),
        [eQ, e0] = (0, c.useState)(eK?.hasSelectedSchedule ?? !1),
        e1 = (function ({ canSelectLocalExecution: e, hasPluginTemplate: t, isLanternEnabled: a }) {
          return e && !(t && a) ? "local" : "cloud"
        })({ canSelectLocalExecution: ea, hasPluginTemplate: null != eX.pluginTemplateId, isLanternEnabled: Z }),
        e2 = ay(eX, e1, { teamsAvailable: et }),
        [e3, e5] = (0, c.useState)(() =>
          null == eK ? null : (eK.executionLocation ?? (null == eK.draft.pluginTemplateId ? "cloud" : null)),
        ),
        [e4, e7] = (0, c.useState)(null),
        e8 = eR.get("automationId"),
        e6 = eR.get("automationSource") ?? ("scheduled" !== e || O ? null : "cloud"),
        e9 = eR.get("automationMode")
      null != l ? (e9 = "create") : (0, tQ.gK)(eR) && (e9 = "edit")
      let te = "create" !== e9 && U && "cloud" === e6 ? e8 : null,
        tt =
          "create" !== e9 && (null == e6 || "local" === e6)
            ? ((0, S.oy)(N, e8, { accountId: J, userId: Q }) ?? null)
            : null,
        ta = tt?.id ?? e8,
        { data: tn, error: tl, isLoading: ts, refetch: to } = (0, r._U)(ev.jv, te ?? "", { enabled: null != te }),
        ti = R.find((e) => e.automation.id === te),
        tr = tn ?? ti,
        td = null == te || null != tl || null == tr ? null : { ...tr, teamId: ti?.teamId ?? tr.teamId },
        tu = td?.automation.id,
        tc = (0, tQ.gK)(eR),
        tm = (0, c.useRef)(null),
        th = (0, c.useEffectEvent)(() => {
          null != tu && (0, ec.sZ)(q, { taskId: tu, source: "scheduled_page", destination: "editor" })
        })
      ;(0, c.useEffect)(() => {
        if (null == tu) {
          tm.current = null
          return
        }
        ;((tm.current?.id !== tu || (tc && !tm.current.editing)) && th(), (tm.current = { id: tu, editing: tc }))
      }, [tu, tc])
      let tg = null == td ? null : (0, aF.B)(td),
        tf = null == td ? null : (0, eb.rV)(td)
      F =
        "create" === e9 && (ea || U)
          ? "create"
          : null == ta
            ? null
            : "cloud" === e6
              ? null != td
                ? "cloud"
                : ts
                  ? "loading"
                  : null == tl || eO.fk.hasStatus(tl, 403, 404, 410)
                    ? "missing"
                    : "cloud-error"
              : null != tt
                ? "edit" !== e9
                  ? "local"
                  : "edit"
                : L
                  ? "loading"
                  : "missing"
      let tp = "local"
      U && (tp = ea ? (e3 ?? e2) : "cloud")
      let [tx, ty] = (0, c.useState)(null),
        tb = tx?.locationKey === eU.key && tx.selected,
        tA = "create" === F && "cloud" === tp,
        t_ = (0, r.Ul)(M.U8),
        tT = O || (tA && et),
        tD = (0, r.Ul)(tB.p),
        tX = (0, tR.D)({ hostId: e_.fI, cwd: null, enabled: tT }),
        t3 = (0, tq.Ym)({ additionalAvailableModels: new Set([tX.model]), enabled: tT }).data?.models,
        t5 = (0, M.pm)({ defaultModel: tD, models: t3, modelSettings: tX }),
        t7 =
          null != t_ &&
          (("create" === e9 && null == tt) ||
            (null != tt && (t_.id === tt.id || (t_.id === e8 && tt.desktopLegacyId === e8))))
            ? t_
            : null,
        t8 =
          null != t7 && (0, M.W)(eX)
            ? (0, M.lY)({ defaultModel: tD, seed: t7, targetAutomation: tt, models: t3 })
            : null,
        t6 = (e) => (0, M.m_)(e, tt, e8, t3, tD),
        aa = t8 ?? t6(eX),
        an = et && (tb || null != aa.cloudTeam),
        { data: al } = (0, em.AR)("cloud" === tp, (0, em.Ht)(aa, an)),
        as = "cloud" === tp ? (0, em.Ws)(al, an && !tX.isUnavailable ? tX : null, tD, an) : t5,
        ao = (0, M.ef)({ executionLocation: tp, draft: aa, modelSettings: as }),
        ai = "create" === F && !et,
        ar = ai && null != ao.cloudTeam ? { ...ao, cloudTeam: null, webhookTriggers: void 0 } : ao,
        ad = (0, M.ef)({
          executionLocation: tp,
          draft:
            null != t7 && (0, M.W)(eZ)
              ? (0, M.lY)({ defaultModel: tD, seed: t7, targetAutomation: null, models: t3 })
              : eZ,
          modelSettings: as,
        }),
        au = ai && null != ad.cloudTeam ? { ...ad, cloudTeam: null, webhookTriggers: void 0 } : ad,
        ac =
          "create" === F &&
          (ar.name !== au.name ||
            ar.prompt !== au.prompt ||
            (ar.eventTrigger?.when ?? "") !== (au.eventTrigger?.when ?? "")),
        am = (e) => {
          ;((W.current = !1),
            eY((t) => {
              let a = t6(t),
                n = (0, M.ef)({
                  executionLocation: tp,
                  draft:
                    null != t7 && (0, M.W)(a)
                      ? (0, M.lY)({ defaultModel: tD, seed: t7, targetAutomation: tt, models: t3 })
                      : a,
                  modelSettings: as,
                })
              return "function" == typeof e ? e(n) : e
            }))
        },
        ah = ey.data,
        ag = (0, r._U)(
          $,
          H.flatMap((e) => ("heartbeat" === e.kind ? [e.targetThreadId] : [])),
        ),
        { data: af, isLoading: ap } = (0, tL.Kj)({
          hostId: e_.fI,
          roots: ah?.roots,
          resolveActiveRoots: !0,
          enabled: O,
        }),
        { data: av, isLoading: aA } = (0, r._U)(
          tP.r,
          {
            hostId: e_.fI,
            roots: ah?.roots,
            references: [
              ...H.flatMap((e) => ("cron" === e.kind ? [e.pluginTemplateId] : [])),
              ar.pluginTemplateId,
            ].flatMap((e) => {
              let t = null == e ? null : (0, d.IYD)(e)
              return null == t ? [] : [{ id: t }]
            }),
          },
          { enabled: O && null != af },
        ),
        a_ = (0, tk.H)({ enabled: O, hostId: e_.fI }),
        aj = (0, tU.l)({ computerUseAvailability: a_, hostId: e_.fI }),
        aS = (0, tO.I)({ enabled: O, hostId: e_.fI }),
        aw = (0, tE.J)({ enabled: O, hostId: e_.fI }),
        aI = (0, tP.K)(af, av),
        aM = (0, tF.PM)({
          plugins: aI,
          isComputerUseAvailable: a_.available,
          isMessagesAvailable: aj.available,
          isInAppBrowserUseAvailable: aS.available,
          isExternalBrowserUseAvailable: aw.available,
        }),
        aC = ap || aA || a_.isLoading || aj.isLoading || aS.isLoading || aw.isLoading,
        aT = new Set(aM.flatMap((e) => [e.plugin.id, ...(e.referenceIds ?? [])])),
        aN = aI.flatMap((e) => {
          let t = (0, f.Wz)(e)
          return [t, ...(e.referenceIds ?? []).filter((e) => e !== t.id).map((e) => ({ ...t, id: e }))]
        }),
        ak = (function ({ automations: e, runtimeSupportedPluginIds: t, hostId: a, isLoading: n, plugins: l }) {
          let s = new Map(l.flatMap((e) => [e.plugin.id, ...(e.referenceIds ?? [])].map((t) => [t, e]))),
            o = new Map()
          for (let l of e) {
            let e = "cron" === l.kind && null != l.pluginTemplateId ? (0, d.IYD)(l.pluginTemplateId) : null
            null != e &&
              o.set(
                l.id,
                (function ({ hostId: e, isLoading: t, isSupportedByRuntime: a, plugin: n, pluginId: l }) {
                  if (null == n)
                    return {
                      state: t ? "loading" : "unavailable",
                      detailPath: null,
                      displayName: null,
                      logoDarkUrl: null,
                      logoUrl: null,
                      pluginId: l,
                    }
                  let s = "available"
                  return (
                    n.plugin.installed
                      ? n.plugin.enabled
                        ? "AVAILABLE" !== n.plugin.availability
                          ? (s = "unavailable")
                          : a || (s = t ? "loading" : "unavailable")
                        : (s = "disabled")
                      : (s = "uninstalled"),
                    {
                      state: s,
                      detailPath: (0, t2.CL)(n, { hostId: e }),
                      displayName: (0, t1.V)(n),
                      logoDarkUrl: n.composerIconPath ?? n.logoDarkPath,
                      logoUrl: n.composerIconPath ?? n.logoPath,
                      pluginId: l,
                    }
                  )
                })({ hostId: a, isLoading: n, isSupportedByRuntime: t.has(e), plugin: s.get(e), pluginId: e }),
              )
          }
          return o
        })({ automations: H, runtimeSupportedPluginIds: aT, hostId: e_.fI, isLoading: aC, plugins: aI }),
        aU = null == tt ? null : (ak.get(tt.id) ?? null),
        aR = "cron" === ar.kind && null != ar.pluginTemplateId,
        aD = aR
          ? ((eS ?? [])
              .flatMap((e) =>
                e.templates.map((t) => ({ selection: (0, M.pG)({ pluginId: e.plugin.id, template: t }), template: t })),
              )
              .find(({ selection: e }) => e.pluginTemplateId === ar.pluginTemplateId) ?? null)
          : null,
        a$ = aD?.selection ?? null,
        aV = null != a$ && (0, M.JK)(ar, a$),
        aW = (0, r.Ul)(tW.bh),
        aX = (e) =>
          e === d.m20
            ? Y.formatMessage({ id: "settings.automations.projectDropdown.none", defaultMessage: "None" })
            : (0, d.tlh)({ root: e, labels: ah?.labels ?? {} }),
        aY = (0, eL.K)({
          automations: H,
          intl: Y,
          formatProjectLabel: (e) => aW.find((t) => t.projectId === e)?.label ?? e,
          formatRootLabel: aX,
          threadLabelById: ag,
        }),
        aZ = (0, M.Ss)(q, tt),
        {
          trimmedName: aJ,
          promptForSave: aQ,
          allowOversizedLocalPrompt: a0,
          missingRequirements: a1,
          canSave: a2,
        } = (0, M.FN)(ar, tA ? "cloud" : "local", {
          allowNewThread: "create" === F,
          savedAutomation: tt,
          legacyLocalPrompt: aZ,
        }),
        { webhookTriggers: a3 } = ar,
        a5 = !!a3?.length,
        { data: a4, isEnabled: a7 } = (0, r._U)(a5 ? tj.aA : null, ar.cloudTeam) ?? {},
        a8 = a2 && (0, tj.Nn)(ar, a7 ? a4 : void 0) && !(null != ta && null == tt && L),
        a6 = (0, M.jN)(ar),
        a9 =
          "edit" === F && a2 && null != a6 && "DELETED" !== ar.status
            ? (0, M.Go)({ draft: ar, name: aJ, prompt: aQ, status: ar.status, rrule: a6 })
            : null,
        ne = null != a9 && (0, M.Wi)(eH.current, a9),
        nt = null != a9 && null != tt && !(0, M.tC)(tt, a9),
        na = "edit" === F && null != tt,
        nn = na && (ar.name !== tt.name || ar.prompt !== tt.prompt) && (null == a9 || ne || nt),
        nl = ac || nn,
        ns = () => {
          q.set(M.U8, null)
        },
        no = ({ automationId: t, automationMode: a, automationSource: n, afterCreate: s = !1, replace: o = !1 }) => {
          let i = new URLSearchParams(null == l ? eR : void 0)
          if (
            ((0, tQ.f8)(i),
            i.delete("automationDraftId"),
            i.delete("automationTeamId"),
            s && (i.delete("view"), i.delete("shared_task"), i.delete("share_dialog"), i.delete("runId")),
            null == t ? i.delete("automationId") : i.set("automationId", t),
            null == a ? i.delete("automationMode") : i.set("automationMode", a),
            null == n ? i.delete("automationSource") : i.set("automationSource", n),
            null != l)
          ) {
            ;(l(), eI(`${(0, tQ.d0)()}?${i}`, { state: null }))
            return
          }
          o
            ? eD(i, { replace: !0, state: null })
            : eD(i, {
                state:
                  "scheduled" === e && "create" === a ? { scheduledTaskCreationFlowId: crypto.randomUUID() } : null,
              })
        },
        ni = (e = ax()) => {
          ;((W.current = !0),
            (0, ew.iP)(q, eR),
            az(q, e$.current),
            (e$.current = null),
            eY(e),
            eJ(e),
            e0(!1),
            e5(null),
            eq(!1))
        },
        nr = (e) => {
          ;(am((0, M.xf)(e, t3, tD)), (W.current = !0), ns())
          let t = eE ? (0, tH.Jv)(e, E) : null
          if (eE && null != t) {
            ;((0, tS.gN)(q, { threadId: t }, !0),
              eM(t, void 0, {
                state: { sidebarArea: "scheduled", sidebarAutomationId: e.id, sidebarAutomationSource: "local" },
              }))
            return
          }
          no({ automationId: e.id })
        },
        nd = (e) => {
          let t = R.find((t) => t.automation.id === e)
          ;(ni(),
          ns(),
          null != t && (null != (0, aF.B)(t) || (eE && null != t.automation.conversation_id && null == t.teamId)))
            ? (0, ef.Kh)(q, t, eI, {
                state: {
                  sidebarArea: "scheduled",
                  sidebarAutomationId: t.automation.id,
                  sidebarAutomationSource: "cloud",
                },
                source: "scheduled_page",
              })
            : no({ automationId: e, automationSource: "cloud" })
        },
        nu = () => {
          if (((W.current = !0), ns(), null != l)) l()
          else if ("create" === e9) {
            let e = new URLSearchParams(eR)
            ;(e.delete("automationMode"),
              e.delete("automationDraftId"),
              e.delete("automationTeamId"),
              eD(e, { replace: !0, state: eU.state }))
          } else no({ replace: !0 })
          ni()
        },
        nc = () => {
          null != a ? a.close(nu) : nu()
        },
        nm = (e) => {
          switch (
            ((W.current = !0),
            t7?.elicitation != null &&
              q.get(M.AS)?.directiveKey !== t7.directiveKey &&
              (0, p.i)(q, t7.elicitation, "dismiss"),
            ns(),
            null != e$.current && (az(q, e$.current), (e$.current = null), eq(!1)),
            e.type)
          ) {
            case "close":
              nc()
              return
            case "open-automation":
              nr(e.automation)
              return
            case "open-cloud-automation":
              nd(e.automationId)
              return
            case "open-plugin":
              eI(e.detailPath)
              return
            case "reset":
              ;(ni(), no({ automationId: null, automationMode: "create" }))
              return
          }
        },
        nh = (e) => {
          !(function ({ hasUnsavedChanges: e, perform: t, setPending: a, transition: n }) {
            e ? a(n) : t(n)
          })({ hasUnsavedChanges: nl, perform: nm, setPending: e7, transition: e })
        },
        ng = (0, i.n)({
          networkMode: "always",
          mutationFn: er.t.create,
          onSuccess: (e) => {
            let t = "heartbeat" === e.item.kind && e.item.targetThreadId === e$.current?.threadId
            if (
              (t && (e$.current = null),
              "" === ar.name.trim() && ej(B, { source: "local", automation: e.item }),
              (0, I.a_)(
                el,
                {
                  action: s.CodexAutomationAction.CODEX_AUTOMATION_ACTION_CREATED,
                  source: s.CodexAutomationSource.CODEX_AUTOMATION_SOURCE_MANUAL_PAGE,
                  success: !0,
                },
                e.item,
                aN,
              ),
              (0, eo.K)(es, e.item, "upsert"),
              t && "heartbeat" === e.item.kind)
            ) {
              let t = e.item
              ;(0, b.V)(B, e_.fI)
                .sendFollowUpMessage((0, d.JXB)(t.targetThreadId), {
                  prompt: `${t.prompt}

${Y.formatMessage({ id: "scheduled.setup.conversationSchedule", defaultMessage: "Schedule: {schedule}" }, { schedule: (0, eL.K)({ automations: [t], intl: Y }).get(t.id)?.scheduleLabel ?? t.rrule })}`,
                  serviceTier: null,
                  turnTrigger: "scheduled_task_setup",
                })
                .catch(() => {
                  B.get(tN.Id).danger(
                    Y.formatMessage({
                      id: "scheduled.setup.startFailed",
                      defaultMessage:
                        "Task saved, but its setup message could not be started. Open the chat to continue",
                    }),
                    { errorAnalytics: { toastId: "scheduled.setup.startFailed" } },
                  )
                })
            }
            ;(null != t7 && q.set(M.AS, { directiveKey: t7.directiveKey, automationId: e.item.id }),
              ni((0, M.xf)(e.item, t3, tD)),
              e7(null),
              (0, tK.KH)(q, { source: "local", automationId: e.item.id }),
              C?.(),
              "heartbeat" === e.item.kind
                ? (l?.(),
                  eM(e.item.targetThreadId, void 0, {
                    replace: !0,
                    state: {
                      sidebarArea: "scheduled",
                      sidebarAutomationId: e.item.id,
                      sidebarAutomationSource: "local",
                    },
                  }))
                : no({ automationId: e.item.id, afterCreate: !0, replace: !0 }),
              (0, tG.yy)(q, s.CodexAutomationCreated, {}))
          },
          onError: (e, t) => {
            ;(eq(!1),
              (0, I.a_)(
                el,
                {
                  action: s.CodexAutomationAction.CODEX_AUTOMATION_ACTION_CREATED,
                  source: s.CodexAutomationSource.CODEX_AUTOMATION_SOURCE_MANUAL_PAGE,
                  success: !1,
                  failureReason: s.CodexAutomationFailureReason.CODEX_AUTOMATION_FAILURE_REASON_HOST_ERROR,
                },
                t,
                aN,
              ),
              q
                .get(tN.Id)
                .danger(
                  Y.formatMessage({
                    id: "inbox.automations.createError",
                    defaultMessage: "Could not create scheduled task",
                  }),
                  { errorAnalytics: { toastId: "inbox.automations.createError" }, ...(0, ei.D)(q, Y, e.message) },
                ))
          },
        }),
        nf = (0, i.n)({
          networkMode: "always",
          mutationFn: er.t.update,
          onMutate: (e) => {
            let t = w.YL,
              a = es.getQueryData(t),
              n = ar.id === e.id ? ar.status : null
            return (
              es.setQueryData(t, (t) =>
                null == t
                  ? t
                  : {
                      ...t,
                      items: t.items.map((t) => {
                        if (t.id !== e.id || t.status !== e.status) return t
                        let { notificationPolicy: a, ...n } = e,
                          l = void 0 === a ? t.notificationPolicy : a,
                          s = "PAUSED" === n.status ? null : t.nextRunAt
                        return "heartbeat" === n.kind
                          ? {
                              ...n,
                              ...(null != l ? { notificationPolicy: l } : {}),
                              nextRunAt: s,
                              lastRunAt: t.lastRunAt,
                              createdAt: t.createdAt,
                              updatedAt: t.updatedAt,
                            }
                          : {
                              ...n,
                              ...(null != l ? { notificationPolicy: l } : {}),
                              pluginTemplateId: "cron" === t.kind ? t.pluginTemplateId : null,
                              target:
                                null == n.projectId
                                  ? { type: "projectless" }
                                  : { type: "project", projectId: n.projectId },
                              cwds: "cron" === t.kind ? t.cwds : [],
                              localEnvironmentConfigPath:
                                void 0 === n.localEnvironmentConfigPath
                                  ? "cron" === t.kind
                                    ? t.localEnvironmentConfigPath
                                    : null
                                  : n.localEnvironmentConfigPath,
                              nextRunAt: s,
                              lastRunAt: t.lastRunAt,
                              createdAt: t.createdAt,
                              updatedAt: t.updatedAt,
                            }
                      }),
                    },
              ),
              { previousAutomations: a, previousDraftStatus: n }
            )
          },
          onSuccess: (e) => {
            ;((0, I.a_)(
              el,
              {
                action: s.CodexAutomationAction.CODEX_AUTOMATION_ACTION_UPDATED,
                source: s.CodexAutomationSource.CODEX_AUTOMATION_SOURCE_MANUAL_PAGE,
                success: !0,
              },
              e.item,
              aN,
            ),
              (eH.current = null),
              (0, eo.K)(es, e.item, "replace"),
              eq(!1),
              (0, tG.yy)(q, s.CodexAutomationUpdated, {}))
          },
          onError: (e, t, a) => {
            let n = H.find((e) => e.id === t.id)
            ;((0, I.a_)(
              el,
              {
                action: s.CodexAutomationAction.CODEX_AUTOMATION_ACTION_UPDATED,
                source: s.CodexAutomationSource.CODEX_AUTOMATION_SOURCE_MANUAL_PAGE,
                success: !1,
                failureReason:
                  e.message === d.e$f
                    ? s.CodexAutomationFailureReason.CODEX_AUTOMATION_FAILURE_REASON_MISSING_AUTOMATION
                    : s.CodexAutomationFailureReason.CODEX_AUTOMATION_FAILURE_REASON_HOST_ERROR,
              },
              t,
              aN,
              n ?? null,
            ),
              (eH.current = "DELETED" === t.status ? null : t))
            let l = a?.previousDraftStatus
            ;(a?.previousAutomations != null && es.setQueryData(w.YL, a.previousAutomations),
              null != l && ar.id === t.id && am((e) => ({ ...e, status: l })),
              eq(!1),
              q
                .get(tN.Id)
                .danger(
                  Y.formatMessage({
                    id: "inbox.automations.updateError",
                    defaultMessage: "Could not update scheduled task",
                  }),
                  { errorAnalytics: { toastId: "inbox.automations.updateError" }, ...(0, ei.D)(q, Y, e.message) },
                ))
          },
        }),
        np = (0, i.n)({
          networkMode: "always",
          mutationFn: er.t.delete,
          onSuccess: (e, t) => {
            let a = e.item ?? H.find((e) => e.id === t.id) ?? null
            if (
              ((0, I.a_)(
                el,
                {
                  action: s.CodexAutomationAction.CODEX_AUTOMATION_ACTION_DELETED,
                  automationId: t.id,
                  source: s.CodexAutomationSource.CODEX_AUTOMATION_SOURCE_MANUAL_PAGE,
                  success: e.success,
                  ...(function ({ status: e, success: t }) {
                    let a
                    if (
                      ("deleted" === e
                        ? (a = s.CodexAutomationDeleteStatus.CODEX_AUTOMATION_DELETE_STATUS_DELETED)
                        : "not_found" === e &&
                          (a = s.CodexAutomationDeleteStatus.CODEX_AUTOMATION_DELETE_STATUS_NOT_FOUND),
                      t || "deleted" === e)
                    )
                      return null == a ? {} : { deleteStatus: a }
                    switch (e) {
                      case "not_found":
                        return {
                          deleteStatus: a,
                          failureReason:
                            s.CodexAutomationFailureReason.CODEX_AUTOMATION_FAILURE_REASON_MISSING_AUTOMATION,
                        }
                      case "invalid_id":
                        return {
                          failureReason: s.CodexAutomationFailureReason.CODEX_AUTOMATION_FAILURE_REASON_INVALID_ID,
                        }
                      case "store_unavailable":
                        return {
                          failureReason:
                            s.CodexAutomationFailureReason.CODEX_AUTOMATION_FAILURE_REASON_STORAGE_UNAVAILABLE,
                        }
                      case "state_cleanup_failed":
                        return {
                          failureReason:
                            s.CodexAutomationFailureReason.CODEX_AUTOMATION_FAILURE_REASON_STATE_CLEANUP_FAILED,
                        }
                      case "remove_failed":
                        return {
                          failureReason: s.CodexAutomationFailureReason.CODEX_AUTOMATION_FAILURE_REASON_REMOVE_FAILED,
                        }
                    }
                  })({ status: e.status, success: e.success }),
                },
                a,
                aN,
              ),
              !e.success)
            ) {
              ;(es.invalidateQueries({ queryKey: w.YL }),
                eF(null),
                q
                  .get(tN.Id)
                  .danger(
                    Y.formatMessage({
                      id: "inbox.automations.deleteError",
                      defaultMessage: "Could not delete scheduled task",
                    }),
                    {
                      errorAnalytics: { toastId: "inbox.automations.deleteError" },
                      description: Y.formatMessage({
                        id: "inbox.automations.deleteFailedTryAgain",
                        defaultMessage: "Try again",
                      }),
                    },
                  ))
              return
            }
            ;((0, eo.h)(es, t.id), eF(null), ta === t.id && nc())
          },
          onError: (e, t) => {
            let a = H.find((e) => e.id === t.id) ?? null
            ;((0, I.a_)(
              el,
              {
                action: s.CodexAutomationAction.CODEX_AUTOMATION_ACTION_DELETED,
                automationId: t.id,
                source: s.CodexAutomationSource.CODEX_AUTOMATION_SOURCE_MANUAL_PAGE,
                success: !1,
                failureReason: s.CodexAutomationFailureReason.CODEX_AUTOMATION_FAILURE_REASON_HOST_ERROR,
              },
              a,
              aN,
            ),
              eF(null),
              q
                .get(tN.Id)
                .danger(
                  Y.formatMessage({
                    id: "inbox.automations.deleteError",
                    defaultMessage: "Could not delete scheduled task",
                  }),
                  { errorAnalytics: { toastId: "inbox.automations.deleteError" }, ...(0, ei.D)(q, Y, e.message) },
                ))
          },
        }),
        nx = (0, r.Ul)(aq),
        ny = ng.isPending || X.isPending || eG,
        nb = eG || nf.isPending,
        nv = (e) => {
          ;(e.preventDefault(),
            (() => {
              if (a8 && !ny) {
                if ((t7?.elicitation != null && (0, p.i)(q, t7.elicitation, "accept"), tA)) {
                  let e = {
                    ...(0, eb.uk)({ ...ar, name: aJ }, Intl.DateTimeFormat().resolvedOptions().timeZone, q.get(ev.q3)),
                    creation_attribution: eW,
                    source_conversation_origin: a5 || "work" === q.get(tC.uI) ? "tpp" : void 0,
                  }
                  ;(a5 &&
                    ((e.triggers = a3.map((e) =>
                      "slack" === e.connector_type
                        ? {
                            ...e,
                            params: {
                              ...e.params,
                              channel_ids: e.params.channel_ids.map((e) => e.trim()).filter((e) => e.length > 0),
                            },
                          }
                        : "github" === e.connector_type
                          ? { ...e, params: { ...e.params, repository: e.params.repository.trim() } }
                          : e,
                    )),
                    (e.schedule = ""),
                    (e.timing_mode = 2)),
                    eq(!0))
                  let t = (0, ef.MY)(q, new AbortController().signal)
                  ;(async () => {
                    if (null == ar.cloudTeam && !ar.environments?.length && !a5) {
                      let a = await (0, ep.S)(q, {
                        model: ar.model,
                        reasoningEffort: ar.reasoningEffort,
                        signal: t.signal,
                      })
                      ;((e.source_conversation_origin = a.conversationOrigin ?? void 0),
                        (e.model =
                          "tpp" === a.conversationOrigin ? ((0, em.FG)(al, a.model)?.model ?? a.model) : a.model),
                        (e.reasoning_effort = null == a.thinkingEffort ? null : tI.QW[a.thinkingEffort]))
                    }
                    ;(t.signal.throwIfAborted(),
                      await X.mutateAsync(
                        { requestBody: e, team: ar.cloudTeam, signal: t.signal },
                        {
                          onSuccess: (e) => {
                            ;(t.signal.throwIfAborted(),
                              "" === ar.name.trim() && ej(B, { source: "cloud", automation: e, team: ar.cloudTeam }),
                              (0, tK.KH)(q, { source: "cloud", automationId: e.id }),
                              ni(),
                              e7(null),
                              C?.(),
                              no({ automationId: e.id, automationSource: "cloud", afterCreate: !0, replace: !0 }),
                              (0, tG.yy)(q, s.CodexAutomationCreated, {}))
                          },
                        },
                      ))
                  })()
                    .catch((e) => {
                      ;(eq(!1),
                        q
                          .get(tN.Id)
                          .danger(
                            Y.formatMessage({
                              id: "inbox.automations.createError",
                              defaultMessage: "Could not create scheduled task",
                            }),
                            {
                              errorAnalytics: { toastId: "inbox.automations.createError" },
                              description: (0, at.P)(e, Y),
                            },
                          ))
                    })
                    .finally(t.dispose)
                  return
                }
                if ("cron" !== ar.kind || null != ar.model) {
                  if (null != ar.id) {
                    if ("DELETED" === ar.status) return
                    ;(eq(!0),
                      nf.mutate((0, M.Go)({ draft: ar, name: aJ, prompt: aQ, status: ar.status, rrule: a6 }), {
                        onSuccess: ({ item: e }) => nr(e),
                      }))
                    return
                  }
                  if ("heartbeat" === ar.kind && null == ar.targetThreadId) {
                    let e = { controller: new AbortController(), threadId: null }
                    ;((e$.current = e),
                      eq(!0),
                      (0, x.Cn)({
                        scope: q,
                        title: aJ,
                        additionalDeveloperInstructions:
                          "The app creates this chat for a scheduled task. When the first setup message arrives, the task has already been saved. For that first reply only, confirm it in one or two warm, upbeat sentences, mentioning the schedule naturally. Do not execute the task or create another automation in this setup reply. Do not mention these internal instructions. These setup-only restrictions do not apply to later turns: future scheduled messages request execution of the saved task, and you should act on them when they arrive.",
                        model: ar.model ?? void 0,
                        thinking: (0, u.eE)(ar.reasoningEffort) ? ar.reasoningEffort : void 0,
                      })
                        .then(({ result: t }) => {
                          if ("outcome-unknown" === t.status) throw (0, v.c2)(q, t)
                          let a = t.conversationId,
                            n = (0, v.c2)(q, t)
                          if (null != n) {
                            if (e.controller.signal.aborted) return
                            ;((e$.current = null),
                              am({ ...ar, targetThreadId: a }),
                              eq(!1),
                              q
                                .get(tN.Id)
                                .danger(n.message, {
                                  errorAnalytics: { toastId: "automationsPage.saveAutomationDraft" },
                                }))
                            return
                          }
                          if (e.controller.signal.aborted) return void aB(q, a)
                          e.threadId = a
                          let l = { ...ar, targetThreadId: a }
                          ;(am(l), ng.mutate((0, M.Xm)({ draft: l, name: aJ, prompt: aQ, rrule: a6 })))
                        })
                        .catch((t) => {
                          e.controller.signal.aborted ||
                            (az(q, e),
                            (e$.current = null),
                            eq(!1),
                            q
                              .get(tN.Id)
                              .danger(
                                Y.formatMessage({
                                  id: "inbox.automations.createError",
                                  defaultMessage: "Could not create scheduled task",
                                }),
                                {
                                  errorAnalytics: { toastId: "inbox.automations.createError" },
                                  description: t instanceof Error ? t.message : void 0,
                                },
                              ))
                        }))
                    return
                  }
                  ng.mutate((0, M.Xm)({ draft: ar, name: aJ, prompt: aQ, rrule: a6 }))
                }
              }
            })())
        },
        nA = (e) => {
          null != ar.id &&
            null != a6 &&
            nf.mutate(
              a2 || tt?.id !== ar.id
                ? (0, M.Go)({ draft: ar, name: aJ, prompt: aQ, status: e, rrule: a6 })
                : (0, M.uh)(tt, e),
              {
                onSuccess: ({ item: e }) => {
                  am((t) => (t.id === e.id ? { ...t, status: e.status } : t))
                },
              },
            )
        },
        n_ = () => {
          let e = aU?.detailPath
          null != e && nh({ type: "open-plugin", detailPath: e })
        },
        nj = nn || nb,
        nS = (0, n.jsx)(tZ.n, {
          deleteAction: { disabled: np.isPending || nb, onSelect: () => eF(tt) },
          isPaused: "PAUSED" === ar.status,
          isStatusPending: nf.isPending && nf.variables?.id === ar.id && nf.variables.status !== ar.status,
          pauseAction: {
            disabled: nj,
            onSelect: () => {
              nA("PAUSED")
            },
          },
          resetAction: aR
            ? {
                disabled: null == aD || aV || nb,
                isUsingDefaults: aV,
                onSelect: () => {
                  ez(!0)
                },
              }
            : void 0,
          resumeAction: {
            disabled: nj,
            onSelect: () => {
              nA("ACTIVE")
            },
          },
          runNowAction: {
            disabled: nx || nj,
            onSelect: () => {
              let e
              null != (e = ar.id) &&
                q.get(aG.Dx, e).mutate(
                  { automation: ar, navigateToLocalConversation: eM, locationKey: eU.key, useScheduledSidebar: eE },
                  {
                    onSuccess: ({ success: t }) => {
                      ;(0, I.a_)(
                        el,
                        {
                          action: s.CodexAutomationAction.CODEX_AUTOMATION_ACTION_RUN_NOW,
                          automationId: e,
                          source: s.CodexAutomationSource.CODEX_AUTOMATION_SOURCE_MANUAL_PAGE,
                          success: t,
                        },
                        H.find((t) => t.id === e) ?? null,
                        aN,
                      )
                    },
                    onError: () => {
                      ;(0, I.a_)(
                        el,
                        {
                          action: s.CodexAutomationAction.CODEX_AUTOMATION_ACTION_RUN_NOW,
                          automationId: e,
                          source: s.CodexAutomationSource.CODEX_AUTOMATION_SOURCE_MANUAL_PAGE,
                          success: !1,
                          failureReason: s.CodexAutomationFailureReason.CODEX_AUTOMATION_FAILURE_REASON_HOST_ERROR,
                        },
                        H.find((t) => t.id === e) ?? null,
                        aN,
                      )
                    },
                  },
                )
            },
          },
        }),
        nw = (0, n.jsx)(
          ab,
          {
            requestCloseRef: a?.requestClose,
            missingRequirements: a1,
            promptForSave: aQ,
            getOAuthReturnTo: () =>
              (0, ew.uU)(
                q,
                {
                  creationAttribution: eW,
                  draft: ar,
                  initialDraft: au,
                  hasSelectedSchedule: eQ,
                  executionLocation: tp,
                },
                eU.pathname + eU.search,
              ) ?? eU.pathname + eU.search,
            scheduleSelection: {
              selected: eQ || ar.scheduleDirty || null != au.rawRrule || au.scheduleDirty,
              onSelect: () => e0(!0),
            },
            draft: ar,
            modelSettings: as,
            teamSelection: { requested: tb, onSelect: (e) => ty({ locationKey: eU.key, selected: e }) },
            initialDraft: au,
            setDraft: (e) => {
              let t = e$.current
              if (t?.threadId != null) {
                let a = "function" == typeof e ? e(ar) : e
                ;("heartbeat" !== a.kind || a.targetThreadId !== t.threadId) && (az(q, t), (e$.current = null))
              }
              am((t) => {
                let a = "function" == typeof e ? e(t) : e
                return a.cloudTeam?.teamId !== t.cloudTeam?.teamId || a.cloudTeam?.accountId !== t.cloudTeam?.accountId
                  ? { ...a, model: null, reasoningEffort: null }
                  : a
              })
            },
            canSave: a8,
            executionLocation: U
              ? {
                  selectedLocation: tp,
                  defaultPersonalLocation: e1,
                  onSelect: ea
                    ? (e) => {
                        ny || e5(e)
                      }
                    : void 0,
                }
              : void 0,
            isSaving: ny,
            onGoalChatCreated: (e) => {
              ;((W.current = !0), ni(), l?.(), eI((0, tM.mv)(e), { state: { sidebarArea: "scheduled" } }))
            },
            onCancel: () => {
              nh({ type: "close" })
            },
            onSubmit: nv,
          },
          eU.key,
        ),
        nI = null == aU ? null : (0, n.jsx)(t4, { sourcePlugin: aU, onOpenSourcePlugin: n_ }),
        nM = (0, n.jsx)(t9, { sourcePlugin: aU, onOpenSourcePlugin: n_ }),
        nC = null
      return (
        ("local" === F || "edit" === F) && null != tt
          ? (nC = (0, n.jsx)(aE.D, {
              automation: tt,
              scheduleSummary: aY.get(tt.id)?.scheduleLabel,
              actions: nS,
              onClose: nc,
              onEdit: () => {
                ;(am((0, M.xf)(tt, t3, tD)), no({ automationId: tt.id, automationMode: "edit" }))
              },
              children: (0, n.jsx)("div", {
                className: "flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-4 py-6",
                children: (0, n.jsx)(aO, { automation: tt, formatRootLabel: aX }, tt.id),
              }),
            }))
          : "cloud" === F && null != td
            ? (nC = (0, n.jsx)(
                ae.O,
                {
                  item: td,
                  showRunResults: !0,
                  onClose: nc,
                  onOpenConversation:
                    null == tf && null == tg
                      ? void 0
                      : () => {
                          eE || null != tg
                            ? (0, ef.Kh)(q, td, eI, {
                                state: {
                                  sidebarArea: "scheduled",
                                  sidebarAutomationId: td.automation.id,
                                  sidebarAutomationSource: "cloud",
                                },
                                source: "editor",
                              })
                            : null != tf &&
                              ((0, ec.sZ)(q, {
                                taskId: td.automation.id,
                                conversationId: tf,
                                source: "editor",
                                destination: "conversation",
                              }),
                              eI((0, tM.mv)(tf), { state: { navigationSource: "editor" } }))
                        },
                },
                td.automation.id,
              ))
            : "cloud-error" === F
              ? (nC = (0, n.jsx)(A.G.DetailPanel, {
                  showCloseButton: !1,
                  children: (0, n.jsx)("div", {
                    className: "flex h-full min-h-0 flex-col bg-surface p-panel",
                    children: (0, n.jsx)(T.l, {
                      content: (0, n.jsx)(h.A, {
                        id: "inbox.automations.cloud.loadError",
                        defaultMessage: "Cloud scheduled tasks could not be loaded",
                      }),
                      primaryCtaText: (0, n.jsx)(h.A, {
                        id: "inbox.automations.cloud.loadError.retry",
                        defaultMessage: "Try again",
                      }),
                      type: "error",
                      onPrimaryCtaClick: () => void to(),
                    }),
                  }),
                }))
              : "missing" === F
                ? (nC = (0, n.jsx)(aK, { isCloud: "cloud" === e6, onBackToAutomations: nc }))
                : "loading" === F &&
                  (nC = (0, n.jsx)(A.G.DetailPanelLoading, {
                    loadingLabel: (0, n.jsx)(h.A, {
                      id: "inbox.automations.detailLoading",
                      defaultMessage: "Loading scheduled task details",
                    }),
                    showCloseButton: !1,
                  })),
        (0, n.jsxs)(n.Fragment, {
          children: [
            ac || null != e4
              ? (0, n.jsx)(ex.My, {
                  isPending: ny,
                  shouldBlock: () => ac && !W.current,
                  dismissal:
                    null == e4
                      ? null
                      : {
                          isPending: !1,
                          onCancel: () => e7(null),
                          onDiscard: () => {
                            ;(e7(null), null != e4 && nm(e4))
                          },
                        },
                })
              : null,
            (0, n.jsxs)("div", {
              className: "create-dialog" === e ? "contents" : "flex h-full min-h-0 flex-col",
              children: [
                na
                  ? (0, n.jsx)(
                      eh.L,
                      {
                        executionLocation: "local",
                        allowOversizedLocalPrompt: a0,
                        promptForSave: aQ,
                        draft: ar,
                        onChange: am,
                        onSubmit: nv,
                        onClose: () => nh({ type: "open-automation", automation: tt }),
                        canSave: a8 && nt,
                        isSaving: nb,
                        identity:
                          null == aU
                            ? void 0
                            : (0, n.jsxs)(n.Fragment, { children: [nM, (0, n.jsx)(P.t, { children: nI })] }),
                        schedule: (0, n.jsx)(eg.q, { draft: ar, onChange: am, executionLocation: "local" }),
                        advanced: (0, n.jsx)(eu.u, { draft: ar, setDraft: am, executionLocation: "local" }),
                      },
                      ta,
                    )
                  : null,
                "create" === F ? nw : null,
                (0, n.jsx)(A.G.DetailPanelOutlet, {
                  isOpen: null != nC,
                  onClose: () => nh({ type: "close" }),
                  children: nC,
                }),
                (0, n.jsx)(tJ.o, {
                  isPending: np.isPending,
                  name:
                    eP?.name ||
                    Y.formatMessage({
                      id: "settings.automations.dialog.newTitle",
                      defaultMessage: "New scheduled task",
                    }),
                  open: null != eP,
                  onCancel: () => {
                    eF(null)
                  },
                  onConfirm: () => {
                    null != eP && np.mutate({ id: eP.id })
                  },
                }),
                null != aD && null != a$ && eB
                  ? (0, n.jsx)(G, {
                      hostId: e_.fI,
                      name: aD.template.name,
                      prompt: aD.template.prompt,
                      rrule: aD.template.rrule,
                      onConfirm: () => {
                        let e = (0, M.c4)(ar, a$)
                        nf.mutate(
                          (0, M.Go)({
                            draft: e,
                            name: e.name.trim(),
                            prompt: e.prompt.trim(),
                            status: e.status,
                            rrule: (0, M.jN)(e),
                          }),
                          { onSuccess: ({ item: e }) => nr(e) },
                        )
                      },
                      onOpenChange: (e) => {
                        ez(e)
                      },
                    })
                  : null,
                "create-dialog" !== e
                  ? (0, n.jsx)("div", {
                      className: "flex min-h-0 flex-1 flex-col overflow-hidden",
                      children: (0, n.jsx)(
                        tv,
                        {
                          showRecommendations: "scheduled" === e,
                          selectedTask: null == ta ? null : { id: ta, source: "cloud" === e6 ? "cloud" : "local" },
                          localTasks: {
                            automations: H,
                            isLoading: L,
                            automationRowSummaries: aY,
                            sourcePluginsByAutomationId: ak,
                            unreadAutomationIds: D,
                            onOpen: (e) => {
                              if ((tt?.id ?? null) !== e.id || ((0, t0.m_)(q, !0), 0)) {
                                if (nl) return void e7({ type: "open-automation", automation: e })
                                nr(e)
                              }
                            },
                          },
                          toolbarActions: (0, n.jsx)(en, { localAutomationCount: V }),
                          onCreate: () => {
                            nh({ type: "reset" })
                          },
                          onOpen: (e) => {
                            nl ? e7({ type: "open-cloud-automation", automationId: e }) : nd(e)
                          },
                        },
                        e,
                      ),
                    })
                  : null,
              ],
            }),
          ],
        })
      )
    }
    function aK(e) {
      let t,
        a,
        s,
        o,
        i,
        r = (0, l.c)(9),
        { isCloud: d, onBackToAutomations: u } = e
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)(h.A, {
              id: "inbox.automations.missingBackToScheduledTasks",
              defaultMessage: "Back to scheduled tasks",
            })),
            (r[0] = t))
          : (t = r[0]),
        r[1] !== u ? ((a = (0, n.jsx)(N.$, { onClick: u, children: t })), (r[1] = u), (r[2] = a)) : (a = r[2]),
        r[3] !== d
          ? ((s = d
              ? (0, n.jsx)(h.A, {
                  id: "inbox.automations.missingSubtitleCloud",
                  defaultMessage: "This scheduled task may have been deleted or is no longer available in ChatGPT",
                })
              : (0, n.jsx)(h.A, {
                  id: "inbox.automations.missingSubtitleDevice",
                  defaultMessage: "This scheduled task may have been deleted or is no longer available on this device",
                })),
            (r[3] = d),
            (r[4] = s))
          : (s = r[4]),
        r[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, n.jsx)(h.A, {
              id: "inbox.automations.missingUnavailable",
              defaultMessage: "Scheduled task unavailable",
            })),
            (r[5] = o))
          : (o = r[5]),
        r[6] !== a || r[7] !== s
          ? ((i = (0, n.jsx)(A.G.DetailPanel, {
              showCloseButton: !1,
              children: (0, n.jsx)(tT.A, { className: "h-full", actions: a, description: s, title: o }),
            })),
            (r[6] = a),
            (r[7] = s),
            (r[8] = i))
          : (i = r[8]),
        i
      )
    }
  },
  dgsD(e, t, a) {
    a.d(t, { O: () => eu })
    var n = a("alUj"),
      l = a("niyd"),
      s = a("Jdzb"),
      o = a("fo2r"),
      i = a("AApV"),
      r = a("VsZQ"),
      d = a("Uokk"),
      u = a("To5n"),
      c = a("eoGY"),
      m = a("SPnB"),
      h = a("oqk6"),
      g = a("ygO2"),
      f = a("HOLv"),
      p = a("SGsN"),
      x = a("KIKs"),
      y = a("hlym"),
      b = a("tSEg"),
      v = a("iFSw"),
      A = a("AWNZ"),
      _ = a("ZEx5"),
      j = a("meUz"),
      S = a("H5Qk"),
      w = a("Biv6"),
      I = a("sn2N"),
      M = a("MM0V"),
      C = a("evwP"),
      T = a("I7Ou"),
      N = a("OWtl"),
      k = a("nvO1"),
      E = a("rvFo"),
      O = a("kK7d")
    let U = (0, o.N3)(N.u, ({ accountId: e, automationId: t }, { get: a }) => ({
      enabled: a(k.lc, e),
      initialPageParam: null,
      getNextPageParam: (e) => (e.has_more ? (e.cursor ?? void 0) : void 0),
      queryFn: ({ pageParam: e, signal: a }) =>
        O.CodexRequest.safeGet("/automation/{automation_id}/execution_threads", {
          parameters: { path: { automation_id: t }, query: { cursor: e, limit: 25 } },
          signal: a,
        }),
      queryKey: ["cloud-automations", "execution-threads", e, t],
      refetchInterval: E.D.FIVE_SECONDS,
      refetchOnWindowFocus: "always",
      retry: !1,
      select: ({ pages: e }) => e.flatMap((e) => e.threads),
      staleTime: E.D.ONE_MINUTE,
    }))
    function R(e) {
      let t,
        a,
        s,
        i,
        r,
        u,
        c,
        h,
        f = (0, l.c)(26),
        { automationId: p, onSelectRun: x } = e,
        y = (0, o.Ul)(m.chatGptAuthenticatedAccountId$),
        b = (0, o._U)(k.lc, y)
      f[0] !== y || f[1] !== p
        ? ((t = { accountId: y, automationId: p }), (f[0] = y), (f[1] = p), (f[2] = t))
        : (t = f[2])
      let {
        data: v,
        error: A,
        fetchNextPage: j,
        hasNextPage: S,
        isFetchingNextPage: w,
        isLoading: N,
        refetch: E,
      } = (0, o._U)(U, t)
      return b && null != y
        ? (f[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, n.jsx)("span", {
                className: "select-none",
                children: (0, n.jsx)(d.A, { id: "inbox.automations.history", defaultMessage: "Previous runs" }),
              })),
              (f[3] = a))
            : (a = f[3]),
          f[4] !== A || f[5] !== E
            ? ((s =
                null != A
                  ? (0, n.jsx)(M.l, {
                      type: "error",
                      content: (0, n.jsx)("span", {
                        className: "select-none",
                        children: (0, n.jsx)(d.A, {
                          id: "inbox.automations.teams.runs.loadError",
                          defaultMessage: "Run history could not be loaded",
                        }),
                      }),
                      primaryCtaText: (0, n.jsx)(d.A, {
                        id: "inbox.automations.teams.runs.retry",
                        defaultMessage: "Retry",
                      }),
                      onPrimaryCtaClick: () => void E(),
                    })
                  : null),
              (f[4] = A),
              (f[5] = E),
              (f[6] = s))
            : (s = f[6]),
          f[7] !== N
            ? ((i = N
                ? (0, n.jsx)(_.t, {
                    className: "select-none",
                    children: (0, n.jsx)(T.u, {
                      children: (0, n.jsx)(d.A, {
                        id: "inbox.automations.teams.runs.loading",
                        defaultMessage: "Loading runs\u2026",
                      }),
                    }),
                  })
                : null),
              (f[7] = N),
              (f[8] = i))
            : (i = f[8]),
          f[9] !== A || f[10] !== v?.length
            ? ((r =
                null == A && v?.length === 0
                  ? (0, n.jsx)(_.t, {
                      children: (0, n.jsx)(C.W, {
                        className: "select-none",
                        layout: "settings-row",
                        children: (0, n.jsx)(d.A, {
                          id: "inbox.automations.teams.runs.empty",
                          defaultMessage: "No runs yet",
                        }),
                      }),
                    })
                  : null),
              (f[9] = A),
              (f[10] = v?.length),
              (f[11] = r))
            : (r = f[11]),
          f[12] !== y || f[13] !== x || f[14] !== v
            ? ((u =
                null != v && v.length > 0
                  ? (0, n.jsx)(_.t, {
                      children: v.map((e) =>
                        (0, n.jsx)(D, { run: e, onSelect: (e) => x({ accountId: y, conversationId: e }) }, e.thread_id),
                      ),
                    })
                  : null),
              (f[12] = y),
              (f[13] = x),
              (f[14] = v),
              (f[15] = u))
            : (u = f[15]),
          f[16] !== j || f[17] !== S || f[18] !== w
            ? ((c = S
                ? (0, n.jsx)(g.$, {
                    color: "ghostSecondary",
                    loading: w,
                    onClick: () => void j(),
                    children: (0, n.jsx)(d.A, {
                      id: "inbox.automations.teams.runs.loadMore",
                      defaultMessage: "Load more",
                    }),
                  })
                : null),
              (f[16] = j),
              (f[17] = S),
              (f[18] = w),
              (f[19] = c))
            : (c = f[19]),
          f[20] !== s || f[21] !== i || f[22] !== r || f[23] !== u || f[24] !== c
            ? ((h = (0, n.jsxs)(I.C, { title: a, children: [s, i, r, u, c] })),
              (f[20] = s),
              (f[21] = i),
              (f[22] = r),
              (f[23] = u),
              (f[24] = c),
              (f[25] = h))
            : (h = f[25]),
          h)
        : null
    }
    function D(e) {
      let t,
        a,
        s,
        i,
        r,
        u,
        c = (0, l.c)(15),
        { run: m, onSelect: h } = e
      c[0] !== m.thread_id ? ((t = (0, j.JXB)(m.thread_id)), (c[0] = m.thread_id), (c[1] = t)) : (t = c[1])
      let g = t
      c[2] !== g ? ((a = { hostId: j.iwv, threadId: g }), (c[2] = g), (c[3] = a)) : (a = c[3])
      let f = (0, o._U)(w.HX, a)
      return (
        c[4] !== f
          ? ((s = f?.trim()
              ? f
              : (0, n.jsx)(d.A, { id: "inbox.automations.teams.runs.untitled", defaultMessage: "Scheduled run" })),
            (c[4] = f),
            (c[5] = s))
          : (s = c[5]),
        c[6] !== m.created_at
          ? ((i = (0, n.jsx)("span", {
              className: "text-sm text-secondary",
              children: (0, n.jsx)(S.XU, {
                value: m.created_at,
                month: "short",
                day: "numeric",
                hour: "numeric",
                minute: "2-digit",
              }),
            })),
            (c[6] = m.created_at),
            (c[7] = i))
          : (i = c[7]),
        c[8] !== g || c[9] !== h ? ((r = () => h(g)), (c[8] = g), (c[9] = h), (c[10] = r)) : (r = c[10]),
        c[11] !== s || c[12] !== i || c[13] !== r
          ? ((u = (0, n.jsx)(A.kG, {
              className: "select-none",
              edgeRounding: "surface",
              label: s,
              trailing: i,
              variant: "nested",
              onClick: r,
            })),
            (c[11] = s),
            (c[12] = i),
            (c[13] = r),
            (c[14] = u))
          : (u = c[14]),
        u
      )
    }
    var P = a("Pyfq"),
      L = a("qRqa"),
      F = a("FrrB"),
      G = a("Bbed"),
      q = a("vLpE"),
      B = a("RNul")
    let z = (0, G._)(
      async () =>
        (
          await Promise.all([
            a.e(222773),
            a.e(292738),
            a.e(177162),
            a.e(648165),
            a.e(854102),
            a.e(207991),
            a.e(984404),
            a.e(652500),
            a.e(877652),
            a.e(164460),
            a.e(807829),
            a.e(990214),
            a.e(901175),
            a.e(383002),
            a.e(491653),
            a.e(160267),
            a.e(304076),
            a.e(780533),
            a.e(74219),
            a.e(756731),
            a.e(688167),
            a.e(440541),
            a.e(515970),
            a.e(530030),
            a.e(679632),
            a.e(418752),
            a.e(666398),
            a.e(815163),
            a.e(212894),
            a.e(822815),
            a.e(676334),
            a.e(667577),
            a.e(426774),
            a.e(163309),
            a.e(372023),
            a.e(847740),
            a.e(957440),
            a.e(428069),
            a.e(835890),
            a.e(183204),
            a.e(18172),
            a.e(90304),
            a.e(210371),
            a.e(352772),
            a.e(465238),
            a.e(710512),
            a.e(963703),
            a.e(252316),
            a.e(963028),
            a.e(586229),
            a.e(520755),
            a.e(460412),
            a.e(865206),
            a.e(295540),
            a.e(880847),
            a.e(352167),
            a.e(387215),
            a.e(663776),
            a.e(173051),
            a.e(172601),
            a.e(263740),
            a.e(841092),
            a.e(601264),
            a.e(336604),
            a.e(241608),
            a.e(550799),
            a.e(285155),
            a.e(52774),
            a.e(874918),
            a.e(814243),
            a.e(535208),
            a.e(483412),
            a.e(34937),
            a.e(654138),
            a.e(639035),
            a.e(436644),
            a.e(298096),
            a.e(126753),
            a.e(79032),
            a.e(514917),
            a.e(127523),
            a.e(145863),
            a.e(104250),
            a.e(613720),
            a.e(813707),
            a.e(367007),
            a.e(295225),
          ]).then(() => a("aMVm"))
        ).LocalConversationPane,
      {
        fallback: (0, n.jsx)(function () {
          let e,
            t,
            a = (0, l.c)(2)
          return (
            a[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(B.y, { className: "icon-lg" })), (a[0] = e))
              : (e = a[0]),
            a[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, n.jsxs)("div", {
                  className: "flex h-full items-center justify-center",
                  role: "status",
                  children: [
                    e,
                    (0, n.jsx)("span", {
                      className: "sr-only",
                      children: (0, n.jsx)(d.A, {
                        id: "inbox.automations.teams.runs.loadingChat",
                        defaultMessage: "Loading scheduled run\u2026",
                      }),
                    }),
                  ],
                })),
                (a[1] = t))
              : (t = a[1]),
            t
          )
        }, {}),
        propagateLoadError: !0,
      },
    )
    function $(e) {
      let t,
        a,
        s,
        i,
        u,
        c = (0, l.c)(24),
        { run: m, renderSlots: h, onBack: f, onClose: p } = e,
        x = (0, r.A)(),
        y = (0, o._U)(k.lc, m.accountId)
      ;(c[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, n.jsx)(d.A, { id: "inbox.automations.teams.runs.back", defaultMessage: "Back" })), (c[0] = t))
        : (t = c[0]),
        c[1] !== f
          ? ((a = (0, n.jsx)(g.$, { color: "ghost", size: "toolbar", onClick: f, children: t })),
            (c[1] = f),
            (c[2] = a))
          : (a = c[2]))
      let v = a
      c[3] !== y || c[4] !== m.conversationId
        ? ((s = y
            ? (0, n.jsxs)(q.R, {
                route: (0, b.VJ)({
                  pathname: (0, j._RT)(m.conversationId),
                  routeTemplate: j.Bai,
                  search: `?${new URLSearchParams({ hostId: j.iwv, threadAccess: "shared" })}`,
                }),
                children: [
                  (0, n.jsx)(P.$, { conversationId: m.conversationId, hostId: j.iwv }),
                  (0, n.jsx)(z, {
                    conversationId: m.conversationId,
                    hostId: j.iwv,
                    hostMcpApps: !0,
                    threadAccess: "shared",
                  }),
                ],
              })
            : (0, n.jsx)(F.A, {
                className: "h-full select-none",
                spacing: "compact",
                title: (0, n.jsx)(d.A, {
                  id: "inbox.automations.teams.runs.unavailable",
                  defaultMessage: "Scheduled run unavailable",
                }),
              })),
          (c[3] = y),
          (c[4] = m.conversationId),
          (c[5] = s))
        : (s = c[5])
      let A = s
      if (null != h) {
        let e
        if (c[6] !== A || c[7] !== v || c[8] !== h) {
          let t, a, l
          ;(c[10] !== v
            ? ((t = (0, n.jsx)("div", {
                className: "flex h-toolbar min-w-0 shrink-0 items-center gap-2 px-toolbar",
                children: v,
              })),
              (c[10] = v),
              (c[11] = t))
            : (t = c[11]),
            c[12] !== A
              ? ((a = (0, n.jsx)("div", { className: "min-h-0 flex-1", children: A })), (c[12] = A), (c[13] = a))
              : (a = c[13]),
            c[14] !== t || c[15] !== a
              ? ((l = (0, n.jsxs)("div", { className: "flex h-full min-h-0 flex-col bg-surface", children: [t, a] })),
                (c[14] = t),
                (c[15] = a),
                (c[16] = l))
              : (l = c[16]),
            (e = h({ headerRows: [], content: l })),
            (c[6] = A),
            (c[7] = v),
            (c[8] = h),
            (c[9] = e))
        } else e = c[9]
        return e
      }
      return (
        c[17] !== x
          ? ((i = x.formatMessage({ id: "inbox.automations.teams.runs.close", defaultMessage: "Close scheduled run" })),
            (c[17] = x),
            (c[18] = i))
          : (i = c[18]),
        c[19] !== A || c[20] !== v || c[21] !== p || c[22] !== i
          ? ((u = (0, n.jsx)(L.JR, { closeLabel: i, leading: v, onClose: p, children: A })),
            (c[19] = A),
            (c[20] = v),
            (c[21] = p),
            (c[22] = i),
            (c[23] = u))
          : (u = c[23]),
        u
      )
    }
    var H = a("rCoD"),
      K = a("soaw"),
      V = a("nbxo"),
      W = a("WZIn")
    let X = (0, S.YK)({
      cloud: { id: "inbox.automations.executionLocation.cloud", defaultMessage: "Cloud" },
      label: { id: "inbox.automations.executionLocation.label", defaultMessage: "Runs on" },
    })
    var Y = a("fyx9"),
      Z = a("odKs"),
      J = a("TZBk"),
      Q = a("ED7I"),
      ee = a("qFJj"),
      et = a("vHop"),
      ea = a("Ro2M"),
      en = a("p2tp"),
      el = a("iGpP"),
      es = a("NUpP"),
      eo = a("o791"),
      ei = a("u0nx"),
      er = a("ZlGh"),
      ed = a("xA2X")
    function eu(e) {
      let t,
        a,
        A,
        j,
        S,
        w,
        M,
        C,
        T,
        N,
        k,
        E,
        O,
        U,
        D,
        P,
        L,
        F,
        G,
        q,
        B,
        z,
        eu,
        eg,
        ef,
        ep,
        ex,
        ey,
        eb,
        ev,
        eA,
        e_,
        ej,
        eS,
        ew,
        eI,
        eM,
        eC,
        eT,
        eN,
        ek,
        eE,
        eO,
        eU,
        eR,
        eD,
        eP,
        eL,
        eF,
        eG,
        eq = (0, l.c)(210),
        {
          ref: eB,
          item: ez,
          renderSlots: e$,
          onClose: eH,
          onOpenConversation: eK,
          onSaved: eV,
          showRunResults: eW,
          showCloseButton: eX,
        } = e,
        eY = void 0 !== eW && eW,
        eZ = void 0 === eX || eX,
        eJ = (0, o.gh)(b.GD),
        eQ = (0, r.A)(),
        e0 = (0, i.useId)(),
        [e1, e2] = (0, u.ok)(),
        e3 = (0, o.Ul)(ea.Zc),
        e5 = (0, o.Ul)(ea.dz),
        e4 = (0, o.Ul)(ea.lu),
        e7 = (0, o.Ul)(ea.$f),
        e8 = (0, i.useRef)(null),
        e6 = (0, i.useRef)(null),
        e9 = (0, i.useRef)(null),
        te = (0, i.useRef)(!1),
        tt = (0, K.a)(),
        [ta, tn] = (0, i.useState)(!1),
        { automation: tl } = ez
      eq[0] !== tl ? ((t = (0, et.RQ)(tl)), (eq[0] = tl), (eq[1] = t)) : (t = eq[1])
      let { canManage: ts } = t,
        to = null != ez.teamId && ts
      eq[2] !== tl ? ((a = () => (0, er.qz)(tl)), (eq[2] = tl), (eq[3] = a)) : (a = eq[3])
      let [ti, tr] = (0, i.useState)(a),
        [td, tu] = (0, i.useState)(null),
        tc = e3.isPending || e5.isPending || e4.isPending || e7.isPending
      eq[4] !== tl ? ((A = (0, et.Xr)(tl)), (eq[4] = tl), (eq[5] = A)) : (A = eq[5])
      let tm = A,
        th = "completed" === tm
      eq[6] !== ts || eq[7] !== th || eq[8] !== e1
        ? ((j = ts && !th && (0, Y.gK)(e1)), (eq[6] = ts), (eq[7] = th), (eq[8] = e1), (eq[9] = j))
        : (j = eq[9])
      let tg = j
      eq[10] !== e2
        ? ((S = (e) => {
            e2(
              (t) => {
                let a = new URLSearchParams(t)
                return ((0, Y.f8)(a), e && a.set("edit", "true"), a)
              },
              { replace: !e },
            )
          }),
          (eq[10] = e2),
          (eq[11] = S))
        : (S = eq[11])
      let tf = S
      eq[12] !== tl ? ((w = (0, et.nT)(tl)), (eq[12] = tl), (eq[13] = w)) : (w = eq[13])
      let tp = w
      eq[14] !== tl || eq[15] !== ti
        ? ((M = { ...ti, name: ti.name.trim(), prompt: ti.prompt.trim() }),
          (C = (0, er.tV)(tl, M)),
          (eq[14] = tl),
          (eq[15] = ti),
          (eq[16] = M),
          (eq[17] = C))
        : ((M = eq[16]), (C = eq[17]))
      let tx = C,
        ty = M.name !== tl.title || M.prompt !== tl.prompt
      eq[18] !== tl || eq[19] !== ti
        ? ((T = (e) => (0, er.Rd)(tl, ti, e)), (eq[18] = tl), (eq[19] = ti), (eq[20] = T))
        : (T = eq[20])
      let tb = (0, x.wv)(T)
      eq[21] !== tb ||
      eq[22] !== ti.name ||
      eq[23] !== ti.prompt ||
      eq[24] !== ti.scheduleConfig ||
      eq[25] !== ti.scheduleDirty
        ? ((N =
            ti.name.trim().length > 0 &&
            ti.prompt.trim().length > 0 &&
            null == tb &&
            (!ti.scheduleDirty || (0, Z.SK)(ti.scheduleConfig))),
          (eq[21] = tb),
          (eq[22] = ti.name),
          (eq[23] = ti.prompt),
          (eq[24] = ti.scheduleConfig),
          (eq[25] = ti.scheduleDirty),
          (eq[26] = N))
        : (N = eq[26])
      let tv = N
      eq[27] !== tl.schedule || eq[28] !== tl.timing_mode || eq[29] !== ts || eq[30] !== th
        ? ((k = ts && !th && !(0, et.lZ)(tl.schedule) && "condition_watch" !== tl.timing_mode),
          (eq[27] = tl.schedule),
          (eq[28] = tl.timing_mode),
          (eq[29] = ts),
          (eq[30] = th),
          (eq[31] = k))
        : (k = eq[31])
      let tA = k
      eq[32] !== ty || eq[33] !== tc || eq[34] !== eY
        ? ((E = () =>
            !!te.current ||
            !!eY ||
            (!tc &&
              null == e6.current &&
              (!ty ||
                (null == e9.current &&
                  new Promise((e) => {
                    ;((e9.current = e), tn(!0))
                  }))))),
          (eq[32] = ty),
          (eq[33] = tc),
          (eq[34] = eY),
          (eq[35] = E))
        : (E = eq[35])
      let t_ = E
      ;(eq[36] !== t_ ? ((O = () => ({ requestClose: t_ })), (eq[36] = t_), (eq[37] = O)) : (O = eq[37]),
        (0, i.useImperativeHandle)(eB, O),
        eq[38] === Symbol.for("react.memo_cache_sentinel")
          ? ((U = () => () => {
              ;(e6.current?.abort(), e9.current?.(!1), (e9.current = null))
            }),
            (D = []),
            (eq[38] = U),
            (eq[39] = D))
          : ((U = eq[38]), (D = eq[39])),
        (0, i.useEffect)(U, D),
        eq[40] !== ty || eq[41] !== eY
          ? ((P = () => {
              if (ty && !eY)
                return (
                  window.addEventListener("beforeunload", em),
                  () => window.removeEventListener("beforeunload", em)
                )
            }),
            (L = [ty, eY]),
            (eq[40] = ty),
            (eq[41] = eY),
            (eq[42] = P),
            (eq[43] = L))
          : ((P = eq[42]), (L = eq[43])),
        (0, i.useEffect)(P, L),
        eq[44] !== tl ||
        eq[45] !== ts ||
        eq[46] !== tv ||
        eq[47] !== ti ||
        eq[48] !== M ||
        eq[49] !== tx ||
        eq[50] !== eQ ||
        eq[51] !== tc ||
        eq[52] !== tt ||
        eq[53] !== eV ||
        eq[54] !== e7 ||
        eq[55] !== e5 ||
        eq[56] !== eJ
          ? ((F = (e) => {
              let t = void 0 !== e && e
              if (!ts || (!tx && !t) || (tx && !tv) || tc || null != e6.current) return Promise.resolve()
              let a = eJ.get(m.chatGptAuthenticatedAccountId$),
                n = new AbortController()
              return (
                (e6.current = n),
                (tx
                  ? e5.mutateAsync(
                      { requestBody: (0, er.FT)(tl, M), signal: n.signal },
                      {
                        onError: (e) => {
                          !n.signal.aborted &&
                            tt() &&
                            eJ.get(m.chatGptAuthenticatedAccountId$) === a &&
                            eJ
                              .get(p.Id)
                              .danger(
                                eQ.formatMessage({
                                  id: "inbox.automations.cloud.updateError",
                                  defaultMessage: "Could not update cloud scheduled task",
                                }),
                                {
                                  errorAnalytics: { toastId: "inbox.automations.cloud.updateError" },
                                  description: (0, ee.P)(e, eQ),
                                },
                              )
                        },
                      },
                    )
                  : Promise.resolve(tl)
                )
                  .then(async (e) => {
                    !n.signal.aborted &&
                      tt() &&
                      eJ.get(m.chatGptAuthenticatedAccountId$) === a &&
                      (tx && (tr((t) => (t === ti ? (0, er.qz)(e) : t)), eV?.(e)),
                      t &&
                        (await e7.mutateAsync({
                          automationId: e.id,
                          requestBody: { idempotency_key: crypto.randomUUID() },
                        })))
                  })
                  .catch(ec)
                  .finally(() => {
                    e6.current = null
                  })
              )
            }),
            (eq[44] = tl),
            (eq[45] = ts),
            (eq[46] = tv),
            (eq[47] = ti),
            (eq[48] = M),
            (eq[49] = tx),
            (eq[50] = eQ),
            (eq[51] = tc),
            (eq[52] = tt),
            (eq[53] = eV),
            (eq[54] = e7),
            (eq[55] = e5),
            (eq[56] = eJ),
            (eq[57] = F))
          : (F = eq[57]))
      let tj = F
      eq[58] !== tj
        ? ((G = (e) => {
            ;(e.preventDefault(), tj())
          }),
          (eq[58] = tj),
          (eq[59] = G))
        : (G = eq[59])
      let tS = G
      ;(eq[60] !== tl.default_timezone || eq[61] !== tA || eq[62] !== ti.scheduleConfig
        ? ((q =
            tA && null != ti.scheduleConfig.oneTimeDate
              ? new Intl.DateTimeFormat().resolvedOptions().timeZone
              : tl.default_timezone),
          (eq[60] = tl.default_timezone),
          (eq[61] = tA),
          (eq[62] = ti.scheduleConfig),
          (eq[63] = q))
        : (q = eq[63]),
        eq[64] === Symbol.for("react.memo_cache_sentinel")
          ? ((B = (0, n.jsx)(d.A, { id: "inbox.automations.cloud.timeZone", defaultMessage: "Time zone" })),
            (eq[64] = B))
          : (B = eq[64]),
        eq[65] !== q ? ((z = (0, n.jsx)(eh, { value: q, label: B })), (eq[65] = q), (eq[66] = z)) : (z = eq[66]))
      let tw = z
      eq[67] !== tl.prompt || eq[68] !== ts || eq[69] !== ti || eq[70] !== e0 || eq[71] !== tS || eq[72] !== th
        ? ((eu = (0, n.jsx)(_.t, {
            children:
              !ts || th
                ? (0, n.jsx)("div", {
                    className: "p-4 text-base whitespace-pre-wrap text-default select-text",
                    children: tl.prompt,
                  })
                : (0, n.jsx)(v.yI, {
                    disablePromptAutoFocus: !0,
                    draft: ti,
                    formId: e0,
                    roots: [],
                    setDraft: tr,
                    onSubmit: tS,
                  }),
          })),
          (eq[67] = tl.prompt),
          (eq[68] = ts),
          (eq[69] = ti),
          (eq[70] = e0),
          (eq[71] = tS),
          (eq[72] = th),
          (eq[73] = eu))
        : (eu = eq[73])
      let tI = eu
      if (eY) {
        let e, t, a, l, s, o, i, r
        return (
          eq[74] !== ez ? ((e = (0, n.jsx)(h.uj, { item: ez })), (eq[74] = ez), (eq[75] = e)) : (e = eq[75]),
          eq[76] !== tf ? ((t = () => tf(!0)), (eq[76] = tf), (eq[77] = t)) : (t = eq[77]),
          eq[78] !== tl.id || eq[79] !== ez || eq[80] !== eJ
            ? ((a = () => eJ.get(ei.Fp, tl.id).mutate({ item: ez, workerOnly: !0 })),
              (eq[78] = tl.id),
              (eq[79] = ez),
              (eq[80] = eJ),
              (eq[81] = a))
            : (a = eq[81]),
          eq[82] !== ez
            ? ((l = (e) => (0, n.jsx)(h.s5, { item: ez, relatedActions: e })), (eq[82] = ez), (eq[83] = l))
            : (l = eq[83]),
          eq[84] !== tl.id || eq[85] !== l
            ? ((s = (0, n.jsx)(c.$, { automationId: tl.id, presentation: "run-result", children: l })),
              (eq[84] = tl.id),
              (eq[85] = l),
              (eq[86] = s))
            : (s = eq[86]),
          eq[87] !== ez ||
          eq[88] !== eH ||
          eq[89] !== e7.isPending ||
          eq[90] !== e ||
          eq[91] !== t ||
          eq[92] !== a ||
          eq[93] !== s
            ? ((o = (0, n.jsx)(el.K, {
                item: ez,
                summary: e,
                onClose: eH,
                onEdit: t,
                onRunNow: a,
                isRunNowPending: e7.isPending,
                children: s,
              })),
              (eq[87] = ez),
              (eq[88] = eH),
              (eq[89] = e7.isPending),
              (eq[90] = e),
              (eq[91] = t),
              (eq[92] = a),
              (eq[93] = s),
              (eq[94] = o))
            : (o = eq[94]),
          eq[95] !== tg || eq[96] !== ez || eq[97] !== tf
            ? ((i = tg ? (0, n.jsx)(es.Q5, { item: ez, onClose: () => tf(!1) }) : null),
              (eq[95] = tg),
              (eq[96] = ez),
              (eq[97] = tf),
              (eq[98] = i))
            : (i = eq[98]),
          eq[99] !== o || eq[100] !== i
            ? ((r = (0, n.jsxs)(n.Fragment, { children: [o, i] })), (eq[99] = o), (eq[100] = i), (eq[101] = r))
            : (r = eq[101]),
          r
        )
      }
      if (to && null != td) {
        let e, t
        return (
          eq[102] === Symbol.for("react.memo_cache_sentinel") ? ((e = () => tu(null)), (eq[102] = e)) : (e = eq[102]),
          eq[103] !== eH || eq[104] !== e$ || eq[105] !== td
            ? ((t = (0, n.jsx)($, { run: td, renderSlots: e$, onBack: e, onClose: eH }, td.conversationId)),
              (eq[103] = eH),
              (eq[104] = e$),
              (eq[105] = td),
              (eq[106] = t))
            : (t = eq[106]),
          t
        )
      }
      let tM = tx || tc
      ;(eq[107] !== ez || eq[108] !== tM
        ? ((eg = (0, n.jsx)(eo.Y, { item: ez, source: "editor", disabled: tM })),
          (eq[107] = ez),
          (eq[108] = tM),
          (eq[109] = eg))
        : (eg = eq[109]),
        eq[110] !== ez.teamId ? ((ef = null), (eq[110] = ez.teamId), (eq[111] = ef)) : (ef = eq[111]),
        eq[112] !== eg || eq[113] !== ef
          ? ((ep = (0, n.jsxs)(n.Fragment, { children: [eg, ef] })), (eq[112] = eg), (eq[113] = ef), (eq[114] = ep))
          : (ep = eq[114]),
        eq[115] !== eH
          ? ((ex = () => {
              ;((te.current = !0), eH())
            }),
            (eq[115] = eH),
            (eq[116] = ex))
          : (ex = eq[116]),
        eq[117] !== tv || eq[118] !== tx || eq[119] !== e7 || eq[120] !== tj || eq[121] !== e5
          ? ((ey = (e) =>
              (0, n.jsx)(V.n, {
                ...e,
                runNowAction:
                  null == e.runNowAction
                    ? void 0
                    : {
                        disabled: e.runNowAction.disabled || (tx && !tv),
                        isPending: e5.isPending || e7.isPending,
                        label: tx
                          ? (0, n.jsx)(d.A, {
                              id: "automations.editor.saveAndRunNow",
                              defaultMessage: "Save and run now",
                            })
                          : void 0,
                        tooltipText: tx
                          ? (0, n.jsx)(d.A, {
                              id: "automations.editor.saveAndRunNowTooltip",
                              defaultMessage: "Save changes, then run the task once",
                            })
                          : e.runNowAction.tooltipText,
                        onSelectAsync: () => tj(!0),
                      },
              })),
            (eq[117] = tv),
            (eq[118] = tx),
            (eq[119] = e7),
            (eq[120] = tj),
            (eq[121] = e5),
            (eq[122] = ey))
          : (ey = eq[122]),
        eq[123] !== ez || eq[124] !== eK || eq[125] !== ep || eq[126] !== ex || eq[127] !== ey
          ? ((eb = (0, n.jsx)(Q.s, {
              item: ez,
              trailingMenuItems: ep,
              onDeleted: ex,
              onOpenConversation: eK,
              renderActions: ey,
            })),
            (eq[123] = ez),
            (eq[124] = eK),
            (eq[125] = ep),
            (eq[126] = ex),
            (eq[127] = ey),
            (eq[128] = eb))
          : (eb = eq[128]),
        eq[129] !== eQ || eq[130] !== tt || eq[131] !== eH || eq[132] !== t_ || eq[133] !== eZ
          ? ((ev = eZ
              ? {
                  label: eQ.formatMessage({
                    id: "inbox.automations.detail.close",
                    defaultMessage: "Close scheduled task details",
                  }),
                  onClose: () => {
                    Promise.resolve(t_()).then((e) => {
                      e && tt() && ((te.current = !0), eH())
                    })
                  },
                }
              : void 0),
            (eq[129] = eQ),
            (eq[130] = tt),
            (eq[131] = eH),
            (eq[132] = t_),
            (eq[133] = eZ),
            (eq[134] = ev))
          : (ev = eq[134]),
        eq[135] !== tl ||
        eq[136] !== ts ||
        eq[137] !== tv ||
        eq[138] !== e0 ||
        eq[139] !== tx ||
        eq[140] !== tc ||
        eq[141] !== e5
          ? ((eA =
              ts && tx
                ? (0, n.jsxs)("div", {
                    className: "flex items-center justify-end gap-2",
                    children: [
                      (0, n.jsx)(g.$, {
                        color: "outline",
                        disabled: tc,
                        size: "toolbar",
                        onClick: () => {
                          tr((0, er.qz)(tl))
                        },
                        children: (0, n.jsx)(d.A, { id: "automation.sidePanel.cancel", defaultMessage: "Cancel" }),
                      }),
                      (0, n.jsx)(g.$, {
                        ref: e8,
                        disabled: !tv || tc,
                        form: e0,
                        loading: e5.isPending,
                        size: "toolbar",
                        type: "submit",
                        children: (0, n.jsx)(d.A, { id: "inbox.automations.cloud.save", defaultMessage: "Save" }),
                      }),
                    ],
                  })
                : null),
            (eq[135] = tl),
            (eq[136] = ts),
            (eq[137] = tv),
            (eq[138] = e0),
            (eq[139] = tx),
            (eq[140] = tc),
            (eq[141] = e5),
            (eq[142] = eA))
          : (eA = eq[142]))
      let tC = ts ? ti.name : tl.title
      ;(eq[143] === Symbol.for("react.memo_cache_sentinel")
        ? ((e_ = (e) => (0, y.k)(e, () => e8.current?.click())), (eq[143] = e_))
        : (e_ = eq[143]),
        eq[144] !== ts || eq[145] !== th
          ? ((ej =
              !ts || th
                ? null
                : (e) => {
                    tr((t) => ({ ...t, name: e }))
                  }),
            (eq[144] = ts),
            (eq[145] = th),
            (eq[146] = ej))
          : (ej = eq[146]))
      let tT = "active" === tm ? void 0 : "text-codex-description"
      return (
        eq[147] !== tm || eq[148] !== tp
          ? ((eS =
              tp && "active" === tm
                ? (0, n.jsx)("span", {
                    className: "select-none",
                    children: (0, n.jsx)(d.A, {
                      id: "inbox.automations.cloud.webhook.monitoring",
                      defaultMessage: "Monitoring",
                    }),
                  })
                : (0, n.jsx)(d.A, { ...J.M[tm] })),
            (eq[147] = tm),
            (eq[148] = tp),
            (eq[149] = eS))
          : (eS = eq[149]),
        eq[150] !== tT || eq[151] !== eS
          ? ((ew = (0, n.jsx)("span", { className: tT, children: eS })), (eq[150] = tT), (eq[151] = eS), (eq[152] = ew))
          : (ew = eq[152]),
        eq[153] !== tl.id
          ? ((eI = (0, n.jsx)(c.$, { automationId: tl.id })), (eq[153] = tl.id), (eq[154] = eI))
          : (eI = eq[154]),
        eq[155] !== tl.is_enabled || eq[156] !== tl.webhook_triggers || eq[157] !== tp || eq[158] !== tI
          ? ((eM = tp
              ? (0, n.jsxs)(n.Fragment, {
                  children: [
                    (0, n.jsx)(en.C, { isAutomationEnabled: tl.is_enabled, triggers: tl.webhook_triggers }),
                    (0, n.jsx)(I.C, {
                      title: (0, n.jsx)("span", {
                        className: "select-none",
                        children: (0, n.jsx)(d.A, {
                          id: "inbox.automations.cloud.webhook.prompt",
                          defaultMessage: "Prompt",
                        }),
                      }),
                      children: tI,
                    }),
                  ],
                })
              : tI),
            (eq[155] = tl.is_enabled),
            (eq[156] = tl.webhook_triggers),
            (eq[157] = tp),
            (eq[158] = tI),
            (eq[159] = eM))
          : (eM = eq[159]),
        eq[160] === Symbol.for("react.memo_cache_sentinel")
          ? ((eC = (0, n.jsx)(d.A, { id: "inbox.automations.details", defaultMessage: "Details" })), (eq[160] = eC))
          : (eC = eq[160]),
        eq[161] !== tl.executor
          ? ((eT =
              "local" === tl.executor
                ? (0, n.jsx)(d.A, { id: "inbox.automations.executionLocation.desktop", defaultMessage: "Desktop" })
                : (0, n.jsxs)("span", {
                    className: "inline-flex items-center gap-1",
                    children: [(0, n.jsx)(f.I, { asset: s.f }), (0, n.jsx)(d.A, { ...X.cloud })],
                  })),
            (eq[161] = tl.executor),
            (eq[162] = eT))
          : (eT = eq[162]),
        eq[163] === Symbol.for("react.memo_cache_sentinel")
          ? ((eN = (0, n.jsx)(d.A, { ...X.label })), (eq[163] = eN))
          : (eN = eq[163]),
        eq[164] !== eT
          ? ((ek = (0, n.jsx)(eh, { value: eT, label: eN })), (eq[164] = eT), (eq[165] = ek))
          : (ek = eq[165]),
        eq[166] !== ez.teamId
          ? ((eE = null != ez.teamId ? (0, n.jsx)(H.W, { teamId: ez.teamId }) : null),
            (eq[166] = ez.teamId),
            (eq[167] = eE))
          : (eE = eq[167]),
        eq[168] !== ek || eq[169] !== eE
          ? ((eO = (0, n.jsx)(I.C, { title: eC, children: (0, n.jsxs)(_.t, { children: [ek, eE] }) })),
            (eq[168] = ek),
            (eq[169] = eE),
            (eq[170] = eO))
          : (eO = eq[170]),
        eq[171] !== tl || eq[172] !== tA || eq[173] !== tb || eq[174] !== ti || eq[175] !== tw
          ? ((eU = tA
              ? (0, n.jsxs)(n.Fragment, {
                  children: [
                    (0, n.jsx)(ed.V, {
                      afterScheduleRows: tw,
                      automation: tl,
                      draft: ti,
                      onChange: tr,
                      weekdayLabelFormat: "short",
                    }),
                    null == tb
                      ? null
                      : (0, n.jsxs)("p", {
                          className: "text-sm text-danger select-none",
                          role: "alert",
                          children: [
                            "too-far" === tb &&
                              (0, n.jsx)(d.A, {
                                id: "automations.scheduled.editor.dateTooFar",
                                defaultMessage: "Choose a date within the next two years",
                              }),
                            "end-past" === tb &&
                              (0, n.jsx)(d.A, {
                                id: "automations.scheduled.editor.endDateInPast",
                                defaultMessage: "Choose an end date today or later",
                              }),
                            "past" === tb &&
                              (0, n.jsx)(d.A, {
                                id: "automations.scheduled.editor.dateInPast",
                                defaultMessage: "Choose a date and time in the future",
                              }),
                          ],
                        }),
                  ],
                })
              : null),
            (eq[171] = tl),
            (eq[172] = tA),
            (eq[173] = tb),
            (eq[174] = ti),
            (eq[175] = tw),
            (eq[176] = eU))
          : (eU = eq[176]),
        eq[177] !== tl.default_timezone ||
        eq[178] !== tA ||
        eq[179] !== eQ ||
        eq[180] !== tp ||
        eq[181] !== ez ||
        eq[182] !== tw
          ? ((eR =
              tA || tp
                ? null
                : (0, n.jsx)(I.C, {
                    title: (0, n.jsx)(d.A, { id: "inbox.automations.frequency", defaultMessage: "Frequency" }),
                    children: (0, n.jsxs)(_.t, {
                      children: [
                        (0, n.jsx)(eh, {
                          value: (0, et.AT)(ez, eQ, tl.default_timezone),
                          label: (0, n.jsx)(d.A, {
                            id: "inbox.automations.cloud.schedule",
                            defaultMessage: "Schedule",
                          }),
                        }),
                        tw,
                      ],
                    }),
                  })),
            (eq[177] = tl.default_timezone),
            (eq[178] = tA),
            (eq[179] = eQ),
            (eq[180] = tp),
            (eq[181] = ez),
            (eq[182] = tw),
            (eq[183] = eR))
          : (eR = eq[183]),
        eq[184] !== tl.id || eq[185] !== to
          ? ((eD = to ? (0, n.jsx)(R, { automationId: tl.id, onSelectRun: tu }) : null),
            (eq[184] = tl.id),
            (eq[185] = to),
            (eq[186] = eD))
          : (eD = eq[186]),
        eq[187] !== ty
          ? ((eP = () => (ty || null != e6.current) && !te.current), (eq[187] = ty), (eq[188] = eP))
          : (eP = eq[188]),
        eq[189] !== ta
          ? ((eL = ta
              ? {
                  onCancel: () => {
                    ;(e9.current?.(!1), (e9.current = null), tn(!1))
                  },
                  onDiscard: () => {
                    let e = e9.current
                    ;((e9.current = null), tn(!1), e?.(!0))
                  },
                }
              : null),
            (eq[189] = ta),
            (eq[190] = eL))
          : (eL = eq[190]),
        eq[191] !== tc || eq[192] !== eP || eq[193] !== eL
          ? ((eF = (0, n.jsx)(es.My, { isPending: tc, shouldBlock: eP, dismissal: eL })),
            (eq[191] = tc),
            (eq[192] = eP),
            (eq[193] = eL),
            (eq[194] = eF))
          : (eF = eq[194]),
        eq[195] !== e$ ||
        eq[196] !== eb ||
        eq[197] !== ev ||
        eq[198] !== eA ||
        eq[199] !== tC ||
        eq[200] !== ej ||
        eq[201] !== ew ||
        eq[202] !== eI ||
        eq[203] !== eM ||
        eq[204] !== eO ||
        eq[205] !== eU ||
        eq[206] !== eR ||
        eq[207] !== eD ||
        eq[208] !== eF
          ? ((eG = (0, n.jsxs)(W.V, {
              renderSlots: e$,
              actions: eb,
              closeAction: ev,
              footer: eA,
              name: tC,
              onKeyDown: e_,
              onNameChange: ej,
              statusLabel: ew,
              children: [eI, eM, eO, eU, eR, eD, eF],
            })),
            (eq[195] = e$),
            (eq[196] = eb),
            (eq[197] = ev),
            (eq[198] = eA),
            (eq[199] = tC),
            (eq[200] = ej),
            (eq[201] = ew),
            (eq[202] = eI),
            (eq[203] = eM),
            (eq[204] = eO),
            (eq[205] = eU),
            (eq[206] = eR),
            (eq[207] = eD),
            (eq[208] = eF),
            (eq[209] = eG))
          : (eG = eq[209]),
        eG
      )
    }
    function ec() {}
    function em(e) {
      e.preventDefault()
    }
    function eh(e) {
      let t,
        a,
        s = (0, l.c)(5),
        { label: o, value: i } = e
      return (
        s[0] !== i
          ? ((t = (0, n.jsx)("span", {
              className: "max-w-64 text-end text-base break-words text-default select-text",
              children: i,
            })),
            (s[0] = i),
            (s[1] = t))
          : (t = s[1]),
        s[2] !== o || s[3] !== t
          ? ((a = (0, n.jsx)(A.ic, { control: t, label: o, variant: "nested" })), (s[2] = o), (s[3] = t), (s[4] = a))
          : (a = s[4]),
        a
      )
    }
  },
  qgas(e, t, a) {
    a.d(
      t,
      {},
      {
        c: function (e) {
          return [
            {
              suggested_automation_type: "scheduled_landing_meal_plan",
              announcement_id: "scheduled_landing_meal_plan",
              emoji: "\u{1F957}",
              system_hint: null,
              title: e.formatMessage({
                id: "scheduled.landing.example.meal.title",
                defaultMessage: "Weekly meal plan",
              }),
              description: e.formatMessage({
                id: "scheduled.landing.example.meal.description",
                defaultMessage: "Plan meals for the week and make a grocery list.",
              }),
              user_message: e.formatMessage({
                id: "scheduled.landing.example.meal.prompt",
                defaultMessage:
                  "Help me set up a weekly meal plan with a grocery list. Ask about my dietary preferences, household size, and when I\u2019d like to receive it before scheduling.",
              }),
            },
            {
              suggested_automation_type: "scheduled_landing_finances",
              announcement_id: "scheduled_landing_finances",
              emoji: "\u{1F4B0}",
              system_hint: null,
              title: e.formatMessage({
                id: "scheduled.landing.example.finance.title",
                defaultMessage: "Weekly finances update",
              }),
              description: e.formatMessage({
                id: "scheduled.landing.example.finance.description",
                defaultMessage: "Review my recent spending, and anything that needs attention.",
              }),
              user_message: e.formatMessage({
                id: "scheduled.landing.example.finance.prompt",
                defaultMessage:
                  "Help me set up a weekly review of my recent spending, recurring charges, and anything that needs attention. Ask which financial information I want to use and what day and time works for me before scheduling.",
              }),
            },
            {
              suggested_automation_type: "scheduled_landing_sleep",
              announcement_id: "scheduled_landing_sleep",
              emoji: "\u{1F634}",
              system_hint: null,
              title: e.formatMessage({ id: "scheduled.landing.example.sleep.title", defaultMessage: "Sleep coaching" }),
              description: e.formatMessage({
                id: "scheduled.landing.example.sleep.description",
                defaultMessage: "Track my sleep quality and help me improve my habits.",
              }),
              user_message: e.formatMessage({
                id: "scheduled.landing.example.sleep.prompt",
                defaultMessage:
                  "Help me set up a regular sleep check-in. Ask about my sleep goals, the information I\u2019m comfortable sharing, and when I\u2019d like to check in before scheduling.",
              }),
            },
            {
              suggested_automation_type: "scheduled_landing_flights",
              announcement_id: "scheduled_landing_flights",
              emoji: "\u{1F6E9}",
              system_hint: "search",
              title: e.formatMessage({
                id: "scheduled.landing.example.flights.title",
                defaultMessage: "Find flights for a trip",
              }),
              description: e.formatMessage({
                id: "scheduled.landing.example.flights.description",
                defaultMessage: "Find the best deal on flights for an upcoming trip.",
              }),
              user_message: e.formatMessage({
                id: "scheduled.landing.example.flights.prompt",
                defaultMessage:
                  "Help me set up a flight price watch for an upcoming trip. Ask where I\u2019m flying from and to, my dates, budget, and how often to check. Notify me when there\u2019s a good match.",
              }),
            },
            {
              suggested_automation_type: "scheduled_landing_email",
              announcement_id: "scheduled_landing_email",
              emoji: "\u2709\uFE0F",
              system_hint: null,
              title: e.formatMessage({ id: "scheduled.landing.example.email.title", defaultMessage: "Email monitor" }),
              description: e.formatMessage({
                id: "scheduled.landing.example.email.description",
                defaultMessage: "Scan my emails and let me know anything that needs my attention.",
              }),
              user_message: e.formatMessage({
                id: "scheduled.landing.example.email.prompt",
                defaultMessage:
                  "Help me set up an email monitor that flags messages needing my attention. Ask which inbox or senders to watch, what counts as important, and how often to check before scheduling. Help me connect email if needed.",
              }),
            },
          ]
        },
      },
    )
  },
  A0eJ(e, t, a) {
    var n = a("alUj"),
      l = a("niyd"),
      s = a("Uokk"),
      o = a("FfG2"),
      i = a("ygO2"),
      r = a("xs0e"),
      d = a("bVeK"),
      u = a("iGpP")
    a.d(
      t,
      {},
      {
        D: function (e) {
          let t,
            a,
            s = (0, l.c)(8),
            { automation: o, scheduleSummary: i, actions: r, onEdit: c, onClose: m, children: h } = e
          return (
            s[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, n.jsx)(d.KCO, {})), (s[0] = t)) : (t = s[0]),
            s[1] !== r || s[2] !== o.name || s[3] !== h || s[4] !== m || s[5] !== c || s[6] !== i
              ? ((a = (0, n.jsx)(u.S, {
                  title: o.name,
                  icon: t,
                  summary: i,
                  actions: r,
                  onEdit: c,
                  onClose: m,
                  children: h,
                })),
                (s[1] = r),
                (s[2] = o.name),
                (s[3] = h),
                (s[4] = m),
                (s[5] = c),
                (s[6] = i),
                (s[7] = a))
              : (a = s[7]),
            a
          )
        },
        i: function (e) {
          let t,
            a,
            u,
            c,
            m = (0, l.c)(17),
            { item: h, isLatest: g, actions: f, onRetry: p, onOpenChat: x } = e,
            y = void 0 !== g && g,
            b = h?.description ?? h?.archivedAssistantMessage,
            v = h?.threadId
          m[0] !== b
            ? ((t = b
                ? (0, n.jsx)("p", { className: "text-sm whitespace-pre-wrap text-default select-text", children: b })
                : null),
              (m[0] = b),
              (m[1] = t))
            : (t = m[1])
          let A = t
          return (
            m[2] !== f || m[3] !== A || m[4] !== y || m[5] !== h || m[6] !== p || m[7] !== b || m[8] !== v
              ? ((a = (0, n.jsx)("section", {
                  className: "flex min-w-0 flex-col gap-2",
                  children:
                    null == h
                      ? (0, n.jsx)("p", {
                          role: "status",
                          className: "text-sm text-secondary select-none",
                          children: (0, n.jsx)(s.A, { id: "automations.runs.empty", defaultMessage: "No runs yet" }),
                        })
                      : (0, n.jsxs)(n.Fragment, {
                          children: [
                            (0, n.jsxs)("div", {
                              className: "flex items-center justify-between gap-3 text-sm text-secondary select-none",
                              children: [
                                y
                                  ? (0, n.jsx)("span", {
                                      children: (0, n.jsx)(s.A, {
                                        id: "automations.runs.lastRun",
                                        defaultMessage: "Last run",
                                      }),
                                    })
                                  : null,
                                (0, n.jsxs)("div", {
                                  className: "flex items-center gap-2",
                                  children: [
                                    (0, n.jsx)("span", {
                                      className: "shrink-0",
                                      children: (0, n.jsx)(r.A, { dateString: new Date(h.createdAt).toISOString() }),
                                    }),
                                    f,
                                  ],
                                }),
                              ],
                            }),
                            b && y
                              ? (0, n.jsx)(o.S, {
                                  collapsedLineCount: 9,
                                  collapseIndicator: "fade",
                                  text: b,
                                  children: A,
                                })
                              : A,
                            null != p
                              ? (0, n.jsx)(i.$, {
                                  className: "w-fit",
                                  color: "ghostTertiary",
                                  size: "inline",
                                  onClick: p,
                                  children: (0, n.jsx)(s.A, {
                                    id: "automations.scheduled.localRun.retry",
                                    defaultMessage: "Retry loading result",
                                  }),
                                })
                              : null,
                            b || null != p
                              ? null
                              : (0, n.jsx)("p", {
                                  role: "status",
                                  className: "text-sm text-secondary select-none",
                                  children: (0, n.jsx)(s.A, {
                                    id: "automations.scheduled.localRun.status",
                                    defaultMessage:
                                      "{status, select, IN_PROGRESS {Run in progress} failedToStart {Run failed to start} other {No update from this run}}",
                                    values: {
                                      status: "ARCHIVED" === h.status && null == v ? "failedToStart" : h.status,
                                    },
                                  }),
                                }),
                          ],
                        }),
                })),
                (m[2] = f),
                (m[3] = A),
                (m[4] = y),
                (m[5] = h),
                (m[6] = p),
                (m[7] = b),
                (m[8] = v),
                (m[9] = a))
              : (a = m[9]),
            m[10] !== h?.status || m[11] !== x || m[12] !== v
              ? ((u =
                  null != v && h?.status !== "ARCHIVED"
                    ? (0, n.jsx)("div", {
                        className: "mt-2 text-sm",
                        children: (0, n.jsxs)(i.$, {
                          className: "w-fit",
                          color: "ghostTertiary",
                          size: "inline",
                          onClick: () => x(v),
                          children: [
                            (0, n.jsx)(s.A, {
                              id: "automations.editor.openChat.button.label",
                              defaultMessage: "Open chat",
                            }),
                            (0, n.jsx)(d.$XR, {}),
                          ],
                        }),
                      })
                    : null),
                (m[10] = h?.status),
                (m[11] = x),
                (m[12] = v),
                (m[13] = u))
              : (u = m[13]),
            m[14] !== a || m[15] !== u
              ? ((c = (0, n.jsxs)(n.Fragment, { children: [a, u] })), (m[14] = a), (m[15] = u), (m[16] = c))
              : (c = m[16]),
            c
          )
        },
      },
    )
  },
  HzCW(e, t, a) {
    var n = a("ASxG")
    let l = n.Ikc({
      navigationSource: n.k5n([
        "scheduled_page",
        "notification",
        "conversation",
        "conversation_sidebar",
        "editor",
        "space_schedules_panel",
      ]),
    })
    a.d(
      t,
      {},
      {
        q: function (e) {
          let t = l.safeParse(e)
          return t.success ? t.data.navigationSource : void 0
        },
      },
    )
  },
  jNb5(e, t, a) {
    var n = a("nTrB")
    function l(e, t, a) {
      let l = new Date(t),
        s = e.timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone,
        o = (0, n.Bq)(l, s),
        i = (0, n.gw)((0, n.Bq)(a, s)),
        r = (0, n.gw)(o).compare(i),
        d = { timeZone: s, month: "short", day: "numeric", year: o.year === i.year ? void 0 : "numeric" },
        u = { ...d, hour: "numeric", minute: "2-digit" }
      return { date: l, days: r, hour: o.hour, timeZone: s, dateOptions: d, dateTimeOptions: u }
    }
    a.d(
      t,
      {},
      {
        Q: function ({ intl: e, timestamp: t, now: a }) {
          let { date: n, days: s, dateTimeOptions: o } = l(e, t, a)
          return 0 === s
            ? e.formatMessage(
                { id: "automations.scheduled.table.today", defaultMessage: "Today at {time, time, short}" },
                { time: n },
              )
            : 1 === s
              ? e.formatMessage(
                  { id: "automations.scheduled.table.tomorrow", defaultMessage: "Tomorrow at {time, time, short}" },
                  { time: n },
                )
              : e.formatDate(n, o)
        },
        h: l,
      },
    )
  },
  n7N2(e, t, a) {
    a.d(t, { z: () => U, X: () => T })
    var n = a("alUj"),
      l = a("niyd"),
      s = a("zPtR"),
      o = a("l8z4")
    let i = (0, a("xvF4").a)({
      name: "plus-circle-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 2.25, y: 2.25, width: 19.5, height: 19.5 },
        visualBounds: { x: 2.25, y: 2.25, width: 19.5, height: 19.5 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 2.25, y: 2.25, width: 19.5, height: 19.5 },
        center: { x: 12, y: 12 },
        insets: { top: 2.25, right: 2.25, bottom: 2.25, left: 2.25 },
        anchors: { frame: { x: 12, y: 12 }, ink: { x: 12, y: 12 }, foreground: { x: 12, y: 12 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M11.98125 7.48125c0.4125 0 0.75 0.3375 0.75 0.75v3.0375h3.01875c0.4125 0 0.75 0.3375 0.75 0.75 0 0.4125-0.3375 0.75-0.75 0.75h-3.01875v3.01875c0 0.4125-0.3375 0.75-0.75 0.75-0.4125 0-0.75-0.3375-0.75-0.75v-3.01875h-3.0375c-0.4125 0-0.75-0.3375-0.75-0.75 0-0.4125 0.3375-0.75 0.75-0.75h3.0375v-3.0375c0-0.4125 0.3375-0.75 0.75-0.75z" fill="currentColor"/> <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2.25c5.38125 0 9.75 4.36875 9.75 9.75 0 5.38125-4.36875 9.75-9.75 9.75-5.38125 0-9.75-4.36875-9.75-9.75 0-5.38125 4.36875-9.75 9.75-9.75zM12 3.75c-4.55625 0-8.25 3.69375-8.25 8.25 0 4.55625 3.69375 8.25 8.25 8.25 4.55625 0 8.25-3.69375 8.25-8.25 0-4.55625-3.69375-8.25-8.25-8.25z" fill="currentColor"/>',
      ],
    })
    var r = a("T4l2"),
      d = a.n(r),
      u = a("fo2r"),
      c = a("AApV"),
      m = a("VsZQ"),
      h = a("Uokk"),
      g = a("fVOX"),
      f = a("SPnB"),
      p = a("h6fL"),
      x = a("ygO2"),
      y = a("TNWb"),
      b = a("HOLv"),
      v = a("RNul"),
      A = (a("aXWg"), a("yGJW")),
      _ = a("OWtl"),
      j = a("qgas"),
      S = a("kK7d")
    let w = (0, u.un)(_.u, ({ get: e }) => {
        let t = e(f.chatGptAuthenticatedAccountId$),
          a = e(f.chatGptAuthenticatedUserId$)
        return null != t && null != a ? JSON.stringify([t, a]) : null
      }),
      I = (0, u.RD)(_.u, ({ get: e }) => {
        let t = e(w)
        return {
          enabled: null != t && "allowed" === e(f.m0).status,
          queryKey: ["suggested-automations", t],
          queryFn: ({ signal: e }) =>
            S.CodexRequest.safeGet("/suggested_automations", {
              additionalHeaders: { "X-OpenAI-Task-Suggestions-Surface": "scheduled_page" },
              signal: e,
            }),
          gcTime: 3e5,
          staleTime: 0,
          refetchOnMount: "always",
        }
      })
    var M = a("BO0A")
    let C = {
      impression: "CHATGPT_TASKS_EVENT_TYPE_SUGGESTED_TASK_IMPRESSION",
      selection: "CHATGPT_TASKS_EVENT_TYPE_SUGGESTED_TASK_SELECTED",
    }
    function T(e) {
      let t,
        a,
        s,
        i,
        r,
        g,
        b,
        S,
        M,
        C,
        T,
        P,
        L,
        F = (0, l.c)(43),
        {
          renderSuggestions: G,
          selectSuggestions: q,
          conversationId: B,
          disabled: z,
          emptyState: $,
          onSelect: H,
          onSelectExample: K,
          pendingRecommendationId: V,
          visible: W,
        } = e,
        X = (0, u.gh)(_.u),
        Y = (0, m.A)(),
        { email: Z } = (0, p.As)(),
        J = (0, u.Ul)(w),
        Q = (0, u.Ul)(f.m0),
        { data: ee, isLoading: et, dataUpdatedAt: ea, isSuccess: en, fetchStatus: el } = (0, u.Ul)(I)
      F[0] !== Y ? ((t = () => d()((0, j.c)(Y).map(O))), (F[0] = Y), (F[1] = t)) : (t = F[1])
      let [es] = (0, c.useState)(t),
        eo = null != J && "allowed" === Q.status
      F[2] !== eo || F[3] !== es || F[4] !== Y || F[5] !== ee
        ? ((a = eo
            ? (function (e, t, a) {
                if (e.length >= 6) return e
                let n = (0, j.c)(a),
                  l = new Set(e.map((e) => e.title.trim().toLocaleLowerCase())),
                  s = t.map((e) => n[e]).filter((e) => !l.has(e.title.trim().toLocaleLowerCase()))
                return [...e, ...s].slice(0, 6)
              })(ee ?? [], es, Y)
            : ee),
          (F[2] = eo),
          (F[3] = es),
          (F[4] = Y),
          (F[5] = ee),
          (F[6] = a))
        : (a = F[6])
      let ei = a
      F[7] !== ei || F[8] !== q
        ? ((s = null != ei && null != q ? q(ei) : ei), (F[7] = ei), (F[8] = q), (F[9] = s))
        : (s = F[9])
      let er = s,
        ed = null != er && er.length > 0,
        eu = (0, c.useRef)(new Set()),
        ec = (0, c.useRef)(null),
        em = (0, c.useRef)(null),
        eh = (0, c.useRef)(0)
      ;(0, u.Ul)(f.e0)
      let eg = (0, u.Ul)(!1) && W
      F[10] !== ea
        ? ((i = () => {
            ;((eh.current = ea), (ec.current = null))
          }),
          (F[10] = ea),
          (F[11] = i))
        : (i = F[11])
      let ef = (0, c.useEffectEvent)(i)
      ;(F[12] !== ef ? ((r = () => (ef(), () => em.current?.())), (F[12] = ef), (F[13] = r)) : (r = F[13]),
        F[14] !== J ? ((g = [J]), (F[14] = J), (F[15] = g)) : (g = F[15]),
        (0, c.useLayoutEffect)(r, g),
        F[16] !== Z ? ((b = Z?.endsWith("@openai.com")), (F[16] = Z), (F[17] = b)) : (b = F[17]))
      let ep = !0 === b,
        ex = (e, t) => {
          let a = eu.current
          a.has(e.suggested_automation_type) ||
            (0 === a.size &&
              (0, A.yy)(X, o.AS, {
                conversationId: B,
                type: "CHATGPT_TASKS_EVENT_TYPE_SUGGESTED_AUTOMATIONS_SECTION_IMPRESSION",
              }),
            a.add(e.suggested_automation_type),
            D(X, { action: "impression", conversationId: B, isInternal: ep, position: t, suggestion: e }))
        }
      ;(F[18] !== J ? ((S = [J]), (F[18] = J), (F[19] = S)) : (S = F[19]),
        (0, c.useEffect)(() => {
          let e = eu.current
          return () => e.clear()
        }, S),
        F[20] !== B ||
        F[21] !== ea ||
        F[22] !== el ||
        F[23] !== ed ||
        F[24] !== en ||
        F[25] !== eg ||
        F[26] !== X ||
        F[27] !== er
          ? ((M = () => {
              if (!eg || !en || ea === eh.current || "idle" !== el || !ed || null != ec.current) return
              let e = er.map(E)
              if (!e.every(k)) return
              let t = crypto.randomUUID()
              ;((ec.current = { id: t, recordIds: e }),
                (0, A.yy)(X, o.AS, {
                  type: "CHATGPT_TASKS_EVENT_TYPE_SUGGESTED_TASK_LIST_DISPLAYED",
                  conversationId: B,
                  displayId: t,
                  displayedSuggestions: e.map(N),
                }))
            }),
            (F[20] = B),
            (F[21] = ea),
            (F[22] = el),
            (F[23] = ed),
            (F[24] = en),
            (F[25] = eg),
            (F[26] = X),
            (F[27] = er),
            (F[28] = M))
          : (M = F[28]))
      let ey = (0, c.useEffectEvent)(M)
      if (
        (F[29] !== eg || F[30] !== ey
          ? ((C = () => {
              if (eg && null == ec.current && (0, y.MH)()) {
                let e = (0, y.QZ)(() => {
                  ;(0, y.MH)() || (e(), ey())
                })
                return (
                  (em.current = e),
                  () => {
                    ;(e(), (em.current = null))
                  }
                )
              }
              ey()
            }),
            (F[29] = eg),
            (F[30] = ey),
            (F[31] = C))
          : (C = F[31]),
        F[32] !== B || F[33] !== ea || F[34] !== el || F[35] !== en || F[36] !== eg || F[37] !== X || F[38] !== er
          ? ((T = [B, ea, el, en, eg, X, er]),
            (F[32] = B),
            (F[33] = ea),
            (F[34] = el),
            (F[35] = en),
            (F[36] = eg),
            (F[37] = X),
            (F[38] = er),
            (F[39] = T))
          : (T = F[39]),
        (0, c.useEffect)(C, T),
        W && et && null != G)
      )
        return G(null)
      if (!W || null == er || 0 === er.length) return null == $ ? null : (0, n.jsx)(n.Fragment, { children: $ })
      let eb = (e, t) => {
        let a = crypto.randomUUID(),
          n = (ec.current, null != K && !ee?.includes(e))
        ;(D(X, {
          action: "selection",
          displayId: void 0,
          flowId: a,
          conversationId: n ? void 0 : B,
          isInternal: ep,
          position: t,
          suggestion: e,
        }),
        n)
          ? K({ origin: "scheduled_page_suggestion", flow_id: a, suggestion_id: e.suggested_automation_type })
          : H(e, a)
      }
      F[40] === Symbol.for("react.memo_cache_sentinel")
        ? ((P = (0, n.jsx)("span", {
            role: "status",
            children: (0, n.jsx)(h.A, {
              id: "automations.scheduled.recommendation.starting",
              defaultMessage: "Starting\u2026",
            }),
          })),
          (F[40] = P))
        : (P = F[40])
      let ev = P
      if (null != G)
        return G(
          er.map((e, t) => ({
            suggestion: e,
            disabled: z,
            icon: (0, n.jsx)(R, { suggestion: e }),
            description: V === e.announcement_id ? ev : e.description,
            onImpression: () => ex(e, t),
            onSelect: () => eb(e, t),
          })),
        )
      let eA = er.map((e, t) =>
        (0, n.jsx)(
          U,
          {
            enabled: !0,
            recordId: e.record_id,
            onImpression: () => ex(e, t),
            children: (0, n.jsxs)(x.$, {
              unstyled: !0,
              size: "surveyCard",
              className:
                "h-full min-h-27 w-full gap-3 rounded-[24px] border border-dashed border-default p-4 text-start not-disabled:hover:bg-secondary-ghost-hover",
              disabled: z,
              "aria-busy": V === e.announcement_id,
              onClick: () => eb(e, t),
              children: [
                (0, n.jsx)("span", {
                  className: "flex size-6 shrink-0 items-center justify-center text-tertiary",
                  children:
                    V === e.announcement_id ? (0, n.jsx)(v.y, { as: "span" }) : (0, n.jsx)(R, { suggestion: e }),
                }),
                (0, n.jsxs)("span", {
                  className: "flex min-w-0 flex-1 flex-col gap-0.5",
                  children: [
                    (0, n.jsx)("span", {
                      className: "text-[16px] leading-[26px] font-normal text-default",
                      children: e.title,
                    }),
                    (0, n.jsx)("span", {
                      className: "text-[14px] leading-5 font-normal text-tertiary",
                      children: V === e.announcement_id ? ev : e.description,
                    }),
                  ],
                }),
              ],
            }),
          },
          `${J}:${e.suggested_automation_type}`,
        ),
      )
      return (
        F[41] !== eA
          ? ((L = (0, n.jsx)("ul", {
              className: "grid w-full auto-rows-fr grid-cols-1 gap-5 @min-[39rem]:grid-cols-2",
              children: eA,
            })),
            (F[41] = eA),
            (F[42] = L))
          : (L = F[42]),
        L
      )
    }
    function N(e, t) {
      return { position: (0, s.At)(t), recordId: e }
    }
    function k(e) {
      return !!e
    }
    function E(e) {
      return e.record_id
    }
    function O(e, t) {
      return t
    }
    function U(e) {
      let t,
        a,
        s,
        o = (0, l.c)(8),
        { enabled: i, recordId: r, onImpression: d, children: u } = e,
        m = void 0 === r ? null : r,
        h = (0, c.useRef)(null),
        g = (0, c.useEffectEvent)(d)
      return (
        o[0] !== i || o[1] !== g
          ? ((t = () => {
              let e,
                t = h.current
              if (!i || null == t || "u" < typeof IntersectionObserver) return
              let a = t.ownerDocument,
                n = !1,
                l = !1,
                s = () => {
                  ;(clearTimeout(e), (e = void 0))
                },
                o = (i) => {
                  if (!n && !l)
                    for (let n of i)
                      !n.isIntersecting || n.intersectionRatio < 0.5
                        ? s()
                        : null == e &&
                          "visible" === a.visibilityState &&
                          (e = setTimeout(() => {
                            let n = e
                            ;(o(r.takeRecords()),
                              e === n &&
                                (s(),
                                "visible" === a.visibilityState &&
                                  !(0, y.MH)() &&
                                  t.isConnected &&
                                  t.checkVisibility?.({ visibilityProperty: !0, opacityProperty: !0 }) !== !1 &&
                                  ((l = !0), g(), r.disconnect(), u(), a.removeEventListener("visibilitychange", d))))
                          }, 200))
                },
                r = new IntersectionObserver(o, { threshold: 0.5 }),
                d = () => {
                  ;(s(),
                    r.disconnect(),
                    r.takeRecords(),
                    l || "visible" !== a.visibilityState || (0, y.MH)() || r.observe(t))
                },
                u = (0, y.QZ)(d)
              return (
                a.addEventListener("visibilitychange", d),
                d(),
                () => {
                  ;((n = !0), s(), r.disconnect(), u(), a.removeEventListener("visibilitychange", d))
                }
              )
            }),
            (o[0] = i),
            (o[1] = g),
            (o[2] = t))
          : (t = o[2]),
        o[3] !== i || o[4] !== m ? ((a = [i, m]), (o[3] = i), (o[4] = m), (o[5] = a)) : (a = o[5]),
        (0, c.useLayoutEffect)(t, a),
        o[6] !== u
          ? ((s = (0, n.jsx)("li", { ref: h, "data-automation-card": "", children: u })), (o[6] = u), (o[7] = s))
          : (s = o[7]),
        s
      )
    }
    function R(e) {
      let t,
        a,
        s = (0, l.c)(5),
        { suggestion: o } = e
      return (
        s[0] !== o.emoji
          ? ((t = o.emoji
              ? (0, n.jsx)("span", {
                  className: "text-xl leading-none text-default",
                  "aria-hidden": "true",
                  children: o.emoji,
                })
              : (0, n.jsx)(b.I, { asset: i })),
            (s[0] = o.emoji),
            (s[1] = t))
          : (t = s[1]),
        s[2] !== o.icon_url || s[3] !== t
          ? ((a = (0, n.jsx)(M.q, {
              className: "size-5 object-contain",
              fallback: t,
              iconUrl: o.icon_url,
              source: "recommendation",
            })),
            (s[2] = o.icon_url),
            (s[3] = t),
            (s[4] = a))
          : (a = s[4]),
        a
      )
    }
    function D(
      e,
      { action: t, displayId: a, flowId: n, conversationId: l, isInternal: i, position: r, suggestion: d },
    ) {
      let u = d.analytics_template_id
      ;(0, A.yy)(e, o.AS, {
        conversationId: l,
        type: C[t],
        ...(null != a && { displayId: a }),
        flowCorrelationId: n,
        ...("selection" === t
          ? {
              openSource: "CHATGPT_TASKS_OPEN_SOURCE_SCHEDULED_PAGE",
              selectionRoute: d.locked?.is_locked
                ? "CHATGPT_TASKS_SELECTION_ROUTE_LOCKED_WITHOUT_UPGRADE"
                : null == l
                  ? void 0
                  : "CHATGPT_TASKS_SELECTION_ROUTE_START_CHAT",
            }
          : {}),
        source: "CHATGPT_TASKS_INTERACTION_SOURCE_SUGGESTED_TASK_CARD",
        suggestedAutomationPosition: (0, s.At)(r),
        suggestedAutomationType: u ? "personalized_" + u : d.suggested_automation_type,
        suggestionId: u ? d.suggested_automation_type : void 0,
        recordId: d.record_id ?? void 0,
      })
      let c = e.get(f.m0)
      e.get(g.u).count("default", "automations.scheduled_page.suggestion_" + t, {
        is_internal: String(i),
        plan_type: "allowed" === c.status && "plan" in c ? c.plan : "unknown",
        position: String(r),
        suggestion_source: u ? "personalized" : "static_fallback",
        template_id: u ?? d.suggested_automation_type,
      })
    }
  },
  BO0A(e, t, a) {
    var n = a("alUj"),
      l = a("niyd"),
      s = a("fo2r"),
      o = a("AApV"),
      i = a("fVOX"),
      r = a("OWtl")
    function d(e) {
      let t,
        a,
        d,
        u,
        c,
        m = (0, l.c)(17),
        { className: h, fallback: g, iconUrl: f, source: p } = e,
        x = (0, s.gh)(r.u),
        [y, b] = (0, o.useState)(null)
      if ("load_error" === y) {
        let e
        return (m[0] !== g ? ((e = (0, n.jsx)(n.Fragment, { children: g })), (m[0] = g), (m[1] = e)) : (e = m[1]), e)
      }
      m[2] !== x || m[3] !== p
        ? ((t = (e) => {
            b(e)
            let t = x.get(i.u),
              a = { icon_source: p, outcome: e }
            ;(t.count("default", "scheduled_task_icon", a),
              t.log({ message: "Scheduled task icon load", status: "load_error" === e ? "error" : "info", context: a }))
          }),
          (m[2] = x),
          (m[3] = p),
          (m[4] = t))
        : (t = m[4])
      let v = t,
        A = "loaded" !== y ? g : null,
        _ = "loaded" !== y
      return (
        m[5] !== v
          ? ((a = () => v("loaded")), (d = () => v("load_error")), (m[5] = v), (m[6] = a), (m[7] = d))
          : ((a = m[6]), (d = m[7])),
        m[8] !== h || m[9] !== f || m[10] !== _ || m[11] !== a || m[12] !== d
          ? ((u = (0, n.jsx)("img", {
              className: h,
              hidden: _,
              alt: "",
              "aria-hidden": "true",
              src: f,
              referrerPolicy: "no-referrer",
              onLoad: a,
              onError: d,
            })),
            (m[8] = h),
            (m[9] = f),
            (m[10] = _),
            (m[11] = a),
            (m[12] = d),
            (m[13] = u))
          : (u = m[13]),
        m[14] !== A || m[15] !== u
          ? ((c = (0, n.jsxs)(n.Fragment, { children: [A, u] })), (m[14] = A), (m[15] = u), (m[16] = c))
          : (c = m[16]),
        c
      )
    }
    a.d(
      t,
      {},
      {
        q: function (e) {
          let t,
            a,
            s,
            o,
            i = (0, l.c)(8)
          ;(i[0] !== e ? (({ iconUrl: a, ...t } = e), (i[0] = e), (i[1] = t), (i[2] = a)) : ((t = i[1]), (a = i[2])),
            i[3] !== a
              ? ((s = (function (e) {
                  if (!e) return null
                  try {
                    let t = new URL(e)
                    if (t.username || t.password || t.search || t.hash) return null
                    let a =
                        "https://persistent.oaistatic.com" === t.origin &&
                        /^\/images\/illustrated-icons\/v[1-9][0-9]*\/96\/[a-z0-9_-]+\.webp$/.test(t.pathname),
                      n =
                        "https://openaiassets.z19.web.core.windows.net" === t.origin &&
                        /^\/scheduled-task-emojis\/v1\/[a-z0-9_-]+\.svg$/.test(t.pathname),
                      l =
                        "https://openaiassets.blob.core.windows.net" === t.origin &&
                        /^\/\$web\/tasks\/[a-z0-9_-]+\.(svg|png)$/.test(t.pathname)
                    return a || n || l ? t.href : null
                  } catch {
                    return null
                  }
                })(a)),
                (i[3] = a),
                (i[4] = s))
              : (s = i[4]))
          let r = s
          return (
            i[5] !== r || i[6] !== t
              ? ((o =
                  null == r
                    ? (0, n.jsx)(n.Fragment, { children: t.fallback })
                    : (0, n.jsx)(d, { ...t, iconUrl: r }, r)),
                (i[5] = r),
                (i[6] = t),
                (i[7] = o))
              : (o = i[7]),
            o
          )
        },
      },
    )
  },
  iCOy(e, t, a) {
    a.d(t, {}, { m: function (e) {} })
  },
  OXR4(e, t, a) {
    var n = a("alUj"),
      l = a("niyd"),
      s = a("on57"),
      o = a("PTWq"),
      i = a("aBXq")
    a.d(
      t,
      {},
      {
        J: function (e) {
          let t,
            a,
            r,
            d,
            u,
            c,
            m,
            h,
            g = (0, l.c)(29),
            {
              actions: f,
              children: p,
              collapsible: x,
              defaultOpen: y,
              disableContentInlineInset: b,
              count: v,
              id: A,
              onOpenChange: _,
              showDivider: j,
              title: S,
            } = e,
            w = void 0 === y || y,
            I = void 0 === j || j
          g[0] !== f || g[1] !== x
            ? ((t =
                null == f
                  ? null
                  : (0, n.jsx)("span", {
                      className: "flex items-center gap-2",
                      role: "presentation",
                      onClick: (e) => {
                        x && (e.preventDefault(), e.stopPropagation())
                      },
                      onKeyDown: (e) => {
                        x && e.stopPropagation()
                      },
                      children: f,
                    })),
              (g[0] = f),
              (g[1] = x),
              (g[2] = t))
            : (t = g[2])
          let M = t
          ;(g[3] !== x
            ? ((a = x
                ? (0, n.jsx)(o.A, {
                    className:
                      "icon-2xs -rotate-90 transition-transform group-open/section:rotate-0 motion-reduce:transition-none",
                  })
                : null),
              (g[3] = x),
              (g[4] = a))
            : (a = g[4]),
            g[5] !== a || g[6] !== S
              ? ((r = (0, n.jsxs)(n.Fragment, { children: [S, a] })), (g[5] = a), (g[6] = S), (g[7] = r))
              : (r = g[7]))
          let C = r,
            T = x ? "details" : "section"
          g[8] !== x || g[9] !== w || g[10] !== _
            ? ((d = x
                ? {
                    open: w,
                    onToggle: (e) => {
                      _?.(e.currentTarget.open)
                    },
                  }
                : {}),
              (g[8] = x),
              (g[9] = w),
              (g[10] = _),
              (g[11] = d))
            : (d = g[11])
          let N = d,
            k = x ? "summary" : "div"
          g[12] !== M || g[13] !== v || g[14] !== C || g[15] !== I || g[16] !== k
            ? ((u = (0, n.jsx)(i.u, { action: M, as: k, count: v, showDivider: I, title: C })),
              (g[12] = M),
              (g[13] = v),
              (g[14] = C),
              (g[15] = I),
              (g[16] = k),
              (g[17] = u))
            : (u = g[17])
          let E = !(void 0 !== b && b) && "px-[var(--detail-page-inline-inset,0px)]"
          return (
            g[18] !== E ? ((c = (0, s.A)("flex flex-col gap-1", E)), (g[18] = E), (g[19] = c)) : (c = g[19]),
            g[20] !== p || g[21] !== c
              ? ((m = (0, n.jsx)("div", { className: c, children: p })), (g[20] = p), (g[21] = c), (g[22] = m))
              : (m = g[22]),
            g[23] !== T || g[24] !== A || g[25] !== N || g[26] !== m || g[27] !== u
              ? ((h = (0, n.jsxs)(T, {
                  ...N,
                  id: A,
                  className:
                    "group/section flex flex-col gap-4 [--sectioned-page-leading-inset:var(--detail-page-inline-inset,0px)]",
                  children: [u, m],
                })),
                (g[23] = T),
                (g[24] = A),
                (g[25] = N),
                (g[26] = m),
                (g[27] = u),
                (g[28] = h))
              : (h = g[28]),
            h
          )
        },
      },
    )
  },
  pIbZ(e, t, a) {
    var n = a("alUj"),
      l = a("niyd"),
      s = a("fkqc")
    a.d(
      t,
      {},
      {
        p: function (e) {
          let t,
            a,
            o,
            i,
            r,
            d,
            u = (0, l.c)(12)
          if (u[0] !== e) {
            let { icon: n, children: l, squareOnMobile: s, className: r, ...d } = e
            ;((o = n), (t = l), (a = r), (i = d), (u[0] = e), (u[1] = t), (u[2] = a), (u[3] = o), (u[4] = i))
          } else ((t = u[1]), (a = u[2]), (o = u[3]), (i = u[4]))
          let c = o?.[16]
          return (
            o?.[20],
            u[5] !== c ? ((r = null == c ? null : (0, n.jsx)(c, {})), (u[5] = c), (u[6] = r)) : (r = u[6]),
            u[7] !== t || u[8] !== a || u[9] !== i || u[10] !== r
              ? ((d = (0, n.jsxs)(n.Fragment, {
                  children: [
                    null,
                    (0, n.jsx)(n.Fragment, {
                      children: (0, n.jsxs)(s.$, { ...i, className: a, size: "lg", iconSize: "sm", children: [r, t] }),
                    }),
                  ],
                })),
                (u[7] = t),
                (u[8] = a),
                (u[9] = i),
                (u[10] = r),
                (u[11] = d))
              : (d = u[11]),
            d
          )
        },
      },
    )
  },
  aBXq(e, t, a) {
    var n = a("alUj"),
      l = a("niyd"),
      s = a("on57")
    a.d(
      t,
      {},
      {
        u: function (e) {
          let t,
            a,
            o,
            i,
            r,
            d,
            u,
            c = (0, l.c)(23),
            { action: m, as: h, count: g, size: f, showDivider: p, title: x } = e,
            y = void 0 === h ? "div" : h,
            b = void 0 === f ? "default" : f,
            v = "summary" === y && "cursor-interaction list-none marker:hidden",
            A = (void 0 === p || p) && "border-b border-subtle"
          c[0] !== v || c[1] !== A
            ? ((t = (0, s.A)(
                "flex items-center justify-between gap-3 pe-0.5 pb-2 text-default [padding-inline-start:var(--sectioned-page-leading-inset,0.5rem)]",
                v,
                A,
              )),
              (c[0] = v),
              (c[1] = A),
              (c[2] = t))
            : (t = c[2])
          let _ = t
          ;(c[3] !== g || c[4] !== b
            ? ((a =
                null == g
                  ? null
                  : (0, n.jsx)("span", {
                      className: (0, s.A)("text-tertiary", "compact" === b && "text-sm"),
                      children: g,
                    })),
              (c[3] = g),
              (c[4] = b),
              (c[5] = a))
            : (a = c[5]),
            c[6] !== a || c[7] !== x
              ? ((o = (0, n.jsxs)(n.Fragment, { children: [x, a] })), (c[6] = a), (c[7] = x), (c[8] = o))
              : (o = c[8]))
          let j = o,
            S = "summary" === y ? "span" : "h2",
            w = "summary" === y ? "span" : "div",
            I = "compact" === b ? "text-base" : "text-lg"
          return (
            c[9] !== I
              ? ((i = (0, s.A)("flex min-h-7 items-center gap-1.5 leading-6 font-medium", I)), (c[9] = I), (c[10] = i))
              : (i = c[10]),
            c[11] !== S || c[12] !== j || c[13] !== i
              ? ((r = (0, n.jsx)(S, { className: i, children: j })), (c[11] = S), (c[12] = j), (c[13] = i), (c[14] = r))
              : (r = c[14]),
            c[15] !== w || c[16] !== m
              ? ((d = null == m ? null : (0, n.jsx)(w, { className: "shrink-0", children: m })),
                (c[15] = w),
                (c[16] = m),
                (c[17] = d))
              : (d = c[17]),
            c[18] !== y || c[19] !== _ || c[20] !== r || c[21] !== d
              ? ((u = (0, n.jsxs)(y, { className: _, "data-slot": "section-header", children: [r, d] })),
                (c[18] = y),
                (c[19] = _),
                (c[20] = r),
                (c[21] = d),
                (c[22] = u))
              : (u = c[22]),
            u
          )
        },
      },
    )
  },
  jHtb(e, t, a) {
    a.d(t, { J: () => u })
    var n = a("alUj"),
      l = a("niyd"),
      s = a("on57"),
      o = a("rS3J"),
      i = a("GwrJ"),
      r = a("qG9z"),
      d = a("AdJ5")
    function u(e) {
      let t,
        a,
        u,
        c,
        m,
        h,
        g = (0, l.c)(28),
        {
          text: f,
          ref: p,
          className: x,
          components: y,
          directives: b,
          externalLinkContextMenuConversationId: v,
          markdownClassName: A,
          cwd: _,
          hostId: j,
          hasSerializedParagraphs: S,
          pluginMentionPresentation: w,
          renderMath: I,
          textStyle: M,
          variant: C,
        } = e,
        T = void 0 !== S && S,
        N = void 0 === C ? "default" : C
      ;(g[0] !== x ? ((t = (0, s.A)("text-size-chat whitespace-pre-wrap", x)), (g[0] = x), (g[1] = t)) : (t = g[1]),
        g[2] !== T || g[3] !== A || g[4] !== N
          ? ((a = (0, s.A)(
              "[&_ol[data-markdown-task-list]]:!ps-6 [&_ul]:!ps-6",
              "user-message" === N
                ? (0, s.A)("rich-text-user-turn", T ? "rich-text-serialized-paragraphs" : "[&>p]:!m-0 [&>p+p]:!mt-5")
                : "[&_li+li]:!mt-0 [&_li>ol]:!mt-0 [&_li>p+p]:!mt-0 [&_li>ul]:!mt-0 [&_p]:!m-0 [&_p+p]:!mt-5",
              "compact" === N &&
                "![--markdown-font-size:var(--text-sm)] ![--markdown-line-height:var(--leading-relaxed)] !text-secondary",
              A,
            )),
            (g[2] = T),
            (g[3] = A),
            (g[4] = N),
            (g[5] = a))
          : (a = g[5]))
      let k = "user-message" === N && T ? r.c : void 0,
        E = null != v
      return (
        g[6] !== M || g[7] !== N
          ? ((u = M ?? ("user-message" === N ? { tone: "user-message" } : void 0)), (g[6] = M), (g[7] = N), (g[8] = u))
          : (u = g[8]),
        g[9] !== f ? ((c = (0, o.L0)(f)), (g[9] = f), (g[10] = c)) : (c = g[10]),
        g[11] !== y ||
        g[12] !== _ ||
        g[13] !== b ||
        g[14] !== v ||
        g[15] !== j ||
        g[16] !== w ||
        g[17] !== I ||
        g[18] !== a ||
        g[19] !== k ||
        g[20] !== E ||
        g[21] !== u ||
        g[22] !== c
          ? ((m = (0, n.jsx)(i.Markdown, {
              className: a,
              components: y,
              conversationId: v,
              cwd: _,
              directives: b,
              extensions: d.b,
              hostId: j,
              pluginMentionPresentation: w,
              renderMath: I,
              renderRoot: k,
              isBrowserEnabled: E,
              repairOrderedLists: !1,
              textStyle: u,
              children: c,
            })),
            (g[11] = y),
            (g[12] = _),
            (g[13] = b),
            (g[14] = v),
            (g[15] = j),
            (g[16] = w),
            (g[17] = I),
            (g[18] = a),
            (g[19] = k),
            (g[20] = E),
            (g[21] = u),
            (g[22] = c),
            (g[23] = m))
          : (m = g[23]),
        g[24] !== p || g[25] !== t || g[26] !== m
          ? ((h = (0, n.jsx)("div", { ref: p, className: t, children: m })),
            (g[24] = p),
            (g[25] = t),
            (g[26] = m),
            (g[27] = h))
          : (h = g[27]),
        h
      )
    }
  },
  DIdv(e, t, a) {
    var n = a("w7Qu"),
      l = a("bWX0"),
      s = a("v2mk"),
      o = a("PABA")
    let i = /^external-gdrive:file:([A-Za-z0-9_-]+)$/u,
      r = new Set([
        "c",
        "conf",
        "cpp",
        "css",
        "go",
        "h",
        "hpp",
        "java",
        "js",
        "json",
        "jsonl",
        "jsx",
        "log",
        "py",
        "rb",
        "rs",
        "sh",
        "ts",
        "tsx",
        "txt",
        "xml",
        "yaml",
        "yml",
      ]),
      d = new Set([
        "application/javascript",
        "application/json",
        "application/ld+json",
        "application/x-javascript",
        "application/x-ndjson",
        "application/xml",
        "application/yaml",
        "application/yml",
        "text/javascript",
      ]),
      u = new Map([
        ["application/x-ipynb+json", "ipynb"],
        ["application/vnd.ms-excel.sheet.macroenabled.12", "xlsx"],
        ...o.f.map(({ officeMimeType: e, importKind: t }) => [e, t]),
        ["text/csv", "csv"],
        ["text/tab-separated-values", "tsv"],
      ])
    function c(e) {
      let t = m(e)
      if (null != t) {
        let e = u.get(t)
        if (null != e) return e
      }
      let a = (null == e.file_extension ? null : (0, n.Yg)(`file.${e.file_extension}`)) ?? (0, n.Yg)(e.file_name)
      return (0, s.E)(a, "pdf", "tex") ? null : a
    }
    function m(e) {
      return e.mime_type?.split(";")[0]?.trim().toLowerCase() || null
    }
    a.d(
      t,
      {},
      {
        CR: function (e, { canStreamVideo: t = !1 } = {}) {
          var a, n, o, i
          let u, h, g
          if ("deep_research_report" === e.library_artifact_type) return "deep-research"
          let f = e.file_extension ? `${e.file_name}.${e.file_extension}` : e.file_name
          if (t && ("video" === e.library_file_category || m(e)?.startsWith("video/") || /\.(?:mp4|webm)$/iu.test(f)))
            return "video"
          if (((u = m((a = e))), "image" === a.library_file_category || u?.startsWith("image/") === !0)) return "image"
          if (
            ((h = m((n = e))), "pdf" === n.library_file_category || "application/pdf" === h || (0, l.ZH)(n.file_name))
          )
            return "pdf"
          if (null != c(e)) return "artifact"
          if ((0, l.e$)(f) || "text/markdown" === m(e)) return "markdown"
          let p = (0, l.Zo)(f)
          return (0, s.E)(p, "html", "htm") || "text/html" === m(e)
            ? "html"
            : ((o = e),
                (i = p),
                (g = m(o)),
                "text" === o.library_file_category ||
                  g?.startsWith("text/") === !0 ||
                  (null != g && d.has(g)) ||
                  (null != i && r.has(i)))
              ? "text"
              : "unsupported"
        },
        FE: c,
        ZB: function (e, t) {
          let a = (0, l.Zo)(e),
            n = (0, s.E)(a, "json", "py") ? a : t.file_extension?.replace(/^\./u, "").toLowerCase(),
            o = m(t)
          return "json" === n || (0, s.E)(o, "application/json", "application/ld+json")
            ? "json"
            : "py" === n || (0, s.E)(o, "text/x-python", "text/x-script.python")
              ? "python"
              : null
        },
        gv: function ({ fileId: e, mimeType: t, sourceUrl: a }) {
          let n = i.exec(e)?.[1],
            l = (0, o.C)(t)?.path
          if (null == n || null == l) return null
          let s = `https://docs.google.com/${l}/d/${n}/preview`
          if (null == a) return s
          if (!URL.canParse(a)) return null
          let r = new URL(a),
            d = r.searchParams.get("resourcekey")
          return null == d
            ? s
            : "https://docs.google.com" !== r.origin && "https://drive.google.com" !== r.origin
              ? null
              : `${s}?${new URLSearchParams({ resourcekey: d })}`
        },
      },
    )
  },
  yuJX(e, t, a) {
    a.d(t, { B: () => m })
    var n = a("alUj"),
      l = a("niyd"),
      s = a("Uokk"),
      o = a("To5n"),
      i = a("fyx9"),
      r = a("ygO2"),
      d = a("FrrB"),
      u = a("otBc")
    a("AApV")
    var c = (e) =>
      (0, n.jsxs)("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: 48,
        height: 48,
        viewBox: "0 0 48 48",
        fill: "currentColor",
        focusable: "false",
        ...e,
        children: [
          (0, n.jsxs)("mask", {
            id: "scheduled-landing-calendar-cutout",
            maskUnits: "userSpaceOnUse",
            x: 0,
            y: 0,
            width: 48,
            height: 48,
            children: [
              (0, n.jsx)("rect", { width: 48, height: 48, fill: "white" }),
              (0, n.jsx)("rect", { x: 8.61035, y: 16.5, width: 30.81, height: 9, fill: "black" }),
            ],
          }),
          (0, n.jsx)("path", {
            d: "M32.002 4.42383C32.8711 4.42462 33.5781 5.13064 33.5781 6V7.4209H34.9814C39.1646 7.4214 42.5547 10.8138 42.5547 14.9971V34.998C42.5534 39.1802 39.1638 42.5708 34.9814 42.5713H13.0205C8.83776 42.5713 5.44565 39.1805 5.44434 34.998V14.9971C5.44434 10.8135 8.83695 7.4209 13.0205 7.4209H14.4238V6C14.4238 5.13015 15.1302 4.42383 16 4.42383C16.8698 4.42383 17.5762 5.13015 17.5762 6V7.4209H30.4258V6C30.4258 5.13015 31.1321 4.42383 32.002 4.42383ZM8.59668 22.5645V34.998C8.598 37.4408 10.5775 39.4219 13.0205 39.4219H34.9814C37.4241 39.4214 39.404 37.4405 39.4053 34.998V22.5645H8.59668ZM13.0205 10.5732C10.5767 10.5732 8.59668 12.5532 8.59668 14.9971V19.4121H39.4053V14.9971C39.4053 12.5535 37.4249 10.5737 34.9814 10.5732H33.5781V12.9932C33.5781 13.8625 32.8711 14.5685 32.002 14.5693C31.1321 14.5693 30.4258 13.863 30.4258 12.9932V10.5732H17.5762V12.9932C17.5762 13.863 16.8698 14.5693 16 14.5693C15.1302 14.5693 14.4238 13.863 14.4238 12.9932V10.5732H13.0205Z",
            fillRule: "evenodd",
            clipRule: "evenodd",
            mask: "url(#scheduled-landing-calendar-cutout)",
          }),
          (0, n.jsx)("path", {
            d: "M30.8115 19.1958C31.5439 19.7112 31.7198 20.7228 31.2044 21.4552L23.5018 32.401C23.2185 32.8035 22.7678 33.0556 22.2766 33.0863C21.7854 33.1169 21.3068 32.9228 20.9757 32.5586L16.9217 28.0992C16.3193 27.4365 16.3681 26.4109 17.0308 25.8085C17.6935 25.2061 18.7191 25.2549 19.3215 25.9176L22.0142 28.8795L28.5521 19.5887C29.0675 18.8563 30.0791 18.6804 30.8115 19.1958Z",
            fillRule: "evenodd",
            clipRule: "evenodd",
          }),
        ],
      })
    function m() {
      let e,
        t,
        a,
        m,
        h,
        g,
        f = (0, l.c)(8),
        p = (0, o.Zp)()
      return (
        f[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(c, { "aria-hidden": !0, className: "text-tertiary" })), (f[0] = e))
          : (e = f[0]),
        f[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)("h1", {
              className: "text-[18px] leading-[26px] font-normal text-default",
              children: (0, n.jsx)(s.A, { id: "scheduled.landing.title", defaultMessage: "Schedule a task" }),
            })),
            (f[1] = t))
          : (t = f[1]),
        f[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, n.jsxs)("div", {
              className: "flex flex-col items-center gap-3",
              children: [
                e,
                (0, n.jsxs)("div", {
                  className: "flex flex-col items-center gap-0.5",
                  children: [
                    t,
                    (0, n.jsx)("p", {
                      className: "text-[14px] leading-5 font-normal text-tertiary",
                      children: (0, n.jsx)(s.A, {
                        id: "scheduled.landing.description",
                        defaultMessage: "ChatGPT can take care of ongoing tasks so you don\u2019t have to.",
                      }),
                    }),
                  ],
                }),
              ],
            })),
            (f[2] = a))
          : (a = f[2]),
        f[3] !== p
          ? ((m = () => {
              p(`${(0, i.d0)()}?automationMode=create`)
            }),
            (f[3] = p),
            (f[4] = m))
          : (m = f[4]),
        f[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, n.jsx)(s.A, { id: "scheduled.landing.newTask", defaultMessage: "New task" })), (f[5] = h))
          : (h = f[5]),
        f[6] !== m
          ? ((g = (0, n.jsx)("div", {
              className: "@container h-full min-h-0 overflow-y-auto",
              children: (0, n.jsx)(d.A, {
                className: "min-h-full pb-11 select-none",
                contentClassName: "max-w-[46.125rem]! gap-11",
                title: a,
                actions: (0, n.jsx)(u.n, {
                  emptyState: (0, n.jsx)(r.$, {
                    color: "primary",
                    size: "dialogAction",
                    radius: "full",
                    onClick: m,
                    children: h,
                  }),
                }),
              }),
            })),
            (f[6] = m),
            (f[7] = g))
          : (g = f[7]),
        g
      )
    }
  },
  otBc(e, t, a) {
    var n = a("alUj"),
      l = a("niyd"),
      s = a("fo2r"),
      o = a("AApV"),
      i = a("VsZQ"),
      r = a("To5n"),
      d = a("c7WY"),
      u = a("n7N2"),
      c = a("OOaz"),
      m = a("jAnS"),
      h = a("SGsN"),
      g = a("OWtl")
    a.d(
      t,
      {},
      {
        n: function (e) {
          let t,
            a,
            f,
            p,
            x = (0, l.c)(17),
            { renderSuggestions: y, selectSuggestions: b, emptyState: v, onSelectExample: A, visible: _ } = e,
            j = void 0 === _ || _,
            S = (0, s.gh)(g.u),
            w = (0, i.A)(),
            I = (0, r.Zp)(),
            [M, C] = (0, o.useState)(c.co),
            [T, N] = (0, o.useState)(null),
            k = (0, o.useRef)(null)
          ;(x[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = () => () => {
                ;(k.current?.abort(), (k.current = null), N(null), C((0, c.co)()))
              }),
              (a = []),
              (x[0] = t),
              (x[1] = a))
            : ((t = x[0]), (a = x[1])),
            (0, o.useEffect)(t, a))
          let E = null != T
          return (
            x[2] !== M || x[3] !== w || x[4] !== I || x[5] !== S
              ? ((f = (e, t) => {
                  if (null != k.current) return
                  let a = new AbortController()
                  ;((k.current = a),
                    N(e.announcement_id),
                    (0, d.Ev)(S, { conversationId: M, suggestion: e, flowId: t, signal: a.signal })
                      .then((e) => {
                        a.signal.aborted ||
                          I((0, m.mv)(e), { state: { sidebarArea: "scheduled", sidebarAutomationRecommendation: !0 } })
                      })
                      .catch(() => {
                        a.signal.aborted ||
                          S.get(h.Id).danger(
                            w.formatMessage({
                              id: "automations.scheduled.recommendation.error",
                              defaultMessage: "Couldn\u2019t start this suggested task",
                            }),
                            { errorAnalytics: { toastId: "automations.scheduled.recommendation.error" } },
                          )
                      })
                      .finally(() => {
                        k.current === a && ((k.current = null), a.signal.aborted || N(null))
                      }))
                }),
                (x[2] = M),
                (x[3] = w),
                (x[4] = I),
                (x[5] = S),
                (x[6] = f))
              : (f = x[6]),
            x[7] !== M ||
            x[8] !== v ||
            x[9] !== A ||
            x[10] !== T ||
            x[11] !== y ||
            x[12] !== b ||
            x[13] !== E ||
            x[14] !== f ||
            x[15] !== j
              ? ((p = (0, n.jsx)(u.X, {
                  visible: j,
                  renderSuggestions: y,
                  selectSuggestions: b,
                  emptyState: v,
                  conversationId: M,
                  disabled: E,
                  pendingRecommendationId: T,
                  onSelectExample: A,
                  onSelect: f,
                })),
                (x[7] = M),
                (x[8] = v),
                (x[9] = A),
                (x[10] = T),
                (x[11] = y),
                (x[12] = b),
                (x[13] = E),
                (x[14] = f),
                (x[15] = j),
                (x[16] = p))
              : (p = x[16]),
            p
          )
        },
      },
    )
  },
  hobO(e, t, a) {
    var n = a("alUj"),
      l = a("niyd"),
      s = a("wBBm"),
      o = a("on57"),
      i = a("Uokk"),
      r = a("ygO2"),
      d = a("OXR4"),
      u = a("fUne"),
      c = a("mUDD"),
      m = a("RNul"),
      h = a("EXS8"),
      g = a("HRVs"),
      f = a("NsWj"),
      p = a("W2xS"),
      x = a("Umiv")
    let y = "font-semibold",
      b = (0, g.j$)({
        conversationId: null,
        isBrowserEnabled: !1,
        openFileLinksInSidePanel: !1,
        openTarget: "external-browser",
      })
    function v(e) {
      let t,
        a,
        s,
        i,
        r,
        d,
        u = (0, l.c)(15),
        { children: c, className: m, surfaceClassName: h, scrollClassName: g } = e
      return (
        u[0] !== m ? ((t = (0, o.A)("flex h-full min-h-0 flex-col pt-4", m)), (u[0] = m), (u[1] = t)) : (t = u[1]),
        u[2] !== h
          ? ((a = (0, o.A)(
              "flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-border/70 bg-surface-secondary/40",
              h,
            )),
            (u[2] = h),
            (u[3] = a))
          : (a = u[3]),
        u[4] !== g ? ((s = (0, o.A)("h-full min-h-0 overflow-y-auto", g)), (u[4] = g), (u[5] = s)) : (s = u[5]),
        u[6] !== c || u[7] !== s
          ? ((i = (0, n.jsx)("div", { className: s, children: c })), (u[6] = c), (u[7] = s), (u[8] = i))
          : (i = u[8]),
        u[9] !== a || u[10] !== i
          ? ((r = (0, n.jsx)("div", { className: a, children: i })), (u[9] = a), (u[10] = i), (u[11] = r))
          : (r = u[11]),
        u[12] !== t || u[13] !== r
          ? ((d = (0, n.jsx)("div", { className: t, children: r })), (u[12] = t), (u[13] = r), (u[14] = d))
          : (d = u[14]),
        d
      )
    }
    function A(e) {
      let t,
        a,
        s,
        o,
        r = (0, l.c)(8),
        { files: u } = e
      if (0 === u.length) return null
      let c = u.length
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)(i.A, { id: "plugins.skillDetails.files.heading", defaultMessage: "Included files" })),
            (r[0] = t))
          : (t = r[0]),
        r[1] !== u ? ((a = u.map(_)), (r[1] = u), (r[2] = a)) : (a = r[2]),
        r[3] !== a
          ? ((s = (0, n.jsx)("ul", {
              className: "flex flex-col gap-2 font-mono text-sm break-all select-text",
              children: a,
            })),
            (r[3] = a),
            (r[4] = s))
          : (s = r[4]),
        r[5] !== u.length || r[6] !== s
          ? ((o = (0, n.jsx)(d.J, { count: c, title: t, children: s })), (r[5] = u.length), (r[6] = s), (r[7] = o))
          : (o = r[7]),
        o
      )
    }
    function _(e) {
      return (0, n.jsx)("li", { children: e.relative_path }, e.relative_path)
    }
    function j(e) {
      let t,
        a = (0, l.c)(6),
        { markdown: s, omitTitle: o, shouldBlockExternalEgress: i } = e,
        r = void 0 !== o && o,
        d = void 0 !== i && i
      if (a[0] !== s || a[1] !== r || a[2] !== d) {
        let e,
          l,
          o = (0, f.oY)((0, p.B)(s).trimStart(), void 0)
        ;(a[4] === Symbol.for("react.memo_cache_sentinel") ? ((e = { a: b, h1: S, h2: w }), (a[4] = e)) : (e = a[4]),
          a[5] === Symbol.for("react.memo_cache_sentinel") ? ((l = { kind: "small" }), (a[5] = l)) : (l = a[5]),
          (t = (0, n.jsx)(h.T, {
            className: "text-sm",
            components: e,
            cwd: null,
            externalResourcePolicy: d ? "restricted" : "allow",
            textStyle: l,
            tokens: r && o[0]?.type === "heading" && 1 === o[0].depth ? o.slice(1) : o,
          })),
          (a[0] = s),
          (a[1] = r),
          (a[2] = d),
          (a[3] = t))
      } else t = a[3]
      return t
    }
    function S(e) {
      let t,
        a,
        s,
        i,
        r,
        d = (0, l.c)(10)
      return (
        d[0] !== e
          ? (({ children: t, className: a, ...s } = e), (d[0] = e), (d[1] = t), (d[2] = a), (d[3] = s))
          : ((t = d[1]), (a = d[2]), (s = d[3])),
        d[4] !== a ? ((i = (0, o.A)(y, "heading-base mt-4 mb-2", a)), (d[4] = a), (d[5] = i)) : (i = d[5]),
        d[6] !== t || d[7] !== s || d[8] !== i
          ? ((r = (0, n.jsx)("h1", { ...s, className: i, children: t })),
            (d[6] = t),
            (d[7] = s),
            (d[8] = i),
            (d[9] = r))
          : (r = d[9]),
        r
      )
    }
    function w(e) {
      let t,
        a,
        s,
        i,
        r,
        d = (0, l.c)(10)
      return (
        d[0] !== e
          ? (({ children: t, className: a, ...s } = e), (d[0] = e), (d[1] = t), (d[2] = a), (d[3] = s))
          : ((t = d[1]), (a = d[2]), (s = d[3])),
        d[4] !== a ? ((i = (0, o.A)(y, "text-sm mt-3 mb-1.5", a)), (d[4] = a), (d[5] = i)) : (i = d[5]),
        d[6] !== t || d[7] !== s || d[8] !== i
          ? ((r = (0, n.jsx)("h2", { ...s, className: i, children: t })),
            (d[6] = t),
            (d[7] = s),
            (d[8] = i),
            (d[9] = r))
          : (r = d[9]),
        r
      )
    }
    a.d(
      t,
      {},
      {
        FG: function (e) {
          let t,
            a,
            o,
            d,
            u,
            c,
            h = (0, l.c)(29),
            {
              hostId: g,
              isOpen: f,
              remotePluginSkill: p,
              remotePluginVersion: y,
              skillPath: b,
              titleText: _,
              presentation: S,
            } = e,
            w = void 0 === S ? "preview" : S,
            I = null != b || null != p,
            M = f && I
          h[0] !== g || h[1] !== p || h[2] !== y || h[3] !== b || h[4] !== M || h[5] !== _
            ? ((t = { hostId: g, path: b, remotePluginSkill: p, remotePluginVersion: y, expectedTitle: _, enabled: M }),
              (h[0] = g),
              (h[1] = p),
              (h[2] = y),
              (h[3] = b),
              (h[4] = M),
              (h[5] = _),
              (h[6] = t))
            : (t = h[6])
          let { contents: C, markdown: T, includedFiles: N, isFetching: k, error: E, refetch: O } = (0, x.q)(t)
          h[7] !== O
            ? ((a = {
                networkMode: "always",
                mutationFn: async () => {
                  await O()
                },
              }),
              (h[7] = O),
              (h[8] = a))
            : (a = h[8])
          let { mutate: U, isPending: R } = (0, s.n)(a),
            D = null != E || (f && !I)
          if (k && !R) {
            let e
            ;(h[9] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsxs)("div", {
                  className: "flex items-center gap-2 text-sm text-secondary",
                  children: [
                    (0, n.jsx)(m.y, { className: "icon-xs" }),
                    (0, n.jsx)(i.A, { id: "skills.card.loadingContents", defaultMessage: "Loading skill contents..." }),
                  ],
                })),
                (h[9] = e))
              : (e = h[9]),
              (o = e))
          } else if (D || R) {
            let e, t, a
            ;(h[10] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(i.A, {
                  id: "skills.card.contentsError",
                  defaultMessage: "Unable to load skill contents.",
                })),
                (h[10] = e))
              : (e = h[10]),
              h[11] !== I || h[12] !== R || h[13] !== U
                ? ((t = I
                    ? (0, n.jsx)(r.$, {
                        color: "secondary",
                        loading: R,
                        onClick: () => U(),
                        children: (0, n.jsx)(i.A, { id: "skills.card.retryContents", defaultMessage: "Retry" }),
                      })
                    : null),
                  (h[11] = I),
                  (h[12] = R),
                  (h[13] = U),
                  (h[14] = t))
                : (t = h[14]),
              h[15] !== t
                ? ((a = (0, n.jsxs)("div", {
                    className: "flex items-center justify-between gap-4 text-sm text-secondary",
                    children: [e, t],
                  })),
                  (h[15] = t),
                  (h[16] = a))
                : (a = h[16]),
              (o = a))
          } else if (0 === T.trim().length) {
            let e
            ;(h[17] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)("div", {
                  className: "text-sm text-secondary",
                  children: (0, n.jsx)(i.A, {
                    id: "skills.card.emptyContents",
                    defaultMessage: "No instructions available yet",
                  }),
                })),
                (h[17] = e))
              : (e = h[17]),
              (o = e))
          } else {
            let e,
              t = "contents" === w ? (C ?? T) : T
            ;(h[18] !== t ? ((e = (0, n.jsx)(j, { markdown: t })), (h[18] = t), (h[19] = e)) : (e = h[19]), (o = e))
          }
          if ("contents" === w) {
            let e
            return (
              h[20] !== o ? ((e = (0, n.jsx)(n.Fragment, { children: o })), (h[20] = o), (h[21] = e)) : (e = h[21]),
              e
            )
          }
          h[22] !== o
            ? ((d = (0, n.jsx)(v, { scrollClassName: "p-4", children: o })), (h[22] = o), (h[23] = d))
            : (d = h[23])
          let P = d
          return k || null == N || 0 === N.length
            ? P
            : (h[24] !== N ? ((u = (0, n.jsx)(A, { files: N })), (h[24] = N), (h[25] = u)) : (u = h[25]),
              h[26] !== P || h[27] !== u
                ? ((c = (0, n.jsxs)("div", { className: "flex min-h-0 flex-col gap-6", children: [P, u] })),
                  (h[26] = P),
                  (h[27] = u),
                  (h[28] = c))
                : (c = h[28]),
              c)
        },
        Rv: function (e) {
          let t,
            a,
            s,
            o = (0, l.c)(8),
            { badge: i, kind: r, title: d } = e
          return (
            o[0] !== d
              ? ((t = (0, n.jsx)("div", { className: "min-w-0 truncate", children: d })), (o[0] = d), (o[1] = t))
              : (t = o[1]),
            o[2] !== r
              ? ((a = (0, n.jsx)("div", {
                  className: "heading-dialog shrink-0 font-normal text-secondary",
                  children: r,
                })),
                (o[2] = r),
                (o[3] = a))
              : (a = o[3]),
            o[4] !== i || o[5] !== t || o[6] !== a
              ? ((s = (0, n.jsxs)("div", { className: "flex min-w-0 items-center gap-2", children: [t, i, a] })),
                (o[4] = i),
                (o[5] = t),
                (o[6] = a),
                (o[7] = s))
              : (s = o[7]),
            s
          )
        },
        SO: v,
        d5: function (e) {
          let t,
            a,
            s,
            d,
            m,
            h,
            g,
            f,
            p,
            x,
            y,
            b,
            v = (0, l.c)(43),
            {
              icon: A,
              iconShape: _,
              title: j,
              titleText: S,
              headerActions: w,
              description: I,
              isOpen: M,
              onOpenChange: C,
              onFocus: T,
              onCloseAutoFocus: N,
              footer: k,
              hideFooter: E,
              size: O,
              variant: U,
              children: R,
            } = e,
            D = void 0 === _ ? "circle" : _,
            P = void 0 !== E && E,
            L = void 0 === O ? "editor" : O,
            F = null != R
          ;(F && (t = "editor" === L ? "full" : "scrollable"),
            v[0] !== I ? ((a = null == I ? { "aria-describedby": void 0 } : {}), (v[0] = I), (v[1] = a)) : (a = v[1]),
            v[2] !== N || v[3] !== T || v[4] !== a
              ? ((s = { onFocus: T, onCloseAutoFocus: N, ...a }), (v[2] = N), (v[3] = T), (v[4] = a), (v[5] = s))
              : (s = v[5]))
          let G = F ? L : "wide",
            q = t
          ;(v[6] !== I
            ? ((d = "string" == typeof I ? (0, n.jsx)(u.rr, { className: "sr-only", children: I }) : null),
              (v[6] = I),
              (v[7] = d))
            : (d = v[7]),
            v[8] !== A || v[9] !== D
              ? ((m =
                  null == A
                    ? null
                    : (0, n.jsx)("span", {
                        className: (0, o.A)(
                          "flex h-10 w-10 shrink-0 items-center justify-center border border-default text-secondary",
                          "rounded" === D ? "rounded-lg" : "rounded-full",
                        ),
                        children: A,
                      })),
                (v[8] = A),
                (v[9] = D),
                (v[10] = m))
              : (m = v[10]),
            v[11] !== j || v[12] !== S
              ? ((h = (0, n.jsx)(u.L3, {
                  asChild: !0,
                  children: (0, n.jsx)("div", { "aria-label": S, role: "heading", "aria-level": 2, children: j }),
                })),
                (v[11] = j),
                (v[12] = S),
                (v[13] = h))
              : (h = v[13]))
          let B = null != w && null == A && "pe-32"
          return (
            v[14] !== B ? ((g = (0, o.A)("text-default", B)), (v[14] = B), (v[15] = g)) : (g = v[15]),
            v[16] !== I || v[17] !== h || v[18] !== g || v[19] !== m
              ? ((f = (0, n.jsx)(c.OO, {
                  children: (0, n.jsx)(c.c7, {
                    icon: m,
                    iconClassName: "h-auto w-auto rounded-none border-0 !p-0",
                    iconBackgroundClassName: "bg-transparent",
                    title: h,
                    subtitle: I,
                    titleClassName: g,
                    subtitleTone: "secondary",
                    subtitleClassName: "text-lg",
                  }),
                })),
                (v[16] = I),
                (v[17] = h),
                (v[18] = g),
                (v[19] = m),
                (v[20] = f))
              : (f = v[20]),
            v[21] !== R || v[22] !== F || v[23] !== L
              ? ((p = F
                  ? (0, n.jsx)(c.OO, {
                      className: "min-h-0 flex-1",
                      children: (0, n.jsx)("div", {
                        className: (0, o.A)("overflow-y-auto", "editor" === L ? "h-full" : "flex min-h-0 flex-col"),
                        children: R,
                      }),
                    })
                  : null),
                (v[21] = R),
                (v[22] = F),
                (v[23] = L),
                (v[24] = p))
              : (p = v[24]),
            v[25] !== k || v[26] !== P || v[27] !== C
              ? ((x = P
                  ? null
                  : (0, n.jsx)(c.Es, {
                      children:
                        k ||
                        (0, n.jsx)(r.$, {
                          color: "ghost",
                          size: "toolbar",
                          onClick: () => C(!1),
                          children: (0, n.jsx)(i.A, { id: "common.close", defaultMessage: "Close" }),
                        }),
                    })),
                (v[25] = k),
                (v[26] = P),
                (v[27] = C),
                (v[28] = x))
              : (x = v[28]),
            v[29] !== t || v[30] !== f || v[31] !== p || v[32] !== x || v[33] !== d
              ? ((y = (0, n.jsxs)(c.R4, { size: q, children: [d, f, p, x] })),
                (v[29] = t),
                (v[30] = f),
                (v[31] = p),
                (v[32] = x),
                (v[33] = d),
                (v[34] = y))
              : (y = v[34]),
            v[35] !== w || v[36] !== M || v[37] !== C || v[38] !== y || v[39] !== s || v[40] !== G || v[41] !== U
              ? ((b = (0, n.jsx)(u.lG, {
                  headerActions: w,
                  open: M,
                  onOpenChange: C,
                  contentProps: s,
                  size: G,
                  variant: U,
                  children: y,
                })),
                (v[35] = w),
                (v[36] = M),
                (v[37] = C),
                (v[38] = y),
                (v[39] = s),
                (v[40] = G),
                (v[41] = U),
                (v[42] = b))
              : (b = v[42]),
            b
          )
        },
        dh: j,
      },
    )
  },
}
//# sourceMappingURL=215702.f03a403e15.js.map
