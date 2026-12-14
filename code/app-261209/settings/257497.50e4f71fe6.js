export const __rspack_esm_ids = [257497]
export const __webpack_modules__ = {
  ze5Q(e, t, s) {
    var a = s("alUj")
    ;(s("AApV"),
      (t.A = (e) =>
        (0, a.jsx)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          fill: "currentColor",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, a.jsx)("path", {
            d: "M10.6299 1.33496C12.0335 1.33496 13.2695 2.25996 13.666 3.60645L13.8809 4.33496H17L17.1338 4.34863C17.4369 4.41057 17.665 4.67858 17.665 5C17.665 5.32142 17.4369 5.58943 17.1338 5.65137L17 5.66504H16.6543L15.8574 14.9912C15.7177 16.629 14.3478 17.8877 12.7041 17.8877H7.2959C5.75502 17.8877 4.45439 16.7815 4.18262 15.2939L4.14258 14.9912L3.34668 5.66504H3C2.63273 5.66504 2.33496 5.36727 2.33496 5C2.33496 4.63273 2.63273 4.33496 3 4.33496H6.11914L6.33398 3.60645L6.41797 3.3584C6.88565 2.14747 8.05427 1.33496 9.37012 1.33496H10.6299ZM5.46777 14.8779L5.49121 15.0537C5.64881 15.9161 6.40256 16.5576 7.2959 16.5576H12.7041C13.6571 16.5576 14.4512 15.8275 14.5322 14.8779L15.3193 5.66504H4.68164L5.46777 14.8779ZM7.66797 12.8271V8.66016C7.66797 8.29299 7.96588 7.99528 8.33301 7.99512C8.70028 7.99512 8.99805 8.29289 8.99805 8.66016V12.8271C8.99779 13.1942 8.70012 13.4912 8.33301 13.4912C7.96604 13.491 7.66823 13.1941 7.66797 12.8271ZM11.002 12.8271V8.66016C11.002 8.29289 11.2997 7.99512 11.667 7.99512C12.0341 7.9953 12.332 8.293 12.332 8.66016V12.8271C12.3318 13.1941 12.0339 13.491 11.667 13.4912C11.2999 13.4912 11.0022 13.1942 11.002 12.8271ZM9.37012 2.66504C8.60726 2.66504 7.92938 3.13589 7.6582 3.83789L7.60938 3.98145L7.50586 4.33496H12.4941L12.3906 3.98145C12.1607 3.20084 11.4437 2.66504 10.6299 2.66504H9.37012Z",
          }),
        })))
  },
  IBgA(e, t, s) {
    var a = s("niyd"),
      l = s("V6y6"),
      i = s("wBBm"),
      n = s("fo2r"),
      r = s("H5Qk"),
      o = s("VsZQ"),
      d = s("VVkm"),
      c = s("Dgwo"),
      u = s("HUHI"),
      p = s("OiCI"),
      m = s("SGsN"),
      g = s("B81s"),
      h = s("sLlu"),
      f = s("OWtl"),
      x = s("kfGJ"),
      b = s("WFY2")
    let v = (0, r.YK)({
      enableSuccess: { id: "apps.enable.success", defaultMessage: "{appName} app enabled" },
      disableSuccess: { id: "apps.disable.success", defaultMessage: "{appName} app disabled" },
      updateError: { id: "apps.update.error", defaultMessage: "Failed to update app" },
    })
    s.d(
      t,
      {},
      {
        J: function (e) {
          let t,
            s,
            r,
            y,
            j,
            k,
            A,
            S,
            w = (0, a.c)(35),
            M = e?.hostId ?? x.fI,
            P = (0, n.gh)(f.u)
          ;(0, n.Ul)(p.vh)
          let C = (0, l.jE)(),
            I = (0, h.B)(),
            _ = (0, o.A)(),
            E
          w[0] !== M || w[1] !== E ? ((t = (0, u.iC)(M, E)), (w[0] = M), (w[1] = E), (w[2] = t)) : (t = w[2])
          let N = t
          w[3] !== N || w[4] !== M || w[5] !== I
            ? ((s = async () => {
                ;(await I([...g.tP, M]),
                  await Promise.all([I((0, d.T9)(M)), I(N), I([...g.Sn, M]), I(g.Kj), I(["user-saved-config"])]))
              }),
              (w[3] = N),
              (w[4] = M),
              (w[5] = I),
              (w[6] = s))
            : (s = w[6])
          let L = s
          ;(w[7] !== M || w[8] !== C || w[9] !== P
            ? ((r = async (e) => {
                let { appId: t, enabled: s } = e,
                  a = await (0, g.dG)(P, C, M)
                if (
                  "okOverridden" ===
                  (
                    await (0, c.V)(P, M).sendRequest("config/batchWrite", {
                      edits: (function ({ appId: e, enabled: t }) {
                        return [{ keyPath: `apps.${e}.enabled`, value: t, mergeStrategy: "upsert" }]
                      })({ appId: t, enabled: s }),
                      filePath: a?.filePath ?? null,
                      expectedVersion: a?.expectedVersion ?? null,
                      reloadUserConfig: !0,
                    })
                  ).status
                )
                  throw Error("App setting is overridden by project configuration")
              }),
              (w[7] = M),
              (w[8] = C),
              (w[9] = P),
              (w[10] = r))
            : (r = w[10]),
            w[11] !== N || w[12] !== C
              ? ((y = async (e) => {
                  let { appId: t, enabled: s } = e
                  await C.cancelQueries({ queryKey: N })
                  let a = C.getQueryData(N)
                  return (
                    a &&
                      C.setQueryData(
                        N,
                        a.map((e) => (e.id !== t || e.isEnabled === s ? e : { ...e, isEnabled: s })),
                      ),
                    { previousApps: a }
                  )
                }),
                (w[11] = N),
                (w[12] = C),
                (w[13] = y))
              : (y = w[13]),
            w[14] !== N || w[15] !== _ || w[16] !== I || w[17] !== C || w[18] !== P
              ? ((j = async (e, t, s) => {
                  let { appId: a, appName: l, enabled: i } = t
                  if (i && s?.previousApps?.find((e) => e.id === a)?.isEnabled === !1) {
                    await I(N)
                    let e = C.getQueryData(N)?.find((e) => e.id === a)
                    if (e?.isEnabled === !1) throw Error("App remains disabled after updating its configuration")
                  }
                  let n = l ?? C.getQueryData(N)?.find((e) => e.id === a)?.name ?? a
                  P.get(m.Id).success(_.formatMessage(i ? v.enableSuccess : v.disableSuccess, { appName: n }))
                }),
                (w[14] = N),
                (w[15] = _),
                (w[16] = I),
                (w[17] = C),
                (w[18] = P),
                (w[19] = j))
              : (j = w[19]),
            w[20] !== N || w[21] !== _ || w[22] !== C || w[23] !== P
              ? ((k = (e, t, s) => {
                  ;(b.v.error("Failed to update app enablement", { safe: {}, sensitive: { error: e } }),
                    P.get(m.Id).danger(_.formatMessage(v.updateError), {
                      errorAnalytics: { toastId: "appsAvailability.onError.updateError" },
                    }),
                    s?.previousApps && C.setQueryData(N, s.previousApps))
                }),
                (w[20] = N),
                (w[21] = _),
                (w[22] = C),
                (w[23] = P),
                (w[24] = k))
              : (k = w[24]),
            w[25] !== L || w[26] !== r || w[27] !== y || w[28] !== j || w[29] !== k
              ? ((A = { mutationFn: r, onMutate: y, onSuccess: j, onError: k, onSettled: L }),
                (w[25] = L),
                (w[26] = r),
                (w[27] = y),
                (w[28] = j),
                (w[29] = k),
                (w[30] = A))
              : (A = w[30]))
          let R = (0, i.n)(A),
            T = R.isPending ? (R.variables?.appId ?? null) : null
          return (
            w[31] !== R.isPending || w[32] !== R.mutateAsync || w[33] !== T
              ? ((S = { setAppEnabled: R.mutateAsync, isUpdating: R.isPending, updatingAppId: T }),
                (w[31] = R.isPending),
                (w[32] = R.mutateAsync),
                (w[33] = T),
                (w[34] = S))
              : (S = w[34]),
            S
          )
        },
      },
    )
  },
  xcgE(e, t, s) {
    var a = s("meUz"),
      l = s("H5Qk"),
      i = s("H7Ld")
    let n = (0, l.zR)({ id: "settings.chronicle.history.pluginDisplayName", defaultMessage: "Computer History" }),
      r = (0, l.YK)({
        todayTasksPrompt: {
          id: "settings.chronicle.history.todayTasksPrompt",
          defaultMessage: "Give me a list of tasks I\u2019ve worked on today and their status",
        },
        standupPrompt: {
          id: "settings.chronicle.history.standupPrompt",
          defaultMessage: "Prepare a summary of what I did yesterday for standup",
        },
        findDocumentPrompt: {
          id: "settings.chronicle.history.findDocumentPrompt",
          defaultMessage: "Where can I find the proposal document I was looking for earlier today?",
        },
        followUpsPrompt: {
          id: "settings.chronicle.history.followUpsPrompt",
          defaultMessage: "Who contacted me today that I need to follow up with?",
        },
        roastBehaviorPrompt: {
          id: "settings.chronicle.history.roastBehaviorPrompt",
          defaultMessage: "Roast my computer behavior",
        },
        distractionsPrompt: {
          id: "settings.chronicle.history.distractionsPrompt",
          defaultMessage: "How often do I get distracted, and what usually pulls me off task?",
        },
        dailyFeedbackPrompt: {
          id: "settings.chronicle.history.dailyFeedbackPrompt",
          defaultMessage: "Give me feedback on how I operate day to day",
        },
        writingStylePrompt: {
          id: "settings.chronicle.history.writingStylePrompt",
          defaultMessage:
            "Analyse the writing samples you have from me and describe my writing style with examples and guidelines",
        },
        writingStyleSkillPrompt: {
          id: "settings.chronicle.history.writingStyleSkillPrompt",
          defaultMessage: "Create a reusable skill that writes like me",
        },
        keyboardShortcutsPrompt: {
          id: "settings.chronicle.history.keyboardShortcutsPrompt",
          defaultMessage: "What keyboard shortcuts do I use most? And which should I be using more?",
        },
        aiOpportunitiesPrompt: {
          id: "settings.chronicle.history.aiOpportunitiesPrompt",
          defaultMessage: "Where am I being ineffective, and what should I be using AI for instead?",
        },
        commonPhrasePrompt: {
          id: "settings.chronicle.history.commonPhrasePrompt",
          defaultMessage: "What is my most commonly used phrase?",
        },
        focusPatternsPrompt: {
          id: "settings.chronicle.history.focusPatternsPrompt",
          defaultMessage:
            "How do I split my time between focused work, switching tabs, and returning to unfinished tasks?",
        },
        resumeWorkPrompt: {
          id: "settings.chronicle.history.resumeWorkPrompt",
          defaultMessage: "What was I working on before my last break?",
        },
      })
    s.d(
      t,
      {},
      {
        bk: n,
        c5: function ({ intl: e, memoryFilePath: t, suggestion: s }) {
          return (0, i.KH)({
            defaultPrompt:
              "skill" === s.type
                ? e.formatMessage(
                    {
                      id: "settings.chronicle.history.createNamedSuggestedSkillPrompt",
                      defaultMessage:
                        'Create a new "{name}" skill based on the description below. Consult the memory at {memoryFilePath} and the events.jsonl files cited there to understand the recorded workflow and my actions.{paragraphBreak}"{request}"',
                    },
                    { name: s.name, request: s.description, memoryFilePath: t, paragraphBreak: "\n\n" },
                  )
                : e.formatMessage(
                    {
                      id: "settings.chronicle.history.createNamedSuggestedAutomationPrompt",
                      defaultMessage:
                        'Create a new "{name}" automation based on the description below. Consult the memory at {memoryFilePath} and the events.jsonl files cited there to understand the recorded workflow and my actions.{paragraphBreak}"{request}"{paragraphBreak}Use my local timezone and a new chat for scheduled runs.',
                    },
                    { name: s.name, request: s.description, memoryFilePath: t, paragraphBreak: "\n\n" },
                  ),
            pluginDisplayName: e.formatMessage(n),
            pluginId: `${a.IW7}@${a.MY3}`,
          })
        },
        wg: function (e) {
          let t = Object.values(r),
            s = t[Math.floor(Math.random() * t.length)]
          if (null != s)
            return (0, i.KH)({
              defaultPrompt: e.formatMessage(s),
              pluginDisplayName: e.formatMessage(n),
              pluginId: `${a.IW7}@${a.MY3}`,
            })
        },
      },
    )
  },
  zjpG(e, t, s) {
    var a = s("alUj"),
      l = s("niyd"),
      i = s("on57"),
      n = s("Uokk")
    s.d(
      t,
      {},
      {
        a: function (e) {
          let t,
            s,
            r,
            o = (0, l.c)(5),
            { className: d } = e
          return (
            o[0] !== d ? ((t = (0, i.A)("last:hidden", d)), (o[0] = d), (o[1] = t)) : (t = o[1]),
            o[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((s = (0, a.jsx)(n.A, { id: "codex.ui.bulletSeparator", defaultMessage: "\xb7" })), (o[2] = s))
              : (s = o[2]),
            o[3] !== t
              ? ((r = (0, a.jsx)("span", { "aria-hidden": !0, className: t, children: s })), (o[3] = t), (o[4] = r))
              : (r = o[4]),
            r
          )
        },
      },
    )
  },
  EShr(e, t, s) {
    var a = s("alUj"),
      l = s("niyd"),
      i = s("JyQW"),
      n = s("on57"),
      r = s("AApV"),
      o = s("ygO2")
    let d = {
      default: { track: "gap-0.5" },
      mode: { track: "isolate h-9 auto-cols-fr grid-flow-col gap-0 rounded-full select-none" },
      inset: {
        track: "gap-0.5 rounded-[10px] bg-(--segmented-control-background) p-0.5",
        defaultSize: "compact",
        radius: "large",
        selected: "segmentedInsetSelected",
        ring: "default",
      },
      field: {
        track: "gap-0 h-8 rounded-lg bg-secondary-soft dark:bg-text/5",
        fixedSize: "fieldSegment",
        selected: "segmentedInsetSelected",
        ring: "default",
      },
      form: {
        track:
          "gap-0 isolate rounded-full bg-background-segmented-form-track dark:inset-shadow-sm dark:inset-ring-1 dark:inset-ring-border-subtle",
        button: "relative min-w-0 flex-1 basis-0 focus-visible:z-20",
        defaultSize: "recoveryAction",
        radius: "full",
        selected: "segmentedFormSelected",
        unselected: "segmentedFormUnselected",
      },
      pricing: { track: "gap-0.5 rounded-[20px] bg-surface-secondary p-1", fixedSize: "dialog", radius: "extraLarge" },
      tabs: {
        track: "gap-1",
        fixedSize: "inline",
        radius: "full",
        unselected: "ghostTertiary",
        button: "h-8 px-3 text-[14px] leading-5 font-normal tracking-[-0.15px]",
      },
      filter: {
        track: "gap-0.5",
        fixedSize: "compact",
        radius: "full",
        selected: "secondary",
        unselected: "ghostTertiary",
      },
      viewer: {
        track: "gap-0.5 h-full p-0.5",
        button: "h-full px-2.5",
        fixedSize: "inline",
        radius: "full",
        unselected: "ghostActive",
      },
    }
    function c(e) {
      let t = e.deltaX || e.deltaY
      0 !== t && (e.currentTarget.scrollLeft = e.currentTarget.scrollLeft + t)
    }
    s.d(
      t,
      {},
      {
        T: function (e) {
          let t,
            s,
            u,
            p,
            m,
            g,
            h,
            f,
            x,
            b,
            v,
            y,
            j,
            k,
            A,
            S = (0, l.c)(72),
            {
              options: w,
              selectedId: M,
              onHover: P,
              onSelect: C,
              size: I,
              className: _,
              buttonClassName: E,
              fullWidth: N,
              wrapLabels: L,
              uniform: R,
              selectedColor: T,
              unselectedColor: D,
              focusRing: U,
              variant: O,
              ariaLabel: H,
              ariaLabelledBy: z,
            } = e
          S[0] !== w ? ((t = void 0 === w ? [] : w), (S[0] = w), (S[1] = t)) : (t = S[1])
          let V = t,
            F = void 0 !== N && N,
            Y = void 0 !== L && L,
            B = void 0 === O ? "default" : O,
            W = (0, r.useRef)(null)
          S[2] !== M ? ((s = (e) => e.id === M), (S[2] = M), (S[3] = s)) : (s = S[3])
          let $ = V.findIndex(s)
          S[4] !== V.length || S[5] !== $
            ? ((u =
                -1 === $
                  ? void 0
                  : {
                      "--segmented-form-indicator-width": `${100 / V.length}%`,
                      "--segmented-form-indicator-offset": `${100 * $}%`,
                    }),
              (S[4] = V.length),
              (S[5] = $),
              (S[6] = u))
            : (u = S[6])
          let G = u,
            {
              track: Q,
              button: K,
              defaultSize: q,
              fixedSize: Z,
              radius: J,
              selected: X,
              unselected: ee,
              ring: et,
            } = d[B],
            es = void 0 === J ? "default" : J,
            ea = void 0 === X ? (void 0 === T ? "segmentedSelected" : T) : X,
            el = void 0 === ee ? (void 0 === D ? "ghost" : D) : ee,
            ei = void 0 === et ? "inset" : et,
            en = Z ?? I ?? (void 0 === q ? "default" : q),
            er = R ?? ("icon" === en && V.length > 2)
          if (
            (S[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((p = () => {
                  let e = W.current
                  if (null == e) return
                  let t = () => {
                    let t = e.querySelector('button[aria-pressed="true"], a[aria-current="page"]')
                    if (null == t) return
                    let s = t.offsetLeft,
                      a = s + t.offsetWidth,
                      l = e.scrollLeft,
                      i = l + e.clientWidth
                    s < l ? (e.scrollLeft = s) : a > i && (e.scrollLeft = a - e.clientWidth)
                  }
                  if ("u" < typeof ResizeObserver) return void t()
                  let s = new ResizeObserver(t)
                  for (let t of (s.observe(e), e.querySelectorAll("button, a"))) s.observe(t)
                  return () => {
                    s.disconnect()
                  }
                }),
                (S[7] = p))
              : (p = S[7]),
            S[8] !== V || S[9] !== M ? ((m = [V, M]), (S[8] = V), (S[9] = M), (S[10] = m)) : (m = S[10]),
            (0, r.useLayoutEffect)(p, m),
            S[11] !== H ||
              S[12] !== z ||
              S[13] !== en ||
              S[14] !== _ ||
              S[15] !== F ||
              S[16] !== G ||
              S[17] !== $ ||
              S[18] !== Q ||
              S[19] !== B)
          ) {
            let e = "compact" === en ? { padding: "p-0.5", inset: "inset-0.5" } : { padding: "p-1", inset: "inset-1" }
            ;((g = W),
              (h = (0, n.A)(
                "relative min-w-0 max-w-full items-center",
                "mode" === B
                  ? [F ? "grid w-full" : "inline-grid", Q]
                  : [F ? "flex w-full" : "inline-flex", "hide-scrollbar overflow-x-auto overflow-y-hidden", Q],
                "form" === B && e.padding,
                _,
              )),
              (f = "group"),
              (x = H),
              (b = z),
              (v = c),
              (y =
                "form" === B && -1 !== $
                  ? (0, a.jsx)("span", {
                      "aria-hidden": !0,
                      className: (0, n.A)("pointer-events-none absolute z-10 flex forced-colors:hidden", e.inset),
                      style: G,
                      children: (0, a.jsx)("span", {
                        className:
                          "h-full w-(--segmented-form-indicator-width) rounded-full bg-background-segmented-form-selected shadow-md motion-safe:transition-transform motion-safe:duration-basic motion-safe:ease-in-out ltr:translate-x-(--segmented-form-indicator-offset) rtl:-translate-x-(--segmented-form-indicator-offset) dark:shadow-lg-stronger dark:inset-shadow-2xs dark:inset-shadow-border",
                      }),
                    })
                  : null),
              (S[11] = H),
              (S[12] = z),
              (S[13] = en),
              (S[14] = _),
              (S[15] = F),
              (S[16] = G),
              (S[17] = $),
              (S[18] = Q),
              (S[19] = B),
              (S[20] = g),
              (S[21] = h),
              (S[22] = f),
              (S[23] = x),
              (S[24] = b),
              (S[25] = v),
              (S[26] = y))
          } else ((g = S[20]), (h = S[21]), (f = S[22]), (x = S[23]), (b = S[24]), (v = S[25]), (y = S[26]))
          if (
            (S[27] !== B
              ? ((j =
                  "mode" === B
                    ? (0, a.jsx)("span", {
                        "aria-hidden": !0,
                        className:
                          "pointer-events-none absolute inset-x-px top-1/2 z-0 h-8.5 -translate-y-1/2 rounded-full bg-background-mode-toggle-track",
                      })
                    : null),
                (S[27] = B),
                (S[28] = j))
              : (j = S[28]),
            S[29] !== E ||
              S[30] !== K ||
              S[31] !== en ||
              S[32] !== U ||
              S[33] !== F ||
              S[34] !== P ||
              S[35] !== C ||
              S[36] !== V ||
              S[37] !== es ||
              S[38] !== ei ||
              S[39] !== ea ||
              S[40] !== M ||
              S[41] !== er ||
              S[42] !== el ||
              S[43] !== B ||
              S[44] !== Y)
          ) {
            let e
            ;(S[46] !== E ||
            S[47] !== K ||
            S[48] !== en ||
            S[49] !== U ||
            S[50] !== F ||
            S[51] !== P ||
            S[52] !== C ||
            S[53] !== es ||
            S[54] !== ei ||
            S[55] !== ea ||
            S[56] !== M ||
            S[57] !== er ||
            S[58] !== el ||
            S[59] !== B ||
            S[60] !== Y
              ? ((e = (e) => {
                  let t = e.id === M,
                    s = e.disabled ?? !1,
                    { id: l, label: r, ariaLabel: d, tooltipContent: c, disabled: u, ...p } = e,
                    m = t
                      ? {
                          color: ea,
                          className:
                            "border-mode-toggle-selected bg-background-mode-toggle-selected text-mode-toggle-primary shadow-mode-toggle-selected",
                          current: "page",
                        }
                      : {
                          color: el,
                          className:
                            "border-transparent text-mode-toggle-inactive hover:text-mode-toggle-primary focus-visible:text-mode-toggle-primary",
                        },
                    g = {
                      unstyled: "mode" === B,
                      color: m.color,
                      focusRing: U ?? ei,
                      size: en,
                      radius: es,
                      onPointerEnter: null == P || s ? void 0 : () => P(l),
                      uniform: er,
                      "aria-label": d,
                      disabled: s,
                      className: (0, n.A)(
                        F ? "flex-1 justify-center" : "shrink-0",
                        Y && "self-stretch py-2",
                        K,
                        "mode" === B && [
                          "relative z-10 h-full min-w-0 justify-center rounded-full border px-10 text-sm font-medium @max-lg/header-center-actions:px-2.5",
                          m.className,
                        ],
                        E,
                      ),
                      children:
                        "form" === B || Y
                          ? (0, a.jsx)("span", {
                              className: (0, n.A)({
                                "relative z-20": "form" === B,
                                "min-w-0 wrap-anywhere whitespace-normal": Y,
                              }),
                              children: r,
                            })
                          : r,
                    },
                    h =
                      null != p.to
                        ? (0, a.jsx)(o.z, { ...p, ...g, "aria-current": m.current }, l)
                        : (0, a.jsx)(o.$, { ...g, onClick: () => C?.(l), "aria-pressed": t }, l)
                  return c ? (0, a.jsx)(i.m, { content: c, children: h }, l) : h
                }),
                (S[46] = E),
                (S[47] = K),
                (S[48] = en),
                (S[49] = U),
                (S[50] = F),
                (S[51] = P),
                (S[52] = C),
                (S[53] = es),
                (S[54] = ei),
                (S[55] = ea),
                (S[56] = M),
                (S[57] = er),
                (S[58] = el),
                (S[59] = B),
                (S[60] = Y),
                (S[61] = e))
              : (e = S[61]),
              (k = V.map(e)),
              (S[29] = E),
              (S[30] = K),
              (S[31] = en),
              (S[32] = U),
              (S[33] = F),
              (S[34] = P),
              (S[35] = C),
              (S[36] = V),
              (S[37] = es),
              (S[38] = ei),
              (S[39] = ea),
              (S[40] = M),
              (S[41] = er),
              (S[42] = el),
              (S[43] = B),
              (S[44] = Y),
              (S[45] = k))
          } else k = S[45]
          return (
            S[62] !== g ||
            S[63] !== h ||
            S[64] !== f ||
            S[65] !== x ||
            S[66] !== b ||
            S[67] !== v ||
            S[68] !== y ||
            S[69] !== j ||
            S[70] !== k
              ? ((A = (0, a.jsxs)("div", {
                  ref: g,
                  className: h,
                  role: f,
                  "aria-label": x,
                  "aria-labelledby": b,
                  onWheel: v,
                  children: [y, j, k],
                })),
                (S[62] = g),
                (S[63] = h),
                (S[64] = f),
                (S[65] = x),
                (S[66] = b),
                (S[67] = v),
                (S[68] = y),
                (S[69] = j),
                (S[70] = k),
                (S[71] = A))
              : (A = S[71]),
            A
          )
        },
      },
    )
  },
  eP0O(e, t, s) {
    var a = s("niyd"),
      l = s("fo2r"),
      i = s("ndjw")
    function n(e) {
      let t,
        s = (0, a.c)(2)
      return (
        s[0] !== e ? ((t = null == e ? void 0 : { hostId: e }), (s[0] = e), (s[1] = t)) : (t = s[1]),
        (0, l._U)(i.d7, t)
      )
    }
    s.d(
      t,
      {},
      {
        A: n,
        m: function (e) {
          return n(e).data?.homeDirectory
        },
      },
    )
  },
  KMWy(e, t, s) {
    var a = s("meUz")
    let l = (0, s("Nwp9").m3)(a.xis, {}, { coerceStoredValue: (e) => a.kke.parse(e) })
    s.d(
      t,
      {},
      {
        Mb: function (e, t, s) {
          let l,
            i = e.map((e) => a.A47[e].feature),
            n = [
              ...new Set(["fullscreen", "encrypted-media", ...(t ?? []), ...i, ...(s ? ["local-network-access"] : [])]),
            ]
          return (
            (l =
              null != t || i.length > 0
                ? n.map((e) => `${e} *`).join("; ")
                : s
                  ? "encrypted-media *; local-network-access"
                  : "encrypted-media *"),
            { frameFeatures: n, iframeAllow: l }
          )
        },
        gy: function (e, t) {
          return (t ? a.qfz.options : a.rRf).filter((t) => e.permissions?.[t] != null)
        },
        p9: l,
      },
    )
  },
  gLzt(e, t, s) {
    s.d(t, { X: () => u })
    var a = s("alUj"),
      l = s("niyd"),
      i = s("JyQW"),
      n = s("AApV"),
      r = s("VsZQ"),
      o = s("Uokk"),
      d = s("zjpG"),
      c = s("guC6")
    function u(e) {
      let t,
        s,
        u,
        p,
        m,
        g,
        h,
        f,
        x,
        b,
        v = (0, l.c)(31),
        { startup: y, serverStatus: j, memoryKb: k, isHttp: A } = e,
        S = (0, r.A)(),
        w = (0, n.useId)()
      v[0] !== j || v[1] !== y?.tools
        ? ((t = null == j ? y?.tools : (0, c.k)(j)), (v[0] = j), (v[1] = y?.tools), (v[2] = t))
        : (t = v[2])
      let M = t,
        P = A || j?.httpOrigin != null ? void 0 : (k ?? y?.memoryKb),
        C = null == y ? "no" : "yes"
      ;(v[3] !== S || v[4] !== y
        ? ((s = null == y ? "" : S.formatDate(y.completedAtMs, { dateStyle: "medium" })),
          (v[3] = S),
          (v[4] = y),
          (v[5] = s))
        : (s = v[5]),
        v[6] !== C || v[7] !== s
          ? ((u = (0, a.jsx)(o.A, {
              id: "mcp.stats.details",
              defaultMessage:
                "{measured, select, yes {Startup was last measured on {date}. } other {}}Memory is the latest estimate for local processes Codex can identify. Tokens estimate the context needed for all listed tools. Codex may load tools on demand.",
              values: { measured: C, date: s },
            })),
            (v[6] = C),
            (v[7] = s),
            (v[8] = u))
          : (u = v[8]))
      let I = u
      return (
        v[9] !== S || v[10] !== y
          ? ((p = (0, a.jsx)("span", {
              children:
                null == y
                  ? (0, a.jsx)(o.A, { id: "mcp.stats.noStartup", defaultMessage: "No startup time yet" })
                  : (0, a.jsx)(o.A, {
                      id: "mcp.stats.startup",
                      defaultMessage: "{status, select, failed {Startup failed after {time}} other {{time} startup}}",
                      values: {
                        status: y.status,
                        time: S.formatNumber(y.durationMs < 1e3 ? y.durationMs : y.durationMs / 1e3, {
                          style: "unit",
                          unit: y.durationMs < 1e3 ? "millisecond" : "second",
                          unitDisplay: "narrow",
                          maximumFractionDigits: 1,
                        }),
                      },
                    }),
            })),
            (v[9] = S),
            (v[10] = y),
            (v[11] = p))
          : (p = v[11]),
        v[12] !== S || v[13] !== P
          ? ((m =
              null != P
                ? (0, a.jsxs)(a.Fragment, {
                    children: [
                      (0, a.jsx)(d.a, {}),
                      (0, a.jsx)("span", {
                        children: (0, a.jsx)(o.A, {
                          id: "mcp.stats.memory",
                          defaultMessage: "{size} memory",
                          values: {
                            size: (function (e, t, s = !1) {
                              let a = e,
                                l = "KiB",
                                i = 0
                              return (
                                e >= 1048576
                                  ? ((a = e / 1048576), (l = "GiB"), (i = 2 * !s))
                                  : e >= 1024 && ((a = e / 1024), (l = "MiB"), (i = 1)),
                                `${t?.formatNumber(a, { minimumFractionDigits: i, maximumFractionDigits: i }) ?? a.toFixed(i)} ${l}`
                              )
                            })(P, S),
                          },
                        }),
                      }),
                    ],
                  })
                : null),
            (v[12] = S),
            (v[13] = P),
            (v[14] = m))
          : (m = v[14]),
        v[15] === Symbol.for("react.memo_cache_sentinel") ? ((g = (0, a.jsx)(d.a, {})), (v[15] = g)) : (g = v[15]),
        v[16] !== S || v[17] !== M
          ? ((h = (0, a.jsx)("span", {
              children:
                null == M
                  ? (0, a.jsx)(o.A, { id: "mcp.stats.noTools", defaultMessage: "Tools unavailable" })
                  : (0, a.jsx)(o.A, {
                      id: "mcp.stats.tools",
                      defaultMessage:
                        "{count, plural, =0 {No tools} one {# tool (~{tokens} tokens)} other {# tools (~{tokens} tokens)}}",
                      values: { count: M.count, tokens: S.formatNumber(M.tokens, { notation: "compact" }) },
                    }),
            })),
            (v[16] = S),
            (v[17] = M),
            (v[18] = h))
          : (h = v[18]),
        v[19] !== I || v[20] !== w
          ? ((f = (0, a.jsx)("span", { hidden: !0, id: w, children: I })), (v[19] = I), (v[20] = w), (v[21] = f))
          : (f = v[21]),
        v[22] !== w || v[23] !== p || v[24] !== m || v[25] !== h || v[26] !== f
          ? ((x = (0, a.jsxs)("span", {
              tabIndex: 0,
              "aria-describedby": w,
              className: "inline-flex min-w-0 flex-wrap items-center gap-x-1 select-text",
              children: [p, m, g, h, f],
            })),
            (v[22] = w),
            (v[23] = p),
            (v[24] = m),
            (v[25] = h),
            (v[26] = f),
            (v[27] = x))
          : (x = v[27]),
        v[28] !== I || v[29] !== x
          ? ((b = (0, a.jsx)(i.m, { content: I, children: x })), (v[28] = I), (v[29] = x), (v[30] = b))
          : (b = v[30]),
        b
      )
    }
  },
  q2la(e, t, s) {
    var a = s("alUj"),
      l = s("niyd"),
      i = s("on57")
    s.d(
      t,
      {},
      {
        t: function (e) {
          let t,
            s,
            n = (0, l.c)(5),
            { children: r, className: o } = e
          return (
            n[0] !== o ? ((t = (0, i.A)("flex items-center gap-2", o)), (n[0] = o), (n[1] = t)) : (t = n[1]),
            n[2] !== r || n[3] !== t
              ? ((s = (0, a.jsx)("div", { className: t, children: r })), (n[2] = r), (n[3] = t), (n[4] = s))
              : (s = n[4]),
            s
          )
        },
      },
    )
  },
  IwfY(e, t, s) {
    var a = s("RqCy"),
      l = s("H5Qk"),
      i = s("Ong0"),
      n = s("HUHI"),
      r = s("pDRe"),
      o = s("OiCI"),
      d = s("SPnB"),
      c = s("OAko"),
      u = s("SGsN"),
      p = s("OWtl"),
      m = s("JzMC")
    let g = (0, l.zR)({ id: "browserPluginSettings.refreshActions", defaultMessage: "Refresh tools" }),
      h = (0, a.vU)(p.u, (e, { get: t }) => {
        let s = t(d.chatGptAuthenticatedAccountId$),
          a = t(d.chatGptAuthenticatedUserId$),
          l = null == e ? void 0 : (0, c.F7)(t(c.LI).data),
          n = (0, i.V)(l, s, a),
          o = null != e && null != n && e.ownerIds.includes(n)
        return {
          ...(0, r.ps)({ accountId: s, userId: a, accountOwnerId: n, appIds: o ? [e.appId] : [], enabled: o }),
          select: (t) =>
            t[0]?.accounts?.find((t) => t.ready && (e?.selectedLinkId == null || t.id === e.selectedLinkId))?.id,
        }
      })
    s.d(
      t,
      {},
      {
        Am: g,
        Eh: h,
        No: function (e, t = null) {
          return e?.connector_type !== "MCP" || "ONLY_ME" !== e.status
            ? null
            : { appId: e.id, ownerIds: e.owners.filter((e) => "USER" === e.type).map((e) => e.id), selectedLinkId: t }
        },
        V4: function (e, t, { accountId: s, userId: a }) {
          return {
            mutationFn: async (e) => {
              if (!s || !a) throw Error("Refreshing app tools requires an account and user")
              await (0, n.O3)(e, { accountId: s, userId: a })
            },
            onSuccess: async () => {
              ;(await (0, m.Zi)(e.queryClient),
                e.get(o.Sk) === s &&
                  e
                    .get(u.Id)
                    .success(
                      t.formatMessage({
                        id: "browserPluginSettings.toolsRefreshed",
                        defaultMessage: "Tools refreshed",
                      }),
                    ))
            },
          }
        },
      },
    )
  },
  rdAJ(e, t, s) {
    var a = s("alUj"),
      l = s("niyd"),
      i = s("kjzf"),
      n = s("fo2r"),
      r = s("Uokk"),
      o = s("H5Qk"),
      d = s("OXR4"),
      c = s("MrQ5"),
      u = s("SGsN"),
      p = s("KMWy"),
      m = s("GaA7"),
      g = s("OWtl"),
      h = s("PEAD"),
      f = s("BSnr"),
      x = s("AWNZ"),
      b = s("QyE3"),
      v = s("ZEx5")
    let y = (0, n.i1)(g.u, ({ servers: e, plugin: t }, { get: s }) => {
        let a = s(p.p9),
          l = new Map(e.map(({ identity: e, name: t }) => [(0, i.EN)([e]), t]))
        if (null != t)
          for (let e of Object.values(a))
            for (let { identity: s, pluginIds: a } of e.owners)
              "hostId" in s && s.hostId === t.hostId && a.includes(t.pluginId) && l.set((0, i.EN)([s]), s.serverName)
        return Object.entries(a).flatMap(([e, t]) => {
          let s = t.owners.filter(({ identity: e }) => l.has((0, i.EN)([e])))
          return 0 === s.length
            ? []
            : [
                {
                  key: e,
                  partition: t.partition,
                  origin: t.origin,
                  names: new Set(
                    s.flatMap(({ identity: e }) => {
                      let t = l.get((0, i.EN)([e]))
                      return null == t ? [] : [t]
                    }),
                  ),
                  permissions: t.permissions,
                },
              ]
        })
      }),
      j = (0, n.vU)(g.u, (e) => ({
        queryKey: ["mcp-app-permission", e.origin, e.partition, e.permission],
        queryFn: async () => {
          if (m.appServices?.mcpAppSandbox == null) throw Error("App permissions are unavailable")
          return m.appServices.mcpAppSandbox.getPermissionSetting(e)
        },
        staleTime: 0,
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        retry: !1,
      })),
      k = (0, n.c4)(g.u, (e, { scope: t }) => ({
        mutationFn: async (s) => {
          if (m.appServices?.mcpAppSandbox == null) throw Error("App permissions are unavailable")
          let a = t.query.snapshot(j, e)
          await a.cancel()
          let l = await m.appServices.mcpAppSandbox.setPermissionSetting({ ...e, setting: s })
          ;(await a.cancel(), a.setData(l))
        },
        onError: () => {
          t.get(u.Id).danger(
            (0, a.jsx)(r.A, {
              id: "mcpApp.permissions.settings.saveFailed",
              defaultMessage: "Couldn't save this permission",
            }),
            { errorAnalytics: { toastId: "mcpApp.permissions.settings.saveFailed" } },
          )
        },
        retry: !1,
      }))
    function A(e) {
      let t,
        s,
        i,
        o = (0, l.c)(7),
        c = (0, n._U)(y, e)
      if (0 === c.length) return null
      if (
        (o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(r.A, { id: "mcpApp.permissions.settings.title", defaultMessage: "Device access" })),
            (o[0] = t))
          : (t = o[0]),
        o[1] !== c)
      ) {
        let e
        ;(o[3] !== c.length
          ? ((e = (e) => {
              let { key: t, partition: s, origin: l, names: i, permissions: n } = e
              return (0, a.jsxs)(
                f.X,
                {
                  children: [
                    c.length > 1 &&
                      (0, a.jsx)(f.X.Header, { title: (0, a.jsx)("h3", { children: [...i].join(", ") || l }) }),
                    (0, a.jsx)(v.t, {
                      children: n.map((e) =>
                        (0, a.jsx)(
                          S,
                          {
                            request: { partition: s, origin: l, permission: e },
                            showOrigin: c.length > 1 || i.size > 1,
                          },
                          e,
                        ),
                      ),
                    }),
                  ],
                },
                t,
              )
            }),
            (o[3] = c.length),
            (o[4] = e))
          : (e = o[4]),
          (s = c.map(e)),
          (o[1] = c),
          (o[2] = s))
      } else s = o[2]
      return (o[5] !== s ? ((i = (0, a.jsx)(d.J, { title: t, children: s })), (o[5] = s), (o[6] = i)) : (i = o[6]), i)
    }
    function S(e) {
      let t,
        s,
        i,
        o,
        d,
        u = (0, l.c)(19),
        { request: p, showOrigin: m } = e,
        { data: g, isError: f, isPending: v } = (0, n._U)(j, p),
        { mutate: y, isPending: A } = (0, n._U)(k, p),
        S = f ? void 0 : g
      u[0] !== S?.setting
        ? ((t = w.unavailable),
          S?.setting === "allow"
            ? (t = w.allow)
            : S?.setting === "block"
              ? (t = w.block)
              : S?.setting === "ask" && (t = w.ask),
          (u[0] = S?.setting),
          (u[1] = t))
        : (t = u[1])
      let M = null != S && "preference" !== S.source && "default" !== S.source,
        P = h.nk[p.permission]
      return (
        u[2] !== P ? ((s = (0, a.jsx)(r.A, { ...P })), (u[2] = P), (u[3] = s)) : (s = u[3]),
        u[4] !== M || u[5] !== p.origin || u[6] !== m
          ? ((i =
              (m || M) &&
              (0, a.jsxs)(a.Fragment, {
                children: [
                  m && (0, a.jsx)("div", { children: p.origin }),
                  M &&
                    (0, a.jsx)("div", {
                      children: (0, a.jsx)(r.A, {
                        id: "mcpApp.permissions.settings.managed",
                        defaultMessage: "Managed by your browser or organization",
                      }),
                    }),
                ],
              })),
            (u[4] = M),
            (u[5] = p.origin),
            (u[6] = m),
            (u[7] = i))
          : (i = u[7]),
        u[8] !== S || u[9] !== v || u[10] !== A || u[11] !== M || u[12] !== y || u[13] !== t
          ? ((o = (e) =>
              (0, a.jsxs)(c.Ab, {
                matchTriggerWidth: !0,
                triggerButton: (0, a.jsx)(b.vg, {
                  ...e,
                  disabled: v || A || M || null == S,
                  "aria-busy": v || A,
                  children: (0, a.jsx)(r.A, { ...(v ? w.loading : t) }),
                }),
                children: [
                  (0, a.jsx)(c.ms.Item, { onSelect: () => y("allow"), children: (0, a.jsx)(r.A, { ...w.allow }) }),
                  (0, a.jsx)(c.ms.Item, { onSelect: () => y("block"), children: (0, a.jsx)(r.A, { ...w.block }) }),
                  (0, a.jsx)(c.ms.Item, { onSelect: () => y("default"), children: (0, a.jsx)(r.A, { ...w.reset }) }),
                ],
              })),
            (u[8] = S),
            (u[9] = v),
            (u[10] = A),
            (u[11] = M),
            (u[12] = y),
            (u[13] = t),
            (u[14] = o))
          : (o = u[14]),
        u[15] !== s || u[16] !== i || u[17] !== o
          ? ((d = (0, a.jsx)(x.ic, { label: s, description: i, control: o })),
            (u[15] = s),
            (u[16] = i),
            (u[17] = o),
            (u[18] = d))
          : (d = u[18]),
        d
      )
    }
    let w = (0, o.YK)({
      allow: { id: "mcpApp.permissions.allow", defaultMessage: "Allow" },
      block: { id: "mcpApp.permissions.block", defaultMessage: "Block" },
      ask: { id: "mcpApp.permissions.ask", defaultMessage: "Ask" },
      reset: { id: "mcpApp.permissions.reset", defaultMessage: "Reset" },
      loading: { id: "mcpApp.permissions.loading", defaultMessage: "Loading\u2026" },
      unavailable: { id: "mcpApp.permissions.unavailable", defaultMessage: "Unavailable" },
    })
    s.d(
      t,
      {},
      {
        W: function (e) {
          let t,
            s = (0, l.c)(2)
          return (
            s[0] !== e
              ? ((t = (0, a.jsx)(a.Fragment, { children: (0, a.jsx)(A, { ...e }) })), (s[0] = e), (s[1] = t))
              : (t = s[1]),
            t
          )
        },
      },
    )
  },
  PEAD(e, t, s) {
    var a = s("meUz"),
      l = s("H5Qk")
    let i = (0, l.YK)({
        camera: { id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.camera", defaultMessage: "Camera" },
        microphone: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.microphone",
          defaultMessage: "Microphone",
        },
        geolocation: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.location",
          defaultMessage: "Location",
        },
        clipboardWrite: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.clipboard",
          defaultMessage: "Clipboard",
        },
        localNetwork: { id: "mcpApp.permissions.localNetwork", defaultMessage: "Local network" },
        loopbackNetwork: { id: "mcpApp.permissions.loopbackNetwork", defaultMessage: "Apps on device" },
      }),
      n = (0, l.YK)({
        camera: i.camera,
        microphone: i.microphone,
        location: i.geolocation,
        clipboard: i.clipboardWrite,
        localNetwork: i.localNetwork,
        loopbackNetwork: i.loopbackNetwork,
        ads: { id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.ads", defaultMessage: "Intrusive ads" },
        automaticDownloads: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.automaticDownloads",
          defaultMessage: "Automatic downloads",
        },
        backgroundSync: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.backgroundSync",
          defaultMessage: "Background sync",
        },
        cookies: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.cookies",
          defaultMessage: "Third-party cookies",
        },
        federatedIdentityApi: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.embeddedContent",
          defaultMessage: "Embedded content",
        },
        images: { id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.images", defaultMessage: "Images" },
        javascript: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.javascript",
          defaultMessage: "JavaScript",
        },
        notifications: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.notifications",
          defaultMessage: "Notifications",
        },
        popups: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.popups",
          defaultMessage: "Pop-ups and redirects",
        },
        handlers: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.handlers",
          defaultMessage: "Protocol handlers",
        },
        protectedContent: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.protectedContent",
          defaultMessage: "Protected content IDs",
        },
        sound: { id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.sound", defaultMessage: "Sound" },
        usbDevices: {
          id: "settings.browserUse.browserSettings.breadcrumb.siteSettings.usbDevices",
          defaultMessage: "USB devices",
        },
      })
    s.d(
      t,
      {},
      {
        V6: function () {
          return Object.entries(n).map(([e, t]) => ({
            section: "browser-use",
            id: `browser-site-${e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`)}`,
            path: `${a.zJM}/${e}`,
            title: t,
          }))
        },
        YJ: function (e) {
          let t = e
          return (
            "geolocation" === e ? (t = "location") : "embeddedContent" === e && (t = "federatedIdentityApi"),
            Object.entries(n).find(([e]) => e === t)?.[1] ?? null
          )
        },
        nk: i,
      },
    )
  },
  ZL1D(e, t, s) {
    var a = s("mBJV"),
      l = s("ASxG"),
      i = s("yGJW")
    a.crf.CHATGPT_SECURITY_RECOMMENDATION_SURFACE_SECURITY_SETTINGS
    let n = l.Ikc({
        recommendationId: l.k5n(["add_passkey", "add_sms_backup", "add_email", "review_sessions"]),
        decisionId: l.YjP().optional(),
        policyVersion: l.YjP().optional(),
        presentationId: l.uRe(),
        actionAttemptId: l.uRe(),
        position: l.aig().int().positive(),
        surface: l.k5n(a.crf),
      }),
      r = {
        add_passkey: "CHATGPT_SECURITY_RECOMMENDATION_TYPE_ADD_PASSKEY",
        add_sms_backup: "CHATGPT_SECURITY_RECOMMENDATION_TYPE_ADD_SMS_BACKUP",
        add_email: "CHATGPT_SECURITY_RECOMMENDATION_TYPE_ADD_EMAIL",
        review_sessions: "CHATGPT_SECURITY_RECOMMENDATION_TYPE_REVIEW_SESSIONS",
      }
    s.d(
      t,
      {},
      {
        Ce: n,
        fY: function (e, t, s) {
          if (t && s)
            try {
              ;(0, i.yy)(e, a.vKV, {
                stage: "CHATGPT_SECURITY_RECOMMENDATION_STAGE_ACTION_STARTED",
                actionAttemptId: t,
                mfaRequestId: s,
              })
            } catch {}
        },
        gM: function (e, t) {
          if (t) {
            var s = t.actionAttemptId
            try {
              ;(0, i.yy)(e, a.vKV, {
                decisionId: t.decisionId,
                policyVersion: t.policyVersion,
                presentationId: t.presentationId,
                actionAttemptId: s,
                recommendationType: r[t.recommendationId],
                stage: "CHATGPT_SECURITY_RECOMMENDATION_STAGE_ACTION_COMPLETED",
                surface: t.surface,
                position: t.position,
              })
            } catch {}
          }
        },
      },
    )
  },
  ZJfA(e, t, s) {
    var a = s("H5Qk")
    let l = {
      section: "mcp-settings",
      id: "mcp-server-manager",
      title: (0, s("Y6nA").G)("mcp-settings"),
      description: (0, a.zR)({
        id: "settings.section.mcp-settings.subtitle",
        defaultMessage: "Connect external tools and data sources",
      }),
    }
    s.d(t, {}, { $: l })
  },
  bXA4(e, t, s) {
    var a = s("fo2r"),
      l = s("H5Qk"),
      i = s("rO8L"),
      n = s("Gg2s"),
      r = s("OWtl")
    s("G5p6")
    let o = {
        section: "plugins-settings",
        id: "browse-plugin-directory",
        title: (0, l.zR)({
          id: "settings.section.plugins-settings.browseDirectory",
          defaultMessage: "Browse directory",
        }),
      },
      d = {
        section: "skills-settings",
        id: "create-skill",
        title: (0, l.zR)({ id: "skills.page.createSkill", defaultMessage: "New skill" }),
      },
      c = (0, a.un)(r.u, ({ get: e }) => {
        let t = e(n.u9, "local", { enabled: !1 }).data
        return null == t || (0, i.W)(t) ? [] : [d]
      })
    s.d(t, {}, { AI: c, Am: d, k1: o })
  },
  ZS3G(e, t, s) {
    s.d(t, { PluginsSettings: () => t5 })
    var a = s("alUj"),
      l = s("niyd"),
      i = s("iRMi"),
      n = s("fo2r"),
      r = s("AApV"),
      o = s("Uokk"),
      d = s("To5n"),
      c = s("fzBE"),
      u = s("ygO2"),
      p = s("Ot7V"),
      m = s("Bbed"),
      g = s("QSWi"),
      h = s("JZ8t"),
      f = s("bXA4"),
      x = s("pO0d"),
      b = s("kfGJ"),
      v = s("RqCy"),
      y = s("V6y6"),
      j = s("VsZQ"),
      k = s("Xjxo"),
      A = s("IBgA"),
      S = s("oxjR"),
      w = s("HUHI"),
      M = s("yxN2"),
      P = s("usf5"),
      C = s("YWcr"),
      I = s("rS3J"),
      _ = s("FrrB"),
      E = s("BB37"),
      N = s("okCa"),
      L = s("EShr"),
      R = s("SGsN"),
      T = s("GKsW"),
      D = s("IIEq"),
      U = s("jWaO"),
      O = s("eP0O"),
      H = s("yrds"),
      z = s("rO8L"),
      V = s("ibLK"),
      F = s("Vyeu"),
      Y = s("T1PX"),
      B = s("Q8aV"),
      W = s("tO3J"),
      $ = s("jEyg"),
      G = s("tlx5"),
      Q = s("IVVU"),
      K = s("dqiw"),
      q = s("YjEp"),
      Z = s("Epxj"),
      J = s("Buqh"),
      X = s("ueue"),
      ee = s("gBBC"),
      et = s("B81s"),
      es = s("OWtl"),
      ea = s("ndjw"),
      el = s("IwfY"),
      ei = s("jxU8"),
      en = s("ecE5"),
      er = s("JyQW"),
      eo = s("PQcP"),
      ed = s("kCYE"),
      ec = s("nGRg"),
      eu = s("KUdL"),
      ep = s.n(eu),
      em = s("nuXe"),
      eg = s.n(em),
      eh = s("meUz"),
      ef = s("Dgwo"),
      ex = s("U9LK"),
      eb = s("Biv6"),
      ev = s("V5rl"),
      ey = s("ILNy"),
      ej = s("MrQ5"),
      ek = s("HOLv"),
      eA = s("F0xz"),
      eS = s("gLzt"),
      ew = s("TL6G"),
      eM = s("MOG5"),
      eP = s("GaA7"),
      eC = s("q2la"),
      eI = s("SZCv"),
      e_ = s.n(eI)
    function eE(e) {
      return { ...e, stdio: { ...e.stdio, envVars: eN(e.stdio.envVars) } }
    }
    function eN(e) {
      return e.map((e) => e.trim()).filter((e) => e.length > 0)
    }
    function eL(e, t) {
      let s = e.base
      if ("streamable_http" === e.transportType) {
        let a = eT(e.http.httpHeaders, "http_headers", t?.httpHeaders),
          l = eT(e.http.envHttpHeaders, "env_http_headers", t?.envHttpHeaders)
        return {
          config: {
            ...s,
            url: e.http.url,
            auth: e.http.auth,
            oauth: e.http.oauth,
            scopes: e.http.scopes,
            oauth_resource: e.http.oauthResource,
            bearer_token_env_var: e.http.bearerTokenEnvVar.trim().length > 0 ? e.http.bearerTokenEnvVar.trim() : void 0,
            http_headers: a.record,
            env_http_headers: l.record,
          },
          duplicateKey: a.duplicateKey ?? l.duplicateKey,
        }
      }
      let a = eT(e.stdio.env, "env"),
        l = eN(e.stdio.envVars),
        i = e.stdio.args
      return {
        config: {
          ...s,
          command: e.stdio.command,
          args: i.length > 0 ? i : void 0,
          env: a.record,
          env_vars: l.length > 0 ? l : void 0,
          cwd: e.stdio.cwd.length > 0 ? e.stdio.cwd : void 0,
        },
        duplicateKey: a.duplicateKey,
      }
    }
    function eR(e) {
      let t = Object.entries(e)
      return 0 === t.length ? [{ key: "", value: "" }] : t.map(([e, t]) => ({ key: e, value: t }))
    }
    function eT(e, t, s) {
      let a,
        l = new Map(),
        i = new Set()
      return (
        e.forEach(({ key: e, value: s }, n) => {
          let r = "env" === t ? e : e.trim(),
            o = "env_http_headers" === t ? s.trim() : s
          if (0 === r.length || ("env_http_headers" === t && 0 === o.length)) return
          let d = "env" === t ? r : r.toLowerCase()
          ;(null == a && i.has(d) && (a = { field: t, index: n, key: r }), i.add(d), l.set(r, o))
        }),
        { record: l.size > 0 ? Object.fromEntries(l) : void 0, duplicateKey: e_()(e, s) ? void 0 : a }
      )
    }
    function eD(e, t) {
      let s = e
          .trim()
          .replace(/\s+/gu, "_")
          .replace(/[^a-zA-Z0-9-_]+/gu, "-")
          .replace(/-+/gu, "-"),
        a = s.length > 0 ? s.toLowerCase() : "custom-server"
      if (!t.includes(a)) return a
      let l = 2,
        i = `${a}-${l}`
      for (; t.includes(i);) ((l += 1), (i = `${a}-${l}`))
      return i
    }
    var eU = s("H5Qk")
    let eO = (0, eU.YK)({
      servers: { id: "settings.mcp.myServers", defaultMessage: "Servers" },
      noMatches: { id: "skills.appsPage.empty.mcps", defaultMessage: "No MCP servers found" },
      noServers: { id: "settings.mcp.empty", defaultMessage: "No MCP servers connected" },
      fromPlugins: { id: "settings.mcp.fromPlugins", defaultMessage: "From plugins" },
      autoShort: { id: "settings.mcp.server.clientRegistration.autoShort", defaultMessage: "Auto" },
      cimdShort: { id: "settings.mcp.server.clientRegistration.cimdShort", defaultMessage: "CIMD" },
      dcrShort: { id: "settings.mcp.server.clientRegistration.dcrShort", defaultMessage: "DCR" },
      auto: { id: "settings.mcp.server.clientRegistration.auto", defaultMessage: "Automatic" },
      cimd: { id: "settings.mcp.server.clientRegistration.cimd", defaultMessage: "Client ID metadata document (CIMD)" },
      dcr: { id: "settings.mcp.server.clientRegistration.dcr", defaultMessage: "Dynamic client registration (DCR)" },
      starting: { id: "settings.mcp.server.authenticationStarting", defaultMessage: "Starting\u2026" },
      authenticate: { id: "settings.mcp.server.login", defaultMessage: "Authenticate" },
      restartApp: { id: "settings.mcp.restartApp", defaultMessage: "Restart" },
      restartExtension: { id: "settings.mcp.restartExtension", defaultMessage: "Restart extension" },
      serverSettings: { id: "settings.mcp.server.settings", defaultMessage: "Settings" },
      registrationLabel: {
        id: "settings.mcp.server.clientRegistration.label",
        defaultMessage:
          "OAuth client registration: {strategy, select, auto {Automatic} cimd {CIMD} dcr {DCR} other {Automatic}}",
      },
      enable: { id: "settings.mcp.server.enable", defaultMessage: "Enable" },
      apps: { id: "settings.mcp.apps.title", defaultMessage: "MCP Apps" },
      appData: { id: "settings.mcp.apps.data.label", defaultMessage: "App data" },
      appDataDescription: {
        id: "settings.mcp.apps.data.description",
        defaultMessage: "Clear site data and cache from all MCP apps",
      },
      clearAppData: { id: "settings.mcp.apps.clearData", defaultMessage: "Clear all app data" },
    })
    var eH = s("BSnr"),
      ez = s("AWNZ"),
      eV = s("ZEx5")
    function eF() {
      let e,
        t,
        s,
        i,
        d,
        c,
        p,
        m = (0, l.c)(12),
        g = (0, n.gh)(es.u),
        [h, f] = (0, r.useState)(!1),
        x = eP.appServices?.mcpAppSandbox
      if (null == x) return null
      m[0] !== h || m[1] !== g
        ? ((e = async () => {
            h ||
              (f(!0),
              await x
                .clearData()
                .then(() => {
                  g.get(R.Id).success(
                    (0, a.jsx)(o.A, {
                      id: "settings.mcp.apps.clearData.success",
                      defaultMessage: "MCP app data cleared",
                    }),
                  )
                })
                .catch(() => {
                  g.get(R.Id).danger(
                    (0, a.jsx)(o.A, {
                      id: "settings.mcp.apps.clearData.error",
                      defaultMessage: "Unable to clear MCP app data",
                    }),
                    { errorAnalytics: { toastId: "settings.mcp.apps.clearData.error" } },
                  )
                })
                .finally(() => {
                  f(!1)
                }))
          }),
          (m[0] = h),
          (m[1] = g),
          (m[2] = e))
        : (e = m[2])
      let b = e
      return (
        m[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(eH.X.Header, { title: (0, a.jsx)(o.A, { ...eO.apps }) })), (m[3] = t))
          : (t = m[3]),
        m[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, a.jsx)(o.A, { ...eO.appData })),
            (i = (0, a.jsx)(o.A, { ...eO.appDataDescription })),
            (m[4] = s),
            (m[5] = i))
          : ((s = m[4]), (i = m[5])),
        m[6] !== b ? ((d = () => void b()), (m[6] = b), (m[7] = d)) : (d = m[7]),
        m[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, a.jsx)(o.A, { ...eO.clearAppData })), (m[8] = c))
          : (c = m[8]),
        m[9] !== h || m[10] !== d
          ? ((p = (0, a.jsxs)(eH.X, {
              children: [
                t,
                (0, a.jsx)(eH.X.Content, {
                  children: (0, a.jsx)(eV.t, {
                    children: (0, a.jsx)(ez.ic, {
                      label: s,
                      description: i,
                      control: (0, a.jsx)(u.$, {
                        color: "secondary",
                        loading: h,
                        onClick: d,
                        size: "toolbar",
                        children: c,
                      }),
                    }),
                  }),
                }),
              ],
            })),
            (m[9] = h),
            (m[10] = d),
            (m[11] = p))
          : (p = m[11]),
        p
      )
    }
    var eY = s("rQOT"),
      eB = s("D8DZ"),
      eW = s("aTcy"),
      e$ = s("P5dP"),
      eG = s("aQvR"),
      eQ = s("zOE4"),
      eK = s("rdAJ"),
      eq = s("UxN3"),
      eZ = s("zLIa"),
      eJ = s("X0zP"),
      eX = s("ze5Q")
    function e0(e) {
      let t,
        s,
        i,
        n,
        o,
        d,
        c,
        p,
        m,
        g,
        h = (0, l.c)(33),
        f = e.inputType === e$.uY.String,
        x = e.inputType === e$.uY.Array,
        b = e.inputType === e$.uY.Record,
        v = b ? e.keyError : void 0,
        y = (0, r.useId)(),
        k = (0, j.A)()
      h[0] !== k
        ? ((t = k.formatMessage({ id: "settings.editRow.headerPlaceholder", defaultMessage: "Key" })),
          (h[0] = k),
          (h[1] = t))
        : (t = h[1])
      let A = t
      h[2] !== k
        ? ((s = k.formatMessage({ id: "settings.editRow.valuePlaceholder", defaultMessage: "Value" })),
          (h[2] = k),
          (h[3] = s))
        : (s = h[3])
      let S = s
      h[4] !== k
        ? ((i = k.formatMessage({ id: "settings.editRow.removeEntry", defaultMessage: "Remove entry" })),
          (h[4] = k),
          (h[5] = i))
        : (i = h[5])
      let w = i
      if (h[6] !== A || h[7] !== e.inputType || h[8] !== e.placeHolderValue || h[9] !== S) {
        if (((n = A), (o = S), e.inputType === e$.uY.Record)) {
          let [t] = e.placeHolderValue
          ;((n = t?.key ?? A), (o = t?.value ?? S))
        }
        ;((h[6] = A), (h[7] = e.inputType), (h[8] = e.placeHolderValue), (h[9] = S), (h[10] = n), (h[11] = o))
      } else ((n = h[10]), (o = h[11]))
      e: {
        let t
        if (!x) {
          let e
          ;(h[12] === Symbol.for("react.memo_cache_sentinel") ? ((e = []), (h[12] = e)) : (e = h[12]), (d = e))
          break e
        }
        if (e.value.length > 0) {
          d = e.value
          break e
        }
        ;(h[13] === Symbol.for("react.memo_cache_sentinel") ? ((t = [""]), (h[13] = t)) : (t = h[13]), (d = t))
      }
      let M = d
      t: {
        let t
        if (!b) {
          let e
          ;(h[14] === Symbol.for("react.memo_cache_sentinel") ? ((e = []), (h[14] = e)) : (e = h[14]), (c = e))
          break t
        }
        if (e.value.length > 0) {
          c = e.value
          break t
        }
        ;(h[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = [{ key: "", value: "" }]), (h[15] = t))
          : (t = h[15]),
          (c = t))
      }
      let P = c,
        C = x ? M : P
      h[16] !== x ||
      h[17] !== f ||
      h[18] !== v ||
      h[19] !== y ||
      h[20] !== M ||
      h[21] !== e ||
      h[22] !== P ||
      h[23] !== n ||
      h[24] !== o ||
      h[25] !== w ||
      h[26] !== C
        ? ((p = f
            ? (0, a.jsx)(eZ.pd, {
                "aria-label": e.inputAriaLabel,
                disabled: e.disabled,
                value: e.value,
                placeholder: e.placeHolderValue,
                onChange: (t) => e.onEdit(t.target.value),
              })
            : (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsx)("div", {
                    className: "flex flex-col gap-2",
                    children: C.map((t, s) =>
                      (0, a.jsxs)(
                        "div",
                        {
                          className: x ? "flex items-center gap-2" : "grid grid-cols-[1fr_1fr_auto] items-center gap-2",
                          children: [
                            !x &&
                              (0, a.jsx)(eZ.pd, {
                                "aria-label": e.inputAriaLabel,
                                "aria-invalid": v?.index === s || void 0,
                                "aria-describedby": v?.index === s ? y : void 0,
                                disabled: e.disabled,
                                placeholder: n,
                                value: P[s].key,
                                onChange: (t) => e.onEdit(P.with(s, { ...P[s], key: t.target.value })),
                              }),
                            (0, a.jsx)(eZ.pd, {
                              "aria-label": e.inputAriaLabel,
                              disabled: e.disabled,
                              value: x ? M[s] : P[s].value,
                              placeholder: x ? (e.placeHolderValue[s] ?? e.placeHolderValue[0] ?? "") : o,
                              onChange: (t) => {
                                let a = t.target.value
                                x ? e.onEdit(M.with(s, a)) : e.onEdit(P.with(s, { ...P[s], value: a }))
                              },
                            }),
                            (0, a.jsx)(u.$, {
                              color: "ghost",
                              size: "icon",
                              disabled: e.disabled || 0 === e.value.length,
                              "aria-label": w,
                              onClick: () => {
                                x ? e.onEdit(M.toSpliced(s, 1)) : e.onEdit(P.toSpliced(s, 1))
                              },
                              children: (0, a.jsx)(eq.bF, {
                                "aria-hidden": !1,
                                asset16: eB.c,
                                legacyIcon: eX.A,
                                legacyClassName: "icon-2xs",
                              }),
                            }),
                            v?.index === s
                              ? (0, a.jsx)("p", {
                                  id: y,
                                  role: "alert",
                                  className: "col-span-full text-sm text-danger",
                                  children: v.message,
                                })
                              : null,
                          ],
                        },
                        `${x ? "list" : "record"}-${s}`,
                      ),
                    ),
                  }),
                  (0, a.jsxs)(u.$, {
                    color: "secondary",
                    radius: "small",
                    size: "toolbar",
                    className: "justify-center border border-dashed text-text-secondary/90",
                    disabled: e.disabled,
                    onClick: () => {
                      x ? e.onEdit([...e.value, ""]) : e.onEdit([...P, { key: "", value: "" }])
                    },
                    children: [
                      (0, a.jsx)(eq.bF, {
                        "aria-hidden": !1,
                        legacyIcon: eJ.A,
                        asset16: ec.f,
                        legacyClassName: "icon-2xs",
                      }),
                      e.addLabel ? e.addLabel : null,
                    ],
                  }),
                ],
              })),
          (h[16] = x),
          (h[17] = f),
          (h[18] = v),
          (h[19] = y),
          (h[20] = M),
          (h[21] = e),
          (h[22] = P),
          (h[23] = n),
          (h[24] = o),
          (h[25] = w),
          (h[26] = C),
          (h[27] = p))
        : (p = h[27])
      let I = p
      return (
        h[28] !== e.title
          ? ((m = (0, a.jsx)("p", { className: "text-sm font-medium text-default", children: e.title })),
            (h[28] = e.title),
            (h[29] = m))
          : (m = h[29]),
        h[30] !== I || h[31] !== m
          ? ((g = (0, a.jsxs)("div", {
              className: "flex flex-col gap-2 px-[var(--settings-row-padding-inline,--spacing(4))] py-3",
              children: [m, I],
            })),
            (h[30] = I),
            (h[31] = m),
            (h[32] = g))
          : (g = h[32]),
        g
      )
    }
    var e1 = s("SOLA")
    function e2(e) {
      var t
      let s,
        i,
        n,
        d,
        p,
        m,
        g,
        h,
        f,
        x,
        b,
        v,
        y,
        k,
        A,
        S,
        w,
        M,
        P,
        C,
        I,
        _,
        E,
        N,
        R = (0, l.c)(75),
        {
          config: T,
          initialKey: D,
          onSave: U,
          onCancel: O,
          onUninstall: H,
          embedded: z,
          serverIdentity: V,
          readOnly: F,
        } = e,
        Y = void 0 !== z && z,
        B = void 0 !== F && F
      if (R[0] !== T || R[1] !== D) {
        let e
        ;((e = "command" in T ? "stdio" : "streamable_http"),
          (s = {
            base: {
              enabled: T.enabled ?? void 0,
              required: T.required,
              startup_timeout_sec: T.startup_timeout_sec ?? void 0,
              startup_timeout_ms: T.startup_timeout_ms ?? void 0,
              tool_timeout_sec: T.tool_timeout_sec ?? void 0,
              enabled_tools: T.enabled_tools ?? void 0,
              disabled_tools: T.disabled_tools ?? void 0,
            },
            label: D ?? T.name ?? "",
            transportType: e,
            stdio: {
              command: "command" in T ? T.command : "",
              args: "command" in T && T.args && T.args.length > 0 ? T.args : [],
              env: "command" in T && T.env ? eR(T.env) : [],
              envVars: "command" in T && T.env_vars && T.env_vars.length > 0 ? T.env_vars : [],
              cwd: "command" in T && T.cwd ? T.cwd : "",
            },
            http: {
              url: "url" in T ? T.url : "",
              auth: "url" in T ? T.auth : void 0,
              oauth: "url" in T ? T.oauth : void 0,
              scopes: "url" in T ? T.scopes : void 0,
              oauthResource: "url" in T ? T.oauth_resource : void 0,
              bearerTokenEnvVar: "url" in T && T.bearer_token_env_var ? T.bearer_token_env_var : "",
              httpHeaders: "url" in T && T.http_headers ? eR(T.http_headers) : [],
              envHttpHeaders: "url" in T && T.env_http_headers ? eR(T.env_http_headers) : [],
            },
          }),
          (R[0] = T),
          (R[1] = D),
          (R[2] = s))
      } else s = R[2]
      let W = s,
        [$, G] = (0, r.useState)(W),
        [Q, K] = (0, r.useState)(!1),
        [q, Z] = (0, r.useState)(null),
        J = (0, j.A)()
      R[3] !== $.label ? ((i = $.label.trim()), (R[3] = $.label), (R[4] = i)) : (i = R[4])
      let X = i,
        { config: ee, duplicateKey: et } = eL($, null == D ? void 0 : W.http)
      R[5] !== $ || R[6] !== W ? ((n = !e_()(eE(W), eE($))), (R[5] = $), (R[6] = W), (R[7] = n)) : (n = R[7])
      let es = n,
        ea = (0, r.useId)(),
        el = (0, r.useContext)(c.X)
      ;((0, e1.iv)(ea, es),
        R[8] !== $.http || R[9] !== $.stdio || R[10] !== $.transportType
          ? ((d =
              "streamable_http" === $.transportType
                ? 0 === $.http.url.trim().length
                : 0 === $.stdio.command.trim().length),
            (R[8] = $.http),
            (R[9] = $.stdio),
            (R[10] = $.transportType),
            (R[11] = d))
          : (d = R[11]))
      let en = d,
        er = X.length > 0 && !en && es && !Q && null == et
      R[12] !== J
        ? ((p = (e, t) => {
            ;(Z(null),
              K(!0),
              (async () => {
                try {
                  await t()
                } catch (t) {
                  var s
                  Z(
                    ((s =
                      "save" === e
                        ? J.formatMessage({
                            id: "settings.mcp.detail.saveError",
                            defaultMessage: "Could not save MCP server",
                          })
                        : J.formatMessage({
                            id: "settings.mcp.detail.uninstallError",
                            defaultMessage: "Could not uninstall MCP server",
                          })),
                    t instanceof Error && t.message.trim().length > 0 ? t.message : s),
                  )
                }
              })().finally(() => K(!1)))
          }),
          (R[12] = J),
          (R[13] = p))
        : (p = R[13])
      let eo = p,
        ed = () => {
          er &&
            eo("save", () => {
              let e, t, s
              return U(
                ee,
                $.label,
                ((e = new Map(Object.entries(eL(W).config))),
                (t = new Map(Object.entries(ee))),
                (s = new Set(
                  [...new Set([...e.keys(), ...t.keys()])].filter((s) => !t.has(s) || !e_()(e.get(s), t.get(s))),
                )),
                e_()(W.stdio.env, $.stdio.env) || s.add("env"),
                e_()(W.http.httpHeaders, $.http.httpHeaders) || s.add("http_headers"),
                e_()(W.http.envHttpHeaders, $.http.envHttpHeaders) || s.add("env_http_headers"),
                [...s]),
              )
            })
        }
      R[14] !== T.name ? ((m = T.name && T.name.trim().length > 0), (R[14] = T.name), (R[15] = m)) : (m = R[15])
      let ec = m
      R[16] !== T.name || R[17] !== ec
        ? ((g = ec
            ? (0, a.jsx)(o.A, {
                id: "settings.mcp.detail.titleExisting",
                defaultMessage: "Update {name} MCP",
                values: {
                  name: (t = T.name)
                    ? 0 === t.trim().length
                      ? t
                      : t === t.toLowerCase()
                        ? `${t[0]?.toUpperCase() ?? ""}${t.slice(1)}`
                        : t
                    : "",
                },
              })
            : (0, a.jsx)(o.A, { id: "settings.mcp.detail.titleNew", defaultMessage: "Connect to a custom MCP" })),
          (R[16] = T.name),
          (R[17] = ec),
          (R[18] = g))
        : (g = R[18])
      let eu = g,
        ep =
          null == et
            ? void 0
            : {
                index: et.index,
                message: J.formatMessage(
                  {
                    id: "settings.mcp.detail.duplicateKey",
                    defaultMessage: "Rename or remove the duplicate key \u201C{key}\u201D",
                  },
                  { key: et.key },
                ),
              },
        em = (e) => (et?.field === e ? ep : void 0),
        eg = ei.P
      ;(R[19] !== O || R[20] !== el ? ((h = () => el(O)), (R[19] = O), (R[20] = el), (R[21] = h)) : (h = R[21]),
        R[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, a.jsx)(ek.I, { "aria-hidden": !1, asset: eY.z })),
            (x = (0, a.jsx)(o.A, { id: "settings.mcp.detail.back", defaultMessage: "Back" })),
            (R[22] = f),
            (R[23] = x))
          : ((f = R[22]), (x = R[23])),
        R[24] !== h
          ? ((b = (0, a.jsxs)(u.$, { color: "ghost", size: "toolbar", onClick: h, children: [f, x] })),
            (R[24] = h),
            (R[25] = b))
          : (b = R[25]),
        R[26] !== J || R[27] !== ec
          ? ((v = ec
              ? null
              : (0, a.jsxs)("a", {
                  className: "inline-flex items-center gap-1 text-sm text-secondary hover:text-default",
                  href: eW.bt,
                  target: "_blank",
                  rel: "noreferrer",
                  onClick: e3,
                  "aria-label": J.formatMessage({
                    id: "settings.mcp.detail.docs",
                    defaultMessage: "Open MCP documentation",
                  }),
                  children: [
                    (0, a.jsx)(o.A, { id: "settings.mcp.detail.docs.link", defaultMessage: "Docs" }),
                    (0, a.jsx)(eG.g, { size: 12, href: eW.bt }),
                  ],
                })),
            (R[26] = J),
            (R[27] = ec),
            (R[28] = v))
          : (v = R[28]),
        R[29] !== $.label || R[30] !== Q || R[31] !== H || R[32] !== B || R[33] !== eo
          ? ((y =
              !B && H && $.label.trim().length > 0
                ? (0, a.jsxs)(u.$, {
                    color: "danger",
                    size: "toolbar",
                    disabled: Q,
                    onClick: () => {
                      eo("uninstall", () => H($.label))
                    },
                    children: [
                      (0, a.jsx)(ek.I, { "aria-hidden": !1, asset: eB.c }),
                      (0, a.jsx)(o.A, { id: "settings.mcp.detail.uninstall", defaultMessage: "Uninstall" }),
                    ],
                  })
                : null),
            (R[29] = $.label),
            (R[30] = Q),
            (R[31] = H),
            (R[32] = B),
            (R[33] = eo),
            (R[34] = y))
          : (y = R[34]),
        R[35] !== Q
          ? ((k = Q ? (0, a.jsx)(eQ.LoadingPage, { overlay: !0 }) : null), (R[35] = Q), (R[36] = k))
          : (k = R[36]))
      let eh = eH.X,
        ef = eH.X
      R[37] !== $.label || R[38] !== $.transportType || R[39] !== J || R[40] !== ec
        ? ((A = ec
            ? (0, a.jsx)("p", {
                className: "text-sm text-secondary",
                children: (0, a.jsx)(o.A, {
                  id: "settings.mcp.detail.switchTransportNotice",
                  defaultMessage: "If you would like to switch MCP server type, please uninstall first.",
                }),
              })
            : (0, a.jsxs)(eV.t, {
                children: [
                  (0, a.jsx)(e0, {
                    title: (0, a.jsx)(o.A, { id: "settings.mcp.detail.name", defaultMessage: "Name" }),
                    value: $.label,
                    placeHolderValue: "MCP server name",
                    inputType: e$.uY.String,
                    onEdit: (e) => {
                      G((t) => ({ ...t, label: e }))
                    },
                  }),
                  (0, a.jsx)(ez.ic, {
                    description: (0, a.jsx)(o.A, {
                      id: "settings.mcp.type.help",
                      defaultMessage: "How the app connects to this MCP server",
                    }),
                    label: (0, a.jsx)(o.A, { id: "settings.mcp.detail.transport.label", defaultMessage: "Type" }),
                    control: (0, a.jsx)(L.T, {
                      ariaLabel: J.formatMessage({
                        id: "settings.mcp.detail.transport.ariaLabel",
                        defaultMessage: "MCP server type",
                      }),
                      options: [
                        {
                          id: "stdio",
                          label: (0, a.jsx)(o.A, {
                            id: "settings.mcp.detail.transport.stdio",
                            defaultMessage: "STDIO",
                          }),
                        },
                        {
                          id: "streamable_http",
                          label: (0, a.jsx)(o.A, {
                            id: "settings.mcp.detail.transport.http",
                            defaultMessage: "Streamable HTTP",
                          }),
                        },
                      ],
                      selectedId: $.transportType,
                      size: "toolbar",
                      onSelect: (e) => {
                        G((t) => ({ ...t, transportType: e }))
                      },
                    }),
                  }),
                ],
              })),
          (R[37] = $.label),
          (R[38] = $.transportType),
          (R[39] = J),
          (R[40] = ec),
          (R[41] = A))
        : (A = R[41])
      let ex = eV.t,
        eb =
          "stdio" === $.transportType
            ? (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsx)(e0, {
                    title: (0, a.jsx)(o.A, { id: "settings.mcp.detail.command", defaultMessage: "Command to launch" }),
                    value: $.stdio.command,
                    placeHolderValue: "openai-dev-mcp serve-sqlite",
                    inputType: e$.uY.String,
                    onEdit: (e) => {
                      G((t) => ({ ...t, stdio: { ...t.stdio, command: e } }))
                    },
                  }),
                  (0, a.jsx)(e0, {
                    title: (0, a.jsx)(o.A, { id: "settings.mcp.detail.args", defaultMessage: "Arguments" }),
                    value: $.stdio.args,
                    placeHolderValue: [],
                    inputType: e$.uY.Array,
                    addLabel: (0, a.jsx)(o.A, {
                      id: "settings.mcp.detail.addArgument",
                      defaultMessage: "Add argument",
                    }),
                    onEdit: (e) => {
                      G((t) => ({ ...t, stdio: { ...t.stdio, args: e } }))
                    },
                  }),
                  (0, a.jsx)(e0, {
                    title: (0, a.jsx)(o.A, {
                      id: "settings.mcp.detail.envVars",
                      defaultMessage: "Environment variables",
                    }),
                    value: $.stdio.env,
                    keyError: em("env"),
                    placeHolderValue: [],
                    inputType: e$.uY.Record,
                    addLabel: (0, a.jsx)(o.A, {
                      id: "settings.mcp.detail.addEnvVar",
                      defaultMessage: "Add environment variable",
                    }),
                    onEdit: (e) => {
                      G((t) => ({ ...t, stdio: { ...t.stdio, env: e } }))
                    },
                  }),
                  (0, a.jsx)(e0, {
                    title: (0, a.jsx)(o.A, {
                      id: "settings.mcp.detail.envVarPassthrough",
                      defaultMessage: "Environment variable passthrough",
                    }),
                    value: $.stdio.envVars,
                    placeHolderValue: [],
                    inputType: e$.uY.Array,
                    addLabel: (0, a.jsx)(o.A, {
                      id: "settings.mcp.detail.addEnvVarPassthrough",
                      defaultMessage: "Add variable",
                    }),
                    onEdit: (e) => {
                      G((t) => ({ ...t, stdio: { ...t.stdio, envVars: e } }))
                    },
                  }),
                  (0, a.jsx)(e0, {
                    title: (0, a.jsx)(o.A, { id: "settings.mcp.detail.cwd", defaultMessage: "Working directory" }),
                    value: $.stdio.cwd,
                    placeHolderValue: "~/code",
                    inputType: e$.uY.String,
                    onEdit: (e) => {
                      G((t) => ({ ...t, stdio: { ...t.stdio, cwd: e } }))
                    },
                  }),
                ],
              })
            : (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsx)(e0, {
                    title: (0, a.jsx)(o.A, { id: "settings.mcp.detail.http.url", defaultMessage: "URL" }),
                    value: $.http.url,
                    placeHolderValue: "https://mcp.example.com/mcp",
                    inputType: e$.uY.String,
                    onEdit: (e) => {
                      G((t) => ({ ...t, http: { ...t.http, url: e } }))
                    },
                  }),
                  (0, a.jsx)(e0, {
                    title: (0, a.jsx)(o.A, {
                      id: "settings.mcp.detail.http.bearerToken",
                      defaultMessage: "Bearer token env var",
                    }),
                    value: $.http.bearerTokenEnvVar,
                    placeHolderValue: "MCP_BEARER_TOKEN",
                    inputType: e$.uY.String,
                    onEdit: (e) => {
                      G((t) => ({ ...t, http: { ...t.http, bearerTokenEnvVar: e } }))
                    },
                  }),
                  (0, a.jsx)(e0, {
                    title: (0, a.jsx)(o.A, { id: "settings.mcp.detail.http.headers", defaultMessage: "Headers" }),
                    value: $.http.httpHeaders,
                    keyError: em("http_headers"),
                    placeHolderValue: [],
                    inputType: e$.uY.Record,
                    addLabel: (0, a.jsx)(o.A, {
                      id: "settings.mcp.detail.http.addHeader",
                      defaultMessage: "Add header",
                    }),
                    onEdit: (e) => {
                      G((t) => ({ ...t, http: { ...t.http, httpHeaders: e } }))
                    },
                  }),
                  (0, a.jsx)(e0, {
                    title: (0, a.jsx)(o.A, {
                      id: "settings.mcp.detail.http.envHeaders",
                      defaultMessage: "Headers from environment variables",
                    }),
                    value: $.http.envHttpHeaders,
                    keyError: em("env_http_headers"),
                    placeHolderValue: [],
                    inputType: e$.uY.Record,
                    addLabel: (0, a.jsx)(o.A, {
                      id: "settings.mcp.detail.http.addEnvHeader",
                      defaultMessage: "Add variable",
                    }),
                    onEdit: (e) => {
                      G((t) => ({ ...t, http: { ...t.http, envHttpHeaders: e } }))
                    },
                  }),
                ],
              })
      ;(R[42] !== ex || R[43] !== eb
        ? ((S = (0, a.jsx)(ex, { children: eb })), (R[42] = ex), (R[43] = eb), (R[44] = S))
        : (S = R[44]),
        R[45] !== q
          ? ((w =
              null != q
                ? (0, a.jsx)("p", {
                    role: "alert",
                    className: "rounded-md bg-background-danger-surface/20 px-3 py-2 text-sm text-danger",
                    children: q,
                  })
                : null),
            (R[45] = q),
            (R[46] = w))
          : (w = R[46]))
      let ev = !er
      return (
        R[47] === Symbol.for("react.memo_cache_sentinel")
          ? ((M = (0, a.jsx)(o.A, { id: "settings.mcp.detail.save", defaultMessage: "Save" })), (R[47] = M))
          : (M = R[47]),
        R[48] !== ed || R[49] !== ev
          ? ((P = (0, a.jsx)("div", {
              className: "flex justify-end",
              children: (0, a.jsx)(u.$, { color: "primary", size: "toolbar", disabled: ev, onClick: ed, children: M }),
            })),
            (R[48] = ed),
            (R[49] = ev),
            (R[50] = P))
          : (P = R[50]),
        R[51] !== ef.Content || R[52] !== A || R[53] !== S || R[54] !== w || R[55] !== P
          ? ((C = (0, a.jsxs)(ef.Content, { children: [A, S, w, P] })),
            (R[51] = ef.Content),
            (R[52] = A),
            (R[53] = S),
            (R[54] = w),
            (R[55] = P),
            (R[56] = C))
          : (C = R[56]),
        R[57] !== eh || R[58] !== C
          ? ((I = (0, a.jsx)(eh, { children: C })), (R[57] = eh), (R[58] = C), (R[59] = I))
          : (I = R[59]),
        R[60] !== B || R[61] !== k || R[62] !== I
          ? ((_ = (0, a.jsxs)("fieldset", { className: "relative", disabled: B, children: [k, I] })),
            (R[60] = B),
            (R[61] = k),
            (R[62] = I),
            (R[63] = _))
          : (_ = R[63]),
        R[64] !== V
          ? ((E = null != V && (0, a.jsx)(eK.W, { servers: [{ identity: V }] })), (R[64] = V), (R[65] = E))
          : (E = R[65]),
        R[66] !== eg ||
        R[67] !== Y ||
        R[68] !== b ||
        R[69] !== v ||
        R[70] !== y ||
        R[71] !== _ ||
        R[72] !== E ||
        R[73] !== eu
          ? ((N = (0, a.jsxs)(eg, {
              embedded: Y,
              fullWidth: Y,
              backSlot: b,
              title: eu,
              subtitle: v,
              action: y,
              children: [_, E],
            })),
            (R[66] = eg),
            (R[67] = Y),
            (R[68] = b),
            (R[69] = v),
            (R[70] = y),
            (R[71] = _),
            (R[72] = E),
            (R[73] = eu),
            (R[74] = N))
          : (N = R[74]),
        N
      )
    }
    function e3(e) {
      ;(0, p.PQ)({ event: e, href: eW.bt, initiator: "open_in_browser_bridge" })
    }
    var e6 = s("odCE"),
      e5 = s("QyE3"),
      e4 = s("WFY2")
    let e7 = { command: "", args: [], env_vars: [], enabled: !0 }
    function e9(e) {
      let t,
        s,
        i,
        d,
        c,
        m,
        g,
        h,
        f,
        x,
        b,
        v,
        k,
        A,
        S,
        w,
        M,
        P,
        C,
        I,
        _,
        E,
        N,
        L,
        T,
        D,
        U,
        O = (0, l.c)(70),
        {
          creation: H,
          cwd: z,
          editingServer: V,
          hostId: F,
          isActive: Y,
          onEditingServerChange: B,
          searchQuery: W,
          useActiveWorkspaceRoot: $,
        } = e,
        G = (0, n.gh)(es.u),
        Q = H?.isAdding ?? !1
      O[0] !== F || O[1] !== $
        ? ((t = { hostId: F, useActiveWorkspaceRoot: $ }), (O[0] = F), (O[1] = $), (O[2] = t))
        : (t = O[2])
      let { data: K, isPending: q } = (0, et.oJ)(z, t),
        { data: Z, isFetching: J, isPending: X } = (0, n._U)(et.lt, F)
      O[3] !== F ? ((s = { hostId: F }), (O[3] = F), (O[4] = s)) : (s = O[4])
      let ee = (0, et.E7)(s)
      O[5] !== F ? ((i = { hostId: F }), (O[5] = F), (O[6] = i)) : (i = O[6])
      let ea = (0, et.DH)(i),
        el = (0, y.jE)(),
        ei = (0, j.A)(),
        en = (0, n.Ul)(eb.YT),
        ed = (0, n._U)(eb.B0, F)
      O[7] === Symbol.for("react.memo_cache_sentinel") ? ((d = {}), (O[7] = d)) : (d = O[7])
      let [ec, eu] = (0, r.useState)(d)
      O[8] === Symbol.for("react.memo_cache_sentinel") ? ((c = []), (O[8] = c)) : (c = O[8])
      let [em, ej] = (0, r.useState)(c)
      O[9] === Symbol.for("react.memo_cache_sentinel") ? ((m = {}), (O[9] = m)) : (m = O[9])
      let [eA, eC] = (0, r.useState)(m),
        eI = Q ? null : (V?.key ?? null),
        e_ = (0, r.useRef)(null)
      ;(O[10] !== V || O[11] !== Q
        ? ((h = () => (
            (e_.current = null != V || Q ? Symbol() : null),
            () => {
              e_.current = null
            }
          )),
          (g = [V, Q]),
          (O[10] = V),
          (O[11] = Q),
          (O[12] = g),
          (O[13] = h))
        : ((g = O[12]), (h = O[13])),
        (0, r.useLayoutEffect)(h, g),
        O[14] !== ed
          ? ((f = "0.0.0" === ed || (null != ed && (0, eh.DE9)(ed) && (0, eh.rT6)(ed, "0.148.0-alpha.9") >= 0)),
            (O[14] = ed),
            (O[15] = f))
          : (f = O[15]))
      let eE = f
      O[16] !== K?.servers ? ((x = K?.servers ?? {}), (O[16] = K?.servers), (O[17] = x)) : (x = O[17])
      let eN = x
      O[18] !== K?.serverOrigins ? ((b = K?.serverOrigins ?? {}), (O[18] = K?.serverOrigins), (O[19] = b)) : (b = O[19])
      let eL = b,
        eR = K?.configWriteTarget ?? null,
        eT = Object.entries(eN),
        eU = eT.map(ti),
        eY = eT.filter(tl),
        eB = (void 0 === W ? "" : W).trim().toLowerCase(),
        eW = ep()(eY, ta, ts).filter((e) => {
          let [t, s] = e
          return 0 === eB.length || [t, s.name ?? t].some((e) => e.toLowerCase().includes(eB))
        }),
        e$ = new Set(eT.flatMap(tt))
      O[20] !== F || O[21] !== em ? ((v = em.includes(F)), (O[20] = F), (O[21] = em), (O[22] = v)) : (v = O[22])
      let eG = v
      O[23] !== eG || O[24] !== eA || O[25] !== F
        ? ((k = eG ? (eA[F] ?? []) : []), (O[23] = eG), (O[24] = eA), (O[25] = F), (O[26] = k))
        : (k = O[26])
      let eQ = k,
        eK = null == K ? [] : (Z?.data ?? []),
        eq = ep()(
          eK.filter(
            (e) =>
              !(0, eh.I1T)(e.name) &&
              !e$.has(e.name) &&
              !eQ.includes(e.name) &&
              (0 === eB.length || e.name.toLowerCase().includes(eB)),
          ),
          te,
        ),
        eZ = eY.length > 0,
        eJ = eq.length > 0,
        eX = eB.length > 0 && 0 === eW.length && 0 === eq.length,
        e0 = eZ || eJ,
        e1 = null == H && !eX,
        e3 = e1 && e0
      O[27] !== ei ? ((A = ei.formatMessage(eO.restartApp)), (O[27] = ei), (O[28] = A)) : (A = O[28])
      let e5 = A,
        e9 = new Map(eK.map(e8))
      for (let [e, t] of eT) {
        let s = t.name && e9.get(t.name)
        s && !e9.has(e) && e9.set(e, s)
      }
      let to = (void 0 === Y || Y) && eP.appServices?.processMemory != null,
        td = (0, n._U)(ey.YD, F),
        tc = (0, eM.uW)(F, to ? K?.servers : void 0),
        tu = (e) => {
          let t = eN[e],
            s = e9.get(e)
          if (!to || t?.enabled === !1 || s?.runtimeStatus === "disabled") return null
          let l = td.get(s?.name ?? e)
          return (0, a.jsx)(eS.X, {
            startup: null != l && (0, ey.Hm)(l, t, s) ? l : void 0,
            serverStatus: s,
            isHttp: null != t && "url" in t,
            memoryKb: tc.get(e),
          })
        }
      O[29] !== F
        ? ((S = () => {
            ej((e) => (e.includes(F) ? e : [...e, F]))
          }),
          (O[29] = F),
          (O[30] = S))
        : (S = O[30])
      let tp = S,
        tm = () => {
          ;((e_.current = null), B(null), H?.onClose())
        }
      O[31] !== eR || O[32] !== ei
        ? ((w = () => {
            if (null != eR) return eR.filePath
            throw Error(
              ei.formatMessage({
                id: "settings.mcp.noWritableConfig",
                defaultMessage: "MCP server settings are unavailable",
              }),
            )
          }),
          (O[31] = eR),
          (O[32] = ei),
          (O[33] = w))
        : (w = O[33])
      let tg = w
      O[34] !== tp || O[35] !== ea
        ? ((M = async (e, t) => {
            try {
              ;(await ea.mutateAsync({ key: e, enabled: t }), tp())
            } catch (e) {}
          }),
          (O[34] = tp),
          (O[35] = ea),
          (O[36] = M))
        : (M = O[36])
      let th = M
      O[37] === Symbol.for("react.memo_cache_sentinel")
        ? ((P = (e) => {
            eu((t) => {
              let s = { ...t }
              return (delete s[e], s)
            })
          }),
          (O[37] = P))
        : (P = O[37])
      let tf = P,
        tx = async (e, t) => {
          if (!J) {
            let t = e9.get(e)?.authStatus
            if (void 0 !== t && "notLoggedIn" !== t) return
          }
          let s = ec[e]
          if (s) return void (0, p.E0)({ href: s, initiator: "open_in_browser_bridge", openTarget: "external-browser" })
          eu((t) => ({ ...t, [e]: null }))
          let l = (t) => {
            ;(e4.v.error("Failed to start login for MCP server", { safe: { serverName: e }, sensitive: { error: t } }),
              tf(e),
              G.get(R.Id).danger((0, a.jsx)(ev.f, { serverName: e }), {
                errorAnalytics: { toastId: "mcpServerManager.reportAuthenticationError" },
                id: `mcp-authentication-start-error:${JSON.stringify([F, e])}`,
              }))
          }
          try {
            let { authorizationUrl: s } = await (0, ef.V)(G, F).sendRequest("mcpServer/oauth/login", {
              name: e,
              ...(eE && "auto" !== t ? { clientRegistration: t } : {}),
            })
            if (0 === s.trim().length) return void l(Error("MCP OAuth login returned an empty authorization URL"))
            if (
              (eu((t) => ({ ...t, [e]: s })),
              !(0, p.E0)({ href: s, initiator: "open_in_browser_bridge", openTarget: "external-browser" }))
            )
              return void l(Error("MCP OAuth login returned an invalid authorization URL"))
          } catch (e) {
            l(e)
          }
        }
      O[38] !== tp || O[39] !== el
        ? ((C = (e, t) => {
            ;(tf(e), t && (tp(), el.invalidateQueries({ queryKey: et.ey })))
          }),
          (O[38] = tp),
          (O[39] = el),
          (O[40] = C))
        : (C = O[40])
      let tb = (0, r.useEffectEvent)(C),
        tv = (0, r.useRef)(!0)
      ;(O[41] !== tb || O[42] !== F || O[43] !== en
        ? ((I = () => {
            if (tv.current) {
              tv.current = !1
              return
            }
            en?.hostId === F && tb(en.name, en.success)
          }),
          (O[41] = tb),
          (O[42] = F),
          (O[43] = en),
          (O[44] = I))
        : (I = O[44]),
        O[45] !== F || O[46] !== en ? ((_ = [en, F]), (O[45] = F), (O[46] = en), (O[47] = _)) : (_ = O[47]),
        (0, r.useEffect)(I, _),
        O[48] !== el
          ? ((E = (e) => {
              ;(ej((t) => t.filter((t) => t !== e.hostId)),
                eC((t) => {
                  let s = { ...t }
                  return (delete s[e.hostId], s)
                }),
                el.invalidateQueries({ queryKey: [...et.ey, e.hostId] }))
            }),
            (N = [el]),
            (O[48] = el),
            (O[49] = E),
            (O[50] = N))
          : ((E = O[49]), (N = O[50])),
        (0, ew.JX)("codex-app-server-initialized", E, N))
      let ty = Q ? e7 : V?.config
      if (null != ty) {
        let e
        return (
          O[51] !== eI || O[52] !== F || O[53] !== K
            ? ((e = null != eI && K?.servers[eI] != null ? (0, et.cj)(F, eI, K.layers) : void 0),
              (O[51] = eI),
              (O[52] = F),
              (O[53] = K),
              (O[54] = e))
            : (e = O[54]),
          (0, a.jsx)(
            e2,
            {
              embedded: !0,
              config: ty,
              initialKey: eI,
              readOnly: null != eI && eL[eI]?.name.type === "project",
              serverIdentity: e,
              onCancel: tm,
              onSave: async (e, t, s) => {
                let a = e_.current,
                  l = eI ?? eD(t, eU)
                try {
                  let t = await ee.mutateAsync({
                    filePath: tg(),
                    key: l,
                    value: e,
                    previousValue: null == eI ? void 0 : V?.config,
                    changedFields: s,
                  })
                  ;(null != t && tp(), null != a && e_.current === a && tm())
                } catch (e) {
                  throw (
                    e4.v.error("Failed to save MCP server", { safe: { targetKey: l }, sensitive: { error: e } }),
                    e
                  )
                }
              },
              onUninstall: eI
                ? async (e) => {
                    let t = e_.current,
                      s = eI ?? eD(e, eU)
                    try {
                      ;(await ee.mutateAsync({ filePath: tg(), key: s, value: null }),
                        eC((t) => ({ ...t, [F]: eg()([...(t[F] ?? []), s, e, eN[s]?.name ?? s]) })),
                        tp(),
                        null != t && e_.current === t && tm())
                    } catch (e) {
                      throw (
                        e4.v.error("Failed to uninstall MCP server", {
                          safe: { targetKey: s },
                          sensitive: { error: e },
                        }),
                        e
                      )
                    }
                  }
                : void 0,
            },
            eI ?? void 0,
          )
        )
      }
      O[55] !== B
        ? ((L = () => {
            B({ key: null, config: e7 })
          }),
          (O[55] = B),
          (O[56] = L))
        : (L = O[56])
      let tj = L,
        tk = null
      if (q || (X && 0 === eW.length)) {
        let e
        ;(O[57] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(e6.j, {})), (O[57] = e)) : (e = O[57]),
          (tk = e))
      } else
        (eX || eW.length > 0 || !e0) &&
          (tk = (0, a.jsx)(eV.t, {
            children:
              eW.length > 0
                ? eW.map((e) => {
                    let [t, s] = e
                    return (0, a.jsx)(
                      tn,
                      {
                        name: s.name ?? t,
                        statusLoading: J,
                        enabled: !1 !== s.enabled,
                        authStatus: e9.get(t)?.authStatus,
                        stats: tu(t),
                        authenticationInProgress: Object.hasOwn(ec, t),
                        authenticationPending: Object.hasOwn(ec, t) && null == ec[t],
                        onAuthenticateClicked: (e) => tx(t, e),
                        supportsOauthClientRegistration: eE,
                        onEnableClicked: (e) => th(t, e),
                        onSettingsClicked: () => {
                          B({ key: t, config: s })
                        },
                        isReadOnly: eL[t]?.name.type === "project",
                      },
                      t,
                    )
                  })
                : (0, a.jsx)(ez.ic, {
                    label: eX ? (0, a.jsx)(o.A, { ...eO.noMatches }) : (0, a.jsx)(o.A, { ...eO.noServers }),
                    control: e1 ? (0, a.jsx)(tr, { onClick: tj }) : null,
                  }),
          }))
      let tA = eG || e3
      O[58] !== tj || O[59] !== eG || O[60] !== F || O[61] !== e5 || O[62] !== tk || O[63] !== e3 || O[64] !== tA
        ? ((T =
            null != tk || tA
              ? (0, a.jsxs)(eH.X, {
                  children: [
                    (0, a.jsx)(eH.X.Header, {
                      title: (0, a.jsx)(o.A, { ...eO.servers }),
                      actions:
                        tA &&
                        (0, a.jsxs)(a.Fragment, {
                          children: [
                            eG
                              ? (0, a.jsx)(er.m, {
                                  content: e5,
                                  children: (0, a.jsx)(u.$, {
                                    "aria-label": e5,
                                    color: "ghost",
                                    size: "icon",
                                    onClick: () => {
                                      ;(0, ex.LX)({ hostId: F, intent: "restart" })
                                    },
                                    children: (0, a.jsx)(ek.I, { "aria-hidden": !1, asset: eo.S }),
                                  }),
                                })
                              : null,
                            e3 ? (0, a.jsx)(tr, { onClick: tj }) : null,
                          ],
                        }),
                    }),
                    null != tk ? (0, a.jsx)(eH.X.Content, { children: tk }) : null,
                  ],
                })
              : null),
          (O[58] = tj),
          (O[59] = eG),
          (O[60] = F),
          (O[61] = e5),
          (O[62] = tk),
          (O[63] = e3),
          (O[64] = tA),
          (O[65] = T))
        : (T = O[65])
      let tS =
        !eX && eJ
          ? (0, a.jsxs)(eH.X, {
              children: [
                (0, a.jsx)(eH.X.Header, { title: (0, a.jsx)(o.A, { ...eO.fromPlugins }) }),
                (0, a.jsx)(eH.X.Content, {
                  children: (0, a.jsx)(eV.t, {
                    children: eq.map((e) =>
                      (0, a.jsx)(
                        tn,
                        {
                          name: e.name,
                          statusLoading: J,
                          authStatus: e.authStatus,
                          stats: tu(e.name),
                          authenticationInProgress: Object.hasOwn(ec, e.name),
                          authenticationPending: Object.hasOwn(ec, e.name) && null == ec[e.name],
                          onAuthenticateClicked: (t) => tx(e.name, t),
                          supportsOauthClientRegistration: eE,
                        },
                        e.name,
                      ),
                    ),
                  }),
                }),
              ],
            })
          : null
      return (
        O[66] === Symbol.for("react.memo_cache_sentinel") ? ((D = (0, a.jsx)(eF, {})), (O[66] = D)) : (D = O[66]),
        O[67] !== T || O[68] !== tS
          ? ((U = (0, a.jsxs)("div", { className: "flex flex-col gap-[var(--padding-panel)]", children: [T, tS, D] })),
            (O[67] = T),
            (O[68] = tS),
            (O[69] = U))
          : (U = O[69]),
        U
      )
    }
    function e8(e) {
      return [e.name, e]
    }
    function te(e) {
      return e.name
    }
    function tt(e) {
      let [t, s] = e
      return [t, s.name ?? t]
    }
    function ts(e) {
      let [t] = e
      return t
    }
    function ta(e) {
      let [t, s] = e
      return s.name?.trim() || t
    }
    function tl(e) {
      let [t] = e
      return !(0, eh.I1T)(t)
    }
    function ti(e) {
      let [t] = e
      return t
    }
    function tn(e) {
      let t,
        s,
        i,
        n = (0, l.c)(20),
        {
          name: d,
          stats: c,
          statusLoading: p,
          onAuthenticateClicked: m,
          authStatus: g,
          authenticationInProgress: h,
          authenticationPending: f,
          onEnableClicked: x,
          enabled: b,
          onSettingsClicked: v,
          isReadOnly: y,
          supportsOauthClientRegistration: k,
        } = e,
        A = (0, j.A)(),
        [S, w] = (0, r.useState)("auto"),
        M = !p && void 0 !== m && "notLoggedIn" === g,
        P = void 0 !== x || void 0 !== v || M
      n[0] !== A ? ((t = A.formatMessage(eO.serverSettings)), (n[0] = A), (n[1] = t)) : (t = n[1])
      let C = t
      return (
        n[2] !== h ||
        n[3] !== f ||
        n[4] !== S ||
        n[5] !== b ||
        n[6] !== A ||
        n[7] !== y ||
        n[8] !== m ||
        n[9] !== x ||
        n[10] !== v ||
        n[11] !== C ||
        n[12] !== P ||
        n[13] !== M ||
        n[14] !== k
          ? ((s = P
              ? (0, a.jsxs)(eC.t, {
                  className: "max-sm:w-full max-sm:flex-wrap max-sm:justify-end",
                  children: [
                    M && k
                      ? (0, a.jsx)(ej.Ab, {
                          align: "end",
                          disabled: h,
                          triggerButton: (0, a.jsxs)(e5.vg, {
                            disabled: h,
                            "aria-label": A.formatMessage(eO.registrationLabel, { strategy: S }),
                            children: [
                              "auto" === S ? (0, a.jsx)(o.A, { ...eO.autoShort }) : null,
                              "cimd" === S ? (0, a.jsx)(o.A, { ...eO.cimdShort }) : null,
                              "dcr" === S ? (0, a.jsx)(o.A, { ...eO.dcrShort }) : null,
                            ],
                          }),
                          children: (0, a.jsxs)(ej.ms.RadioGroup, {
                            value: S,
                            children: [
                              (0, a.jsx)(ej.ms.RadioItem, {
                                value: "auto",
                                onSelect: () => w("auto"),
                                children: (0, a.jsx)(o.A, { ...eO.auto }),
                              }),
                              (0, a.jsx)(ej.ms.RadioItem, {
                                value: "cimd",
                                onSelect: () => w("cimd"),
                                children: (0, a.jsx)(o.A, { ...eO.cimd }),
                              }),
                              (0, a.jsx)(ej.ms.RadioItem, {
                                value: "dcr",
                                onSelect: () => w("dcr"),
                                children: (0, a.jsx)(o.A, { ...eO.dcr }),
                              }),
                            ],
                          }),
                        })
                      : null,
                    M
                      ? (0, a.jsx)(u.$, {
                          color: "outline",
                          disabled: f,
                          size: "toolbar",
                          onClick: () => {
                            m(S)
                          },
                          children: f ? (0, a.jsx)(o.A, { ...eO.starting }) : (0, a.jsx)(o.A, { ...eO.authenticate }),
                        })
                      : null,
                    v
                      ? (0, a.jsx)(er.m, {
                          content: C,
                          children: (0, a.jsx)(u.$, {
                            color: "ghost",
                            size: "toolbar",
                            uniform: !0,
                            onClick: v,
                            "aria-label": C,
                            children: (0, a.jsx)(ek.I, { "aria-hidden": !1, asset: ed.T }),
                          }),
                        })
                      : null,
                    x
                      ? (0, a.jsx)(eA.l, {
                          disabled: !0 === y,
                          checked: !0 === b,
                          onChange: (e) => {
                            x(e)
                          },
                          ariaLabel: A.formatMessage(eO.enable),
                        })
                      : null,
                  ],
                })
              : null),
            (n[2] = h),
            (n[3] = f),
            (n[4] = S),
            (n[5] = b),
            (n[6] = A),
            (n[7] = y),
            (n[8] = m),
            (n[9] = x),
            (n[10] = v),
            (n[11] = C),
            (n[12] = P),
            (n[13] = M),
            (n[14] = k),
            (n[15] = s))
          : (s = n[15]),
        n[16] !== d || n[17] !== c || n[18] !== s
          ? ((i = (0, a.jsx)(ez.ic, {
              className: "max-sm:flex-col max-sm:items-stretch",
              label: d,
              description: c,
              controlSizing: "content",
              control: s,
            })),
            (n[16] = d),
            (n[17] = c),
            (n[18] = s),
            (n[19] = i))
          : (i = n[19]),
        i
      )
    }
    function tr(e) {
      let t,
        s,
        i,
        n = (0, l.c)(4),
        { onClick: r } = e
      return (
        n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(ek.I, { "aria-hidden": !1, asset: ec.f })),
            (s = (0, a.jsx)(o.A, { id: "settings.mcp.addServer", defaultMessage: "Add server" })),
            (n[0] = t),
            (n[1] = s))
          : ((t = n[0]), (s = n[1])),
        n[2] !== r
          ? ((i = (0, a.jsxs)(u.$, { color: "secondary", size: "toolbar", onClick: r, children: [t, s] })),
            (n[2] = r),
            (n[3] = i))
          : (i = n[3]),
        i
      )
    }
    var to = s("ZJfA"),
      td = s("b8kl"),
      tc = s("hZax"),
      tu = s("jZDY"),
      tp = s("a0aG"),
      tm = s("Yewb"),
      tg = s("ugfi"),
      th = s("SlNh"),
      tf = s("UBJK"),
      tx = s("MM0V"),
      tb = s("bb3f")
    function tv(e) {
      let t,
        s,
        i,
        n,
        r = (0, l.c)(8),
        { errorMessage: d, isRetrying: c, onRetry: u } = e
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(o.A, { id: "skills.appsPage.loadError.title", defaultMessage: "Unable to load apps" })),
            (r[0] = t))
          : (t = r[0]),
        r[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, a.jsx)(o.A, { id: "skills.appsPage.loadError.retry", defaultMessage: "Retry" })), (r[1] = s))
          : (s = r[1]),
        r[2] !== u
          ? ((i = () => {
              u()
            }),
            (r[2] = u),
            (r[3] = i))
          : (i = r[3]),
        r[4] !== d || r[5] !== c || r[6] !== i
          ? ((n = (0, a.jsx)(tx.l, {
              title: t,
              content: d,
              type: "error",
              layout: "vertical",
              primaryCtaText: s,
              isPrimaryCtaDisabled: c,
              onPrimaryCtaClick: i,
            })),
            (r[4] = d),
            (r[5] = c),
            (r[6] = i),
            (r[7] = n))
          : (n = r[7]),
        n
      )
    }
    function ty(e) {
      let t,
        s,
        i,
        n,
        r,
        d = (0, l.c)(11),
        { errorMessage: c, isLoading: p, isRetrying: m, onRetry: g } = e
      if (p) {
        let e
        return (
          d[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)("div", {
                className: "flex min-h-0 flex-1 items-center justify-center py-8",
                children: (0, a.jsx)(e6.j, {
                  children: (0, a.jsx)(o.A, { id: "skills.appsPage.loading", defaultMessage: "Loading apps\u2026" }),
                }),
              })),
              (d[0] = e))
            : (e = d[0]),
          e
        )
      }
      return (
        d[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(o.A, { id: "skills.appsPage.loadError.title", defaultMessage: "Unable to load apps" })),
            (d[1] = t))
          : (t = d[1]),
        d[2] !== g
          ? ((s = () => {
              g()
            }),
            (d[2] = g),
            (d[3] = s))
          : (s = d[3]),
        d[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, a.jsx)(o.A, { id: "skills.appsPage.loadError.retry", defaultMessage: "Retry" })), (d[4] = i))
          : (i = d[4]),
        d[5] !== m || d[6] !== s
          ? ((n = (0, a.jsx)(u.$, { color: "outline", disabled: m, onClick: s, children: i })),
            (d[5] = m),
            (d[6] = s),
            (d[7] = n))
          : (n = d[7]),
        d[8] !== c || d[9] !== n
          ? ((r = (0, a.jsx)("div", {
              className: "flex min-h-0 flex-1 items-center justify-center py-8",
              children: (0, a.jsx)(_.A, { title: t, description: c, actions: n }),
            })),
            (d[8] = c),
            (d[9] = n),
            (d[10] = r))
          : (r = d[10]),
        r
      )
    }
    function tj(e) {
      let t,
        s,
        i = (0, l.c)(26),
        {
          apps: n,
          effectiveConfig: r,
          emptyStateTitle: o,
          installedStateAction: d,
          installActionLabel: c,
          isConfigPending: u,
          useCompactEmptyState: p,
          isAppConnectPending: m,
          updatingAppId: g,
          onInstallApp: h,
          onOpenAppTools: f,
          onSetAppEnabled: x,
        } = e,
        b = void 0 === d ? "check" : d,
        v = void 0 !== u && u,
        y = void 0 !== p && p
      if (0 === n.length) {
        let e
        return (
          i[0] !== o || i[1] !== y
            ? ((e = (0, a.jsx)("div", {
                className: "flex min-h-0 flex-1 items-center justify-center py-8",
                children: y
                  ? (0, a.jsx)("div", { className: "text-sm text-secondary", children: o })
                  : (0, a.jsx)(_.A, { title: o }),
              })),
              (i[0] = o),
              (i[1] = y),
              (i[2] = e))
            : (e = i[2]),
          e
        )
      }
      if (
        i[3] !== n ||
        i[4] !== r ||
        i[5] !== c ||
        i[6] !== b ||
        i[7] !== m ||
        i[8] !== v ||
        i[9] !== h ||
        i[10] !== f ||
        i[11] !== x ||
        i[12] !== g
      ) {
        let e
        ;(i[14] !== r ||
        i[15] !== c ||
        i[16] !== b ||
        i[17] !== m ||
        i[18] !== v ||
        i[19] !== h ||
        i[20] !== f ||
        i[21] !== x ||
        i[22] !== g
          ? ((e = (e) =>
              (0, a.jsx)(
                tb.S,
                {
                  app: e,
                  presentation: "settings",
                  appRestriction: (0, k.e$)(e.id, r),
                  installedStateAction: b,
                  installActionLabel: c,
                  isConfigPending: v,
                  isConnectingApp: m(e.id),
                  updatingAppId: g,
                  onInstallApp: h,
                  onOpenAppTools: f,
                  onSetAppEnabled: x,
                },
                e.id,
              )),
            (i[14] = r),
            (i[15] = c),
            (i[16] = b),
            (i[17] = m),
            (i[18] = v),
            (i[19] = h),
            (i[20] = f),
            (i[21] = x),
            (i[22] = g),
            (i[23] = e))
          : (e = i[23]),
          (t = n.map(e)),
          (i[3] = n),
          (i[4] = r),
          (i[5] = c),
          (i[6] = b),
          (i[7] = m),
          (i[8] = v),
          (i[9] = h),
          (i[10] = f),
          (i[11] = x),
          (i[12] = g),
          (i[13] = t))
      } else t = i[13]
      return (i[24] !== t ? ((s = (0, a.jsx)(eV.t, { children: t })), (i[24] = t), (i[25] = s)) : (s = i[25]), s)
    }
    var tk = s("aEel"),
      tA = s("bVeK"),
      tS = (e) =>
        (0, a.jsxs)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, a.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M10.8828 9.61914L11.043 9.66309L17.5928 11.9746C18.5062 12.297 18.5682 13.565 17.6904 13.9746L15.1562 15.1562L13.9746 17.6904C13.5907 18.5132 12.4525 18.5107 12.0459 17.7549L11.9746 17.5928L9.66309 11.043C9.37948 10.2394 10.087 9.46369 10.8828 9.61914ZM13.0264 16.5771L13.9902 14.5127L14.0342 14.4287C14.1447 14.2377 14.3114 14.0842 14.5127 13.9902L16.5771 13.0264L11.0889 11.0889L13.0264 16.5771Z",
              fill: "currentColor",
            }),
            (0, a.jsx)("path", {
              d: "M3.33301 12.668C3.70017 12.668 3.99787 12.9659 3.99805 13.333V14.166C3.99805 15.1794 4.81968 16.0008 5.83301 16.001H6.66602L6.80078 16.0146C7.10342 16.0768 7.33074 16.3451 7.33105 16.666C7.33105 16.9872 7.10357 17.2552 6.80078 17.3174L6.66602 17.3311H5.83301C4.08514 17.3309 2.66797 15.9139 2.66797 14.166V13.333C2.66815 12.966 2.96596 12.6681 3.33301 12.668Z",
              fill: "currentColor",
            }),
            (0, a.jsx)("path", {
              d: "M6.80078 2.68164C7.10349 2.74379 7.3309 3.01195 7.33105 3.33301C7.33105 3.65422 7.1036 3.9222 6.80078 3.98438L6.66602 3.99805H5.83301C4.81979 3.99818 3.99823 4.8198 3.99805 5.83301V6.66602C3.99805 7.03329 3.70028 7.33105 3.33301 7.33105C2.96585 7.33092 2.66797 7.0332 2.66797 6.66602V5.83301C2.66815 4.08526 4.08525 2.6681 5.83301 2.66797H6.66602L6.80078 2.68164Z",
              fill: "currentColor",
            }),
            (0, a.jsx)("path", {
              d: "M14.166 2.66797C15.9139 2.66797 17.3309 4.08518 17.3311 5.83301V6.66602C17.3311 7.03329 17.0333 7.33105 16.666 7.33105C16.299 7.33075 16.001 7.03309 16.001 6.66602V5.83301C16.0008 4.81972 15.1793 3.99805 14.166 3.99805H13.333C12.9659 3.99791 12.668 3.7002 12.668 3.33301C12.6681 2.96597 12.966 2.6681 13.333 2.66797H14.166Z",
              fill: "currentColor",
            }),
          ],
        }),
      tw = s("f22a")
    function tM(e) {
      let t,
        s,
        i,
        n = (0, l.c)(27),
        {
          errorMessage: r,
          isLoading: d,
          isRetrying: c,
          isUpgradingMarketplaces: p,
          marketplaceLoadErrors: m,
          marketplaces: g,
          configuredMarketplaceNames: h,
          configuredGitMarketplaceNames: f,
          onUpgradeMarketplace: x,
          onRemoveMarketplace: b,
          onRetry: v,
          pendingUpgradeMarketplaceName: y,
        } = e,
        k = (0, j.A)()
      if (d) {
        let e
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)("div", {
                className: "flex min-h-0 flex-1 items-center justify-center py-8",
                children: (0, a.jsx)(e6.j, {
                  children: (0, a.jsx)(o.A, {
                    id: "skills.appsPage.marketplace.loading",
                    defaultMessage: "Loading marketplaces\u2026",
                  }),
                }),
              })),
              (n[0] = e))
            : (e = n[0]),
          e
        )
      }
      if (r) {
        let e, t, s, l, i
        return (
          n[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(o.A, {
                id: "skills.appsPage.marketplace.loadError.title",
                defaultMessage: "Unable to load marketplaces",
              })),
              (n[1] = e))
            : (e = n[1]),
          n[2] !== v
            ? ((t = () => {
                v()
              }),
              (n[2] = v),
              (n[3] = t))
            : (t = n[3]),
          n[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, a.jsx)(o.A, { id: "skills.appsPage.marketplace.loadError.retry", defaultMessage: "Retry" })),
              (n[4] = s))
            : (s = n[4]),
          n[5] !== c || n[6] !== t
            ? ((l = (0, a.jsx)(u.$, { color: "outline", disabled: c, onClick: t, children: s })),
              (n[5] = c),
              (n[6] = t),
              (n[7] = l))
            : (l = n[7]),
          n[8] !== r || n[9] !== l
            ? ((i = (0, a.jsx)("div", {
                className: "flex min-h-0 flex-1 items-center justify-center py-8",
                children: (0, a.jsx)(_.A, { title: e, description: r, actions: l }),
              })),
              (n[8] = r),
              (n[9] = l),
              (n[10] = i))
            : (i = n[10]),
          i
        )
      }
      return (
        n[11] !== c || n[12] !== m || n[13] !== v
          ? ((t = (0, a.jsx)(tI, { errors: m, isRetrying: c, onRetry: v })),
            (n[11] = c),
            (n[12] = m),
            (n[13] = v),
            (n[14] = t))
          : (t = n[14]),
        n[15] !== f ||
        n[16] !== h ||
        n[17] !== k ||
        n[18] !== p ||
        n[19] !== g ||
        n[20] !== b ||
        n[21] !== x ||
        n[22] !== y
          ? ((s =
              0 === g.length
                ? (0, a.jsx)("div", {
                    className: "flex min-h-0 flex-1 items-center justify-center py-8",
                    children: (0, a.jsx)("div", {
                      className: "text-sm text-secondary",
                      children: (0, a.jsx)(o.A, {
                        id: "skills.appsPage.empty.marketplace",
                        defaultMessage: "No marketplaces found",
                      }),
                    }),
                  })
                : (0, a.jsx)(E.I, {
                    gap: "compact",
                    isSingleColumn: !0,
                    children: g.map((e) => {
                      let t = (0, tw.rX)(e, h),
                        s = (0, tw.ov)(e, f),
                        l = y === e.name && s,
                        i = p || null != y,
                        n = !s || i,
                        r = !t || i
                      return (0, a.jsx)(
                        tk.D,
                        {
                          className: "group justify-center border-none",
                          actionsPlacement: "center",
                          description: (0, a.jsxs)(a.Fragment, {
                            children: [
                              (0, a.jsx)("span", {
                                children: (0, a.jsx)(o.A, {
                                  id: "skills.appsPage.marketplace.pluginCount",
                                  defaultMessage: "{count, plural, one {# plugin} other {# plugins}}",
                                  values: { count: e.pluginCount },
                                }),
                              }),
                              null != e.path ? (0, a.jsx)("span", { className: "truncate", children: e.path }) : null,
                            ],
                          }),
                          descriptionClassName: "flex min-w-0 flex-col gap-0.5 leading-snug",
                          icon: (0, a.jsx)(tS, { className: "icon-sm text-secondary" }),
                          title: (0, tw.Zr)(e),
                          actions: (0, a.jsxs)(eC.t, {
                            children: [
                              (0, a.jsx)(er.m, {
                                content: (0, a.jsx)(tP, { marketplace: e, isUpgradeable: s }),
                                children: (0, a.jsx)(u.$, {
                                  className: "shrink-0",
                                  color: "outline",
                                  size: "default",
                                  disabled: n,
                                  loading: l,
                                  "aria-label": k.formatMessage({
                                    id: "skills.appsPage.marketplace.upgrade.ariaLabel",
                                    defaultMessage: "Upgrade marketplace",
                                  }),
                                  onClick: (t) => {
                                    ;(t.stopPropagation(), s && x(e))
                                  },
                                  children: (0, a.jsx)(o.A, {
                                    id: "skills.appsPage.marketplace.upgrade.button",
                                    defaultMessage: "Upgrade",
                                  }),
                                }),
                              }),
                              (0, a.jsx)(er.m, {
                                content: (0, a.jsx)(tC, { marketplace: e, isRemovable: t }),
                                children: (0, a.jsx)(u.$, {
                                  color: "ghost",
                                  size: "icon",
                                  disabled: r,
                                  "aria-label": k.formatMessage({
                                    id: "skills.appsPage.marketplace.remove.ariaLabel",
                                    defaultMessage: "Remove marketplace",
                                  }),
                                  onClick: (s) => {
                                    ;(s.stopPropagation(), t && b(e))
                                  },
                                  children: (0, a.jsx)(tA.cSG, {}),
                                }),
                              }),
                            ],
                          }),
                        },
                        `${e.name}:${e.path ?? "remote"}`,
                      )
                    }),
                  })),
            (n[15] = f),
            (n[16] = h),
            (n[17] = k),
            (n[18] = p),
            (n[19] = g),
            (n[20] = b),
            (n[21] = x),
            (n[22] = y),
            (n[23] = s))
          : (s = n[23]),
        n[24] !== t || n[25] !== s
          ? ((i = (0, a.jsxs)("div", { className: "flex min-h-0 flex-1 flex-col gap-3", children: [t, s] })),
            (n[24] = t),
            (n[25] = s),
            (n[26] = i))
          : (i = n[26]),
        i
      )
    }
    function tP(e) {
      let t,
        s = (0, l.c)(3),
        { marketplace: i, isUpgradeable: n } = e
      if (n) {
        let e
        return (
          s[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(o.A, {
                id: "skills.appsPage.marketplace.upgrade",
                defaultMessage: "Upgrade marketplace",
              })),
              (s[0] = e))
            : (e = s[0]),
          e
        )
      }
      if (i.isBuiltIn) {
        let e
        return (
          s[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(o.A, {
                id: "skills.appsPage.marketplace.upgrade.builtInDisabled",
                defaultMessage: "Built-in marketplaces update automatically",
              })),
              (s[1] = e))
            : (e = s[1]),
          e
        )
      }
      return (
        s[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(o.A, {
              id: "skills.appsPage.marketplace.upgrade.localDisabled",
              defaultMessage: "Only Git marketplaces can be upgraded",
            })),
            (s[2] = t))
          : (t = s[2]),
        t
      )
    }
    function tC(e) {
      let t,
        s = (0, l.c)(3),
        { marketplace: i, isRemovable: n } = e
      if (n) {
        let e
        return (
          s[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(o.A, {
                id: "skills.appsPage.marketplace.remove",
                defaultMessage: "Remove marketplace",
              })),
              (s[0] = e))
            : (e = s[0]),
          e
        )
      }
      if (i.isBuiltIn) {
        let e
        return (
          s[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(o.A, {
                id: "skills.appsPage.marketplace.remove.builtInDisabled",
                defaultMessage: "Built-in marketplaces cannot be removed",
              })),
              (s[1] = e))
            : (e = s[1]),
          e
        )
      }
      return (
        s[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(o.A, {
              id: "skills.appsPage.marketplace.remove.configuredDisabled",
              defaultMessage: "Only configured marketplaces can be removed",
            })),
            (s[2] = t))
          : (t = s[2]),
        t
      )
    }
    function tI(e) {
      let t,
        s,
        i,
        n,
        r,
        d,
        c,
        p,
        m,
        g,
        h,
        f,
        x,
        b,
        v,
        y = (0, l.c)(32),
        { errors: j, isRetrying: k, onRetry: A } = e
      if (0 === j.length) return null
      if (y[0] !== j) {
        let e = j.slice(0, 3)
        ;((t = j.length - e.length),
          (c = "rounded-md border p-3"),
          (d = "flex flex-wrap items-start justify-between gap-3"),
          (n = "min-w-0 flex-1"),
          y[8] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, a.jsx)("div", {
                className: "text-sm font-medium",
                children: (0, a.jsx)(o.A, {
                  id: "skills.appsPage.marketplace.partialLoadError.title",
                  defaultMessage: "Some marketplaces could not be loaded",
                }),
              })),
              (y[8] = r))
            : (r = y[8]),
          (s = "mt-2 flex flex-col gap-2 text-xs text-secondary"),
          (i = e.map(t_)),
          (y[0] = j),
          (y[1] = t),
          (y[2] = s),
          (y[3] = i),
          (y[4] = n),
          (y[5] = r),
          (y[6] = d),
          (y[7] = c))
      } else ((t = y[1]), (s = y[2]), (i = y[3]), (n = y[4]), (r = y[5]), (d = y[6]), (c = y[7]))
      return (
        y[9] !== t
          ? ((p =
              t > 0
                ? (0, a.jsx)("div", {
                    children: (0, a.jsx)(o.A, {
                      id: "skills.appsPage.marketplace.partialLoadError.more",
                      defaultMessage:
                        "{count, plural, one {# more marketplace could not be loaded} other {# more marketplaces could not be loaded}}",
                      values: { count: t },
                    }),
                  })
                : null),
            (y[9] = t),
            (y[10] = p))
          : (p = y[10]),
        y[11] !== s || y[12] !== i || y[13] !== p
          ? ((m = (0, a.jsxs)("div", { className: s, children: [i, p] })),
            (y[11] = s),
            (y[12] = i),
            (y[13] = p),
            (y[14] = m))
          : (m = y[14]),
        y[15] !== n || y[16] !== r || y[17] !== m
          ? ((g = (0, a.jsxs)("div", { className: n, children: [r, m] })),
            (y[15] = n),
            (y[16] = r),
            (y[17] = m),
            (y[18] = g))
          : (g = y[18]),
        y[19] !== A
          ? ((h = () => {
              A()
            }),
            (y[19] = A),
            (y[20] = h))
          : (h = y[20]),
        y[21] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, a.jsx)(o.A, {
              id: "skills.appsPage.marketplace.partialLoadError.retry",
              defaultMessage: "Retry",
            })),
            (y[21] = f))
          : (f = y[21]),
        y[22] !== k || y[23] !== h
          ? ((x = (0, a.jsx)(u.$, { color: "outline", disabled: k, onClick: h, children: f })),
            (y[22] = k),
            (y[23] = h),
            (y[24] = x))
          : (x = y[24]),
        y[25] !== x || y[26] !== d || y[27] !== g
          ? ((b = (0, a.jsxs)("div", { className: d, children: [g, x] })),
            (y[25] = x),
            (y[26] = d),
            (y[27] = g),
            (y[28] = b))
          : (b = y[28]),
        y[29] !== b || y[30] !== c
          ? ((v = (0, a.jsx)("div", { className: c, children: b })), (y[29] = b), (y[30] = c), (y[31] = v))
          : (v = y[31]),
        v
      )
    }
    function t_(e, t) {
      return (0, a.jsxs)(
        "div",
        {
          className: "min-w-0",
          children: [
            (0, a.jsx)("div", { className: "truncate font-mono", children: e.marketplacePath }),
            (0, a.jsx)("div", { className: "break-words", children: e.message }),
          ],
        },
        `${e.marketplacePath}:${t}`,
      )
    }
    var tE = s("oom3"),
      tN = s("Haiv"),
      tL = s("FvYa"),
      tR = s("fUne"),
      tT = s("mUDD"),
      tD = s("v0Gf"),
      tU = s("RNul"),
      tO = s("SqAt"),
      tH = s("C0re")
    let tz = (0, n.vU)(es.u, ({ hostId: e, marketplace: t, roots: s }, { scope: a, queryClient: l }) => ({
        queryKey: [...(0, tH.Tr)(e, "marketplace-removal"), t.name, t.path, s],
        queryFn: async ({ signal: i }) => {
          let { marketplaces: n, marketplaceLoadErrors: r } = await a.query.fetch(Z.Fu, { hostId: e, roots: s }),
            o = r.find((e) => e.marketplacePath === t.path)
          if (null != o) throw Error(o.message)
          return (0, X.RR)({
            hostId: e,
            plugins: (0, X.z0)(n.filter((e) => e.name === t.name)),
            queryClient: l,
            signal: i,
          })
        },
        retry: !1,
        staleTime: 0,
      })),
      tV = (0, eU.YK)({
        retryRemoval: { id: "skills.appsPage.marketplace.removeDialog.retryRemoval", defaultMessage: "Retry" },
        uninstallAndRemove: {
          id: "skills.appsPage.marketplace.removeDialog.uninstallAndRemove",
          defaultMessage: "Uninstall & remove",
        },
        confirm: { id: "skills.appsPage.marketplace.removeDialog.confirm", defaultMessage: "Remove" },
        title: { id: "skills.appsPage.marketplace.removeDialog.title", defaultMessage: 'Remove "{marketplaceName}"?' },
        pluginsError: {
          id: "skills.appsPage.marketplace.removeDialog.pluginsError",
          defaultMessage: "Unable to load installed plugins",
        },
        retryPlugins: { id: "skills.appsPage.marketplace.removeDialog.retryPlugins", defaultMessage: "Retry" },
        loadingPlugins: {
          id: "skills.appsPage.marketplace.removeDialog.loadingPlugins",
          defaultMessage: "Loading installed plugins\u2026",
        },
        noInstalledPlugins: {
          id: "skills.appsPage.marketplace.removeDialog.noInstalledPlugins",
          defaultMessage: "Its plugins will not appear or be available for installation unless you add it again",
        },
        installedPlugins: {
          id: "skills.appsPage.marketplace.removeDialog.installedPlugins",
          defaultMessage:
            "The following plugins will be uninstalled, and can't be re-installed unless you add this marketplace again.",
        },
        uninstalled: { id: "skills.appsPage.marketplace.removeDialog.uninstalled", defaultMessage: "Uninstalled" },
        uninstalling: { id: "skills.appsPage.marketplace.removeDialog.uninstalling", defaultMessage: "Uninstalling" },
        uninstallError: {
          id: "skills.appsPage.marketplace.removeDialog.uninstallError",
          defaultMessage: "Unable to uninstall {pluginName}. Retry to continue",
        },
        removeError: {
          id: "skills.appsPage.marketplace.removeDialog.removeError",
          defaultMessage: "Unable to remove the marketplace. Retry to continue",
        },
        cancel: { id: "skills.appsPage.marketplace.removeDialog.cancel", defaultMessage: "Cancel" },
      })
    function tF(e) {
      let t,
        s,
        i,
        o = (0, l.c)(11),
        { hostId: d, marketplace: c, onOpenChange: u, roots: p } = e
      ;(o[0] !== u ? ((t = () => u(!1)), (o[0] = u), (o[1] = t)) : (t = o[1]),
        o[2] !== d || o[3] !== c || o[4] !== p || o[5] !== t
          ? ((s = { hostId: d, marketplace: c, onRemoved: t, roots: p }),
            (o[2] = d),
            (o[3] = c),
            (o[4] = p),
            (o[5] = t),
            (o[6] = s))
          : (s = o[6]))
      let m = (function (e) {
        let t,
          s,
          a,
          i,
          o,
          d,
          c,
          u,
          p,
          m = (0, l.c)(30),
          { hostId: g, marketplace: h, onRemoved: f, roots: x } = e
        m[0] !== g || m[1] !== h || m[2] !== x
          ? ((t = { hostId: g, marketplace: h, roots: x }), (m[0] = g), (m[1] = h), (m[2] = x), (m[3] = t))
          : (t = m[3])
        let { data: b, error: v, isFetching: y, refetch: j } = (0, n._U)(tz, t)
        m[4] !== g ? ((s = { hostId: g }), (m[4] = g), (m[5] = s)) : (s = m[5])
        let { uninstallPlugin: k } = (0, tg.XV)(s)
        m[6] !== g ? ((a = { hostId: g }), (m[6] = g), (m[7] = a)) : (a = m[7])
        let { removeMarketplace: A } = (0, tg.p9)(a),
          [S, w] = (0, r.useState)(null),
          M = (0, r.useRef)(null)
        ;(m[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = () => () => M.current?.abort()), (o = []), (m[8] = i), (m[9] = o))
          : ((i = m[8]), (o = m[9])),
          (0, r.useEffect)(i, o))
        let P = S?.plugins ?? (y ? void 0 : b),
          C = null == S && null != v
        m[10] !== C ||
        m[11] !== h ||
        m[12] !== f ||
        m[13] !== P ||
        m[14] !== S?.completedCount ||
        m[15] !== A ||
        m[16] !== k
          ? ((d = async () => {
              if (null != M.current || null == P || C) return
              let e = new AbortController()
              M.current = e
              let t = S?.completedCount ?? 0
              w({ plugins: P, completedCount: t, isPending: !0, hasError: !1 })
              try {
                for (let s of P.slice(t))
                  (await k({
                    marketplaceName: s.marketplaceName,
                    pluginDisplayName: (0, tN.V)(s),
                    pluginId: s.plugin.id,
                    pluginName: s.plugin.name,
                    requestPluginId: (0, tO.RQ)(s),
                  }),
                    e.signal.throwIfAborted(),
                    (t += 1),
                    w({ plugins: P, completedCount: t, isPending: !0, hasError: !1 }))
                ;(await A({ marketplaceDisplayName: (0, tw.Zr)(h), marketplaceName: h.name }),
                  e.signal.throwIfAborted(),
                  f())
              } catch {
                e.signal.aborted || w({ plugins: P, completedCount: t, isPending: !1, hasError: !0 })
              }
              M.current = null
            }),
            (m[10] = C),
            (m[11] = h),
            (m[12] = f),
            (m[13] = P),
            (m[14] = S?.completedCount),
            (m[15] = A),
            (m[16] = k),
            (m[17] = d))
          : (d = m[17])
        let I = d,
          _ = S?.completedCount ?? 0,
          E = S?.hasError ?? !1,
          N = S?.isPending ?? !1
        return (
          m[18] !== I
            ? ((c = () => {
                I()
              }),
              (m[18] = I),
              (m[19] = c))
            : (c = m[19]),
          m[20] !== j
            ? ((u = () => {
                j()
              }),
              (m[20] = j),
              (m[21] = u))
            : (u = m[21]),
          m[22] !== C || m[23] !== P || m[24] !== c || m[25] !== u || m[26] !== _ || m[27] !== E || m[28] !== N
            ? ((p = {
                plugins: P,
                hasPluginsError: C,
                completedCount: _,
                hasRemovalError: E,
                isRemoving: N,
                onRemove: c,
                onRetryPlugins: u,
              }),
              (m[22] = C),
              (m[23] = P),
              (m[24] = c),
              (m[25] = u),
              (m[26] = _),
              (m[27] = E),
              (m[28] = N),
              (m[29] = p))
            : (p = m[29]),
          p
        )
      })(s)
      return (
        o[7] !== c || o[8] !== u || o[9] !== m
          ? ((i = (0, a.jsx)(tY, { ...m, marketplace: c, onOpenChange: u })),
            (o[7] = c),
            (o[8] = u),
            (o[9] = m),
            (o[10] = i))
          : (i = o[10]),
        i
      )
    }
    function tY(e) {
      let t,
        s,
        i,
        n,
        r,
        d,
        c,
        p,
        m,
        g,
        h,
        f,
        x,
        b,
        v,
        y,
        j,
        k,
        A = (0, l.c)(58),
        {
          plugins: S,
          completedCount: w,
          hasRemovalError: M,
          hasPluginsError: P,
          isRemoving: C,
          marketplace: I,
          onOpenChange: _,
          onRemove: E,
          onRetryPlugins: N,
        } = e,
        L = null != S && !P && !C,
        R = M ? S?.[w] : null
      if (M) {
        let e
        ;(A[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(o.A, { ...tV.retryRemoval })), (A[0] = e))
          : (e = A[0]),
          (t = e))
      } else if (null != S && S.length > 0) {
        let e
        ;(A[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(o.A, { ...tV.uninstallAndRemove })), (A[1] = e))
          : (e = A[1]),
          (t = e))
      } else {
        let e
        ;(A[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(o.A, { ...tV.confirm })), (A[2] = e))
          : (e = A[2]),
          (t = e))
      }
      A[3] !== C || A[4] !== _
        ? ((s = (e) => {
            C || _(e)
          }),
          (A[3] = C),
          (A[4] = _),
          (A[5] = s))
        : (s = A[5])
      let T = !C
      ;(A[6] !== L || A[7] !== E
        ? ((i = (e) => {
            ;(e.preventDefault(), L && E())
          }),
          (A[6] = L),
          (A[7] = E),
          (A[8] = i))
        : (i = A[8]),
        A[9] !== I ? ((n = (0, tw.Zr)(I)), (A[9] = I), (A[10] = n)) : (n = A[10]),
        A[11] !== n
          ? ((r = (0, a.jsx)(tT.OO, {
              className: "shrink-0",
              children: (0, a.jsx)(tT.c7, {
                title: (0, a.jsx)(tR.L3, {
                  children: (0, a.jsx)(o.A, { ...tV.title, values: { marketplaceName: n } }),
                }),
              }),
            })),
            (A[11] = n),
            (A[12] = r))
          : (r = A[12]),
        A[13] !== P || A[14] !== N
          ? ((d =
              P &&
              (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsx)("p", {
                    role: "alert",
                    className: "text-sm text-danger",
                    children: (0, a.jsx)(o.A, { ...tV.pluginsError }),
                  }),
                  (0, a.jsx)(u.$, {
                    className: "self-start",
                    color: "secondary",
                    onClick: N,
                    children: (0, a.jsx)(o.A, { ...tV.retryPlugins }),
                  }),
                ],
              })),
            (A[13] = P),
            (A[14] = N),
            (A[15] = d))
          : (d = A[15]),
        A[16] !== P || A[17] !== S
          ? ((c = !P && null == S && (0, a.jsx)(e6.j, { children: (0, a.jsx)(o.A, { ...tV.loadingPlugins }) })),
            (A[16] = P),
            (A[17] = S),
            (A[18] = c))
          : (c = A[18]),
        A[19] !== P || A[20] !== S?.length
          ? ((p =
              !P &&
              S?.length === 0 &&
              (0, a.jsx)("p", {
                className: "text-sm text-secondary",
                children: (0, a.jsx)(o.A, { ...tV.noInstalledPlugins }),
              })),
            (A[19] = P),
            (A[20] = S?.length),
            (A[21] = p))
          : (p = A[21]),
        A[22] !== w || A[23] !== P || A[24] !== C || A[25] !== S
          ? ((m =
              !P &&
              null != S &&
              S.length > 0 &&
              (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsx)("p", {
                    className: "shrink-0 text-sm text-secondary",
                    children: (0, a.jsx)(o.A, { ...tV.installedPlugins }),
                  }),
                  (0, a.jsx)(tD.Q, {
                    className: "relative grid min-h-0 flex-1 overflow-hidden",
                    fade: "mask",
                    scrollClassName: "min-h-0 overflow-y-auto",
                    children: (0, a.jsx)("ul", {
                      className: "flex flex-col gap-2 text-sm select-text",
                      "aria-live": "polite",
                      children: S.map((e, t) =>
                        (0, a.jsxs)(
                          "li",
                          {
                            className: "flex items-center gap-2",
                            children: [
                              (0, a.jsx)(tL.R, {
                                className: "size-5 shrink-0",
                                alt: "",
                                logoUrl: e.logoPath,
                                logoDarkUrl: e.logoDarkPath,
                                fallback: (0, a.jsx)(tA.wdY, { className: "text-secondary" }),
                              }),
                              (0, a.jsx)("span", { className: "min-w-0 flex-1 break-words", children: (0, tN.V)(e) }),
                              t < w &&
                                (0, a.jsxs)("span", {
                                  className: "flex shrink-0 items-center gap-1 text-xs text-secondary",
                                  children: [(0, a.jsx)(tA.yIE, {}), (0, a.jsx)(o.A, { ...tV.uninstalled })],
                                }),
                              C &&
                                t === w &&
                                (0, a.jsxs)("span", {
                                  className: "flex shrink-0 items-center gap-1 text-xs text-secondary",
                                  children: [
                                    (0, a.jsx)(tU.y, { className: "icon-xs" }),
                                    (0, a.jsx)(o.A, { ...tV.uninstalling }),
                                  ],
                                }),
                            ],
                          },
                          (0, X.vc)(e),
                        ),
                      ),
                    }),
                  }),
                ],
              })),
            (A[22] = w),
            (A[23] = P),
            (A[24] = C),
            (A[25] = S),
            (A[26] = m))
          : (m = A[26]),
        A[27] !== d || A[28] !== c || A[29] !== p || A[30] !== m
          ? ((g = (0, a.jsxs)(tT.OO, { className: "min-h-0 gap-4", children: [d, c, p, m] })),
            (A[27] = d),
            (A[28] = c),
            (A[29] = p),
            (A[30] = m),
            (A[31] = g))
          : (g = A[31]),
        A[32] !== R || A[33] !== M
          ? ((h =
              M &&
              (0, a.jsx)(tT.OO, {
                className: "shrink-0",
                children: (0, a.jsx)("p", {
                  role: "alert",
                  className: "text-sm text-danger",
                  children:
                    null != R
                      ? (0, a.jsx)(o.A, { ...tV.uninstallError, values: { pluginName: (0, tN.V)(R) } })
                      : (0, a.jsx)(o.A, { ...tV.removeError }),
                }),
              })),
            (A[32] = R),
            (A[33] = M),
            (A[34] = h))
          : (h = A[34]),
        A[35] !== _
          ? ((f = () => {
              _(!1)
            }),
            (A[35] = _),
            (A[36] = f))
          : (f = A[36]),
        A[37] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, a.jsx)(o.A, { ...tV.cancel })), (A[37] = x))
          : (x = A[37]),
        A[38] !== C || A[39] !== f
          ? ((b = (0, a.jsx)(u.$, { color: "secondary", disabled: C, onClick: f, children: x })),
            (A[38] = C),
            (A[39] = f),
            (A[40] = b))
          : (b = A[40]))
      let D = !L
      return (
        A[41] !== t || A[42] !== C || A[43] !== D
          ? ((v = (0, a.jsx)(u.$, { color: "danger", disabled: D, loading: C, type: "submit", children: t })),
            (A[41] = t),
            (A[42] = C),
            (A[43] = D),
            (A[44] = v))
          : (v = A[44]),
        A[45] !== b || A[46] !== v
          ? ((y = (0, a.jsx)(tT.OO, { className: "shrink-0", children: (0, a.jsxs)(tT.Es, { children: [b, v] }) })),
            (A[45] = b),
            (A[46] = v),
            (A[47] = y))
          : (y = A[47]),
        A[48] !== g || A[49] !== h || A[50] !== y || A[51] !== i || A[52] !== r
          ? ((j = (0, a.jsxs)(tT.R4, {
              className: "max-h-[calc(100dvh/var(--codex-window-zoom)-2rem)] overflow-hidden select-none",
              as: "form",
              onSubmit: i,
              children: [r, g, h, y],
            })),
            (A[48] = g),
            (A[49] = h),
            (A[50] = y),
            (A[51] = i),
            (A[52] = r),
            (A[53] = j))
          : (j = A[53]),
        A[54] !== s || A[55] !== j || A[56] !== T
          ? ((k = (0, a.jsx)(tR.lG, { open: !0, onOpenChange: s, showDialogClose: T, size: "compact", children: j })),
            (A[54] = s),
            (A[55] = j),
            (A[56] = T),
            (A[57] = k))
          : (k = A[57]),
        k
      )
    }
    var tB = s("funJ"),
      tW = s("XvU9")
    function t$(e) {
      let t,
        s,
        i,
        u,
        p,
        m,
        g,
        f,
        _,
        L,
        J,
        er,
        eo,
        ed,
        ec,
        eu,
        ep,
        em,
        eg,
        eh,
        ef,
        ex,
        eb,
        ev,
        ey,
        ej,
        ek,
        eA,
        eS,
        ew,
        eM,
        eP,
        eC,
        eI,
        e_,
        eE,
        eN,
        eL,
        eR,
        eT,
        eD = (0, l.c)(105),
        { hostId: eU, initialManageTab: eO, mcpServerCreation: eH, onManageTabSelect: ez, requestedTab: eV } = e,
        eF = (0, n.gh)(es.u),
        eY = (0, j.A)(),
        eB = (0, P.l)(),
        eW = (0, V.U)("(max-width: 1023px)"),
        e$ = (0, d.zy)(),
        eG = (0, d.Zp)(),
        eQ = (0, r.useContext)(c.X)
      eD[0] !== e$.state ? ((t = (0, tE.qC)(e$.state)), (eD[0] = e$.state), (eD[1] = t)) : (t = eD[1])
      let eK = t
      eD[2] !== e$.search || eD[3] !== eK.initialSearchQuery
        ? ((s = (0, tE.a5)(e$.search) ?? eK.initialSearchQuery),
          (eD[2] = e$.search),
          (eD[3] = eK.initialSearchQuery),
          (eD[4] = s))
        : (s = eD[4])
      let eq = s,
        eZ = (0, n.Ul)(ea.lo),
        eJ = (0, Y.I)(),
        eX = (0, B.p8)(),
        e0 = (0, y.jE)(),
        e1 = (0, r.useRef)(null),
        e2 = (0, tu.I)()
      eD[5] !== eU ? ((i = { hostId: eU }), (eD[5] = eU), (eD[6] = i)) : (i = eD[6])
      let e3 = (0, z.J)(i),
        e6 = (0, n._U)(h.V, eU),
        [e5, e4] = (0, r.useState)(eO ?? eK.initialTab),
        e7 = eV ?? e5
      eD[7] !== eK.connectAppId
        ? ((u = () => eK.connectAppId ?? null), (eD[7] = eK.connectAppId), (eD[8] = u))
        : (u = eD[8])
      let [e8, te] = (0, r.useState)(u),
        [tt, ts] = (0, r.useState)(eq ?? ""),
        [ta, tl] = (0, r.useState)(eq ?? ""),
        [ti, tn] = (0, r.useState)(!1),
        [tr, tx] = (0, r.useState)(null),
        [tb, tk] = (0, r.useState)(null),
        { data: tA, isLoading: tS } = (0, O.A)(eU),
        tM = tA?.homeDirectory,
        { installedSkillMetadata: tP, isLoading: tC, markSkillsUpdated: tI, workspaceRoots: t_ } = (0, tW.Cy)(eU)
      eD[9] !== eU ? ((p = { hostId: eU }), (eD[9] = eU), (eD[10] = p)) : (p = eD[10])
      let { isPending: tN, isPlaceholderData: tL } = (0, n._U)(ea.FM, p),
        { canInstallRecommendedSkills: tR, defaultRecommendedRepoRoot: tT } = (0, tW.p1)(eU),
        { errorMessage: tD, isLoading: tU, refresh: tO, skills: tH } = (0, tW.Jc)(tT, eU, tR),
        tz = (0, tw.Pe)({ recommendedSkills: tU || null != tD ? null : tH, skills: tP })
      eD[11] !== e3 || eD[12] !== eU || eD[13] !== t_
        ? ((m = { enabled: e3, hostId: eU, roots: t_ }), (eD[11] = e3), (eD[12] = eU), (eD[13] = t_), (eD[14] = m))
        : (m = eD[14])
      let { data: tV, error: tY, isLoading: t$, refetch: t0 } = (0, Z.Kj)(m)
      eD[15] !== e3 || eD[16] !== eU
        ? ((g = { enabled: e3, hostId: eU }), (eD[15] = e3), (eD[16] = eU), (eD[17] = g))
        : (g = eD[17])
      let t1 = (0, D.H)(g)
      eD[18] !== e3 || eD[19] !== eU
        ? ((f = { enabled: e3, hostId: eU }), (eD[18] = e3), (eD[19] = eU), (eD[20] = f))
        : (f = eD[20])
      let t2 = (0, U.J)(f)
      eD[21] !== e3 || eD[22] !== eU
        ? ((_ = { enabled: e3, hostId: eU }), (eD[21] = e3), (eD[22] = eU), (eD[23] = _))
        : (_ = eD[23])
      let t3 = (0, H.I)(_)
      eD[24] !== t1 || eD[25] !== eU
        ? ((L = { computerUseAvailability: t1, hostId: eU }), (eD[24] = t1), (eD[25] = eU), (eD[26] = L))
        : (L = eD[26])
      let t6 = (0, F.l)(L),
        t5 =
          null == tV
            ? void 0
            : (0, X.PM)({
                plugins: tV,
                isComputerUseAvailable: t1.available,
                isExternalBrowserUseAvailable: t2.available,
                isInAppBrowserUseAvailable: t3.available,
                isMessagesAvailable: t6.available,
              }),
        t4 = tY?.message ?? null,
        t7 = t$ || t1.isLoading || t2.isLoading || t3.isLoading || t6.isLoading
      eD[27] !== t0
        ? ((J = async () => {
            await t0()
          }),
          (eD[27] = t0),
          (eD[28] = J))
        : (J = eD[28])
      let t9 = J,
        { value: t8 } = (0, tc.Fj)("1349514884"),
        { hiddenPluginIds: se } = (0, Q.I4)(t8),
        st = (0, tc.Zj)("1269116100"),
        ss = (0, th.nH)(t5 ?? [], se, eB),
        sa = (0, th.nH)(tV ?? [], se, eB)
      eD[29] !== e$.state ? ((er = (0, td.Ei)(e$.state)), (eD[29] = e$.state), (eD[30] = er)) : (er = eD[30])
      let sl = er,
        si = eU === b.fI ? sl.workspaceRoot : null,
        sn = eU === b.fI && !sl.hasValue,
        sr = (0, n.Ul)(sn ? ea.pY : si)
      eD[31] !== sr || eD[32] !== eU
        ? ((eo = JSON.stringify([eU, sr])), (eD[31] = sr), (eD[32] = eU), (eD[33] = eo))
        : (eo = eD[33])
      let so = eo,
        [sd, sc] = (0, r.useState)(so),
        [su, sp] = (0, r.useState)(null)
      ;(sd !== so && (sc(so), sp(null)),
        eD[34] !== sn || eD[35] !== eU
          ? ((ed = { hostId: eU, useActiveWorkspaceRoot: sn }), (eD[34] = sn), (eD[35] = eU), (eD[36] = ed))
          : (ed = eD[36]))
      let { data: sm } = (0, et.oJ)(si, ed),
        sg = eU === b.fI
      eD[37] !== tN || eD[38] !== tL || eD[39] !== eU || eD[40] !== eZ || eD[41] !== sg || eD[42] !== t_
        ? ((ec = (0, k.Kk)({
            hostId: eU,
            isLocalHost: sg,
            selectedRemoteProject: eZ,
            workspaceRoots: t_,
            areWorkspaceRootsPending: tN,
            isPlaceholderData: tL,
          })),
          (eD[37] = tN),
          (eD[38] = tL),
          (eD[39] = eU),
          (eD[40] = eZ),
          (eD[41] = sg),
          (eD[42] = t_),
          (eD[43] = ec))
        : (ec = eD[43])
      let { cwd: sh, isPending: sf } = ec,
        sx = eU === b.fI ? "fallback-to-workspace" : "preserve-null",
        sb = !sf
      eD[44] !== eU || eD[45] !== sx || eD[46] !== sb
        ? ((eu = { hostId: eU, cwdMode: sx, enabled: sb }), (eD[44] = eU), (eD[45] = sx), (eD[46] = sb), (eD[47] = eu))
        : (eu = eD[47])
      let { data: sv, isError: sy, isPending: sj } = (0, et.PG)(sh, eu),
        sk = sf || sj,
        sA = sk || sy ? void 0 : sv
      eD[48] !== eU ? ((ep = { hostId: eU }), (eD[48] = eU), (eD[49] = ep)) : (ep = eD[49])
      let {
          data: sS,
          hardRefetchAppsList: sw,
          isHardRefetchingAppsList: sM,
          isLoading: sP,
          loadError: sC,
        } = (0, w.Ad)(ep),
        sI = sC?.message ?? null,
        { installPlugin: s_, status: sE, uninstalling: sN } = (0, tm.XY)()
      eD[50] !== eU ? ((em = { hostId: eU }), (eD[50] = eU), (eD[51] = em)) : (em = eD[51])
      let { pendingPluginId: sL, setPluginEnabled: sR } = (0, tg.zQ)(em)
      eD[52] !== eU ? ((eg = { hostId: eU }), (eD[52] = eU), (eD[53] = eg)) : (eg = eD[53])
      let { isUpgradingMarketplaces: sT, pendingUpgradeMarketplaceName: sD, upgradeMarketplaces: sU } = (0, tg.qW)(eg),
        { data: sO } = (0, n._U)(et.I2, eU)
      eD[54] !== eU
        ? ((eh = { hostId: eU, oauthReferrer: "connector_settings" }), (eD[54] = eU), (eD[55] = eh))
        : (eh = eD[55])
      let {
        clearConnectingApp: sH,
        connectingApp: sz,
        connectingOptions: sV,
        handleAppConnectOAuthStarted: sF,
        handleConnectApp: sY,
        isAppConnectPending: sB,
      } = (0, M.t)(eh)
      eD[56] !== eU ? ((ef = { hostId: eU }), (eD[56] = eU), (eD[57] = ef)) : (ef = eD[57])
      let { setAppEnabled: sW, updatingAppId: s$ } = (0, A.J)(ef)
      eD[58] !== sS || eD[59] !== sA || eD[60] !== tr
        ? ((eb =
            null == (ex = null == tr ? null : (sS?.find((e) => e.id === tr) ?? null)) ? null : (0, k.e$)(ex.id, sA)),
          (eD[58] = sS),
          (eD[59] = sA),
          (eD[60] = tr),
          (eD[61] = ex),
          (eD[62] = eb))
        : ((ex = eD[61]), (eb = eD[62]))
      let sG = eb,
        sQ = (0, w.Ys)(tr, sA),
        sK = sQ.isSuccess ? sQ.data.connector : void 0
      eD[63] !== sK ? ((ev = (0, el.No)(sK)), (eD[63] = sK), (eD[64] = ev)) : (ev = eD[64])
      let { data: sq, isError: sZ } = (0, v.S2)(el.Eh, ev),
        sJ = sO?.config
      eD[65] !== sJ ? ((ey = (0, tw.Qv)(sJ)), (eD[65] = sJ), (eD[66] = ey)) : (ey = eD[66])
      let sX = ey,
        s0 = (0, tw.K1)(sO?.config)
      eD[67] !== sS || eD[68] !== e8
        ? ((ej = null == e8 ? null : (sS?.find((e) => e.id === e8) ?? null)),
          (eD[67] = sS),
          (eD[68] = e8),
          (eD[69] = ej))
        : (ej = eD[69])
      let s1 = ej
      eD[70] !== sB || eD[71] !== e8
        ? ((ek = null != e8 && sB(e8)), (eD[70] = sB), (eD[71] = e8), (eD[72] = ek))
        : (ek = eD[72])
      let s2 = ek,
        s3 = tt.trim().toLowerCase()
      eD[73] !== st || eD[74] !== eU
        ? ((eA = { enabled: st, hostId: eU }), (eD[73] = st), (eD[74] = eU), (eD[75] = eA))
        : (eA = eD[75])
      let { data: s6, isLoading: s5 } = (0, q.vW)(eA),
        { plugins: s4 } = (0, th.gL)({
          availablePlugins: ss,
          homeDirectory: tM,
          pluginShares: st && null != s6 ? (0, th.nH)(s6, se, eB) : null,
          storefrontPlugins: (0, th.wu)(ss),
        }),
        s7 = (0, th.iU)({ createdByMePlugins: s4, installedPlugins: sa }),
        s9 = (0, th.cu)({ locale: eY.locale, plugins: s7, query: s3 }),
        s8 = new Set([...ss, ...s4].map(tq)),
        ae = new Set(s7.filter((e) => !s8.has(e.plugin.id)).map(tK)),
        at = (0, tw.sq)({ skills: tz, query: s3 })
      ;(eD[76] !== sS ? ((eS = sS ?? []), (eD[76] = sS), (eD[77] = eS)) : (eS = eD[77]),
        eD[78] !== sA
          ? ((ew = (e) => e.isAccessible || (0, k.yB)(e.id, (0, k.e$)(e.id, sA))), (eD[78] = sA), (eD[79] = ew))
          : (ew = eD[79]))
      let as = eS.filter(ew),
        aa = (0, tw.LJ)({ locale: eY.locale, apps: as, query: s3 }),
        al = as.length,
        ai = Array.from(s0).filter(tQ).length
      eD[80] !== sm?.servers
        ? ((eM = Object.keys(sm?.servers ?? {})), (eD[80] = sm?.servers), (eD[81] = eM))
        : (eM = eD[81])
      let an = { apps: al, marketplace: ai, mcps: eM.length, plugins: s7.length, skills: tz.length },
        ar = st && s5,
        ao = eH?.isAdding
          ? "mcps"
          : (0, tw.Lq)({
              currentTab: e7,
              isCurrentTabLoading: "plugins" === e7 && (t7 || (st && tS) || ar),
              isPluginsEnabled: e3,
              tabCounts: an,
            }),
        ad = (0, tE.NP)(eY, ao),
        ac = "mcps" === ao,
        au = !ac || (e2 && null == su && !eH?.isAdding)
      eD[82] !== sw
        ? ((eP = async () => {
            try {
              await sw()
            } catch {}
          }),
          (eD[82] = sw),
          (eD[83] = eP))
        : (eP = eD[83])
      let ap = eP,
        am = t7 || (st && tS) || ar,
        ag = (0, n.Ul)(ea.Gt)
      eD[84] !== ag ? ((eC = (0, ee.QO)(ag)), (eD[84] = ag), (eD[85] = eC)) : (eC = eD[85])
      let ah = eC
      eD[86] !== sw || eD[87] !== eY || eD[88] !== tI || eD[89] !== tO || eD[90] !== t9 || eD[91] !== eF
        ? ((eI = async () => {
            ;(tn(!0),
              await (async () => {
                try {
                  ;(tI(), await Promise.all([t9(), tO(), sw()]))
                } catch {
                  eF.get(R.Id).danger(
                    eY.formatMessage({
                      id: "skills.page.refreshFailed",
                      defaultMessage: "Failed to refresh skills and apps",
                    }),
                    { errorAnalytics: { toastId: "skills.page.refreshFailed" } },
                  )
                }
              })().finally(() => {
                tn(!1)
              }))
          }),
          (eD[86] = sw),
          (eD[87] = eY),
          (eD[88] = tI),
          (eD[89] = tO),
          (eD[90] = t9),
          (eD[91] = eF),
          (eD[92] = eI))
        : (eI = eD[92])
      let af = eI
      eD[93] !== ez
        ? ((e_ = (e) => {
            ;(e4(e), ez?.(e))
          }),
          (eD[93] = ez),
          (eD[94] = e_))
        : (e_ = eD[94])
      let ax = e_
      eD[95] !== e6 || eD[96] !== eU
        ? ((eE = (e) => (e6 ? (0, $.$W)(e, eU) : (0, $.tK)(e, { hostId: eU }))),
          (eD[95] = e6),
          (eD[96] = eU),
          (eD[97] = eE))
        : (eE = eD[97])
      let ab = eE
      eD[98] !== sU
        ? ((eN = async (e) => {
            try {
              await sU({ marketplaceDisplayName: (0, tw.Zr)(e), marketplaceName: e.name })
            } catch {}
          }),
          (eD[98] = sU),
          (eD[99] = eN))
        : (eN = eD[99])
      let av = eN
      ;(eD[100] === Symbol.for("react.memo_cache_sentinel")
        ? ((eL = {
            accelerator: "CmdOrCtrl+F",
            enabled: !0,
            capture: !1,
            ignoreWithin: "input, textarea, select, [contenteditable]:not([contenteditable=false])",
            onKeyDown(e) {
              null != e1.current && (e.preventDefault(), e1.current.focus())
            },
          }),
          (eD[100] = eL))
        : (eL = eD[100]),
        (0, W.EE)(eL),
        eD[101] !== eY
          ? ((eR = eY.formatMessage({
              id: "skills.appsPage.manageTabs.ariaLabel",
              defaultMessage: "Manage extensions",
            })),
            (eD[101] = eY),
            (eD[102] = eR))
          : (eR = eD[102]))
      let ay = eR,
        aj = "plugins" === ao
      return (
        eD[103] !== ay ? ((eT = (0, a.jsx)(T.Q, { title: ay })), (eD[103] = ay), (eD[104] = eT)) : (eT = eD[104]),
        (0, a.jsxs)("div", {
          className: "flex h-full min-h-0 flex-col",
          children: [
            eT,
            (0, a.jsx)("div", {
              className: "flex min-h-0 flex-1 flex-col text-base select-none",
              children:
                e3 || "mcps" === ao
                  ? (0, a.jsx)(a.Fragment, {
                      children: (0, a.jsxs)("div", {
                        className: aj
                          ? "min-h-0 flex-1 overflow-hidden [[data-settings-panel]_&]:overflow-visible"
                          : "flex-1 overflow-hidden",
                        children: [
                          (0, a.jsx)(E.P, {
                            className: "flex h-full w-full flex-1 flex-col gap-0",
                            children: (0, a.jsxs)(ei.P, {
                              embedded: !0,
                              fullWidth: !0,
                              children: [
                                (0, a.jsxs)("div", {
                                  className: "flex flex-wrap items-center justify-between gap-3",
                                  children: [
                                    (0, a.jsx)(tX, {
                                      currentTab: ao,
                                      showNonMcpTabs: e3,
                                      tabCounts: an,
                                      onSelectTab: ax,
                                    }),
                                    eW
                                      ? null
                                      : (0, a.jsx)("div", {
                                          className: "h-page-search w-56 min-w-0",
                                          children:
                                            au &&
                                            (0, a.jsx)(N.s, {
                                              id: "plugins-page-manage-search",
                                              inputRef: e1,
                                              label: ad.searchLabel,
                                              onSearchQueryChange: ac ? tl : ts,
                                              placeholder: ad.searchPlaceholder,
                                              searchQuery: ac ? ta : tt,
                                              variant: "settings",
                                            }),
                                        }),
                                  ],
                                }),
                                (0, a.jsxs)("div", {
                                  className: "flex min-h-0 flex-1 flex-col",
                                  children: [
                                    "plugins" === ao
                                      ? (0, a.jsx)(K.S, {
                                          extendPanelRows: aj,
                                          presentation: "settings",
                                          errorMessage: t4,
                                          hostId: eU,
                                          pluginInstallationStatus: sE,
                                          isLoading: am,
                                          getPluginDetailTo: ab,
                                          onOpenPluginDetails: (e, t) =>
                                            (0, G.y)(t, () =>
                                              eQ(() => {
                                                eG(ab(e))
                                              }),
                                            ),
                                          plugins: s9,
                                          unavailablePluginIds: ae,
                                          onInstallPlugin: (e) => {
                                            s_(e, {
                                              activeProject: ah,
                                              hostId: eU,
                                              marketplaceAnalytics: tp.F.settings,
                                              onSuccess: t9,
                                            })
                                          },
                                          onToggleInstalledPluginEnabled: sR,
                                          pendingPluginId: sL,
                                          uninstalling: sN,
                                          reducedMotion: eJ,
                                          emptyStateTitle: (0, a.jsx)(o.A, {
                                            id: "skills.appsPage.empty.plugins",
                                            defaultMessage: "No plugins found",
                                          }),
                                        })
                                      : "skills" === ao
                                        ? (0, a.jsx)(tB.j, {
                                            gap: "compact",
                                            hostId: eU,
                                            installedStateAction: "toggle",
                                            isLoading: tC || tU,
                                            isSingleColumn: !0,
                                            roots: t_,
                                            skillEntries: at,
                                            useCompactEmptyState: !0,
                                            onSkillsUpdated: tI,
                                          })
                                        : "mcps" === ao
                                          ? null
                                          : "marketplace" === ao
                                            ? (0, a.jsx)(tJ, {
                                                configuredMarketplaceNames: s0,
                                                configuredGitMarketplaceNames: sX,
                                                hostId: eU,
                                                isRefreshingPage: ti,
                                                isUpgradingMarketplaces: sT,
                                                onUpgradeMarketplace: (e) => {
                                                  av(e)
                                                },
                                                onRemoveMarketplace: (e) => {
                                                  tk({ hostId: eU, marketplace: e, roots: t_ })
                                                },
                                                onRetry: af,
                                                pendingUpgradeMarketplaceName: sD,
                                                searchQuery: s3,
                                              })
                                            : null == sS
                                              ? (0, a.jsx)(ty, {
                                                  errorMessage: sI,
                                                  isLoading: sP,
                                                  isRetrying: sM,
                                                  onRetry: ap,
                                                })
                                              : (0, a.jsxs)("div", {
                                                  className: "flex flex-col gap-6",
                                                  children: [
                                                    null != sI
                                                      ? (0, a.jsx)(tv, {
                                                          errorMessage: sI,
                                                          isRetrying: sM,
                                                          onRetry: ap,
                                                        })
                                                      : null,
                                                    (0, a.jsx)(tj, {
                                                      apps: aa,
                                                      effectiveConfig: sA,
                                                      emptyStateTitle:
                                                        0 === as.length
                                                          ? (0, a.jsx)(o.A, {
                                                              id: "skills.appsPage.empty.installedApps",
                                                              defaultMessage: "No installed apps",
                                                            })
                                                          : (0, a.jsx)(o.A, {
                                                              id: "search.empty.title",
                                                              defaultMessage: "No results found",
                                                            }),
                                                      installedStateAction: "toggle",
                                                      isConfigPending: sk,
                                                      useCompactEmptyState: !0,
                                                      isAppConnectPending: sB,
                                                      updatingAppId: s$,
                                                      onInstallApp: async (e) => {
                                                        ;(te(null), await sY(e))
                                                      },
                                                      onOpenAppTools: (e) => {
                                                        tx(e.id)
                                                      },
                                                      onSetAppEnabled: sW,
                                                    }),
                                                  ],
                                                }),
                                    (0, a.jsx)(
                                      "div",
                                      {
                                        hidden: "mcps" !== ao,
                                        className: "flex min-h-0 flex-1 flex-col",
                                        children: (0, a.jsx)(x.ek, {
                                          entry: to.$,
                                          anchored: "mcps" === ao,
                                          className: "flex min-h-0 flex-1 flex-col",
                                          children: (0, a.jsx)(e9, {
                                            creation: eH,
                                            cwd: si,
                                            editingServer: su,
                                            hostId: eU,
                                            isActive: "mcps" === ao,
                                            onEditingServerChange: sp,
                                            searchQuery: ta,
                                            useActiveWorkspaceRoot: sn,
                                          }),
                                        }),
                                      },
                                      so,
                                    ),
                                  ],
                                }),
                              ],
                            }),
                          }),
                          null != tb &&
                            (0, a.jsx)(
                              tF,
                              {
                                hostId: tb.hostId,
                                marketplace: tb.marketplace,
                                roots: tb.roots,
                                onOpenChange: (e) => {
                                  e || tk(null)
                                },
                              },
                              `${tb.hostId}:${tb.marketplace.name}`,
                            ),
                          (0, a.jsx)(en.Z, {
                            app: sz ?? s1,
                            appConnectOptions: sV,
                            hostId: eU,
                            isCompletingConnection: s2,
                            onOpenChange: (e) => {
                              e || (sH(), te(null))
                            },
                            onOAuthStarted: (e) => sF({ ...e, appConnectOptions: sV }),
                            onConnected: () => {
                              ;(te(null), (0, S.U)({ hostId: eU, queryClient: e0, refreshAppsList: sw }).catch(tG))
                            },
                          }),
                          (0, a.jsx)(tf.B, {
                            app: ex,
                            refreshLinkId: sZ ? void 0 : sq,
                            appRestriction: sG,
                            errorMessage: sQ.error?.message ?? null,
                            isConfigPending: sk,
                            isLoading: sQ.isLoading,
                            onOpenChange: (e) => {
                              e || tx(null)
                            },
                            onSetAppEnabled: sW,
                            onTryInChat: (e) => {
                              eX({
                                activeProject: ah,
                                prefillPrompt: `[@${e.name}](${(0, I.b4)((0, C.nw)(e.id))})`,
                                startInSidebar: !0,
                              })
                            },
                            tools: sQ.data?.tools ?? [],
                            events: sQ.data?.events ?? [],
                            updatingAppId: s$,
                          }),
                        ],
                      }),
                    })
                  : (0, a.jsx)(tZ, {}),
            }),
          ],
        })
      )
    }
    function tG(e) {
      e4.v.error("Failed to refresh apps after directory app connect", { safe: {}, sensitive: { error: e } })
    }
    function tQ(e) {
      return !(0, X._s)(e)
    }
    function tK(e) {
      return e.plugin.id
    }
    function tq(e) {
      return e.plugin.id
    }
    function tZ() {
      let e,
        t = (0, l.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)("div", {
              className: "flex min-h-0 flex-1 items-center justify-center",
              children: (0, a.jsx)(_.A, {
                title: (0, a.jsx)(o.A, {
                  id: "skills.appsPage.pluginsUnsupportedHost.title",
                  defaultMessage: "Plugins are not available for this host",
                }),
                description: (0, a.jsx)(o.A, {
                  id: "skills.appsPage.pluginsUnsupportedHost.description",
                  defaultMessage: "Choose another host to browse and manage plugins",
                }),
              }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function tJ(e) {
      let t,
        s,
        i,
        r,
        o,
        d = (0, l.c)(24),
        {
          configuredGitMarketplaceNames: c,
          configuredMarketplaceNames: u,
          hostId: p,
          isRefreshingPage: m,
          isUpgradingMarketplaces: g,
          onRemoveMarketplace: h,
          onRetry: f,
          onUpgradeMarketplace: x,
          pendingUpgradeMarketplaceName: b,
          searchQuery: v,
        } = e,
        { data: y, error: j, isLoading: k, isFetching: A, refetch: S } = (0, n._U)(J.M, p)
      ;(d[0] !== y?.marketplaces ? ((t = y?.marketplaces ?? []), (d[0] = y?.marketplaces), (d[1] = t)) : (t = d[1]),
        d[2] !== u || d[3] !== v || d[4] !== t
          ? ((s = (0, tw.HZ)({ configuredMarketplaceNames: u, marketplaces: t, query: v })),
            (d[2] = u),
            (d[3] = v),
            (d[4] = t),
            (d[5] = s))
          : (s = d[5]))
      let w = s,
        M = j?.message ?? null,
        P = m || A
      return (
        d[6] !== y?.marketplaceLoadErrors
          ? ((i = y?.marketplaceLoadErrors ?? []), (d[6] = y?.marketplaceLoadErrors), (d[7] = i))
          : (i = d[7]),
        d[8] !== f || d[9] !== S
          ? ((r = async () => {
              await Promise.all([f(), S()])
            }),
            (d[8] = f),
            (d[9] = S),
            (d[10] = r))
          : (r = d[10]),
        d[11] !== c ||
        d[12] !== u ||
        d[13] !== k ||
        d[14] !== g ||
        d[15] !== w ||
        d[16] !== h ||
        d[17] !== x ||
        d[18] !== b ||
        d[19] !== M ||
        d[20] !== P ||
        d[21] !== i ||
        d[22] !== r
          ? ((o = (0, a.jsx)(tM, {
              configuredGitMarketplaceNames: c,
              configuredMarketplaceNames: u,
              errorMessage: M,
              isLoading: k,
              isRetrying: P,
              isUpgradingMarketplaces: g,
              marketplaceLoadErrors: i,
              marketplaces: w,
              onRemoveMarketplace: h,
              onRetry: r,
              onUpgradeMarketplace: x,
              pendingUpgradeMarketplaceName: b,
            })),
            (d[11] = c),
            (d[12] = u),
            (d[13] = k),
            (d[14] = g),
            (d[15] = w),
            (d[16] = h),
            (d[17] = x),
            (d[18] = b),
            (d[19] = M),
            (d[20] = P),
            (d[21] = i),
            (d[22] = r),
            (d[23] = o))
          : (o = d[23]),
        o
      )
    }
    function tX(e) {
      let t,
        s,
        i,
        n,
        r,
        o,
        d,
        c,
        u,
        p,
        m,
        g,
        h,
        f,
        x = (0, l.c)(41),
        { currentTab: b, onSelectTab: v, showNonMcpTabs: y, tabCounts: k } = e,
        A = (0, j.A)(),
        S = k.plugins
      ;(x[0] !== A
        ? ((t = A.formatMessage({ id: "skills.appsPage.manageTab.plugins", defaultMessage: "Plugins" })),
          (x[0] = A),
          (x[1] = t))
        : (t = x[1]),
        x[2] !== t || x[3] !== k.plugins
          ? ((s = { count: S, id: "plugins", label: t }), (x[2] = t), (x[3] = k.plugins), (x[4] = s))
          : (s = x[4]))
      let w = k.apps
      ;(x[5] !== A
        ? ((i = A.formatMessage({ id: "skills.appsPage.manageTab.apps", defaultMessage: "Apps" })),
          (x[5] = A),
          (x[6] = i))
        : (i = x[6]),
        x[7] !== i || x[8] !== k.apps
          ? ((n = { count: w, id: "apps", label: i }), (x[7] = i), (x[8] = k.apps), (x[9] = n))
          : (n = x[9]))
      let M = k.mcps
      ;(x[10] !== A
        ? ((r = A.formatMessage({ id: "skills.appsPage.manageTab.mcps", defaultMessage: "MCPs" })),
          (x[10] = A),
          (x[11] = r))
        : (r = x[11]),
        x[12] !== r || x[13] !== k.mcps
          ? ((o = { count: M, id: "mcps", label: r }), (x[12] = r), (x[13] = k.mcps), (x[14] = o))
          : (o = x[14]))
      let P = k.skills
      ;(x[15] !== A
        ? ((d = A.formatMessage({ id: "skills.appsPage.manageTab.skills", defaultMessage: "Skills" })),
          (x[15] = A),
          (x[16] = d))
        : (d = x[16]),
        x[17] !== d || x[18] !== k.skills
          ? ((c = { count: P, id: "skills", label: d }), (x[17] = d), (x[18] = k.skills), (x[19] = c))
          : (c = x[19]))
      let C = k.marketplace
      ;(x[20] !== A
        ? ((u = A.formatMessage({ id: "skills.appsPage.manageTab.marketplace", defaultMessage: "Marketplace" })),
          (x[20] = A),
          (x[21] = u))
        : (u = x[21]),
        x[22] !== u || x[23] !== k.marketplace
          ? ((p = { count: C, id: "marketplace", label: u }), (x[22] = u), (x[23] = k.marketplace), (x[24] = p))
          : (p = x[24]),
        x[25] !== c || x[26] !== p || x[27] !== s || x[28] !== n || x[29] !== o
          ? ((m = [s, n, o, c, p]), (x[25] = c), (x[26] = p), (x[27] = s), (x[28] = n), (x[29] = o), (x[30] = m))
          : (m = x[30]))
      let I = m
      return (
        x[31] !== A
          ? ((g = A.formatMessage({ id: "skills.appsPage.manageTabs.ariaLabel", defaultMessage: "Manage extensions" })),
            (x[31] = A),
            (x[32] = g))
          : (g = x[32]),
        x[33] !== y || x[34] !== I
          ? ((h = I.filter((e) => "mcps" === e.id || (y && e.count > 0)).map(t0)),
            (x[33] = y),
            (x[34] = I),
            (x[35] = h))
          : (h = x[35]),
        x[36] !== b || x[37] !== v || x[38] !== g || x[39] !== h
          ? ((f = (0, a.jsx)(L.T, { ariaLabel: g, options: h, selectedId: b, size: "toolbar", onSelect: v })),
            (x[36] = b),
            (x[37] = v),
            (x[38] = g),
            (x[39] = h),
            (x[40] = f))
          : (f = x[40]),
        f
      )
    }
    function t0(e) {
      return {
        id: e.id,
        label: (0, a.jsxs)(a.Fragment, {
          children: [e.label, (0, a.jsx)("span", { className: "ms-0.5 text-tertiary", children: e.count })],
        }),
      }
    }
    var t1 = s("CV1W"),
      t2 = s("fnPc"),
      t3 = s("ueRx")
    let t6 = (0, m._)(
      async () =>
        (
          await Promise.all([
            s.e(868961),
            s.e(442291),
            s.e(348103),
            s.e(358012),
            s.e(584510),
            s.e(843494),
            s.e(375885),
            s.e(346703),
          ]).then(() => s("xIJa"))
        ).PluginDetailSettingsRoutes,
      { fallback: (0, a.jsx)(t3.M, { section: "plugins-settings" }), propagateLoadError: !0 },
    )
    function t5(e) {
      let t,
        s,
        p,
        m,
        v,
        y,
        j,
        k,
        A,
        S,
        w,
        M,
        P,
        C,
        I = (0, l.c)(42)
      I[0] !== e ? ((t = void 0 === e ? {} : e), (I[0] = e), (I[1] = t)) : (t = I[1])
      let { manageOnly: _ } = t,
        E = void 0 !== _ && _,
        { selectedHostId: N } = (0, t2.D8)(),
        L = (0, d.zy)(),
        R = (0, d.Zp)(),
        T = (0, r.useContext)(c.X),
        D = (0, d.RQ)("/settings/plugins-settings/*"),
        U = (0, n._U)(h.V, b.fI),
        [O, H] = (0, r.useState)("plugins")
      I[2] !== L.search ? ((s = new URLSearchParams(L.search).get("tab")), (I[2] = L.search), (I[3] = s)) : (s = I[3])
      let z = s,
        V = "mcps" === z || "skills" === z ? z : void 0,
        [F, Y] = (0, r.useState)(!1)
      if (D?.params["*"]) {
        let e
        return (
          I[4] !== U
            ? ((e = U ? (0, a.jsx)(t6, {}) : (0, a.jsx)(d.C5, { replace: !0, to: (0, t1.i4)() })),
              (I[4] = U),
              (I[5] = e))
            : (e = I[5]),
          e
        )
      }
      let B = E ? "mcps" : "plugins"
      ;(I[6] !== F || I[7] !== E
        ? ((p = E ? void 0 : { isAdding: F, onClose: () => Y(!1) }), (I[6] = F), (I[7] = E), (I[8] = p))
        : (p = I[8]),
        I[9] !== L || I[10] !== R || I[11] !== V
          ? ((m = (e) => {
              if ((H(e), null != V && e !== V)) {
                let e = new URLSearchParams(L.search)
                ;(e.delete("tab"), R({ ...L, search: e.toString() }, { replace: !0, state: L.state }))
              }
            }),
            (I[9] = L),
            (I[10] = R),
            (I[11] = V),
            (I[12] = m))
          : (m = I[12]),
        I[13] !== V || I[14] !== N || I[15] !== B || I[16] !== p || I[17] !== m
          ? ((v = (0, a.jsx)(t$, {
              hostId: N,
              initialManageTab: B,
              mcpServerCreation: p,
              requestedTab: V,
              onManageTabSelect: m,
            })),
            (I[13] = V),
            (I[14] = N),
            (I[15] = B),
            (I[16] = p),
            (I[17] = m),
            (I[18] = v))
          : (v = I[18]))
      let W = v
      return E
        ? W
        : (I[19] === Symbol.for("react.memo_cache_sentinel")
            ? ((y = (0, a.jsx)(e5.s, { slug: "plugins-settings" })),
              (j = (0, a.jsx)(o.A, {
                id: "settings.section.plugins-settings.subtitle",
                defaultMessage: "Manage plugins, skills, and MCPs",
              })),
              (I[19] = y),
              (I[20] = j))
            : ((y = I[19]), (j = I[20])),
          I[21] !== R || I[22] !== T || I[23] !== V || I[24] !== N || I[25] !== O
            ? ((k = (e) => {
                T(() => {
                  R("/plugins", {
                    state: {
                      initialHostId: N,
                      initialTab: (V ?? O) === "skills" ? "skills" : "plugins",
                      pluginDirectoryEntrypoint:
                        i.CodexPluginDirectoryEntrypoint.CODEX_PLUGIN_DIRECTORY_ENTRYPOINT_SETTINGS,
                    },
                  })
                })
              }),
              (I[21] = R),
              (I[22] = T),
              (I[23] = V),
              (I[24] = N),
              (I[25] = O),
              (I[26] = k))
            : (k = I[26]),
          I[27] === Symbol.for("react.memo_cache_sentinel")
            ? ((A = (0, a.jsx)(x.Ct, { title: f.k1.title })), (I[27] = A))
            : (A = I[27]),
          I[28] !== k
            ? ((S = (0, a.jsx)(x.ek, {
                entry: f.k1,
                children: (0, a.jsx)(u.$, { color: "outline", size: "toolbar", onClick: k, children: A }),
              })),
              (I[28] = k),
              (I[29] = S))
            : (S = I[29]),
          I[30] !== F || I[31] !== T
            ? ((w = () => {
                F || T(() => Y(!0))
              }),
              (I[30] = F),
              (I[31] = T),
              (I[32] = w))
            : (w = I[32]),
          I[33] !== N || I[34] !== w
            ? ((M = (0, a.jsx)(g.o, {
                mode: "manage",
                hostId: N,
                onAddMcpServer: w,
                source: i.CodexPluginSource.CODEX_PLUGIN_SOURCE_OTHER,
              })),
              (I[33] = N),
              (I[34] = w),
              (I[35] = M))
            : (M = I[35]),
          I[36] !== S || I[37] !== M
            ? ((P = (0, a.jsxs)("div", { className: "flex items-center gap-2", children: [S, M] })),
              (I[36] = S),
              (I[37] = M),
              (I[38] = P))
            : (P = I[38]),
          I[39] !== W || I[40] !== P
            ? ((C = (0, a.jsx)(ei.P, { title: y, subtitle: j, action: P, children: W })),
              (I[39] = W),
              (I[40] = P),
              (I[41] = C))
            : (C = I[41]),
          C)
    }
  },
  pO0d(e, t, s) {
    var a = s("alUj"),
      l = s("niyd"),
      i = s("VsZQ"),
      n = s("Uokk"),
      r = s("AWNZ"),
      o = s("DDOY")
    function d(e, t) {
      return void 0 !== t || null == e.description ? t : (0, a.jsx)(c, { title: e.description })
    }
    function c(e) {
      let t,
        s = (0, l.c)(2),
        { title: i } = e
      return (
        s[0] !== i
          ? ((t =
              "localizedText" in i ? (0, a.jsx)(a.Fragment, { children: i.localizedText }) : (0, a.jsx)(n.A, { ...i })),
            (s[0] = i),
            (s[1] = t))
          : (t = s[1]),
        t
      )
    }
    s.d(
      t,
      {},
      {
        Ct: c,
        GC: function (e) {
          let t,
            s,
            i,
            n,
            o,
            u,
            p,
            m,
            g,
            h = (0, l.c)(19)
          h[0] !== e
            ? (({ entry: s, anchored: o, description: t, renderLabel: n, ...i } = e),
              (h[0] = e),
              (h[1] = t),
              (h[2] = s),
              (h[3] = i),
              (h[4] = n),
              (h[5] = o))
            : ((t = h[1]), (s = h[2]), (i = h[3]), (n = h[4]), (o = h[5]))
          let f = void 0 === o || o
          h[6] !== s.title ? ((u = (0, a.jsx)(c, { title: s.title })), (h[6] = s.title), (h[7] = u)) : (u = h[7])
          let x = u,
            b = f ? s.id : void 0
          return (
            h[8] !== x || h[9] !== n ? ((p = null == n ? x : n(x)), (h[8] = x), (h[9] = n), (h[10] = p)) : (p = h[10]),
            h[11] !== t || h[12] !== s ? ((m = d(s, t)), (h[11] = t), (h[12] = s), (h[13] = m)) : (m = h[13]),
            h[14] !== i || h[15] !== b || h[16] !== p || h[17] !== m
              ? ((g = (0, a.jsx)(r.ic, { ...i, searchAnchor: b, label: p, description: m })),
                (h[14] = i),
                (h[15] = b),
                (h[16] = p),
                (h[17] = m),
                (h[18] = g))
              : (g = h[18]),
            g
          )
        },
        ek: function (e) {
          let t,
            s,
            n = (0, l.c)(8),
            { entry: r, anchored: d, className: c, children: u } = e,
            p = void 0 === d || d,
            m = (0, i.A)()
          return (
            n[0] !== p || n[1] !== r || n[2] !== m
              ? ((t = p && {
                  id: r.id,
                  "data-settings-search-entry": r.id,
                  tabIndex: -1,
                  role: "group",
                  "aria-label": (0, o.hz)(m, r.title),
                }),
                (n[0] = p),
                (n[1] = r),
                (n[2] = m),
                (n[3] = t))
              : (t = n[3]),
            n[4] !== u || n[5] !== c || n[6] !== t
              ? ((s = (0, a.jsx)("div", { ...t, className: c, children: u })),
                (n[4] = u),
                (n[5] = c),
                (n[6] = t),
                (n[7] = s))
              : (s = n[7]),
            s
          )
        },
        iu: function (e) {
          let t,
            s,
            i,
            n = (0, l.c)(6)
          return (
            n[0] !== e ? (({ action: t, ...s } = e), (n[0] = e), (n[1] = t), (n[2] = s)) : ((t = n[1]), (s = n[2])),
            n[3] !== t || n[4] !== s
              ? ((i = (0, a.jsx)(r.ic, { ...s, control: t })), (n[3] = t), (n[4] = s), (n[5] = i))
              : (i = n[5]),
            i
          )
        },
        kk: function (e) {
          let t,
            s,
            i,
            n,
            o,
            u,
            p,
            m,
            g,
            h = (0, l.c)(19)
          h[0] !== e
            ? (({ entry: s, anchored: o, description: t, renderLabel: n, ...i } = e),
              (h[0] = e),
              (h[1] = t),
              (h[2] = s),
              (h[3] = i),
              (h[4] = n),
              (h[5] = o))
            : ((t = h[1]), (s = h[2]), (i = h[3]), (n = h[4]), (o = h[5]))
          let f = void 0 === o || o
          h[6] !== s.title ? ((u = (0, a.jsx)(c, { title: s.title })), (h[6] = s.title), (h[7] = u)) : (u = h[7])
          let x = u,
            b = f ? s.id : void 0
          return (
            h[8] !== x || h[9] !== n ? ((p = null == n ? x : n(x)), (h[8] = x), (h[9] = n), (h[10] = p)) : (p = h[10]),
            h[11] !== t || h[12] !== s ? ((m = d(s, t)), (h[11] = t), (h[12] = s), (h[13] = m)) : (m = h[13]),
            h[14] !== i || h[15] !== b || h[16] !== p || h[17] !== m
              ? ((g = (0, a.jsx)(r.kG, { ...i, searchAnchor: b, label: p, description: m })),
                (h[14] = i),
                (h[15] = b),
                (h[16] = p),
                (h[17] = m),
                (h[18] = g))
              : (g = h[18]),
            g
          )
        },
      },
    )
  },
  BSnr(e, t, s) {
    s.d(t, { X: () => n })
    var a = s("alUj"),
      l = s("niyd"),
      i = s("on57")
    let n = Object.assign(
      function (e) {
        let t,
          s,
          n = (0, l.c)(6),
          { children: r, id: o, className: d } = e
        return (
          n[0] !== d ? ((t = (0, i.A)("flex flex-col", d)), (n[0] = d), (n[1] = t)) : (t = n[1]),
          n[2] !== r || n[3] !== o || n[4] !== t
            ? ((s = (0, a.jsx)("section", { id: o, className: t, children: r })),
              (n[2] = r),
              (n[3] = o),
              (n[4] = t),
              (n[5] = s))
            : (s = n[5]),
          s
        )
      },
      {
        Header: function (e) {
          let t,
            s,
            n,
            r,
            o,
            d,
            c,
            u = (0, l.c)(36),
            {
              title: p,
              subtitle: m,
              actions: g,
              actionsAlignment: h,
              className: f,
              size: x,
              showDivider: b,
              titleGap: v,
              spacing: y,
              subtitlePlacement: j,
              subtitleWrap: k,
            } = e,
            A = void 0 === x ? "default" : x,
            S = void 0 === y ? "default" : y,
            w = void 0 === j ? "below-title" : j,
            M = void 0 === k ? "balance" : k,
            P = null != p,
            C = null != m,
            I = null != g,
            _ = "compact" === A
          u[0] !== _ || u[1] !== A || u[2] !== m || u[3] !== w || u[4] !== M
            ? ((t = m
                ? (0, a.jsx)("div", {
                    className: (0, i.A)(
                      "font-normal text-secondary group-data-[density=compact]/settings:text-wrap",
                      "balance" === M ? "text-balance" : "text-wrap",
                      _ && "text-xs leading-4",
                      "overview" === A && "text-settings-overview-subtitle",
                      !_ && "overview" !== A && "text-sm leading-[18px]",
                      "below-header" === w && "w-full",
                    ),
                    children: m,
                  })
                : null),
              (u[0] = _),
              (u[1] = A),
              (u[2] = m),
              (u[3] = w),
              (u[4] = M),
              (u[5] = t))
            : (t = u[5])
          let E = t
          if (!P && !C && !I) {
            let e
            return (
              u[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(a.Fragment, {})), (u[6] = e))
                : (e = u[6]),
              e
            )
          }
          let N =
              P &&
              (void 0 === b || b) &&
              "overview" !== A &&
              "[[data-settings-panel]_&]:border-b [[data-settings-panel]_&]:border-default",
            L = "below-header" === w ? "flex-wrap gap-x-4 gap-y-0.5" : "gap-4",
            R = C && "compact" === S && "pb-2",
            T = C && "compact" !== S && "pb-3",
            D = !C && "overview" === A && "items-center pb-3"
          u[7] !== f ||
          u[8] !== C ||
          u[9] !== _ ||
          u[10] !== A ||
          u[11] !== S ||
          u[12] !== R ||
          u[13] !== T ||
          u[14] !== D ||
          u[15] !== N ||
          u[16] !== L
            ? ((s = (0, i.A)(
                "flex justify-between group-data-[density=compact]/settings:min-h-0 group-data-[density=compact]/settings:pb-3",
                N,
                L,
                R,
                T,
                D,
                !C &&
                  "overview" !== A &&
                  (0, i.A)("items-center pb-1.5", "compact" === S ? "min-h-8" : "min-h-toolbar"),
                C && _ && "items-center",
                C && !_ && "items-start",
                f,
              )),
              (u[7] = f),
              (u[8] = C),
              (u[9] = _),
              (u[10] = A),
              (u[11] = S),
              (u[12] = R),
              (u[13] = T),
              (u[14] = D),
              (u[15] = N),
              (u[16] = L),
              (u[17] = s))
            : (s = u[17])
          let U =
            "none" === (void 0 === v ? "default" : v)
              ? "gap-0"
              : "gap-0.5 group-data-[density=compact]/settings:gap-0.75"
          ;(u[18] !== U ? ((n = (0, i.A)("flex min-w-0 flex-1 flex-col", U)), (u[18] = U), (u[19] = n)) : (n = u[19]),
            u[20] !== C || u[21] !== A || u[22] !== p
              ? ((r = p
                  ? (0, a.jsx)("div", {
                      className: (0, i.A)(
                        "text-default group-data-[density=compact]/settings:text-lg group-data-[density=compact]/settings:leading-5",
                        "overview" === A ? "text-settings-overview-title font-settings-overview" : "font-medium",
                        "compact" === A && "text-sm leading-[18px]",
                        ("large" === A || ("default" === A && C)) && "text-lg",
                        ("base" === A || ("default" === A && !C)) && "text-base",
                      ),
                      children: p,
                    })
                  : null),
                (u[20] = C),
                (u[21] = A),
                (u[22] = p),
                (u[23] = r))
              : (r = u[23]))
          let O = "below-title" === w ? E : null
          ;(u[24] !== n || u[25] !== r || u[26] !== O
            ? ((o = (0, a.jsxs)("div", { className: n, children: [r, O] })),
              (u[24] = n),
              (u[25] = r),
              (u[26] = O),
              (u[27] = o))
            : (o = u[27]),
            u[28] !== g || u[29] !== h
              ? ((d = g
                  ? (0, a.jsx)("div", {
                      className: (0, i.A)("flex items-center gap-2", "end" === h && "self-end"),
                      children: g,
                    })
                  : null),
                (u[28] = g),
                (u[29] = h),
                (u[30] = d))
              : (d = u[30]))
          let H = "below-header" === w ? E : null
          return (
            u[31] !== s || u[32] !== o || u[33] !== d || u[34] !== H
              ? ((c = (0, a.jsxs)("div", { className: s, children: [o, d, H] })),
                (u[31] = s),
                (u[32] = o),
                (u[33] = d),
                (u[34] = H),
                (u[35] = c))
              : (c = u[35]),
            c
          )
        },
        Content: function (e) {
          let t,
            s,
            n = (0, l.c)(5),
            { children: r, className: o } = e
          return (
            n[0] !== o ? ((t = (0, i.A)("flex flex-col gap-1.5", o)), (n[0] = o), (n[1] = t)) : (t = n[1]),
            n[2] !== r || n[3] !== t
              ? ((s = (0, a.jsx)("div", { className: t, children: r })), (n[2] = r), (n[3] = t), (n[4] = s))
              : (s = n[4]),
            s
          )
        },
        Footer: function (e) {
          let t,
            s,
            n = (0, l.c)(6),
            { children: r, className: o, variant: d } = e,
            c =
              "action" === (void 0 === d ? "description" : d)
                ? "pt-4 text-sm leading-5"
                : "px-4 pt-1.5 text-xs leading-4"
          return (
            n[0] !== o || n[1] !== c
              ? ((t = (0, i.A)("text-balance text-secondary", c, o)), (n[0] = o), (n[1] = c), (n[2] = t))
              : (t = n[2]),
            n[3] !== r || n[4] !== t
              ? ((s = (0, a.jsx)("div", { className: t, children: r })), (n[3] = r), (n[4] = t), (n[5] = s))
              : (s = n[5]),
            s
          )
        },
      },
    )
  },
  b8kl(e, t, s) {
    var a = s("ASxG"),
      l = s("gBBO"),
      i = s("ZL1D")
    let n = a.Ikc({ accountId: a.YjP(), userId: a.YjP() }),
      r = a
        .Ikc({
          passkeyEnrollmentCompleted: a.euz(!0).optional(),
          pepperOnboardingPersonalization: a.euz(!0).optional(),
          pepperOnboardingAccountId: a.YjP().optional(),
          returnToPreviousHistoryEntry: a.euz(!0).optional(),
          securitySubviewHasParent: a.euz(!0).optional(),
          linkedAppDetailFromOverview: a.euz(!0).optional(),
          securityLinkedAppSelectionOwner: n.optional(),
          securitySessionReviewIntent: a
            .Ikc({ accountId: a.YjP(), userId: a.YjP(), recommendationAttempt: i.Ce.optional().catch(void 0) })
            .optional(),
          securityAddEmailIntent: a
            .Ikc({ accountId: a.YjP(), userId: a.YjP(), recommendationAttempt: i.Ce.optional().catch(void 0) })
            .optional(),
          workspaceRoot: a.YjP().min(1).nullable().optional(),
        })
        .loose()
    s.d(
      t,
      {},
      {
        Ei: function (e) {
          let t = r.safeParse(e)
          return t.success && Object.hasOwn(t.data, "workspaceRoot")
            ? { hasValue: !0, workspaceRoot: t.data.workspaceRoot ?? null }
            : { hasValue: !1, workspaceRoot: null }
        },
        Kn: function (e, t, s) {
          let a = r.safeParse(e)
          return a.success && (0, l.s)(a.data.securityAddEmailIntent, { accountId: t, userId: s })
        },
        Qt: function (e) {
          let t = r.safeParse(e)
          return t.success && !0 === t.data.securitySubviewHasParent
        },
        TK: function (e) {
          let t = r.safeParse(e)
          return t.success && !0 === t.data.passkeyEnrollmentCompleted
        },
        VX: function (e) {
          let t = r.safeParse(e)
          return t.success && !0 === t.data.returnToPreviousHistoryEntry
        },
        jC: function (e) {
          let t = r.safeParse(e)
          return t.success && !0 === t.data.linkedAppDetailFromOverview
        },
        lX: function (e) {
          let t = r.safeParse(e)
          if (!t.success || !t.data.securityAddEmailIntent) return e
          let s = { ...t.data }
          return (delete s.securityAddEmailIntent, s)
        },
        o3: function (e, t) {
          let s = r.safeParse(e)
          return {
            ...(s.success ? s.data : {}),
            securityLinkedAppSelectionOwner: t,
            linkedAppDetailFromOverview: void 0,
          }
        },
        qV: function (e) {
          let t = r.safeParse(e)
          return t.success ? t.data.securityLinkedAppSelectionOwner : void 0
        },
        tt: function (e) {
          let t = r.safeParse(e)
          return t.success && !0 === t.data.pepperOnboardingPersonalization
            ? (t.data.pepperOnboardingAccountId ?? null)
            : null
        },
        x9: function (e, t, s, a) {
          let i = r.safeParse(e),
            n = i.success ? i.data[t] : void 0
          return null != n && (0, l.s)(n, { accountId: s, userId: a }) ? n.recommendationAttempt : void 0
        },
        z7: function (e, t, s) {
          let a = r.safeParse(e)
          return a.success && (0, l.s)(a.data.securitySessionReviewIntent, { accountId: t, userId: s })
        },
      },
    )
  },
  DDOY(e, t, s) {
    var a = s("To5n"),
      l = s("iiZm")
    function i(e, t, s) {
      return "localizedText" in t ? t.localizedText : e.formatMessage(t, s ?? t.values)
    }
    function n(e) {
      let t = (0, l.WE)(e.replaceAll("\u2013", "-"))
      return (e) => t(e.replaceAll("\u2013", "-"))
    }
    s.d(
      t,
      {},
      {
        Xl: function (e, t, s) {
          let l = (0, a.Rr)(e),
            i = new URLSearchParams(l.search)
          for (let [e, t] of Object.entries(s ?? {})) i.set(e, t)
          return (0, a.AO)({ ...l, search: i.toString(), hash: t })
        },
        aM: n,
        hr: function (e) {
          return e.join("")
        },
        hz: i,
        s9: function (e, t, s) {
          let a = s.trim()
          if (0 === a.length) return []
          let l = n(a),
            r = a.toLocaleLowerCase(t.locale)
          return e
            .flatMap((e) => {
              let s = i(t, e.title),
                a = l(s),
                n =
                  null != e.description &&
                  i(t, e.description, e.descriptionSearchValues).toLocaleLowerCase(t.locale).includes(r),
                o = [...(e.options ?? []), ...(e.keywords ?? [])].some((e) => l(i(t, e)) > 0)
              return 0 !== a || n || o
                ? [
                    {
                      id: e.id,
                      label: s,
                      score: a,
                      sectionSlug: e.section,
                      ...(null != e.path && { path: e.path }),
                      searchParams: e.searchParams,
                    },
                  ]
                : []
            })
            .sort((e, t) => t.score - e.score)
            .map(({ score: e, ...t }) => t)
        },
      },
    )
  },
  UBJK(e, t, s) {
    var a = s("alUj"),
      l = s("niyd"),
      i = s("bTvG"),
      n = s("JyQW"),
      r = s("FpYB"),
      o = s("wBBm"),
      d = s("on57"),
      c = s("fo2r"),
      u = s("AApV"),
      p = s("H5Qk"),
      m = s("VsZQ"),
      g = s("Uokk"),
      h = s("tKuF"),
      f = s("h6fL"),
      x = s("FvYa"),
      b = s("TjgH"),
      v = s("ygO2"),
      y = s("HOLv"),
      j = s("F0xz"),
      k = s("XcNx"),
      A = s("PTWq"),
      S = s("A2O5"),
      w = s("GwrJ"),
      M = s("HRVs"),
      P = s("yGJW"),
      C = s("OWtl"),
      I = s("IwfY"),
      _ = s("hobO"),
      E = s("qqNZ")
    let N = (0, M.j$)({
        conversationId: null,
        isBrowserEnabled: !1,
        openFileLinksInSidePanel: !1,
        openTarget: "external-browser",
      }),
      L = (0, p.YK)({
        disableApp: { id: "skills.appsPage.toolsDialog.disableApp", defaultMessage: "Disable app" },
        enableApp: { id: "skills.appsPage.toolsDialog.enableApp", defaultMessage: "Enable app" },
        unattributedDisablement: {
          id: "skills.appsPage.toolsDialog.unattributedDisablement",
          defaultMessage: "This app is disabled",
        },
        loadingProjectSettings: {
          id: "skills.appsPage.toolsDialog.loadingProjectSettings",
          defaultMessage: "Loading project settings\u2026",
        },
        disabledBadge: { id: "skills.appsPage.toolsDialog.disabledBadge", defaultMessage: "Disabled" },
        subtitle: { id: "skills.appsPage.toolsDialog.subtitle", defaultMessage: "Tools for this app" },
        subtitleWithEvents: {
          id: "skills.appsPage.toolsDialog.subtitleWithEvents",
          defaultMessage: "Tools and events for this app",
        },
      })
    function R(e) {
      return `${e.tools.length} ${e.title.toLowerCase()}`
    }
    function T(e) {
      let t,
        s,
        i,
        n,
        r = (0, l.c)(16),
        { appId: o, events: c, isAppDisabledWithoutRestriction: p, toolSections: m } = e
      r[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = {}), (r[0] = t)) : (t = r[0])
      let [h, f] = (0, u.useState)(t)
      if (r[1] !== o || r[2] !== h || r[3] !== p || r[4] !== m) {
        let e
        ;(r[6] !== o || r[7] !== h || r[8] !== p
          ? ((e = (e) => {
              let t = !0 === h[e.title]
              return (0, a.jsxs)(
                "div",
                {
                  className: "border-b border-border/70 last:border-b-0",
                  children: [
                    (0, a.jsxs)("button", {
                      type: "button",
                      className:
                        "sticky top-0 z-10 flex w-full items-center justify-between bg-surface-secondary p-2.5 text-start text-base text-default",
                      "aria-expanded": !t,
                      onClick: () => {
                        f((s) => ({ ...s, [e.title]: !t }))
                      },
                      children: [
                        (0, a.jsxs)("span", {
                          children: [
                            e.title,
                            (0, a.jsx)("span", { className: "ms-2 text-tertiary", children: e.tools.length }),
                          ],
                        }),
                        (0, a.jsx)(A.A, {
                          className: t
                            ? "icon-xs shrink-0 -rotate-90 text-tertiary transition-transform"
                            : "icon-xs shrink-0 text-tertiary transition-transform",
                        }),
                      ],
                    }),
                    t
                      ? null
                      : (0, a.jsx)("div", {
                          className: "divide-y divide-border/70",
                          children: e.tools.map((e) =>
                            (0, a.jsxs)(
                              "div",
                              {
                                className: (0, d.A)(
                                  "grid grid-cols-[minmax(0,220px)_minmax(0,1fr)] gap-x-3 p-2.5",
                                  ("disabled_by_admin" === e.disabledReason ||
                                    null != e.configRestriction ||
                                    !1 === e.isEnabled) &&
                                    "opacity-60",
                                ),
                                children: [
                                  (0, a.jsxs)("div", {
                                    className: "min-w-0 text-default",
                                    children: [
                                      (0, a.jsx)(U, { name: e.name }),
                                      (0, a.jsx)(E.QW, { appId: o, isAppDisabledWithoutRestriction: p, tool: e }),
                                    ],
                                  }),
                                  (0, a.jsx)("div", {
                                    className: "text-base text-secondary",
                                    children: (0, a.jsx)(w.Markdown, {
                                      className: "text-base",
                                      components: { a: N },
                                      cwd: null,
                                      children: e.description,
                                    }),
                                  }),
                                ],
                              },
                              e.name,
                            ),
                          ),
                        }),
                  ],
                },
                e.title,
              )
            }),
            (r[6] = o),
            (r[7] = h),
            (r[8] = p),
            (r[9] = e))
          : (e = r[9]),
          (s = m.map(e)),
          (r[1] = o),
          (r[2] = h),
          (r[3] = p),
          (r[4] = m),
          (r[5] = s))
      } else s = r[5]
      return (
        r[10] !== c || r[11] !== m.length
          ? ((i =
              c.length > 0
                ? (0, a.jsxs)("div", {
                    className: (0, d.A)("border-b border-border/70", m.length > 0 && "mt-4"),
                    children: [
                      (0, a.jsx)("div", {
                        className: "bg-surface-secondary p-2.5 text-base text-default",
                        children: (0, a.jsx)(g.A, {
                          id: "skills.appsPage.toolsDialog.events",
                          defaultMessage: "Events",
                        }),
                      }),
                      (0, a.jsx)("div", { className: "divide-y divide-border/70", children: c.map(D) }),
                    ],
                  })
                : null),
            (r[10] = c),
            (r[11] = m.length),
            (r[12] = i))
          : (i = r[12]),
        r[13] !== s || r[14] !== i
          ? ((n = (0, a.jsxs)("div", { className: "flex flex-col", children: [s, i] })),
            (r[13] = s),
            (r[14] = i),
            (r[15] = n))
          : (n = r[15]),
        n
      )
    }
    function D(e) {
      return (0, a.jsxs)(
        "div",
        {
          className: "grid grid-cols-[minmax(0,220px)_minmax(0,1fr)] gap-x-3 p-2.5",
          children: [
            (0, a.jsx)("div", { className: "min-w-0 text-default", children: (0, a.jsx)(U, { name: e.name }) }),
            (0, a.jsx)("div", {
              className: "text-base text-secondary",
              children: (0, a.jsx)(w.Markdown, {
                className: "text-base",
                components: { a: N },
                cwd: null,
                children: e.description,
              }),
            }),
          ],
        },
        e.name,
      )
    }
    function U(e) {
      let t,
        s,
        i = (0, l.c)(5),
        { name: r } = e
      return (
        i[0] !== r
          ? ((t = (0, a.jsx)("div", { className: "truncate text-base", children: r })), (i[0] = r), (i[1] = t))
          : (t = i[1]),
        i[2] !== r || i[3] !== t
          ? ((s = (0, a.jsx)(n.m, { content: r, enabledWhen: "target-overflows", children: t })),
            (i[2] = r),
            (i[3] = t),
            (i[4] = s))
          : (s = i[4]),
        s
      )
    }
    s.d(
      t,
      {},
      {
        B: function (e) {
          let t,
            s,
            n,
            d,
            p,
            A,
            w,
            M,
            N,
            D,
            U,
            O,
            H,
            z,
            V,
            F,
            Y,
            B,
            W,
            $,
            G,
            Q = (0, l.c)(132),
            {
              app: K,
              appRestriction: q,
              errorMessage: Z,
              events: J,
              isConfigPending: X,
              isLoading: ee,
              onOpenChange: et,
              onSetAppEnabled: es,
              refreshLinkId: ea,
              showEnableToggle: el,
              onTryInChat: ei,
              tools: en,
              updatingAppId: er,
            } = e,
            eo = void 0 === q ? null : q,
            ed = void 0 !== X && X,
            ec = void 0 === el || el,
            eu = (0, c.gh)(C.u),
            ep = (0, m.A)(),
            em = (0, f.As)()
          Q[0] !== em || Q[1] !== ep || Q[2] !== eu
            ? ((t = (0, I.V4)(eu, ep, em)), (Q[0] = em), (Q[1] = ep), (Q[2] = eu), (Q[3] = t))
            : (t = Q[3])
          let { mutate: eg, isPending: eh, isError: ef, variables: ex } = (0, o.n)(t)
          if (
            Q[4] !== K ||
            Q[5] !== eo ||
            Q[6] !== J ||
            Q[7] !== ep ||
            Q[8] !== ed ||
            Q[9] !== et ||
            Q[10] !== es ||
            Q[11] !== ei ||
            Q[12] !== ef ||
            Q[13] !== ea ||
            Q[14] !== eg ||
            Q[15] !== eh ||
            Q[16] !== ex ||
            Q[17] !== eu ||
            Q[18] !== ec ||
            Q[19] !== en ||
            Q[20] !== er
          ) {
            let e, t, l, o, c, m
            if (
              ((B = (function (e) {
                let t = [],
                  s = []
                for (let a of e) (a.accessBadges.includes("READ") ? s : t).push(a)
                return [
                  { title: "Write", tools: t },
                  { title: "Read", tools: s },
                ].filter((e) => e.tools.length > 0)
              })(en)),
              Q[38] !== K ||
                Q[39] !== eo ||
                Q[40] !== J ||
                Q[41] !== ep ||
                Q[42] !== ed ||
                Q[43] !== es ||
                Q[44] !== ec ||
                Q[45] !== er)
            ) {
              let i,
                r,
                f,
                v,
                y,
                w,
                M = null == K ? null : (0, h.MS)(K)
              Q[59] !== K ? ((i = K ?? {}), (Q[59] = K), (Q[60] = i)) : (i = Q[60])
              let { id: P, name: C, description: I, isEnabled: N } = i
              ;((n = P), (c = C))
              let R = er === n,
                T = eo?.isUserEditable === !1,
                D = R || T || ed,
                U = !0 === N && null == eo,
                O = K?.isAccessible === !0
              ;((d = O && !1 === K.isEnabled && null == eo), (t = O && U && !ed))
              let H = U ? L.disableApp : L.enableApp
              if (((e = null), ed)) {
                let t
                ;(Q[61] === Symbol.for("react.memo_cache_sentinel")
                  ? ((t = (0, a.jsx)(g.A, { ...L.loadingProjectSettings })), (Q[61] = t))
                  : (t = Q[61]),
                  (e = t))
              } else if (T) {
                let t
                ;(Q[62] !== eo
                  ? ((t = (0, a.jsx)(E.ns, { restriction: eo, surface: "dialog" })), (Q[62] = eo), (Q[63] = t))
                  : (t = Q[63]),
                  (e = t))
              } else if (d) {
                let t
                ;(Q[64] === Symbol.for("react.memo_cache_sentinel")
                  ? ((t = (0, a.jsx)(g.A, { ...L.unattributedDisablement })), (Q[64] = t))
                  : (t = Q[64]),
                  (e = t))
              }
              Q[65] !== I || Q[66] !== J || Q[67] !== ep
                ? ((r = I ?? ep.formatMessage(J.length > 0 ? L.subtitleWithEvents : L.subtitle)),
                  (Q[65] = I),
                  (Q[66] = J),
                  (Q[67] = ep),
                  (Q[68] = r))
                : (r = Q[68])
              let z = r,
                V = c ?? ""
              ;(Q[69] !== O || Q[70] !== U
                ? ((f =
                    O && !U
                      ? (0, a.jsx)(b.E, { variant: "outline", children: (0, a.jsx)(g.A, { ...L.disabledBadge }) })
                      : null),
                  (Q[69] = O),
                  (Q[70] = U),
                  (Q[71] = f))
                : (f = Q[71]),
                Q[72] !== V || Q[73] !== f
                  ? ((v = (0, a.jsx)(_.Rv, { kind: "App", title: V, badge: f })), (Q[72] = V), (Q[73] = f), (Q[74] = v))
                  : (v = Q[74]),
                (m = v),
                Q[75] !== K ||
                Q[76] !== e ||
                Q[77] !== ep ||
                Q[78] !== O ||
                Q[79] !== U ||
                Q[80] !== D ||
                Q[81] !== R ||
                Q[82] !== es ||
                Q[83] !== ec ||
                Q[84] !== H
                  ? ((y =
                      null != K && ec && (O || !K.isEnabled || R)
                        ? (0, a.jsx)("div", {
                            className: "flex items-center",
                            children: (0, a.jsx)(E._O, {
                              "data-state": U ? "checked" : "unchecked",
                              isControlDisabled: D,
                              isExplanationFocusable: null != e,
                              content: e ?? (0, a.jsx)(g.A, { ...H }),
                              children: (0, a.jsx)(j.l, {
                                className: "h-token-button-composer",
                                checked: U,
                                disabled: D,
                                ariaLabel: ep.formatMessage(H),
                                onChange: (e) => {
                                  es({ appId: K.id, enabled: e })
                                },
                              }),
                            }),
                          })
                        : null),
                    (Q[75] = K),
                    (Q[76] = e),
                    (Q[77] = ep),
                    (Q[78] = O),
                    (Q[79] = U),
                    (Q[80] = D),
                    (Q[81] = R),
                    (Q[82] = es),
                    (Q[83] = ec),
                    (Q[84] = H),
                    (Q[85] = y))
                  : (y = Q[85]),
                (l = y),
                Q[86] === Symbol.for("react.memo_cache_sentinel")
                  ? ((w = (0, k.x)({ browser: !0 })), (Q[86] = w))
                  : (w = Q[86]),
                (o = w),
                (s = _.d5),
                (F = o),
                Q[87] !== z
                  ? ((Y = o
                      ? { iconShape: "rounded", variant: "chatgpt", description: null }
                      : { iconShape: void 0, variant: void 0, description: z }),
                    (Q[87] = z),
                    (Q[88] = Y))
                  : (Y = Q[88]),
                (p = "wide"),
                (A =
                  null == K
                    ? null
                    : (0, a.jsx)(x.R, {
                        alt: K.name,
                        className: "icon-md",
                        logoUrl: K.logoUrl,
                        logoDarkUrl: K.logoUrlDark,
                        fallback:
                          null == M
                            ? (0, a.jsx)(S.A, { className: "icon-sm text-secondary" })
                            : (0, u.createElement)(M),
                      })),
                (Q[38] = K),
                (Q[39] = eo),
                (Q[40] = J),
                (Q[41] = ep),
                (Q[42] = ed),
                (Q[43] = es),
                (Q[44] = ec),
                (Q[45] = er),
                (Q[46] = s),
                (Q[47] = e),
                (Q[48] = t),
                (Q[49] = l),
                (Q[50] = n),
                (Q[51] = d),
                (Q[52] = o),
                (Q[53] = c),
                (Q[54] = p),
                (Q[55] = A),
                (Q[56] = F),
                (Q[57] = Y),
                (Q[58] = m))
            } else
              ((s = Q[46]),
                (e = Q[47]),
                (t = Q[48]),
                (l = Q[49]),
                (n = Q[50]),
                (d = Q[51]),
                (o = Q[52]),
                (c = Q[53]),
                (p = Q[54]),
                (A = Q[55]),
                (F = Q[56]),
                (Y = Q[57]),
                (m = Q[58]))
            ;((w = m),
              (M = c),
              Q[89] !== l || Q[90] !== ea || Q[91] !== eg || Q[92] !== eh
                ? ((N =
                    null == ea
                      ? l
                      : (0, a.jsxs)("div", {
                          className: "flex items-center gap-3",
                          children: [
                            (0, a.jsx)(v.$, {
                              size: "toolbar",
                              color: "secondary",
                              loading: eh,
                              onClick: () => eg(ea),
                              children: (0, a.jsx)(g.A, { ...I.Am }),
                            }),
                            l,
                          ],
                        })),
                  (Q[89] = l),
                  (Q[90] = ea),
                  (Q[91] = eg),
                  (Q[92] = eh),
                  (Q[93] = N))
                : (N = Q[93]),
              (D = null != K),
              (U = et),
              Q[94] !== K ||
              Q[95] !== e ||
              Q[96] !== eo?.isUserEditable ||
              Q[97] !== t ||
              Q[98] !== ep ||
              Q[99] !== ei ||
              Q[100] !== eu
                ? ((O =
                    null == K
                      ? null
                      : (0, a.jsx)("div", {
                          className: "flex w-full items-center justify-end gap-2",
                          children: (0, a.jsx)(E._O, {
                            isControlDisabled: !t,
                            isExplanationFocusable: null != e || eo?.isUserEditable === !0,
                            content: t
                              ? null
                              : (e ??
                                (0, a.jsx)(g.A, {
                                  id: "skills.appsPage.toolsDialog.tryInChatDisabled",
                                  defaultMessage: "Enable and connect this app to try it now",
                                })),
                            children: (0, a.jsxs)(v.$, {
                              "aria-label": ep.formatMessage({
                                id: "skills.appsPage.toolsDialog.tryInChat",
                                defaultMessage: "Try now",
                              }),
                              color: "primary",
                              size: "toolbar",
                              disabled: !t,
                              onClick: () => {
                                t &&
                                  ((0, P.yy)(eu, i.nt, {
                                    name: "CHATGPT_APP_CLICK_TARGET_START_CHAT",
                                    connectorId: K.id,
                                  }),
                                  ei(K))
                              },
                              children: [
                                (0, a.jsx)(y.I, { "aria-hidden": !1, asset: r.Z }),
                                (0, a.jsx)(g.A, {
                                  id: "skills.appsPage.toolsDialog.tryInChat",
                                  defaultMessage: "Try now",
                                }),
                              ],
                            }),
                          }),
                        })),
                  (Q[94] = K),
                  (Q[95] = e),
                  (Q[96] = eo?.isUserEditable),
                  (Q[97] = t),
                  (Q[98] = ep),
                  (Q[99] = ei),
                  (Q[100] = eu),
                  (Q[101] = O))
                : (O = Q[101]),
              (H = "flex h-full min-h-0 flex-col"),
              Q[102] !== ef || Q[103] !== ea || Q[104] !== ex
                ? ((z =
                    ef && ex === ea
                      ? (0, a.jsx)("div", {
                          role: "alert",
                          className: "text-danger",
                          children: (0, a.jsx)(g.A, {
                            id: "skills.appsPage.toolsDialog.refreshFailed",
                            defaultMessage: "Couldn\u2019t refresh tools. Try again",
                          }),
                        })
                      : null),
                  (Q[102] = ef),
                  (Q[103] = ea),
                  (Q[104] = ex),
                  (Q[105] = z))
                : (z = Q[105]),
              (V =
                !o && null != K && en.length > 0
                  ? (0, a.jsx)("div", {
                      className: "shrink-0 text-base text-secondary",
                      children: (0, a.jsx)(g.A, {
                        id: "skills.appsPage.toolsDialog.summary",
                        defaultMessage: "The {appName} app contains {totalActions} tools ({actionTypes})",
                        values: { appName: K.name, totalActions: en.length, actionTypes: B.map(R).join(", ") },
                      }),
                    })
                  : null),
              (Q[4] = K),
              (Q[5] = eo),
              (Q[6] = J),
              (Q[7] = ep),
              (Q[8] = ed),
              (Q[9] = et),
              (Q[10] = es),
              (Q[11] = ei),
              (Q[12] = ef),
              (Q[13] = ea),
              (Q[14] = eg),
              (Q[15] = eh),
              (Q[16] = ex),
              (Q[17] = eu),
              (Q[18] = ec),
              (Q[19] = en),
              (Q[20] = er),
              (Q[21] = s),
              (Q[22] = n),
              (Q[23] = d),
              (Q[24] = p),
              (Q[25] = A),
              (Q[26] = w),
              (Q[27] = M),
              (Q[28] = N),
              (Q[29] = D),
              (Q[30] = U),
              (Q[31] = O),
              (Q[32] = H),
              (Q[33] = z),
              (Q[34] = V),
              (Q[35] = F),
              (Q[36] = Y),
              (Q[37] = B))
          } else
            ((s = Q[21]),
              (n = Q[22]),
              (d = Q[23]),
              (p = Q[24]),
              (A = Q[25]),
              (w = Q[26]),
              (M = Q[27]),
              (N = Q[28]),
              (D = Q[29]),
              (U = Q[30]),
              (O = Q[31]),
              (H = Q[32]),
              (z = Q[33]),
              (V = Q[34]),
              (F = Q[35]),
              (Y = Q[36]),
              (B = Q[37]))
          return (
            Q[106] !== Z ||
            Q[107] !== J ||
            Q[108] !== n ||
            Q[109] !== d ||
            Q[110] !== ee ||
            Q[111] !== B ||
            Q[112] !== en
              ? ((W = (0, a.jsx)(_.SO, {
                  className: "flex-1",
                  surfaceClassName: "bg-transparent",
                  children: ee
                    ? (0, a.jsx)("div", {
                        className: "flex h-full min-h-32 items-center justify-center text-base text-secondary",
                        children: (0, a.jsx)(g.A, {
                          id: "skills.appsPage.toolsDialog.loading",
                          defaultMessage: "Loading tools\u2026",
                        }),
                      })
                    : null != Z
                      ? (0, a.jsx)("div", {
                          className: "flex h-full min-h-32 items-center justify-center text-base text-secondary",
                          children: (0, a.jsxs)("div", {
                            children: [
                              (0, a.jsx)("div", {
                                children: (0, a.jsx)(g.A, {
                                  id: "skills.appsPage.toolsDialog.error",
                                  defaultMessage: "Unable to load tools for this app.",
                                }),
                              }),
                              (0, a.jsx)("div", { children: Z }),
                            ],
                          }),
                        })
                      : 0 === en.length && 0 === J.length
                        ? (0, a.jsx)("div", {
                            className: "flex h-full min-h-32 items-center justify-center text-base text-secondary",
                            children: (0, a.jsx)(g.A, {
                              id: "skills.appsPage.toolsDialog.empty",
                              defaultMessage: "No tools available for this app.",
                            }),
                          })
                        : (0, a.jsx)(T, {
                            appId: n ?? null,
                            events: J,
                            isAppDisabledWithoutRestriction: d,
                            toolSections: B,
                          }),
                })),
                (Q[106] = Z),
                (Q[107] = J),
                (Q[108] = n),
                (Q[109] = d),
                (Q[110] = ee),
                (Q[111] = B),
                (Q[112] = en),
                (Q[113] = W))
              : (W = Q[113]),
            Q[114] !== W || Q[115] !== H || Q[116] !== z || Q[117] !== V
              ? (($ = (0, a.jsxs)("div", { className: H, children: [z, V, W] })),
                (Q[114] = W),
                (Q[115] = H),
                (Q[116] = z),
                (Q[117] = V),
                (Q[118] = $))
              : ($ = Q[118]),
            Q[119] !== s ||
            Q[120] !== p ||
            Q[121] !== A ||
            Q[122] !== w ||
            Q[123] !== M ||
            Q[124] !== N ||
            Q[125] !== D ||
            Q[126] !== U ||
            Q[127] !== O ||
            Q[128] !== $ ||
            Q[129] !== F ||
            Q[130] !== Y
              ? ((G = (0, a.jsx)(s, {
                  hideFooter: F,
                  ...Y,
                  size: p,
                  icon: A,
                  title: w,
                  titleText: M,
                  headerActions: N,
                  isOpen: D,
                  onOpenChange: U,
                  footer: O,
                  children: $,
                })),
                (Q[119] = s),
                (Q[120] = p),
                (Q[121] = A),
                (Q[122] = w),
                (Q[123] = M),
                (Q[124] = N),
                (Q[125] = D),
                (Q[126] = U),
                (Q[127] = O),
                (Q[128] = $),
                (Q[129] = F),
                (Q[130] = Y),
                (Q[131] = G))
              : (G = Q[131]),
            G
          )
        },
      },
    )
  },
  kEV3(e, t, s) {
    var a = s("H5Qk")
    let l = (0, a.YK)({
        system: { id: "skills.scope.system", defaultMessage: "System" },
        repo: { id: "skills.scope.repo", defaultMessage: "Repo" },
        user: { id: "skills.scope.user", defaultMessage: "User" },
        admin: { id: "skills.scope.admin", defaultMessage: "Admin" },
      }),
      i = (0, a.YK)({
        system: { id: "skills.scope.builtIn", defaultMessage: "System" },
        repo: { id: "skills.scope.team", defaultMessage: "Team" },
        user: { id: "skills.scope.personal", defaultMessage: "Personal" },
        admin: { id: "skills.scope.adminInstalled", defaultMessage: "Admin installed" },
      })
    function n({ scope: e, intl: t, repoLabel: s, adminLabel: a }) {
      if ("repo" === e) return s ?? t.formatMessage(i.repo)
      if ("admin" === e) return a ?? t.formatMessage(i.admin)
      let r = i[e]
      return r ? t.formatMessage(r) : t.formatMessage(l[e])
    }
    function r({ skillPath: e, roots: t, fallbackLabel: s }) {
      let a,
        l,
        i = t.reduce((t, s) => (e.startsWith(s) && (!t || s.length > t.length) ? s : t), null)
      if (!i) return s
      let n =
        -1 === (l = Math.max((a = i.replace(/[\\/]+$/, "")).lastIndexOf("/"), a.lastIndexOf("\\"))) ? a : a.slice(l + 1)
      return n.length > 0 ? n : s
    }
    s.d(
      t,
      {},
      {
        IG: function ({ skill: e, roots: t, intl: s, fallbackRepoLabel: a, adminLabel: l }) {
          return n({
            scope: e.scope,
            intl: s,
            repoLabel: r({ skillPath: e.path, roots: t, fallbackLabel: a ?? n({ scope: "repo", intl: s }) }),
            adminLabel: l,
          })
        },
        V_: n,
        _i: r,
      },
    )
  },
  Ekos(e, t, s) {
    var a = s("alUj"),
      l = s("niyd"),
      i = s("JyQW"),
      n = s("nGRg"),
      r = s("zKw6"),
      o = s.n(r),
      d = s("HJEB"),
      c = s("H5Qk"),
      u = s("VsZQ"),
      p = s("Uokk"),
      m = s("ygO2"),
      g = s("HOLv"),
      h = s("poBj"),
      f = s("axh8"),
      x = s("n4fT"),
      b = s("hobO"),
      v = s("vOoA")
    let y = (0, c.YK)({
      installSkill: { id: "skills.recommended.connectSkill", defaultMessage: "Install skill" },
      installed: { id: "skills.recommended.installed", defaultMessage: "Installed" },
    })
    function j(e) {
      let t,
        s,
        i,
        r,
        o = (0, l.c)(13),
        { canInstall: d, installing: c, isInstalled: u, onInstall: h, skill: f } = e,
        x = u || !d || c
      return (
        o[0] !== h || o[1] !== f
          ? ((t = (e) => {
              ;(e.stopPropagation(), h(f, null))
            }),
            (o[0] = h),
            (o[1] = f),
            (o[2] = t))
          : (t = o[2]),
        o[3] !== x
          ? ((s = x ? null : (0, a.jsx)(g.I, { "aria-hidden": !1, asset: n.f })), (o[3] = x), (o[4] = s))
          : (s = o[4]),
        o[5] !== u
          ? ((i = u
              ? (0, a.jsx)(p.A, { ...y.installed })
              : (0, a.jsx)(p.A, { id: "skills.recommended.install", defaultMessage: "Install skill" })),
            (o[5] = u),
            (o[6] = i))
          : (i = o[6]),
        o[7] !== c || o[8] !== x || o[9] !== t || o[10] !== s || o[11] !== i
          ? ((r = (0, a.jsx)("div", {
              className: "flex w-full justify-end",
              children: (0, a.jsxs)(m.$, {
                color: "primary",
                size: "toolbar",
                disabled: x,
                loading: c,
                onClick: t,
                children: [s, i],
              }),
            })),
            (o[7] = c),
            (o[8] = x),
            (o[9] = t),
            (o[10] = s),
            (o[11] = i),
            (o[12] = r))
          : (r = o[12]),
        r
      )
    }
    function k(e) {
      let t,
        s,
        i,
        n,
        r = (0, l.c)(16),
        { skill: o, size: d, basePath: c } = e,
        u = void 0 === d ? "small" : d,
        p = !!o.iconLarge
      if (
        ("small" === u ? (t = 24) : p || (t = 20),
        r[0] !== c ||
          r[1] !== t ||
          r[2] !== p ||
          r[3] !== u ||
          r[4] !== o.description ||
          r[5] !== o.iconLarge ||
          r[6] !== o.iconSmall ||
          r[7] !== o.name)
      ) {
        let e,
          a = (0, f.h)(null, {
            size: u,
            fallbackSize: t,
            fallbackClassName: "text-secondary",
            iconSmall: o.iconSmall,
            iconLarge: o.iconLarge,
            basePath: c,
            alt: o.name,
            fallbackName: o.name,
            fallbackDescription: o.description,
          })
        r[10] !== p || r[11] !== u
          ? ((e = (0, v.a)({ size: u, hasLargeIcon: p, largeFallbackClassName: "h-5 w-5" })),
            (r[10] = p),
            (r[11] = u),
            (r[12] = e))
          : (e = r[12])
        let l = `${e} text-secondary`
        ;((s = a),
          (i = (0, f.d8)(a, l, "text-secondary")),
          (r[0] = c),
          (r[1] = t),
          (r[2] = p),
          (r[3] = u),
          (r[4] = o.description),
          (r[5] = o.iconLarge),
          (r[6] = o.iconSmall),
          (r[7] = o.name),
          (r[8] = s),
          (r[9] = i))
      } else ((s = r[8]), (i = r[9]))
      return (
        r[13] !== s || r[14] !== i
          ? ((n = (0, a.jsx)(s, { ...i })), (r[13] = s), (r[14] = i), (r[15] = n))
          : (n = r[15]),
        n
      )
    }
    s.d(
      t,
      {},
      {
        D: function (e) {
          let t,
            s,
            n,
            r,
            c,
            g,
            f,
            v,
            A = (0, l.c)(37),
            {
              skill: S,
              canInstall: w,
              hostId: M,
              isHighlighted: P,
              isInstalled: C,
              isInstalling: I,
              repoRoot: _,
              onInstall: E,
            } = e,
            N = void 0 !== P && P,
            L = (0, u.A)(),
            R = S.shortDescription && S.shortDescription.length > 0 ? S.shortDescription : S.description
          A[0] !== _ || A[1] !== S.repoPath
            ? ((t = (function ({ repoRoot: e, repoPath: t }) {
                if (!e) return null
                let s = t.split("/").join(o().sep),
                  a = o().join(e, s)
                return a.toLowerCase().endsWith(".md") ? a : o().join(a, "SKILL.md")
              })({ repoRoot: _, repoPath: S.repoPath })),
              (A[0] = _),
              (A[1] = S.repoPath),
              (A[2] = t))
            : (t = A[2])
          let T = t
          A[3] !== S.name ? ((s = (0, d.l)(S.name)), (A[3] = S.name), (A[4] = s)) : (s = A[4])
          let D = s,
            U = S.iconLarge ? "large" : "small"
          A[5] !== S || A[6] !== T || A[7] !== U
            ? ((n = (0, a.jsx)(k, { skill: S, size: U, basePath: T })), (A[5] = S), (A[6] = T), (A[7] = U), (A[8] = n))
            : (n = A[8])
          let O = n,
            H = C || !w || I
          A[9] !== L || A[10] !== H || A[11] !== C || A[12] !== I || A[13] !== E || A[14] !== S
            ? ((r = C
                ? (0, a.jsx)(h.I, {
                    enabledStatusAriaLabel: L.formatMessage(y.installed),
                    isEnabled: !0,
                    isUninstalling: !1,
                    isUpdating: !1,
                  })
                : (0, a.jsx)(i.m, {
                    content: (0, a.jsx)(p.A, { ...y.installSkill }),
                    children: (0, a.jsx)(m.$, {
                      "aria-label": L.formatMessage(y.installSkill),
                      color: "secondary",
                      size: "composer",
                      disabled: H,
                      loading: I,
                      onClick: (e) => {
                        ;(e.stopPropagation(), H || E(S, null))
                      },
                      children: (0, a.jsx)(p.A, { ...y.installSkill }),
                    }),
                  })),
              (A[9] = L),
              (A[10] = H),
              (A[11] = C),
              (A[12] = I),
              (A[13] = E),
              (A[14] = S),
              (A[15] = r))
            : (r = A[15])
          let z = r
          return (
            A[16] !== D ? ((c = (0, a.jsx)(b.Rv, { kind: "Skill", title: D })), (A[16] = D), (A[17] = c)) : (c = A[17]),
            A[18] !== D || A[19] !== M || A[20] !== T
              ? ((g = (e) => {
                  let { isOpen: t } = e
                  return (0, a.jsx)(b.FG, { hostId: M, isOpen: t, skillPath: T, titleText: D })
                }),
                (A[18] = D),
                (A[19] = M),
                (A[20] = T),
                (A[21] = g))
              : (g = A[21]),
            A[22] !== w || A[23] !== C || A[24] !== I || A[25] !== E || A[26] !== S
              ? ((f = (0, a.jsx)(j, { canInstall: w, installing: I, isInstalled: C, onInstall: E, skill: S })),
                (A[22] = w),
                (A[23] = C),
                (A[24] = I),
                (A[25] = E),
                (A[26] = S),
                (A[27] = f))
              : (f = A[27]),
            A[28] !== z ||
            A[29] !== R ||
            A[30] !== D ||
            A[31] !== N ||
            A[32] !== O ||
            A[33] !== c ||
            A[34] !== g ||
            A[35] !== f
              ? ((v = (0, a.jsx)(x.C, {
                  cardIcon: O,
                  cardTitle: D,
                  cardDescription: R,
                  cardActions: z,
                  isHighlighted: N,
                  modalTitle: c,
                  modalTitleText: D,
                  modalDescription: R,
                  modalBody: g,
                  modalFooter: f,
                })),
                (A[28] = z),
                (A[29] = R),
                (A[30] = D),
                (A[31] = N),
                (A[32] = O),
                (A[33] = c),
                (A[34] = g),
                (A[35] = f),
                (A[36] = v))
              : (v = A[36]),
            v
          )
        },
      },
    )
  },
  UmGt(e, t, s) {
    var a = s("ASxG"),
      l = s("OMIV")
    let i = a.YjP().refine((e) => e.trim().length > 0),
      n = a.Ikc({ skill_markdown_by_id: a.g1P(a.YjP(), a.L5J()).optional() }).catch({ skill_markdown_by_id: {} })
    s.d(
      t,
      {},
      {
        Uu: async function (e, t) {
          var s
          return (
            (s = (function (e) {
              let t = {}
              for (let [s, a] of Object.entries(n.parse(e).skill_markdown_by_id ?? {})) {
                let e = i.safeParse(a)
                e.success && (t[s] = e.data)
              }
              return t
            })(e.get(l.M9)?.getDynamicConfig("1852350085").value)),
            s[t]
          )
        },
      },
    )
  },
  funJ(e, t, s) {
    s.d(t, { j: () => U, Z: () => L })
    var a = s("alUj"),
      l = s("niyd"),
      i = s("fo2r"),
      n = s("AApV"),
      r = s("Uokk"),
      o = s("VsZQ"),
      d = s("bq7F"),
      c = s("FrrB"),
      u = s("BB37"),
      p = s("YXt9"),
      m = s("BrP7"),
      g = s("Kr4Q"),
      h = s("odCE"),
      f = s("khOd"),
      x = s("kEV3"),
      b = s("Ekos"),
      v = s("rJVD"),
      y = s("hbRe"),
      j = s("xcgE"),
      k = s("ygO2"),
      A = s("Q8aV"),
      S = s("axh8"),
      w = s("n4fT"),
      M = s("hobO")
    function P(e) {
      let t,
        s,
        i,
        d,
        c,
        u,
        p,
        m,
        g,
        h = (0, l.c)(25),
        { isHighlighted: f, suggestion: x } = e,
        b = void 0 !== f && f,
        v = (0, o.A)(),
        y = (0, A.p8)()
      h[0] !== v || h[1] !== y || h[2] !== x
        ? ((t = () => {
            y({ prefillPrompt: (0, j.c5)({ intl: v, memoryFilePath: x.memoryFilePath, suggestion: x }) })
          }),
          (h[0] = v),
          (h[1] = y),
          (h[2] = x),
          (h[3] = t))
        : (t = h[3])
      let P = t
      h[4] !== x.description || h[5] !== x.name
        ? ((s = (0, n.createElement)((0, S.h)(null, { fallbackDescription: x.description, fallbackName: x.name }), {
            className: "icon-sm",
          })),
          (h[4] = x.description),
          (h[5] = x.name),
          (h[6] = s))
        : (s = h[6])
      let C = s
      return (
        h[7] !== P
          ? ((i = (e) => {
              ;(e.stopPropagation(), P())
            }),
            (h[7] = P),
            (h[8] = i))
          : (i = h[8]),
        h[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, a.jsx)(r.A, {
              id: "skills.computerHistorySuggestions.createSkill",
              defaultMessage: "Create skill",
            })),
            (h[9] = d))
          : (d = h[9]),
        h[10] !== i
          ? ((c = (0, a.jsx)(k.$, { color: "secondary", size: "composer", onClick: i, children: d })),
            (h[10] = i),
            (h[11] = c))
          : (c = h[11]),
        h[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, a.jsx)(r.A, {
              id: "skills.computerHistorySuggestions.createSkill",
              defaultMessage: "Create skill",
            })),
            (h[12] = u))
          : (u = h[12]),
        h[13] !== P
          ? ((p = (0, a.jsx)("div", {
              className: "flex w-full justify-end",
              children: (0, a.jsx)(k.$, { color: "primary", size: "toolbar", onClick: P, children: u }),
            })),
            (h[13] = P),
            (h[14] = p))
          : (p = h[14]),
        h[15] !== x.name
          ? ((m = (0, a.jsx)(M.Rv, { kind: "Skill", title: x.name })), (h[15] = x.name), (h[16] = m))
          : (m = h[16]),
        h[17] !== b ||
        h[18] !== C ||
        h[19] !== x.description ||
        h[20] !== x.name ||
        h[21] !== c ||
        h[22] !== p ||
        h[23] !== m
          ? ((g = (0, a.jsx)(w.C, {
              cardActions: c,
              cardDescription: x.description,
              cardIcon: C,
              cardTitle: x.name,
              isHighlighted: b,
              modalBody: null,
              modalDescription: x.description,
              modalFooter: p,
              modalTitle: m,
              modalTitleText: x.name,
            })),
            (h[17] = b),
            (h[18] = C),
            (h[19] = x.description),
            (h[20] = x.name),
            (h[21] = c),
            (h[22] = p),
            (h[23] = m),
            (h[24] = g))
          : (g = h[24]),
        g
      )
    }
    var C = s("mIfQ"),
      I = s("f22a")
    let _ = (0, a.jsx)("div", {
        className: "flex min-h-0 flex-1 items-center justify-center py-8",
        children: (0, a.jsx)(h.j, {
          children: (0, a.jsx)(r.A, { id: "skills.page.loading", defaultMessage: "Loading skills\u2026" }),
        }),
      }),
      E = (0, a.jsx)(r.A, { id: "skills.appsPage.empty.skills", defaultMessage: "No skills found" }),
      N = (0, a.jsx)("div", {
        className: "flex min-h-0 flex-1 items-center justify-center py-8",
        children: (0, a.jsx)(c.A, { title: E }),
      })
    function L(e) {
      let t,
        s,
        d,
        c,
        u,
        g,
        h,
        x,
        b,
        v,
        y,
        j,
        k,
        A = (0, l.c)(99),
        {
          canInstallRecommendedSkills: S,
          errorMessage: w,
          installedStateAction: M,
          installedSkillGroups: P,
          installedSkills: C,
          installedSkillsForRecommendedActions: E,
          installedRecommendedSkillIds: L,
          highlightedInstalledSkillPath: D,
          highlightedRecommendedSkillId: O,
          highlightedSuggestedSkillId: H,
          hostId: z,
          installingSkillId: V,
          isLoadingInstalledSkills: F,
          isLoadingRecommendedSkills: B,
          onInstallRecommendedSkill: W,
          onInstalledRecommendedSkillUpdated: $,
          onSelectSection: G,
          onSkillsUpdated: Q,
          recommendedRepoRoot: K,
          recommendedSkills: q,
          roots: Z,
          selectedSectionId: J,
          suggestedSkills: X,
          searchResultsTitle: ee,
          installedSection: et,
          recommendedSection: es,
        } = e,
        ea = void 0 === M ? "check" : M,
        el = (0, o.A)(),
        ei = (0, i.Ul)(f.GB),
        en = (0, n.useRef)(null)
      ;(A[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => {
            en.current = null
          }),
          (A[0] = t))
        : (t = A[0]),
        (0, n.useLayoutEffect)(t),
        A[1] !== $
          ? ((s = (e) => {
              ;((en.current = e ?? null), $())
            }),
            (A[1] = $),
            (A[2] = s))
          : (s = A[2]))
      let er = s
      A[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((d = (e, t) => {
            en.current === e &&
              ((en.current = null), t.ownerDocument.activeElement === t.ownerDocument.body && t.focus())
          }),
          (A[3] = d))
        : (d = A[3])
      let eo = d
      if (A[4] !== L || A[5] !== E || A[6] !== q) {
        let e
        ;(A[8] !== L || A[9] !== E
          ? ((e = (e) => {
              let t = L.has(e.id)
              return {
                installedSkill: t ? (0, I.gQ)({ installedSkills: E, skill: e }) : null,
                isInstalled: t,
                skill: e,
              }
            }),
            (A[8] = L),
            (A[9] = E),
            (A[10] = e))
          : (e = A[10]),
          (c = q.map(e)),
          (A[4] = L),
          (A[5] = E),
          (A[6] = q),
          (A[7] = c))
      } else c = A[7]
      let ed = c,
        ec = null != et && (P.length > 0 || C.length > 0),
        eu = null != es && ed.length > 0
      if (!F && !B && null == w && !ec && !eu && 0 === X.length) return N
      let ep = null != ee,
        em = ep ? void 0 : 6
      A[11] !== z || A[12] !== ea || A[13] !== F || A[14] !== Q || A[15] !== Z || A[16] !== em
        ? ((u = {
            hostId: z,
            installedStateAction: ea,
            isLoading: F,
            maxVisibleSkills: em,
            onCardMount: eo,
            onSkillsUpdated: Q,
            roots: Z,
          }),
          (A[11] = z),
          (A[12] = ea),
          (A[13] = F),
          (A[14] = Q),
          (A[15] = Z),
          (A[16] = em),
          (A[17] = u))
        : (u = A[17])
      let eg = u,
        eh = !ep
      A[18] !== S ||
      A[19] !== w ||
      A[20] !== er ||
      A[21] !== O ||
      A[22] !== z ||
      A[23] !== V ||
      A[24] !== B ||
      A[25] !== ep ||
      A[26] !== W ||
      A[27] !== K ||
      A[28] !== ed ||
      A[29] !== Z ||
      A[30] !== eh
        ? ((g = (0, a.jsx)(Y, {
            canInstall: S,
            errorMessage: w,
            highlightInstalledSkills: eh,
            hostId: z,
            highlightedSkillId: O,
            entries: ed,
            installingSkillId: V,
            isLoading: B,
            onInstall: W,
            onSkillsUpdated: er,
            repoRoot: K,
            roots: Z,
            showAll: ep,
          })),
          (A[18] = S),
          (A[19] = w),
          (A[20] = er),
          (A[21] = O),
          (A[22] = z),
          (A[23] = V),
          (A[24] = B),
          (A[25] = ep),
          (A[26] = W),
          (A[27] = K),
          (A[28] = ed),
          (A[29] = Z),
          (A[30] = eh),
          (A[31] = g))
        : (g = A[31])
      let ef = g
      if (ep) {
        let e, t, s
        return (
          A[32] !== H || A[33] !== X
            ? ((e = (0, a.jsx)(T, { highlightedSuggestionId: H, suggestions: X })),
              (A[32] = H),
              (A[33] = X),
              (A[34] = e))
            : (e = A[34]),
          A[35] !== D || A[36] !== eg || A[37] !== C || A[38] !== ef || A[39] !== ed || A[40] !== ee
            ? ((t =
                C.length > 0 || ed.length > 0
                  ? (0, a.jsx)(p.L, {
                      count: C.length + ed.length,
                      id: "skills-search-results",
                      title: ee,
                      children: (0, a.jsxs)("div", {
                        className: "flex flex-col gap-3",
                        children: [
                          C.length > 0 ? (0, a.jsx)(U, { ...eg, highlightedSkillPath: D, skillEntries: C }) : null,
                          ed.length > 0 ? ef : null,
                        ],
                      }),
                    })
                  : null),
              (A[35] = D),
              (A[36] = eg),
              (A[37] = C),
              (A[38] = ef),
              (A[39] = ed),
              (A[40] = ee),
              (A[41] = t))
            : (t = A[41]),
          A[42] !== e || A[43] !== t
            ? ((s = (0, a.jsxs)("div", { className: "flex flex-1 flex-col gap-8 pb-panel", children: [e, t] })),
              (A[42] = e),
              (A[43] = t),
              (A[44] = s))
            : (s = A[44]),
          s
        )
      }
      if (!ei) {
        let e, t, s, l
        A[45] !== H || A[46] !== X
          ? ((e = (0, a.jsx)(T, { highlightedSuggestionId: H, suggestions: X })), (A[45] = H), (A[46] = X), (A[47] = e))
          : (e = A[47])
        let i = F && 0 === P.length ? _ : null
        if (A[48] !== eg || A[49] !== P) {
          let e
          ;(A[51] !== eg
            ? ((e = (e) =>
                (0, a.jsx)(
                  "div",
                  {
                    className: "-mx-2",
                    children: (0, a.jsx)(p.L, {
                      id: e.id,
                      title: e.title,
                      showDivider: !1,
                      children: (0, a.jsx)(U, { ...eg, skillEntries: e.skillEntries }),
                    }),
                  },
                  e.id,
                )),
              (A[51] = eg),
              (A[52] = e))
            : (e = A[52]),
            (t = P.map(e)),
            (A[48] = eg),
            (A[49] = P),
            (A[50] = t))
        } else t = A[50]
        return (
          A[53] !== ef || A[54] !== es
            ? ((s =
                null != es
                  ? (0, a.jsx)("div", {
                      className: "-mx-2",
                      children: (0, a.jsx)(p.L, { id: es.id, title: es.title, showDivider: !1, children: ef }),
                    })
                  : null),
              (A[53] = ef),
              (A[54] = es),
              (A[55] = s))
            : (s = A[55]),
          A[56] !== e || A[57] !== i || A[58] !== t || A[59] !== s
            ? ((l = (0, a.jsxs)("div", { className: "flex flex-1 flex-col gap-8 pb-panel", children: [e, i, t, s] })),
              (A[56] = e),
              (A[57] = i),
              (A[58] = t),
              (A[59] = s),
              (A[60] = l))
            : (l = A[60]),
          l
        )
      }
      if (
        A[61] !== H ||
        A[62] !== eg ||
        A[63] !== et ||
        A[64] !== P ||
        A[65] !== C ||
        A[66] !== el ||
        A[67] !== G ||
        A[68] !== es ||
        A[69] !== J ||
        A[70] !== X
      ) {
        let e,
          t = (function (e, t) {
            let s = []
            for (let t of e) s.push({ id: t.id, label: t.title })
            return (null != t && s.push({ id: t.id, label: t.title }), s)
          })(P, es)
        if (A[76] !== P || A[77] !== J) {
          let t
          ;(A[79] !== J ? ((t = (e) => e.id === J), (A[79] = J), (A[80] = t)) : (t = A[80]),
            (e = P.find(t)),
            (A[76] = P),
            (A[77] = J),
            (A[78] = e))
        } else e = A[78]
        ;((h = e),
          (x = "flex flex-1 flex-col gap-8 pb-panel"),
          A[81] !== H || A[82] !== X
            ? ((b = (0, a.jsx)(T, { highlightedSuggestionId: H, suggestions: X })),
              (A[81] = H),
              (A[82] = X),
              (A[83] = b))
            : (b = A[83]),
          A[84] !== eg || A[85] !== et || A[86] !== C
            ? ((v =
                null != et
                  ? (0, a.jsx)("div", {
                      className: "-mx-2",
                      children: (0, a.jsx)(p.L, {
                        id: et.id,
                        title: (0, a.jsx)(r.A, {
                          id: "skills.appsPage.section.installedSkillsOverview",
                          defaultMessage: "Installed",
                        }),
                        children: (0, a.jsx)(U, { ...eg, skillEntries: C }),
                      }),
                    })
                  : null),
              (A[84] = eg),
              (A[85] = et),
              (A[86] = C),
              (A[87] = v))
            : (v = A[87]),
          (y =
            t.length > 0 && null != J
              ? (0, a.jsx)(m.t, {
                  className: "mb-2",
                  variant: "browse",
                  scrollable: !0,
                  ariaLabel: el.formatMessage({
                    id: "skills.appsPage.skillDirectoryTabs.ariaLabel",
                    defaultMessage: "Skill directory",
                  }),
                  tabs: t.map(R),
                  selectedKey: J,
                  onSelect: G,
                })
              : null),
          (A[61] = H),
          (A[62] = eg),
          (A[63] = et),
          (A[64] = P),
          (A[65] = C),
          (A[66] = el),
          (A[67] = G),
          (A[68] = es),
          (A[69] = J),
          (A[70] = X),
          (A[71] = h),
          (A[72] = x),
          (A[73] = b),
          (A[74] = v),
          (A[75] = y))
      } else ((h = A[71]), (x = A[72]), (b = A[73]), (v = A[74]), (y = A[75]))
      A[88] !== D || A[89] !== eg || A[90] !== h
        ? ((j = null != h ? (0, a.jsx)(U, { ...eg, highlightedSkillPath: D, skillEntries: h.skillEntries }) : null),
          (A[88] = D),
          (A[89] = eg),
          (A[90] = h),
          (A[91] = j))
        : (j = A[91])
      let ex = es?.id === J ? ef : null
      return (
        A[92] !== x || A[93] !== b || A[94] !== v || A[95] !== y || A[96] !== j || A[97] !== ex
          ? ((k = (0, a.jsxs)("div", { className: x, children: [b, v, y, j, ex] })),
            (A[92] = x),
            (A[93] = b),
            (A[94] = v),
            (A[95] = y),
            (A[96] = j),
            (A[97] = ex),
            (A[98] = k))
          : (k = A[98]),
        k
      )
    }
    function R(e) {
      let { id: t, label: s } = e
      return { key: t, name: s }
    }
    function T(e) {
      let t,
        s,
        o,
        c,
        m,
        g,
        h,
        f,
        x = (0, l.c)(24),
        { highlightedSuggestionId: b, suggestions: v } = e,
        { unreadSkillsSuggestions: y } = (0, i.Ul)(d.cx)
      x[0] !== y ? ((t = () => new Set(y.map(D))), (x[0] = y), (x[1] = t)) : (t = x[1])
      let [j] = (0, n.useState)(t)
      if (0 === v.length) return null
      if (x[2] !== j || x[3] !== v || x[4] !== y) {
        let e
        ;(x[6] !== j || x[7] !== y
          ? ((e = (e) => {
              let { id: t } = e
              return j.has(t) || y.some((e) => e.id === t)
            }),
            (x[6] = j),
            (x[7] = y),
            (x[8] = e))
          : (e = x[8]),
          (s = v.some(e)),
          (x[2] = j),
          (x[3] = v),
          (x[4] = y),
          (x[5] = s))
      } else s = x[5]
      let k = s
      if (
        (x[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, a.jsx)(r.A, {
              id: "skills.computerHistorySuggestions.sectionTitle",
              defaultMessage: "Based on your Computer History",
            })),
            (x[9] = o))
          : (o = x[9]),
        x[10] !== k
          ? ((c = k
              ? (0, a.jsx)("span", { "aria-hidden": !0, className: "ms-0.5 size-1.5 shrink-0 rounded-full bg-accent" })
              : null),
            (x[10] = k),
            (x[11] = c))
          : (c = x[11]),
        x[12] !== c ? ((m = (0, a.jsxs)(a.Fragment, { children: [o, c] })), (x[12] = c), (x[13] = m)) : (m = x[13]),
        x[14] !== b || x[15] !== v)
      ) {
        let e
        ;(x[17] !== b
          ? ((e = (e) => (0, a.jsx)(P, { isHighlighted: e.id === b, suggestion: e }, e.id)), (x[17] = b), (x[18] = e))
          : (e = x[18]),
          (g = v.map(e)),
          (x[14] = b),
          (x[15] = v),
          (x[16] = g))
      } else g = x[16]
      return (
        x[19] !== g ? ((h = (0, a.jsx)(u.I, { children: g })), (x[19] = g), (x[20] = h)) : (h = x[20]),
        x[21] !== m || x[22] !== h
          ? ((f = (0, a.jsx)(p.L, { id: "computer-history-suggested-skills", title: m, children: h })),
            (x[21] = m),
            (x[22] = h),
            (x[23] = f))
          : (f = x[23]),
        f
      )
    }
    function D(e) {
      let { id: t } = e
      return t
    }
    function U(e) {
      let t,
        s,
        i,
        n,
        r,
        o,
        d,
        c,
        u,
        p = (0, l.c)(23)
      p[0] !== e
        ? (({ gap: s, isLoading: i, maxVisibleSkills: n, skillEntries: r, useCompactEmptyState: o, ...t } = e),
          (p[0] = e),
          (p[1] = t),
          (p[2] = s),
          (p[3] = i),
          (p[4] = n),
          (p[5] = r),
          (p[6] = o))
        : ((t = p[1]), (s = p[2]), (i = p[3]), (n = p[4]), (r = p[5]), (o = p[6]))
      let m = void 0 !== o && o
      if (i) return _
      if (0 === r.length) {
        let e
        return (
          p[7] !== m
            ? ((e = m
                ? (0, a.jsx)("div", {
                    className: "flex min-h-0 flex-1 items-center justify-center py-8",
                    children: (0, a.jsx)("div", { className: "text-sm text-secondary", children: E }),
                  })
                : N),
              (p[7] = m),
              (p[8] = e))
            : (e = p[8]),
          e
        )
      }
      p[9] !== n || p[10] !== r.length
        ? ((d = Q({ itemCount: r.length, visibleItemLimit: n })), (p[9] = n), (p[10] = r.length), (p[11] = d))
        : (d = p[11])
      let g = d
      if (null == g) {
        let e,
          l = s ?? "default"
        return (
          p[12] !== t || p[13] !== r || p[14] !== l
            ? ((e = (0, a.jsx)(z, { ...t, gap: l, skillEntries: r })),
              (p[12] = t),
              (p[13] = r),
              (p[14] = l),
              (p[15] = e))
            : (e = p[15]),
          e
        )
      }
      return (
        p[16] !== t || p[17] !== s
          ? ((c = (e) => (0, a.jsx)(z, { ...t, gap: s ?? "compact", skillEntries: e })),
            (p[16] = t),
            (p[17] = s),
            (p[18] = c))
          : (c = p[18]),
        p[19] !== r || p[20] !== c || p[21] !== g
          ? ((u = (0, a.jsx)(C.Q, { items: r, visibleItemLimit: g, renderExpandRow: O, children: c })),
            (p[19] = r),
            (p[20] = c),
            (p[21] = g),
            (p[22] = u))
          : (u = p[22]),
        u
      )
    }
    function O(e) {
      let { hiddenItems: t, isExpanded: s, onToggle: l } = e
      return (0, a.jsx)(G, { isExpanded: s, skillNames: t.map(H), onClick: l })
    }
    function H(e) {
      let { skill: t } = e
      return (0, y.nf)(t)
    }
    function z(e) {
      let t,
        s,
        i = (0, l.c)(19),
        {
          gap: n,
          hostId: r,
          highlightedSkillPath: o,
          installedStateAction: d,
          isSingleColumn: c,
          roots: p,
          skillEntries: m,
          onCardMount: g,
          onSkillsUpdated: h,
        } = e,
        f = void 0 === n ? "default" : n,
        x = void 0 === d ? "check" : d,
        b = void 0 !== c && c
      if (i[0] !== o || i[1] !== r || i[2] !== x || i[3] !== g || i[4] !== h || i[5] !== p || i[6] !== m) {
        let e
        ;(i[8] !== o || i[9] !== r || i[10] !== x || i[11] !== g || i[12] !== h || i[13] !== p
          ? ((e = (e) => {
              let { skill: t } = e
              return (0, a.jsx)(
                V,
                {
                  installedStateAction: x,
                  hostId: r,
                  isHighlighted: o === t.path,
                  onCardMount: g,
                  onSkillsUpdated: h,
                  roots: p,
                  skill: t,
                },
                null == t.pluginId ? t.path : t.name,
              )
            }),
            (i[8] = o),
            (i[9] = r),
            (i[10] = x),
            (i[11] = g),
            (i[12] = h),
            (i[13] = p),
            (i[14] = e))
          : (e = i[14]),
          (t = m.map(e)),
          (i[0] = o),
          (i[1] = r),
          (i[2] = x),
          (i[3] = g),
          (i[4] = h),
          (i[5] = p),
          (i[6] = m),
          (i[7] = t))
      } else t = i[7]
      return (
        i[15] !== f || i[16] !== b || i[17] !== t
          ? ((s = (0, a.jsx)(u.I, { gap: f, isSingleColumn: b, children: t })),
            (i[15] = f),
            (i[16] = b),
            (i[17] = t),
            (i[18] = s))
          : (s = i[18]),
        s
      )
    }
    function V(e) {
      let t,
        s,
        i,
        r,
        d,
        c,
        u,
        p = (0, l.c)(28),
        {
          hostId: m,
          installedStateAction: g,
          isHighlighted: h,
          onCardMount: f,
          onSkillsUpdated: b,
          roots: j,
          skill: k,
        } = e,
        A = (0, o.A)(),
        S = (0, n.useRef)(null)
      p[0] !== g || p[1] !== A || p[2] !== j || p[3] !== k
        ? ((t = "toggle" === g ? (0, x.IG)({ skill: k, roots: j, intl: A }) : void 0),
          (p[0] = g),
          (p[1] = A),
          (p[2] = j),
          (p[3] = k),
          (p[4] = t))
        : (t = p[4])
      let w = t
      ;(p[5] !== g || p[6] !== f || p[7] !== k
        ? ((s = (e) => {
            ;((S.current = e), null != e && "menu" !== g && f?.(k.path, e))
          }),
          (p[5] = g),
          (p[6] = f),
          (p[7] = k),
          (p[8] = s))
        : (s = p[8]),
        p[9] !== g ? ((i = "toggle" === g ? (0, a.jsx)(F, {}) : void 0), (p[9] = g), (p[10] = i)) : (i = p[10]))
      let M = "toggle" !== g
      return (
        p[11] !== k ? ((r = (0, y.nf)(k)), (p[11] = k), (p[12] = r)) : (r = p[12]),
        p[13] !== b || p[14] !== k
          ? ((d = (e, t) => {
              let s = S.current
              if (t && null != s) {
                let t = s.ownerDocument.activeElement
                if (t === s.ownerDocument.body || s.contains(t)) return void b(e, k.path)
              }
              b(e)
            }),
            (p[13] = b),
            (p[14] = k),
            (p[15] = d))
          : (d = p[15]),
        p[16] === Symbol.for("react.memo_cache_sentinel") ? ((c = []), (p[16] = c)) : (c = p[16]),
        p[17] !== w ||
        p[18] !== m ||
        p[19] !== g ||
        p[20] !== h ||
        p[21] !== k ||
        p[22] !== s ||
        p[23] !== i ||
        p[24] !== M ||
        p[25] !== r ||
        p[26] !== d
          ? ((u = (0, a.jsx)(v.A, {
              cardRef: s,
              cardIcon: i,
              cardIconContainer: M,
              actionLabel: w,
              displayName: r,
              hostId: m,
              installedStateAction: g,
              isHighlighted: h,
              onSkillsUpdated: d,
              scopeBadges: c,
              skill: k,
            })),
            (p[17] = w),
            (p[18] = m),
            (p[19] = g),
            (p[20] = h),
            (p[21] = k),
            (p[22] = s),
            (p[23] = i),
            (p[24] = M),
            (p[25] = r),
            (p[26] = d),
            (p[27] = u))
          : (u = p[27]),
        u
      )
    }
    function F() {
      let e,
        t = (0, l.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)("span", {
              className:
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-default text-secondary",
              children: (0, a.jsx)(g.A, { className: "icon-sm" }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function Y(e) {
      let t,
        s,
        i,
        n,
        o,
        d,
        u,
        p,
        m = (0, l.c)(20)
      m[0] !== e
        ? (({ entries: s, errorMessage: i, isLoading: n, showAll: o, ...t } = e),
          (m[0] = e),
          (m[1] = t),
          (m[2] = s),
          (m[3] = i),
          (m[4] = n),
          (m[5] = o))
        : ((t = m[1]), (s = m[2]), (i = m[3]), (n = m[4]), (o = m[5]))
      let g = void 0 !== o && o
      if (n) return _
      if (i) {
        let e, t
        return (
          m[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(r.A, {
                id: "skills.recommended.error",
                defaultMessage: "Unable to load recommended skills",
              })),
              (m[6] = e))
            : (e = m[6]),
          m[7] !== i
            ? ((t = (0, a.jsx)("div", {
                className: "flex min-h-0 flex-1 items-center justify-center py-8",
                children: (0, a.jsx)(c.A, { title: e, description: i }),
              })),
              (m[7] = i),
              (m[8] = t))
            : (t = m[8]),
          t
        )
      }
      if (0 === s.length) return N
      if (g) {
        let e
        return (
          m[9] !== t || m[10] !== s
            ? ((e = (0, a.jsx)($, { ...t, entries: s })), (m[9] = t), (m[10] = s), (m[11] = e))
            : (e = m[11]),
          e
        )
      }
      return (
        m[12] !== s.length
          ? ((d = Q({ itemCount: s.length, visibleItemLimit: 6 }) ?? s.length), (m[12] = s.length), (m[13] = d))
          : (d = m[13]),
        m[14] !== t ? ((u = (e) => (0, a.jsx)($, { ...t, entries: e })), (m[14] = t), (m[15] = u)) : (u = m[15]),
        m[16] !== s || m[17] !== d || m[18] !== u
          ? ((p = (0, a.jsx)(C.Q, { items: s, visibleItemLimit: d, renderExpandRow: B, children: u })),
            (m[16] = s),
            (m[17] = d),
            (m[18] = u),
            (m[19] = p))
          : (p = m[19]),
        p
      )
    }
    function B(e) {
      let { hiddenItems: t, isExpanded: s, onToggle: l } = e
      return (0, a.jsx)(G, { isExpanded: s, skillNames: t.map(W), onClick: l })
    }
    function W(e) {
      let { skill: t } = e
      return t.name
    }
    function $(e) {
      let t,
        s,
        i = (0, l.c)(23),
        {
          canInstall: n,
          entries: r,
          highlightInstalledSkills: o,
          hostId: d,
          highlightedSkillId: c,
          installingSkillId: p,
          onInstall: m,
          onSkillsUpdated: g,
          repoRoot: h,
          roots: f,
        } = e
      if (
        i[0] !== n ||
        i[1] !== r ||
        i[2] !== o ||
        i[3] !== c ||
        i[4] !== d ||
        i[5] !== p ||
        i[6] !== m ||
        i[7] !== g ||
        i[8] !== h ||
        i[9] !== f
      ) {
        let e
        ;(i[11] !== n ||
        i[12] !== o ||
        i[13] !== c ||
        i[14] !== d ||
        i[15] !== p ||
        i[16] !== m ||
        i[17] !== g ||
        i[18] !== h ||
        i[19] !== f
          ? ((e = (e) => {
              let { installedSkill: t, isInstalled: s, skill: l } = e
              return null != t
                ? (0, a.jsx)(
                    V,
                    {
                      hostId: d,
                      installedStateAction: "menu",
                      isHighlighted: o || c === l.id,
                      onSkillsUpdated: (e, t) => {
                        e && g(t)
                      },
                      roots: f,
                      skill: t,
                    },
                    l.id,
                  )
                : (0, a.jsx)(
                    b.D,
                    {
                      canInstall: n,
                      hostId: d,
                      isHighlighted: s || c === l.id,
                      isInstalled: s,
                      isInstalling: p === l.id,
                      onInstall: m,
                      repoRoot: h,
                      skill: l,
                    },
                    l.id,
                  )
            }),
            (i[11] = n),
            (i[12] = o),
            (i[13] = c),
            (i[14] = d),
            (i[15] = p),
            (i[16] = m),
            (i[17] = g),
            (i[18] = h),
            (i[19] = f),
            (i[20] = e))
          : (e = i[20]),
          (t = r.map(e)),
          (i[0] = n),
          (i[1] = r),
          (i[2] = o),
          (i[3] = c),
          (i[4] = d),
          (i[5] = p),
          (i[6] = m),
          (i[7] = g),
          (i[8] = h),
          (i[9] = f),
          (i[10] = t))
      } else t = i[10]
      return (
        i[21] !== t ? ((s = (0, a.jsx)(u.I, { gap: "compact", children: t })), (i[21] = t), (i[22] = s)) : (s = i[22]),
        s
      )
    }
    function G(e) {
      let t,
        s,
        i,
        n = (0, l.c)(9),
        { isExpanded: o, skillNames: d, onClick: c } = e
      n[0] !== d ? ((t = d.slice(0, 2).join(", ")), (n[0] = d), (n[1] = t)) : (t = n[1])
      let u = Math.max(d.length - 2, 0)
      return (
        n[2] !== t || n[3] !== u
          ? ((s = (0, a.jsx)(r.A, {
              id: "skills.appsPage.section.seeAllSkillsDescription",
              defaultMessage: "See {skillNames}{remainingCount, plural, =0 {} one {, and # more} other {, and # more}}",
              values: { skillNames: t, remainingCount: u },
            })),
            (n[2] = t),
            (n[3] = u),
            (n[4] = s))
          : (s = n[4]),
        n[5] !== o || n[6] !== c || n[7] !== s
          ? ((i = (0, a.jsx)(C.s, { isExpanded: o, onClick: c, children: s })),
            (n[5] = o),
            (n[6] = c),
            (n[7] = s),
            (n[8] = i))
          : (i = n[8]),
        i
      )
    }
    function Q({ itemCount: e, visibleItemLimit: t }) {
      return null != t && e - t >= 3 ? t : void 0
    }
  },
  XvU9(e, t, s) {
    s.d(t, { zS: () => R, Cy: () => N, Jc: () => L, p1: () => E })
    var a = s("alUj"),
      l = s("niyd"),
      i = s("RqCy"),
      n = s("wBBm"),
      r = s("fo2r"),
      o = s("PGrW"),
      d = s("zKw6"),
      c = s.n(d),
      u = s("meUz"),
      p = s("AApV"),
      m = s("Uokk"),
      g = s("SGsN"),
      h = s("MI1z"),
      f = s("C0re"),
      x = s("EEop"),
      b = s("GaA7"),
      v = s("OWtl"),
      y = s("ndjw"),
      j = s("kfGJ"),
      k = s("njDi"),
      A = s("GkpV"),
      S = s("f22a"),
      w = s("oom3"),
      M = s("UmGt"),
      P = s("t4SC")
    function C(e, t) {
      let s = t.toLowerCase()
      return (
        e.find((e) => {
          let t = e.name.toLowerCase(),
            a = e.id.toLowerCase()
          return t === s || a === s
        }) ?? null
      )
    }
    var I = s("bPa2")
    let _ = (0, i.Q8)(v.u, (e, t, { get: s }) =>
      e.derived$(null, () => {
        if ((0, f.hE)(t) || !s(A.g)) return
        let e = s(y.lE, { hostId: t }).data
        if (e?.codexHome != null)
          return s(x.Pc, {
            hostId: t,
            marketplacePath: (0, x.i9)(e.codexHome),
            pluginName: u.nSh,
            remoteMarketplaceName: null,
          }).data
      }),
    )
    function E(e) {
      let t,
        s,
        a = (0, l.c)(6),
        i = void 0 === e ? j.fI : e,
        n = (0, h.y)(i),
        r = b.appServices?.recommendedSkills != null && null != n
      a[0] !== n
        ? ((t = null == n ? null : c().join(n, "vendor_imports", "skills")), (a[0] = n), (a[1] = t))
        : (t = a[1])
      let o = null == n ? null : `${n}/skills/.system/skill-creator/SKILL.md`
      return (
        a[2] !== r || a[3] !== t || a[4] !== o
          ? ((s = { canInstallRecommendedSkills: r, defaultRecommendedRepoRoot: t, skillCreatorPath: o }),
            (a[2] = r),
            (a[3] = t),
            (a[4] = o),
            (a[5] = s))
          : (s = a[5]),
        s
      )
    }
    function N(e, t) {
      let s,
        a,
        n,
        d,
        c,
        u,
        p = (0, l.c)(23),
        m = void 0 === e ? j.fI : e,
        g = void 0 === t ? "all" : t,
        h = (0, r.gh)(v.u)
      p[0] !== m ? ((s = { hostId: m }), (p[0] = m), (p[1] = s)) : (s = p[1])
      let f = (0, r._U)(y.FM, s)
      p[2] !== f.data?.roots ? ((a = f.data?.roots ?? []), (p[2] = f.data?.roots), (p[3] = a)) : (a = p[3])
      let x = a,
        { skills: b, isFetching: A, isLoading: M, forceReload: P } = (0, I.a$)(x, m)
      p[4] !== P
        ? ((n = async () => {
            await P()
          }),
          (p[4] = P),
          (p[5] = n))
        : (n = p[5])
      let C = n,
        E = (0, w.i6)(b),
        N = (0, o.No)((0, i.WT)("standalone" === g ? _ : null, m)),
        L = (0, S.OP)(E),
        R = f.isFetching || A,
        T = f.isLoading || M
      return (
        p[6] !== C || p[7] !== h
          ? ((d = () => {
              ;((0, k.j)(h.queryClient), C())
            }),
            (p[6] = C),
            (p[7] = h),
            (p[8] = d))
          : (d = p[8]),
        p[9] !== E || p[10] !== N || p[11] !== b || p[12] !== g
          ? ((c = "standalone" === g ? (0, S.cy)(b, N ?? void 0) : E),
            (p[9] = E),
            (p[10] = N),
            (p[11] = b),
            (p[12] = g),
            (p[13] = c))
          : (c = p[13]),
        p[14] !== C ||
        p[15] !== b ||
        p[16] !== L ||
        p[17] !== R ||
        p[18] !== T ||
        p[19] !== d ||
        p[20] !== c ||
        p[21] !== x
          ? ((u = {
              forceReloadSkills: C,
              installedSkillMatchKeys: L,
              installedSkillMetadata: b,
              isFetching: R,
              isLoading: T,
              markSkillsUpdated: d,
              skills: c,
              workspaceRoots: x,
            }),
            (p[14] = C),
            (p[15] = b),
            (p[16] = L),
            (p[17] = R),
            (p[18] = T),
            (p[19] = d),
            (p[20] = c),
            (p[21] = x),
            (p[22] = u))
          : (u = p[22]),
        u
      )
    }
    function L(e, t, s) {
      let a,
        i,
        n,
        o,
        d = (0, l.c)(15)
      d[0] !== t || d[1] !== s ? ((a = { hostId: t, loadOnMount: s }), (d[0] = t), (d[1] = s), (d[2] = a)) : (a = d[2])
      let {
          data: c,
          errorMessage: u,
          isLoading: p,
          refresh: m,
        } = (function (e) {
          let t,
            s,
            a,
            i,
            n,
            o = (0, l.c)(19),
            { hostId: d, loadOnMount: c } = e,
            u = void 0 === c || c,
            p = (0, r.gh)(v.u)
          o[0] !== u ? ((t = { enabled: u }), (o[0] = u), (o[1] = t)) : (t = o[1])
          let m = (0, r._U)(P.ev, d, t),
            g = m.data?.error ?? (m.error ? (m.error.message ?? m.error) : null)
          o[2] !== d || o[3] !== p
            ? ((s = async () => {
                let e = await (0, P.q_)({ hostId: d, refresh: !0 })
                p.query.setData(P.ev, d, e)
              }),
              (o[2] = d),
              (o[3] = p),
              (o[4] = s))
            : (s = o[4])
          let h = s
          o[5] !== d || o[6] !== m.data?.skills || o[7] !== p
            ? ((a = async (e) => {
                let t = C(m.data?.skills ?? [], e)
                if (t) return t
                let s = await (0, P.q_)({ hostId: d, refresh: !1 })
                return (p.query.setData(P.ev, d, s), C(s.skills, e))
              }),
              (o[5] = d),
              (o[6] = m.data?.skills),
              (o[7] = p),
              (o[8] = a))
            : (a = o[8])
          let f = a
          o[9] !== d || o[10] !== p
            ? ((i = async (e) => {
                let { skill: t, installRoot: s } = e
                return (0, P.kL)({
                  hostId: d,
                  skillId: t.id,
                  repoPath: t.repoPath,
                  installRoot: void 0 === s ? null : s,
                  skillStatsigOverride: await (0, M.Uu)(p, t.id),
                })
              }),
              (o[9] = d),
              (o[10] = p),
              (o[11] = i))
            : (i = o[11])
          let x = i
          return (
            o[12] !== f || o[13] !== g || o[14] !== x || o[15] !== m.data || o[16] !== m.isLoading || o[17] !== h
              ? ((n = {
                  data: m.data,
                  errorMessage: g,
                  isLoading: m.isLoading,
                  refresh: h,
                  ensureSkillByName: f,
                  installSkill: x,
                }),
                (o[12] = f),
                (o[13] = g),
                (o[14] = x),
                (o[15] = m.data),
                (o[16] = m.isLoading),
                (o[17] = h),
                (o[18] = n))
              : (n = o[18]),
            n
          )
        })(a),
        g = s ? u : null,
        h = s && p
      d[3] !== s || d[4] !== m
        ? ((i = async () => {
            s && (await m())
          }),
          (d[3] = s),
          (d[4] = m),
          (d[5] = i))
        : (i = d[5])
      let f = s ? (c?.repoRoot ?? e) : null
      return (
        d[6] !== c?.skills || d[7] !== s
          ? ((n = s ? (c?.skills ?? []) : []), (d[6] = c?.skills), (d[7] = s), (d[8] = n))
          : (n = d[8]),
        d[9] !== g || d[10] !== h || d[11] !== i || d[12] !== f || d[13] !== n
          ? ((o = { errorMessage: g, isLoading: h, refresh: i, repoRoot: f, skills: n }),
            (d[9] = g),
            (d[10] = h),
            (d[11] = i),
            (d[12] = f),
            (d[13] = n),
            (d[14] = o))
          : (o = d[14]),
        o
      )
    }
    function R(e) {
      let t,
        s,
        i,
        o,
        d,
        c,
        u,
        f = (0, l.c)(20),
        { forceReloadSkills: x, hostId: b, onInstalled: y } = e,
        j = (0, r.gh)(v.u),
        A = null != (0, h.y)(b),
        [S, w] = (0, p.useState)(null)
      f[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = Symbol()), (f[0] = t)) : (t = f[0])
      let C = (0, p.useRef)(t)
      f[1] === Symbol.for("react.memo_cache_sentinel") ? ((s = {}), (f[1] = s)) : (s = f[1])
      let [I, _] = (0, p.useState)(s)
      f[2] !== j
        ? ((i = {
            mutationFn: async (e) => (0, P.kL)({ ...e, skillStatsigOverride: await (0, M.Uu)(j, e.skillId) }),
            networkMode: "always",
          }),
          (f[2] = j),
          (f[3] = i))
        : (i = f[3])
      let E = (0, n.n)(i)
      ;(f[4] !== b
        ? ((o = () => {
            ;((C.current = Symbol()), w(null), _((e) => ({ ...e, [b]: [] })))
          }),
          (f[4] = b),
          (f[5] = o))
        : (o = f[5]),
        f[6] !== A || f[7] !== x || f[8] !== b || f[9] !== E || f[10] !== y || f[11] !== j
          ? ((d = (e, t) => {
              if (!A) return
              let s = C.current
              ;(w(e.id),
                E.mutate(
                  { hostId: b, skillId: e.id, repoPath: e.repoPath, installRoot: t },
                  {
                    onSuccess: (t, l) => {
                      t.success &&
                        C.current === s &&
                        (_((e) => {
                          let t = e[l.hostId]
                          return t?.includes(l.skillId) ? e : { ...e, [l.hostId]: [...(t ?? []), l.skillId] }
                        }),
                        (0, k.j)(j.queryClient),
                        x(),
                        y?.(),
                        j
                          .get(g.Id)
                          .success(
                            (0, a.jsx)(m.A, {
                              id: "skills.recommended.installSuccess",
                              defaultMessage: "{skillName} skill installed",
                              values: { skillName: (0, a.jsx)("span", { className: "font-medium", children: e.name }) },
                            }),
                          ))
                    },
                    onSettled: () => {
                      C.current === s && w((t) => (t === e.id ? null : t))
                    },
                  },
                ))
            }),
            (f[6] = A),
            (f[7] = x),
            (f[8] = b),
            (f[9] = E),
            (f[10] = y),
            (f[11] = j),
            (f[12] = d))
          : (d = f[12]))
      let N = I[b]
      return (
        f[13] !== N ? ((c = new Set(N)), (f[13] = N), (f[14] = c)) : (c = f[14]),
        f[15] !== S || f[16] !== o || f[17] !== d || f[18] !== c
          ? ((u = {
              clearInstalledRecommendedSkills: o,
              installRecommendedSkill: d,
              installedRecommendedSkillIds: c,
              installingSkillId: S,
            }),
            (f[15] = S),
            (f[16] = o),
            (f[17] = d),
            (f[18] = c),
            (f[19] = u))
          : (u = f[19]),
        u
      )
    }
  },
}
//# sourceMappingURL=257497.50e4f71fe6.js.map
