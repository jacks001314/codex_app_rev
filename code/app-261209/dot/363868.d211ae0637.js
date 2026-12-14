export const __rspack_esm_ids = [363868]
export const __webpack_modules__ = {
  FROa(e, a, n) {
    var s = n("alUj"),
      o = n("niyd"),
      c = n("on57"),
      l = n("AApV"),
      t = n("Uokk"),
      i = n("wD9O"),
      r = n("fUne"),
      d = n("mUDD"),
      h = n("bVeK")
    function u(e) {
      let a,
        n,
        c,
        l,
        d = (0, o.c)(10),
        { children: u, open: m, onOpenChange: f, style: b } = e,
        p = (0, i.dz)(),
        x = `min(22rem, calc((100dvw - 2rem) / ${p}))`
      return (
        d[0] !== b || d[1] !== x
          ? ((a = { "aria-describedby": void 0, style: { maxWidth: x, ...b } }), (d[0] = b), (d[1] = x), (d[2] = a))
          : (a = d[2]),
        d[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)(h.n0N, { className: "text-codex-icon" })), (d[3] = n))
          : (n = d[3]),
        d[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, s.jsxs)(r.HM, {
              autoFocus: !0,
              className:
                "absolute end-6 top-6 flex size-9 cursor-interaction items-center justify-center rounded-full bg-(--app-color-background-elevated-tertiary-opaque) leading-none no-drag hover:bg-secondary-ghost-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
              onClick: g,
              children: [
                n,
                (0, s.jsx)("span", {
                  className: "sr-only",
                  children: (0, s.jsx)(t.A, { id: "codex.dialog.closeButton", defaultMessage: "Close dialog" }),
                }),
              ],
            })),
            (d[4] = c))
          : (c = d[4]),
        d[5] !== u || d[6] !== f || d[7] !== m || d[8] !== a
          ? ((l = (0, s.jsxs)(r.lG, {
              open: m,
              onOpenChange: f,
              showDialogClose: !1,
              contentProps: a,
              children: [u, c],
            })),
            (d[5] = u),
            (d[6] = f),
            (d[7] = m),
            (d[8] = a),
            (d[9] = l))
          : (l = d[9]),
        l
      )
    }
    function g(e) {
      return e.stopPropagation()
    }
    n.d(
      a,
      {},
      {
        At: "min(720px, calc(100vh - 2rem))",
        YM: function (e) {
          let a,
            n,
            t,
            r,
            d,
            h = (0, o.c)(17),
            { children: g, loading: m, onOpenChange: f } = e,
            [b, p] = (0, l.useState)(null),
            x = (0, i.dz)()
          ;(h[0] !== b || h[1] !== x
            ? ((a = null == b ? void 0 : { height: `min(${b}px, calc((100dvh - 2rem) / ${x}))` }),
              (h[0] = b),
              (h[1] = x),
              (h[2] = a))
            : (a = h[2]),
            h[3] !== b || h[4] !== m
              ? ((n = (e) => {
                  !m && null == b && null != e && e.offsetHeight > 0 && p(e.offsetHeight)
                }),
                (h[3] = b),
                (h[4] = m),
                (h[5] = n))
              : (n = h[5]))
          let y = m || null != b,
            j = null != b
          return (
            h[6] !== y || h[7] !== j
              ? ((t = (0, c.A)({ "h-full": y, "overflow-y-auto": j })), (h[6] = y), (h[7] = j), (h[8] = t))
              : (t = h[8]),
            h[9] !== g || h[10] !== n || h[11] !== t
              ? ((r = (0, s.jsx)("div", { ref: n, className: t, children: g })),
                (h[9] = g),
                (h[10] = n),
                (h[11] = t),
                (h[12] = r))
              : (r = h[12]),
            h[13] !== f || h[14] !== a || h[15] !== r
              ? ((d = (0, s.jsx)(u, { open: !0, onOpenChange: f, style: a, children: r })),
                (h[13] = f),
                (h[14] = a),
                (h[15] = r),
                (h[16] = d))
              : (d = h[16]),
            d
          )
        },
        ns: u,
        sg: function (e) {
          let a,
            n,
            c,
            l = (0, o.c)(9)
          return (
            l[0] !== e.icon
              ? ((a = (0, s.jsx)("span", {
                  className:
                    "relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-[calc(var(--spacing)*5)] border border-subtle bg-surface shadow-sm",
                  children: e.icon,
                })),
                (l[0] = e.icon),
                (l[1] = a))
              : (a = l[1]),
            l[2] !== e.subtitle || l[3] !== e.subtitleClassName || l[4] !== e.title
              ? ((n = (0, s.jsx)(d.c7, {
                  className: "w-full",
                  title: e.title,
                  titleSize: "base",
                  titleClassName: "text-lg leading-6.5",
                  subtitle: e.subtitle,
                  subtitleSize: "sm",
                  subtitleTone: "secondary",
                  subtitleClassName: e.subtitleClassName,
                })),
                (l[2] = e.subtitle),
                (l[3] = e.subtitleClassName),
                (l[4] = e.title),
                (l[5] = n))
              : (n = l[5]),
            l[6] !== a || l[7] !== n
              ? ((c = (0, s.jsxs)("div", {
                  className: "flex w-full flex-col items-center gap-4 text-center select-none",
                  children: [a, n],
                })),
                (l[6] = a),
                (l[7] = n),
                (l[8] = c))
              : (c = l[8]),
            c
          )
        },
      },
    )
  },
  dta5(e, a, n) {
    n.d(a, { SharedDotManageLinkShare: () => f })
    var s = n("alUj"),
      o = n("niyd"),
      c = n("wBBm"),
      l = n("Uokk"),
      t = n("FROa"),
      i = n("AApV"),
      r = n("F0xz")
    function d(e) {
      let a,
        n,
        c,
        t,
        d,
        h,
        u,
        g = (0, o.c)(18),
        { readOnly: m, onChange: f, disabled: b } = e,
        p = void 0 !== b && b,
        x = (0, i.useId)(),
        y = (0, i.useId)()
      return (
        g[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)(l.A, {
              id: "sharedDot.profile.linkSharing.readOnly",
              defaultMessage: "Read-only access",
            })),
            (g[0] = a))
          : (a = g[0]),
        g[1] !== x
          ? ((n = (0, s.jsx)("label", { htmlFor: x, className: "text-sm font-medium", children: a })),
            (g[1] = x),
            (g[2] = n))
          : (n = g[2]),
        g[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, s.jsx)(l.A, {
              id: "sharedDot.profile.linkSharing.readOnlyDescription",
              defaultMessage:
                "When on, the {dot} can only read from this account. When off, it can also make changes that the connection and workspace allow.",
              values: { dot: "dot" },
            })),
            (g[3] = c))
          : (c = g[3]),
        g[4] !== y
          ? ((t = (0, s.jsx)("p", { id: y, className: "text-sm text-secondary", children: c })), (g[4] = y), (g[5] = t))
          : (t = g[5]),
        g[6] !== n || g[7] !== t
          ? ((d = (0, s.jsxs)("div", { className: "flex flex-col gap-1", children: [n, t] })),
            (g[6] = n),
            (g[7] = t),
            (g[8] = d))
          : (d = g[8]),
        g[9] !== y || g[10] !== p || g[11] !== f || g[12] !== m || g[13] !== x
          ? ((h = (0, s.jsx)(r.l, {
              id: x,
              className: "shrink-0",
              "aria-describedby": y,
              checked: m,
              disabled: p,
              onChange: f,
            })),
            (g[9] = y),
            (g[10] = p),
            (g[11] = f),
            (g[12] = m),
            (g[13] = x),
            (g[14] = h))
          : (h = g[14]),
        g[15] !== d || g[16] !== h
          ? ((u = (0, s.jsxs)("div", { className: "flex items-start justify-between gap-4", children: [d, h] })),
            (g[15] = d),
            (g[16] = h),
            (g[17] = u))
          : (u = g[17]),
        u
      )
    }
    var h = n("ygO2"),
      u = n("fUne"),
      g = n("mUDD"),
      m = n("PpgJ")
    function f(e) {
      let a,
        n,
        i,
        r,
        f,
        b,
        p,
        x,
        y,
        j,
        v,
        k,
        S,
        w,
        D,
        N = (0, o.c)(44),
        { connection: M, onChangeCapability: _, onDisconnect: A, onClose: C } = e
      N[0] !== _ || N[1] !== A
        ? ((a = { mutationFn: (e) => ("disconnect" === e ? A() : _(e)), retry: !1 }),
          (N[0] = _),
          (N[1] = A),
          (N[2] = a))
        : (a = N[2])
      let { mutate: R, isPending: L, isError: I, variables: T } = (0, c.n)(a),
        U = L && "disconnect" !== T ? T : M.capability
      ;(N[3] !== C
        ? ((n = (e) => {
            e || C()
          }),
          (N[3] = C),
          (N[4] = n))
        : (n = N[4]),
        N[5] !== M.displayName
          ? ((i = (0, s.jsx)(u.L3, {
              children: (0, s.jsx)(l.A, {
                id: "sharedDot.profile.linkSharing.manageTitle",
                defaultMessage: "Manage {serviceName} connection",
                values: { serviceName: M.displayName },
              }),
            })),
            (N[5] = M.displayName),
            (N[6] = i))
          : (i = N[6]),
        N[7] !== M.accountLabel
          ? ((r = (0, s.jsx)("span", { className: "text-default", children: M.accountLabel })),
            (N[7] = M.accountLabel),
            (N[8] = r))
          : (r = N[8]),
        N[9] !== M.sharerEmail
          ? ((f =
              null != M.sharerEmail
                ? (0, s.jsx)(l.A, {
                    id: "sharedDot.profile.linkSharing.sharedBy",
                    defaultMessage: "Shared by {email}",
                    values: { email: M.sharerEmail },
                  })
                : (0, s.jsx)(l.A, {
                    id: "sharedDot.profile.linkSharing.sharerUnavailable",
                    defaultMessage: "Sharer\u2019s email unavailable",
                  })),
            (N[9] = M.sharerEmail),
            (N[10] = f))
          : (f = N[10]),
        N[11] !== r || N[12] !== f
          ? ((b = (0, s.jsxs)("span", { className: "flex min-w-0 flex-col gap-1 break-words", children: [r, f] })),
            (N[11] = r),
            (N[12] = f),
            (N[13] = b))
          : (b = N[13]),
        N[14] !== i || N[15] !== b
          ? ((p = (0, s.jsx)(g.c7, { className: "pe-8", title: i, subtitle: b })),
            (N[14] = i),
            (N[15] = b),
            (N[16] = p))
          : (p = N[16]),
        N[17] !== U || N[18] !== M.canUpdate || N[19] !== M.linkSharingBlocked || N[20] !== L || N[21] !== R
          ? ((x = M.linkSharingBlocked
              ? (0, s.jsx)("p", { className: "text-sm text-secondary", children: (0, s.jsx)(m.c, {}) })
              : (0, s.jsx)(d, {
                  readOnly: "read_only" === U,
                  disabled: !M.canUpdate || L,
                  onChange: (e) => R(e ? "read_only" : "read_write"),
                })),
            (N[17] = U),
            (N[18] = M.canUpdate),
            (N[19] = M.linkSharingBlocked),
            (N[20] = L),
            (N[21] = R),
            (N[22] = x))
          : (x = N[22]),
        N[23] !== M.canDisconnect
          ? ((y = M.canDisconnect
              ? (0, s.jsx)("p", {
                  className: "text-sm text-secondary",
                  children: (0, s.jsx)(l.A, {
                    id: "sharedDot.profile.linkSharing.disconnectDescription",
                    defaultMessage: "Disconnecting stops sharing with this {dot}. Your own connection stays connected.",
                    values: { dot: "dot" },
                  }),
                })
              : (0, s.jsx)("p", {
                  className: "text-sm text-secondary",
                  children: (0, s.jsx)(l.A, {
                    id: "sharedDot.profile.linkSharing.ownerOnly",
                    defaultMessage:
                      "Only the person who shared this connection can change its settings or disconnect it.",
                  }),
                })),
            (N[23] = M.canDisconnect),
            (N[24] = y))
          : (y = N[24]),
        N[25] !== I
          ? ((j = I
              ? (0, s.jsx)("p", {
                  role: "alert",
                  className: "text-sm text-danger",
                  children: (0, s.jsx)(l.A, {
                    id: "sharedDot.profile.linkSharing.manageError",
                    defaultMessage: "Couldn\u2019t change this shared connection. Try again.",
                  }),
                })
              : null),
            (N[25] = I),
            (N[26] = j))
          : (j = N[26]))
      let O = !M.canDisconnect || L,
        z = L && "disconnect" === T
      return (
        N[27] !== R || N[28] !== C
          ? ((v = () => R("disconnect", { onSuccess: C })), (N[27] = R), (N[28] = C), (N[29] = v))
          : (v = N[29]),
        N[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = (0, s.jsx)(l.A, { id: "sharedDot.profile.linkSharing.disconnect", defaultMessage: "Disconnect" })),
            (N[30] = k))
          : (k = N[30]),
        N[31] !== O || N[32] !== z || N[33] !== v
          ? ((S = (0, s.jsx)(g.Es, {
              children: (0, s.jsx)(h.$, { color: "dangerOutline", disabled: O, loading: z, onClick: v, children: k }),
            })),
            (N[31] = O),
            (N[32] = z),
            (N[33] = v),
            (N[34] = S))
          : (S = N[34]),
        N[35] !== j || N[36] !== S || N[37] !== p || N[38] !== x || N[39] !== y
          ? ((w = (0, s.jsxs)(g.R4, { size: "viewport", className: "gap-6 p-6", children: [p, x, y, j, S] })),
            (N[35] = j),
            (N[36] = S),
            (N[37] = p),
            (N[38] = x),
            (N[39] = y),
            (N[40] = w))
          : (w = N[40]),
        N[41] !== w || N[42] !== n
          ? ((D = (0, s.jsx)(t.YM, { loading: !1, onOpenChange: n, children: w })),
            (N[41] = w),
            (N[42] = n),
            (N[43] = D))
          : (D = N[43]),
        D
      )
    }
  },
  PpgJ(e, a, n) {
    var s = n("alUj"),
      o = n("niyd"),
      c = n("JyQW"),
      l = n("oo8q"),
      t = n("AApV"),
      i = n("Uokk"),
      r = n("H5Qk"),
      d = n("VsZQ"),
      h = n("FvYa"),
      u = n("ygO2"),
      g = n("MrQ5"),
      m = n("bVeK"),
      f = n("RNul"),
      b = n("F0xz"),
      p = n("AWNZ")
    function x() {
      let e,
        a = (0, o.c)(1)
      return (
        a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(i.A, {
              id: "sharedDot.connections.personalSharingBlocked",
              defaultMessage: "Your workspace admin has turned off personal connection sharing for this app",
            })),
            (a[0] = e))
          : (e = a[0]),
        e
      )
    }
    let y = ["read_only", "read_write"],
      j = ["off", ...y],
      v = (0, r.YK)({
        off: { id: "sharedDot.connections.off", defaultMessage: "Off" },
        read_only: { id: "sharedDot.connections.readOnly", defaultMessage: "Read-only" },
        read_write: { id: "sharedDot.connections.readWrite", defaultMessage: "Read and write" },
      })
    n.d(
      a,
      {},
      {
        c: x,
        x: function (e) {
          let a,
            n,
            r,
            k = (0, o.c)(112),
            S = (0, d.A)(),
            w = (0, l.useDirection)(),
            D = (0, t.useId)(),
            N = e.accountLabel,
            M =
              e.description ??
              (!1 === e.showConnectorName || e.accountLabel === e.connectorName ? void 0 : e.connectorName)
          if ("checked" in e) {
            let n
            ;(k[0] !== w ||
            k[1] !== e.checked ||
            k[2] !== e.disabled ||
            k[3] !== e.disabledReason ||
            k[4] !== e.onToggle ||
            k[5] !== e.ownershipDescriptionId ||
            k[6] !== D
              ? ((n = (a) =>
                  (0, s.jsxs)(s.Fragment, {
                    children: [
                      null != e.disabledReason && (0, s.jsx)("span", { hidden: !0, id: D, children: e.disabledReason }),
                      (0, s.jsx)(c.m, {
                        content: e.disabledReason,
                        side: "rtl" === w ? "right" : "left",
                        children: (0, s.jsx)(b.l, {
                          ...a,
                          "aria-describedby":
                            [a["aria-describedby"], e.ownershipDescriptionId, null == e.disabledReason ? void 0 : D]
                              .filter(Boolean)
                              .join(" ") || void 0,
                          checked: e.checked,
                          disabled: e.disabled,
                          focusableWhenDisabled: null != e.disabledReason,
                          onChange: e.onToggle,
                        }),
                      }),
                    ],
                  })),
                (k[0] = w),
                (k[1] = e.checked),
                (k[2] = e.disabled),
                (k[3] = e.disabledReason),
                (k[4] = e.onToggle),
                (k[5] = e.ownershipDescriptionId),
                (k[6] = D),
                (k[7] = n))
              : (n = k[7]),
              (a = n))
          } else if (null != e.onReconnect) {
            let n, o, c, l
            ;(k[8] !== S || k[9] !== e
              ? ((n =
                  null == e.capability
                    ? (0, s.jsx)(i.A, {
                        id: "sharedDot.connections.reconnect.share",
                        defaultMessage: "Sign in again to share this account",
                      })
                    : (0, s.jsxs)(s.Fragment, {
                        children: [
                          (0, s.jsx)(i.A, {
                            id: "sharedDot.connections.reconnect.resume",
                            defaultMessage:
                              "Sign in again to restore {access, select, read_only {read-only} other {read and write}} access",
                            values: { access: e.capability },
                          }),
                          " ",
                          (0, s.jsx)(u.$, {
                            type: "button",
                            size: "inline",
                            color: "ghostSecondary",
                            className: "inline-flex align-baseline underline",
                            disabled: e.disabled,
                            "aria-label": S.formatMessage(
                              {
                                id: "sharedDot.connections.reconnect.revokeLabel",
                                defaultMessage: "Remove access to {account}",
                              },
                              { account: e.accountLabel },
                            ),
                            onClick: () => e.onChange(null),
                            children: (0, s.jsx)(i.A, {
                              id: "sharedDot.connections.reconnect.revoke",
                              defaultMessage: "Remove access",
                            }),
                          }),
                        ],
                      })),
                (k[8] = S),
                (k[9] = e),
                (k[10] = n))
              : (n = k[10]),
              (M = n))
            let t = e.disabled,
              r = e.ownershipDescriptionId
            ;(k[11] !== S || k[12] !== e.accountLabel
              ? ((o = S.formatMessage(
                  { id: "sharedDot.connections.reconnect.label", defaultMessage: "Reconnect {account}" },
                  { account: e.accountLabel },
                )),
                (k[11] = S),
                (k[12] = e.accountLabel),
                (k[13] = o))
              : (o = k[13]),
              k[14] === Symbol.for("react.memo_cache_sentinel")
                ? ((c = (0, s.jsx)(i.A, { id: "sharedDot.connections.reconnect.action", defaultMessage: "Reconnect" })),
                  (k[14] = c))
                : (c = k[14]),
              k[15] !== e.disabled || k[16] !== e.onReconnect || k[17] !== e.ownershipDescriptionId || k[18] !== o
                ? ((l = (0, s.jsx)(u.$, {
                    type: "button",
                    color: "secondary",
                    size: "compact",
                    disabled: t,
                    "aria-describedby": r,
                    "aria-label": o,
                    onClick: e.onReconnect,
                    children: c,
                  })),
                  (k[15] = e.disabled),
                  (k[16] = e.onReconnect),
                  (k[17] = e.ownershipDescriptionId),
                  (k[18] = o),
                  (k[19] = l))
                : (l = k[19]),
              (a = l))
          } else {
            let n,
              o,
              c,
              l,
              t,
              r,
              d,
              h,
              p,
              w,
              D,
              _,
              A,
              C,
              R,
              L,
              I,
              T,
              U,
              O,
              z,
              B = e.linkSharingBlocked && e.hasSavedGrant,
              F = e.linkSharingBlocked && !e.hasSavedGrant,
              W = F ? null : e.capability,
              Y = W ?? "off",
              $ = e.disabled || F
            if (
              k[20] !== W ||
              k[21] !== Y ||
              k[22] !== $ ||
              k[23] !== S ||
              k[24] !== B ||
              k[25] !== e.accountLabel ||
              k[26] !== e.connectorName ||
              k[27] !== e.ownershipDescriptionId ||
              k[28] !== e.saving ||
              k[29] !== e.showSharingToggle
            ) {
              let a,
                i = S.formatMessage(v[Y])
              ;((c =
                B && null != W
                  ? S.formatMessage(
                      { id: "sharedDot.connections.pausedAccess", defaultMessage: "{access} \xb7 Paused" },
                      { access: i },
                    )
                  : i),
                k[45] !== e.accountLabel
                  ? ((a = (0, s.jsx)("span", {
                      className: "block truncate",
                      title: e.accountLabel,
                      children: e.accountLabel,
                    })),
                    (k[45] = e.accountLabel),
                    (k[46] = a))
                  : (a = k[46]),
                (l = a),
                (o = g.Ab),
                (R = "end"),
                (d = $),
                (n = u.$),
                (t = "button"),
                (r = e.showSharingToggle ? "inline" : "toolbar"),
                (h = e.showSharingToggle ? "ghostMuted" : "ghost"),
                (p = e.showSharingToggle ? "small" : void 0),
                (w = e.showSharingToggle ? "max-w-full" : void 0),
                (D = $),
                (_ = e.saving),
                (A = e.ownershipDescriptionId),
                (C = S.formatMessage(
                  {
                    id: "sharedDot.connections.accountAccess",
                    defaultMessage: "{connector} \xb7 {account} \xb7 {access}",
                  },
                  { connector: e.connectorName, account: e.accountLabel, access: c },
                )),
                (k[20] = W),
                (k[21] = Y),
                (k[22] = $),
                (k[23] = S),
                (k[24] = B),
                (k[25] = e.accountLabel),
                (k[26] = e.connectorName),
                (k[27] = e.ownershipDescriptionId),
                (k[28] = e.saving),
                (k[29] = e.showSharingToggle),
                (k[30] = n),
                (k[31] = o),
                (k[32] = c),
                (k[33] = l),
                (k[34] = t),
                (k[35] = r),
                (k[36] = d),
                (k[37] = h),
                (k[38] = p),
                (k[39] = w),
                (k[40] = D),
                (k[41] = _),
                (k[42] = A),
                (k[43] = C),
                (k[44] = R))
            } else
              ((n = k[30]),
                (o = k[31]),
                (c = k[32]),
                (l = k[33]),
                (t = k[34]),
                (r = k[35]),
                (d = k[36]),
                (h = k[37]),
                (p = k[38]),
                (w = k[39]),
                (D = k[40]),
                (_ = k[41]),
                (A = k[42]),
                (C = k[43]),
                (R = k[44]))
            ;(k[47] !== c || k[48] !== Y || k[49] !== e.accountLabel || k[50] !== e.showSharingToggle
              ? ((L = e.showSharingToggle
                  ? (0, s.jsx)(i.A, {
                      id: "sharedDot.creation.accountAccessSubtitle",
                      defaultMessage: "{account} \xb7 {access, select, read_write {Read and write} other {Read-only}}",
                      values: { account: e.accountLabel, access: Y },
                    })
                  : c),
                (k[47] = c),
                (k[48] = Y),
                (k[49] = e.accountLabel),
                (k[50] = e.showSharingToggle),
                (k[51] = L))
              : (L = k[51]),
              k[52] !== e.saving
                ? ((I = e.saving ? (0, s.jsx)(f.y, { as: "span", className: "size-4" }) : (0, s.jsx)(m.Aq_, {})),
                  (k[52] = e.saving),
                  (k[53] = I))
                : (I = k[53]),
              k[54] !== n ||
              k[55] !== t ||
              k[56] !== r ||
              k[57] !== L ||
              k[58] !== I ||
              k[59] !== h ||
              k[60] !== p ||
              k[61] !== w ||
              k[62] !== D ||
              k[63] !== _ ||
              k[64] !== A ||
              k[65] !== C
                ? ((T = (0, s.jsxs)(n, {
                    type: t,
                    size: r,
                    color: h,
                    radius: p,
                    className: w,
                    disabled: D,
                    "aria-busy": _,
                    "aria-describedby": A,
                    "aria-label": C,
                    children: [L, I],
                  })),
                  (k[54] = n),
                  (k[55] = t),
                  (k[56] = r),
                  (k[57] = L),
                  (k[58] = I),
                  (k[59] = h),
                  (k[60] = p),
                  (k[61] = w),
                  (k[62] = D),
                  (k[63] = _),
                  (k[64] = A),
                  (k[65] = C),
                  (k[66] = T))
                : (T = k[66]))
            let E = e.showSharingToggle ? y : j
            if (k[67] !== S || k[68] !== e || k[69] !== E) {
              let a
              ;(k[71] !== S || k[72] !== e
                ? ((a = (a) => {
                    let n = "off" === a ? null : a
                    return (0, s.jsx)(
                      g.ms.RadioItem,
                      {
                        value: a,
                        disabled: e.canChoose?.(n) === !1,
                        onSelect: () => e.onChange(n),
                        children: S.formatMessage(v[a]),
                      },
                      a,
                    )
                  }),
                  (k[71] = S),
                  (k[72] = e),
                  (k[73] = a))
                : (a = k[73]),
                (U = E.map(a)),
                (k[67] = S),
                (k[68] = e),
                (k[69] = E),
                (k[70] = U))
            } else U = k[70]
            ;(k[74] !== Y || k[75] !== U
              ? ((O = (0, s.jsx)(g.ms.RadioGroup, { value: Y, children: U })), (k[74] = Y), (k[75] = U), (k[76] = O))
              : (O = k[76]),
              k[77] !== o || k[78] !== d || k[79] !== T || k[80] !== O || k[81] !== R
                ? ((z = (0, s.jsx)(o, { align: R, disabled: d, triggerButton: T, children: O })),
                  (k[77] = o),
                  (k[78] = d),
                  (k[79] = T),
                  (k[80] = O),
                  (k[81] = R),
                  (k[82] = z))
                : (z = k[82]))
            let P = z
            if (e.showSharingToggle) {
              let n, o, c, t
              ;((N = e.connectorName), (M = null == W ? l : P))
              let i = null == W ? "read_only" : null,
                r = null != W
              ;(k[83] !== $ || k[84] !== i || k[85] !== e.canChoose
                ? ((n = $ || e.canChoose?.(i) === !1), (k[83] = $), (k[84] = i), (k[85] = e.canChoose), (k[86] = n))
                : (n = k[86]),
                k[87] !== S || k[88] !== e.accountLabel || k[89] !== e.connectorName
                  ? ((o = S.formatMessage(
                      { id: "sharedDot.creation.shareAccount", defaultMessage: "Share {connector} ({account})" },
                      { connector: e.connectorName, account: e.accountLabel },
                    )),
                    (k[87] = S),
                    (k[88] = e.accountLabel),
                    (k[89] = e.connectorName),
                    (k[90] = o))
                  : (o = k[90]),
                k[91] !== e ? ((c = (a) => e.onChange(a ? "read_only" : null)), (k[91] = e), (k[92] = c)) : (c = k[92]),
                k[93] !== r || k[94] !== n || k[95] !== o || k[96] !== c
                  ? ((t = (0, s.jsx)(b.l, { checked: r, disabled: n, ariaLabel: o, onChange: c })),
                    (k[93] = r),
                    (k[94] = n),
                    (k[95] = o),
                    (k[96] = c),
                    (k[97] = t))
                  : (t = k[97]),
                (a = t))
            } else a = P
            if (B) {
              let e
              ;(k[98] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, s.jsx)(i.A, {
                    id: "sharedDot.connections.personalSharingPaused",
                    defaultMessage:
                      "Your admin has paused sharing for this app. Access can resume if your admin allows sharing again. Choose Off to revoke access.",
                  })),
                  (k[98] = e))
                : (e = k[98]),
                (M = e))
            } else if (F) {
              let a,
                n,
                o = e.showSharingToggle && l
              ;(k[99] === Symbol.for("react.memo_cache_sentinel")
                ? ((a = (0, s.jsx)(x, {})), (k[99] = a))
                : (a = k[99]),
                k[100] !== o
                  ? ((n = (0, s.jsxs)(s.Fragment, { children: [o, a] })), (k[100] = o), (k[101] = n))
                  : (n = k[101]),
                (M = n))
            }
          }
          return (
            k[102] !== e.connectorId || k[103] !== e.connectorName || k[104] !== e.icon || k[105] !== e.logoUrl
              ? ((n =
                  e.icon ??
                  (0, s.jsx)(h.R, {
                    alt: "",
                    size: 20,
                    connectorId: e.connectorId,
                    knownAppId: e.connectorName,
                    logoUrl: e.logoUrl,
                    fallback: (0, s.jsx)(m.Dli, {}),
                  })),
                (k[102] = e.connectorId),
                (k[103] = e.connectorName),
                (k[104] = e.icon),
                (k[105] = e.logoUrl),
                (k[106] = n))
              : (n = k[106]),
            k[107] !== a || k[108] !== M || k[109] !== N || k[110] !== n
              ? ((r = (0, s.jsx)(p.ic, {
                  controlSizing: "content",
                  size: "compact",
                  inset: !1,
                  label: N,
                  description: M,
                  icon: n,
                  control: a,
                })),
                (k[107] = a),
                (k[108] = M),
                (k[109] = N),
                (k[110] = n),
                (k[111] = r))
              : (r = k[111]),
            r
          )
        },
      },
    )
  },
}
//# sourceMappingURL=363868.d211ae0637.js.map
