export const __rspack_esm_ids = [719598]
export const __webpack_modules__ = {
  vsVS(e, t, a) {
    let s = (0, a("H5Qk").YK)({
        gmailLabel: { id: "settings.mcp.appConnectModal.googleBundle.gmail.label", defaultMessage: "Gmail" },
        gmailDescription: {
          id: "settings.mcp.appConnectModal.googleBundle.gmail.description",
          defaultMessage: "Let ChatGPT search, read, send, and modify emails in Gmail",
        },
        googleCalendarLabel: {
          id: "settings.mcp.appConnectModal.googleBundle.googleCalendar.label",
          defaultMessage: "Google Calendar",
        },
        googleCalendarDescription: {
          id: "settings.mcp.appConnectModal.googleBundle.googleCalendar.description",
          defaultMessage: "Let ChatGPT search, read, create, edit, and delete events in Google Calendar",
        },
        googleContactsLabel: {
          id: "settings.mcp.appConnectModal.googleBundle.googleContacts.label",
          defaultMessage: "Google Contacts",
        },
        googleContactsDescription: {
          id: "settings.mcp.appConnectModal.googleBundle.googleContacts.description",
          defaultMessage: "Let ChatGPT search and read contacts in Google Contacts",
        },
        googleDriveLabel: {
          id: "settings.mcp.appConnectModal.googleBundle.googleDrive.label",
          defaultMessage: "Google Drive",
        },
        googleDriveDescription: {
          id: "settings.mcp.appConnectModal.googleBundle.googleDrive.description",
          defaultMessage: "Let ChatGPT search, read, create, edit, and delete files in Google Drive",
        },
      }),
      n = {
        gmail: { description: s.gmailDescription, label: s.gmailLabel },
        "google-calendar": { description: s.googleCalendarDescription, label: s.googleCalendarLabel },
        "google-contacts": { description: s.googleContactsDescription, label: s.googleContactsLabel },
        "google-drive": { description: s.googleDriveDescription, label: s.googleDriveLabel },
      }
    a.d(
      t,
      {},
      {
        G: function (e) {
          return n[e.kind]
        },
      },
    )
  },
  CiNB(e, t, a) {
    let s = (0, a("H5Qk").YK)({
        outlookEmailLabel: {
          id: "settings.mcp.appConnectModal.microsoftBundle.outlookEmail.label",
          defaultMessage: "Outlook Email",
        },
        outlookEmailDescription: {
          id: "settings.mcp.appConnectModal.microsoftBundle.outlookEmail.description",
          defaultMessage: "Let ChatGPT search, read, send, and modify emails in Outlook",
        },
        outlookCalendarLabel: {
          id: "settings.mcp.appConnectModal.microsoftBundle.outlookCalendar.label",
          defaultMessage: "Outlook Calendar",
        },
        outlookCalendarDescription: {
          id: "settings.mcp.appConnectModal.microsoftBundle.outlookCalendar.description",
          defaultMessage: "Let ChatGPT search, read, create, edit, and delete events in Outlook Calendar",
        },
        sharepointLabel: {
          id: "settings.mcp.appConnectModal.microsoftBundle.sharepoint.label",
          defaultMessage: "SharePoint",
        },
        sharepointDescription: {
          id: "settings.mcp.appConnectModal.microsoftBundle.sharepoint.description",
          defaultMessage: "Let ChatGPT search and read files in SharePoint and OneDrive",
        },
        teamsLabel: { id: "settings.mcp.appConnectModal.microsoftBundle.teams.label", defaultMessage: "Teams" },
        teamsDescription: {
          id: "settings.mcp.appConnectModal.microsoftBundle.teams.description",
          defaultMessage: "Let ChatGPT search and read messages in Microsoft Teams",
        },
      }),
      n = {
        "outlook-email": { description: s.outlookEmailDescription, label: s.outlookEmailLabel },
        "outlook-calendar": { description: s.outlookCalendarDescription, label: s.outlookCalendarLabel },
        sharepoint: { description: s.sharepointDescription, label: s.sharepointLabel },
        teams: { description: s.teamsDescription, label: s.teamsLabel },
      }
    a.d(
      t,
      {},
      {
        L: function (e) {
          return n[e.kind]
        },
      },
    )
  },
  wZQ4(e, t, a) {
    var s = a("alUj"),
      n = a("niyd"),
      o = a("AApV"),
      r = a("RNul")
    function i(e) {
      return e.isIntersecting
    }
    a.d(
      t,
      {},
      {
        D: function (e) {
          let t,
            a,
            c,
            l,
            d,
            u = (0, n.c)(21),
            {
              loadingPlaceholder: p,
              hasNextPage: g,
              isFetchingNextPage: h,
              showLoadingIndicator: m,
              onLoadNextPage: f,
              rootMargin: x,
              rootRef: b,
            } = e,
            y = void 0 === m ? h : m,
            j = (0, o.useRef)(null)
          u[0] !== g || u[1] !== h || u[2] !== f
            ? ((t = () => {
                g && !h && f()
              }),
              (u[0] = g),
              (u[1] = h),
              (u[2] = f),
              (u[3] = t))
            : (t = u[3])
          let v = (0, o.useEffectEvent)(t)
          if (
            (u[4] !== g || u[5] !== h || u[6] !== v || u[7] !== x || u[8] !== b
              ? ((a = () => {
                  let e = j.current
                  if (null == e || !g || h) return
                  if ("u" < typeof IntersectionObserver) return void v()
                  let t = new IntersectionObserver(
                    (e) => {
                      e.some(i) && (t.disconnect(), v())
                    },
                    { root: b?.current, rootMargin: x },
                  )
                  return (
                    t.observe(e),
                    () => {
                      t.disconnect()
                    }
                  )
                }),
                (u[4] = g),
                (u[5] = h),
                (u[6] = v),
                (u[7] = x),
                (u[8] = b),
                (u[9] = a))
              : (a = u[9]),
            u[10] !== g || u[11] !== h || u[12] !== x || u[13] !== b
              ? ((c = [g, h, x, b]), (u[10] = g), (u[11] = h), (u[12] = x), (u[13] = b), (u[14] = c))
              : (c = u[14]),
            (0, o.useEffect)(a, c),
            !g && !h)
          )
            return null
          if (!y) {
            let e
            return (
              u[15] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, s.jsx)("div", { ref: j, className: "min-h-px w-full" })), (u[15] = e))
                : (e = u[15]),
              e
            )
          }
          if (void 0 !== p) {
            let e,
              t = !h
            return (
              u[16] !== p || u[17] !== t
                ? ((e = (0, s.jsx)("div", { ref: j, "aria-hidden": t, className: "min-h-px w-full", children: p })),
                  (u[16] = p),
                  (u[17] = t),
                  (u[18] = e))
                : (e = u[18]),
              e
            )
          }
          u[19] === Symbol.for("react.memo_cache_sentinel")
            ? ((l = (0, s.jsx)("div", {
                ref: j,
                className: "flex w-full justify-center py-3",
                children: (0, s.jsx)(r.y, { className: "icon-xs text-secondary" }),
              })),
              (u[19] = l))
            : (l = u[19])
          let w = l
          return (
            u[20] === Symbol.for("react.memo_cache_sentinel")
              ? ((d = (0, s.jsxs)(s.Fragment, { children: [null, (0, s.jsx)(s.Fragment, { children: w })] })),
                (u[20] = d))
              : (d = u[20]),
            d
          )
        },
      },
    )
  },
  okCa(e, t, a) {
    var s = a("alUj"),
      n = a("niyd"),
      o = a("on57"),
      r = a("AApV"),
      i = a("VsZQ"),
      c = a("wUG1"),
      l = a("BrXf"),
      d = a("bVeK"),
      u = a("UxN3")
    a.d(
      t,
      {},
      {
        s: function (e) {
          let t,
            a,
            p,
            g,
            h,
            m,
            f,
            x,
            b,
            y = (0, n.c)(74),
            {
              id: j,
              inputRef: v,
              className: w,
              "aria-activedescendant": k,
              "aria-autocomplete": C,
              "aria-controls": A,
              "aria-expanded": D,
              autoFocus: I,
              clearLabel: N,
              disabled: _,
              inputKey: M,
              inputRole: S,
              isClearable: T,
              label: U,
              maxLength: q,
              onFocus: P,
              onInput: R,
              onKeyDown: G,
              onSearchQueryChange: E,
              placeholder: L,
              readOnly: O,
              searchQuery: B,
              toolbarIconTone: $,
              statusIndicator: K,
              trailingControl: z,
              variant: F,
            } = e,
            Y = void 0 === T || T,
            Q = void 0 === $ ? "secondary" : $,
            V = void 0 === F ? "default" : F,
            W = (0, i.A)(),
            H = (0, r.useRef)(null),
            J = v ?? H,
            Z = "plugin-search" === V,
            X =
              "settings-dialog" === V ||
              "catalog-compact" === V ||
              "toolbar" === V ||
              "toolbar-action" === V ||
              "toolbar-compact" === V,
            ee = Z && "rounded-full border border-primary-outline",
            et = Z && "h-8 bg-transparent text-sm leading-5 browser:h-9",
            ea =
              ("default" === V || "settings" === V) &&
              "h-page-search gap-2 border border-primary-outline bg-page-search px-2.5",
            es = "default" === V && "rounded-full",
            en = "settings" === V && "rounded-button-toolbar",
            eo = X && "gap-2 border border-primary-outline bg-transparent text-sm leading-5",
            er = X && "catalog-compact" !== V && "rounded-full px-3",
            ei = "catalog-compact" === V && "h-9 rounded-xl px-2",
            ec = "toolbar" === V && "h-9",
            el = "settings-dialog" === V && "h-10",
            ed = "toolbar-action" === V && "h-token-button-composer",
            eu = "toolbar-compact" === V && "h-8 browser:h-9",
            ep =
              "sidebar" === V &&
              "sidebar-item h-[var(--height-token-row)] bg-background-secondary-soft-alpha pe-[var(--padding-row-cell-x,var(--padding-row-x))]",
            eg = "sidebar-header" === V && "h-9 shrink-0 gap-2 rounded-full bg-background-secondary-soft-alpha px-3",
            eh = "catalog" === V && "h-14 gap-3 rounded-xl border border-primary-outline bg-surface px-5",
            em =
              "catalog-filter" === V && "h-12 gap-3 rounded-xl border border-primary-outline bg-surface-secondary px-4",
            ef =
              "discovery" === V &&
              "h-12.5 gap-2 rounded-full border border-primary-outline bg-surface-card px-3 text-sm leading-5"
          y[0] !== w ||
          y[1] !== er ||
          y[2] !== ei ||
          y[3] !== ec ||
          y[4] !== el ||
          y[5] !== ed ||
          y[6] !== eu ||
          y[7] !== ep ||
          y[8] !== eg ||
          y[9] !== eh ||
          y[10] !== em ||
          y[11] !== ef ||
          y[12] !== ee ||
          y[13] !== et ||
          y[14] !== ea ||
          y[15] !== es ||
          y[16] !== en ||
          y[17] !== eo
            ? ((t = (0, o.A)(
                "no-drag flex items-center py-0 text-base leading-[18px]",
                ee,
                et,
                ea,
                es,
                en,
                eo,
                er,
                ei,
                ec,
                el,
                ed,
                eu,
                ep,
                eg,
                eh,
                em,
                ef,
                w,
              )),
              (y[0] = w),
              (y[1] = er),
              (y[2] = ei),
              (y[3] = ec),
              (y[4] = el),
              (y[5] = ed),
              (y[6] = eu),
              (y[7] = ep),
              (y[8] = eg),
              (y[9] = eh),
              (y[10] = em),
              (y[11] = ef),
              (y[12] = ee),
              (y[13] = et),
              (y[14] = ea),
              (y[15] = es),
              (y[16] = en),
              (y[17] = eo),
              (y[18] = t))
            : (t = y[18])
          let ex = "sidebar-header" === V || void 0
          ;(y[19] !== Z || y[20] !== X || y[21] !== Q || y[22] !== V
            ? ((a =
                "sidebar" === V
                  ? (0, s.jsx)(l.B, { icon: (0, s.jsx)(c.A, { className: "icon-sm text-secondary" }) })
                  : (0, s.jsxs)("span", {
                      className: (0, o.A)("flex shrink-0 items-center justify-center", Z && "aspect-square h-full"),
                      children: [
                        X &&
                          (0, s.jsx)(u.b5, {
                            icon: { 16: d.QmT, 20: d.zcw },
                            className: "tertiary" === Q ? "text-tertiary" : "text-secondary",
                          }),
                        "discovery" === V && (0, s.jsx)(d.zcw, {}),
                        !X &&
                          "discovery" !== V &&
                          ("sidebar-header" === V || Z
                            ? (0, s.jsx)(d.QmT, { className: "text-secondary" })
                            : (0, s.jsx)(c.A, { className: "icon-sm text-secondary" })),
                      ],
                    })),
              (y[19] = Z),
              (y[20] = X),
              (y[21] = Q),
              (y[22] = V),
              (y[23] = a))
            : (a = y[23]),
            y[24] !== j || y[25] !== U
              ? ((p = (0, s.jsx)("label", { className: "sr-only", htmlFor: j, children: U })),
                (y[24] = j),
                (y[25] = U),
                (y[26] = p))
              : (p = y[26]))
          let eb = "discovery" === V ? "placeholder:text-default" : "placeholder:text-tertiary",
            ey = X || Z || "discovery" === V ? "text-sm leading-5" : "text-base leading-[18px]",
            ej = "discovery" === V && "tracking-[-0.15px] max-md:text-base"
          return (
            y[27] !== eb || y[28] !== ey || y[29] !== ej
              ? ((g = (0, o.A)(
                  "min-w-0 flex-1 bg-transparent text-default outline-none select-text [&::placeholder]:select-none",
                  eb,
                  ey,
                  ej,
                )),
                (y[27] = eb),
                (y[28] = ey),
                (y[29] = ej),
                (y[30] = g))
              : (g = y[30]),
            y[31] !== E
              ? ((h = (e) => {
                  E(e.target.value)
                }),
                (y[31] = E),
                (y[32] = h))
              : (h = y[32]),
            y[33] !== k ||
            y[34] !== C ||
            y[35] !== A ||
            y[36] !== D ||
            y[37] !== I ||
            y[38] !== _ ||
            y[39] !== j ||
            y[40] !== M ||
            y[41] !== S ||
            y[42] !== q ||
            y[43] !== P ||
            y[44] !== R ||
            y[45] !== G ||
            y[46] !== L ||
            y[47] !== O ||
            y[48] !== J ||
            y[49] !== B ||
            y[50] !== g ||
            y[51] !== h
              ? ((m = (0, s.jsx)(
                  "input",
                  {
                    "aria-activedescendant": k,
                    "aria-autocomplete": C,
                    "aria-controls": A,
                    "aria-expanded": D,
                    autoFocus: I,
                    id: j,
                    ref: J,
                    className: g,
                    autoComplete: "off",
                    disabled: _,
                    maxLength: q,
                    readOnly: O,
                    role: S,
                    type: "text",
                    value: B,
                    onChange: h,
                    onFocus: P,
                    onInput: R,
                    onKeyDown: G,
                    placeholder: L,
                  },
                  M,
                )),
                (y[33] = k),
                (y[34] = C),
                (y[35] = A),
                (y[36] = D),
                (y[37] = I),
                (y[38] = _),
                (y[39] = j),
                (y[40] = M),
                (y[41] = S),
                (y[42] = q),
                (y[43] = P),
                (y[44] = R),
                (y[45] = G),
                (y[46] = L),
                (y[47] = O),
                (y[48] = J),
                (y[49] = B),
                (y[50] = g),
                (y[51] = h),
                (y[52] = m))
              : (m = y[52]),
            y[53] !== N ||
            y[54] !== _ ||
            y[55] !== W ||
            y[56] !== Y ||
            y[57] !== Z ||
            y[58] !== E ||
            y[59] !== J ||
            y[60] !== B ||
            y[61] !== V
              ? ((f =
                  Y && B.length > 0
                    ? (0, s.jsx)("button", {
                        disabled: _,
                        "aria-label":
                          N ?? W.formatMessage({ id: "skills.pageSearchInput.clear", defaultMessage: "Clear search" }),
                        className: (0, o.A)(
                          "flex shrink-0 cursor-interaction items-center justify-center text-secondary hover:text-default",
                          "sidebar" === V && "size-6",
                          Z && "aspect-square h-full rounded-full",
                        ),
                        type: "button",
                        onClick: () => {
                          ;(J.current?.focus(), E(""))
                        },
                        children: (0, s.jsx)(d.YwO, {}),
                      })
                    : null),
                (y[53] = N),
                (y[54] = _),
                (y[55] = W),
                (y[56] = Y),
                (y[57] = Z),
                (y[58] = E),
                (y[59] = J),
                (y[60] = B),
                (y[61] = V),
                (y[62] = f))
              : (f = y[62]),
            y[63] !== z
              ? ((x = null == z ? null : (0, s.jsx)("div", { className: "flex shrink-0 items-center", children: z })),
                (y[63] = z),
                (y[64] = x))
              : (x = y[64]),
            y[65] !== K ||
            y[66] !== t ||
            y[67] !== ex ||
            y[68] !== a ||
            y[69] !== p ||
            y[70] !== m ||
            y[71] !== f ||
            y[72] !== x
              ? ((b = (0, s.jsxs)("div", {
                  className: t,
                  "data-sidebar-header-search": ex,
                  children: [a, p, m, K, f, x],
                })),
                (y[65] = K),
                (y[66] = t),
                (y[67] = ex),
                (y[68] = a),
                (y[69] = p),
                (y[70] = m),
                (y[71] = f),
                (y[72] = x),
                (y[73] = b))
              : (b = y[73]),
            b
          )
        },
      },
    )
  },
  KDha(e, t, a) {
    var s = a("CLax"),
      n = a("OiCI"),
      o = a("SPnB"),
      r = a("Kwur"),
      i = a("TjnS"),
      c = a("TYK1"),
      l = a("bqnT"),
      d = a("EEop"),
      u = a("df05"),
      p = a("cuPz"),
      g = a("v2mk"),
      h = a("ml8p"),
      m = a("JngQ"),
      f = a("r2fg")
    a.d(
      t,
      { J: () => p.J1 },
      {
        completeSharedDotConnectionSetup: async function (
          e,
          { accountId: t, dotId: a, serviceAccountId: x, userId: b, pluginId: y, reference: j, action: v },
        ) {
          if (!j || !m.f.safeParse(j).success || null == x) return
          let w = { accountId: t, userId: b, reference: j },
            k = { accountId: t, dotId: a, serviceAccountId: x },
            C = () =>
              e.get(o.chatGptAuthenticatedUserId$) === b &&
              e.get(o.chatGptAuthenticatedAccountId$) === t &&
              e.get(n.tT) === t
          if (!C()) return
          "pending" === e.get(s.sE, t).status &&
            (await e.when(
              ({ get: e }) =>
                e(o.chatGptAuthenticatedAccountId$) !== t ||
                e(o.chatGptAuthenticatedUserId$) !== b ||
                "pending" !== e(s.sE, t).status,
            ))
          let A = e.get(l.iK, w)
          if (!C() || !e.get(i.Te) || (0, g.E)(A.status, "success", "error", "pending", "checking")) return
          let D = (t) => {
            e.set(l.iK, w, {
              pluginIds: "unverified" === t ? [] : [y],
              action: C() ? (v ?? A.action) : void 0,
              status: t,
            })
          }
          ;(D("checking"),
            await (0, f.r7)(
              e,
              {
                accountId: t,
                userId: b,
                pluginId: y,
                pluginSuggestionReference: j,
                notificationId: crypto.randomUUID(),
              },
              {
                isCurrent: C,
                setStatus(e) {
                  D({ failed: "unverified", pending: "pending", connected: "success", notification_failed: "error" }[e])
                },
                checkReady: async () => {
                  let [s, n] = await Promise.all([
                    r.Request.safeGet("/messaging/plugin-suggestions/{reference}", {
                      parameters: { path: { reference: j }, query: { shared_setup: !0 } },
                      additionalHeaders: { "ChatGPT-Account-ID": t },
                      expectedIdentity: { accountId: t, userId: b },
                      expectedErrorStatuses: [403, 404, 424],
                    }),
                    e.query.getOrFetch(c.jC, a),
                  ])
                  if (
                    !C() ||
                    s.dot_id !== a ||
                    1 !== s.suggestions.length ||
                    s.suggestions[0]?.plugin_id !== y ||
                    n?.scope !== "shared" ||
                    "active" !== n.status ||
                    !(0, h.oo)(e, k)
                  )
                    return !1
                  let o = e.query.snapshot(p.N6, k),
                    l = e.query.snapshot(u.Jb, k)
                  return (
                    await Promise.all([o.invalidate({ refetchType: "none" }), l.invalidate({ refetchType: "none" })]),
                    !!C() &&
                      (await Promise.all([o.fetch(), l.fetch(), e.query.getOrFetch(d.hq, [y])]),
                      C() &&
                        e.get(i.Te) &&
                        (0, h.oo)(e, k) &&
                        e.get(p.$Q, { target: k, pluginIds: [y], includeLinkShares: !0 })?.has(y) === !0)
                  )
                },
              },
            ),
            C() || D("error"))
        },
      },
    )
  },
  ziP3(e, t, a) {
    a.d(t, { GuidedConnection: () => el })
    var s = a("alUj"),
      n = a("niyd"),
      o = a("RqCy"),
      r = a("on57"),
      i = a("fo2r"),
      c = a("PGrW"),
      l = a("AApV"),
      d = a("Uokk"),
      u = a("hOO0"),
      p = a("OiCI"),
      g = a("SPnB"),
      h = a("FvYa"),
      m = a("ygO2"),
      f = a("bVeK"),
      x = a("RNul"),
      b = a("wbP4"),
      y = a("TjnS"),
      j = a("TYK1"),
      v = a("gczs"),
      w = a("bqnT"),
      k = a("KOIp"),
      C = a("NnK8"),
      A = a("df05"),
      D = a("cuPz"),
      I = a("liQw"),
      N = a("Epxj"),
      _ = a("tSEg"),
      M = a("ZEx5"),
      S = a("v2mk"),
      T = a("QWKd"),
      U = a("tqyy"),
      q = a("ml8p"),
      P = a("JyQW"),
      R = a("VsZQ"),
      G = a("uuN8"),
      E = a("sMz9")
    function L(e) {
      let t,
        a,
        o,
        r,
        i,
        c,
        u = (0, n.c)(21),
        { dotName: p, pluginName: g, intent: h } = e,
        m = (0, R.A)(),
        [f, x] = (0, l.useState)(!1),
        b = Array.from(new Set(h.manager_names)),
        y = b.slice(3),
        j = (0, l.useId)(),
        v = m.formatList(y, { type: "unit" })
      u[0] !== p || u[1] !== h.access || u[2] !== h.purpose || u[3] !== h.resource || u[4] !== m || u[5] !== g
        ? ((t = m.formatMessage(
            {
              id: "sharedDot.setup.managerNote",
              defaultMessage:
                "Could you connect {plugin} to {name} with {access, select, read_write {read and write} other {read}} access to {resource}? {purpose}",
            },
            { name: p, plugin: g, access: h.access, resource: h.resource, purpose: h.purpose },
          )),
          (u[0] = p),
          (u[1] = h.access),
          (u[2] = h.purpose),
          (u[3] = h.resource),
          (u[4] = m),
          (u[5] = g),
          (u[6] = t))
        : (t = u[6])
      let w = t,
        k = M.t
      u[7] !== p
        ? ((a = (0, s.jsx)("div", {
            className: "font-medium",
            children: (0, s.jsx)(d.A, {
              id: "sharedDot.setup.askManager",
              defaultMessage: "Ask a manager of {name}",
              values: { name: p },
            }),
          })),
          (u[7] = p),
          (u[8] = a))
        : (a = u[8])
      let C =
        b.length > 0 &&
        (0, s.jsxs)("div", {
          className: "break-words",
          children: [
            m.formatList(f ? b : b.slice(0, 3), { type: "unit" }),
            y.length > 0 &&
              (0, s.jsx)(P.m, {
                content: v,
                disabled: f,
                children: (0, s.jsxs)("button", {
                  type: "button",
                  className: "ms-1 cursor-interaction text-secondary hover:underline",
                  "aria-expanded": f,
                  "aria-describedby": f ? void 0 : j,
                  onClick: () => x(!f),
                  children: [
                    f
                      ? (0, s.jsx)(d.A, { id: "sharedDot.setup.fewerManagers", defaultMessage: "Show less" })
                      : (0, s.jsx)(d.A, {
                          id: "sharedDot.setup.moreManagers",
                          defaultMessage: "+{count, number} more",
                          values: { count: y.length },
                        }),
                    !f && (0, s.jsx)("span", { hidden: !0, id: j, children: v }),
                  ],
                }),
              }),
          ],
        })
      return (
        u[9] !== w
          ? ((o = (0, s.jsx)("span", { className: "break-words text-secondary", children: w })),
            (u[9] = w),
            (u[10] = o))
          : (o = u[10]),
        u[11] !== w
          ? ((r = (0, s.jsx)(G.i, {
              variant: "secondaryAction",
              className: "self-start",
              buttonText: !0,
              onCopy: (e) => (0, E.lW)(w, e),
            })),
            (u[11] = w),
            (u[12] = r))
          : (r = u[12]),
        u[13] !== a || u[14] !== C || u[15] !== o || u[16] !== r
          ? ((i = (0, s.jsxs)("div", { className: "flex flex-col gap-2 p-4 text-sm", children: [a, C, o, r] })),
            (u[13] = a),
            (u[14] = C),
            (u[15] = o),
            (u[16] = r),
            (u[17] = i))
          : (i = u[17]),
        u[18] !== k || u[19] !== i
          ? ((c = (0, s.jsx)(k, {
              className: "guided-connection-card max-w-full",
              variant: "outlined",
              dividers: !1,
              children: i,
            })),
            (u[18] = k),
            (u[19] = i),
            (u[20] = c))
          : (c = u[20]),
        c
      )
    }
    function O(e) {
      let t,
        a,
        o,
        r,
        i,
        c,
        l,
        d,
        u,
        p,
        g,
        m,
        b = (0, n.c)(29),
        { pluginName: y, state: j, children: v } = e
      return (
        b[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, s.jsx)(f.wdY, {})), (b[0] = t)) : (t = b[0]),
        b[1] !== y
          ? ((a = (0, s.jsx)("span", {
              className: "flex size-10 shrink-0 items-center justify-center rounded-xl bg-text/5",
              children: (0, s.jsx)(h.R, { size: 20, knownAppId: y, alt: "", fallback: t }),
            })),
            (b[1] = y),
            (b[2] = a))
          : (a = b[2]),
        b[3] !== y
          ? ((o = (0, s.jsx)("span", { className: "font-medium", children: y })), (b[3] = y), (b[4] = o))
          : (o = b[4]),
        b[5] !== j ? ((r = "done" === j && (0, s.jsx)(f.ALZ, {})), (b[5] = j), (b[6] = r)) : (r = b[6]),
        b[7] !== j ? ((i = "pending" === j && (0, s.jsx)(f.QC9, {})), (b[7] = j), (b[8] = i)) : (i = b[8]),
        b[9] !== j ? ((c = "unknown" === j && (0, s.jsx)(f.ehD, {})), (b[9] = j), (b[10] = c)) : (c = b[10]),
        b[11] !== j
          ? ((l = "busy" === j && (0, s.jsx)(x.y, { className: "size-4" })), (b[11] = j), (b[12] = l))
          : (l = b[12]),
        b[13] !== r || b[14] !== i || b[15] !== c || b[16] !== l
          ? ((d = (0, s.jsxs)("span", {
              "aria-hidden": !0,
              className: "flex h-lh shrink-0 items-center text-secondary",
              children: [r, i, c, l],
            })),
            (b[13] = r),
            (b[14] = i),
            (b[15] = c),
            (b[16] = l),
            (b[17] = d))
          : (d = b[17]),
        b[18] !== o || b[19] !== d
          ? ((u = (0, s.jsxs)("div", { className: "flex items-start gap-2", children: [o, d] })),
            (b[18] = o),
            (b[19] = d),
            (b[20] = u))
          : (u = b[20]),
        b[21] !== v
          ? ((p = (0, s.jsx)("div", { className: "text-secondary", children: v })), (b[21] = v), (b[22] = p))
          : (p = b[22]),
        b[23] !== p || b[24] !== u
          ? ((g = (0, s.jsxs)("div", { className: "min-w-0 flex-1 wrap-anywhere", children: [u, p] })),
            (b[23] = p),
            (b[24] = u),
            (b[25] = g))
          : (g = b[25]),
        b[26] !== g || b[27] !== a
          ? ((m = (0, s.jsxs)("div", {
              role: "status",
              className: "flex min-w-0 items-start gap-3",
              children: [a, g],
            })),
            (b[26] = g),
            (b[27] = a),
            (b[28] = m))
          : (m = b[28]),
        m
      )
    }
    function B(e) {
      let t,
        a = (0, n.c)(3),
        { action: o, dotName: r } = e,
        i = o ?? "other"
      return (
        a[0] !== r || a[1] !== i
          ? ((t = (0, s.jsx)(d.A, {
              id: "sharedDot.setup.outcome",
              defaultMessage:
                "{action, select, workspace {Enabled a workspace connection for {dot}} read {Shared your connection with {dot} (read-only)} write {Shared your connection with {dot} (read and write)} direct {Connected an account to {dot}} setup {Finished plugin setup for {dot}} check {Verified {dot}\u2019s existing connection} other {Verified {dot}\u2019s connection}}",
              values: { action: i, dot: r },
            })),
            (a[0] = r),
            (a[1] = i),
            (a[2] = t))
          : (t = a[2]),
        t
      )
    }
    var $ = a("H5Qk"),
      K = a("MrQ5"),
      z = a("TWPn")
    let F = (0, $.YK)({
      workspace: { id: "sharedDot.setup.workspace", defaultMessage: "Use a workspace connection" },
      personal: { id: "sharedDot.setup.personal", defaultMessage: "Share your connection" },
      enabled: { id: "sharedDot.setup.enabled", defaultMessage: "Use current access" },
    })
    function Y(e) {
      let t,
        a,
        o,
        r,
        i = (0, n.c)(11),
        { busy: c, open: l, logo: u, pluginName: p, onConnect: g } = e,
        h = c || l
      return (
        i[0] !== u
          ? ((t = (0, s.jsx)("span", {
              className:
                "inline-flex size-5 overflow-hidden rounded-full bg-brand-logo-background align-middle text-brand-logo-foreground",
              children: u,
            })),
            (i[0] = u),
            (i[1] = t))
          : (t = i[1]),
        i[2] !== p || i[3] !== t
          ? ((a = (0, s.jsx)("span", {
              className: "min-w-0 truncate",
              children: (0, s.jsx)(d.A, {
                id: "sharedDot.setup.connectToApp",
                defaultMessage: "Connect to {app}",
                values: { app: (0, s.jsxs)(s.Fragment, { children: [t, " ", p] }) },
              }),
            })),
            (i[2] = p),
            (i[3] = t),
            (i[4] = a))
          : (a = i[4]),
        i[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, s.jsx)(f.uM3, { "aria-hidden": !0, className: "shrink-0 rtl:rotate-180" })), (i[5] = o))
          : (o = i[5]),
        i[6] !== c || i[7] !== g || i[8] !== h || i[9] !== a
          ? ((r = (0, s.jsxs)(m.$, {
              type: "button",
              color: "conversationAccentSubtle",
              size: "actionChip",
              radius: "messageBubble",
              className: "guided-connection-card w-fit max-w-full",
              "aria-haspopup": "dialog",
              "aria-busy": c,
              loading: c,
              disabled: h,
              onClick: g,
              children: [a, o],
            })),
            (i[6] = c),
            (i[7] = g),
            (i[8] = h),
            (i[9] = a),
            (i[10] = r))
          : (r = i[10]),
        r
      )
    }
    function Q(e) {
      let t,
        a,
        o,
        r,
        i,
        c,
        u,
        p,
        g,
        h,
        x,
        b,
        y = (0, n.c)(45),
        { accounts: j, busy: v, dotName: w, intent: k, onGrant: C, onContinue: A, path: D, pluginName: I } = e
      y[0] !== j || y[1] !== k.resource || y[2] !== D
        ? ((t = () =>
            (function (e, t, a) {
              if (1 === e.length) return e[0]
              if ("workspace" !== t) return
              let s = e.filter((e) => e.name.toLowerCase().includes(a.toLowerCase()))
              return 1 === s.length ? s[0] : void 0
            })(j, D, k.resource)),
          (y[0] = j),
          (y[1] = k.resource),
          (y[2] = D),
          (y[3] = t))
        : (t = y[3])
      let [N, _] = (0, l.useState)(t)
      if (y[4] !== j || y[5] !== v || y[6] !== N || y[7] !== k.access || y[8] !== D) {
        let e
        ;(y[16] !== N
          ? ((e = (e) => e.linkId === N?.linkId && e.label === N.label), (y[16] = N), (y[17] = e))
          : (e = y[17]),
          (r = j.find(e)),
          (o = "personal" === D || "workspace" === D),
          (a = "personal" === D ? k.access : D))
        let t = F[D]
        ;(y[18] !== t
          ? ((i = (0, s.jsx)("div", { className: "font-medium", children: (0, s.jsx)(d.A, { ...t }) })),
            (y[18] = t),
            (y[19] = i))
          : (i = y[19]),
          (c =
            o &&
            (j.length > 1 || null == r
              ? (0, s.jsx)(K.Ab, {
                  triggerButton: (0, s.jsxs)(m.$, {
                    color: "secondary",
                    disabled: v,
                    className: "max-w-full self-start",
                    children: [
                      (0, s.jsx)("span", {
                        className: "text-start break-words whitespace-normal",
                        children:
                          r?.label ??
                          (0, s.jsx)(d.A, { id: "sharedDot.setup.chooseAccount", defaultMessage: "Choose an account" }),
                      }),
                      (0, s.jsx)(f.Aq_, {}),
                    ],
                  }),
                  children: j.map((e) =>
                    (0, s.jsxs)(
                      K.ms.Item,
                      {
                        onSelect: () => _(e),
                        children: [
                          (0, s.jsx)("span", { className: "break-words", children: e.label }),
                          (0, z.u)(e.description),
                        ],
                      },
                      e.linkId,
                    ),
                  ),
                })
              : null)),
          (u = o && 1 === j.length && r && (0, s.jsx)("div", { className: "break-words", children: r.label })),
          (p = o && (0, z.u)(r?.description)),
          (y[4] = j),
          (y[5] = v),
          (y[6] = N),
          (y[7] = k.access),
          (y[8] = D),
          (y[9] = a),
          (y[10] = o),
          (y[11] = r),
          (y[12] = i),
          (y[13] = c),
          (y[14] = u),
          (y[15] = p))
      } else ((a = y[9]), (o = y[10]), (r = y[11]), (i = y[12]), (c = y[13]), (u = y[14]), (p = y[15]))
      return (
        y[20] !== w || y[21] !== k.access || y[22] !== k.resource || y[23] !== D
          ? ((g =
              "personal" === D &&
              (0, s.jsx)("div", {
                className: "text-secondary",
                children: (0, s.jsx)(d.A, {
                  id: "sharedDot.setup.personalDisclosure",
                  defaultMessage:
                    "{access, select, read_write {Anyone who uses {name} can ask it to read and change data your account can access, including outside {resource}.} other {Anyone who uses {name} can ask it to read data your account can access, including outside {resource}.}}",
                  values: { access: k.access, name: w, resource: k.resource },
                }),
              })),
            (y[20] = w),
            (y[21] = k.access),
            (y[22] = k.resource),
            (y[23] = D),
            (y[24] = g))
          : (g = y[24]),
        y[25] !== k.resource || y[26] !== D || y[27] !== I
          ? ((h =
              "enabled" === D &&
              (0, s.jsx)("div", {
                className: "text-secondary",
                children: (0, s.jsx)(d.A, {
                  id: "sharedDot.setup.currentAccess",
                  defaultMessage: "{plugin} is connected. Access to {resource} still needs to be checked.",
                  values: { plugin: I, resource: k.resource },
                }),
              })),
            (y[25] = k.resource),
            (y[26] = D),
            (y[27] = I),
            (y[28] = h))
          : (h = y[28]),
        y[29] !== a || y[30] !== v || y[31] !== o || y[32] !== A || y[33] !== C || y[34] !== D || y[35] !== r
          ? ((x =
              ("enabled" !== D || null != A) &&
              (0, s.jsx)(m.$, {
                color: "primary",
                className: "self-start",
                loading: v,
                disabled: v || (o && !r),
                onClick: () => {
                  "enabled" === D ? A?.() : r && C(D, r.linkId)
                },
                children: (0, s.jsx)(d.A, {
                  id: "sharedDot.setup.confirmAccess",
                  defaultMessage:
                    "{action, select, workspace {Enable connection} read_only {Share read-only access} read_write {Share read and write access} other {Check access}}",
                  values: { action: a },
                }),
              })),
            (y[29] = a),
            (y[30] = v),
            (y[31] = o),
            (y[32] = A),
            (y[33] = C),
            (y[34] = D),
            (y[35] = r),
            (y[36] = x))
          : (x = y[36]),
        y[37] !== i || y[38] !== c || y[39] !== u || y[40] !== p || y[41] !== g || y[42] !== h || y[43] !== x
          ? ((b = (0, s.jsxs)(s.Fragment, { children: [i, c, u, p, g, h, x] })),
            (y[37] = i),
            (y[38] = c),
            (y[39] = u),
            (y[40] = p),
            (y[41] = g),
            (y[42] = h),
            (y[43] = x),
            (y[44] = b))
          : (b = y[44]),
        b
      )
    }
    var V = a("KDha"),
      W = a("d8A0")
    a("X1mr")
    var H = a("MM0V"),
      J = a("ZtSy"),
      Z = a("zLIa"),
      X = a("ReGc"),
      ee = a("LBQ7"),
      et = a("nhrr"),
      ea = a("OWtl"),
      es = a("VDGE")
    function en(e) {
      let t,
        a,
        r = (0, n.c)(9),
        l = (0, i.Ul)(g.o8),
        u = (0, c.L7)((0, o.WT)(v.jO, e.target.accountId))
      if (!l || !u) {
        let e
        return (
          r[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(d.A, {
                id: "sharedDot.workspaceDraft.unavailable",
                defaultMessage: "Workspace connection requests are unavailable.",
              })),
              (r[0] = e))
            : (e = r[0]),
          e
        )
      }
      return (
        r[1] !== e.pluginId || r[2] !== e.target || r[3] !== l
          ? ((t = JSON.stringify([e.target, l, e.pluginId])),
            (r[1] = e.pluginId),
            (r[2] = e.target),
            (r[3] = l),
            (r[4] = t))
          : (t = r[4]),
        r[5] !== e || r[6] !== t || r[7] !== l
          ? ((a = (0, s.jsx)(eo, { ...e, userId: l }, t)), (r[5] = e), (r[6] = t), (r[7] = l), (r[8] = a))
          : (a = r[8]),
        a
      )
    }
    function eo(e) {
      let t,
        a,
        r,
        c,
        u,
        p,
        g,
        h,
        f,
        b,
        y = (0, n.c)(44),
        { userId: j, ...w } = e,
        k = (0, i.gh)(ea.u),
        { target: C, pluginName: A, pluginId: D, intent: I } = w,
        N = { accountId: C.accountId, dotServiceAccountId: C.serviceAccountId, pluginId: D, userId: j },
        { data: _, error: M, isFetching: S, isFetchedAfterMount: T, refetch: U } = (0, o.S2)(v.XR, N),
        [q, P] = (0, l.useState)(!1),
        [G, E] = (0, l.useState)(),
        [L, O] = (0, l.useState)(),
        B = (0, R.A)(),
        $ = B.formatMessage(
          {
            id: "sharedDot.workspaceDraft.suggestedReason",
            defaultMessage:
              "Please set up \u201C{pluginName} \xb7 {resource}\u201D with {access, select, read_write {read and write} other {read-only}} access.{lineBreak}{purpose}",
          },
          {
            pluginName: A,
            resource: I.resource.replace(/[\r\n]+/g, " "),
            access: I.access,
            lineBreak: "\n",
            purpose: I.purpose,
          },
        )
      if ((q || !T || M || P(!0), (!q || !_) && M)) {
        let e, t, a, n
        return (
          y[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(d.A, {
                id: "sharedDot.workspaceDraft.loadError",
                defaultMessage: "Couldn\u2019t load your request",
              })),
              (t = (0, s.jsx)(d.A, { id: "sharedDot.workspaceDraft.retry", defaultMessage: "Retry" })),
              (y[0] = e),
              (y[1] = t))
            : ((e = y[0]), (t = y[1])),
          y[2] !== U ? ((a = () => void U()), (y[2] = U), (y[3] = a)) : (a = y[3]),
          y[4] !== S || y[5] !== a
            ? ((n = (0, s.jsx)(H.l, {
                type: "error",
                role: "alert",
                content: e,
                primaryCtaText: t,
                onPrimaryCtaClick: a,
                isPrimaryCtaDisabled: S,
              })),
              (y[4] = S),
              (y[5] = a),
              (y[6] = n))
            : (n = y[6]),
          n
        )
      }
      if (!_ || !q) {
        let e
        return (
          y[7] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, s.jsx)(x.y, {})), (y[7] = e)) : (e = y[7]),
          e
        )
      }
      let K = _.request,
        z = K?.status === "open" ? K : null,
        F = G ?? {
          pending: z,
          reason: z?.reason ?? $,
          audience: (0, ee.mc)(z, C.serviceAccountId, _.requested_people_enabled),
          fromResult: null != K,
        }
      if (!G && K)
        return (0, s.jsx)(ei, {
          pluginName: A,
          dotName: w.dotName,
          accountId: C.accountId,
          connectorId: w.connectorId,
          onCheckAccess: w.onCheckAccess,
          request: K,
          openResult: L ?? "sent",
          onShowDraft: () => E(F),
        })
      let { audience: Y } = F,
        Q = (0, ee.p6)(Y, F.pending)
      y[8] !== U || y[9] !== E
        ? ((t = async () => {
            ;(await U()).isSuccess && (O(void 0), E(void 0))
          }),
          (y[8] = U),
          (y[9] = E),
          (y[10] = t))
        : (t = y[10])
      let V = t,
        W = "saving" === F.status,
        J = "conflict" === F.status,
        X = W || J || !F.reason.trim() || (F.reason.trim() === F.pending?.reason && null == Q),
        en = F.pending ? "update" : "send",
        eo = w.heading,
        ec = null != F.pending
      return (
        y[11] !== ec ? ((a = (0, s.jsx)(er, { editing: ec })), (y[11] = ec), (y[12] = a)) : (a = y[12]),
        y[13] !== B
          ? ((r = B.formatMessage({ id: "sharedDot.workspaceDraft.message", defaultMessage: "Request message" })),
            (y[13] = B),
            (y[14] = r))
          : (r = y[14]),
        y[15] !== Y || y[16] !== J || y[17] !== F || y[18] !== S || y[19] !== W || y[20] !== E || y[21] !== C
          ? ((c =
              null != Y &&
              (0, s.jsx)(et.f, {
                accountId: C.accountId,
                value: Y,
                onChange: (e) => E({ ...F, audience: e }),
                disabled: W || (J && S),
              })),
            (y[15] = Y),
            (y[16] = J),
            (y[17] = F),
            (y[18] = S),
            (y[19] = W),
            (y[20] = E),
            (y[21] = C),
            (y[22] = c))
          : (c = y[22]),
        y[23] !== F.status
          ? ((u =
              "error" === F.status &&
              (0, s.jsx)(H.l, {
                role: "alert",
                type: "error",
                content: (0, s.jsx)(d.A, {
                  id: "sharedDot.workspaceDraft.saveError",
                  defaultMessage: "Couldn\u2019t save your request. Please try again.",
                }),
              })),
            (y[23] = F.status),
            (y[24] = u))
          : (u = y[24]),
        y[25] !== J || y[26] !== S || y[27] !== V
          ? ((p =
              J &&
              (0, s.jsx)(H.l, {
                role: "alert",
                type: "error",
                content: (0, s.jsx)(d.A, {
                  id: "sharedDot.workspaceDraft.conflict",
                  defaultMessage: "This request changed while you were editing. Reloading will discard your edits.",
                }),
                primaryCtaText: (0, s.jsx)(d.A, {
                  id: "sharedDot.workspaceDraft.reload",
                  defaultMessage: "Reload request",
                }),
                isPrimaryCtaDisabled: S,
                onPrimaryCtaClick: () => void V(),
              })),
            (y[25] = J),
            (y[26] = S),
            (y[27] = V),
            (y[28] = p))
          : (p = y[28]),
        y[29] !== J || y[30] !== F.fromResult || y[31] !== S || y[32] !== W || y[33] !== E
          ? ((g =
              F.fromResult &&
              (0, s.jsx)(m.$, {
                type: "button",
                size: "catalogAction",
                color: "outline",
                disabled: W || (J && S),
                onClick: () => E(void 0),
                children: (0, s.jsx)(d.A, { id: "sharedDot.workspaceDraft.back", defaultMessage: "Back" }),
              })),
            (y[29] = J),
            (y[30] = F.fromResult),
            (y[31] = S),
            (y[32] = W),
            (y[33] = E),
            (y[34] = g))
          : (g = y[34]),
        y[35] !== en
          ? ((h = (0, s.jsx)(d.A, {
              id: "sharedDot.workspaceDraft.submit",
              defaultMessage: "{action, select, update {Update request} other {Send request}}",
              values: { action: en },
            })),
            (y[35] = en),
            (y[36] = h))
          : (h = y[36]),
        y[37] !== X || y[38] !== W || y[39] !== h
          ? ((f = (0, s.jsx)(m.$, {
              type: "submit",
              color: "primary",
              size: "catalogAction",
              className: "flex-1 justify-center",
              loading: W,
              disabled: X,
              children: h,
            })),
            (y[37] = X),
            (y[38] = W),
            (y[39] = h),
            (y[40] = f))
          : (f = y[40]),
        y[41] !== g || y[42] !== f
          ? ((b = (0, s.jsxs)("div", { className: "mt-2 flex flex-wrap items-center gap-2", children: [g, f] })),
            (y[41] = g),
            (y[42] = f),
            (y[43] = b))
          : (b = y[43]),
        (0, s.jsxs)(s.Fragment, {
          children: [
            eo,
            (0, s.jsxs)("form", {
              className: "flex min-w-0 flex-col gap-4",
              onSubmit: (e) => {
                ;(e.preventDefault(),
                  e.stopPropagation(),
                  X ||
                    (async () => {
                      let e = F.idempotencyKey ?? crypto.randomUUID()
                      E({ ...F, idempotencyKey: e, status: "saving" })
                      try {
                        if (
                          !(await (0, v.DT)(k, {
                            target: C,
                            pluginId: D,
                            userId: j,
                            pending: F.pending,
                            reason: F.reason,
                            audience: Y,
                            idempotencyKey: e,
                            assertCurrent: w.onBeforeSubmit,
                          }))
                        )
                          return void E({ ...F, idempotencyKey: e, status: "conflict" })
                        ;(O(F.pending ? "updated" : "sent"), E(void 0))
                      } catch (t) {
                        E({
                          ...F,
                          idempotencyKey: e,
                          status: t instanceof es.fk && 409 === t.status ? "conflict" : "error",
                        })
                      }
                    })())
              },
              children: [
                a,
                (0, s.jsx)(Z.TM, {
                  required: !0,
                  rows: 4,
                  maxLength: 4e3,
                  disabled: W || (J && S),
                  "aria-label": r,
                  value: F.reason,
                  onChange: (e) => E({ ...F, reason: e.target.value }),
                }),
                F.pending &&
                  F.reason === F.pending.reason &&
                  F.reason !== $.trim() &&
                  (0, s.jsx)(m.$, {
                    type: "button",
                    color: "outline",
                    size: "catalogAction",
                    className: "self-start",
                    disabled: W || J,
                    onClick: () => E({ ...F, reason: $ }),
                    children: (0, s.jsx)(d.A, {
                      id: "sharedDot.workspaceDraft.useSuggestion",
                      defaultMessage: "Use suggested message",
                    }),
                  }),
                c,
                u,
                p,
                b,
              ],
            }),
            w.retry,
          ],
        })
      )
    }
    function er(e) {
      let t,
        a,
        o,
        r,
        i,
        c,
        u,
        p,
        g = (0, n.c)(20),
        { editing: h } = e,
        x = (0, R.A)(),
        b = (0, l.useId)()
      g[0] !== x
        ? ((t = x.formatMessage({
            id: "sharedDot.workspaceDraft.recipient",
            defaultMessage: "Your request goes to a workspace admin",
          })),
          (g[0] = x),
          (g[1] = t))
        : (t = g[1])
      let y = t
      return (
        g[2] !== h
          ? ((a = (0, s.jsx)("h3", {
              className: "text-base font-medium text-default",
              children: h
                ? (0, s.jsx)(d.A, { ...k.nX })
                : (0, s.jsx)(d.A, { id: "sharedDot.workspaceDraft.title", defaultMessage: "Request a connection" }),
            })),
            (g[2] = h),
            (g[3] = a))
          : (a = g[3]),
        g[4] !== x
          ? ((o = x.formatMessage({
              id: "sharedDot.workspaceDraft.aboutRecipient",
              defaultMessage: "Who reviews this request?",
            })),
            (g[4] = x),
            (g[5] = o))
          : (o = g[5]),
        g[6] === Symbol.for("react.memo_cache_sentinel") ? ((r = (0, s.jsx)(f.ehD, {})), (g[6] = r)) : (r = g[6]),
        g[7] !== y || g[8] !== b
          ? ((i = (0, s.jsx)("span", { hidden: !0, id: b, children: y })), (g[7] = y), (g[8] = b), (g[9] = i))
          : (i = g[9]),
        g[10] !== b || g[11] !== o || g[12] !== i
          ? ((c = (0, s.jsxs)(m.$, {
              type: "button",
              size: "inline",
              color: "ghostTertiary",
              className: "relative top-0.5",
              "aria-describedby": b,
              "aria-label": o,
              children: [r, i],
            })),
            (g[10] = b),
            (g[11] = o),
            (g[12] = i),
            (g[13] = c))
          : (c = g[13]),
        g[14] !== y || g[15] !== c
          ? ((u = (0, s.jsx)(P.m, { content: y, children: c })), (g[14] = y), (g[15] = c), (g[16] = u))
          : (u = g[16]),
        g[17] !== a || g[18] !== u
          ? ((p = (0, s.jsxs)("div", { className: "flex items-baseline gap-1", children: [a, u] })),
            (g[17] = a),
            (g[18] = u),
            (g[19] = p))
          : (p = g[19]),
        p
      )
    }
    function ei(e) {
      let t,
        a,
        o,
        r,
        i,
        c,
        l,
        u,
        p,
        g,
        h = (0, n.c)(35),
        {
          pluginName: f,
          dotName: x,
          accountId: b,
          connectorId: y,
          request: j,
          openResult: v,
          onShowDraft: w,
          onCheckAccess: k,
        } = e,
        C = "closed" === j.status,
        A = C ? j.resolution : v,
        D = C ? ("fulfilled" === A ? "done" : "unknown") : "pending",
        I = A ?? "other"
      return (
        h[0] !== x || h[1] !== I
          ? ((t = (0, s.jsx)(d.A, {
              id: "sharedDot.workspaceDraft.outcome",
              defaultMessage:
                "{result, select, sent {Requested a workspace connection for {dot}. Awaiting admin review.} updated {Updated the connection request for {dot}. Awaiting admin review.} fulfilled {An admin fulfilled your last connection request for {dot}} denied {An admin declined your last connection request for {dot}} canceled {Your last connection request for {dot} was canceled} superseded {Your last connection request for {dot} was replaced} other {Your last connection request for {dot} was closed}}",
              values: { result: I, dot: x },
            })),
            (h[0] = x),
            (h[1] = I),
            (h[2] = t))
          : (t = h[2]),
        h[3] !== f || h[4] !== D || h[5] !== t
          ? ((a = (0, s.jsx)(O, { pluginName: f, state: D, children: t })),
            (h[3] = f),
            (h[4] = D),
            (h[5] = t),
            (h[6] = a))
          : (a = h[6]),
        h[7] !== C || h[8] !== j.reason
          ? ((o =
              !C &&
              (0, s.jsx)("p", {
                className: "line-clamp-4 wrap-anywhere whitespace-pre-wrap select-text",
                children: j.reason,
              })),
            (h[7] = C),
            (h[8] = j.reason),
            (h[9] = o))
          : (o = h[9]),
        h[10] !== C || h[11] !== j.closing_note
          ? ((r =
              C &&
              j.closing_note &&
              (0, s.jsx)("p", {
                className: "wrap-anywhere whitespace-pre-wrap select-text",
                children: j.closing_note,
              })),
            (h[10] = C),
            (h[11] = j.closing_note),
            (h[12] = r))
          : (r = h[12]),
        h[13] !== k || h[14] !== j.resolution
          ? ((i =
              "fulfilled" === j.resolution &&
              k &&
              (0, s.jsx)(m.$, {
                type: "button",
                color: "primary",
                onClick: k,
                children: (0, s.jsx)(d.A, {
                  id: "sharedDot.workspaceDraft.checkAccess",
                  defaultMessage: "Check access",
                }),
              })),
            (h[13] = k),
            (h[14] = j.resolution),
            (h[15] = i))
          : (i = h[15]),
        h[16] !== C
          ? ((c = C
              ? (0, s.jsx)(d.A, { id: "sharedDot.workspaceDraft.newRequest", defaultMessage: "New request" })
              : (0, s.jsx)(d.A, { id: "sharedDot.workspaceDraft.edit", defaultMessage: "Edit request" })),
            (h[16] = C),
            (h[17] = c))
          : (c = h[17]),
        h[18] !== w || h[19] !== c
          ? ((l = (0, s.jsx)(m.$, { type: "button", color: "outline", onClick: w, children: c })),
            (h[18] = w),
            (h[19] = c),
            (h[20] = l))
          : (l = h[20]),
        h[21] !== b || h[22] !== C || h[23] !== y || h[24] !== j.id
          ? ((u = !C && (0, s.jsx)(ec, { accountId: b, connectorId: y, requestId: j.id })),
            (h[21] = b),
            (h[22] = C),
            (h[23] = y),
            (h[24] = j.id),
            (h[25] = u))
          : (u = h[25]),
        h[26] !== u || h[27] !== i || h[28] !== l
          ? ((p = (0, s.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [i, l, u] })),
            (h[26] = u),
            (h[27] = i),
            (h[28] = l),
            (h[29] = p))
          : (p = h[29]),
        h[30] !== p || h[31] !== a || h[32] !== o || h[33] !== r
          ? ((g = (0, s.jsxs)(s.Fragment, { children: [a, o, r, p] })),
            (h[30] = p),
            (h[31] = a),
            (h[32] = o),
            (h[33] = r),
            (h[34] = g))
          : (g = h[34]),
        g
      )
    }
    function ec(e) {
      let t,
        a,
        o,
        r,
        c = (0, n.c)(9),
        { accountId: l, connectorId: u, requestId: p } = e,
        { data: h, isError: m } = (0, i._U)(W.t, l),
        f = (0, i.Ul)(g.mZ),
        x = (0, i.Ul)(X.a)
      if (
        m ||
        f ||
        (h?.account_user.role !== "account-admin" && h?.account_user.role !== "account-owner") ||
        x?.data == null
      )
        return null
      c[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = null), (c[0] = t)) : (t = c[0])
      let b = x?.data?.chatGptDesktopAuthOrigin != null
      return (
        c[1] !== l || c[2] !== u || c[3] !== p || c[4] !== b
          ? ((a = new URL(
              `/workspace/${encodeURIComponent(l)}/shared-links`,
              b ? "https://admin.api.openai.org" : "https://admin.openai.com",
            )).searchParams.set("tab", "requests"),
            a.searchParams.set("setup_connector", u),
            a.searchParams.set("setup_request", p),
            (c[1] = l),
            (c[2] = u),
            (c[3] = p),
            (c[4] = b),
            (c[5] = a))
          : (a = c[5]),
        c[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, s.jsx)(d.A, {
              id: "sharedDot.workspaceDraft.setup",
              defaultMessage: "Continue setup in Admin Console",
            })),
            (c[6] = o))
          : (o = c[6]),
        c[7] !== a.href
          ? ((r = (0, s.jsx)(J.G, { href: a.href, initiator: "external_link", className: "inline-flex", children: o })),
            (c[7] = a.href),
            (c[8] = r))
          : (r = c[8]),
        r
      )
    }
    function el(e) {
      let { accountId: t, hostId: a, dotId: n, pluginName: o, ...r } = e,
        c = (0, i.Ul)(y.Te),
        l = (0, i.Ul)(_.Rj),
        d = (0, i.Ul)(g.chatGptAuthenticatedAccountId$),
        u = (0, i.Ul)(p.tT),
        h = (0, i.Ul)(g.chatGptAuthenticatedUserId$),
        m = (0, i.Ul)(D.oY),
        { data: f, isError: x } = (0, i._U)(j.jC, n)
      if (
        !c ||
        l ||
        !(0, N.hE)(a) ||
        t !== d ||
        t !== u ||
        !h ||
        !m ||
        x ||
        f?.id !== n ||
        "active" !== f.status ||
        "shared" !== f.scope ||
        r.intent.dot_id !== n ||
        !f.service_account_account_user_id
      )
        return null
      let b = f.display_name || "Dot"
      if (!(0, y.bH)(f)) return (0, s.jsx)(L, { dotName: b, pluginName: o, intent: r.intent })
      let v = { accountId: t, dotId: n, serviceAccountId: f.service_account_account_user_id }
      return (0, s.jsx)(
        ep,
        { session: { target: v, userId: h, requestUserId: m, dotName: b, pluginName: o }, setup: r },
        JSON.stringify([v, h, m, r]),
      )
    }
    function ed(e) {
      let t,
        a,
        o,
        i = (0, n.c)(9),
        { path: c, children: l } = e
      if ("direct" === c) {
        let e
        return (i[0] !== l ? ((e = (0, s.jsx)(s.Fragment, { children: l })), (i[0] = l), (i[1] = e)) : (e = i[1]), e)
      }
      let d = "draft" === c && "w-lg"
      return (
        i[2] !== d ? ((t = (0, r.A)("guided-connection-card max-w-full", d)), (i[2] = d), (i[3] = t)) : (t = i[3]),
        i[4] !== l
          ? ((a = (0, s.jsx)("div", { className: "flex min-w-0 flex-col gap-3 p-4 text-sm", children: l })),
            (i[4] = l),
            (i[5] = a))
          : (a = i[5]),
        i[6] !== t || i[7] !== a
          ? ((o = (0, s.jsx)(M.t, { className: t, variant: "outlined", dividers: !1, children: a })),
            (i[6] = t),
            (i[7] = a),
            (i[8] = o))
          : (o = i[8]),
        o
      )
    }
    function eu(e) {
      let t,
        a,
        o,
        r,
        i,
        c,
        u,
        p,
        g,
        m,
        x = (0, n.c)(29),
        { pluginName: y, intent: j, children: v } = e,
        [w, k] = (0, l.useState)(!1),
        C = (0, l.useId)()
      ;(x[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, s.jsx)(f.Dli, {})), (x[0] = t)) : (t = x[0]),
        x[1] !== y
          ? ((a = (0, s.jsx)(h.R, { knownAppId: y, size: 20, alt: "", fallback: t })), (x[1] = y), (x[2] = a))
          : (a = x[2]),
        x[3] !== w ? ((o = () => k(!w)), (x[3] = w), (x[4] = o)) : (o = x[4]),
        x[5] !== y
          ? ((r = (0, s.jsx)(d.A, {
              id: "sharedDot.setup.connectionReceipt",
              defaultMessage: "{app} connection",
              values: { app: y },
            })),
            (x[5] = y),
            (x[6] = r))
          : (r = x[6]),
        x[7] !== C || x[8] !== w || x[9] !== a || x[10] !== o || x[11] !== r
          ? ((i = (0, s.jsx)(b.L, { icon: a, "aria-expanded": w, "aria-controls": C, onClick: o, children: r })),
            (x[7] = C),
            (x[8] = w),
            (x[9] = a),
            (x[10] = o),
            (x[11] = r),
            (x[12] = i))
          : (i = x[12]))
      let A = !w
      return (
        x[13] !== v || x[14] !== y
          ? ((c = (0, s.jsx)(O, { pluginName: y, state: "done", children: v })), (x[13] = v), (x[14] = y), (x[15] = c))
          : (c = x[15]),
        x[16] !== j.purpose || x[17] !== j.resource
          ? ((u = (0, s.jsx)("div", {
              className: "wrap-anywhere",
              children: (0, s.jsx)(d.A, {
                id: "sharedDot.setup.requestedConnectionDetails",
                defaultMessage: "Requested for {resource} \xb7 {purpose}",
                values: { resource: j.resource, purpose: j.purpose },
              }),
            })),
            (x[16] = j.purpose),
            (x[17] = j.resource),
            (x[18] = u))
          : (u = x[18]),
        x[19] !== c || x[20] !== u
          ? ((p = (0, s.jsxs)(ed, { children: [c, u] })), (x[19] = c), (x[20] = u), (x[21] = p))
          : (p = x[21]),
        x[22] !== C || x[23] !== A || x[24] !== p
          ? ((g = (0, s.jsx)("div", { id: C, hidden: A, children: p })),
            (x[22] = C),
            (x[23] = A),
            (x[24] = p),
            (x[25] = g))
          : (g = x[25]),
        x[26] !== g || x[27] !== i
          ? ((m = (0, s.jsxs)("div", { className: "flex max-w-full flex-col items-start gap-2", children: [i, g] })),
            (x[26] = g),
            (x[27] = i),
            (x[28] = m))
          : (m = x[28]),
        m
      )
    }
    function ep(e) {
      let t,
        a,
        o = (0, n.c)(61),
        { session: r, setup: c } = e,
        l = (0, i.gh)(_.GD),
        { target: u, userId: p, dotName: g, pluginName: h } = r,
        { reference: f } = c,
        x = f ?? ""
      o[0] !== x || o[1] !== u.accountId || o[2] !== p
        ? ((t = { accountId: u.accountId, userId: p, reference: x }),
          (o[0] = x),
          (o[1] = u.accountId),
          (o[2] = p),
          (o[3] = t))
        : (t = o[3])
      let { status: b, action: y } = (0, i._U)(w.iK, t)
      if ("success" === b) {
        let e, t
        return (
          o[4] !== y || o[5] !== g
            ? ((e = (0, s.jsx)(B, { action: y, dotName: g })), (o[4] = y), (o[5] = g), (o[6] = e))
            : (e = o[6]),
          o[7] !== h || o[8] !== c.intent || o[9] !== e
            ? ((t = (0, s.jsx)(eu, { pluginName: h, intent: c.intent, children: e })),
              (o[7] = h),
              (o[8] = c.intent),
              (o[9] = e),
              (o[10] = t))
            : (t = o[10]),
          t
        )
      }
      if ("error" === b) {
        let e, t, a
        return (
          o[11] !== y || o[12] !== g
            ? ((e = y && (0, s.jsx)(B, { action: y, dotName: g })), (o[11] = y), (o[12] = g), (o[13] = e))
            : (e = o[13]),
          o[14] !== g
            ? ((t = (0, s.jsx)("div", {
                children: (0, s.jsx)(d.A, {
                  id: "sharedDot.setup.resumeUnconfirmed",
                  defaultMessage: "Couldn\u2019t confirm {name} resumed. Check the chat before retrying.",
                  values: { name: g },
                }),
              })),
              (o[14] = g),
              (o[15] = t))
            : (t = o[15]),
          o[16] !== h || o[17] !== e || o[18] !== t
            ? ((a = (0, s.jsx)(ed, {
                children: (0, s.jsxs)(O, { pluginName: h, state: "unknown", children: [e, t] }),
              })),
              (o[16] = h),
              (o[17] = e),
              (o[18] = t),
              (o[19] = a))
            : (a = o[19]),
          a
        )
      }
      if ((0, S.E)(b, "checking", "pending")) {
        let e, t
        return (
          o[20] !== g || o[21] !== b
            ? ((e = (0, s.jsx)(d.A, {
                id: "sharedDot.setup.finishing",
                defaultMessage:
                  "{status, select, checking {Checking {dot}\u2019s connection\u2026} other {Notifying {dot}\u2026}}",
                values: { status: b, dot: g },
              })),
              (o[20] = g),
              (o[21] = b),
              (o[22] = e))
            : (e = o[22]),
          o[23] !== h || o[24] !== e
            ? ((t = (0, s.jsx)(ed, { children: (0, s.jsx)(O, { pluginName: h, state: "busy", children: e }) })),
              (o[23] = h),
              (o[24] = e),
              (o[25] = t))
            : (t = o[25]),
          t
        )
      }
      if ("unverified" === b && f) {
        let e, t, a, n, r, i, x, b, j, v, k
        return (
          o[26] !== y || o[27] !== g
            ? ((e =
                (0, S.E)(y, "workspace", "read", "write") &&
                (0, s.jsx)("div", { children: (0, s.jsx)(B, { action: y, dotName: g }) })),
              (o[26] = y),
              (o[27] = g),
              (o[28] = e))
            : (e = o[28]),
          o[29] !== g
            ? ((t = (0, s.jsx)(d.A, {
                id: "sharedDot.setup.unverified",
                defaultMessage: "Couldn\u2019t verify the connection yet. {name} hasn\u2019t resumed the task.",
                values: { name: g },
              })),
              (o[29] = g),
              (o[30] = t))
            : (t = o[30]),
          o[31] !== h || o[32] !== e || o[33] !== t
            ? ((a = (0, s.jsxs)(O, { pluginName: h, state: "unknown", children: [e, t] })),
              (o[31] = h),
              (o[32] = e),
              (o[33] = t),
              (o[34] = a))
            : (a = o[34]),
          o[35] !== f || o[36] !== l || o[37] !== c.pluginId || o[38] !== u || o[39] !== p
            ? ((n = () =>
                void (0, V.completeSharedDotConnectionSetup)(l, {
                  ...u,
                  userId: p,
                  reference: f,
                  pluginId: c.pluginId,
                })),
              (o[35] = f),
              (o[36] = l),
              (o[37] = c.pluginId),
              (o[38] = u),
              (o[39] = p),
              (o[40] = n))
            : (n = o[40]),
          o[41] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, s.jsx)(d.A, { id: "sharedDot.setup.checkAgain", defaultMessage: "Check again" })), (o[41] = r))
            : (r = o[41]),
          o[42] !== n
            ? ((i = (0, s.jsx)(m.$, { color: "primary", onClick: n, children: r })), (o[42] = n), (o[43] = i))
            : (i = o[43]),
          o[44] !== f || o[45] !== l || o[46] !== u.accountId || o[47] !== p
            ? ((x = () =>
                l.set(w.iK, { accountId: u.accountId, userId: p, reference: f }, { status: "idle", pluginIds: [] })),
              (o[44] = f),
              (o[45] = l),
              (o[46] = u.accountId),
              (o[47] = p),
              (o[48] = x))
            : (x = o[48]),
          o[49] === Symbol.for("react.memo_cache_sentinel")
            ? ((b = (0, s.jsx)(d.A, { id: "sharedDot.setup.reviewConnection", defaultMessage: "Review connection" })),
              (o[49] = b))
            : (b = o[49]),
          o[50] !== x
            ? ((j = (0, s.jsx)(m.$, { color: "ghost", onClick: x, children: b })), (o[50] = x), (o[51] = j))
            : (j = o[51]),
          o[52] !== j || o[53] !== i
            ? ((v = (0, s.jsxs)("div", { className: "flex flex-wrap gap-2", children: [i, j] })),
              (o[52] = j),
              (o[53] = i),
              (o[54] = v))
            : (v = o[54]),
          o[55] !== v || o[56] !== a
            ? ((k = (0, s.jsxs)(ed, { children: [a, v] })), (o[55] = v), (o[56] = a), (o[57] = k))
            : (k = o[57]),
          k
        )
      }
      return (
        o[58] !== r || o[59] !== c
          ? ((a = (0, s.jsx)(eg, { session: r, setup: c })), (o[58] = r), (o[59] = c), (o[60] = a))
          : (a = o[60]),
        a
      )
    }
    function eg(e) {
      let t,
        a,
        r,
        b,
        w,
        N,
        M,
        P,
        R,
        G,
        E,
        L,
        O,
        $,
        K,
        z,
        F,
        W,
        H,
        J,
        Z = (0, n.c)(123),
        { session: X, setup: ee } = e,
        et = (0, i.gh)(_.GD),
        { target: ea, userId: es, requestUserId: eo, dotName: er } = X,
        { intent: ei, pluginId: ec, reference: el } = ee,
        [ep, eg] = (0, l.useState)(!1),
        [eb, ey] = (0, l.useState)()
      ;(Z[0] !== ec ? ((t = [ec]), (Z[0] = ec), (Z[1] = t)) : (t = Z[1]),
        Z[2] !== t || Z[3] !== ea
          ? ((a = { target: ea, pluginIds: t }), (Z[2] = t), (Z[3] = ea), (Z[4] = a))
          : (a = Z[4]))
      let ej = a,
        ev = (0, i._U)(D.t_, ej),
        ew = (0, i.Ul)(C.X),
        ek = (0, c.L7)((0, o.WT)(v.jO, ea.accountId)),
        { data: eC, error: eA, refetch: eD } = (0, i._U)(A.Jb, ea),
        eI = ev?.data?.inventory,
        eN = ev?.data?.listings.get(ec),
        e_ = eN?.connectorId,
        eM = e_ ? (0, u.$)(e_) : null,
        eS = (e) => (0, u.$)(e) === eM,
        eT = null != eN && null != eM && !ew.has(eM) && (0, D.LD)(eN, eS, ew).every(eS)
      Z[5] !== eI || Z[6] !== eS || Z[7] !== eC
        ? ((r = null != eI && Array.from((0, A.n_)(eI.connections, eC).connectorIds).some(eS)),
          (Z[5] = eI),
          (Z[6] = eS),
          (Z[7] = eC),
          (Z[8] = r))
        : (r = Z[8])
      let eU = r,
        eq = "existing" === ei.route ? void 0 : ei.route,
        eP = ek && null != eN && (0, k.aU)(eN)
      Z[9] !== eS ? ((b = (e) => eS(e.connectorId)), (Z[9] = eS), (Z[10] = b)) : (b = Z[10])
      let eR = (0, I.BO)(eI?.workspaceConnections ?? [], eN?.id ?? null, e_).filter(b)
      ;(Z[11] !== eC ? ((w = eC ?? []), (Z[11] = eC), (Z[12] = w)) : (w = Z[12]),
        Z[13] !== eS
          ? ((N = (e) => eS(e.connectorId) && !e.linkSharingBlocked && !e.requiresReauth), (Z[13] = eS), (Z[14] = N))
          : (N = Z[14]))
      let eG = w.filter(N),
        eE =
          eT &&
          !ev?.error &&
          !eA &&
          null != eC &&
          eI?.directConnectionsAvailable === !0 &&
          null != eI.workspaceConnections,
        eL =
          eE && eU && ("direct" === eq || ("workspace" === eq && eR.length > 0) || ("personal" === eq && eG.some(em))),
        {
          data: eO,
          isFetched: eB,
          isFetching: e$,
          error: eK,
          refetch: ez,
        } = (0, i._U)(D.D1, e_ ?? "", { enabled: eL }),
        eF = eE && (!eU || (eL && !0 === eO && !eK)),
        eY = eF ? eR : [],
        eQ = eG.filter((e) =>
          null == e.capability ? eF : e.canUpdate && "read_only" === e.capability && "read_write" === ei.access,
        ),
        eV = []
      ;(eU && eV.push("enabled"), eY.length && eV.push("workspace"), eQ.length && eV.push("personal"))
      let eW = eF && ("direct" === eq || (!eV.length && !("draft" === eq && eP))),
        eH = e_ ?? ""
      Z[15] !== ec || Z[16] !== eH || Z[17] !== ea
        ? ((M = { target: ea, pluginId: ec, connectorId: eH }), (Z[15] = ec), (Z[16] = eH), (Z[17] = ea), (Z[18] = M))
        : (M = Z[18])
      let { data: eJ, isFetched: eZ, isFetching: eX, error: e0, refetch: e1 } = (0, i._U)(V.J, M, { enabled: eW })
      ;(eW && eJ && !e0 && eV.push("direct"), eP && eV.push("draft"))
      let e2 = eq && eV.includes(eq) ? eq : eV[0]
      Z[19] !== eo || Z[20] !== et || Z[21] !== ea || Z[22] !== es
        ? ((P = () => {
            if (
              ((0, q.ye)(et, ea),
              et.get(_.Rj) ||
                !et.get(y.Te) ||
                et.get(g.chatGptAuthenticatedUserId$) !== es ||
                et.get(D.oY) !== eo ||
                et.get(g.chatGptAuthenticatedAccountId$) !== ea.accountId ||
                et.get(p.tT) !== ea.accountId ||
                et.get(j.jC, ea.dotId).data?.status !== "active")
            )
              throw new DOMException("Connection setup context changed", "AbortError")
          }),
          (Z[19] = eo),
          (Z[20] = et),
          (Z[21] = ea),
          (Z[22] = es),
          (Z[23] = P))
        : (P = Z[23])
      let e3 = P
      Z[24] !== e3 || Z[25] !== ec || Z[26] !== el || Z[27] !== et || Z[28] !== ea || Z[29] !== es
        ? ((R = async (e) => {
            ;(e3(),
              ey(e),
              await (0, V.completeSharedDotConnectionSetup)(et, {
                ...ea,
                userId: es,
                pluginId: ec,
                reference: el,
                action: e,
              }))
          }),
          (Z[24] = e3),
          (Z[25] = ec),
          (Z[26] = el),
          (Z[27] = et),
          (Z[28] = ea),
          (Z[29] = es),
          (Z[30] = R))
        : (R = Z[30])
      let e4 = R
      Z[31] !== e3 || Z[32] !== e4 || Z[33] !== ei.access || Z[34] !== et || Z[35] !== ea || Z[36] !== es
        ? ((G = async (e, t) => {
            ey("pending")
            try {
              ;(e3(),
                "personal" === e
                  ? (await (0, A.X0)(et, ea, t, ei.access, es), await e4("read_only" === ei.access ? "read" : "write"))
                  : (await (0, D._f)(et, ea, t, !0, e3), await e4("workspace")))
            } catch {
              ey("failed")
            }
          }),
          (Z[31] = e3),
          (Z[32] = e4),
          (Z[33] = ei.access),
          (Z[34] = et),
          (Z[35] = ea),
          (Z[36] = es),
          (Z[37] = G))
        : (G = Z[37])
      let e5 = G
      if (!el && eb && !(0, S.E)(eb, "pending", "failed")) {
        let e, t, a
        return (
          Z[38] !== er || Z[39] !== eb
            ? ((e = (0, s.jsx)(B, { action: eb, dotName: er })), (Z[38] = er), (Z[39] = eb), (Z[40] = e))
            : (e = Z[40]),
          Z[41] !== er
            ? ((t = (0, s.jsx)("div", {
                children: (0, s.jsx)(d.A, {
                  id: "sharedDot.setup.manualContinue",
                  defaultMessage: "Ask {name} to continue in chat.",
                  values: { name: er },
                }),
              })),
              (Z[41] = er),
              (Z[42] = t))
            : (t = Z[42]),
          Z[43] !== ei || Z[44] !== X.pluginName || Z[45] !== e || Z[46] !== t
            ? ((a = (0, s.jsxs)(eu, { pluginName: X.pluginName, intent: ei, children: [e, t] })),
              (Z[43] = ei),
              (Z[44] = X.pluginName),
              (Z[45] = e),
              (Z[46] = t),
              (Z[47] = a))
            : (a = Z[47]),
          a
        )
      }
      if (ev?.error || eA) {
        let e
        return (
          Z[48] !== eD || Z[49] !== ev || Z[50] !== eA
            ? ((e = (0, s.jsx)(ef, {
                onRetry: () => {
                  ;(ev?.error && ev.retry(), eA && eD())
                },
              })),
              (Z[48] = eD),
              (Z[49] = ev),
              (Z[50] = eA),
              (Z[51] = e))
            : (e = Z[51]),
          e
        )
      }
      if (!eI || !eC) {
        let e
        return (
          Z[52] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, s.jsx)(x.y, {})), (Z[52] = e)) : (e = Z[52]),
          e
        )
      }
      if (!eN || (eM && ew.has(eM))) {
        let e
        return (
          Z[53] !== X.pluginName
            ? ((e = (0, s.jsx)(ex, { pluginName: X.pluginName })), (Z[53] = X.pluginName), (Z[54] = e))
            : (e = Z[54]),
          e
        )
      }
      Z[55] === Symbol.for("react.memo_cache_sentinel") ? ((E = (0, s.jsx)(f.Dli, {})), (Z[55] = E)) : (E = Z[55])
      let e6 = (0, s.jsx)(h.R, {
          className: "size-5 shrink-0",
          knownAppId: eN.displayName,
          connectorId: e_,
          logoUrl: eN.logoPath,
          alt: "",
          fallback: E,
        }),
        e7 = (0, s.jsxs)("div", {
          className: "flex items-center gap-2 font-medium",
          children: [
            e6,
            (0, s.jsx)("span", {
              className: "min-w-0 break-words",
              children: (0, s.jsx)(d.A, {
                id: "sharedDot.setup.heading",
                defaultMessage: "{name} \xb7 {resource}",
                values: { name: eN.displayName, resource: ei.resource },
              }),
            }),
          ],
        })
      if (!eT || !e_) {
        let e
        return (
          Z[56] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(m.$, {
                color: "secondary",
                onClick: () => eg(!0),
                children: (0, s.jsx)(d.A, { id: "sharedDot.setup.multiple", defaultMessage: "Review plugin setup" }),
              })),
              (Z[56] = e))
            : (e = Z[56]),
          (0, s.jsxs)(ed, {
            children: [
              e7,
              e,
              ep &&
                (0, s.jsx)(U.SharedDotPluginSetup, {
                  target: ea,
                  selected: eN,
                  inventory: eI,
                  chatSetup: { pluginId: ec, reference: el, action: "setup" },
                  onConnected: () => e4("setup"),
                  onClose: () => eg(!1),
                }),
            ],
          })
        )
      }
      if (!eE) {
        let e
        return (
          Z[57] !== ev
            ? ((e = (0, s.jsx)(ef, { onRetry: () => void ev?.retry() })), (Z[57] = ev), (Z[58] = e))
            : (e = Z[58]),
          e
        )
      }
      if ((eL && e$ && !eB) || (eW && eX && !eZ)) {
        let e
        return (
          Z[59] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, s.jsx)(x.y, {})), (Z[59] = e)) : (e = Z[59]),
          e
        )
      }
      let e8 = null
      if (eL && (eK || null == eO)) {
        let e, t
        ;(Z[60] !== ez ? ((e = () => void ez()), (Z[60] = ez), (Z[61] = e)) : (e = Z[61]),
          Z[62] !== e$ || Z[63] !== e
            ? ((t = (0, s.jsx)(ef, { check: "multiple", busy: e$, onRetry: e })),
              (Z[62] = e$),
              (Z[63] = e),
              (Z[64] = t))
            : (t = Z[64]),
          (e8 = t))
      } else if (eW && (e0 || null == eJ)) {
        let e, t
        ;(Z[65] !== e1 ? ((e = () => void e1()), (Z[65] = e1), (Z[66] = e)) : (e = Z[66]),
          Z[67] !== eX || Z[68] !== e
            ? ((t = (0, s.jsx)(ef, { check: "direct", busy: eX, onRetry: e })), (Z[67] = eX), (Z[68] = e), (Z[69] = t))
            : (t = Z[69]),
          (e8 = t))
      }
      if (!e2) {
        let e
        return (
          Z[70] !== e8 || Z[71] !== X.pluginName
            ? ((e = e8 ?? (0, s.jsx)(ex, { pluginName: X.pluginName })),
              (Z[70] = e8),
              (Z[71] = X.pluginName),
              (Z[72] = e))
            : (e = Z[72]),
          e
        )
      }
      let e9 =
          "personal" === e2
            ? eQ.map(eh)
            : eY.map((e) => ({
                linkId: e.linkId,
                name: e.name,
                description: e.description,
                label: [e.name || eN.displayName, e.ownerName].filter(Boolean).join(" \xb7 "),
              })),
        te = "pending" === eb
      Z[73] !== e4 || Z[74] !== el
        ? ((L = el ? () => void e4("check").catch(() => ey("failed")) : void 0),
          (Z[73] = e4),
          (Z[74] = el),
          (Z[75] = L))
        : (L = Z[75])
      let tt = L,
        ta = "direct" !== e2 && e7
      ;(Z[76] !== eq || Z[77] !== e8 || Z[78] !== e2
        ? ((O =
            eq &&
            e2 !== eq &&
            !e8 &&
            (0, s.jsx)(d.A, {
              id: "sharedDot.setup.alternative",
              defaultMessage: "That option is unavailable. You can try this instead.",
            })),
          (Z[76] = eq),
          (Z[77] = e8),
          (Z[78] = e2),
          (Z[79] = O))
        : (O = Z[79]),
        Z[80] !== ta || Z[81] !== O
          ? (($ = (0, s.jsxs)(s.Fragment, { children: [ta, O] })), (Z[80] = ta), (Z[81] = O), (Z[82] = $))
          : ($ = Z[82]))
      let ts = $,
        tn = "draft" !== e2 && ts,
        to =
          "direct" === e2 &&
          (0, s.jsx)(Y, { busy: te, open: ep, pluginName: eN.displayName, logo: e6, onConnect: () => eg(!0) })
      ;(Z[83] !== e3 ||
      Z[84] !== e_ ||
      Z[85] !== er ||
      Z[86] !== ei ||
      Z[87] !== ts ||
      Z[88] !== tt ||
      Z[89] !== eN ||
      Z[90] !== e8 ||
      Z[91] !== e2 ||
      Z[92] !== ea
        ? ((K =
            "draft" === e2 &&
            (0, s.jsx)(en, {
              heading: ts,
              retry: e8,
              dotName: er,
              target: ea,
              pluginId: eN.id,
              pluginName: eN.displayName,
              connectorId: e_,
              intent: ei,
              onBeforeSubmit: e3,
              onCheckAccess: tt,
            })),
          (Z[83] = e3),
          (Z[84] = e_),
          (Z[85] = er),
          (Z[86] = ei),
          (Z[87] = ts),
          (Z[88] = tt),
          (Z[89] = eN),
          (Z[90] = e8),
          (Z[91] = e2),
          (Z[92] = ea),
          (Z[93] = K))
        : (K = Z[93]),
        Z[94] !== e9 ||
        Z[95] !== te ||
        Z[96] !== er ||
        Z[97] !== e5 ||
        Z[98] !== ei ||
        Z[99] !== tt ||
        Z[100] !== eN ||
        Z[101] !== e2
          ? ((z =
              !(0, S.E)(e2, "direct", "draft") &&
              (0, s.jsx)(
                Q,
                {
                  accounts: e9,
                  busy: te,
                  dotName: er,
                  pluginName: eN.displayName,
                  intent: ei,
                  path: e2,
                  onGrant: (e, t) => void e5(e, t),
                  onContinue: tt,
                },
                e2,
              )),
            (Z[94] = e9),
            (Z[95] = te),
            (Z[96] = er),
            (Z[97] = e5),
            (Z[98] = ei),
            (Z[99] = tt),
            (Z[100] = eN),
            (Z[101] = e2),
            (Z[102] = z))
          : (z = Z[102]),
        Z[103] !== eb
          ? ((F =
              "failed" === eb &&
              (0, s.jsx)("span", {
                role: "alert",
                children: (0, s.jsx)(d.A, {
                  id: "sharedDot.setup.failed",
                  defaultMessage: "Couldn\u2019t confirm the change. Review the connection before trying again.",
                }),
              })),
            (Z[103] = eb),
            (Z[104] = F))
          : (F = Z[104]))
      let tr = "draft" !== e2 && e8
      return (
        Z[105] !== e2 || Z[106] !== tn || Z[107] !== to || Z[108] !== K || Z[109] !== z || Z[110] !== F || Z[111] !== tr
          ? ((W = (0, s.jsxs)(ed, { path: e2, children: [tn, to, K, z, F, tr] })),
            (Z[105] = e2),
            (Z[106] = tn),
            (Z[107] = to),
            (Z[108] = K),
            (Z[109] = z),
            (Z[110] = F),
            (Z[111] = tr),
            (Z[112] = W))
          : (W = Z[112]),
        Z[113] !== e4 || Z[114] !== e_ || Z[115] !== ep || Z[116] !== ec || Z[117] !== el || Z[118] !== ea
          ? ((H =
              ep &&
              (0, s.jsx)(T.i, {
                target: ea,
                connectorId: e_,
                chatSetup: { pluginId: ec, reference: el, action: "direct" },
                onClose: () => eg(!1),
                onConnected: () => e4("direct"),
              })),
            (Z[113] = e4),
            (Z[114] = e_),
            (Z[115] = ep),
            (Z[116] = ec),
            (Z[117] = el),
            (Z[118] = ea),
            (Z[119] = H))
          : (H = Z[119]),
        Z[120] !== W || Z[121] !== H
          ? ((J = (0, s.jsxs)(s.Fragment, { children: [W, H] })), (Z[120] = W), (Z[121] = H), (Z[122] = J))
          : (J = Z[122]),
        J
      )
    }
    function eh(e) {
      return { linkId: e.linkId, label: e.accountLabel, name: e.displayName }
    }
    function em(e) {
      return null == e.capability
    }
    function ef(e) {
      let t,
        a,
        o,
        r,
        i = (0, n.c)(9),
        { check: c, busy: l, onRetry: u } = e,
        p = void 0 === c ? "inventory" : c
      return (
        i[0] !== p
          ? ((t = (0, s.jsx)(d.A, {
              id: "sharedDot.setup.checkFailed",
              defaultMessage:
                "{check, select, direct {Couldn\u2019t check whether you can connect a new account} multiple {Couldn\u2019t check whether you can add another connection} other {Couldn\u2019t load connection options}}",
              values: { check: p },
            })),
            (i[0] = p),
            (i[1] = t))
          : (t = i[1]),
        i[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)(d.A, { id: "sharedDot.setup.retry", defaultMessage: "Retry" })), (i[2] = a))
          : (a = i[2]),
        i[3] !== l || i[4] !== u
          ? ((o = (0, s.jsx)(m.$, { color: "ghostSecondary", size: "compact", loading: l, onClick: u, children: a })),
            (i[3] = l),
            (i[4] = u),
            (i[5] = o))
          : (o = i[5]),
        i[6] !== t || i[7] !== o
          ? ((r = (0, s.jsxs)("div", {
              role: "status",
              className: "flex items-center gap-2 text-sm text-secondary",
              children: [t, o],
            })),
            (i[6] = t),
            (i[7] = o),
            (i[8] = r))
          : (r = i[8]),
        r
      )
    }
    function ex(e) {
      let t,
        a,
        o = (0, n.c)(3),
        { pluginName: r } = e
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(d.A, {
              id: "sharedDot.setup.unavailable",
              defaultMessage: "No setup options are available to you for this app.",
            })),
            (o[0] = t))
          : (t = o[0]),
        o[1] !== r
          ? ((a = (0, s.jsx)(ed, { children: (0, s.jsx)(O, { pluginName: r, state: "unknown", children: t }) })),
            (o[1] = r),
            (o[2] = a))
          : (a = o[2]),
        a
      )
    }
  },
  Sl7N(e, t, a) {
    var s = a("H5Qk"),
      n = a("CMv2"),
      o = a("vsVS"),
      r = a("pxeg"),
      i = a("CiNB"),
      c = a("hOO0")
    let l = (0, s.YK)({
        teamChat: { id: "dotIsland.connections.teamChat", defaultMessage: "Team chat" },
        issueTracker: { id: "dotIsland.connections.issueTracker", defaultMessage: "Issue tracker" },
        sourceControl: { id: "dotIsland.connections.sourceControl", defaultMessage: "Source control" },
        documents: { id: "dotIsland.connections.documents", defaultMessage: "Documents" },
        spreadsheets: { id: "dotIsland.connections.spreadsheets", defaultMessage: "Spreadsheets" },
        designTools: { id: "dotIsland.connections.designTools", defaultMessage: "Design tools" },
        crm: { id: "dotIsland.connections.crm", defaultMessage: "CRM" },
      }),
      d = [
        ...n._k.map((e) => ({ ...e, label: (0, o.G)(e).label })),
        ...r.zd.map((e) => ({ ...e, label: (0, i.L)(e).label })),
      ],
      u = {
        email: p("gmail", "outlook-email"),
        calendar: p("google-calendar", "outlook-calendar"),
        contacts: p("google-contacts"),
        wallet: ["connector_openai_wallet"],
        teamChat: ["connector_slack", "connector_teams", ...p("teams")],
        issueTracker: ["connector_linear", "connector_jira"],
        sourceControl: ["connector_github"],
        documents: ["connector_google_drive", "connector_googledrive", "connector_notion"],
        spreadsheets: ["connector_google_sheets"],
        designTools: ["connector_figma"],
        crm: ["connector_salesforce"],
      }
    function p(...e) {
      return d.filter(({ kind: t }) => e.includes(t)).map(({ connectorId: e }) => e)
    }
    let g = [
      ["teamChat", /\b(slack (?:plugin|connector|account)|teams channel|team chat)\b/i],
      ["issueTracker", /\b(linear|jira|tickets?|issues?|bugs?|blockers?|milestones?)\b/i],
      ["sourceControl", /\b(github|pull requests?|merged PRs?|changelog|release notes|repos?)\b/i],
      ["documents", /\b(docs?|documents?|guides?|walkthrough|briefs?|submissions?|notion|google drive)\b/i],
      ["spreadsheets", /\b(dashboards?|spreadsheets?|sheets|metrics)\b/i],
      ["designTools", /\b(figma|design reviews?|mockups?)\b/i],
      ["crm", /\b(crm|salesforce|customer accounts?|account updates?)\b/i],
      ["email", /\b(emails?|inbox|gmail|outlook|vendor intake)\b/i],
      ["calendar", /\b(calendar|scheduling|interviews?|interview logistics)\b/i],
    ]
    a.d(
      t,
      {},
      {
        M3: function (e) {
          return g
            .filter(([, t]) => t.test(e))
            .slice(0, 3)
            .map(([e]) => e)
        },
        Nx: l,
        QP: function (e) {
          return Object.hasOwn(u, e)
        },
        Ry: u,
        T5: ["email", "calendar", "contacts", "wallet"],
        fU: function (e) {
          return d.find(({ connectorId: t }) => t === e)
        },
        hC: function (e, t) {
          return null == e || (null != t && u[e].includes((0, c.$)(t)))
        },
      },
    )
  },
  QWKd(e, t, a) {
    var s = a("alUj"),
      n = a("niyd"),
      o = a("fo2r"),
      r = a("meUz"),
      i = a("To5n"),
      c = a("JAom"),
      l = a("OiCI"),
      d = a("SPnB"),
      u = a("UERl"),
      p = a("cuPz"),
      g = a("OWtl"),
      h = a("ecE5"),
      m = a("ml8p")
    a.d(
      t,
      {},
      {
        i: function (e) {
          let t,
            a,
            f,
            x,
            b,
            y,
            j,
            v,
            w,
            k = (0, n.c)(44),
            {
              target: C,
              connectorId: A,
              onConnected: D,
              oauthReturnState: I,
              creationPluginIds: N,
              chatSetup: _,
              ref: M,
              onClose: S,
            } = e,
            T = (0, o.gh)(g.u),
            U = (0, o.Ul)(d.chatGptAuthenticatedUserId$),
            q = (0, o.Ul)(p.oY),
            P = (0, i.zy)(),
            { markAppConnectOAuthPending: R } = (0, c.ZN)(),
            { accountId: G, dotId: E, serviceAccountId: L } = C
          if (null == L || null == U || null == q) return null
          k[0] !== G || k[1] !== q || k[2] !== T || k[3] !== C || k[4] !== U
            ? ((t = () =>
                T.get(d.chatGptAuthenticatedAccountId$) === G &&
                T.get(l.tT) === G &&
                T.get(d.chatGptAuthenticatedUserId$) === U &&
                T.get(p.oY) === q &&
                (0, m.oo)(T, C)),
              (k[0] = G),
              (k[1] = q),
              (k[2] = T),
              (k[3] = C),
              (k[4] = U),
              (k[5] = t))
            : (t = k[5])
          let O = t,
            B = null != N
          return (
            k[6] !== A
              ? ((a = { connectorId: A, productSku: "CODEX", oauthReferrer: "dot_shared_connections" }),
                (k[6] = A),
                (k[7] = a))
              : (a = k[7]),
            k[8] !== G || k[9] !== q
              ? ((f = { accountId: G, userId: q }), (k[8] = G), (k[9] = q), (k[10] = f))
              : (f = k[10]),
            k[11] !== O ? ((x = () => Promise.resolve(O())), (k[11] = O), (k[12] = x)) : (x = k[12]),
            k[13] !== O || k[14] !== D || k[15] !== T.query || k[16] !== C
              ? ((b = async () => {
                  ;(await T.query.invalidate(p.N6, C), O() && (await D?.()))
                }),
                (k[13] = O),
                (k[14] = D),
                (k[15] = T.query),
                (k[16] = C),
                (k[17] = b))
              : (b = k[17]),
            k[18] !== G ||
            k[19] !== _ ||
            k[20] !== N ||
            k[21] !== E ||
            k[22] !== P.pathname ||
            k[23] !== P.search ||
            k[24] !== R ||
            k[25] !== I?.failureState ||
            k[26] !== I?.successState ||
            k[27] !== L ||
            k[28] !== U
              ? ((y = (e) => {
                  let t = { accountId: G, userId: U, dotId: E },
                    a = {
                      [null == N ? "orbitSharedDotPluginSetup" : "orbitCreatedDotPluginSetup"]:
                        null == N ? t : { ...t, pluginIds: N, returningFromAuth: !0 },
                    }
                  R({
                    ...e,
                    hostId: r.iwv,
                    returnTo: P.pathname + P.search,
                    resumeTarget: {
                      kind: "service-account",
                      accountId: G,
                      serviceAccountId: L,
                      ...(_?.reference && {
                        sharedDotConnectionSetup: {
                          userId: U,
                          dotId: E,
                          reference: _.reference,
                          pluginId: _.pluginId,
                          action: _.action,
                        },
                      }),
                      locationState:
                        null != _
                          ? void 0
                          : { successState: { ...I?.successState, ...a }, failureState: { ...I?.failureState, ...a } },
                    },
                  })
                }),
                (k[18] = G),
                (k[19] = _),
                (k[20] = N),
                (k[21] = E),
                (k[22] = P.pathname),
                (k[23] = P.search),
                (k[24] = R),
                (k[25] = I?.failureState),
                (k[26] = I?.successState),
                (k[27] = L),
                (k[28] = U),
                (k[29] = y))
              : (y = k[29]),
            k[30] !== S
              ? ((j = (e) => {
                  e || S()
                }),
                (k[30] = S),
                (k[31] = j))
              : (j = k[31]),
            k[32] === Symbol.for("react.memo_cache_sentinel") ? ((v = (0, s.jsx)(u.Y, {})), (k[32] = v)) : (v = k[32]),
            k[33] !== A ||
            k[34] !== M ||
            k[35] !== L ||
            k[36] !== B ||
            k[37] !== a ||
            k[38] !== f ||
            k[39] !== x ||
            k[40] !== b ||
            k[41] !== y ||
            k[42] !== j
              ? ((w = (0, s.jsx)(h.Z, {
                  ref: M,
                  embedded: B,
                  app: null,
                  connectorId: A,
                  appConnectOptions: a,
                  allowBrowserFallback: !1,
                  expectedIdentity: f,
                  hostId: r.iwv,
                  serviceAccountId: L,
                  postConnectSource: null,
                  beforeConnect: x,
                  onConnected: b,
                  waitForConnectedHandler: !0,
                  onOAuthStarted: y,
                  onOpenChange: j,
                  connectionDisclosure: v,
                })),
                (k[33] = A),
                (k[34] = M),
                (k[35] = L),
                (k[36] = B),
                (k[37] = a),
                (k[38] = f),
                (k[39] = x),
                (k[40] = b),
                (k[41] = y),
                (k[42] = j),
                (k[43] = w))
              : (w = k[43]),
            w
          )
        },
      },
    )
  },
  ml8p(e, t, a) {
    var s = a("SPnB"),
      n = a("SGsN"),
      o = a("svjy"),
      r = a("TjnS"),
      i = a("TYK1"),
      c = a("cuPz")
    function l(e, t) {
      let a = e.query.getData(i.jC, t.dotId)
      return null != a && a.service_account_account_user_id === t.serviceAccountId && (0, r.bH)(a)
    }
    a.d(
      t,
      {},
      {
        eT: async function (e, t, a, r, i) {
          let l = () =>
            e.get(s.chatGptAuthenticatedUserId$) === r && e.get(s.chatGptAuthenticatedAccountId$) === t.accountId
          if (null != a.id && null != r && l())
            try {
              ;(i?.(), await (0, c.At)(e, { ...t, pluginId: a.id }))
            } catch {
              l() &&
                e
                  .get(n.Id)
                  .danger(
                    e
                      .get(o.g)
                      .formatMessage(
                        {
                          id: "sharedDot.profile.removePluginError",
                          defaultMessage: "Couldn\u2019t remove {pluginName}",
                          description: "Error shown when removing a named plugin from a shared dot fails",
                        },
                        { pluginName: a.displayName },
                      ),
                    { errorAnalytics: { toastId: "sharedDot.profile.removePluginError" } },
                  )
            }
        },
        oo: l,
        ye: function (e, t) {
          if (!l(e, t)) throw new DOMException("Dot access changed", "AbortError")
        },
      },
    )
  },
  bqnT(e, t, a) {
    var s = a("fo2r"),
      n = a("CLax"),
      o = a("OiCI"),
      r = a("SPnB"),
      i = a("Kwur"),
      c = a("jiwy"),
      l = a("OWtl"),
      d = a("v2mk")
    let u = (0, s.bD)(l.u, (e) => ({ pluginIds: [], status: "idle" }))
    async function p(e, t) {
      let a = e.get(u, t)
      if (!(0, c.aS)(e, t) || "ready" !== a.status) return
      e.set(u, t, { ...a, status: "pending" })
      let { signal: s, assertRequestCurrent: n, dispose: o } = h(e, t)
      try {
        ;(await i.Request.safePost("/messaging/plugin-suggestions/{reference}/continue", {
          parameters: { path: { reference: t.reference } },
          requestBody: { connected_plugin_ids: a.pluginIds },
          signal: s,
          assertRequestCurrent: n,
          expectedIdentity: t,
          retry: "never",
          additionalHeaders: { "ChatGPT-Account-ID": t.accountId },
          expectedErrorStatuses: [400, 403, 404, 424, 502],
        }),
          n(),
          e.set(u, t, { ...a, status: "success" }))
      } catch {
        e.set(u, t, { ...a, status: "error" })
      } finally {
        o()
      }
    }
    async function g(e, t, a, s) {
      if (!(0, c.aS)(e, t)) return
      let n = e.get(u, t)
      ;(e.set(u, t, {
        pluginIds: [...new Set([...n.pluginIds, a])],
        status: (0, d.E)(n.status, "idle", "checking", "unverified") ? "ready" : n.status,
      }),
        s && (await p(e, t)))
    }
    function h(e, t) {
      let a = new AbortController(),
        s = e.watch(({ get: s }) => {
          ;(s(c.VK),
            s(r.chatGptAuthenticatedAccountId$),
            s(o.vh),
            s(r.chatGptAuthenticatedUserId$),
            (0, c.aS)(e, t) || a.abort())
        })
      return {
        signal: a.signal,
        assertRequestCurrent: () => {
          if ((a.signal.throwIfAborted(), (0, c.qo)(e), !(0, c.aS)(e, t)))
            throw new DOMException("Orbit access changed", "AbortError")
        },
        dispose: s,
      }
    }
    a.d(
      t,
      {},
      {
        YO: g,
        completePluginSuggestionOAuth: async function (
          e,
          { resumePath: t, pluginId: a, accountId: s, userId: l, dotId: d },
        ) {
          let p = new URL(t, window.location.origin),
            m = p.searchParams.get("bundle")
          if (
            p.origin !== window.location.origin ||
            "/plugin-suggestions" !== p.pathname ||
            !m ||
            m.length > 4096 ||
            !s ||
            !l ||
            e.get(o.vh) !== s ||
            !(0, r.MI)(e, { accountId: s, userId: l })
          )
            return
          let f = { reference: m, accountId: s, userId: l }
          if (
            ("pending" === e.get(n.sE, s).status &&
              (await e.when(
                ({ get: e }) =>
                  e(o.vh) !== s ||
                  e(r.chatGptAuthenticatedAccountId$) !== s ||
                  e(r.chatGptAuthenticatedUserId$) !== l ||
                  "pending" !== e(n.sE, s).status,
              )),
            !(0, c.aS)(e, f))
          )
            return
          let x = e.get(u, f)
          "idle" === x.status && e.set(u, f, { ...x, status: "checking" })
          let { signal: b, assertRequestCurrent: y, dispose: j } = h(e, f)
          try {
            let t = await i.Request.safeGet("/messaging/plugin-suggestions/{reference}", {
              parameters: { path: { reference: m }, query: { shared_setup: !0 } },
              additionalHeaders: { "ChatGPT-Account-ID": s },
              expectedErrorStatuses: [403, 404, 424],
              signal: b,
              assertRequestCurrent: y,
              expectedIdentity: f,
            })
            if ((y(), (t.dot_id ?? void 0) !== d || !t.suggestions.some((e) => e.plugin_id === a))) {
              ;(0, c.aS)(e, f) && e.set(u, f, x)
              return
            }
            await g(e, f, a, 1 === t.suggestions.length)
          } catch {
            e.set(u, f, b.aborted ? x : { pluginIds: [a], status: "error" })
          } finally {
            j()
          }
        },
        iK: u,
        yQ: p,
      },
    )
  },
  UERl(e, t, a) {
    var s = a("alUj"),
      n = a("niyd"),
      o = a("Uokk"),
      r = a("MM0V"),
      i = a("bVeK")
    a.d(
      t,
      {},
      {
        Y: function (e) {
          let t,
            a = (0, n.c)(2),
            { multipleAccounts: c } = e,
            l = void 0 !== c && c
          return (
            a[0] !== l
              ? ((t = (0, s.jsx)(r.l, {
                  type: "warning",
                  variant: "callout",
                  layout: "verticalIcon",
                  Icon: i.Ko7,
                  role: "alert",
                  content: l
                    ? (0, s.jsx)(o.A, {
                        id: "sharedDot.creation.multipleConnectionDisclosure",
                        defaultMessage: "Anyone this {dot} is shared with can ask it to use these connected accounts",
                        values: { dot: "dot" },
                      })
                    : (0, s.jsx)(o.A, {
                        id: "sharedDot.profile.pluginConnectionDisclosure",
                        defaultMessage: "Anyone this {dot} is shared with can ask it to use this connected account",
                        values: { dot: "dot" },
                      }),
                })),
                (a[0] = l),
                (a[1] = t))
              : (t = a[1]),
            t
          )
        },
      },
    )
  },
  TWPn(e, t, a) {
    var s = a("alUj")
    a.d(
      t,
      {},
      {
        u: function (e, t) {
          let a = e?.trim()
          return a
            ? (0, s.jsxs)(s.Fragment, {
                children: [
                  t,
                  (0, s.jsx)("span", {
                    className: "block text-xs break-words whitespace-normal text-secondary",
                    children: a,
                  }),
                ],
              })
            : t
        },
      },
    )
  },
  odCE(e, t, a) {
    var s = a("alUj"),
      n = a("niyd"),
      o = a("Uokk"),
      r = a("RNul")
    a.d(
      t,
      {},
      {
        j: function (e) {
          let t,
            a,
            i,
            c = (0, n.c)(5),
            { children: l } = e
          return (
            c[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, s.jsx)(r.y, { className: "icon-xs shrink-0 text-secondary" })), (c[0] = t))
              : (t = c[0]),
            c[1] !== l
              ? ((a =
                  void 0 === l
                    ? (0, s.jsx)(o.A, { id: "settings.panel.loading", defaultMessage: "Loading settings\u2026" })
                    : l),
                (c[1] = l),
                (c[2] = a))
              : (a = c[2]),
            c[3] !== a
              ? ((i = (0, s.jsxs)("div", {
                  className: "flex items-center gap-2 py-2 text-sm text-secondary",
                  role: "status",
                  children: [t, (0, s.jsx)("span", { className: "text-balance", children: a })],
                })),
                (c[3] = a),
                (c[4] = i))
              : (i = c[4]),
            i
          )
        },
      },
    )
  },
}
//# sourceMappingURL=719598.d342aa5dea.js.map
