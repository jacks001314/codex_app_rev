export const __rspack_esm_ids = [323384]
export const __webpack_modules__ = {
  q85o(e, t, s) {
    var a = s("alUj")
    ;(s("AApV"),
      (t.A = (e) =>
        (0, a.jsxs)("svg", {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, a.jsx)("rect", {
              x: 3.75,
              y: 3.75,
              width: 16.5,
              height: 16.5,
              rx: 3,
              stroke: "currentColor",
              strokeWidth: 2,
            }),
            (0, a.jsx)("path", {
              d: "M8.5835 12.7043L12.0316 8.0023C12.3544 7.56216 13.0483 7.8838 12.9211 8.41456L12.4211 10.5H15.0133C15.4228 10.5 15.6587 10.9654 15.4165 11.2957L11.9684 15.9977C11.6456 16.4378 10.9517 16.1162 11.0789 15.5854L11.5789 13.5H8.9867C8.57715 13.5 8.34131 13.0346 8.5835 12.7043Z",
              fill: "currentColor",
            }),
          ],
        })))
  },
  Zkca(e, t, s) {
    var a = s("jDEJ"),
      n = s("DU0b"),
      i = s("tO3J"),
      r = s("NpKS"),
      o = s("MnjQ")
    function l(e) {
      return "string" == typeof e.key && "enter" === e.key.toLowerCase() && (0, i.eg)(e, "Enter")
    }
    function d(e, t) {
      return e.some((e) => (0, i.ho)(e, "Shift+Enter", t)) && !e.some((e) => (0, i.ho)(e, "Enter", t))
    }
    function c(e, t, s) {
      if (e.defaultPrevented || e.repeat || (0, n.z)(e) || !l(e)) return !1
      let a = e.target,
        i = t.view.dom
      return (
        a === i.ownerDocument.body ||
        (a instanceof HTMLElement &&
          a.matches("[data-dictation-recording-controls]") &&
          s?.contains(a) === !0 &&
          a.closest("[data-codex-composer-root]") === i.closest("[data-codex-composer-root]"))
      )
    }
    s.d(
      t,
      {},
      {
        A6: c,
        EQ: d,
        KZ: function (e, t) {
          if ("newline" === e || t?.length === 0) return
          let s = (0, r.dl)(e)
          return null == t ? s : [s, "CmdOrCtrl+Shift+Enter"].find((e) => !t.some((t) => (0, i.ho)(t, e, (0, a.Z)())))
        },
        b6: l,
        f7: function (e, t, s, a) {
          if (!c(e, t, s)) return !1
          let n = t.getEnterBehavior()
          return a(e) ?? ("enter" === n || ("cmdIfMultiline" === n && !(0, o.fg)(t.view.state.doc)))
        },
        kP: function (e, t) {
          return (
            0 !== t.length &&
            (!!t.some((t) => (0, i.eg)(e, t)) || (!((0, i.eg)(e, "Enter") && d(t, (0, a.Z)())) && void 0))
          )
        },
      },
    )
  },
  Nyyv(e, t, s) {
    ;(s("ylgz"),
      s.d(
        t,
        {},
        {
          w: function () {
            return !1
          },
        },
      ))
  },
  SrY2(e, t, s) {
    s.d(t, { e: () => f })
    var a = s("fo2r"),
      n = s("H5Qk"),
      i = s("SPnB"),
      r = s("GaA7"),
      o = s("OWtl"),
      l = s("hoSk"),
      d = s("OMIV"),
      c = s("jBHQ"),
      u = s("Nyyv"),
      g = s("Kwur")
    let p = (0, n.YK)({
        title: { id: "settings.general.messagePredictions.label", defaultMessage: "Show predictions" },
        description: {
          id: "settings.general.messagePredictions.description",
          defaultMessage: "Suggest your next message based on the conversation. Press Tab to accept it.",
        },
        mobileDescription: {
          id: "settings.general.messagePredictions.mobileDescription",
          defaultMessage: "Suggest your next message based on the conversation. Press Space to accept it.",
        },
        promptSuggestions: {
          id: "settings.general.messagePredictions.promptSuggestions",
          defaultMessage: "Prompt suggestions",
        },
        suggestedPrompts: {
          id: "settings.chatGpt.personalization.suggestedPrompts",
          defaultMessage: "Suggested prompts",
        },
        composerPredictions: {
          id: "settings.general.messagePredictions.composerPredictions",
          defaultMessage: "Composer predictions",
        },
      }),
      h = {
        section: "general-settings",
        id: "general-show-predictions",
        title: p.title,
        description: (0, u.w)() ? p.mobileDescription : p.description,
        keywords: [p.promptSuggestions, p.suggestedPrompts, p.composerPredictions, l.y.composerGroupTitle],
      },
      m = (0, a.RD)(o.u, ({ get: e, scope: t }) => {
        let s = e(i.chatGptAuthenticatedAccountId$),
          a = e(i.o8)
        return {
          queryKey: ["cumberbatch-availability", s, a],
          queryFn: async ({ signal: e }) => {
            var n
            return null != r.appServices.cumberbatch
              ? r.appServices.cumberbatch.isEnabledByRemoteConfig()
              : null != s &&
                  null != a &&
                  (
                    await ((n = { accountId: s, userId: a }),
                    t.queryClient.fetchQuery({
                      queryKey: ["cloud-composer-prediction-config", n.accountId, n.userId],
                      queryFn: () =>
                        g.Request.safeGet("/wham/predictions/config", {
                          parameters: { query: { surface: "cloud" } },
                          expectedIdentity: n,
                          signal: e,
                          retry: "never",
                          expectedErrorStatuses: [401, 403, 404, 429, 503],
                        }),
                      staleTime: 3e5,
                      retry: !1,
                    }))
                  ).is_enabled
          },
          staleTime: 0,
          gcTime: 0,
          retry: !1,
          networkMode: "always",
        }
      }),
      f = (0, a.i1)(o.u, (e, { get: t }) => {
        if (!t("search" === e ? c.P : d.JW, "4290031608")) return null
        let { data: s, isError: a } = t(m)
        return !0 !== s || a ? null : h
      })
  },
  TP69(e, t, s) {
    var a = s("alUj"),
      n = s("niyd"),
      i = s("AApV"),
      r = s("VsZQ"),
      o = s("okCa"),
      l = s("Bwkw")
    function d() {
      return null
    }
    s.d(
      t,
      {},
      {
        d: function (e) {
          let t,
            s,
            c,
            u,
            g,
            p,
            h,
            m,
            f,
            y,
            b = (0, n.c)(39),
            {
              autoFocus: w,
              ariaLabel: v,
              isSearchingByKeystrokes: S,
              placeholder: k,
              trailingContent: x,
              onCapture: M,
              onCaptureKeyDown: C,
              value: j,
              onValueChange: A,
            } = e,
            T = void 0 !== S && S,
            P = (0, i.useId)(),
            R = (0, r.A)(),
            E = (0, i.useRef)(null),
            z = "" !== j,
            [I, B] = (0, i.useState)(!1),
            L = (0, i.useRef)(T)
          ;(b[0] !== T
            ? ((t = () => {
                ;(L.current && !T && E.current?.focus(), (L.current = T))
              }),
              (s = [T]),
              (b[0] = T),
              (b[1] = t),
              (b[2] = s))
            : ((t = b[1]), (s = b[2])),
            (0, i.useLayoutEffect)(t, s),
            b[3] !== v || b[4] !== R || b[5] !== T
              ? ((c = T
                  ? R.formatMessage({
                      id: "settings.keyboardShortcuts.keystrokeSearch.ariaLabel",
                      defaultMessage: "Keystroke search capture",
                    })
                  : (v ??
                    R.formatMessage({
                      id: "settings.keyboardShortcuts.search.ariaLabel",
                      defaultMessage: "Search keyboard shortcuts",
                    }))),
                (b[3] = v),
                (b[4] = R),
                (b[5] = T),
                (b[6] = c))
              : (c = b[6]))
          let O = c
          b[7] !== R || b[8] !== T || b[9] !== k
            ? ((u = T
                ? R.formatMessage({
                    id: "settings.keyboardShortcuts.keystrokeSearch.placeholder",
                    defaultMessage: "Press shortcut to search",
                  })
                : (k ??
                  R.formatMessage({
                    id: "settings.keyboardShortcuts.search.placeholder",
                    defaultMessage: "Search shortcuts",
                  }))),
              (b[7] = R),
              (b[8] = T),
              (b[9] = k),
              (b[10] = u))
            : (u = b[10])
          let U = u,
            D = T || void 0
          ;(b[11] === Symbol.for("react.memo_cache_sentinel") ? ((g = () => B(!1)), (b[11] = g)) : (g = b[11]),
            b[12] !== I || b[13] !== T || b[14] !== M
              ? ((p =
                  T &&
                  I &&
                  null != M &&
                  (0, a.jsx)(l.R, {
                    allowsBareModifiers: !1,
                    onCapture: M,
                    onCancel: () => {
                      ;(B(!1), E.current?.blur())
                    },
                    children: d,
                  })),
                (b[12] = I),
                (b[13] = T),
                (b[14] = M),
                (b[15] = p))
              : (p = b[15]))
          let G = T ? "keystrokes" : "text",
            _ = !T
          return (
            b[16] === Symbol.for("react.memo_cache_sentinel") ? ((h = () => B(!0)), (b[16] = h)) : (h = b[16]),
            b[17] !== z || b[18] !== T || b[19] !== C || b[20] !== A
              ? ((m = (e) => {
                  if (T) return C?.(e)
                  z && "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), A(""))
                }),
                (b[17] = z),
                (b[18] = T),
                (b[19] = C),
                (b[20] = A),
                (b[21] = m))
              : (m = b[21]),
            b[22] !== w ||
            b[23] !== P ||
            b[24] !== U ||
            b[25] !== T ||
            b[26] !== O ||
            b[27] !== A ||
            b[28] !== _ ||
            b[29] !== m ||
            b[30] !== G ||
            b[31] !== x ||
            b[32] !== j
              ? ((f = (0, a.jsx)(o.s, {
                  id: P,
                  autoFocus: w,
                  inputRef: E,
                  inputKey: G,
                  isClearable: _,
                  label: O,
                  placeholder: U,
                  readOnly: T,
                  searchQuery: j,
                  trailingControl: x,
                  onFocus: h,
                  onKeyDown: m,
                  onSearchQueryChange: A,
                })),
                (b[22] = w),
                (b[23] = P),
                (b[24] = U),
                (b[25] = T),
                (b[26] = O),
                (b[27] = A),
                (b[28] = _),
                (b[29] = m),
                (b[30] = G),
                (b[31] = x),
                (b[32] = j),
                (b[33] = f))
              : (f = b[33]),
            b[34] !== z || b[35] !== f || b[36] !== D || b[37] !== p
              ? ((y = (0, a.jsxs)("div", {
                  "data-escape-clears-search": z,
                  "data-codex-shortcut-capture": D,
                  onBlur: g,
                  children: [p, f],
                })),
                (b[34] = z),
                (b[35] = f),
                (b[36] = D),
                (b[37] = p),
                (b[38] = y))
              : (y = b[38]),
            y
          )
        },
      },
    )
  },
  pCJ7(e, t, s) {
    s.d(
      t,
      {},
      {
        o: function () {
          return "0.177.0-alpha.2.1"
        },
      },
    )
  },
  Can8(e, t, s) {
    var a = s("fo2r"),
      n = s("meUz"),
      i = s("jwbD"),
      r = s("H5Qk"),
      o = s("CWeU"),
      l = s("YitN"),
      d = s("OWtl"),
      c = s("OMIV"),
      u = s("jBHQ")
    let g = {
        section: "general-settings",
        id: "general-homepage-suggestions",
        title: (0, r.zR)({
          id: "settings.agent.ambientSuggestions.groupTitle",
          defaultMessage: "Homepage suggestions",
        }),
        description: (0, r.zR)({
          id: "settings.agent.ambientSuggestions.rowLabel",
          defaultMessage: "On this computer, suggest work by searching project files and connected apps",
        }),
      },
      p = (0, a.i1)(d.u, (e, { get: t }) => {
        if (!t("search" === e ? u.P : c.JW, "2425897452")) return !1
        let { authMethod: s, email: a, plan: r } = t(o.PO),
          { data: d } = t(l.yK, { enabled: "panel" === e && (0, i.TE)(s) })
        return (0, n.ML4)({ authMethod: s, email: d?.email ?? a ?? null, plan: d?.plan ?? r })
      }),
      h = (0, a.un)(d.u, ({ get: e }) => e(p, "panel"))
    s.d(t, {}, { Fg: h, Ke: g, k6: p })
  },
  fY3G(e, t, s) {
    var a = s("H5Qk")
    let n = {
      updates: {
        section: "general-settings",
        id: "classic-windows-updates",
        title: (0, a.zR)({ id: "settings.classicWindows.updates", defaultMessage: "Updates" }),
        description: (0, a.zR)({
          id: "settings.windows.updates.help",
          defaultMessage: "Check for a newer version of the desktop app",
        }),
      },
      launchAtLogin: {
        section: "general-settings",
        id: "classic-windows-launch-at-login",
        title: (0, a.zR)({ id: "settings.classicWindows.launchAtLogin", defaultMessage: "Launch at Login" }),
        description: (0, a.zR)({
          id: "settings.windows.launchAtLogin.help",
          defaultMessage: "Open the app when you sign in to Windows",
        }),
      },
      companionHotkey: {
        section: "general-settings",
        id: "classic-windows-companion-hotkey",
        title: (0, a.zR)({ id: "settings.classicWindows.companionHotkey", defaultMessage: "Companion window hotkey" }),
        description: (0, a.zR)({
          id: "settings.windows.companionShortcut.help",
          defaultMessage: "Choose the keys that open the companion window",
        }),
      },
    }
    s.d(t, {}, { _: n })
  },
  law0(e, t, s) {
    var a = s("alUj"),
      n = s("niyd"),
      i = s("RqCy"),
      r = s("TDVu"),
      o = s("PGrW"),
      l = s("meUz"),
      d = s("AApV"),
      c = s("Uokk"),
      u = s("n5iL"),
      g = s("MrQ5"),
      p = s("e2yU"),
      h = s("SGsN"),
      m = s("OWtl"),
      f = s("RxZZ"),
      y = s("pO0d"),
      b = s("QyE3"),
      w = s("XADK"),
      v = s("lfdN")
    function S(e) {
      let t,
        s,
        p,
        y,
        S,
        k = (0, n.c)(14),
        { value: x } = e,
        M = (0, i.gh)(m.u),
        C = (0, o.L7)((0, i.yv)(w.A)),
        [j, A] = (0, d.useState)(!1)
      k[0] !== C || k[1] !== M
        ? ((t = async function (e) {
            A(!0)
            try {
              if ((e !== C.behavior && (await (0, f.gc)(M, l.Szl.composerEnterBehavior, e)), C.disabled)) {
                let e = await (0, u.Ld)({ commandId: "composer.submit", update: { type: "reset" } })
                ;(0, u.Yj)(M, e)
              }
            } catch {
              M.get(h.Id).danger((0, a.jsx)(c.A, { ...v.e.enterBehaviorSaveError }), {
                errorAnalytics: { toastId: "settings.general.enterBehavior.saveError" },
              })
            }
            A(!1)
          }),
          (k[0] = C),
          (k[1] = M),
          (k[2] = t))
        : (t = k[2])
      let T = t
      return (
        k[3] !== j || k[4] !== x
          ? ((s = (0, a.jsx)(b.vg, { disabled: j, children: x })), (k[3] = j), (k[4] = x), (k[5] = s))
          : (s = k[5]),
        k[6] !== C || k[7] !== T
          ? ((p = l.CzD.map((e) =>
              (0, a.jsx)(
                g.ms.Item,
                {
                  onSelect: () => void T(e),
                  rightIconAsset: C.disabled || C.behavior !== e ? void 0 : r.G,
                  children: (0, a.jsx)(c.A, { ...C.labels[e] }),
                },
                e,
              ),
            )),
            (k[6] = C),
            (k[7] = T),
            (k[8] = p))
          : (p = k[8]),
        k[9] !== p
          ? ((y = (0, a.jsx)("div", { className: "w-55 max-w-xs", children: p })), (k[9] = p), (k[10] = y))
          : (y = k[10]),
        k[11] !== s || k[12] !== y
          ? ((S = (0, a.jsx)(g.Ab, { triggerButton: s, align: "end", children: y })),
            (k[11] = s),
            (k[12] = y),
            (k[13] = S))
          : (S = k[13]),
        S
      )
    }
    s.d(
      t,
      {},
      {
        v: function (e) {
          let t,
            s,
            r,
            l = (0, n.c)(11),
            { readOnly: d } = e,
            u = void 0 !== d && d,
            { entry: g, behavior: h, labels: m, disabled: f } = (0, o.L7)((0, i.yv)(w.A))
          l[0] !== h || l[1] !== f || l[2] !== m
            ? ((t = f
                ? (0, a.jsx)(c.A, { id: "settings.keyboardShortcuts.send.disabled", defaultMessage: "Off" })
                : (0, a.jsx)(c.A, { ...m[h] })),
              (l[0] = h),
              (l[1] = f),
              (l[2] = m),
              (l[3] = t))
            : (t = l[3])
          let b = t,
            v = !u
          return (
            l[4] !== u || l[5] !== b
              ? ((s = u
                  ? (0, a.jsx)(p.x, { className: "!px-2 !py-1 !text-sm", keysLabel: b })
                  : (e) => (0, a.jsx)("div", { role: "group", ...e, children: (0, a.jsx)(S, { value: b }) })),
                (l[4] = u),
                (l[5] = b),
                (l[6] = s))
              : (s = l[6]),
            l[7] !== g || l[8] !== v || l[9] !== s
              ? ((r = (0, a.jsx)(y.GC, { entry: g, anchored: v, control: s })),
                (l[7] = g),
                (l[8] = v),
                (l[9] = s),
                (l[10] = r))
              : (r = l[10]),
            r
          )
        },
      },
    )
  },
  T9TR(e, t, s) {
    var a = s("fo2r"),
      n = s("H5Qk"),
      i = s("ASxG"),
      r = s("SPnB"),
      o = s("Kwur"),
      l = s("njS5"),
      d = s("OAko"),
      c = s("J7aR"),
      u = s("qcLg"),
      g = s("a6Ex"),
      p = s("pCJ7"),
      h = s("j44z"),
      m = s("OWtl"),
      f = s("kfGJ"),
      y = s("OMIV"),
      b = s("jBHQ"),
      w = s("rvFo")
    let v = (0, n.YK)({
        access: { id: "settings.general.daybreakAccess.groupTitle", defaultMessage: "Daybreak Access" },
        red: { id: "settings.general.daybreakAccess.red.label", defaultMessage: "Daybreak Red" },
        blue: { id: "settings.general.daybreakAccess.blue.label", defaultMessage: "Daybreak Blue" },
      }),
      S = i.Ikc({
        models: i.YOg(
          i.Ikc({ visibility: i.YjP(), available_access_programs: i.Ikc({ cyber: i.YOg(i.YjP()) }).nullish() }),
        ),
      }),
      k = (0, a.RD)(m.u, ({ get: e }) => {
        let t = e(l.Je)
        return {
          enabled: null != t,
          queryKey: ["daybreak-model-catalog", t?.accountId, t?.userId],
          staleTime: w.D.FIVE_MINUTES,
          refetchOnMount: "always",
          refetchOnWindowFocus: !0,
          retry: !1,
          queryFn: async ({ signal: e }) => {
            if (null == t) return null
            let s = await o.Request.safeGet("/wham/models", {
                parameters: { query: { client_version: (0, p.o)() } },
                additionalHeaders: { "ChatGPT-Account-ID": t.accountId },
                expectedIdentity: t,
                cache: "no-store",
                signal: e,
              }),
              a = S.parse(s)
                .models.filter((e) => "list" === e.visibility)
                .flatMap((e) => e.available_access_programs?.cyber ?? [])
            return a.includes("daybreak_red") ? "red" : a.includes("daybreak_blue") ? "blue" : null
          },
        }
      }),
      x = (0, a.i1)(m.u, (e, { get: t }) => {
        let s = "search" === e ? b.P : y.JW
        if (!t(s, "803193619") || !t(s, "2334492480") || !t(s, "512083054") || null == t(l.Je)) return null
        let { data: a, isError: n } = "search" === e ? t(k, { enabled: !1 }) : t(k)
        return n ? null : (a ?? null)
      }),
      M = (0, a.RD)(m.u, ({ get: e }) => (0, g.ko)(e(g.Qc))),
      C = (0, a.i1)(m.u, (e, { get: t }) => {
        if (!t("search" === e ? b.P : y.JW, "2334492480")) return null
        if (t(u.FX, { hostId: f.fI, consumer: e })) {
          let s = t(r.PO),
            { data: a } = t(
              h.SV,
              {
                additionalAvailableModels: [],
                authMethod: s.authMethod,
                hostId: f.fI,
                includeUltraReasoningEffort: !0,
                teamCatalog: null,
              },
              { enabled: "panel" === e && !s.authLoading },
            )
          return (0, c.Bq)(a?.models)
        }
        let s = t(g.Qc),
          a = "search" === e ? t(d.LI, { enabled: !1 }) : t(d.LI),
          n = (0, d.F7)(a.data),
          { data: i } = "search" === e ? t(M, { enabled: !1 }) : t(g.wE)
        return null == i || null == s || n?.id !== s.accountId
          ? null
          : ((0, g.K0)(i, "personal" === n.structure ? "individual" : void 0) ?? null)
      }),
      j = (0, a.un)(m.u, ({ get: e }) => e(x, "panel")),
      A = (0, a.un)(m.u, ({ get: e }) => e(C, "panel"))
    s.d(
      t,
      {},
      {
        AB: function (e) {
          return { section: "general-settings", id: "general-daybreak-access", title: v[e], keywords: [v.access] }
        },
        GG: A,
        by: C,
        ce: v,
        fK: j,
      },
    )
  },
  M3Xs(e, t, s) {
    var a = s("RqCy"),
      n = s("H5Qk"),
      i = s("ASxG"),
      r = s("SPnB"),
      o = s("OAko"),
      l = s("OWtl"),
      d = s("kK7d")
    let c = {
        section: "general-settings",
        id: "email-with-chatgpt",
        title: (0, n.zR)({ id: "settings.general.finservEmail.title", defaultMessage: "Email with ChatGPT" }),
      },
      u = {
        ...c,
        description: (0, n.zR)({
          id: "settings.general.finservEmail.start",
          defaultMessage: "Send an email to email@chatgpt.com to get started.",
        }),
      },
      g = i.Ikc({
        status: i.k5n(["unavailable", "not_set_up", "enabled", "other_workspace"]),
        workspace_id: i.YjP().nullable(),
      }),
      p = (0, a.vU)(l.u, (e, { get: t }) => {
        let s = t(r.chatGptAuthenticatedAccountId$),
          a = t(r.chatGptAuthenticatedUserId$),
          n = t(o.LI, { enabled: !1 }).data,
          i = (0, o.F7)(n)
        return {
          queryKey: ["finserv-email-settings", a, s, e],
          enabled: !!(a && s && i?.id === s && "workspace" === i.structure.toLowerCase()),
          retry: !1,
          refetchOnMount: "always",
          queryFn: async ({ signal: t }) => {
            if (!s || !a || i?.id !== s) return null
            let r = { accountId: s, userId: a },
              o = g.parse(
                await d.Kd.safeRequest("get", "/finserv-email/settings", {
                  parameters: { query: { for_search: "search" === e } },
                  expectedIdentity: r,
                  signal: t,
                  cache: "no-store",
                  expectedErrorStatuses: [403, 409],
                }),
              )
            if ("unavailable" === o.status) return null
            let l = n?.accounts?.find((e) => e.id === o.workspace_id)
            return {
              identity: r,
              currentName: i.name,
              previousName: l?.name,
              entry: "not_set_up" === o.status ? u : c,
              ...o,
            }
          },
        }
      })
    s.d(
      t,
      {},
      {
        e: async function (e, t) {
          await d.Kd.safeRequest("post", "/finserv-email/settings", {
            requestBody: { workspace_id: e.accountId, previous_workspace_id: t },
            expectedIdentity: e,
            retry: "never",
            expectedErrorStatuses: [403, 409],
          })
        },
        h: p,
      },
    )
  },
  XADK(e, t, s) {
    s.d(t, { A: () => Y, Sg: () => Q, $j: () => N, o2: () => J, EV: () => q, Lv: () => W, J8: () => H, EW: () => F })
    var a = s("RqCy"),
      n = s("GJA8"),
      i = s.n(n),
      r = s("fo2r"),
      o = s("meUz"),
      l = s("H5Qk"),
      d = s("ChYf"),
      c = s("CTWI"),
      u = s("Biv6"),
      g = s("sG8D"),
      p = s("OFP1"),
      h = s("ky5d"),
      m = s("n5iL"),
      f = s("xUVi"),
      y = s("Zkca"),
      b = s("SrY2"),
      w = s("XYHU"),
      v = s("jDEJ"),
      S = s("GaA7"),
      k = s("OWtl"),
      x = s("RxZZ"),
      M = s("DDOY"),
      C = s("lHFS"),
      j = s("OMIV"),
      A = s("jBHQ"),
      T = s("O666"),
      P = s("Can8")
    s("fY3G")
    var R = s("T9TR")
    let E = (0, l.YK)({
      fullView: { id: "settings.general.defaultWorkspaceFullView.label", defaultMessage: "Full view by default" },
      projectlessFolder: {
        id: "settings.general.projectlessChatFolder.label",
        defaultMessage: "Folder for chats outside projects",
      },
      autoArchive: { id: "settings.general.autoArchive.label", defaultMessage: "Automatically archive inactive chats" },
    })
    var z = s("M3Xs"),
      I = s("hoSk"),
      B = s("LZWL"),
      L = s("pIY4")
    s("kzsz")
    var O = s("s3A1")
    let U = (0, l.YK)({
        lastItem: { id: "settings.general.startScreen.lastItem", defaultMessage: "Last item" },
        newChat: { id: "settings.general.startScreen.chat", defaultMessage: "New chat" },
        yourDot: { id: "settings.general.startScreen.dot", defaultMessage: "Your {dot}" },
        composerTipsHelp: {
          id: "settings.composer.tips.help",
          defaultMessage: "Get tips about app features while you write",
        },
        composerTips: { id: "settings.general.educationalTips.label", defaultMessage: "Show educational tips" },
        idleUpdates: { id: "settings.general.autoInstallUpdates.label", defaultMessage: "Update app when idle" },
        idleUpdatesHelp: {
          id: "settings.general.autoInstallUpdates.description",
          defaultMessage: "Restarts the app to install updates when your computer is idle",
        },
        desktopBeta: { id: "settings.general.desktopAppBeta.label", defaultMessage: "Desktop app beta features" },
        updatesPolicy: { id: "settings.general.inAppUpdates.label", defaultMessage: "In-app updates" },
        launchAtLogin: { id: "settings.general.launchAtLogin", defaultMessage: "Launch at login" },
        higherIntelligence: { id: "settings.chatGpt.higherIntelligence", defaultMessage: "Higher intelligence" },
      }),
      D = (0, l.YK)({
        disabled: {
          id: "settings.keyboardShortcuts.send.disabledDescription",
          defaultMessage:
            "Enter shortcuts are off in ChatGPT and {dot} chats. Coding chats still use your saved preset. Choosing a preset or adding a custom Send shortcut enables the preset in all chats",
        },
        shiftEnter: {
          id: "settings.keyboardShortcuts.send.shiftEnter",
          defaultMessage: "Shift+Enter sends and Enter inserts a new line",
        },
        default: {
          id: "settings.general.enterBehavior.description.v2",
          defaultMessage: "Choose when Enter sends a prompt or inserts a new line",
        },
        multiline: {
          id: "settings.keyboardShortcuts.multilineSubmit",
          defaultMessage: "Use Enter to send a single line or {shortcut} to send a multiline message",
        },
      }),
      G = (0, l.YK)({
        enter: { id: "settings.general.enterBehavior.enter", defaultMessage: "Enter" },
        cmdIfMultiline: {
          id: "settings.general.enterBehavior.cmdIfMultiline",
          defaultMessage: "{modifierSymbol} + Enter for multiline prompts",
        },
        cmdAlways: {
          id: "settings.general.enterBehavior.cmdAlways",
          defaultMessage: "{modifierSymbol} + Enter always",
        },
      }),
      _ = { enter: ["Enter"], cmdIfMultiline: ["Enter", "CmdOrCtrl+Enter"], cmdAlways: ["CmdOrCtrl+Enter"] },
      F = (0, l.zR)({ id: "settings.toys.groupTitle", defaultMessage: "Toys" }),
      N = {
        startScreen: {
          section: "general-settings",
          id: "general-start-screen",
          title: (0, l.zR)({ id: "settings.general.startScreen", defaultMessage: "Start screen" }),
          description: (0, l.zR)({
            id: "settings.general.startScreen.description",
            defaultMessage: "Choose what opens when you start the app",
          }),
        },
        confetti: {
          section: "general-settings",
          id: "general-confetti",
          title: (0, l.zR)({ id: "settings.toys.confetti.label", defaultMessage: "Confetti cannon" }),
          description: (0, l.zR)({
            id: "settings.toys.confetti.description",
            defaultMessage: "Let the assistant show confetti when you ask",
          }),
          keywords: [F],
        },
        audioVisualizer: {
          section: "general-settings",
          id: "general-audio-visualizer",
          title: (0, l.zR)({ id: "settings.toys.audioVisualizer.label", defaultMessage: "Audio visualizer" }),
          description: (0, l.zR)({
            id: "settings.toys.audioVisualizer.description",
            defaultMessage:
              "Animate conversation rails with system audio. Audio is processed on your device, never saved or uploaded.",
          }),
          keywords: [F],
        },
        defaultPermissions: {
          section: "general-settings",
          id: "general-default-permissions",
          title: I.y.defaultPermissions,
          keywords: [I.y.permissions],
          description: (0, l.zR)({
            id: "settings.agent.permissionsMode.default.description",
            defaultMessage:
              "By default, ChatGPT can read and edit files in its workspace. It can ask for additional access when needed",
          }),
        },
        fullAccess: {
          section: "general-settings",
          id: "general-full-access",
          title: I.y.fullAccess,
          keywords: [I.y.permissions],
          description: (0, l.zR)({
            id: "settings.agent.permissionsMode.fullAccess.description",
            defaultMessage:
              "When ChatGPT runs with full access, it can edit any file on your computer and run commands with network, without your approval. This significantly increases the risk of data loss, leaks, or unexpected behavior. <a>Learn more</a> about elevated risks.",
          }),
          descriptionSearchValues: { a: M.hr },
        },
        agentEnvironment: {
          section: "general-settings",
          id: "general-agent-environment",
          title: I.y.agentEnvironment,
          options: [I.y.windowsNative, I.y.windowsSubsystemForLinux],
        },
        enterBehavior: { section: "general-settings", id: "general-enter-behavior", title: I.y.enterBehavior },
        fullView: {
          section: "general-settings",
          id: "general-full-view",
          title: E.fullView,
          description: (0, l.zR)({
            id: "settings.general.defaultWorkspaceFullView.description",
            defaultMessage: "Open content tabs in full view in new chats",
          }),
        },
        projectlessFolder: {
          section: "general-settings",
          id: "general-projectless-chat-folder",
          title: E.projectlessFolder,
          description: (0, l.zR)({
            id: "settings.general.projectlessChatFolder.description",
            defaultMessage: "Choose where new chats outside projects store their files",
          }),
        },
        autoArchive: {
          section: "general-settings",
          id: "general-auto-archive",
          title: E.autoArchive,
          description: (0, l.zR)({
            id: "settings.general.autoArchive.description",
            defaultMessage: "Archive local chats after a period of inactivity",
          }),
        },
        composerTips: {
          section: "general-settings",
          id: "general-composer-tips",
          title: U.composerTips,
          description: U.composerTipsHelp,
        },
        licenses: {
          section: "general-settings",
          id: "general-open-source-licenses",
          title: I.y.openSourceLicenses,
          description: (0, l.zR)({
            id: "settings.openSourceLicenses.rowDescription",
            defaultMessage: "Third-party notices for bundled dependencies",
          }),
        },
        desktopBeta: {
          section: "general-settings",
          id: "general-desktop-beta",
          title: U.desktopBeta,
          description: (0, l.zR)({
            id: "settings.general.desktopAppBeta.description",
            defaultMessage: "Try new desktop features and receive early app updates",
          }),
        },
        idleUpdates: {
          section: "general-settings",
          id: "agent-automatic-idle-updates",
          title: U.idleUpdates,
          description: U.idleUpdatesHelp,
        },
        updatesPolicy: {
          section: "general-settings",
          id: "general-in-app-updates-policy",
          title: U.updatesPolicy,
          description: (0, l.zR)({
            id: "settings.general.inAppUpdates.description.managed",
            defaultMessage: "Your organization has turned off in-app updates",
          }),
        },
        plainText: {
          section: "general-settings",
          id: "general-plain-text-composer",
          title: I.y.plainTextComposer,
          description: (0, l.zR)({
            id: "settings.general.composer.plainTextMode.messageFormattingDescription",
            defaultMessage:
              "Keep code, Markdown, and links as literal text when writing messages and viewing your Codex prompts",
          }),
        },
        launchAtLogin: { section: "general-settings", id: "general-launch-at-login", title: U.launchAtLogin },
        menuBar: {
          section: "general-settings",
          id: "general-show-in-menu-bar",
          title: I.y.showInMenuBar,
          description: (0, l.zR)({
            id: "settings.general.macMenuBar.description",
            defaultMessage: "Keep {appName} in the macOS menu bar when the main window is closed",
          }),
          descriptionSearchValues: { appName: c.C },
        },
        fileOpenDestination: {
          section: "general-settings",
          id: "general-default-file-open-destination",
          title: I.y.defaultFileOpenDestination,
          description: (0, l.zR)({
            id: "settings.ide.defaultOpenTarget.description",
            defaultMessage: "Where files and folders open by default",
          }),
        },
        windowsTerminalShell: {
          section: "general-settings",
          id: "general-windows-terminal-shell",
          title: I.y.integratedTerminalShell,
          description: (0, l.zR)({
            id: "settings.openIn.integratedTerminalShell.description",
            defaultMessage: "Choose which shell opens in the integrated terminal.",
          }),
        },
        language: {
          section: "general-settings",
          id: "general-language",
          title: I.y.language,
          description: (0, l.zR)({
            id: "settings.ide.language.description",
            defaultMessage: "Choose the language for menus and controls",
          }),
        },
        followUp: {
          section: "general-settings",
          id: "general-follow-up-behavior",
          title: I.y.followUpBehavior,
          description: (0, l.zR)({
            id: "settings.general.followUpQueueMode.description",
            defaultMessage:
              "Queue follow-ups while {appName} runs or steer the current run. Press {invertFollowUpShortcutLabel} to do the opposite for one message",
          }),
          descriptionSearchValues: { appName: c.C, invertFollowUpShortcutLabel: "" },
        },
        contextUsage: {
          section: "general-settings",
          id: "general-context-window-usage",
          title: I.y.showContextWindowUsage,
          description: I.y.contextUsageDescription,
        },
        preventSleep: {
          section: "general-settings",
          id: "general-prevent-sleep",
          title: I.y.preventSleepWhileRunning,
          description: (0, l.zR)({
            id: "settings.general.power.preventSleepWhileRunning.description",
            defaultMessage: "Keep your computer awake while {appName} is running a task",
          }),
          descriptionSearchValues: { appName: c.C },
        },
        higherIntelligence: {
          section: "general-settings",
          id: "higher-intelligence",
          title: U.higherIntelligence,
          description: (0, l.zR)({
            id: "settings.chatGpt.higherIntelligence.description",
            defaultMessage:
              "ChatGPT can automatically use a higher intelligence setting when you ask a complex question.",
          }),
        },
      },
      W = { value: "chat", label: U.newChat },
      K = [{ value: "last", label: U.lastItem }, W],
      V = [...K, { value: "dot", label: { ...U.yourDot, values: { dot: "dot" } } }],
      H = (0, a.Ee)(k.u, (e, { get: t }) =>
        e.derived$(null, () => (t(d.G, { name: "orbit.navigation" }).isCapable ? V : K)),
      ),
      q = (0, r.un)(k.u, ({ get: e }) => e(T.$Q, "72216192")?.get("enable_i18n", !0) ?? !0),
      Q = (0, r.un)(k.u, ({ get: e }) => !e(j.JW, "1799487541")),
      Y = (0, a.Ee)(k.u, (e, { get: t }) =>
        e.derived$(null, () => {
          let e = t(w.IU),
            s = (0, x.CN)(t, o.Szl.composerEnterBehavior),
            a = (0, m.zV)(t(m.nH)),
            n = (0, y.EQ)(t(m.xP, "composer.submit"), "macOS" === e),
            r = D.default
          a ? (r = D.disabled) : n ? (r = D.shiftEnter) : "cmdIfMultiline" === s && (r = D.multiline)
          let l = { dot: "dot", shortcut: (0, v.X)("CmdOrCtrl+Enter", "macOS" === e, "linux" === e) },
            d = i()(G, (t) => ({ ...t, values: { modifierSymbol: (0, w.mj)(e) } })),
            c = _[s]
          return {
            behavior: s,
            disabled: a,
            labels: d,
            defaultShortcut: c[0],
            keys: c.filter((e) => "Enter" !== e || !n),
            entry: {
              ...N.enterBehavior,
              description: { ...r, values: l },
              descriptionSearchValues: l,
              options: o.CzD.map((e) => d[e]),
            },
          }
        }),
      ),
      J = (0, r.un)(k.u, ({ get: e }) => {
        let t = [],
          s = e(w.IU),
          { entry: a } = e(Y)
        e(q) && t.push(N.language)
        let n = e(z.h, "search")
        null == n.data || n.isError || t.push(n.data.entry)
        {
          if (
            (t.push({ ...N.startScreen, options: e(H).map(({ label: e }) => e) }),
            t.push(N.plainText, a),
            e(A.P, f.y) && t.push(N.composerTips),
            e(d.G, { name: "toys", disableGateExposure: !0 }).isCapable &&
              (t.push(N.confetti), S.appServices?.systemAudioSpectrum != null && t.push(N.audioVisualizer)),
            "macOS" === s && t.push(N.menuBar),
            S.appServices?.windowsShell != null && t.push(N.launchAtLogin),
            e(h.H).isAvailable && t.push(N.desktopBeta),
            e(g.h0) && t.push(N.idleUpdates),
            e(g.uf) && t.push(N.updatesPolicy),
            !e(p.ph))
          )
            return t
          if ((t.push(N.licenses, N.fullView), e(p.TV))) {
            t.push(N.defaultPermissions, N.fullAccess)
            let s = e(R.by, "search")
            null != s && t.push((0, R.AB)(s))
          }
          let n = e(u.Dc)
          if ((null != e(L.z, n) && t.push(L.J), e(p.TV))) {
            t.push(N.fileOpenDestination, N.autoArchive)
            let a = e(C.G, "search")
            null != a && t.push(a)
            let i = e(b.e, "search")
            ;(null != i && t.push(i),
              e(P.k6, "search") && t.push(P.Ke),
              null != e(O.k, n) && t.push(O.g),
              null != e(B.J) && t.push(N.agentEnvironment),
              S.appServices?.projectlessWorkspace != null && t.push(N.projectlessFolder),
              "windows" === s ? t.push(N.windowsTerminalShell) : t.push(N.preventSleep))
          }
        }
        return (e(p.TV) && (e(Q) && t.push(N.contextUsage), t.push(N.followUp)), t)
      })
  },
  lfdN(e, t, s) {
    let a = (0, s("H5Qk").YK)({
      enterBehaviorSaveError: {
        id: "settings.general.enterBehavior.saveError",
        defaultMessage: "Could not save send shortcut",
      },
      plainTextComposerSaveError: {
        id: "settings.general.composer.plainTextMode.saveError",
        defaultMessage: "Could not save plain text preference",
      },
      followUpQueueModeSaveError: {
        id: "settings.general.followUpQueueMode.saveError",
        defaultMessage: "Could not save follow-up behavior",
      },
    })
    s.d(t, {}, { e: a })
  },
  hoSk(e, t, s) {
    let a = (0, s("H5Qk").YK)({
      enterBehavior: { id: "settings.keyboardShortcuts.send.enterBehavior", defaultMessage: "Send message" },
      permissions: { id: "settings.agent.permissionsMode.groupTitle", defaultMessage: "Permissions" },
      defaultPermissions: { id: "settings.agent.permissionsMode.default.title", defaultMessage: "Default permissions" },
      fullAccess: { id: "settings.agent.permissionsMode.fullAccess.title", defaultMessage: "Full access" },
      defaultFileOpenDestination: {
        id: "settings.ide.defaultOpenTarget.label",
        defaultMessage: "Default file open destination",
      },
      integratedTerminalShell: {
        id: "settings.openIn.integratedTerminalShell.label",
        defaultMessage: "Integrated terminal shell",
      },
      agentEnvironment: { id: "settings.agentEnvironment.label", defaultMessage: "Agent environment" },
      windowsNative: { id: "settings.agentEnvironment.windowsNative", defaultMessage: "Windows native" },
      windowsSubsystemForLinux: { id: "settings.agentEnvironment.wsl", defaultMessage: "Windows Subsystem for Linux" },
      language: { id: "settings.ide.language.label", defaultMessage: "App language" },
      autoDetectLanguage: { id: "settings.ide.language.autoOption", defaultMessage: "Auto detect" },
      showInMenuBar: { id: "settings.general.macMenuBar.label", defaultMessage: "Show in menu bar" },
      preventSleepWhileRunning: {
        id: "settings.general.power.preventSleepWhileRunning.label",
        defaultMessage: "Prevent sleep while running",
      },
      followUpBehavior: { id: "settings.general.followUpQueueMode.label", defaultMessage: "Follow-up behavior" },
      showContextWindowUsage: {
        id: "settings.general.contextUsageIndicator.label",
        defaultMessage: "Show context usage",
      },
      contextUsageDescription: {
        id: "settings.composer.contextUsage.help",
        defaultMessage: "See how close the current chat is to its context limit",
      },
      composerGroupTitle: { id: "settings.general.composer.groupTitle", defaultMessage: "Composer" },
      plainTextComposer: { id: "settings.general.composer.plainTextMode.label", defaultMessage: "Plain text composer" },
      queue: { id: "settings.general.followUpQueueMode.queue", defaultMessage: "Queue" },
      steer: { id: "settings.general.followUpQueueMode.interrupt", defaultMessage: "Steer" },
      openSourceLicenses: { id: "settings.openSourceLicenses.rowLabel", defaultMessage: "Open source licenses" },
    })
    s.d(t, {}, { y: a })
  },
  fwVb(e, t, s) {
    s.d(t, { KeyboardShortcutsDialog: () => eh, KeyboardShortcutsSettings: () => ep })
    var a = s("alUj"),
      n = s("niyd"),
      i = s("RqCy"),
      r = s("JyQW"),
      o = s("wBBm"),
      l = s("HFi9"),
      d = s.n(l),
      c = s("fo2r"),
      u = s("PGrW"),
      g = s("meUz"),
      p = s("AApV"),
      h = s("VsZQ"),
      m = s("Uokk"),
      f = s("n5iL"),
      y = s("ygO2"),
      b = s("fUne"),
      w = s("mUDD"),
      v = s("evwP"),
      S = s("e2yU"),
      k = s("Jue3"),
      x = s("wwME"),
      M = s("q85o"),
      C = s("cszf"),
      j = s("AGyq")
    let A = ["thread", "voice", "native-companion", "dots", "navigation", "browser", "editing", "coding", "other"],
      T = j.u_,
      P = T.flatMap(({ commandIds: e }) => e),
      R = new Set(P),
      E = {
        thread: [
          "newTask",
          "temporaryChat",
          "newProjectlessTask",
          "openSideChat",
          "forkThread",
          "composer.submitInBackground",
          "composer.submit",
          "composer.queue",
          "composer.steer",
          "composer.addFiles",
          "composer.addPhotos",
          "composer.clear",
          "copyConversationMarkdown",
          "copyLastCodeBlock",
          "copyDeeplink",
          "renameThread",
          "toggleThreadPin",
          "removeChatFromSection",
          "markThreadUnread",
          "clearAllUnreads",
          "archiveThread",
          "deleteChat",
          "composer.openModelPicker",
          "composer.cycleReasoningEffort",
          "composer.increaseReasoningEffort",
          "composer.decreaseReasoningEffort",
          "composer.openRecentModels",
          "composer.toggleFastMode",
          "composer.togglePlanMode",
          "composer.openProjectPicker",
        ],
        navigation: [
          "toggleSidebar",
          "openCommandMenu",
          "navigateBack",
          "navigateForward",
          "spotlightSearch",
          "newTab",
          "closeTab",
          "closeOtherTabs",
          "nextTab",
          "previousTab",
          "nextThread",
          "previousThread",
          "newWindow",
          "closeWindow",
          "toggleSidePanel",
          "focusMainChat",
          "focusSideChat",
          "toggleChatFocus",
          "openThreadInNewWindow",
          "reopenClosedTab",
          "showWorkspaceTabView",
          "stepWorkspaceLayout",
          "togglePinnedSummary",
          "nextThreadNeedingAttention",
          "togglePriorityFilter",
          "nextRecentThread",
          "previousRecentThread",
          "searchChats",
          "searchChatsPrevious",
        ],
        browser: [
          "focusBrowserAddressBar",
          "navigateBrowserBack",
          "navigateBrowserForward",
          "reloadBrowserPage",
          "hardReloadBrowserPage",
          "browser.bookmarkPage",
          "browser.toggleAnnotationMode",
        ],
        voice: [
          "globalDictationHold",
          "globalDictationSingleTap",
          "composer.toggleDictation",
          "composer.startVoiceMode",
          "realtimeVoice",
          "realtimeVoice.endCall",
          "realtimeVoice.toggleMicrophoneMute",
          "realtimeVoice.toggleOutputMute",
          "notchVoice",
        ],
        dots: ["openOrbit", "toggleOmniDot", "deleteOrbit"],
        editing: [
          "artifact.sendAnnotations",
          "focusPageBlockControls",
          "newPrivatePage",
          "copyPageLink",
          "page.formatBulletedList",
          "page.formatNumberedList",
          "page.formatChecklist",
        ],
        coding: [
          "toggleTerminal",
          "openReviewTab",
          "toggleReviewTab",
          "searchFiles",
          "toggleFileTreePanel",
          "file.navigateBack",
          "file.navigateForward",
          "file.goToDefinition",
          "file.findReferences",
          "goToLine",
          "git.toggleBlame",
          "git.commit",
          "git.createBranch",
          "git.createDraftPullRequest",
          "git.createPullRequest",
          "git.openPullRequest",
          "git.mergePullRequest",
          "composer.cycleHost",
          "composer.toggleWorktreeMode",
          "copyWorkingDirectory",
          "importPrismToLocal",
        ],
        other: ["undoAppAction", "redoAppAction", "newProject", "openFolder", "openSkills", "forceReloadSkills"],
      },
      z = new Map()
    for (let e of A) E[e]?.forEach((t, s) => z.set(t, { section: e, rank: s }))
    let I = z.size,
      B = ["settings", "keyboardShortcuts", "showKeyboardShortcuts"]
    for (let [e, t] of [
      ["thread", ["approval.approve", "approval.decline"]],
      ["navigation", [...P, "switchToMode1", "switchToMode3", "switchToMode2"]],
      ["coding", j.Qi],
      ["other", B],
    ])
      t.forEach((t, s) => z.set(t, { section: e, rank: I + s + 1 }))
    var L = s("jDEJ"),
      O = s("Fx3v"),
      U = s("JKrk"),
      D = s("H5Qk"),
      G = s("Y6nA")
    let _ = (0, D.YK)({
      voice: { id: "settings.keyboardShortcuts.section.voice", defaultMessage: "Voice" },
      dots: { id: "settings.keyboardShortcuts.section.dots", defaultMessage: "Dots" },
      editing: { id: "settings.keyboardShortcuts.section.editing", defaultMessage: "Documents" },
      thread: { id: "keyboardShortcutsDialog.section.thread", defaultMessage: "Chat" },
      navigation: { id: "keyboardShortcutsDialog.section.navigation", defaultMessage: "Navigation" },
      browser: { id: "settings.keyboardShortcuts.section.browser", defaultMessage: "Browsers" },
      coding: { id: "settings.keyboardShortcuts.section.coding", defaultMessage: "Coding" },
      other: { id: "settings.keyboardShortcuts.section.other", defaultMessage: "Other" },
    })
    function F(e) {
      let t,
        s = (0, n.c)(6),
        { sectionKey: i } = e
      if ("native-companion" === i) {
        let e, t
        return (
          s[0] !== i ? ((e = (0, G.G)(i)), (s[0] = i), (s[1] = e)) : (e = s[1]),
          s[2] !== e ? ((t = (0, a.jsx)(m.A, { ...e })), (s[2] = e), (s[3] = t)) : (t = s[3]),
          t
        )
      }
      let r = _[i]
      return (s[4] !== r ? ((t = (0, a.jsx)(m.A, { ...r })), (s[4] = r), (s[5] = t)) : (t = s[5]), t)
    }
    var N = s("TP69"),
      W = s("sLlu"),
      K = s("OWtl"),
      V = s("RxZZ"),
      H = s("jxU8"),
      q = s("oFmV"),
      Q = s("rZ3C"),
      Y = s("pO0d"),
      J = s("BSnr"),
      Z = s("odCE"),
      $ = s("DDOY"),
      X = s("QyE3"),
      ee = s("ZEx5"),
      et = s("hZax"),
      es = s("law0"),
      ea = s("XADK"),
      en = s("L7IE"),
      ei = s("eFcQ"),
      er = s("MrQ5"),
      eo = s("bVeK"),
      el = s("GocZ")
    function ed(e) {
      let t,
        s,
        i,
        r,
        o,
        l,
        d,
        u = (0, n.c)(22),
        { platform: h, readOnly: f, shortcut: b } = e,
        w = void 0 !== f && f,
        v = (0, c.gh)(K.u),
        k = (0, p.useId)(),
        [x, M] = (0, p.useState)(!1),
        [C, A] = (0, p.useState)(!1),
        T = ei.q[b]
      ;(u[0] !== h ? ((t = { platform: h }), (u[0] = h), (u[1] = t)) : (t = u[1]),
        u[2] !== T || u[3] !== t
          ? ((s = (0, a.jsx)(m.A, { ...T, values: t })), (u[2] = T), (u[3] = t), (u[4] = s))
          : (s = u[4]))
      let P = s,
        R = !w
      return (
        u[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, a.jsx)(m.A, { ...el.GI.description })), (u[5] = i))
          : (i = u[5]),
        u[6] !== C
          ? ((r = C
              ? (0, a.jsx)("span", {
                  className: "block text-danger",
                  role: "alert",
                  children: (0, a.jsx)(m.A, {
                    id: "settings.keyboardShortcuts.externalBrowserLinkShortcut.error",
                    defaultMessage: "Could not save shortcut preference",
                  }),
                })
              : null),
            (u[6] = C),
            (u[7] = r))
          : (r = u[7]),
        u[8] !== r ? ((o = (0, a.jsxs)(a.Fragment, { children: [i, r] })), (u[8] = r), (u[9] = o)) : (o = u[9]),
        u[10] !== h || u[11] !== w || u[12] !== x || u[13] !== v || u[14] !== b || u[15] !== P || u[16] !== k
          ? ((l = w
              ? (0, a.jsx)(S.x, { className: "!px-2 !py-1 !text-sm", keysLabel: P })
              : (e) =>
                  (0, a.jsx)("div", {
                    className: "flex w-96 max-w-full @max-xl/keyboard-shortcuts:w-full",
                    children: (0, a.jsx)(er.Ab, {
                      align: "end",
                      triggerButton: (0, a.jsxs)(y.$, {
                        ...e,
                        className: "-ms-[calc(var(--spacing-button-toolbar-inline)+1px)]",
                        "aria-labelledby": [e["aria-labelledby"], k].join(" "),
                        color: "ghostSecondary",
                        disabled: x,
                        radius: "large",
                        size: "toolbar",
                        children: [
                          (0, a.jsx)("span", { id: k, children: P }),
                          (0, a.jsx)(eo.Awc, { className: "text-tertiary" }),
                        ],
                      }),
                      children: (0, a.jsx)(er.ms.RadioGroup, {
                        value: b,
                        children: j.yI.map((e) =>
                          (0, a.jsx)(
                            er.ms.RadioItem,
                            {
                              value: e,
                              onSelect: () => {
                                e !== b &&
                                  (M(!0),
                                  A(!1),
                                  (0, V.gc)(v, g.U6S.externalBrowserLinkShortcut, e)
                                    .catch(() => A(!0))
                                    .finally(() => M(!1)))
                              },
                              children: (0, a.jsx)(m.A, { ...ei.q[e], values: { platform: h } }),
                            },
                            e,
                          ),
                        ),
                      }),
                    }),
                  })),
            (u[10] = h),
            (u[11] = w),
            (u[12] = x),
            (u[13] = v),
            (u[14] = b),
            (u[15] = P),
            (u[16] = k),
            (u[17] = l))
          : (l = u[17]),
        u[18] !== R || u[19] !== o || u[20] !== l
          ? ((d = (0, a.jsx)(Y.GC, {
              className:
                "select-none @max-xl/keyboard-shortcuts:flex-col @max-xl/keyboard-shortcuts:items-stretch @max-xl/keyboard-shortcuts:gap-2",
              entry: el.GI,
              anchored: R,
              description: o,
              control: l,
            })),
            (u[18] = R),
            (u[19] = o),
            (u[20] = l),
            (u[21] = d))
          : (d = u[21]),
        d
      )
    }
    var ec = s("EjYe")
    function eu(e) {
      let t,
        s,
        i,
        r,
        o,
        l,
        d,
        c,
        u,
        g,
        f,
        b,
        w,
        v,
        k,
        M,
        C,
        A,
        T,
        P,
        R = (0, n.c)(83),
        {
          children: E,
          commandIds: z,
          defaultExpanded: I,
          description: B,
          disabled: O,
          error: U,
          group: D,
          keymapState: G,
          numberShortcutTarget: _,
          onSelectPreset: F,
          entry: N,
        } = e,
        W = (0, h.A)(),
        { platform: K } = (0, x.V)(),
        V = (0, p.useId)(),
        [H, q] = (0, p.useState)(I),
        Q = "macOS" === K,
        J = "recentChats" === D,
        Z = "tabs" === D ? "tabs" : "sidebar",
        $ = "tabs" === D ? "sidebar" : "tabs"
      R[0] !== D || R[1] !== J || R[2] !== Z || R[3] !== $
        ? ((t = J
            ? [{ group: D, target: null }]
            : [
                { group: D, target: Z },
                { group: D, target: $ },
              ]),
          (R[0] = D),
          (R[1] = J),
          (R[2] = Z),
          (R[3] = $),
          (R[4] = t))
        : (t = R[4])
      let ee = t,
        et = J ? null : _
      R[5] !== G.bindings ? ((s = new Set(G.bindings.map(eg))), (R[5] = G.bindings), (R[6] = s)) : (s = R[6])
      let es = s
      if (R[7] !== z || R[8] !== es) {
        let e
        ;(R[10] !== es ? ((e = (e) => es.has(e)), (R[10] = es), (R[11] = e)) : (e = R[11]),
          (i = z.some(e)),
          (R[7] = z),
          (R[8] = es),
          (R[9] = i))
      } else i = R[9]
      let ea = i
      R[12] !== Q || R[13] !== K
        ? ((r = (e) => (0, L.X)(e, Q, "linux" === K)), (R[12] = Q), (R[13] = K), (R[14] = r))
        : (r = R[14])
      let en = r
      R[15] !== en || R[16] !== Q || R[17] !== Z
        ? ((o = (e) => {
            if (null == e) return `${en("CmdOrCtrl+Alt+1")}\u{2013}6`
            let t = (0, j.RR)({ primaryNumberShortcutTarget: e, isMacOS: Q })
            return `${en(`${t[Z].acceleratorModifier}+1`)}\u{2013}9`
          }),
          (R[15] = en),
          (R[16] = Q),
          (R[17] = Z),
          (R[18] = o))
        : (o = R[18])
      let ei = o
      if (
        R[19] !== et ||
        R[20] !== E ||
        R[21] !== z ||
        R[22] !== V ||
        R[23] !== B ||
        R[24] !== N ||
        R[25] !== H ||
        R[26] !== en ||
        R[27] !== W ||
        R[28] !== ea ||
        R[29] !== Q ||
        R[30] !== G ||
        R[31] !== _ ||
        R[32] !== F ||
        R[33] !== es ||
        R[34] !== ei
      ) {
        let e, t
        R[45] !== en || R[46] !== Q || R[47] !== G || R[48] !== _ || R[49] !== es
          ? ((e = (e) =>
              es.has(e) || (0, j.tL)({ commandId: e, keymapState: G, isMacOS: Q }).length > 0
                ? []
                : (0, j.ad)({ commandId: e, primaryNumberShortcutTarget: _, isMacOS: Q }).map(en)),
            (R[45] = en),
            (R[46] = Q),
            (R[47] = G),
            (R[48] = _),
            (R[49] = es),
            (R[50] = e))
          : (e = R[50])
        let s = z.flatMap(e)
        ;(R[51] !== et || R[52] !== ea || R[53] !== ei
          ? ((t = ea
              ? (0, a.jsx)(m.A, { id: "settings.keyboardShortcuts.numberGroups.custom", defaultMessage: "Custom" })
              : ei(et)),
            (R[51] = et),
            (R[52] = ea),
            (R[53] = ei),
            (R[54] = t))
          : (t = R[54]),
          (c = t),
          (d = ec.H),
          (u = E),
          (g = V),
          (f = H),
          (l = Y.GC),
          (v = null != F),
          (k = N),
          (b = B),
          (w =
            s.length > 0
              ? (0, a.jsx)("span", {
                  className: "block",
                  children: (0, a.jsx)(m.A, {
                    id: "settings.keyboardShortcuts.numberGroups.unavailable",
                    defaultMessage: "Already assigned elsewhere: {keys}",
                    values: { keys: W.formatList(s) },
                  }),
                })
              : null),
          (R[19] = et),
          (R[20] = E),
          (R[21] = z),
          (R[22] = V),
          (R[23] = B),
          (R[24] = N),
          (R[25] = H),
          (R[26] = en),
          (R[27] = W),
          (R[28] = ea),
          (R[29] = Q),
          (R[30] = G),
          (R[31] = _),
          (R[32] = F),
          (R[33] = es),
          (R[34] = ei),
          (R[35] = l),
          (R[36] = d),
          (R[37] = c),
          (R[38] = u),
          (R[39] = g),
          (R[40] = f),
          (R[41] = b),
          (R[42] = w),
          (R[43] = v),
          (R[44] = k))
      } else
        ((l = R[35]),
          (d = R[36]),
          (c = R[37]),
          (u = R[38]),
          (g = R[39]),
          (f = R[40]),
          (b = R[41]),
          (w = R[42]),
          (v = R[43]),
          (k = R[44]))
      return (
        R[55] !== U
          ? ((M =
              null == U ? null : (0, a.jsx)("span", { className: "block text-danger", role: "alert", children: U })),
            (R[55] = U),
            (R[56] = M))
          : (M = R[56]),
        R[57] !== M || R[58] !== b || R[59] !== w
          ? ((C = (0, a.jsxs)(a.Fragment, { children: [b, w, M] })), (R[57] = M), (R[58] = b), (R[59] = w), (R[60] = C))
          : (C = R[60]),
        R[61] !== et ||
        R[62] !== V ||
        R[63] !== c ||
        R[64] !== O ||
        R[65] !== H ||
        R[66] !== ea ||
        R[67] !== F ||
        R[68] !== ei ||
        R[69] !== ee
          ? ((A = (e) =>
              null == F
                ? (0, a.jsxs)(y.$, {
                    ...e,
                    "aria-controls": H ? V : void 0,
                    "aria-expanded": H,
                    color: "ghost",
                    size: "toolbar",
                    onClick: () => q(!H),
                    children: [
                      (0, a.jsx)(S.x, { className: "!px-2 !py-1 !text-sm", keysLabel: c }),
                      H ? (0, a.jsx)(eo.Awc, {}) : (0, a.jsx)(eo.INk, {}),
                    ],
                  })
                : (0, a.jsxs)(er.Ab, {
                    align: "end",
                    disabled: O,
                    triggerButton: (0, a.jsx)(X.vg, { ...e, disabled: O, children: c }),
                    children: [
                      (0, a.jsx)(er.ms.RadioGroup, {
                        value: ea ? "custom" : (et ?? "recent"),
                        children: ee.map((e) =>
                          (0, a.jsx)(
                            er.ms.RadioItem,
                            {
                              value: e.target ?? "recent",
                              SubText: ea
                                ? (0, a.jsx)(m.A, {
                                    id: "settings.keyboardShortcuts.numberGroups.restoreHint",
                                    defaultMessage: "Replaces individual edits in this row",
                                  })
                                : null,
                              onSelect: () => {
                                ;(q(!1), F(e))
                              },
                              children: ei(e.target),
                            },
                            e.target ?? "recent",
                          ),
                        ),
                      }),
                      (0, a.jsx)(er.ms.Separator, {}),
                      (0, a.jsx)(er.ms.Item, {
                        onSelect: () => q(!H),
                        children: H
                          ? (0, a.jsx)(m.A, {
                              id: "settings.keyboardShortcuts.numberGroups.hide",
                              defaultMessage: "Hide individual shortcuts",
                            })
                          : (0, a.jsx)(m.A, {
                              id: "settings.keyboardShortcuts.numberGroups.customize",
                              defaultMessage: "Customize\u2026",
                            }),
                      }),
                    ],
                  })),
            (R[61] = et),
            (R[62] = V),
            (R[63] = c),
            (R[64] = O),
            (R[65] = H),
            (R[66] = ea),
            (R[67] = F),
            (R[68] = ei),
            (R[69] = ee),
            (R[70] = A))
          : (A = R[70]),
        R[71] !== l || R[72] !== C || R[73] !== A || R[74] !== v || R[75] !== k
          ? ((T = (0, a.jsx)(l, { anchored: v, entry: k, description: C, control: A })),
            (R[71] = l),
            (R[72] = C),
            (R[73] = A),
            (R[74] = v),
            (R[75] = k),
            (R[76] = T))
          : (T = R[76]),
        R[77] !== d || R[78] !== u || R[79] !== g || R[80] !== f || R[81] !== T
          ? ((P = (0, a.jsx)(d, { content: u, contentId: g, expanded: f, children: T })),
            (R[77] = d),
            (R[78] = u),
            (R[79] = g),
            (R[80] = f),
            (R[81] = T),
            (R[82] = P))
          : (P = R[82]),
        P
      )
    }
    function eg(e) {
      let { command: t } = e
      return t
    }
    function ep() {
      let e,
        t = (0, n.c)(3),
        { navigationKey: s, targetId: i } = (0, p.useContext)(q.S) ?? {}
      return (
        t[0] !== s || t[1] !== i
          ? ((e = (0, a.jsx)(em, { targetId: i }, s)), (t[0] = s), (t[1] = i), (t[2] = e))
          : (e = t[2]),
        e
      )
    }
    function eh(e) {
      let t,
        s = (0, n.c)(2)
      return (s[0] !== e ? ((t = (0, a.jsx)(em, { dialog: e })), (s[0] = e), (s[1] = t)) : (t = s[1]), t)
    }
    function em(e) {
      let t,
        s,
        l,
        S,
        C,
        j,
        P,
        E,
        D,
        G,
        _,
        q,
        er,
        eo,
        ec,
        eg,
        ep,
        eh,
        em,
        eA = (0, n.c)(109),
        { dialog: eR, targetId: eE } = e,
        ez = (0, c.gh)(K.u),
        eI = null != eR,
        eB = (0, u.L7)((0, i.yv)(ea.A)),
        eL = (0, h.A)(),
        { platform: eO } = (0, x.V)(),
        eU = (0, c.Ul)(k.i),
        [eD, eG] = (0, p.useState)(""),
        [e_, eF] = (0, p.useState)(null),
        [eN, eW] = (0, p.useState)(!1),
        [eK, eV] = (0, p.useState)(!1),
        [eH, eq] = (0, p.useState)(!1),
        [eQ, eY] = (0, p.useState)(null),
        eJ = (0, c.Ul)(f.nH),
        eZ = eJ?.primaryNumberShortcutTarget,
        e$ = (0, u.L7)((0, i.yv)(el.UP))
      eA[0] !== ez
        ? ((t = { mutationFn: f.Yv, networkMode: "always", onSuccess: (e) => (0, f.Yj)(ez, e) }),
          (eA[0] = ez),
          (eA[1] = t))
        : (t = eA[1])
      let eX = (0, o.n)(t)
      eA[2] !== eU || eA[3] !== ez
        ? ((s = function (e) {
            ;((0, f.Yj)(ez, e),
              "os-global" === eU && (0, W.y)(ez.queryClient, ["vscode", "global-dictation-hotkey-state"]))
          }),
          (eA[2] = eU),
          (eA[3] = ez),
          (eA[4] = s))
        : (s = eA[4])
      let e0 = s
      eA[5] !== e0
        ? ((l = { mutationFn: f.Ld, networkMode: "always", onSuccess: e0 }), (eA[5] = e0), (eA[6] = l))
        : (l = eA[6])
      let { mutateAsync: e1, isPending: e2 } = (0, o.n)(l)
      eA[7] !== e0
        ? ((S = { mutationFn: f.A0, networkMode: "always", onSuccess: e0 }), (eA[7] = e0), (eA[8] = S))
        : (S = eA[8])
      let e3 = (0, o.n)(S),
        e5 = (0, c.Ul)(el.Zd)
      ;((0, et.Zj)(!1), (0, c.Ul)(null))
      let e4 = (0, c.Ul)(null)?.data
      eA[9] !== eL || eA[10] !== eJ || eA[11] !== eO || eA[12] !== ez || eA[13] !== e1 || eA[14] !== e5
        ? ((C =
            null == eJ
              ? []
              : e5
                  .map((e) => {
                    let t,
                      { command: s, entry: a, title: n } = e
                    return {
                      command: s,
                      entry: a,
                      description: a.description?.localizedText ?? "",
                      section: (function (e) {
                        let t = z.get(e.id)
                        if (null != t) return t.section
                        if (e.id.startsWith("composer.")) return "thread"
                        if (/^(artifacts|canvas|page|presentation)\./.test(e.id)) return "editing"
                        let s = "webview" === e.kind ? e.unifiedSearchGroupKey : void 0
                        return "panels" === s
                          ? "navigation"
                          : "workspace" === s
                            ? "coding"
                            : null == s || "app" === s || "skills" === s || "configure" === s
                              ? "other"
                              : s
                      })(s),
                      rank:
                        null != (t = z.get(s.id))
                          ? t.rank
                          : "webview" === s.kind && "configure" === s.unifiedSearchGroupKey
                            ? I + B.length + 1
                            : I,
                      title: n,
                      searchTitle: (0, $.hz)(eL, a.title),
                      entries: "composer.submit" === s.id && (0, f.qB)(eJ) ? [] : (0, f.Dq)(s.id, eJ, eO),
                      onUpdate: async (e) => {
                        await e1({ commandId: s.id, update: e })
                      },
                    }
                  })
                  .sort((e, t) => e.rank - t.rank || e.title.localeCompare(t.title, eL.locale))),
          (eA[9] = eL),
          (eA[10] = eJ),
          (eA[11] = eO),
          (eA[12] = ez),
          (eA[13] = e1),
          (eA[14] = e5),
          (eA[15] = C))
        : (C = eA[15])
      let e6 = C
      if (
        (eA[16] !== e4 || eA[17] !== e$ || eA[18] !== e6
          ? ((j = new Set(e6.map(eC))),
            null != e$ && j.add("browser"),
            null != e4 && e4.length > 0 && j.add("native-companion"),
            (eA[16] = e4),
            (eA[17] = e$),
            (eA[18] = e6),
            (eA[19] = j))
          : (j = eA[19]),
        eA[20] !== j ||
          eA[21] !== e4 ||
          eA[22] !== eL ||
          eA[23] !== eH ||
          eA[24] !== eN ||
          eA[25] !== e2 ||
          eA[26] !== eJ ||
          eA[27] !== e$ ||
          eA[28] !== eX.isError ||
          eA[29] !== eX.isPending ||
          eA[30] !== eX.mutate ||
          eA[31] !== eX.variables ||
          eA[32] !== eZ ||
          eA[33] !== eO ||
          eA[34] !== eI ||
          eA[35] !== e3 ||
          eA[36] !== ez ||
          eA[37] !== eD ||
          eA[38] !== e_ ||
          eA[39] !== eB ||
          eA[40] !== eE ||
          eA[41] !== e6)
      ) {
        let e, t, s, n, i, o, l
        eA[48] !== j ? ((e = (e) => j.has(e)), (eA[48] = j), (eA[49] = e)) : (e = eA[49])
        let c = A.filter(e),
          u =
            null == (D = c.find((e) => e === e_) ?? null)
              ? e6
              : e6.filter((e) => {
                  let { section: t } = e
                  return t === D
                }),
          p = (q = eD.trim()).length > 0,
          h = (0, $.aM)(eN ? "" : q),
          f =
            null != e$ &&
            !eN &&
            (0 === q.length ||
              [ei.q.title, ei.q.description, ei.q[e$]].some((e) => h(eL.formatMessage(e, { platform: eO })) > 0)),
          b = u.some((e) => {
            let { command: t, description: s } = e
            if ("composer.submit" !== t.id) return !1
            if (!p) return !0
            if (!eN) {
              let { title: e, description: t, options: a } = eB.entry
              return [e, t, { localizedText: s }, ...a].some((e) => h((0, $.hz)(eL, e)) > 0)
            }
            return !eB.disabled && eB.keys.some((e) => eP((0, L.X)(e, "macOS" === eO, "linux" === eO), q))
          })
        eA[50] !== eL
          ? ((t = eL.formatMessage({
              id: "settings.keyboardShortcuts.searchByKeystrokes.tooltip",
              defaultMessage: "Search by keystrokes",
            })),
            (eA[50] = eL),
            (eA[51] = t))
          : (t = eA[51])
        let w = t,
          S = (e) => {
            let t = (0, L.X)(e, "macOS" === eO, "linux" === eO),
              s = 0 === eD.length ? t : `${eD} ${t}`
            eG(
              eD.length > 0 &&
                u.some((e) => {
                  let { entries: t } = e
                  return t.some((e) => {
                    let { label: t } = e
                    return eP(t, s)
                  })
                })
                ? s
                : t,
            )
          }
        eA[52] !== S || eA[53] !== eN || eA[54] !== eJ || eA[55] !== eI || eA[56] !== w || eA[57] !== eD
          ? ((s =
              null == eJ
                ? null
                : (0, a.jsx)(N.d, {
                    autoFocus: eI || eN,
                    isSearchingByKeystrokes: eN,
                    trailingContent: (0, a.jsx)(r.m, {
                      content: w,
                      children: (0, a.jsx)(y.$, {
                        "aria-label": w,
                        "aria-pressed": eN,
                        color: eN ? "secondary" : "ghost",
                        focusRing: "inset",
                        size: "toolbar",
                        uniform: !0,
                        onMouseDown: eM,
                        onClick: () => {
                          ;(eG(""), eW(ex))
                        },
                        children: (0, a.jsx)(M.A, { className: "icon-sm" }),
                      }),
                    }),
                    value: eD,
                    onCapture: S,
                    onCaptureKeyDown: (e) => {
                      if (e.repeat) return
                      if ((e.preventDefault(), e.stopPropagation(), "Escape" === e.key && !(0, O.r)(e))) {
                        ;(eG(""), eW(!1))
                        return
                      }
                      let t = (0, U.L)(e.nativeEvent)
                      null != t && S(t)
                    },
                    onValueChange: eG,
                  })),
            (eA[52] = S),
            (eA[53] = eN),
            (eA[54] = eJ),
            (eA[55] = eI),
            (eA[56] = w),
            (eA[57] = eD),
            (eA[58] = s))
          : (s = eA[58])
        let k = s,
          x = null != eZ && eZ !== g.U6S.primaryNumberShortcutTarget.default
        eA[59] !== eB || eA[60] !== e6
          ? ((n = e6.some(ek) && eB.behavior !== g.Szl.composerEnterBehavior.default),
            (eA[59] = eB),
            (eA[60] = e6),
            (eA[61] = n))
          : (n = eA[61])
        let C = n,
          z =
            null != eJ &&
            (eJ.bindings.length > 0 || x || C || (null != e$ && e$ !== g.U6S.externalBrowserLinkShortcut.default))
        ;(eA[62] !== C ||
        eA[63] !== x ||
        eA[64] !== eL ||
        eA[65] !== eH ||
        eA[66] !== e$ ||
        eA[67] !== eX.isPending ||
        eA[68] !== e3 ||
        eA[69] !== ez
          ? ((i = async function () {
              if (!eH && !eX.isPending) {
                ;(eY(null), eq(!0))
                try {
                  ;(C && (await (0, V.gc)(ez, g.Szl.composerEnterBehavior, g.Szl.composerEnterBehavior.default)),
                    x &&
                      (await (0, V.gc)(
                        ez,
                        g.U6S.primaryNumberShortcutTarget,
                        g.U6S.primaryNumberShortcutTarget.default,
                      )),
                    await Promise.all([
                      e3.mutateAsync(),
                      null != e$
                        ? (0, V.gc)(ez, g.U6S.externalBrowserLinkShortcut, g.U6S.externalBrowserLinkShortcut.default)
                        : void 0,
                    ]),
                    eV(!1))
                } catch (e) {
                  eY(
                    e instanceof Error
                      ? e.message
                      : eL.formatMessage({
                          id: "settings.keyboardShortcuts.resetAllError",
                          defaultMessage: "Failed to reset keyboard shortcuts",
                        }),
                  )
                }
                eq(!1)
              }
            }),
            (eA[62] = C),
            (eA[63] = x),
            (eA[64] = eL),
            (eA[65] = eH),
            (eA[66] = e$),
            (eA[67] = eX.isPending),
            (eA[68] = e3),
            (eA[69] = ez),
            (eA[70] = i))
          : (i = eA[70]),
          (P = i),
          eA[71] !== z || eA[72] !== eH || eA[73] !== eX.isPending
            ? ((o = z
                ? (0, a.jsx)(y.$, {
                    color: "secondary",
                    disabled: eH || eX.isPending,
                    radius: "default",
                    size: "toolbar",
                    onClick: () => {
                      ;(eY(null), eV(!0))
                    },
                    children: (0, a.jsx)(m.A, {
                      id: "settings.keyboardShortcuts.resetAll",
                      defaultMessage: "Reset all to defaults",
                    }),
                  })
                : null),
              (eA[71] = z),
              (eA[72] = eH),
              (eA[73] = eX.isPending),
              (eA[74] = o))
            : (o = eA[74]),
          (E = o))
        let I = eX.isPending,
          B =
            null == eJ
              ? []
              : u.flatMap((e) => {
                  let { command: t, description: s, searchTitle: n, section: i, entry: r, entries: o, onUpdate: l } = e,
                    d =
                      !p ||
                      (eN
                        ? o.some((e) => {
                            let { label: t } = e
                            return eP(t, q)
                          })
                        : [t.id, n, s].some((e) => h(e) > 0))
                  return d || (null != eZ && R.has(t.id))
                    ? [
                        {
                          matchesSearch: d,
                          commandId: t.id,
                          matchesDestination: r.id === eE,
                          section: i,
                          content: eI
                            ? (0, a.jsx)(
                                Y.GC,
                                { anchored: !1, entry: r, size: "compact", control: (0, a.jsx)(ej, { entries: o }) },
                                t.id,
                              )
                            : (0, a.jsx)(
                                en.P,
                                {
                                  command: t,
                                  defaultSubmitShortcut: eB.defaultShortcut,
                                  sendPresetKeys: eB.keys,
                                  description: s,
                                  isPending: e2 || eH || I,
                                  keymapState: eJ,
                                  searchEntry: r,
                                  entries: o,
                                  onUpdate: l,
                                },
                                t.id,
                              ),
                        },
                      ]
                    : []
                })
        eA[75] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)(v.W, {
              layout: "settings-row",
              children: (0, a.jsx)(m.A, {
                id: "settings.keyboardShortcuts.noMatches",
                defaultMessage: "No matching shortcuts",
              }),
            })),
            (eA[75] = l))
          : (l = eA[75])
        let W = l,
          K = eI ? "h3" : "h2",
          H = d()(B, "section"),
          Q = (null == D ? c : [D]).flatMap((e) => {
            let t = H[e] ?? [],
              s = t.map(eS)
            if (
              ("thread" === e && b && s.unshift((0, a.jsx)(es.v, { readOnly: eI }, "send-message")),
              "navigation" === e && null != eJ && null != eZ)
            ) {
              let e = t.findIndex(ev)
              if (-1 !== e) {
                let n = T.map((e) => {
                  let { id: s, commandIds: a } = e
                  return {
                    id: s,
                    commandIds: a,
                    rows: t.filter((e) => {
                      let { commandId: t } = e
                      return a.some((e) => e === t)
                    }),
                  }
                })
                s.splice(
                  e,
                  n.reduce(ew, 0),
                  ...n.flatMap((e) => {
                    let { id: t, commandIds: s, rows: n } = e
                    if (0 === n.length) return []
                    let i = (0, el.Jj)(t),
                      r = eL.formatMessage(i.title),
                      o = eL.formatMessage(el.C1[t]),
                      l = n.filter(eb)
                    if (0 === l.length && (eN || [r, o].every((e) => 0 >= h(e)))) return []
                    let d = p && l.length > 0
                    return [
                      (0, a.jsx)(
                        eu,
                        {
                          defaultExpanded: d || n.some(ey),
                          group: t,
                          commandIds: s,
                          keymapState: eJ,
                          numberShortcutTarget: eZ,
                          entry: i,
                          description: o,
                          disabled: eH || e2 || eX.isPending,
                          error:
                            eX.isError && eX.variables.group === t
                              ? eL.formatMessage({
                                  id: "settings.keyboardShortcuts.numberGroups.presetError",
                                  defaultMessage: "Could not apply the shortcut preset. Try again.",
                                })
                              : null,
                          onSelectPreset: eI ? void 0 : eX.mutate,
                          children: (l.length > 0 ? l : n).map(ef),
                        },
                        d ? `${t}-search` : t,
                      ),
                    ]
                  }),
                )
              }
            }
            return ("browser" === e &&
              f &&
              s.push((0, a.jsx)(ed, { platform: eO, readOnly: eI, shortcut: e$ }, "external-browser-link-shortcut")),
            0 === s.length && null == D)
              ? []
              : [
                  (0, a.jsxs)(
                    J.X,
                    {
                      children: [
                        (0, a.jsx)(J.X.Header, {
                          title: (0, a.jsx)(K, { children: (0, a.jsx)(F, { sectionKey: e }) }),
                        }),
                        (0, a.jsx)(ee.t, { children: s.length > 0 ? s : W }),
                      ],
                    },
                    e,
                  ),
                ]
          })
        if (null == eJ) {
          let e
          ;(eA[76] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(Z.j, {
                children: (0, a.jsx)(m.A, {
                  id: "settings.keyboardShortcuts.loading",
                  defaultMessage: "Loading shortcuts\u2026",
                }),
              })),
              (eA[76] = e))
            : (e = eA[76]),
            (G = e))
        } else if (Q.length > 0) G = Q
        else {
          let e
          ;(eA[77] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(ee.t, { children: W })), (eA[77] = e))
            : (e = eA[77]),
            (G = e))
        }
        ;((_ =
          null == k
            ? null
            : (0, a.jsxs)("div", {
                className: "flex flex-col gap-3",
                children: [
                  k,
                  (0, a.jsx)("div", {
                    "aria-label": eL.formatMessage({
                      id: "settings.keyboardShortcuts.sectionFilters.label",
                      defaultMessage: "Shortcut sections",
                    }),
                    className: eI ? "flex flex-wrap gap-1.5" : "flex flex-wrap gap-2",
                    role: "group",
                    children: [null, ...c].map((e) =>
                      (0, a.jsx)(
                        y.$,
                        {
                          "aria-pressed": D === e,
                          color: D === e ? "primary" : "outline",
                          radius: "full",
                          size: eI ? "compact" : "toolbar",
                          onClick: () => eF(e),
                          children:
                            null == e
                              ? (0, a.jsx)(m.A, {
                                  id: "settings.keyboardShortcuts.sectionFilters.all",
                                  defaultMessage: "All",
                                })
                              : (0, a.jsx)(F, { sectionKey: e }),
                        },
                        e ?? "all",
                      ),
                    ),
                  }),
                ],
              })),
          (eA[20] = j),
          (eA[21] = e4),
          (eA[22] = eL),
          (eA[23] = eH),
          (eA[24] = eN),
          (eA[25] = e2),
          (eA[26] = eJ),
          (eA[27] = e$),
          (eA[28] = eX.isError),
          (eA[29] = eX.isPending),
          (eA[30] = eX.mutate),
          (eA[31] = eX.variables),
          (eA[32] = eZ),
          (eA[33] = eO),
          (eA[34] = eI),
          (eA[35] = e3),
          (eA[36] = ez),
          (eA[37] = eD),
          (eA[38] = e_),
          (eA[39] = eB),
          (eA[40] = eE),
          (eA[41] = e6),
          (eA[42] = P),
          (eA[43] = E),
          (eA[44] = D),
          (eA[45] = G),
          (eA[46] = _),
          (eA[47] = q))
      } else ((P = eA[42]), (E = eA[43]), (D = eA[44]), (G = eA[45]), (_ = eA[46]), (q = eA[47]))
      let e7 = _,
        e8 = `${D ?? "all"}:${q}`,
        e9 = (0, p.useRef)(null)
      if (
        (eA[78] === Symbol.for("react.memo_cache_sentinel")
          ? ((er = () => {
              null != e9.current && (e9.current.scrollTop = 0)
            }),
            (eA[78] = er))
          : (er = eA[78]),
        eA[79] !== e8 ? ((eo = [e8]), (eA[79] = e8), (eA[80] = eo)) : (eo = eA[80]),
        (0, p.useLayoutEffect)(er, eo),
        null != eR)
      ) {
        let e,
          t,
          s,
          n,
          i,
          r,
          { onCloseAutoFocus: o, onOpenChange: l } = eR
        return (
          eA[81] !== o ? ((e = { ...Q.z, onCloseAutoFocus: o }), (eA[81] = o), (eA[82] = e)) : (e = eA[82]),
          eA[83] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(w.c7, {
                titleSize: "base",
                title: (0, a.jsx)(b.L3, { children: (0, a.jsx)(X.s, { slug: "keyboard-shortcuts" }) }),
              })),
              (eA[83] = t))
            : (t = eA[83]),
          eA[84] !== e7
            ? ((s = (0, a.jsxs)("div", {
                className: "shrink-0 px-5",
                children: [t, (0, a.jsx)("div", { className: "pt-4 pb-3", children: e7 })],
              })),
              (eA[84] = e7),
              (eA[85] = s))
            : (s = eA[85]),
          eA[86] !== G
            ? ((n = (0, a.jsx)("div", {
                ref: e9,
                className: "min-h-0 flex-1 space-y-5 overflow-y-auto px-5 pt-1 pb-5",
                children: G,
              })),
              (eA[86] = G),
              (eA[87] = n))
            : (n = eA[87]),
          eA[88] !== s || eA[89] !== n
            ? ((i = (0, a.jsxs)(w.R4, {
                className: "h-[min(560px,calc(100dvh/var(--codex-window-zoom)-2rem))] px-0 pb-0",
                children: [s, n],
              })),
              (eA[88] = s),
              (eA[89] = n),
              (eA[90] = i))
            : (i = eA[90]),
          eA[91] !== l || eA[92] !== i || eA[93] !== e
            ? ((r = (0, a.jsx)(b.lG, { open: !0, onOpenChange: l, size: "wide", contentProps: e, children: i })),
              (eA[91] = l),
              (eA[92] = i),
              (eA[93] = e),
              (eA[94] = r))
            : (r = eA[94]),
          r
        )
      }
      return (
        eA[95] === Symbol.for("react.memo_cache_sentinel")
          ? ((eg = (0, a.jsx)(m.A, {
              id: "settings.overview.keyboard-shortcuts",
              defaultMessage: "Review and change keyboard shortcuts",
            })),
            (ec = (0, a.jsx)(X.s, { slug: "keyboard-shortcuts" })),
            (eA[95] = ec),
            (eA[96] = eg))
          : ((ec = eA[95]), (eg = eA[96])),
        eA[97] === Symbol.for("react.memo_cache_sentinel")
          ? ((ep = (e) => {
              ;(eV(e), e || eY(null))
            }),
            (eA[97] = ep))
          : (ep = eA[97]),
        eA[98] !== eK || eA[99] !== eH || eA[100] !== eQ || eA[101] !== P
          ? ((eh = (0, a.jsx)(eT, { error: eQ, isPending: eH, open: eK, onOpenChange: ep, onConfirm: P })),
            (eA[98] = eK),
            (eA[99] = eH),
            (eA[100] = eQ),
            (eA[101] = P),
            (eA[102] = eh))
          : (eh = eA[102]),
        eA[103] !== E || eA[104] !== e8 || eA[105] !== e7 || eA[106] !== G || eA[107] !== eh
          ? ((em = (0, a.jsxs)(H.P, {
              action: E,
              contentClassName: "@container/keyboard-shortcuts",
              scrollResetKey: e8,
              stickyControls: e7,
              overview: eg,
              title: ec,
              children: [G, eh],
            })),
            (eA[103] = E),
            (eA[104] = e8),
            (eA[105] = e7),
            (eA[106] = G),
            (eA[107] = eh),
            (eA[108] = em))
          : (em = eA[108]),
        em
      )
    }
    function ef(e) {
      let { content: t } = e
      return t
    }
    function ey(e) {
      return e.matchesDestination
    }
    function eb(e) {
      return e.matchesSearch
    }
    function ew(e, t) {
      return e + t.rows.length
    }
    function ev(e) {
      let { commandId: t } = e
      return R.has(t)
    }
    function eS(e) {
      let { content: t } = e
      return t
    }
    function ek(e) {
      let { command: t } = e
      return "composer.submit" === t.id
    }
    function ex(e) {
      return !e
    }
    function eM(e) {
      return e.preventDefault()
    }
    function eC(e) {
      let { section: t } = e
      return t
    }
    function ej(e) {
      let t,
        s,
        i = (0, n.c)(5),
        { entries: r } = e
      if (0 === r.length) {
        let e
        return (
          i[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)("span", {
                className: "text-sm text-secondary",
                children: (0, a.jsx)(m.A, { id: "settings.hotkeySetter.unassigned", defaultMessage: "Unassigned" }),
              })),
              (i[0] = e))
            : (e = i[0]),
          e
        )
      }
      return (
        i[1] !== r ? ((t = r.map(eA)), (i[1] = r), (i[2] = t)) : (t = i[2]),
        i[3] !== t
          ? ((s = (0, a.jsx)("div", { className: "flex max-w-56 flex-wrap justify-end gap-1.5", children: t })),
            (i[3] = t),
            (i[4] = s))
          : (s = i[4]),
        s
      )
    }
    function eA(e) {
      let { accelerator: t, label: s } = e
      return (0, a.jsx)(
        S.x,
        { className: "!px-2 !py-1 !text-sm", keysLabel: (0, a.jsx)(C.$, { accelerator: t, label: s }) },
        t,
      )
    }
    function eT(e) {
      let t,
        s,
        i,
        r,
        o,
        l,
        d,
        c,
        u,
        g,
        p,
        h,
        f,
        v,
        S,
        k = (0, n.c)(28),
        { error: x, isPending: M, onConfirm: C, onOpenChange: j, open: A } = e
      k[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, a.jsx)(m.A, {
            id: "settings.keyboardShortcuts.resetAllConfirm.title",
            defaultMessage: "Reset all keyboard shortcuts?",
          })),
          (k[0] = t))
        : (t = k[0])
      let T = t
      k[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = (0, a.jsx)(m.A, {
            id: "settings.keyboardShortcuts.resetAllConfirm.description",
            defaultMessage: "This will restore the defaults for every shortcut, including hidden shortcuts",
          })),
          (k[1] = s))
        : (s = k[1])
      let P = s
      return (
        k[2] !== C
          ? ((i = (e) => {
              ;(e.preventDefault(), C())
            }),
            (k[2] = C),
            (k[3] = i))
          : (i = k[3]),
        k[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, a.jsx)(b.L3, { className: "sr-only", children: T })),
            (o = (0, a.jsx)(b.rr, { className: "sr-only", children: P })),
            (k[4] = r),
            (k[5] = o))
          : ((r = k[4]), (o = k[5])),
        k[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)(w.OO, { children: (0, a.jsx)(w.c7, { title: T, subtitle: P }) })), (k[6] = l))
          : (l = k[6]),
        k[7] !== x
          ? ((d = null == x ? null : (0, a.jsx)(w.OO, { className: "text-danger", children: x })),
            (k[7] = x),
            (k[8] = d))
          : (d = k[8]),
        k[9] !== j
          ? ((c = () => {
              j(!1)
            }),
            (k[9] = j),
            (k[10] = c))
          : (c = k[10]),
        k[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, a.jsx)(m.A, {
              id: "settings.keyboardShortcuts.resetAllConfirm.cancel",
              defaultMessage: "Cancel",
            })),
            (k[11] = u))
          : (u = k[11]),
        k[12] !== c
          ? ((g = (0, a.jsx)(y.$, { color: "secondary", onClick: c, children: u })), (k[12] = c), (k[13] = g))
          : (g = k[13]),
        k[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, a.jsx)(m.A, {
              id: "settings.keyboardShortcuts.resetAllConfirm.confirm",
              defaultMessage: "Reset all",
            })),
            (k[14] = p))
          : (p = k[14]),
        k[15] !== M
          ? ((h = (0, a.jsx)(y.$, { color: "danger", loading: M, type: "submit", children: p })),
            (k[15] = M),
            (k[16] = h))
          : (h = k[16]),
        k[17] !== g || k[18] !== h
          ? ((f = (0, a.jsx)(w.OO, { children: (0, a.jsxs)(w.Es, { children: [g, h] }) })),
            (k[17] = g),
            (k[18] = h),
            (k[19] = f))
          : (f = k[19]),
        k[20] !== f || k[21] !== i || k[22] !== d
          ? ((v = (0, a.jsxs)(w.R4, { as: "form", onSubmit: i, children: [r, o, l, d, f] })),
            (k[20] = f),
            (k[21] = i),
            (k[22] = d),
            (k[23] = v))
          : (v = k[23]),
        k[24] !== j || k[25] !== A || k[26] !== v
          ? ((S = (0, a.jsx)(b.lG, { open: A, onOpenChange: j, showDialogClose: !1, size: "compact", children: v })),
            (k[24] = j),
            (k[25] = A),
            (k[26] = v),
            (k[27] = S))
          : (S = k[27]),
        S
      )
    }
    function eP(e, t) {
      return e === t || e.startsWith(`${t} `)
    }
  },
  eFcQ(e, t, s) {
    let a = (0, s("H5Qk").YK)({
      title: {
        id: "settings.keyboardShortcuts.externalBrowserLinkShortcut.title",
        defaultMessage: "Open web link in default browser",
      },
      description: {
        id: "settings.keyboardShortcuts.externalBrowserLinkShortcut.description",
        defaultMessage: "Hold the assigned keys while clicking a web link to open it in your default system browser",
      },
      unassigned: {
        id: "settings.keyboardShortcuts.externalBrowserLinkShortcut.unassigned",
        defaultMessage: "Unassigned",
      },
      primary: {
        id: "settings.keyboardShortcuts.externalBrowserLinkShortcut.primary",
        defaultMessage: "{platform, select, macOS {\u2318+Click} other {Ctrl+Click}}",
      },
      alt: {
        id: "settings.keyboardShortcuts.externalBrowserLinkShortcut.alt",
        defaultMessage: "{platform, select, macOS {\u2325+Click} other {Alt+Click}}",
      },
      "primary-shift": {
        id: "settings.keyboardShortcuts.externalBrowserLinkShortcut.primaryShift",
        defaultMessage: "{platform, select, macOS {\u21E7\u2318+Click} other {Ctrl+Shift+Click}}",
      },
    })
    s.d(t, {}, { q: a })
  },
  GocZ(e, t, s) {
    s.d(t, { UP: () => B, GI: () => L, k8: () => O, Zd: () => I, C1: () => E, Jj: () => z })
    var a = s("RqCy"),
      n = s("AGyq"),
      i = s("fo2r"),
      r = s("meUz"),
      o = s("H5Qk"),
      l = s("n5iL"),
      d = s("JBg4"),
      c = s("vF5L"),
      u = s("XYHU"),
      g = s("svjy"),
      p = s("ChYf"),
      h = s("sSHx"),
      m = s("S99C"),
      f = s("Jue3"),
      y = s("avj8"),
      b = s("jiwy"),
      w = (s("l0pH"), s("aeqi")),
      v = s("GaA7"),
      S = s("OWtl"),
      k = s("pyyZ"),
      x = s("yx3a"),
      M = s("OMIV"),
      C = s("v2mk")
    let j = n.zQ.filter((e) => (0, n.AK)(e) && "findInThread" !== e.id),
      A = (0, i.un)(S.u, ({ get: e }) => {
        let t = e(m.Wi)
        return j.filter((s) => {
          let { id: a } = s
          return (
            !!(0, n.mg)(s, t) &&
            ("openAvatarOverlay" === a
              ? e(k.Yz)
              : "toggleOmniDot" === a
                ? e(y.Su)
                : "personalitySettings" !== a &&
                  ((0, C.E)(a, "openSideChat", "focusSideChat", "toggleChatFocus")
                    ? t.codexLocal || (v.appServices?.commandKeybindings != null && e(M.JW, "2402779155"))
                    : (0, C.E)(a, "git.toggleBlame", "meetings.takeNotes", "toggleDebugModal")
                      ? (0, c.ZJ)(e(c.tu), a) > 0
                      : "composer.toggleDictation" === a ||
                        ((0, C.E)(a, "globalDictationHold", "globalDictationSingleTap")
                          ? null != e(f.i)
                          : (0, C.E)(a, "file.goToDefinition", "file.navigateBack", "file.navigateForward")
                            ? !0 === e(w.P7)
                            : (0, C.E)(a, "screenshotToCurrentChat", "screenshotToNewChat")
                              ? "macOS" === e(u.IU) && e(M.JW, "983842163")
                              : "spotlightSearch" === a
                                ? e(M.JW, "3009531526")
                                : "manageTasks" === a
                                  ? e(h.U).isCapable || e(p.G, { name: "automations.cloud" }).isCapable
                                  : (0, C.E)(a, "switchToMode1", "switchToMode2", "switchToMode3")
                                    ? e(m.em)[a]
                                    : "togglePriorityFilter" === a
                                      ? e(x.cw)
                                      : !(0, C.E)(a, "toggleNotch", "notchVoice") &&
                                        ((!(0, n.NL)(a) && "notchVoice" !== a) ||
                                          e(p.G, { name: "voice.shortcuts" }).isCapable ||
                                          ("realtimeVoice.toggleMicrophoneMute" === a && e(b.VK)) ||
                                          ("realtimeVoice" === a && (0, l.Dq)(a, e(l.nH), e(u.IU)).length > 0)))))
          )
        })
      })
    var T = s("RxZZ"),
      P = s("eFcQ")
    let R = (0, o.YK)({
        tabs: { id: "settings.keyboardShortcuts.numberGroups.tabs", defaultMessage: "Focus tab 1\u20139" },
        chats: { id: "settings.keyboardShortcuts.numberGroups.chats", defaultMessage: "Go to chat 1\u20139" },
        recentChats: {
          id: "settings.keyboardShortcuts.numberGroups.recentChats",
          defaultMessage: "Go to recent chat 1\u20136",
        },
      }),
      E = (0, o.YK)({
        tabs: {
          id: "settings.keyboardShortcuts.numberGroups.tabs.description",
          defaultMessage: "Switch tabs by position in the workspace",
        },
        chats: {
          id: "settings.keyboardShortcuts.numberGroups.chats.description",
          defaultMessage: "Open chats by position in the sidebar",
        },
        recentChats: {
          id: "settings.keyboardShortcuts.numberGroups.recentChats.description",
          defaultMessage: "Open chats by most recent activity",
        },
      })
    function z(e) {
      return {
        section: "keyboard-shortcuts",
        id: "tabs" === e ? "keyboard-shortcut-number-preference" : `keyboard-shortcut-number-${e}`,
        title: R[e],
        keywords: [E[e]],
      }
    }
    let I = (0, i.un)(S.u, ({ get: e }) => {
        let t = e(g.g)
        e(c.tu)
        let s = e(M.JW, "1532120159"),
          a = e(u.IU)
        return e(A).map((n) => {
          let i = (0, d.j)(n, t, void 0, s, a),
            r =
              "globalDictationHold" === n.id && null != e(l.M5, "globalDictationSingleTap")
                ? t.formatMessage({
                    id: "settings.keyboardShortcuts.dictation.holdWithTapShortcut",
                    defaultMessage: "Hold to dictate, release to finish.",
                  })
                : i.description
          return {
            command: n,
            title: i.title,
            entry: {
              section: "keyboard-shortcuts",
              id: `keyboard-shortcut-${n.id}`,
              description: r ? { localizedText: r } : void 0,
              title:
                "composer.submit" === n.id
                  ? (0, o.zR)({
                      id: "settings.keyboardShortcuts.send.customTitle",
                      defaultMessage: "Send message (custom)",
                    })
                  : { localizedText: i.title },
            },
          }
        })
      }),
      B = (0, a.Ee)(S.u, (e, { get: t }) => e.derived$(null, () => (0, T.CN)(t, r.U6S.externalBrowserLinkShortcut))),
      L = {
        section: "keyboard-shortcuts",
        id: "keyboard-shortcut-external-browser-link",
        title: P.q.title,
        description: P.q.description,
      },
      O = (0, i.un)(S.u, ({ get: e }) => {
        let t = e(l.nH)
        if (null == t) return []
        let s = e(I),
          a = s.map(({ entry: e }) => e)
        if (null != t.primaryNumberShortcutTarget) {
          let e = new Set(s.map(({ command: e }) => e.id))
          for (let { id: t, commandIds: s } of n.u_) s.some((t) => e.has(t)) && a.push(z(t))
        }
        if (null != e(B)) {
          let t = e(u.IU)
          a.push({ ...L, options: n.yI.map((e) => ({ ...P.q[e], values: { platform: t } })) })
        }
        return a
      })
  },
  LZWL(e, t, s) {
    var a = s("fo2r"),
      n = s("meUz"),
      i = s("xS4d"),
      r = s("OWtl"),
      o = s("RxZZ")
    let l = (0, a.un)(r.u, ({ get: e }) => ((0, o.g4)(e, n.Szl.runCodexInWsl) ? e(i.K) : void 0))
    s.d(t, {}, { J: l })
  },
  pIY4(e, t, s) {
    var a = s("fo2r"),
      n = s("H5Qk"),
      i = s("Gg2s"),
      r = s("OWtl")
    let o = {
        section: "general-settings",
        id: "general-plugins",
        title: (0, n.zR)({ id: "settings.general.plugins.label", defaultMessage: "Plugins" }),
        description: (0, n.zR)({
          id: "settings.general.plugins.description",
          defaultMessage: "Allow ChatGPT to use installed plugins",
        }),
      },
      l = (0, a.i1)(r.u, (e, { get: t }) => {
        let s = t(i.u9, e).data
        return s?.some((e) => "apps" === e.name && e.enabled)
          ? { enabled: s.find((e) => "plugins" === e.name)?.enabled ?? !0 }
          : null
      })
    s.d(t, {}, { J: o, z: l })
  },
  kzsz(e, t, s) {
    var a = s("H5Qk")
    let n = (0, a.YK)({
        reviewDelivery: { id: "settings.general.reviewDelivery.label", defaultMessage: "Review delivery" },
        inline: { id: "settings.general.reviewDelivery.inline", defaultMessage: "Inline" },
        detached: { id: "settings.general.reviewDelivery.detached", defaultMessage: "Detached" },
      }),
      i = {
        ...{
          section: "general-settings",
          id: "general-review-delivery",
          title: n.reviewDelivery,
          options: [n.inline, n.detached],
          description: (0, a.zR)({
            id: "settings.general.reviewDelivery.description",
            defaultMessage: "Start /review in the current chat when possible or launch a separate review chat",
          }),
        },
        section: "git-settings",
      }
    s.d(t, {}, { $Z: i, jl: n })
  },
  s3A1(e, t, s) {
    var a = s("fo2r"),
      n = s("H5Qk"),
      i = s("ASxG"),
      r = s("CTWI"),
      o = s("B81s"),
      l = s("Gg2s"),
      d = s("OWtl")
    let c = i.Ikc({ features: i.Ikc({ local_thread_store_compression: i.zMY().optional() }).nullish() }),
      u = {
        section: "general-settings",
        id: "general-rollout-compression",
        title: (0, n.zR)({
          id: "settings.general.rolloutCompression.label",
          defaultMessage: "Compress local chat history",
        }),
        description: (0, n.zR)({
          id: "settings.general.rolloutCompression.description",
          defaultMessage:
            "Save disk space by compressing older local chat history. Restart {appName} to apply changes.",
        }),
        descriptionSearchValues: { appName: r.C },
      },
      g = (0, a.i1)(d.u, (e, { get: t }) => {
        let s = t(l.u9, e).data?.find((e) => "local_thread_store_compression" === e.name),
          a = t(o.I2, e).data
        if (null == s || !a?.configReadSucceeded) return null
        let n = c.safeParse(a.config)
        return n.success ? { feature: s, enabled: n.data.features?.local_thread_store_compression } : null
      })
    s.d(t, {}, { g: u, k: g })
  },
  lHFS(e, t, s) {
    var a = s("RqCy"),
      n = s("H5Qk"),
      i = s("SPnB"),
      r = s("GaA7"),
      o = s("OWtl"),
      l = s("r4QU"),
      d = s("OMIV"),
      c = s("jBHQ"),
      u = s("zcG5")
    let g = (0, a.Q8)(o.u, (e, t, { get: s }) =>
      e.derived$(null, () => {
        let e = "search" === t ? c.P : d.JW
        return r.appServices?.sidebarSectionPrediction && s(l.W) && s(i.o8) && s(e, u.KV)
          ? {
              section: "general-settings",
              id: "general-auto-organize-chats",
              title: (0, n.zR)({
                id: "sidebar.autoOrganizeChats.label",
                defaultMessage: "Automatically organize chats",
              }),
              description: (0, n.zR)({
                id: "sidebar.autoOrganizeChats.description",
                defaultMessage: "Move new chats into matching custom sections in the sidebar",
              }),
            }
          : null
      }),
    )
    s.d(t, {}, { G: g })
  },
}
//# sourceMappingURL=323384.4bf0868370.js.map
