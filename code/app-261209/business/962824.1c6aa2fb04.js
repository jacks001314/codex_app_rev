export const __rspack_esm_ids = [962824]
export const __webpack_modules__ = {
  XmbV(e, i, s) {
    s.d(
      i,
      {},
      {
        h: function (e, i, s) {
          if (422 === e)
            switch (i) {
              case "Contact verification send limit reached":
                return "sendLimit"
              case "Contact verification code limit reached":
              case "Contact verification code limit reached for this draft":
                return "codeLimit"
              case "Wait 30 seconds before requesting another code":
                return "cooldown"
              case "The verification code was not accepted":
              case "Invalid phone verification code":
              case "Invalid email verification code":
                return "verify" === s ? "incorrectCode" : "sendError"
              case "Verification expired; request a new code":
                return "expired"
            }
          return 429 === e ? "cooldown" : "send" === s ? "sendError" : "verifyError"
        },
      },
    )
  },
  v7Fs(e, i, s) {
    var t = s("IVLR")
    s.d(
      i,
      {},
      {
        g: function (e, i, s) {
          if ("email" !== e || !i) return !1
          let n = s?.find((e) => "email" === e.field)
          return n?.target !== i && (0, t.P$)(n?.resend_available_at, Date.now()).available
        },
        x: function (e, i) {
          let s,
            n = "u" < typeof document ? null : document,
            a = !0
          function l() {
            if (!a || n?.hidden) return
            let r = (0, t.P$)(e, Date.now())
            ;(i(r),
              null == r.delayMs || r.delayMs <= 0
                ? o()
                : a && !n?.hidden && (s = setTimeout(l, Math.min(1e3, r.delayMs))))
          }
          function r() {
            ;(clearTimeout(s), a && !n?.hidden && (s = setTimeout(l, 0)))
          }
          function o() {
            ;((a = !1), clearTimeout(s), n?.removeEventListener("visibilitychange", r))
          }
          return (r(), n?.addEventListener("visibilitychange", r), o)
        },
      },
    )
  },
  jUt5(e, i, s) {
    var t = s("IIpH")
    s.d(i, { M: () => t.Mt })
  },
  zCGz(e, i, s) {
    var t = s("alUj"),
      n = s("niyd"),
      a = s("on57"),
      l = s("lkCH"),
      r = s("AApV"),
      o = s("ho10"),
      d = s("Uokk"),
      c = s("ZtSy"),
      u = s("Ot7V"),
      f = s("XcNx"),
      h = s("v2mk"),
      m = s("WFY2"),
      p = s("nhlW")
    function g(e) {
      try {
        e()
      } catch {}
    }
    s.d(
      i,
      {},
      {
        t: function (e) {
          let i,
            x,
            v,
            b,
            y,
            w,
            j,
            k,
            A,
            M,
            N,
            _,
            P = (0, n.c)(57),
            {
              verificationUrl: C,
              label: S,
              variant: D,
              size: W,
              radius: T,
              fullWidth: z,
              waitForPersonaReady: R,
              launchOnMount: F,
              endIcon: I,
              disabled: E,
              onClick: U,
              onLaunch: B,
              onLaunchStart: L,
              onOpened: V,
              onComplete: H,
              onActiveChange: G,
              onCancel: O,
            } = e,
            q = void 0 === D ? "default" : D,
            K = void 0 !== F && F
          P[0] === Symbol.for("react.memo_cache_sentinel") ? ((i = (0, f.x)({ browser: !0 })), (P[0] = i)) : (i = P[0])
          let Y = i,
            Z = void 0 !== R && R && Y,
            Q = (0, r.useRef)(null),
            [$, X] = (0, r.useState)(!1),
            [J, ee] = (0, r.useState)(!1),
            ei = (0, r.useRef)(null),
            es = (0, r.useRef)(null)
          ;(P[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((x = () => () => {
                ;(ei.current?.(), (ei.current = null), g(() => es.current?.()), (es.current = null))
              }),
              (v = []),
              (P[1] = x),
              (P[2] = v))
            : ((x = P[1]), (v = P[2])),
            (0, r.useEffect)(x, v),
            P[3] !== Z ||
            P[4] !== G ||
            P[5] !== O ||
            P[6] !== U ||
            P[7] !== H ||
            P[8] !== B ||
            P[9] !== L ||
            P[10] !== V ||
            P[11] !== C
              ? ((b = async function (e) {
                  let i, t
                  if (ei.current) return
                  ;(g(() => es.current?.()), (es.current = null))
                  let n = Z ? (0, l.u)() : void 0,
                    a = !1,
                    r = "prepare",
                    d = () => {
                      ;((a = !0), n?.resolve(void 0), clearTimeout(f), i?.destroy(), (i = void 0))
                    },
                    c = (i, s) => {
                      if (a) return
                      ;(null != s && g(() => t?.onFailed(s)), d(), G?.(!1))
                      let n = null != s
                      try {
                        i && ((r = "complete"), H(i))
                      } catch {
                        n = !0
                      }
                      if (n)
                        try {
                          m.v.warning("Business profile Persona launch failed", { safe: { stage: r } })
                        } catch {}
                      ei.current === d &&
                        ((ei.current = null),
                        (0, o.flushSync)(() => {
                          ;(X(!1), ee(n))
                        }),
                        n &&
                          e.isConnected &&
                          !ei.current &&
                          g(() => {
                            let e = t?.onErrorPresented(s ?? "unknown")
                            es.current = "function" == typeof e ? e : null
                          }),
                        requestAnimationFrame(() => {
                          e.isConnected && !ei.current && e.focus()
                        }))
                    },
                    f = setTimeout(() => c(void 0, "timeout"), 5e4)
                  ;((ei.current = d),
                    X(!0),
                    ee(!1),
                    g(() => {
                      t = L?.()
                    }),
                    Z || G?.(!0),
                    U?.())
                  let h = async function (e) {
                    if (a) return
                    if ((clearTimeout(f), (f = setTimeout(() => c(void 0, "timeout"), 3e4)), !Y)) {
                      if (!(0, u.Rh)({ href: e, initiator: "markdown_link_click", openTarget: "external-browser" }))
                        throw Error("Could not open verification")
                      ;(g(() => V?.()), g(() => t?.onUnconfirmed()), c())
                      return
                    }
                    r = "sdk_load"
                    let l = await s
                      .e(891564)
                      .then(() => s.t("Iv8T", 23))
                      .then(({ default: e }) => e.Client)
                    if (a) return
                    let o = new URL(e).searchParams,
                      d = o.get("inquiry-id")
                    if (!d) return void c(void 0, "unknown")
                    if (
                      ((r = "sdk_open"),
                      (i = new l({
                        inquiryId: d,
                        sessionToken: o.get("session-token") ?? void 0,
                        parent: document.body,
                        onReady: () => {
                          a || (clearTimeout(f), n?.resolve(void 0), g(() => t?.onReady()))
                        },
                        onCancel: () => {
                          a || (g(() => t?.onCancelled()), c(), O?.())
                        },
                        onComplete: () => {
                          a || (g(() => t?.onSdkCompleted()), g(() => t?.onUnconfirmed()), c(d))
                        },
                        onError: () => c(void 0, "unknown"),
                      })),
                      a)
                    )
                      return void i.destroy()
                    if (null != n) {
                      if ((await n.promise, a)) return
                      G?.(!0)
                    }
                    ;(i.open(), g(() => V?.()))
                  }
                  try {
                    B
                      ? (await B(h, () => {
                          a || ei.current !== d || g(() => t?.onFailed("unknown"))
                        })) || (a || g(() => t?.onUnconfirmed()), c())
                      : C
                        ? await h(C)
                        : c(void 0, "unknown")
                  } catch {
                    c(void 0, "unknown")
                  }
                }),
                (P[3] = Z),
                (P[4] = G),
                (P[5] = O),
                (P[6] = U),
                (P[7] = H),
                (P[8] = B),
                (P[9] = L),
                (P[10] = V),
                (P[11] = C),
                (P[12] = b))
              : (b = P[12]))
          let et = b
          P[13] !== et || P[14] !== K
            ? ((y = () => {
                K && null != Q.current && et(Q.current)
              }),
              (P[13] = et),
              (P[14] = K),
              (P[15] = y))
            : (y = P[15])
          let en = (0, r.useEffectEvent)(y)
          ;(P[16] !== K || P[17] !== en
            ? ((w = () => {
                if (K) {
                  let e = requestAnimationFrame(() => en())
                  return () => cancelAnimationFrame(e)
                }
              }),
              (P[16] = K),
              (P[17] = en),
              (P[18] = w))
            : (w = P[18]),
            P[19] !== K ? ((j = [K]), (P[19] = K), (P[20] = j)) : (j = P[20]),
            (0, r.useEffect)(w, j),
            P[21] !== S
              ? ((k =
                  S ??
                  (0, t.jsx)(d.A, {
                    id: "businessProfiles.verification.continueToIdVerification",
                    defaultMessage: "Continue to ID verification",
                  })),
                (P[21] = S),
                (P[22] = k))
              : (k = P[22]))
          let ea = k
          if (!Y && C && !B) {
            let e, i, s, n
            P[23] !== W ? ((e = (0, h.E)(W, "detailAction", "formAction")), (P[23] = W), (P[24] = e)) : (e = P[24])
            let l = e,
              r = l ? "button" : void 0
            ;(P[25] !== l || P[26] !== W
              ? ((i = l
                  ? (0, a.A)(
                      "inline-flex cursor-interaction items-center justify-center gap-2 rounded-full border border-default bg-primary-solid px-4 font-medium whitespace-nowrap text-primary-solid select-none no-drag hover:bg-primary-solid-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      "formAction" === W ? "min-h-10.5 shrink-0 py-2 text-sm leading-5" : "min-h-10 text-base",
                    )
                  : void 0),
                (P[25] = l),
                (P[26] = W),
                (P[27] = i))
              : (i = P[27]),
              P[28] !== U || P[29] !== L
                ? ((s = () => {
                    let e
                    ;(g(() => {
                      e = L?.()
                    }),
                      U?.(),
                      g(() => e?.onUnconfirmed()))
                  }),
                  (P[28] = U),
                  (P[29] = L),
                  (P[30] = s))
                : (s = P[30]))
            let o = l ? "none" : "always"
            return (
              P[31] !== ea || P[32] !== I || P[33] !== r || P[34] !== i || P[35] !== s || P[36] !== o || P[37] !== C
                ? ((n = (0, t.jsxs)(c.G, {
                    appearance: r,
                    className: i,
                    href: C,
                    onClick: s,
                    initiator: "markdown_link_click",
                    openTarget: "external-browser",
                    underline: o,
                    children: [ea, I],
                  })),
                  (P[31] = ea),
                  (P[32] = I),
                  (P[33] = r),
                  (P[34] = i),
                  (P[35] = s),
                  (P[36] = o),
                  (P[37] = C),
                  (P[38] = n))
                : (n = P[38]),
              n
            )
          }
          let el = void 0 !== z && z ? "flex w-full flex-col items-stretch gap-3" : "flex flex-col items-start gap-3",
            er = W ?? ("onboarding" === q ? "responsiveBeaconAction" : void 0),
            eo = "onboarding" === q ? "w-full sm:w-auto" : void 0
          return (
            P[39] !== et ? ((A = (e) => void et(e.currentTarget)), (P[39] = et), (P[40] = A)) : (A = P[40]),
            P[41] !== ea ||
            P[42] !== E ||
            P[43] !== I ||
            P[44] !== $ ||
            P[45] !== T ||
            P[46] !== er ||
            P[47] !== eo ||
            P[48] !== A
              ? ((M = (0, t.jsxs)(p.C, {
                  ref: Q,
                  size: er,
                  className: eo,
                  radius: T,
                  type: "button",
                  pending: $,
                  disabled: E,
                  onClick: A,
                  children: [ea, I],
                })),
                (P[41] = ea),
                (P[42] = E),
                (P[43] = I),
                (P[44] = $),
                (P[45] = T),
                (P[46] = er),
                (P[47] = eo),
                (P[48] = A),
                (P[49] = M))
              : (M = P[49]),
            P[50] !== J || P[51] !== S
              ? ((N =
                  J &&
                  (0, t.jsx)("p", {
                    role: "alert",
                    children:
                      null == S
                        ? (0, t.jsx)(d.A, {
                            id: "businessProfiles.verification.idVerificationRetry",
                            defaultMessage: "We couldn\u2019t open or update ID verification. Try again.",
                          })
                        : (0, t.jsx)(d.A, {
                            id: "businessProfiles.persona.retryCustomLabel",
                            defaultMessage: "We couldn\u2019t open or update verification. Please try again",
                          }),
                  })),
                (P[50] = J),
                (P[51] = S),
                (P[52] = N))
              : (N = P[52]),
            P[53] !== el || P[54] !== M || P[55] !== N
              ? ((_ = (0, t.jsxs)("div", { className: el, children: [M, N] })),
                (P[53] = el),
                (P[54] = M),
                (P[55] = N),
                (P[56] = _))
              : (_ = P[56]),
            _
          )
        },
      },
    )
  },
  x5X9(e, i, s) {
    let t = (0, s("H5Qk").YK)({
      websiteVerified: { id: "businessProfiles.claim.website.verified", defaultMessage: "Website verified" },
      businessDeclined: {
        id: "businessProfiles.businessVerification.businessDeclined.title",
        defaultMessage: "Business verification declined",
      },
      declinedDescription: {
        id: "businessProfiles.overviewVerification.declinedDescription",
        defaultMessage: "Your business verification was declined. You can try verifying again.",
      },
      retryAction: { id: "businessProfiles.businessVerification.retry", defaultMessage: "Try again" },
    })
    s.d(i, {}, { e: t })
  },
  OAFn(e, i, s) {
    var t = s("alUj"),
      n = s("niyd"),
      a = s("Uokk"),
      l = s("fUne"),
      r = s("mUDD"),
      o = s("v2mk"),
      d = s("ty20"),
      c = s("z60z"),
      u = s("l4He")
    let f = {
      workspaceUnavailable: {
        title: u.W.workspaceUnavailable,
        description: u.W.workspaceUnavailableDescription,
        confirm: u.W.continueInPersonal,
        secondary: u.W.tryAgainLater,
      },
      discard: {
        title: u.W.cancelTitle,
        description: u.W.cancelDescription,
        confirm: u.W.discard,
        secondary: u.W.keep,
      },
      cancel: {
        title: u.W.cancelReviewTitle,
        description: u.W.cancelReviewDescription,
        confirm: u.W.cancelSubmission,
        secondary: u.W.keepSubmission,
      },
      save: {
        title: u.W.saveTitle,
        description: u.W.saveDescription,
        confirm: u.W.saveAndExit,
        secondary: u.W.discardFromSave,
      },
    }
    s.d(
      i,
      {},
      {
        C: function (e) {
          let i,
            s,
            u,
            h,
            m,
            p,
            g,
            x,
            v,
            b,
            y,
            w,
            j,
            k,
            A,
            M = (0, n.c)(50),
            {
              kind: N,
              workspaceSurface: _,
              businessName: P,
              errorMessage: C,
              contentProps: S,
              busy: D,
              confirming: W,
              onClose: T,
              onConfirm: z,
              onSecondaryAction: R,
            } = e,
            F = void 0 === W ? D : W,
            I = void 0 === R ? T : R,
            { title: E, description: U, confirm: B, secondary: L } = f[N],
            V = !D
          ;(M[0] !== D || M[1] !== T
            ? ((i = (e) => {
                e || D || T()
              }),
              (M[0] = D),
              (M[1] = T),
              (M[2] = i))
            : (i = M[2]),
            M[3] !== D || M[4] !== z
              ? ((s = (e) => {
                  ;(e.preventDefault(), e.stopPropagation(), D || z())
                }),
                (M[3] = D),
                (M[4] = z),
                (M[5] = s))
              : (s = M[5]),
            M[6] !== E
              ? ((u = (0, t.jsx)(l.L3, {
                  variant: "promotional",
                  className: "text-heading-lg leading-7 font-semibold wrap-anywhere select-none",
                  children: (0, t.jsx)(a.A, { ...E }),
                })),
                (M[6] = E),
                (M[7] = u))
              : (u = M[7]),
            M[8] !== P || M[9] !== N
              ? ((h = "save" === N ? { businessName: (0, t.jsx)("bdi", { children: P }) } : void 0),
                (M[8] = P),
                (M[9] = N),
                (M[10] = h))
              : (h = M[10]),
            M[11] !== U || M[12] !== h
              ? ((m = (0, t.jsx)(l.rr, {
                  className: "text-onboarding-body text-secondary select-none",
                  children: (0, t.jsx)(a.A, { ...U, values: h }),
                })),
                (M[11] = U),
                (M[12] = h),
                (M[13] = m))
              : (m = M[13]),
            M[14] !== N || M[15] !== _
              ? ((p = "workspaceUnavailable" === N && (0, t.jsx)(c.H, { state: "error", surface: _ })),
                (M[14] = N),
                (M[15] = _),
                (M[16] = p))
              : (p = M[16]),
            M[17] !== C || M[18] !== u || M[19] !== m || M[20] !== p
              ? ((g = (0, t.jsxs)("div", { className: "flex flex-col gap-4", children: [u, m, p, C] })),
                (M[17] = C),
                (M[18] = u),
                (M[19] = m),
                (M[20] = p),
                (M[21] = g))
              : (g = M[21]))
          let H = (0, o.E)(N, "cancel", "discard") ? "dangerSolid" : "primary"
          return (
            M[22] !== B ? ((x = (0, t.jsx)(a.A, { ...B })), (M[22] = B), (M[23] = x)) : (x = M[23]),
            M[24] !== D || M[25] !== F || M[26] !== H || M[27] !== x
              ? ((v = (0, t.jsx)(d.d, {
                  className: "w-full",
                  type: "submit",
                  color: H,
                  size: "promotionalAction",
                  loading: F,
                  disabled: D,
                  children: x,
                })),
                (M[24] = D),
                (M[25] = F),
                (M[26] = H),
                (M[27] = x),
                (M[28] = v))
              : (v = M[28]),
            M[29] !== L ? ((b = (0, t.jsx)(a.A, { ...L })), (M[29] = L), (M[30] = b)) : (b = M[30]),
            M[31] !== D || M[32] !== I || M[33] !== b
              ? ((y = (0, t.jsx)(d.d, {
                  className: "w-full",
                  type: "button",
                  color: "ghostSecondary",
                  size: "promotionalLink",
                  disabled: D,
                  onClick: I,
                  children: b,
                })),
                (M[31] = D),
                (M[32] = I),
                (M[33] = b),
                (M[34] = y))
              : (y = M[34]),
            M[35] !== v || M[36] !== y
              ? ((w = (0, t.jsxs)(r.Es, { className: "flex-col", children: [v, y] })),
                (M[35] = v),
                (M[36] = y),
                (M[37] = w))
              : (w = M[37]),
            M[38] !== g || M[39] !== w
              ? ((j = (0, t.jsxs)("div", {
                  className: "flex flex-col gap-8 p-6 pt-14 text-center sm:p-10",
                  children: [g, w],
                })),
                (M[38] = g),
                (M[39] = w),
                (M[40] = j))
              : (j = M[40]),
            M[41] !== j || M[42] !== s
              ? ((k = (0, t.jsx)(r.R4, { as: "form", variant: "chatgpt", onSubmit: s, children: j })),
                (M[41] = j),
                (M[42] = s),
                (M[43] = k))
              : (k = M[43]),
            M[44] !== D || M[45] !== S || M[46] !== k || M[47] !== V || M[48] !== i
              ? ((A = (0, t.jsx)(l.lG, {
                  open: !0,
                  contentProps: S,
                  variant: "centeredText",
                  size: "feature",
                  showDialogClose: V,
                  shouldIgnoreClickOutside: D,
                  onOpenChange: i,
                  children: k,
                })),
                (M[44] = D),
                (M[45] = S),
                (M[46] = k),
                (M[47] = V),
                (M[48] = i),
                (M[49] = A))
              : (A = M[49]),
            A
          )
        },
      },
    )
  },
  Qsgo(e, i, s) {
    s.d(
      i,
      {},
      {
        $: function (e) {
          let i = []
          for (let s = e; s?.parentElement; s = s.parentElement) {
            for (let e of s.parentElement.children)
              e instanceof HTMLElement &&
                e !== s &&
                !e.classList.contains("codex-toast-area") &&
                !e.inert &&
                (e.setAttribute("inert", ""), i.push(e))
            if (s.parentElement === document.body) break
          }
          return () => {
            for (let e of i) e.removeAttribute("inert")
          }
        },
      },
    )
  },
  RE7a(e, i, s) {
    s.d(i, { Z: () => d })
    var t = s("alUj"),
      n = s("niyd")
    let a = (0, s("xvF4").a)({
      name: "checkmark-circle-light-24",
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
        '<path d="M14.775 8.60625c0.225-0.35625 0.69375-0.43125 1.03125-0.20625 0.35625 0.225 0.45 0.69375 0.20625 1.03125l-4.14375 6.20625c-0.375 0.525-1.125 0.6-1.575 0.13125l-2.23125-2.41875c-0.28125-0.3-0.2625-0.76875 0.0375-1.05 0.3-0.28125 0.76875-0.2625 1.05 0.0375l1.81875 1.93125 3.80625-5.6625z" fill="currentColor"/> <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2.25c5.38125 0 9.75 4.36875 9.75 9.75 0 5.38125-4.36875 9.75-9.75 9.75-5.38125 0-9.75-4.36875-9.75-9.75 0-5.38125 4.36875-9.75 9.75-9.75zM12 3.75c-4.55625 0-8.25 3.69375-8.25 8.25 0 4.55625 3.69375 8.25 8.25 8.25 4.55625 0 8.25-3.69375 8.25-8.25 0-4.55625-3.69375-8.25-8.25-8.25z" fill="currentColor"/>',
      ],
    })
    var l = s("on57"),
      r = s("HOLv"),
      o = s("Wdu7")
    function d(e) {
      let i,
        s,
        d,
        c,
        u = (0, n.c)(8),
        { children: f, className: h } = e
      return (
        u[0] !== h
          ? ((i = (0, l.A)(
              "max-w-full rounded-lg! border-0 bg-(--red-600)! px-4! font-[590] text-white! shadow-none!",
              h,
            )),
            (u[0] = h),
            (u[1] = i))
          : (i = u[1]),
        u[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, t.jsx)(r.I, { asset: a, className: "size-6 shrink-0" })), (u[2] = s))
          : (s = u[2]),
        u[3] !== f
          ? ((d = (0, t.jsxs)("span", {
              className: "flex items-center gap-1.5 text-[16px] leading-[26px] tracking-[-0.32px]",
              children: [
                s,
                (0, t.jsx)("span", {
                  className: "min-w-0 [&_a]:[font-weight:inherit]! [&_a]:text-inherit! [&_a]:underline!",
                  children: f,
                }),
              ],
            })),
            (u[3] = f),
            (u[4] = d))
          : (d = u[4]),
        u[5] !== i || u[6] !== d
          ? ((c = (0, t.jsx)(o.F, {
              level: "danger",
              variant: "dangerSolid",
              announce: !1,
              className: i,
              children: d,
            })),
            (u[5] = i),
            (u[6] = d),
            (u[7] = c))
          : (c = u[7]),
        c
      )
    }
  },
  v7Di(e, i, s) {
    s.d(i, { wK: () => d, Rt: () => o, Rz: () => r })
    var t = s("alUj"),
      n = s("niyd"),
      a = s("Uokk"),
      l = s("ZtSy")
    function r(e) {
      let i,
        s,
        r = (0, n.c)(7),
        { children: o, treatment: d, openTarget: c, initiator: u } = e,
        f = void 0 === u ? "open_in_browser_bridge" : u,
        h = "search-consent" === d ? "searchConsentLink-KO6atG" : void 0
      return (
        r[0] !== o
          ? ((i =
              o ??
              (0, t.jsx)(a.A, {
                id: "businessProfiles.legal.businessesInChatGPTTerms",
                defaultMessage: "Businesses in ChatGPT Terms",
              })),
            (r[0] = o),
            (r[1] = i))
          : (i = r[1]),
        r[2] !== f || r[3] !== c || r[4] !== h || r[5] !== i
          ? ((s = (0, t.jsx)(l.G, {
              appearance: "secondary",
              className: h,
              href: "https://openai.com/policies/businesses-in-chatgpt-terms/",
              initiator: f,
              openTarget: c,
              underline: "always",
              children: i,
            })),
            (r[2] = f),
            (r[3] = c),
            (r[4] = h),
            (r[5] = i),
            (r[6] = s))
          : (s = r[6]),
        s
      )
    }
    function o(e) {
      let i,
        s = (0, n.c)(2)
      return (
        s[0] !== e
          ? ((i = (0, t.jsx)(a.A, {
              id: "businessProfiles.legal.consent",
              defaultMessage: "By continuing, you accept OpenAI\u2019s {terms}.",
              values: { terms: (0, t.jsx)(r, { ...e }) },
            })),
            (s[0] = e),
            (s[1] = i))
          : (i = s[1]),
        i
      )
    }
    function d(e) {
      let i,
        s = (0, n.c)(3),
        { inDialog: l, compact: o } = e,
        d = void 0 !== l && l,
        f = void 0 === o ? d : o
      return (
        s[0] !== f || s[1] !== d
          ? ((i = (0, t.jsx)("footer", {
              className: "shrink-0 text-center text-sm text-secondary",
              children: f
                ? (0, t.jsx)(r, { openTarget: d ? "external-browser" : void 0 })
                : (0, t.jsx)("p", {
                    className: "leading-5.5",
                    children: (0, t.jsx)(a.A, {
                      id: "businessProfiles.legal.searchConsent",
                      defaultMessage:
                        "By continuing, you accept <lineBreak></lineBreak><terms>OpenAI\u2019s Businesses in ChatGPT Terms.</terms>",
                      values: { lineBreak: u, terms: c },
                    }),
                  }),
            })),
            (s[0] = f),
            (s[1] = d),
            (s[2] = i))
          : (i = s[2]),
        i
      )
    }
    function c(e) {
      return (0, t.jsx)(r, { treatment: "search-consent", children: e }, "terms")
    }
    function u() {
      return (0, t.jsx)("br", {}, "lineBreak")
    }
  },
  bKwc(e, i, s) {
    var t = s("alUj"),
      n = s("Uokk"),
      a = s("SGsN"),
      l = s("RE7a"),
      r = s("py8O")
    s.d(
      i,
      {},
      {
        H: function (e) {
          let i = r.f.onboardingRateLimited
          e.get(a.Id).custom({
            id: i.id,
            level: "danger",
            errorAnalytics: { toastId: i.id },
            content: () =>
              (0, t.jsx)(l.Z, {
                className: "font-semibold! browser:-translate-y-2",
                children: (0, t.jsx)(n.A, { ...i }),
              }),
          })
        },
      },
    )
  },
  A1JU(e, i, s) {
    var t = s("H5Qk"),
      n = s("py8O"),
      a = s("hB7X")
    let l = (0, t.YK)({
      voip: {
        id: "businessProfiles.verification.phoneDeliveryIssue.voip",
        defaultMessage: "This type of phone number isn\u2019t supported for verification.",
      },
      voipWithNumberChange: {
        id: "businessProfiles.verification.phoneDeliveryIssue.voipWithNumberChange",
        defaultMessage: "This type of phone number isn\u2019t supported for verification. Enter a different number.",
      },
      landline: {
        id: "businessProfiles.verification.phoneDeliveryIssue.landline",
        defaultMessage: "This number can\u2019t receive texts.",
      },
      landlineWithCall: {
        id: "businessProfiles.verification.phoneDeliveryIssue.landlineWithCall",
        defaultMessage: "This number can\u2019t receive texts. Request a verification code by phone call.",
      },
      landlineWithNumberChange: {
        id: "businessProfiles.verification.phoneDeliveryIssue.landlineWithNumberChange",
        defaultMessage: "This number can\u2019t receive texts. Enter a different number.",
      },
      unsupportedRegion: {
        id: "businessProfiles.verification.phoneDeliveryIssue.unsupportedRegion",
        defaultMessage: "Phone verification isn\u2019t available for numbers from this country or region.",
      },
      unsupportedSmsRegion: {
        id: "businessProfiles.verification.phoneDeliveryIssue.unsupportedSmsRegion",
        defaultMessage: "Text verification isn\u2019t available for numbers from this country or region.",
      },
      unsupportedSmsRegionWithWhatsApp: {
        id: "businessProfiles.verification.phoneDeliveryIssue.unsupportedSmsRegionWithWhatsApp",
        defaultMessage: "SMS verification isn\u2019t available for numbers from this country or region.",
      },
      unsupportedWhatsAppRegion: {
        id: "businessProfiles.verification.phoneDeliveryIssue.unsupportedWhatsAppRegion",
        defaultMessage: "WhatsApp verification isn\u2019t available for numbers from this country or region.",
      },
      unsupportedCallRegion: {
        id: "businessProfiles.verification.phoneDeliveryIssue.unsupportedCallRegion",
        defaultMessage: "Phone call verification isn\u2019t available for numbers from this country or region.",
      },
      unsupportedDestination: {
        id: "businessProfiles.verification.phoneDeliveryIssue.unsupportedDestination",
        defaultMessage: "We can\u2019t send a verification code to this number using this method",
      },
      unsupportedNumber: {
        id: "businessProfiles.verification.phoneDeliveryIssue.unsupportedNumber",
        defaultMessage: "We can\u2019t verify this phone number.",
      },
      unsupportedDestinationWithNumberChange: {
        id: "businessProfiles.verification.phoneDeliveryIssue.unsupportedDestinationWithNumberChange",
        defaultMessage: "We can\u2019t verify this phone number. Enter a different number.",
      },
    })
    s.d(
      i,
      {},
      {
        J: function (e) {
          let i
          if (null != e)
            return (
              e.includes("sms") ||
                (i = e.includes("whatsapp") ? l.unsupportedSmsRegionWithWhatsApp : l.unsupportedSmsRegion),
              { sms: i, call: e.includes("call") || e.includes("phone_voice_call") ? void 0 : l.unsupportedCallRegion }
            )
        },
        z: function (e, { canChangeNumber: i = !1, offerCallForLandline: s = !1, confirmedChannels: t } = {}) {
          switch (e?.delivery_issue) {
            case "voip_not_supported":
              return i ? l.voipWithNumberChange : l.voip
            case "landline_sms_not_supported":
              if (s) return l.landlineWithCall
              return i ? l.landlineWithNumberChange : l.landline
            case "unsupported_destination":
              if ("region" === e.delivery_restriction) return l.unsupportedRegion
              if ("channel" === e.delivery_restriction) return l.unsupportedDestination
              if ("channel_in_region" === e.delivery_restriction) {
                if (t?.length === 0) return l.unsupportedRegion
                let i =
                  "verification_type" in e
                    ? (0, a.nM)(e.verification_type, e.phone_delivery_channel)
                    : (0, a.Qg)(e.phone_delivery_channel ?? e.channel)
                if ("sms" === i) {
                  if (t?.includes("whatsapp")) return l.unsupportedSmsRegionWithWhatsApp
                  return t?.includes("phone_voice_call") ? l.landlineWithCall : l.unsupportedSmsRegion
                }
                if ("call" === i) return l.unsupportedCallRegion
                if ("whatsapp" === i) return l.unsupportedWhatsAppRegion
              }
              return i ? l.unsupportedDestinationWithNumberChange : l.unsupportedNumber
            case "attempt_limit_reached":
              return n.f.limitReached
            case "delivery_uncertain":
            case null:
            case void 0:
              return
          }
        },
      },
    )
  },
  kSYk(e, i, s) {
    s.d(i, { A: () => h })
    var t = s("alUj"),
      n = s("niyd"),
      a = s("AApV"),
      l = s("Uokk"),
      r = s("XcNx"),
      o = s("M05Q"),
      d = s("LtFi"),
      c = s("CNZc")
    function u(e) {
      let i,
        s,
        l,
        r,
        u,
        f,
        h = (0, n.c)(46),
        {
          phase: m,
          busy: p,
          disabled: g,
          codeDisabled: x,
          canResend: v,
          cooldownSeconds: b,
          code: y,
          onCodeChange: w,
          onVerify: j,
          invalid: k,
          retryLabel: A,
          showContinue: M,
          error: N,
          onResend: _,
          onCheck: P,
          checkDisabled: C,
          hidePendingActions: S,
          hidePendingStatus: D,
          hideProgress: W,
          backAction: T,
          standaloneCodeForm: z,
        } = e,
        R = void 0 !== x && x,
        F = p || (void 0 !== g && g),
        I = F || !v || b > 0,
        E = (0, a.useRef)(!1)
      h[0] !== R || h[1] !== F || h[2] !== j
        ? ((i = async function (e) {
            if (!F && !R && !E.current && /^\d{6}$/.test(e)) {
              E.current = !0
              try {
                await j(e)
              } catch (e) {
                throw ((E.current = !1), e)
              }
              E.current = !1
            }
          }),
          (h[0] = R),
          (h[1] = F),
          (h[2] = j),
          (h[3] = i))
        : (i = h[3])
      let U = i,
        B = "code" === m && z,
        L = B ? "form" : "div"
      return (
        h[4] !== y || h[5] !== k || h[6] !== A || h[7] !== B || h[8] !== U
          ? ((s = B
              ? (e) => {
                  ;(e.preventDefault(), (k && null == A) || U(y))
                }
              : void 0),
            (h[4] = y),
            (h[5] = k),
            (h[6] = A),
            (h[7] = B),
            (h[8] = U),
            (h[9] = s))
          : (s = h[9]),
        h[10] !== y || h[11] !== k || h[12] !== m || h[13] !== A || h[14] !== U
          ? ((l = (e) => {
              "code" === m &&
                "Enter" === e.key &&
                !e.nativeEvent.isComposing &&
                e.target instanceof HTMLInputElement &&
                (e.preventDefault(), (k && null == A) || U(y))
            }),
            (h[10] = y),
            (h[11] = k),
            (h[12] = m),
            (h[13] = A),
            (h[14] = U),
            (h[15] = l))
          : (l = h[15]),
        h[16] !== T ||
        h[17] !== p ||
        h[18] !== C ||
        h[19] !== y ||
        h[20] !== R ||
        h[21] !== b ||
        h[22] !== N ||
        h[23] !== S ||
        h[24] !== D ||
        h[25] !== F ||
        h[26] !== k ||
        h[27] !== P ||
        h[28] !== w ||
        h[29] !== _ ||
        h[30] !== m ||
        h[31] !== I ||
        h[32] !== A ||
        h[33] !== M ||
        h[34] !== U
          ? ((r =
              "code" === m
                ? (0, t.jsx)(d.I, {
                    backAction: T,
                    code: y,
                    disabled: F || R,
                    pending: p,
                    invalid: k,
                    error: N,
                    retryLabel: A,
                    showContinue: M,
                    actionSize: "formAction",
                    resendDisabled: I,
                    cooldownSeconds: b,
                    onChange: w,
                    onVerify: (e) => void U(e),
                    onResend: _,
                  })
                : (0, t.jsxs)(t.Fragment, {
                    children: [
                      !D && (0, t.jsx)(o.rm, {}),
                      null != N && (0, t.jsx)("p", { role: "alert", className: "text-sm text-danger", children: N }),
                      !S &&
                        (0, t.jsx)("div", {
                          className: "flex flex-wrap gap-2",
                          children: (0, t.jsx)(o.MN, {
                            checkDisabled: F || !0 === C,
                            retryDisabled: I || null == _,
                            onCheck: P,
                            onRetry: () => _?.(),
                            backAction: T,
                          }),
                        }),
                      b > 0 &&
                        (0, t.jsx)("p", {
                          role: "status",
                          className: "text-sm text-secondary",
                          children: (0, t.jsx)(c.j, { seconds: b }),
                        }),
                    ],
                  })),
            (h[16] = T),
            (h[17] = p),
            (h[18] = C),
            (h[19] = y),
            (h[20] = R),
            (h[21] = b),
            (h[22] = N),
            (h[23] = S),
            (h[24] = D),
            (h[25] = F),
            (h[26] = k),
            (h[27] = P),
            (h[28] = w),
            (h[29] = _),
            (h[30] = m),
            (h[31] = I),
            (h[32] = A),
            (h[33] = M),
            (h[34] = U),
            (h[35] = r))
          : (r = h[35]),
        h[36] !== p || h[37] !== W
          ? ((u = p && !W && (0, t.jsx)(o.gv, {})), (h[36] = p), (h[37] = W), (h[38] = u))
          : (u = h[38]),
        h[39] !== L || h[40] !== p || h[41] !== s || h[42] !== l || h[43] !== r || h[44] !== u
          ? ((f = (0, t.jsxs)(L, {
              className: "flex flex-col gap-4",
              "aria-busy": p,
              onSubmit: s,
              onKeyDown: l,
              children: [r, u],
            })),
            (h[39] = L),
            (h[40] = p),
            (h[41] = s),
            (h[42] = l),
            (h[43] = r),
            (h[44] = u),
            (h[45] = f))
          : (f = h[45]),
        f
      )
    }
    var f = s("wODv")
    function h(e) {
      let i,
        s,
        d,
        h,
        m,
        p,
        g,
        x,
        v,
        b,
        y,
        w,
        j,
        k,
        A,
        M,
        N,
        _,
        P,
        C,
        S,
        D,
        W,
        T,
        z,
        R = (0, n.c)(80)
      R[0] !== e
        ? (({
            phase: b,
            delivery: d,
            availableDeliveries: i,
            unavailableDeliveryMessages: k,
            onDeliveryChange: g,
            onSend: v,
            onResend: x,
            retryable: y,
            deliveryDisabled: m,
            deliveryContinueAction: h,
            retryingDelivery: w,
            sendDisabled: j,
            inForm: p,
            ...s
          } = e),
          (R[0] = e),
          (R[1] = i),
          (R[2] = s),
          (R[3] = d),
          (R[4] = h),
          (R[5] = m),
          (R[6] = p),
          (R[7] = g),
          (R[8] = x),
          (R[9] = v),
          (R[10] = b),
          (R[11] = y),
          (R[12] = w),
          (R[13] = j),
          (R[14] = k))
        : ((i = R[1]),
          (s = R[2]),
          (d = R[3]),
          (h = R[4]),
          (m = R[5]),
          (p = R[6]),
          (g = R[7]),
          (x = R[8]),
          (v = R[9]),
          (b = R[10]),
          (y = R[11]),
          (w = R[12]),
          (j = R[13]),
          (k = R[14]))
      let [F, I] = (0, a.useState)(!1),
        [E, U] = (0, a.useState)(!1),
        B = (0, a.useRef)(!1),
        L = s.busy || !0 === s.disabled,
        V = !L && s.canResend && 0 === s.cooldownSeconds && !j,
        H = "delivery" === b || F
      R[15] !== b || R[16] !== H
        ? ((A = (0, r.x)({ browser: !0 }) && "code" === b && !H), (R[15] = b), (R[16] = H), (R[17] = A))
        : (A = R[17])
      let G = A
      R[18] !== V
        ? ((M = async function (e, i) {
            if (V && !B.current) {
              ;((B.current = !0), U(i))
              try {
                ;(await e(), I(!1))
              } catch {}
              ;((B.current = !1), U(!1))
            }
          }),
          (R[18] = V),
          (R[19] = M))
        : (M = R[19])
      let O = M
      R[20] !== i || R[21] !== V || R[22] !== d || R[23] !== v || R[24] !== O || R[25] !== E
        ? ((N = function () {
            V && !E && (!i || i.includes(d)) && O(() => v(d), !0)
          }),
          (R[20] = i),
          (R[21] = V),
          (R[22] = d),
          (R[23] = v),
          (R[24] = O),
          (R[25] = E),
          (R[26] = N))
        : (N = R[26])
      let q = N
      R[27] !== V || R[28] !== x || R[29] !== O
        ? ((_ = function () {
            if (V) {
              if (null == x) return void I(!0)
              O(x, !1)
            }
          }),
          (R[27] = V),
          (R[28] = x),
          (R[29] = O),
          (R[30] = _))
        : (_ = R[30])
      let K = _
      R[31] !== s ||
      R[32] !== F ||
      R[33] !== p ||
      R[34] !== b ||
      R[35] !== K ||
      R[36] !== y ||
      R[37] !== G ||
      R[38] !== H
        ? ((P =
            "code" !== b && H
              ? null
              : (0, t.jsx)(u, {
                  ...s,
                  backAction: H ? void 0 : s.backAction,
                  phase: b,
                  standaloneCodeForm: !p,
                  showContinue: G,
                  hideProgress: !0,
                  retryLabel:
                    y && !F
                      ? (0, t.jsx)(l.A, {
                          id: "businessProfiles.creation.phoneCode.retry",
                          defaultMessage: "Try again",
                        })
                      : void 0,
                  onResend: "code" === b && F ? void 0 : K,
                })),
          (R[31] = s),
          (R[32] = F),
          (R[33] = p),
          (R[34] = b),
          (R[35] = K),
          (R[36] = y),
          (R[37] = G),
          (R[38] = H),
          (R[39] = P))
        : (P = R[39])
      let Y = P
      R[40] !== i ||
      R[41] !== V ||
      R[42] !== s.backAction ||
      R[43] !== s.busy ||
      R[44] !== d ||
      R[45] !== h ||
      R[46] !== m ||
      R[47] !== p ||
      R[48] !== L ||
      R[49] !== g ||
      R[50] !== b ||
      R[51] !== w ||
      R[52] !== q ||
      R[53] !== E ||
      R[54] !== H ||
      R[55] !== k
        ? ((C = H
            ? (0, t.jsx)(f.P, {
                delivery: d,
                availableDeliveries: i,
                unavailableDeliveryMessages: k,
                disabled: L || !0 === m,
                pending: E || (p && "delivery" === b && s.busy),
                sendDisabled: !V || E,
                actionSize: "formAction",
                retrying: w,
                onChange: g,
                onSend: p ? q : void 0,
                continueAction: "delivery" === b ? h : void 0,
                backAction: s.backAction,
              })
            : null),
          (R[40] = i),
          (R[41] = V),
          (R[42] = s.backAction),
          (R[43] = s.busy),
          (R[44] = d),
          (R[45] = h),
          (R[46] = m),
          (R[47] = p),
          (R[48] = L),
          (R[49] = g),
          (R[50] = b),
          (R[51] = w),
          (R[52] = q),
          (R[53] = E),
          (R[54] = H),
          (R[55] = k),
          (R[56] = C))
        : (C = R[56])
      let Z = C
      return (
        R[57] !== s.error || R[58] !== Y
          ? ((S =
              null == Y &&
              null != s.error &&
              (0, t.jsx)("p", { role: "alert", className: "text-sm text-danger", children: s.error })),
            (R[57] = s.error),
            (R[58] = Y),
            (R[59] = S))
          : (S = R[59]),
        R[60] !== p || R[61] !== Z || R[62] !== q
          ? ((D =
              null == Z || p
                ? Z
                : (0, t.jsx)("form", {
                    onSubmit: (e) => {
                      ;(e.preventDefault(), q())
                    },
                    children: Z,
                  })),
            (R[60] = p),
            (R[61] = Z),
            (R[62] = q),
            (R[63] = D))
          : (D = R[63]),
        R[64] !== s.cooldownSeconds || R[65] !== Y
          ? ((W =
              null == Y &&
              s.cooldownSeconds > 0 &&
              (0, t.jsx)("p", {
                role: "status",
                className: "text-sm text-secondary",
                children: (0, t.jsx)(c.j, { seconds: s.cooldownSeconds }),
              })),
            (R[64] = s.cooldownSeconds),
            (R[65] = Y),
            (R[66] = W))
          : (W = R[66]),
        R[67] !== s.busy || R[68] !== s.hideProgress || R[69] !== b || R[70] !== E || R[71] !== G
          ? ((T = s.busy && !s.hideProgress && (0, t.jsx)(o.gv, { visuallyHidden: E || "delivery" === b || G })),
            (R[67] = s.busy),
            (R[68] = s.hideProgress),
            (R[69] = b),
            (R[70] = E),
            (R[71] = G),
            (R[72] = T))
          : (T = R[72]),
        R[73] !== s.busy || R[74] !== Y || R[75] !== T || R[76] !== S || R[77] !== D || R[78] !== W
          ? ((z = (0, t.jsxs)("div", {
              className: "flex flex-col gap-4",
              "aria-busy": s.busy,
              children: [Y, S, D, W, T],
            })),
            (R[73] = s.busy),
            (R[74] = Y),
            (R[75] = T),
            (R[76] = S),
            (R[77] = D),
            (R[78] = W),
            (R[79] = z))
          : (z = R[79]),
        z
      )
    }
  },
  M05Q(e, i, s) {
    var t = s("alUj"),
      n = s("niyd"),
      a = s("Uokk"),
      l = s("RNul"),
      r = s("ty20")
    function o() {
      let e,
        i = (0, n.c)(1)
      return (
        i[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(a.A, {
              id: "chatgpt.localBusiness.claim.delivery.retrySending",
              defaultMessage: "Retry sending",
            })),
            (i[0] = e))
          : (e = i[0]),
        e
      )
    }
    s.d(
      i,
      {},
      {
        MN: function (e) {
          let i,
            s,
            l,
            d,
            c = (0, n.c)(16),
            {
              checkDisabled: u,
              retryDisabled: f,
              checkLoading: h,
              retryLoading: m,
              onCheck: p,
              onRetry: g,
              backAction: x,
            } = e,
            v = void 0 !== h && h,
            b = void 0 !== m && m,
            y = null == p && x,
            w = null == p ? "primary" : "outlineGhost",
            j = f || v
          ;(c[0] === Symbol.for("react.memo_cache_sentinel") ? ((i = (0, t.jsx)(o, {})), (c[0] = i)) : (i = c[0]),
            c[1] !== g || c[2] !== b || c[3] !== w || c[4] !== j
              ? ((s = (0, t.jsx)(r.d, {
                  type: "button",
                  size: "formAction",
                  radius: "full",
                  color: w,
                  disabled: j,
                  loading: b,
                  onClick: g,
                  children: i,
                })),
                (c[1] = g),
                (c[2] = b),
                (c[3] = w),
                (c[4] = j),
                (c[5] = s))
              : (s = c[5]))
          let k = null != p && x
          return (
            c[6] !== u || c[7] !== v || c[8] !== p || c[9] !== b
              ? ((l =
                  null != p
                    ? (0, t.jsx)(r.d, {
                        type: "button",
                        size: "formAction",
                        radius: "full",
                        color: "primary",
                        disabled: u || b,
                        loading: v,
                        onClick: p,
                        children: (0, t.jsx)(a.A, {
                          id: "chatgpt.localBusiness.claim.delivery.checkStatus",
                          defaultMessage: "Check status",
                        }),
                      })
                    : null),
                (c[6] = u),
                (c[7] = v),
                (c[8] = p),
                (c[9] = b),
                (c[10] = l))
              : (l = c[10]),
            c[11] !== y || c[12] !== s || c[13] !== k || c[14] !== l
              ? ((d = (0, t.jsxs)(t.Fragment, { children: [y, s, k, l] })),
                (c[11] = y),
                (c[12] = s),
                (c[13] = k),
                (c[14] = l),
                (c[15] = d))
              : (d = c[15]),
            d
          )
        },
        gv: function (e) {
          let i,
            s,
            r,
            o,
            d = (0, n.c)(9),
            { visuallyHidden: c } = e,
            u = void 0 !== c && c,
            f = u ? "sr-only" : void 0
          d[0] !== u ? ((i = !u && (0, t.jsx)(l.y, {})), (d[0] = u), (d[1] = i)) : (i = d[1])
          let h = u ? void 0 : "sr-only"
          return (
            d[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((s = (0, t.jsx)(a.A, { id: "chatgpt.localBusiness.claim.pending", defaultMessage: "Working\u2026" })),
                (d[2] = s))
              : (s = d[2]),
            d[3] !== h ? ((r = (0, t.jsx)("span", { className: h, children: s })), (d[3] = h), (d[4] = r)) : (r = d[4]),
            d[5] !== f || d[6] !== i || d[7] !== r
              ? ((o = (0, t.jsxs)("div", { className: f, role: "status", children: [i, r] })),
                (d[5] = f),
                (d[6] = i),
                (d[7] = r),
                (d[8] = o))
              : (o = d[8]),
            o
          )
        },
        rm: function () {
          let e,
            i = (0, n.c)(1)
          return (
            i[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, t.jsx)("p", {
                  role: "status",
                  className: "text-secondary",
                  children: (0, t.jsx)(a.A, {
                    id: "chatgpt.localBusiness.claim.status.deliveryPending",
                    defaultMessage:
                      "Your code may still be on its way. Check its status to continue, or request another code if it hasn\u2019t arrived.",
                  }),
                })),
                (i[0] = e))
              : (e = i[0]),
            e
          )
        },
        wn: o,
      },
    )
  },
  fi0l(e, i, s) {
    var t = s("alUj"),
      n = s("niyd"),
      a = s("AApV"),
      l = s("Uokk"),
      r = s("XcNx"),
      o = s("M05Q"),
      d = s("LtFi"),
      c = s("CNZc")
    s.d(
      i,
      {},
      {
        S: function (e) {
          let i,
            s,
            u,
            f,
            h,
            m,
            p,
            g,
            x,
            v,
            b,
            y = (0, n.c)(63),
            {
              step: w,
              code: j,
              disabled: k,
              pending: A,
              invalid: M,
              error: N,
              description: _,
              resendDisabled: P,
              cooldownSeconds: C,
              checkDisabled: S,
              backAction: D,
              onChange: W,
              onVerify: T,
              onSend: z,
              onCheck: R,
            } = e,
            [F, I] = (0, a.useState)(null)
          y[0] !== w ? ((i = "code" === w && (0, r.x)({ browser: !0 })), (y[0] = w), (y[1] = i)) : (i = y[1])
          let E = i,
            U = A || (E && "send" === F),
            B = k || (E && U),
            L = E ? U : A && "request" !== w && null == F
          y[2] !== R || y[3] !== z || y[4] !== F
            ? ((s = async function (e) {
                null == F && (I(e), await (async () => ("send" === e ? z() : R()))().finally(() => I(null)))
              }),
              (y[2] = R),
              (y[3] = z),
              (y[4] = F),
              (y[5] = s))
            : (s = y[5])
          let V = s,
            H = A || null != F
          return (
            y[6] !== _
              ? ((u = null != _ ? (0, t.jsx)("p", { className: "text-secondary", children: _ }) : null),
                (y[6] = _),
                (y[7] = u))
              : (u = y[7]),
            y[8] !== D ||
            y[9] !== j ||
            y[10] !== B ||
            y[11] !== U ||
            y[12] !== C ||
            y[13] !== N ||
            y[14] !== M ||
            y[15] !== W ||
            y[16] !== T ||
            y[17] !== F ||
            y[18] !== P ||
            y[19] !== V ||
            y[20] !== E ||
            y[21] !== w
              ? ((f =
                  "code" === w
                    ? (0, t.jsx)(d.I, {
                        backAction: D,
                        code: j,
                        disabled: B,
                        pending: U,
                        invalid: M,
                        error: N,
                        retryLabel:
                          null == N || B
                            ? void 0
                            : (0, t.jsx)(l.A, {
                                id: "chatgpt.localBusiness.claim.code.verify",
                                defaultMessage: "Verify",
                              }),
                        showContinue: E,
                        actionSize: "formAction",
                        resendDisabled: B || P,
                        cooldownSeconds: C,
                        onChange: W,
                        onVerify: T,
                        resendLoading: !E && "send" === F,
                        onResend: () => void V("send"),
                      })
                    : null),
                (y[8] = D),
                (y[9] = j),
                (y[10] = B),
                (y[11] = U),
                (y[12] = C),
                (y[13] = N),
                (y[14] = M),
                (y[15] = W),
                (y[16] = T),
                (y[17] = F),
                (y[18] = P),
                (y[19] = V),
                (y[20] = E),
                (y[21] = w),
                (y[22] = f))
              : (f = y[22]),
            y[23] !== D ||
            y[24] !== S ||
            y[25] !== C ||
            y[26] !== k ||
            y[27] !== F ||
            y[28] !== P ||
            y[29] !== V ||
            y[30] !== w
              ? ((h =
                  "delivery_pending" === w
                    ? (0, t.jsxs)(t.Fragment, {
                        children: [
                          (0, t.jsx)(o.rm, {}),
                          (0, t.jsx)("div", {
                            className: "flex flex-wrap gap-2",
                            children: (0, t.jsx)(o.MN, {
                              checkDisabled: k || S,
                              retryDisabled: k || P || C > 0,
                              checkLoading: "check" === F,
                              onCheck: () => void V("check"),
                              retryLoading: "send" === F,
                              onRetry: () => void V("send"),
                              backAction: D,
                            }),
                          }),
                        ],
                      })
                    : null),
                (y[23] = D),
                (y[24] = S),
                (y[25] = C),
                (y[26] = k),
                (y[27] = F),
                (y[28] = P),
                (y[29] = V),
                (y[30] = w),
                (y[31] = h))
              : (h = y[31]),
            y[32] !== C || y[33] !== w
              ? ((m =
                  "code" !== w && C > 0
                    ? (0, t.jsx)("p", {
                        role: "status",
                        className: "text-sm text-secondary",
                        children: (0, t.jsx)(c.j, { seconds: C }),
                      })
                    : null),
                (y[32] = C),
                (y[33] = w),
                (y[34] = m))
              : (m = y[34]),
            y[35] !== N || y[36] !== w
              ? ((p =
                  "code" !== w && null != N
                    ? (0, t.jsx)("p", { role: "alert", className: "text-sm text-danger", children: N })
                    : null),
                (y[35] = N),
                (y[36] = w),
                (y[37] = p))
              : (p = y[37]),
            y[38] !== F || y[39] !== A || y[40] !== w
              ? ((g =
                  "request" === w && A && null == F
                    ? (0, t.jsx)("p", {
                        role: "status",
                        className: "text-secondary",
                        children: (0, t.jsx)(l.A, {
                          id: "businessProfiles.creation.contact.sendingCode",
                          defaultMessage: "Sending your code\u2026",
                        }),
                      })
                    : null),
                (y[38] = F),
                (y[39] = A),
                (y[40] = w),
                (y[41] = g))
              : (g = y[41]),
            y[42] !== D || y[43] !== C || y[44] !== k || y[45] !== F || y[46] !== P || y[47] !== V || y[48] !== w
              ? ((x =
                  "request" === w
                    ? (0, t.jsx)("div", {
                        className: "flex flex-wrap gap-2",
                        children: (0, t.jsx)(o.MN, {
                          checkDisabled: !0,
                          retryDisabled: k || P || C > 0,
                          retryLoading: "send" === F,
                          onRetry: () => void V("send"),
                          backAction: D,
                        }),
                      })
                    : null),
                (y[42] = D),
                (y[43] = C),
                (y[44] = k),
                (y[45] = F),
                (y[46] = P),
                (y[47] = V),
                (y[48] = w),
                (y[49] = x))
              : (x = y[49]),
            y[50] !== E || y[51] !== L
              ? ((v = L ? (0, t.jsx)(o.gv, { visuallyHidden: E }) : null), (y[50] = E), (y[51] = L), (y[52] = v))
              : (v = y[52]),
            y[53] !== x ||
            y[54] !== v ||
            y[55] !== H ||
            y[56] !== u ||
            y[57] !== f ||
            y[58] !== h ||
            y[59] !== m ||
            y[60] !== p ||
            y[61] !== g
              ? ((b = (0, t.jsxs)("div", {
                  className: "flex flex-col gap-4",
                  "aria-busy": H,
                  children: [u, f, h, m, p, g, x, v],
                })),
                (y[53] = x),
                (y[54] = v),
                (y[55] = H),
                (y[56] = u),
                (y[57] = f),
                (y[58] = h),
                (y[59] = m),
                (y[60] = p),
                (y[61] = g),
                (y[62] = b))
              : (b = y[62]),
            b
          )
        },
        k: function (e) {
          let i,
            s = (0, n.c)(3),
            { step: a, destination: r } = e
          if ("code" === a) {
            let e
            return (
              s[0] !== r
                ? ((e = (0, t.jsx)(l.A, {
                    id: "chatgpt.localBusiness.claim.email.code.title",
                    defaultMessage: "Enter the verification code sent to {email}",
                    values: { email: (0, t.jsx)("bdi", { className: "wrap-anywhere", children: r }, "email") },
                  })),
                  (s[0] = r),
                  (s[1] = e))
                : (e = s[1]),
              e
            )
          }
          return (
            s[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((i = (0, t.jsx)(l.A, {
                  id: "businessProfiles.verification.email.deliveryPending.title",
                  defaultMessage: "Checking email code delivery",
                })),
                (s[2] = i))
              : (i = s[2]),
            i
          )
        },
      },
    )
  },
  LtFi(e, i, s) {
    s.d(i, { I: () => h })
    var t = s("alUj"),
      n = s("niyd"),
      a = s("AApV"),
      l = s("VsZQ"),
      r = s("Uokk"),
      o = s("on57"),
      d = s("zLIa")
    function c(e) {
      let i,
        s,
        l,
        r,
        c,
        u,
        f,
        h = (0, n.c)(32),
        { id: m, variant: p, value: g, disabled: x, invalid: v, pending: b, label: y, describedBy: w, onChange: j } = e,
        [k, A] = (0, a.useState)(0),
        M = void 0 !== b && b ? null : Math.min(k, g.length, 5)
      if ("field" === p) {
        let e, i
        return (
          h[0] !== j ? ((e = (e) => j(e.target.value)), (h[0] = j), (h[1] = e)) : (e = h[1]),
          h[2] !== w || h[3] !== x || h[4] !== m || h[5] !== v || h[6] !== y || h[7] !== e || h[8] !== g
            ? ((i = (0, t.jsx)(d.pd, {
                id: m,
                variant: "onboarding",
                type: "text",
                inputMode: "numeric",
                autoComplete: "one-time-code",
                pattern: "[0-9]{6}",
                maxLength: 6,
                required: !0,
                value: g,
                disabled: x,
                "aria-invalid": v,
                "aria-label": y,
                "aria-describedby": w,
                onChange: e,
              })),
              (h[2] = w),
              (h[3] = x),
              (h[4] = m),
              (h[5] = v),
              (h[6] = y),
              (h[7] = e),
              (h[8] = g),
              (h[9] = i))
            : (i = h[9]),
          i
        )
      }
      return (
        h[10] === Symbol.for("react.memo_cache_sentinel") ? ((i = [0, 1]), (h[10] = i)) : (i = h[10]),
        h[11] !== M || h[12] !== v || h[13] !== g
          ? ((s = (0, t.jsx)("div", {
              "aria-hidden": "true",
              className: "flex items-center gap-3",
              children: i.map((e) =>
                (0, t.jsxs)(
                  "div",
                  {
                    className: "flex items-center gap-3",
                    children: [
                      1 === e && (0, t.jsx)("span", { className: "size-1 rounded-full bg-neutral-solid" }),
                      (0, t.jsx)("div", {
                        className: (0, o.A)(
                          "flex divide-x overflow-hidden rounded-lg border",
                          v ? "divide-text-danger border-text-danger" : "divide-border border-default",
                        ),
                        children: [0, 1, 2].map((i) =>
                          (0, t.jsx)(
                            "span",
                            {
                              className: (0, o.A)(
                                "flex h-12 w-10 items-center justify-center text-lg first:rounded-l-lg last:rounded-r-lg sm:w-12",
                                3 * e + i === M &&
                                  "group-focus-within/verification-code:ring-2 group-focus-within/verification-code:ring-inset",
                                v
                                  ? "group-focus-within/verification-code:ring-text-danger"
                                  : "group-focus-within/verification-code:ring-ring",
                              ),
                              children:
                                g[3 * e + i] ??
                                (3 * e + i === M &&
                                  (0, t.jsx)("span", {
                                    className: "hidden h-6 w-px bg-current group-focus-within/verification-code:block",
                                  })),
                            },
                            i,
                          ),
                        ),
                      }),
                    ],
                  },
                  e,
                ),
              ),
            })),
            (h[11] = M),
            (h[12] = v),
            (h[13] = g),
            (h[14] = s))
          : (s = h[14]),
        h[15] !== g
          ? ((l = (e) => {
              let i = e.currentTarget
              "Backspace" === e.key &&
                g.length > 0 &&
                0 === i.selectionStart &&
                0 === i.selectionEnd &&
                i.setSelectionRange(0, 1)
            }),
            (h[15] = g),
            (h[16] = l))
          : (l = h[16]),
        h[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (e) => A(e.currentTarget.selectionStart ?? 0)), (h[17] = r))
          : (r = h[17]),
        h[18] !== j ? ((c = (e) => j(e.target.value)), (h[18] = j), (h[19] = c)) : (c = h[19]),
        h[20] !== w ||
        h[21] !== x ||
        h[22] !== m ||
        h[23] !== v ||
        h[24] !== y ||
        h[25] !== l ||
        h[26] !== c ||
        h[27] !== g
          ? ((u = (0, t.jsx)("input", {
              id: m,
              className:
                "absolute inset-0 size-full rounded-lg bg-transparent text-transparent caret-transparent opacity-0 outline-none",
              autoFocus: !0,
              type: "text",
              inputMode: "numeric",
              autoComplete: "one-time-code",
              maxLength: 6,
              value: g,
              disabled: x,
              "aria-invalid": v,
              "aria-describedby": w,
              "aria-label": y,
              onKeyDown: l,
              onSelect: r,
              onChange: c,
            })),
            (h[20] = w),
            (h[21] = x),
            (h[22] = m),
            (h[23] = v),
            (h[24] = y),
            (h[25] = l),
            (h[26] = c),
            (h[27] = g),
            (h[28] = u))
          : (u = h[28]),
        h[29] !== s || h[30] !== u
          ? ((f = (0, t.jsxs)("div", {
              className: "group/verification-code relative w-fit max-w-full",
              dir: "ltr",
              children: [s, u],
            })),
            (h[29] = s),
            (h[30] = u),
            (h[31] = f))
          : (f = h[31]),
        f
      )
    }
    var u = s("CNZc"),
      f = s("nhlW")
    function h(e) {
      let i,
        s,
        o,
        d,
        h,
        m,
        p,
        g,
        x = (0, n.c)(40),
        {
          code: v,
          disabled: b,
          pending: y,
          invalid: w,
          error: j,
          retryLabel: k,
          showContinue: A,
          backAction: M,
          actionSize: N,
          resendDisabled: _,
          resendLoading: P,
          cooldownSeconds: C,
          onChange: S,
          onVerify: D,
          onResend: W,
        } = e,
        T = void 0 !== A && A,
        z = void 0 === N ? "formAction" : N,
        R = void 0 !== P && P,
        F = (0, l.A)(),
        I = (0, a.useId)()
      x[0] !== k || x[1] !== T
        ? ((i = k ?? (T ? (0, t.jsx)(r.A, { id: "common.continue", defaultMessage: "Continue" }) : null)),
          (x[0] = k),
          (x[1] = T),
          (x[2] = i))
        : (i = x[2])
      let E = i,
        U = null != j ? I : void 0
      return (
        x[3] !== F
          ? ((s = F.formatMessage({
              id: "businessProfiles.verification.phoneCode.label",
              defaultMessage: "Six-digit verification code",
            })),
            (x[3] = F),
            (x[4] = s))
          : (s = x[4]),
        x[5] !== b || x[6] !== S || x[7] !== D
          ? ((o = (e) => {
              let i = e.replace(/\D/g, "").slice(0, 6)
              ;(S(i), b || 6 !== i.length || D(i))
            }),
            (x[5] = b),
            (x[6] = S),
            (x[7] = D),
            (x[8] = o))
          : (o = x[8]),
        x[9] !== v || x[10] !== b || x[11] !== w || x[12] !== y || x[13] !== U || x[14] !== s || x[15] !== o
          ? ((d = (0, t.jsx)(c, {
              variant: "grouped",
              value: v,
              disabled: b,
              pending: y,
              invalid: w,
              describedBy: U,
              label: s,
              onChange: o,
            })),
            (x[9] = v),
            (x[10] = b),
            (x[11] = w),
            (x[12] = y),
            (x[13] = U),
            (x[14] = s),
            (x[15] = o),
            (x[16] = d))
          : (d = x[16]),
        x[17] !== j || x[18] !== I
          ? ((h =
              null != j
                ? (0, t.jsx)("p", { id: I, role: "alert", className: "text-sm text-danger", children: j })
                : null),
            (x[17] = j),
            (x[18] = I),
            (x[19] = h))
          : (h = x[19]),
        x[20] !== C || x[21] !== W || x[22] !== _ || x[23] !== R
          ? ((m =
              null != W
                ? (0, t.jsxs)("div", {
                    className: "flex flex-wrap items-center gap-1 text-sm text-secondary",
                    children: [
                      (0, t.jsx)(r.A, {
                        id: "businessProfiles.verification.phoneCode.resendPrompt",
                        defaultMessage: "Didn\u2019t receive your code?",
                      }),
                      (0, t.jsx)(u.l, { variant: "inline", disabled: _, loading: R, cooldownSeconds: C, onResend: W }),
                    ],
                  })
                : null),
            (x[20] = C),
            (x[21] = W),
            (x[22] = _),
            (x[23] = R),
            (x[24] = m))
          : (m = x[24]),
        x[25] !== E ||
        x[26] !== z ||
        x[27] !== M ||
        x[28] !== v ||
        x[29] !== b ||
        x[30] !== D ||
        x[31] !== y ||
        x[32] !== k ||
        x[33] !== T
          ? ((p =
              null != M || null != E
                ? (0, t.jsxs)("div", {
                    className: "flex flex-wrap items-center gap-2",
                    children: [
                      M,
                      null != E
                        ? (0, t.jsx)(f.C, {
                            type: "button",
                            size: z,
                            radius: "full",
                            color: "primary",
                            pending: T && y,
                            disabled: null == k || b || !/^\d{6}$/.test(v),
                            onClick: null == k ? void 0 : () => D(v),
                            children: E,
                          })
                        : null,
                    ],
                  })
                : null),
            (x[25] = E),
            (x[26] = z),
            (x[27] = M),
            (x[28] = v),
            (x[29] = b),
            (x[30] = D),
            (x[31] = y),
            (x[32] = k),
            (x[33] = T),
            (x[34] = p))
          : (p = x[34]),
        x[35] !== m || x[36] !== p || x[37] !== d || x[38] !== h
          ? ((g = (0, t.jsxs)("div", { className: "flex flex-col gap-4", children: [d, h, m, p] })),
            (x[35] = m),
            (x[36] = p),
            (x[37] = d),
            (x[38] = h),
            (x[39] = g))
          : (g = x[39]),
        g
      )
    }
  },
  wODv(e, i, s) {
    var t = s("alUj"),
      n = s("niyd"),
      a = s("sfaI"),
      l = s("H5Qk"),
      r = s("VsZQ"),
      o = s("Uokk"),
      d = s("M05Q"),
      c = s("nhlW")
    let u = (0, l.YK)({
        sms: { id: "businessProfiles.verification.phoneDelivery.sms", defaultMessage: "Text message" },
        whatsapp: { id: "businessProfiles.verification.phoneDelivery.whatsapp", defaultMessage: "WhatsApp" },
        call: { id: "businessProfiles.verification.phoneDelivery.call", defaultMessage: "Phone call" },
      }),
      f = (0, l.YK)({
        sms: { id: "businessProfiles.verification.phoneDelivery.smsDescription", defaultMessage: "Get a code by SMS" },
        smsWithWhatsApp: {
          id: "businessProfiles.verification.phoneDelivery.smsWithWhatsAppDescription",
          defaultMessage: "Get a code by SMS.",
        },
        whatsapp: {
          id: "businessProfiles.verification.phoneDelivery.whatsappDescription",
          defaultMessage: "Get a code in WhatsApp.",
        },
        call: {
          id: "businessProfiles.verification.phoneDelivery.callDescription",
          defaultMessage: "Get a code through an automated phone call.",
        },
      })
    function h(e) {
      let i,
        s,
        l,
        d,
        c,
        h,
        m,
        p,
        g,
        x,
        v,
        b,
        y = (0, n.c)(35),
        { delivery: w, availableDeliveries: j, unavailableDeliveryMessages: k, disabled: A, onChange: M } = e
      y[0] !== j ? ((i = void 0 === j ? ["sms", "call"] : j), (y[0] = j), (y[1] = i)) : (i = y[1])
      let N = i,
        _ = (0, r.A)()
      y[2] !== N ? ((s = N.includes("whatsapp")), (y[2] = N), (y[3] = s)) : (s = y[3])
      let P = s
      if (y[4] !== N || y[5] !== w || y[6] !== A || y[7] !== _ || y[8] !== P || y[9] !== M || y[10] !== k) {
        let e = P ? ["sms", "whatsapp", "call"] : ["sms", "call"]
        ;((d = "rounded-2xl border border-default"),
          (l = a.z),
          (c = w && !k?.[w] ? w : ""),
          y[19] !== N || y[20] !== M
            ? ((h = (e) => {
                e && N.includes(e) && M(e)
              }),
              (y[19] = N),
              (y[20] = M),
              (y[21] = h))
            : (h = y[21]),
          (m = A),
          (p = "list"),
          y[22] !== _
            ? ((g = _.formatMessage({
                id: "businessProfiles.verification.phoneDelivery.label",
                defaultMessage: "Code delivery method",
              })),
              (y[22] = _),
              (y[23] = g))
            : (g = y[23]),
          (x = e.map((e) => {
            let i = N.includes(e),
              s = k?.[e] ?? f["sms" === e && P ? "smsWithWhatsApp" : e]
            return (0, t.jsx)(
              a.z.Item,
              {
                value: e,
                disabled: !i,
                block: !0,
                children: (0, t.jsxs)("span", {
                  className: "flex min-w-0 flex-col text-base",
                  children: [
                    (0, t.jsx)("span", { children: (0, t.jsx)(o.A, { ...u[e] }) }),
                    (0, t.jsx)("span", {
                      className: i ? "text-sm text-secondary" : "text-sm",
                      children: (0, t.jsx)(o.A, { ...s }),
                    }),
                  ],
                }),
              },
              e,
            )
          })),
          (y[4] = N),
          (y[5] = w),
          (y[6] = A),
          (y[7] = _),
          (y[8] = P),
          (y[9] = M),
          (y[10] = k),
          (y[11] = l),
          (y[12] = d),
          (y[13] = c),
          (y[14] = h),
          (y[15] = m),
          (y[16] = p),
          (y[17] = g),
          (y[18] = x))
      } else ((l = y[11]), (d = y[12]), (c = y[13]), (h = y[14]), (m = y[15]), (p = y[16]), (g = y[17]), (x = y[18]))
      return (
        y[24] !== l || y[25] !== c || y[26] !== h || y[27] !== m || y[28] !== p || y[29] !== g || y[30] !== x
          ? ((v = (0, t.jsx)(l, { value: c, onChange: h, disabled: m, variant: p, "aria-label": g, children: x })),
            (y[24] = l),
            (y[25] = c),
            (y[26] = h),
            (y[27] = m),
            (y[28] = p),
            (y[29] = g),
            (y[30] = x),
            (y[31] = v))
          : (v = y[31]),
        y[32] !== d || y[33] !== v
          ? ((b = (0, t.jsx)("div", { className: d, children: v })), (y[32] = d), (y[33] = v), (y[34] = b))
          : (b = y[34]),
        b
      )
    }
    s.d(
      i,
      {},
      {
        F: h,
        P: function (e) {
          let i,
            s,
            a,
            l,
            r,
            u = (0, n.c)(26),
            {
              delivery: f,
              availableDeliveries: m,
              unavailableDeliveryMessages: p,
              disabled: g,
              pending: x,
              sendDisabled: v,
              actionSize: b,
              retrying: y,
              onChange: w,
              onSend: j,
              backAction: k,
              continueAction: A,
              progress: M,
            } = e
          u[0] !== m ? ((i = void 0 === m ? ["sms", "call"] : m), (u[0] = m), (u[1] = i)) : (i = u[1])
          let N = i,
            _ = void 0 === v ? g : v,
            P = void 0 === b ? "formAction" : b,
            C = void 0 !== y && y
          u[2] !== N || u[3] !== f || u[4] !== g || u[5] !== w || u[6] !== p
            ? ((s = (0, t.jsx)(h, {
                delivery: f,
                availableDeliveries: N,
                unavailableDeliveryMessages: p,
                disabled: g,
                onChange: w,
              })),
              (u[2] = N),
              (u[3] = f),
              (u[4] = g),
              (u[5] = w),
              (u[6] = p),
              (u[7] = s))
            : (s = u[7])
          let S = C || null != k ? "flex flex-wrap items-center gap-2" : "flex flex-col"
          return (
            u[8] !== P ||
            u[9] !== N ||
            u[10] !== A ||
            u[11] !== f ||
            u[12] !== g ||
            u[13] !== j ||
            u[14] !== x ||
            u[15] !== C ||
            u[16] !== _
              ? ((a =
                  A ??
                  (0, t.jsx)(c.C, {
                    type: null == j ? "submit" : "button",
                    onClick: j,
                    size: P,
                    radius: "full",
                    color: "primary",
                    pending: x,
                    disabled: g || _ || !N.includes(f),
                    children: C
                      ? (0, t.jsx)(d.wn, {})
                      : (0, t.jsx)(o.A, {
                          id: "businessProfiles.verification.phoneDelivery.send",
                          defaultMessage: "Get code",
                        }),
                  })),
                (u[8] = P),
                (u[9] = N),
                (u[10] = A),
                (u[11] = f),
                (u[12] = g),
                (u[13] = j),
                (u[14] = x),
                (u[15] = C),
                (u[16] = _),
                (u[17] = a))
              : (a = u[17]),
            u[18] !== k || u[19] !== S || u[20] !== a
              ? ((l = (0, t.jsxs)("div", { className: S, children: [k, a] })),
                (u[18] = k),
                (u[19] = S),
                (u[20] = a),
                (u[21] = l))
              : (l = u[21]),
            u[22] !== M || u[23] !== s || u[24] !== l
              ? ((r = (0, t.jsxs)("div", { className: "flex flex-col gap-4", children: [s, M, l] })),
                (u[22] = M),
                (u[23] = s),
                (u[24] = l),
                (u[25] = r))
              : (r = u[25]),
            r
          )
        },
      },
    )
  },
  CNZc(e, i, s) {
    var t = s("alUj"),
      n = s("niyd"),
      a = s("Uokk"),
      l = s("ty20")
    function r(e) {
      let i,
        s = (0, n.c)(2),
        { seconds: l } = e
      return (
        s[0] !== l
          ? ((i = (0, t.jsx)(a.A, {
              id: "businessProfiles.verification.resend.label",
              defaultMessage: "{seconds, plural, =0 {Resend code} one {Resend code in #s} other {Resend code in #s}}",
              values: { seconds: l },
            })),
            (s[0] = l),
            (s[1] = i))
          : (i = s[1]),
        i
      )
    }
    s.d(
      i,
      {},
      {
        j: r,
        l: function (e) {
          let i,
            s,
            a,
            o = (0, n.c)(12),
            { variant: d, disabled: c, loading: u, cooldownSeconds: f, onResend: h } = e,
            m = void 0 === f ? 0 : f,
            p = m > 0
          o[0] !== d
            ? ((i =
                "inline" === d
                  ? { className: "underline underline-offset-4", size: "inline", color: "ghostSecondary" }
                  : { size: "formAction", color: "secondary" }),
              (o[0] = d),
              (o[1] = i))
            : (i = o[1])
          let g = i,
            x = c || p
          return (
            o[2] !== m ? ((s = (0, t.jsx)(r, { seconds: m })), (o[2] = m), (o[3] = s)) : (s = o[3]),
            o[4] !== g.className ||
            o[5] !== g.color ||
            o[6] !== g.size ||
            o[7] !== u ||
            o[8] !== h ||
            o[9] !== x ||
            o[10] !== s
              ? ((a = (0, t.jsx)(l.d, {
                  className: g.className,
                  size: g.size,
                  type: "button",
                  color: g.color,
                  loading: u,
                  disabled: x,
                  onClick: h,
                  children: s,
                })),
                (o[4] = g.className),
                (o[5] = g.color),
                (o[6] = g.size),
                (o[7] = u),
                (o[8] = h),
                (o[9] = x),
                (o[10] = s),
                (o[11] = a))
              : (a = o[11]),
            a
          )
        },
      },
    )
  },
  nhlW(e, i, s) {
    var t = s("alUj"),
      n = s("niyd"),
      a = s("ty20")
    s.d(
      i,
      {},
      {
        C: function (e) {
          let i,
            s,
            l,
            r,
            o = (0, n.c)(7)
          o[0] !== e
            ? (({ pending: s, loading: l, ...i } = e), (o[0] = e), (o[1] = i), (o[2] = s), (o[3] = l))
            : ((i = o[1]), (s = o[2]), (l = o[3]))
          let d = void 0 !== l && l,
            c = (void 0 !== s && s) || d
          return (
            o[4] !== i || o[5] !== c
              ? ((r = (0, t.jsx)(a.d, { ...i, loading: c })), (o[4] = i), (o[5] = c), (o[6] = r))
              : (r = o[6]),
            r
          )
        },
      },
    )
  },
  AE0M(e, i, s) {
    ;(s("RZi8"),
      s("cX6x"),
      s("BOYr"),
      s.d(
        i,
        {},
        {
          i: function (e) {
            return null
          },
          w: function () {
            return !1
          },
        },
      ))
  },
  Fpmo(e, i, s) {
    s.d(i, { Ax: () => V, If: () => z, vJ: () => R })
    var t = s("alUj"),
      n = s("niyd"),
      a = s("IVLR"),
      l = s("v7Fs"),
      r = s("xvF4")
    let o = (0, r.a)({
      name: "arrow-down-line-horizontal-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 2.791504, y: 2.458496, width: 14.416992, height: 15.083008 },
        visualBounds: { x: 2.791504, y: 2.458496, width: 14.416992, height: 15.083008 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.791504, y: 2.458496, width: 14.416992, height: 15.083008 },
        center: { x: 10, y: 10 },
        insets: { top: 2.458496, right: 2.791504, bottom: 2.458496, left: 2.791504 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10 }, foreground: { x: 10, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M16.32813 15.79688c0.48437 0 0.875 0.39062 0.875 0.875 0 0.48437-0.39063 0.875-0.875 0.875h-12.65625c-0.48438 0-0.875-0.39063-0.875-0.875 0-0.48438 0.39062-0.875 0.875-0.875h12.65625z" fill="currentColor"/> <path d="M10 2.45313c0.48438 0 0.875 0.39062 0.875 0.875v7.0625l2.67188-2.67188c0.34375-0.34375 0.89062-0.34375 1.23437 0 0.34375 0.34375 0.34375 0.89063 0 1.23438l-3.8125 3.8125c-0.53125 0.53125-1.40625 0.53125-1.9375 0l-3.8125-3.8125c-0.34375-0.34375-0.34375-0.89063 0-1.23438 0.34375-0.34375 0.89063-0.34375 1.23438 0l2.67187 2.67188v-7.0625c0-0.48438 0.39063-0.875 0.875-0.875z" fill="currentColor"/>',
      ],
    })
    var d = s("dezE"),
      c = s("F0RO"),
      u = s("c2O3"),
      f = s("YsdL"),
      h = s("Eg2v")
    let m = (0, r.a)({
        name: "square-code-light-20",
        canvas: {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          frame: { x: 0, y: 0, width: 20, height: 20 },
          inkBounds: { x: 2.251465, y: 2.251953, width: 15.49707, height: 15.49707 },
          visualBounds: { x: 2.251465, y: 2.251953, width: 15.49707, height: 15.49707 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 2.251465, y: 2.251953, width: 15.49707, height: 15.49707 },
          center: { x: 10, y: 10.000488 },
          insets: { top: 2.251953, right: 2.251465, bottom: 2.250977, left: 2.251465 },
          anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10.000488 }, foreground: { x: 10, y: 10.000488 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M6.20313 7.42188c0.21875-0.29688 0.64062-0.34375 0.9375-0.125 0.28125 0.21875 0.34375 0.625 0.125 0.92187l-1.32813 1.78125 1.32813 1.78125c0.21875 0.29688 0.15625 0.70313-0.125 0.92188-0.29688 0.23437-0.71875 0.17187-0.9375-0.125l-1.64063-2.17188c-0.17187-0.25-0.17187-0.5625 0-0.8125l1.64063-2.17187z" fill="currentColor"/> <path d="M10.5 7.53125c0.15625-0.32812 0.5625-0.46875 0.89063-0.29687 0.32812 0.15625 0.45312 0.5625 0.29687 0.89062l-2.1875 4.34375c-0.15625 0.32813-0.5625 0.46875-0.89062 0.29688-0.32813-0.15625-0.45313-0.5625-0.29688-0.89063l2.1875-4.34375z" fill="currentColor"/> <path d="M12.85938 7.29688c0.29687-0.21875 0.71875-0.17188 0.9375 0.125l1.64062 2.17187c0.17188 0.25 0.17188 0.5625 0 0.8125l-1.64062 2.17188c-0.21875 0.29687-0.64063 0.35937-0.9375 0.125-0.28125-0.21875-0.34375-0.625-0.125-0.92188l1.32812-1.78125-1.32812-1.78125c-0.21875-0.29687-0.15625-0.70312 0.125-0.92187z" fill="currentColor"/> <path d="M14.75 2.25c1.65625 0 3 1.34375 3 3v9.5c0 1.65625-1.34375 3-3 3h-9.5c-1.65625 0-3-1.34375-3-3v-9.5c0-1.65625 1.34375-3 3-3h9.5zM5.25 3.57813c-0.92187 0-1.67187 0.75-1.67187 1.67187v9.5c0 0.92188 0.75 1.67188 1.67187 1.67188h9.5c0.92188 0 1.67188-0.75 1.67188-1.67188v-9.5c0-0.92187-0.75-1.67187-1.67188-1.67187h-9.5z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      }),
      p = (0, r.a)({
        name: "square-on-square-regular-20",
        canvas: {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          frame: { x: 0, y: 0, width: 20, height: 20 },
          inkBounds: { x: 1.625, y: 1.575195, width: 16.75, height: 16.75 },
          visualBounds: { x: 1.625, y: 1.575195, width: 16.75, height: 16.75 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.625, y: 1.575195, width: 16.75, height: 16.75 },
          center: { x: 10, y: 9.950195 },
          insets: { top: 1.575195, right: 1.625, bottom: 1.674805, left: 1.625 },
          anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 9.950195 }, foreground: { x: 10, y: 9.950195 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M15.09375 1.57813c1.8125 0 3.28125 1.46875 3.28125 3.26562v6.04688c0 1.79687-1.46875 3.26562-3.28125 3.26562h-0.89062v0.89063c0 1.8125-1.46875 3.28125-3.26563 3.28125h-6.03125c-1.8125 0-3.28125-1.46875-3.28125-3.28125v-6.03125c0-1.8125 1.46875-3.26563 3.28125-3.26563h0.89063v-0.90625c0-1.79687 1.46875-3.26562 3.26562-3.26562h6.03125zM4.90625 7.5c-0.84375 0-1.53125 0.67188-1.53125 1.51563v6.03125c0 0.84375 0.6875 1.53125 1.53125 1.53125h6.03125c0.84375 0 1.51563-0.6875 1.51563-1.53125v-6.03125c0-0.84375-0.67188-1.51563-1.51563-1.51563h-6.03125zM9.0625 3.32813c-0.84375 0-1.51562 0.6875-1.51562 1.51562v0.90625h3.39062c1.8125 0 3.26563 1.45313 3.26563 3.26563v3.39062h0.89062c0.84375 0 1.53125-0.6875 1.53125-1.51562v-6.04688c0-0.82812-0.6875-1.51562-1.53125-1.51562h-6.03125z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      }),
      g = (0, r.a)({
        name: "window-badge-arrow-up-left-light-20",
        canvas: {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          frame: { x: 0, y: 0, width: 20, height: 20 },
          inkBounds: { x: 1.417969, y: 2.667969, width: 17.181641, height: 15.982422 },
          visualBounds: { x: 1.417969, y: 2.667969, width: 17.181641, height: 15.982422 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.417969, y: 2.667969, width: 17.181641, height: 15.982422 },
          center: { x: 10.008789, y: 10.65918 },
          insets: { top: 2.667969, right: 1.40039, bottom: 1.349609, left: 1.417969 },
          anchors: {
            frame: { x: 10, y: 10 },
            ink: { x: 10.008789, y: 10.65918 },
            foreground: { x: 10.008789, y: 10.65918 },
          },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M17.9375 13.53125c0.35938 0 0.65625 0.29688 0.65625 0.67188 0 0.35937-0.29687 0.67187-0.65625 0.67187h-2.17187l2.5 2.5c0.26562 0.26563 0.26562 0.6875 0 0.9375-0.25 0.26563-0.67188 0.26563-0.9375 0l-2.51563-2.5v2.17188c0 0.375-0.29687 0.67187-0.65625 0.67187-0.375 0-0.67187-0.29687-0.67187-0.67187v-3.35938c0-0.60937 0.48437-1.09375 1.07812-1.09375h3.375z" fill="currentColor"/> <path d="M13.10938 2.67188c0.82812 0 1.5 0 2.03125 0.04687 0.54687 0.03125 1.01562 0.125 1.4375 0.34375 0.6875 0.35938 1.25 0.92188 1.60937 1.60938 0.21875 0.42187 0.3125 0.89062 0.34375 1.4375 0.04688 0.53125 0.04688 1.1875 0.04688 2.01562v1.875c0 0.35938-0.29688 0.67188-0.65625 0.67188-0.375 0-0.67188-0.3125-0.67188-0.67188v-1.875c0-0.84375 0-1.4375-0.03125-1.90625-0.04687-0.45312-0.10937-0.73437-0.21875-0.95312-0.23437-0.4375-0.57812-0.78125-1.01562-1.01563-0.21875-0.10937-0.5-0.17187-0.95313-0.21875-0.46875-0.03125-1.0625-0.03125-1.92187-0.03125h-6.23438c-0.84375 0-1.4375 0-1.90625 0.03125-0.46875 0.04688-0.73437 0.10938-0.95312 0.21875-0.4375 0.23438-0.78125 0.57813-1.01563 1.01563-0.10937 0.21875-0.17187 0.48437-0.21875 0.95312-0.03125 0.46875-0.03125 1.0625-0.03125 1.90625v3.73438c0 0.85937 0 1.45312 0.03125 1.92187 0.04688 0.45313 0.10938 0.73438 0.21875 0.95313 0.23438 0.4375 0.57813 0.78125 1.01563 1.01562 0.21875 0.10938 0.5 0.17188 0.95312 0.21875 0.46875 0.03125 1.0625 0.03125 1.90625 0.03125h1.875c0.35938 0 0.67188 0.29688 0.67188 0.67188 0 0.35937-0.3125 0.65625-0.67188 0.65625h-1.875c-0.82812 0-1.48437 0-2.01562-0.04688-0.54688-0.03125-1.01563-0.125-1.4375-0.34375-0.6875-0.35937-1.25-0.92187-1.60938-1.60937-0.21875-0.42188-0.3125-0.89063-0.34375-1.4375-0.04687-0.53125-0.04687-1.20313-0.04687-2.03125v-3.73438c0-0.82812 0-1.48437 0.04687-2.01562 0.03125-0.54688 0.125-1.01563 0.34375-1.4375 0.35938-0.6875 0.92188-1.25 1.60938-1.60938 0.42187-0.21875 0.89062-0.3125 1.4375-0.34375 0.53125-0.04687 1.1875-0.04687 2.01562-0.04687h6.23438z" fill="currentColor"/> <path d="M5.60938 5.46875c0.53125 0.04688 0.9375 0.5 0.9375 1.03125 0 0.57813-0.46875 1.0625-1.04688 1.0625-0.53125-0.01562-0.98437-0.42187-1.03125-0.95312l-0.01562-0.10938 0.01562-0.09375c0.04688-0.53125 0.5-0.95312 1.03125-0.95312l0.10938 0.01562z" fill="currentColor"/> <path d="M8.53125 5.46875c0.53125 0.04688 0.9375 0.5 0.9375 1.03125 0 0.57813-0.46875 1.0625-1.04687 1.0625-0.54688-0.01562-0.98438-0.42187-1.04688-0.95312l0-0.10938 0-0.09375c0.0625-0.53125 0.5-0.95312 1.04688-0.95312l0.10937 0.01562z" fill="currentColor"/> <path d="M11.45313 5.46875c0.53125 0.04688 0.9375 0.5 0.9375 1.03125 0 0.57813-0.46875 1.0625-1.04688 1.0625-0.54687-0.01562-0.98437-0.42187-1.04687-0.95312l0-0.10938 0-0.09375c0.0625-0.53125 0.5-0.95312 1.04687-0.95312l0.10938 0.01562z" fill="currentColor"/>',
        ],
      })
    var x = s("AApV"),
      v = s("H5Qk"),
      b = s("Uokk"),
      y = s("VsZQ"),
      w = s("uuN8"),
      j = s("fUne"),
      k = s("HOLv"),
      A = s("bVeK"),
      M = s("DcH0"),
      N = s("sMz9"),
      _ = s("ripK"),
      P = s("eShZ"),
      C = s("ty20"),
      S = s("x5X9")
    let D = (0, v.YK)({
        owner: { id: "businessProfiles.claim.website.owner", defaultMessage: "Who usually updates {domain}?" },
        methods: { id: "businessProfiles.claim.website.methods", defaultMessage: "Choose how to verify your website" },
        developer: { id: "businessProfiles.claim.website.developer", defaultMessage: "Get help with verification" },
        tag: { id: "businessProfiles.claim.website.tag.title", defaultMessage: "Add an HTML tag" },
        file: { id: "businessProfiles.claim.website.file.title", defaultMessage: "Upload a verification file" },
      }),
      W = (0, v.YK)({
        tag_missing: {
          id: "businessProfiles.website.check.tagMissing",
          defaultMessage:
            "We opened {url} but couldn\u2019t find the verification tag in the homepage HTML. Paste the tag shown above into the homepage\u2019s {head}, then publish your changes.",
        },
        tag_value_mismatch: {
          id: "businessProfiles.website.check.tagMismatch",
          defaultMessage:
            "We found a verification tag at {url}, but its value doesn\u2019t match. Replace it with the tag shown above and publish your changes.",
        },
        redirect: {
          id: "businessProfiles.website.check.redirect",
          defaultMessage:
            "{url} redirects to another address. Verification requires this exact address to open directly.",
        },
        tagRedirect: {
          id: "businessProfiles.website.check.tagRedirect",
          defaultMessage:
            "We couldn\u2019t reach the homepage at {url}. For tag verification, the homepage can redirect once between the bare domain and its www address over HTTPS.",
        },
        dnsAlternative: {
          id: "businessProfiles.website.check.redirectDns",
          defaultMessage: "You can also go back and verify with a DNS record.",
        },
        missingFile: {
          id: "businessProfiles.website.check.fileNotFound",
          defaultMessage:
            "We couldn\u2019t find the file at {url}. Upload the downloaded file to your website\u2019s top-level folder, publish it, and check that this address opens the file.",
        },
        missingPage: {
          id: "businessProfiles.website.check.pageNotFound",
          defaultMessage:
            "We couldn\u2019t find a homepage at {url}. Check the website address and publish the homepage before trying again.",
        },
        content_mismatch: {
          id: "businessProfiles.website.check.fileMismatch",
          defaultMessage:
            "The file at {url} differs from the verification file. Replace it with the current download, keeping its name and contents unchanged.",
        },
        file_too_large: {
          id: "businessProfiles.website.check.fileTooLarge",
          defaultMessage:
            "The file at {url} is too large to be the verification file. Publish the download shown above with its original name and contents.",
        },
        access_denied: {
          id: "businessProfiles.website.check.accessDenied",
          defaultMessage:
            "The website denied access to {url}. Make sure that address can be opened without signing in.",
        },
        unreachable: {
          id: "businessProfiles.website.check.unreachable",
          defaultMessage: "We couldn\u2019t reach {url}. Check that it opens publicly, then try again.",
        },
        pendingTag: {
          id: "businessProfiles.website.check.pendingTag",
          defaultMessage:
            "We couldn\u2019t confirm the tag at {url}. Check that the current tag is in the published homepage\u2019s {head}.",
        },
        pendingFile: {
          id: "businessProfiles.website.check.pendingFile",
          defaultMessage:
            "We couldn\u2019t confirm the file at {url}. Check that the current download opens at that address with its original contents.",
        },
      })
    function T(e) {
      let i,
        s,
        a,
        l,
        r,
        o,
        d,
        c,
        u,
        m,
        p = (0, n.c)(16),
        { onChoose: g } = e
      return (
        p[0] !== g ? ((i = () => g(!1)), (p[0] = g), (p[1] = i)) : (i = p[1]),
        p[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, t.jsx)(b.A, {
              id: "businessProfiles.claim.website.owner.self",
              defaultMessage: "I update the website myself",
            })),
            (a = (0, t.jsx)(b.A, {
              id: "businessProfiles.claim.website.owner.selfDescription",
              defaultMessage: "Get step-by-step verification instructions.",
            })),
            (p[2] = s),
            (p[3] = a))
          : ((s = p[2]), (a = p[3])),
        p[4] !== i
          ? ((l = (0, t.jsx)(q, { icon: f.Y, onClick: i, title: s, description: a })), (p[4] = i), (p[5] = l))
          : (l = p[5]),
        p[6] === Symbol.for("react.memo_cache_sentinel") ? ((r = (0, t.jsx)(K, {})), (p[6] = r)) : (r = p[6]),
        p[7] !== g ? ((o = () => g(!0)), (p[7] = g), (p[8] = o)) : (o = p[8]),
        p[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, t.jsx)(b.A, {
              id: "businessProfiles.claim.website.owner.developer",
              defaultMessage: "Someone else updates it",
            })),
            (c = (0, t.jsx)(b.A, {
              id: "businessProfiles.claim.website.owner.developerDescription",
              defaultMessage: "Get instructions to share with them.",
            })),
            (p[9] = d),
            (p[10] = c))
          : ((d = p[9]), (c = p[10])),
        p[11] !== o
          ? ((u = (0, t.jsx)(q, { icon: h.s, onClick: o, title: d, description: c })), (p[11] = o), (p[12] = u))
          : (u = p[12]),
        p[13] !== l || p[14] !== u
          ? ((m = (0, t.jsxs)("div", {
              className: "overflow-hidden rounded-2xl border border-default",
              children: [l, r, u],
            })),
            (p[13] = l),
            (p[14] = u),
            (p[15] = m))
          : (m = p[15]),
        m
      )
    }
    function z(e) {
      let i,
        s,
        a,
        l,
        r = (0, n.c)(11),
        { domain: o, onChoose: d } = e,
        [c, u] = (0, x.useState)(),
        f = "handoff" === c ? D.developer : D[c ?? "owner"]
      return (
        r[0] !== o ? ((i = { domain: o }), (r[0] = o), (r[1] = i)) : (i = r[1]),
        r[2] !== f || r[3] !== i
          ? ((s = (0, t.jsx)("h2", { className: "text-heading-lg", children: (0, t.jsx)(b.A, { ...f, values: i }) })),
            (r[2] = f),
            (r[3] = i),
            (r[4] = s))
          : (s = r[4]),
        r[5] !== d || r[6] !== c
          ? ((a =
              null == c
                ? (0, t.jsx)(T, {
                    onChoose: (e) => {
                      ;(d(e), u(e ? "handoff" : "methods"))
                    },
                  })
                : (0, t.jsx)(U, {})),
            (r[5] = d),
            (r[6] = c),
            (r[7] = a))
          : (a = r[7]),
        r[8] !== s || r[9] !== a
          ? ((l = (0, t.jsxs)("div", { className: "flex flex-col gap-6", children: [s, a] })),
            (r[8] = s),
            (r[9] = a),
            (r[10] = l))
          : (l = r[10]),
        l
      )
    }
    function R(e) {
      let i,
        s,
        r,
        o,
        d,
        c,
        u,
        f,
        h,
        m,
        p,
        g,
        v,
        w,
        k,
        A,
        M,
        N,
        _,
        z,
        R,
        I,
        L,
        V,
        G,
        q,
        K,
        Y,
        Z,
        $ = (0, n.c)(142),
        {
          domain: X,
          businessName: J,
          tagEnabled: ee,
          fileEnabled: ei,
          initialDeveloperHandoff: es,
          returnToMethods: et,
          cloudflareEnabled: en,
          fileOnly: ea,
          preparing: el,
          initialProof: er,
          hasReusablePendingFile: eo,
          outerBack: ed,
          shopifyAction: ec,
          onDns: eu,
          onStart: ef,
          onCheck: eh,
          onContinue: em,
          verifiedDescription: ep,
          dialogTitle: eg,
        } = e,
        ex = void 0 !== en && en,
        ev = void 0 !== ea && ea,
        eb = void 0 !== el && el,
        ey = void 0 !== eg && eg,
        ew = (0, y.A)()
      $[0] !== ev || $[1] !== es || $[2] !== er || $[3] !== et
        ? ((i = () => (null != et ? "methods" : er ? er.kind : es ? "handoff" : ev || !1 === es ? "methods" : "owner")),
          ($[0] = ev),
          ($[1] = es),
          ($[2] = er),
          ($[3] = et),
          ($[4] = i))
        : (i = $[4])
      let [ej, ek] = (0, x.useState)(i),
        [eA, eM] = (0, x.useState)(er),
        [eN, e_] = (0, x.useState)(null != et ? "handoff" === et : (es ?? !1)),
        [eP, eC] = (0, x.useState)(!1),
        [eS, eD] = (0, x.useState)(!1),
        [eW, eT] = (0, x.useState)(!1),
        [ez, eR] = (0, x.useState)(!1),
        [eF, eI] = (0, x.useState)(),
        eE = (0, x.useRef)(!1),
        eU = (0, x.useRef)(!1)
      $[5] === Symbol.for("react.memo_cache_sentinel") ? ((s = {}), ($[5] = s)) : (s = $[5])
      let eB = (0, x.useRef)(s),
        eL = (0, x.useRef)(null),
        [eV, eH] = (0, x.useState)(Date.now)
      $[6] !== eA ? ((r = eA ?? {}), ($[6] = eA), ($[7] = r)) : (r = $[7])
      let { status: eG, checkAvailableAt: eO, expiresAt: eq, checksExhausted: eK } = r,
        eY = "verified" === eG,
        eZ = eY ? void 0 : eO
      $[8] !== eZ || $[9] !== eV ? ((o = (0, a.P$)(eZ, eV)), ($[8] = eZ), ($[9] = eV), ($[10] = o)) : (o = $[10])
      let eQ = o,
        e$ = "tag" === ej || "file" === ej,
        eX = eY && e$
      $[11] !== eq || $[12] !== eY
        ? ((d = eY ? 0 / 0 : Date.parse(eq ?? "")), ($[11] = eq), ($[12] = eY), ($[13] = d))
        : (d = $[13])
      let eJ = d,
        e0 = !eY && ("expired" === eG || !0 === eK || eJ <= eV),
        e1 = eN && !eP && !eY && e$
      ;($[14] !== eZ
        ? ((c = () => {
            if (eZ) return (0, l.x)(eZ, () => eH(Date.now()))
          }),
          (u = [eZ]),
          ($[14] = eZ),
          ($[15] = c),
          ($[16] = u))
        : ((c = $[15]), (u = $[16])),
        (0, x.useEffect)(c, u),
        $[17] !== eJ
          ? ((f = () => {
              if (Number.isFinite(eJ)) {
                let e = window.setTimeout(() => eH(Date.now()), Math.max(0, eJ - Date.now()))
                return () => window.clearTimeout(e)
              }
            }),
            (h = [eJ]),
            ($[17] = eJ),
            ($[18] = f),
            ($[19] = h))
          : ((f = $[18]), (h = $[19])),
        (0, x.useEffect)(f, h),
        $[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = () => {
              eL.current?.focus()
            }),
            ($[20] = m))
          : (m = $[20]),
        $[21] !== e1 || $[22] !== ej || $[23] !== eX
          ? ((p = [ej, eX, e1]), ($[21] = e1), ($[22] = ej), ($[23] = eX), ($[24] = p))
          : (p = $[24]),
        (0, x.useEffect)(m, p),
        $[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = function (e) {
              ;(eI(void 0), eC(!1), ek(e))
            }),
            ($[25] = g))
          : (g = $[25]))
      let e2 = g
      $[26] === Symbol.for("react.memo_cache_sentinel")
        ? ((v = async function (e) {
            if (!eE.current) {
              ;((eE.current = !0), eT(!0), eI(void 0))
              try {
                await e()
              } catch (e) {
                ;(e instanceof Error && "AbortError" === e.name) || eI("error")
              }
              ;(eH(Date.now()), (eE.current = !1), eT(!1), eR(!1))
            }
          }),
          ($[26] = v))
        : (v = $[26])
      let e5 = v
      $[27] !== e0 || $[28] !== eY || $[29] !== ef || $[30] !== eA || $[31] !== ej
        ? ((w = async function (e, i) {
            let s = void 0 !== i && i,
              t = eA?.kind === e
            if (s || (t && e0)) delete eB.current[e]
            else if (t && ("tag" === eA.kind || eA.download || eY)) return void e2(e)
            let n = eB.current[e] ?? crypto.randomUUID()
            ;((eB.current[e] = n), (eU.current = !1), eR(!0), e2(e))
            try {
              let i = await ef(e, n)
              ;((eB.current = { [e]: n }), eM(i), eD(s))
            } catch (e) {
              if (!eU.current) throw (ek("handoff" === ej ? "owner" : ej), e)
            }
          }),
          ($[27] = e0),
          ($[28] = eY),
          ($[29] = ef),
          ($[30] = eA),
          ($[31] = ej),
          ($[32] = w))
        : (w = $[32])
      let e3 = w,
        e8 = ee && !ev
      $[33] !== e0 || $[34] !== ei || $[35] !== eo || $[36] !== e8 || $[37] !== eu || $[38] !== eA?.kind || $[39] !== e3
        ? ((k = () => {
            ei && ((eA?.kind === "file" && !e0) || eo?.())
              ? e5(() => e3("file"))
              : e8
                ? e5(() => e3("tag"))
                : ei
                  ? e5(() => e3("file"))
                  : (e2("methods"), eu?.("handoff"))
          }),
          ($[33] = e0),
          ($[34] = ei),
          ($[35] = eo),
          ($[36] = e8),
          ($[37] = eu),
          ($[38] = eA?.kind),
          ($[39] = e3),
          ($[40] = k))
        : (k = $[40])
      let e7 = (0, x.useEffectEvent)(k)
      ;($[41] !== eW || $[42] !== e7 || $[43] !== eb || $[44] !== ej
        ? ((A = () => {
            if ("handoff" !== ej || eb || eW) return
            let e = !0
            return (
              queueMicrotask(() => {
                e && e7()
              }),
              () => {
                e = !1
              }
            )
          }),
          ($[41] = eW),
          ($[42] = e7),
          ($[43] = eb),
          ($[44] = ej),
          ($[45] = A))
        : (A = $[45]),
        $[46] !== eW || $[47] !== eb || $[48] !== ej
          ? ((M = [ej, eb, eW]), ($[46] = eW), ($[47] = eb), ($[48] = ej), ($[49] = M))
          : (M = $[49]),
        (0, x.useEffect)(A, M),
        $[50] !== eZ || $[51] !== e0 || $[52] !== eJ || $[53] !== eY || $[54] !== eh || $[55] !== em || $[56] !== eA
          ? ((N = async function () {
              if (eA) {
                if (eY) return void (await em?.(eA))
                if (e0 || eJ <= Date.now()) return void eH(Date.now())
                if ((0, a.P$)(eZ, Date.now()).available)
                  try {
                    let e = await eh(eA)
                    ;(eM(e), "pending" === e.status && eI({ issue: e.issue }))
                  } catch (e) {
                    if (
                      !P.FetchError.hasStatus(e, 422, 503) ||
                      !e.errorCode?.startsWith("business_profile_website_proof_")
                    )
                      throw e
                    eI({ issue: e.errorCode.slice(31) })
                  }
              }
            }),
            ($[50] = eZ),
            ($[51] = e0),
            ($[52] = eJ),
            ($[53] = eY),
            ($[54] = eh),
            ($[55] = em),
            ($[56] = eA),
            ($[57] = N))
          : (N = $[57]))
      let e6 = N
      if (
        $[58] !== J ||
        $[59] !== eP ||
        $[60] !== ex ||
        $[61] !== eQ ||
        $[62] !== eN ||
        $[63] !== ey ||
        $[64] !== X ||
        $[65] !== e0 ||
        $[66] !== eJ ||
        $[67] !== ei ||
        $[68] !== ev ||
        $[69] !== ew ||
        $[70] !== eY ||
        $[71] !== e8 ||
        $[72] !== em ||
        $[73] !== eu ||
        $[74] !== ed ||
        $[75] !== eW ||
        $[76] !== eb ||
        $[77] !== eA ||
        $[78] !== e$ ||
        $[79] !== eS ||
        $[80] !== e1 ||
        $[81] !== ec ||
        $[82] !== e3 ||
        $[83] !== ez ||
        $[84] !== ej ||
        $[85] !== eX ||
        $[86] !== ep ||
        $[87] !== e6
      ) {
        let e,
          i,
          s,
          n,
          a,
          l,
          r,
          o = (e) =>
            (0, t.jsx)(C.d, {
              type: "button",
              size: "formAction",
              radius: "full",
              color: "outlineGhost",
              disabled: eW && (!ez || "methods" !== e),
              onClick: () => {
                ;((eU.current = ez), eP ? (eC(!1), eI(void 0)) : e2(e))
              },
              children: (0, t.jsx)(b.A, { id: "businessProfiles.claim.website.back", defaultMessage: "Back" }),
            })
        $[97] !== J || $[98] !== X || $[99] !== ew
          ? ((e = function (e) {
              return "tag" === e.kind
                ? ew.formatMessage(
                    {
                      id: "businessProfiles.claim.website.developer.tagMessage",
                      defaultMessage:
                        "Hi! Could you help verify the website for {businessName} in ChatGPT? Paste this tag into the {head} section of the homepage at {website}, then save and publish your changes. Please tell me when it is live.\n{tag}",
                    },
                    { businessName: J, head: "<head>", website: e.website, tag: e.tag },
                  )
                : "file" === e.kind && e.download
                  ? ew.formatMessage(
                      {
                        id: "businessProfiles.claim.website.developer.fileMessage",
                        defaultMessage:
                          "Hi! Could you help verify the website for {businessName} in ChatGPT? Upload the attached {filename} to the top-level folder of {domain}. Keep the name and contents as supplied. Please tell me when the file opens at {url}.",
                      },
                      { businessName: J, domain: X, filename: e.download.filename, url: e.download.file_url },
                    )
                  : void 0
            }),
            ($[97] = J),
            ($[98] = X),
            ($[99] = ew),
            ($[100] = e))
          : (e = $[100])
        let d = e,
          c = e1 && !e0,
          u = (_ = !eY && !e0) && !e1
        $[101] !== d || $[102] !== eA || $[103] !== c
          ? ((i = c && null != eA ? d(eA) : void 0), ($[101] = d), ($[102] = eA), ($[103] = c), ($[104] = i))
          : (i = $[104])
        let f = i,
          h = e1 || "handoff" === ej ? D.developer : D[ej],
          m = eX ? S.e.websiteVerified : h,
          p = ey ? "h1" : "h2"
        ;($[105] !== X ? ((s = { domain: X }), ($[105] = X), ($[106] = s)) : (s = $[106]),
          $[107] !== m || $[108] !== s
            ? ((n = (0, t.jsx)(b.A, { ...m, values: s })), ($[107] = m), ($[108] = s), ($[109] = n))
            : (n = $[109]),
          $[110] !== p || $[111] !== n
            ? ((a = (0, t.jsx)(p, {
                ref: eL,
                tabIndex: -1,
                className:
                  "text-heading-lg leading-7 font-normal outline-none lg:text-heading-app lg:leading-8.5 lg:tracking-[0.38px]",
                children: n,
              })),
              ($[110] = p),
              ($[111] = n),
              ($[112] = a))
            : (a = $[112]))
        let g = a
        ;((z = eb || (eW && !ez)),
          (R = "mx-auto flex w-full max-w-125 flex-col gap-6"),
          $[113] !== ey || $[114] !== g
            ? ((l = ey ? (0, t.jsx)(j.L3, { asChild: !0, children: g }) : g), ($[113] = ey), ($[114] = g), ($[115] = l))
            : (l = $[115]),
          $[116] !== c
            ? ((r =
                c &&
                (0, t.jsx)("p", {
                  className: "text-sm leading-5 text-secondary",
                  children: (0, t.jsx)(b.A, {
                    id: "businessProfiles.claim.website.developer.instructions",
                    defaultMessage: "Copy this message and send it to the person who updates your website",
                  }),
                })),
              ($[116] = c),
              ($[117] = r))
            : (r = $[117]),
          $[118] !== l || $[119] !== r
            ? ((I = (0, t.jsxs)("div", { className: "flex flex-col gap-2", children: [l, r] })),
              ($[118] = l),
              ($[119] = r),
              ($[120] = I))
            : (I = $[120]),
          $[121] !== ed || $[122] !== ec || $[123] !== ej
            ? ((L =
                "owner" === ej &&
                (0, t.jsxs)(t.Fragment, {
                  children: [
                    (0, t.jsx)(T, {
                      onChoose: (e) => {
                        ;(e_(e), e2(e ? "handoff" : "methods"))
                      },
                    }),
                    (0, t.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [ed, ec] }),
                  ],
                })),
              ($[121] = ed),
              ($[122] = ec),
              ($[123] = ej),
              ($[124] = L))
            : (L = $[124]),
          (V =
            "handoff" === ej &&
            (0, t.jsxs)(t.Fragment, {
              children: [(0, t.jsx)(U, {}), (0, t.jsx)("div", { className: "flex", children: o("owner") })],
            })),
          (G =
            "methods" === ej &&
            (0, t.jsxs)(t.Fragment, {
              children: [
                eb
                  ? (0, t.jsx)(U, {})
                  : (0, t.jsx)(O, {
                      tagEnabled: e8,
                      fileEnabled: ei,
                      onDns: ev ? void 0 : eu,
                      cloudflareEnabled: ex,
                      developerHandoff: eN,
                      disabled: eW,
                      onProof: (e) => void e5(() => e3(e)),
                    }),
                (0, t.jsxs)("div", {
                  className: "flex flex-wrap items-center gap-2",
                  children: [ev ? ed : o("owner"), ec],
                }),
              ],
            })),
          (q =
            ez &&
            e$ &&
            (0, t.jsxs)(t.Fragment, {
              children: [(0, t.jsx)(U, {}), (0, t.jsx)("div", { className: "flex", children: o("methods") })],
            })),
          (K =
            !ez &&
            null != eA &&
            e$ &&
            (0, t.jsxs)(t.Fragment, {
              children: [
                e0 &&
                  (0, t.jsx)("p", {
                    role: "status",
                    className: "text-sm text-secondary",
                    children: (0, t.jsx)(b.A, {
                      id: "businessProfiles.claim.website.expired",
                      defaultMessage:
                        "This proof has expired. Get a new one and replace what was published on your website before verifying again.",
                    }),
                  }),
                eS &&
                  _ &&
                  (0, t.jsx)("p", {
                    role: "status",
                    className: "text-sm text-secondary",
                    children: (0, t.jsx)(b.A, {
                      id: "businessProfiles.claim.website.replacement",
                      defaultMessage:
                        "Publish the new proof in place of the previous one before you verify your website.",
                    }),
                  }),
                f &&
                  (0, t.jsx)(B, {
                    message: f,
                    onOpenVerification: () => eC(!0),
                    children:
                      "file" === eA.kind &&
                      eA.download &&
                      (0, t.jsx)(Q, {
                        label: (0, t.jsx)(b.A, {
                          id: "businessProfiles.claim.website.developer.attachFile",
                          defaultMessage: "Attach this file when you send the message",
                        }),
                        value: eA.download.filename,
                        action: (0, t.jsx)(H, { file: eA.download }),
                      }),
                  }),
                eY && (0, t.jsx)("p", { className: "text-sm text-secondary", role: "status", children: ep }),
                u && "tag" === eA.kind && (0, t.jsx)(F, { domain: X, tag: eA.tag }),
                u && "file" === eA.kind && null != eA.download && (0, t.jsx)(E, { domain: X, file: eA.download }),
                eA.showExpiration &&
                  _ &&
                  Number.isFinite(eJ) &&
                  (0, t.jsx)("p", {
                    className: "text-sm text-secondary",
                    children:
                      "file" === eA.kind
                        ? (0, t.jsx)(b.A, {
                            id: "businessProfiles.creation.website.fileExpiration",
                            defaultMessage: "File expires {expiration, date, medium} at {expiration, time, short}",
                            values: { expiration: eJ },
                          })
                        : (0, t.jsx)(b.A, {
                            id: "businessProfiles.verification.manager.website.tagExpiration",
                            defaultMessage: "Tag expires {expiration, date, medium} at {expiration, time, short}",
                            values: { expiration: eJ },
                          }),
                  }),
                c && (0, t.jsx)("div", { className: "flex", children: o("owner") }),
                !c &&
                  (eY && null == em
                    ? null
                    : (0, t.jsxs)("div", {
                        className: "flex flex-wrap items-center gap-2",
                        children: [
                          !eY && o(eN ? "owner" : "methods"),
                          (0, t.jsxs)(C.d, {
                            type: "button",
                            size: "formAction",
                            radius: "full",
                            color: "primary",
                            loading: eW,
                            disabled: eW || (_ && !eQ.available),
                            onClick: () => {
                              e0 ? e5(() => e3(eA.kind, !0)) : e5(e6)
                            },
                            children: [
                              e0 &&
                                (0, t.jsx)(b.A, {
                                  id: "businessProfiles.claim.website.replaceProof",
                                  defaultMessage: "Get a new proof",
                                }),
                              eY &&
                                (0, t.jsx)(b.A, {
                                  id: "businessProfiles.claim.website.continue",
                                  defaultMessage: "Continue",
                                }),
                              _ &&
                                (0, t.jsx)(b.A, {
                                  id: "businessProfiles.claim.website.verify",
                                  defaultMessage: "Verify website",
                                }),
                            ],
                          }),
                        ],
                      })),
              ],
            })),
          ($[58] = J),
          ($[59] = eP),
          ($[60] = ex),
          ($[61] = eQ),
          ($[62] = eN),
          ($[63] = ey),
          ($[64] = X),
          ($[65] = e0),
          ($[66] = eJ),
          ($[67] = ei),
          ($[68] = ev),
          ($[69] = ew),
          ($[70] = eY),
          ($[71] = e8),
          ($[72] = em),
          ($[73] = eu),
          ($[74] = ed),
          ($[75] = eW),
          ($[76] = eb),
          ($[77] = eA),
          ($[78] = e$),
          ($[79] = eS),
          ($[80] = e1),
          ($[81] = ec),
          ($[82] = e3),
          ($[83] = ez),
          ($[84] = ej),
          ($[85] = eX),
          ($[86] = ep),
          ($[87] = e6),
          ($[88] = _),
          ($[89] = z),
          ($[90] = R),
          ($[91] = I),
          ($[92] = L),
          ($[93] = V),
          ($[94] = G),
          ($[95] = q),
          ($[96] = K))
      } else
        ((_ = $[88]),
          (z = $[89]),
          (R = $[90]),
          (I = $[91]),
          (L = $[92]),
          (V = $[93]),
          (G = $[94]),
          (q = $[95]),
          (K = $[96]))
      return (
        $[125] !== _ || $[126] !== X || $[127] !== eF || $[128] !== ev || $[129] !== eu || $[130] !== eA
          ? ((Y =
              eF &&
              ("error" === eF || _) &&
              (0, t.jsx)("p", {
                role: "alert",
                className: "text-sm text-secondary",
                children:
                  "error" !== eF && eA
                    ? (0, t.jsxs)(t.Fragment, {
                        children: [
                          (0, t.jsx)(b.A, {
                            ...(function (e, i) {
                              switch (i) {
                                case "redirect":
                                  return "tag" === e ? W.tagRedirect : W.redirect
                                case "access_denied":
                                case "unreachable":
                                  return W[i]
                                case "not_found":
                                  return "file" === e ? W.missingFile : W.missingPage
                                case "tag_missing":
                                case "tag_value_mismatch":
                                  return "tag" === e ? W[i] : W.pendingFile
                                case "file_too_large":
                                case "content_mismatch":
                                  return "file" === e ? W[i] : W.pendingTag
                                default:
                                  return "tag" === e ? W.pendingTag : W.pendingFile
                              }
                            })(eA.kind, eF.issue),
                            values: {
                              url: "tag" === eA.kind ? eA.website : (eA.download?.file_url ?? X),
                              head: "<head>",
                            },
                          }),
                          "redirect" === eF.issue &&
                            eu &&
                            !ev &&
                            (0, t.jsxs)(t.Fragment, { children: [" ", (0, t.jsx)(b.A, { ...W.dnsAlternative })] }),
                        ],
                      })
                    : (0, t.jsx)(b.A, {
                        id: "businessProfiles.claim.website.error",
                        defaultMessage: "We couldn\u2019t complete that step. Try again.",
                      }),
              })),
            ($[125] = _),
            ($[126] = X),
            ($[127] = eF),
            ($[128] = ev),
            ($[129] = eu),
            ($[130] = eA),
            ($[131] = Y))
          : (Y = $[131]),
        $[132] !== z ||
        $[133] !== R ||
        $[134] !== I ||
        $[135] !== L ||
        $[136] !== V ||
        $[137] !== G ||
        $[138] !== q ||
        $[139] !== K ||
        $[140] !== Y
          ? ((Z = (0, t.jsxs)("section", { "aria-busy": z, className: R, children: [I, L, V, G, q, K, Y] })),
            ($[132] = z),
            ($[133] = R),
            ($[134] = I),
            ($[135] = L),
            ($[136] = V),
            ($[137] = G),
            ($[138] = q),
            ($[139] = K),
            ($[140] = Y),
            ($[141] = Z))
          : (Z = $[141]),
        Z
      )
    }
    function F(e) {
      let i,
        s,
        a,
        l,
        r,
        o,
        d,
        c,
        u,
        f,
        h = (0, n.c)(20),
        { domain: m, tag: p } = e,
        g = (0, y.A)()
      return (
        h[0] !== m
          ? ((i = (0, t.jsx)("li", {
              className: "ps-2",
              children: (0, t.jsx)(b.A, {
                id: "businessProfiles.claim.website.tag.open",
                defaultMessage: "Open the homepage settings or HTML code for {domain}.",
                values: { domain: m },
              }),
            })),
            (h[0] = m),
            (h[1] = i))
          : (i = h[1]),
        h[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, t.jsx)("li", {
              className: "ps-2",
              children: (0, t.jsx)(b.A, {
                id: "businessProfiles.claim.website.tag.paste",
                defaultMessage:
                  "Paste the tag below into the page\u2019s <code>{head}</code> section or the field for adding code there.",
                values: { head: "<head>", code: I },
              }),
            })),
            (h[2] = s))
          : (s = h[2]),
        h[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, t.jsx)("li", {
              className: "ps-2",
              children: (0, t.jsx)(b.A, {
                id: "businessProfiles.claim.website.tag.publish",
                defaultMessage: "Save and publish your changes, then return here and select Verify website.",
              }),
            })),
            (h[3] = a))
          : (a = h[3]),
        h[4] !== i
          ? ((l = (0, t.jsxs)("ol", {
              className: "flex list-decimal flex-col gap-2.5 ps-4 text-sm leading-5 text-secondary",
              children: [i, s, a],
            })),
            (h[4] = i),
            (h[5] = l))
          : (l = h[5]),
        h[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, t.jsx)(b.A, {
              id: "businessProfiles.claim.website.tag.code",
              defaultMessage: "Verification tag",
            })),
            (h[6] = r))
          : (r = h[6]),
        h[7] !== g
          ? ((o = g.formatMessage({
              id: "businessProfiles.claim.website.tag.copy",
              defaultMessage: "Copy verification tag",
            })),
            (h[7] = g),
            (h[8] = o))
          : (o = h[8]),
        h[9] !== o || h[10] !== p
          ? ((d = (0, t.jsxs)("div", {
              className: "flex items-center justify-between gap-2 text-sm text-secondary",
              children: [r, (0, t.jsx)(Y, { value: p, label: o })],
            })),
            (h[9] = o),
            (h[10] = p),
            (h[11] = d))
          : (d = h[11]),
        h[12] !== p
          ? ((c = (0, t.jsx)("code", {
              dir: "ltr",
              className: "font-mono text-[15px] leading-5.5 wrap-anywhere select-text",
              children: p,
            })),
            (h[12] = p),
            (h[13] = c))
          : (c = h[13]),
        h[14] !== d || h[15] !== c
          ? ((u = (0, t.jsxs)("div", {
              className: "flex flex-col gap-1.5 rounded-2xl border border-default px-4 py-3.5",
              children: [d, c],
            })),
            (h[14] = d),
            (h[15] = c),
            (h[16] = u))
          : (u = h[16]),
        h[17] !== l || h[18] !== u
          ? ((f = (0, t.jsxs)(t.Fragment, { children: [l, u] })), (h[17] = l), (h[18] = u), (h[19] = f))
          : (f = h[19]),
        f
      )
    }
    function I(e) {
      return (0, t.jsx)("code", { className: "font-mono", children: e }, "head")
    }
    function E(e) {
      let i,
        s,
        a,
        l,
        r,
        o,
        d,
        c,
        u,
        f,
        h,
        m,
        p,
        g,
        x = (0, n.c)(28),
        { domain: v, file: w } = e,
        j = (0, y.A)()
      ;(x[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((i = (0, t.jsx)("li", {
            className: "ps-2",
            children: (0, t.jsx)(b.A, {
              id: "businessProfiles.claim.website.file.download",
              defaultMessage: "Download the file below.",
            }),
          })),
          (x[0] = i))
        : (i = x[0]),
        x[1] !== v
          ? ((s = (0, t.jsx)("li", {
              className: "ps-2",
              children: (0, t.jsx)(b.A, {
                id: "businessProfiles.claim.website.file.upload",
                defaultMessage: "Upload it to the top-level folder of {domain}. Keep its name and contents unchanged.",
                values: { domain: v },
              }),
            })),
            (x[1] = v),
            (x[2] = s))
          : (s = x[2]),
        x[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, t.jsx)("li", {
              className: "ps-2",
              children: (0, t.jsx)(b.A, {
                id: "businessProfiles.claim.website.file.check",
                defaultMessage: "Check that it opens at the address below, then select Verify website.",
              }),
            })),
            (x[3] = a))
          : (a = x[3]),
        x[4] !== s
          ? ((l = (0, t.jsxs)("ol", {
              className: "flex list-decimal flex-col gap-2.5 ps-4 text-sm leading-5 text-secondary",
              children: [i, s, a],
            })),
            (x[4] = s),
            (x[5] = l))
          : (l = x[5]),
        x[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, t.jsx)(b.A, {
              id: "businessProfiles.claim.website.file.downloadLabel",
              defaultMessage: "Verification file",
            })),
            (x[6] = r))
          : (r = x[6]),
        x[7] !== w ? ((o = (0, t.jsx)(H, { file: w })), (x[7] = w), (x[8] = o)) : (o = x[8]),
        x[9] !== w.filename || x[10] !== o
          ? ((d = (0, t.jsx)(Q, { label: r, value: w.filename, action: o })),
            (x[9] = w.filename),
            (x[10] = o),
            (x[11] = d))
          : (d = x[11]),
        x[12] === Symbol.for("react.memo_cache_sentinel") ? ((c = (0, t.jsx)(K, {})), (x[12] = c)) : (c = x[12]),
        x[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, t.jsx)(b.A, {
              id: "businessProfiles.claim.website.file.url",
              defaultMessage: "The file should open at",
            })),
            (x[13] = u))
          : (u = x[13]))
      let k = w.file_url,
        A = w.file_url
      return (
        x[14] !== j
          ? ((f = j.formatMessage({
              id: "businessProfiles.claim.website.file.copyUrl",
              defaultMessage: "Copy verification file address",
            })),
            (x[14] = j),
            (x[15] = f))
          : (f = x[15]),
        x[16] !== w.file_url || x[17] !== f
          ? ((h = (0, t.jsx)(Y, { value: A, label: f })), (x[16] = w.file_url), (x[17] = f), (x[18] = h))
          : (h = x[18]),
        x[19] !== w.file_url || x[20] !== h
          ? ((m = (0, t.jsx)(Q, { label: u, value: k, action: h })), (x[19] = w.file_url), (x[20] = h), (x[21] = m))
          : (m = x[21]),
        x[22] !== m || x[23] !== d
          ? ((p = (0, t.jsxs)("div", {
              className: "overflow-hidden rounded-2xl border border-default",
              children: [d, c, m],
            })),
            (x[22] = m),
            (x[23] = d),
            (x[24] = p))
          : (p = x[24]),
        x[25] !== p || x[26] !== l
          ? ((g = (0, t.jsxs)(t.Fragment, { children: [l, p] })), (x[25] = p), (x[26] = l), (x[27] = g))
          : (g = x[27]),
        g
      )
    }
    function U() {
      let e,
        i = (0, n.c)(1)
      return (
        i[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsxs)("div", {
              role: "status",
              className: "flex flex-col gap-3 rounded-2xl border border-default p-4",
              children: [
                (0, t.jsx)("span", {
                  className: "sr-only",
                  children: (0, t.jsx)(b.A, {
                    id: "businessProfiles.claim.website.preparingProof",
                    defaultMessage: "Preparing verification details\u2026",
                  }),
                }),
                (0, t.jsx)(M._, { variant: "prominent", className: "h-4 w-4/5 rounded-md" }),
                (0, t.jsx)(M._, { variant: "prominent", className: "h-4 w-3/5 rounded-md" }),
                (0, t.jsx)(M._, { variant: "prominent", className: "h-8 w-28 rounded-full" }),
              ],
            })),
            (i[0] = e))
          : (e = i[0]),
        e
      )
    }
    function B(e) {
      let i,
        s,
        a,
        l,
        r,
        o,
        d = (0, n.c)(16),
        { message: c, onOpenVerification: u, children: f } = e,
        h = (0, y.A)()
      return (
        d[0] !== c
          ? ((i = (0, t.jsx)("p", {
              className: "text-[15px] leading-5.5 wrap-anywhere whitespace-pre-wrap select-text",
              children: c,
            })),
            (d[0] = c),
            (d[1] = i))
          : (i = d[1]),
        d[2] !== u
          ? ((s =
              u &&
              (0, t.jsx)(C.d, {
                type: "button",
                size: "inline",
                color: "ghostSecondary",
                className: "self-start underline decoration-dotted",
                onClick: u,
                children: (0, t.jsx)(b.A, {
                  id: "businessProfiles.claim.website.developer.openStep",
                  defaultMessage: "Open the verification step",
                }),
              })),
            (d[2] = u),
            (d[3] = s))
          : (s = d[3]),
        d[4] !== h
          ? ((a = h.formatMessage({
              id: "businessProfiles.claim.website.developer.copyProofMessage",
              defaultMessage: "Copy message",
            })),
            (d[4] = h),
            (d[5] = a))
          : (a = d[5]),
        d[6] !== c ? ((l = (e) => (0, N.lW)(c, e)), (d[6] = c), (d[7] = l)) : (l = d[7]),
        d[8] !== a || d[9] !== l
          ? ((r = (0, t.jsx)("div", {
              className: "flex",
              children: (0, t.jsx)(w.i, { buttonText: a, showIcon: !1, renderButton: L, onCopy: l }),
            })),
            (d[8] = a),
            (d[9] = l),
            (d[10] = r))
          : (r = d[10]),
        d[11] !== f || d[12] !== i || d[13] !== s || d[14] !== r
          ? ((o = (0, t.jsxs)("div", {
              className: "flex flex-col gap-3 rounded-2xl border border-default p-4",
              children: [i, f, s, r],
            })),
            (d[11] = f),
            (d[12] = i),
            (d[13] = s),
            (d[14] = r),
            (d[15] = o))
          : (o = d[15]),
        o
      )
    }
    function L(e) {
      return (0, t.jsx)(C.d, { ...e, type: "button", size: "formAction", radius: "full", color: "primary" })
    }
    function V(e) {
      let i,
        s,
        a = (0, n.c)(8),
        { businessName: l, domain: r, name: o, value: d } = e,
        c = (0, y.A)()
      return (
        a[0] !== l || a[1] !== r || a[2] !== c || a[3] !== o || a[4] !== d
          ? ((i = c.formatMessage(
              {
                id: "businessProfiles.claim.website.developer.dnsMessage",
                defaultMessage:
                  "Hi! Could you help verify {businessName}\u2019s website in ChatGPT? In the DNS settings for {domain}, add a TXT record with the name and value below. Please tell me when the record is live.\nName: {name}\nValue: {value}",
              },
              { businessName: l, domain: r, name: o, value: d },
            )),
            (a[0] = l),
            (a[1] = r),
            (a[2] = c),
            (a[3] = o),
            (a[4] = d),
            (a[5] = i))
          : (i = a[5]),
        a[6] !== i ? ((s = (0, t.jsx)(B, { message: i })), (a[6] = i), (a[7] = s)) : (s = a[7]),
        s
      )
    }
    function H(e) {
      let i,
        s,
        a,
        l,
        r = (0, n.c)(10),
        { file: d } = e,
        c = (0, y.A)()
      return (
        r[0] !== c
          ? ((i = c.formatMessage({
              id: "businessProfiles.claim.website.file.downloadButton",
              defaultMessage: "Download verification file",
            })),
            (r[0] = c),
            (r[1] = i))
          : (i = r[1]),
        r[2] !== d.content || r[3] !== d.content_type || r[4] !== d.filename
          ? ((s = () => (0, _.W)(new Blob([d.content], { type: d.content_type }), d.filename)),
            (r[2] = d.content),
            (r[3] = d.content_type),
            (r[4] = d.filename),
            (r[5] = s))
          : (s = r[5]),
        r[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, t.jsx)(k.I, { asset: o })), (r[6] = a))
          : (a = r[6]),
        r[7] !== i || r[8] !== s
          ? ((l = (0, t.jsx)(C.d, {
              type: "button",
              size: "inline",
              color: "ghostTertiary",
              "aria-label": i,
              onClick: s,
              children: a,
            })),
            (r[7] = i),
            (r[8] = s),
            (r[9] = l))
          : (l = r[9]),
        l
      )
    }
    let G = [
      {
        method: "tag",
        icon: m,
        title: (0, t.jsx)(b.A, { id: "businessProfiles.claim.website.tag.choice", defaultMessage: "Add an HTML tag" }),
        description: (0, t.jsx)(b.A, {
          id: "businessProfiles.claim.website.tag.choiceDescription",
          defaultMessage: "Paste a verification tag into your homepage\u2019s code.",
        }),
      },
      {
        method: "file",
        icon: c.i,
        title: (0, t.jsx)(b.A, {
          id: "businessProfiles.claim.website.file.choice",
          defaultMessage: "Upload an HTML file",
        }),
        description: (0, t.jsx)(b.A, {
          id: "businessProfiles.claim.website.file.choiceDescription",
          defaultMessage: "Download a file and add it to your website.",
        }),
      },
      {
        method: "manual",
        icon: u.U,
        title: (0, t.jsx)(b.A, { id: "businessProfiles.claim.website.dns.choice", defaultMessage: "Add a DNS record" }),
        description: (0, t.jsx)(b.A, {
          id: "businessProfiles.claim.website.dns.choiceDescription",
          defaultMessage: "Add a verification record in your domain\u2019s DNS settings.",
        }),
      },
      {
        method: "cloudflare",
        icon: g,
        title: (0, t.jsx)(b.A, {
          id: "businessProfiles.website.providers.choice",
          defaultMessage: "Using domain providers",
        }),
        description: (0, t.jsx)(b.A, {
          id: "businessProfiles.website.providers.choiceDescription",
          defaultMessage: "Use Cloudflare to verify.",
        }),
      },
    ]
    function O(e) {
      let i,
        s,
        a,
        l = (0, n.c)(18),
        {
          tagEnabled: r,
          fileEnabled: o,
          onDns: d,
          cloudflareEnabled: c,
          developerHandoff: u,
          disabled: f,
          onProof: h,
        } = e,
        m = null != d,
        p = null != d && c && !u
      if (
        l[0] !== u ||
        l[1] !== f ||
        l[2] !== o ||
        l[3] !== d ||
        l[4] !== h ||
        l[5] !== m ||
        l[6] !== p ||
        l[7] !== r
      ) {
        let e,
          n = { tag: r, file: o, manual: m, cloudflare: p }
        ;((i = "overflow-hidden rounded-2xl border border-default"),
          l[10] !== u || l[11] !== f || l[12] !== d || l[13] !== h
            ? ((e = (e, i) => {
                let { method: s, ...n } = e
                return (0, t.jsxs)(
                  x.Fragment,
                  {
                    children: [
                      i > 0 && (0, t.jsx)(K, {}),
                      (0, t.jsx)(q, {
                        ...n,
                        disabled: f,
                        onClick: () => {
                          "tag" === s || "file" === s ? h(s) : d?.(u ? "handoff" : s)
                        },
                      }),
                    ],
                  },
                  s,
                )
              }),
              (l[10] = u),
              (l[11] = f),
              (l[12] = d),
              (l[13] = h),
              (l[14] = e))
            : (e = l[14]),
          (s = G.filter((e) => {
            let { method: i } = e
            return n[i]
          }).map(e)),
          (l[0] = u),
          (l[1] = f),
          (l[2] = o),
          (l[3] = d),
          (l[4] = h),
          (l[5] = m),
          (l[6] = p),
          (l[7] = r),
          (l[8] = i),
          (l[9] = s))
      } else ((i = l[8]), (s = l[9]))
      return (
        l[15] !== i || l[16] !== s
          ? ((a = (0, t.jsx)("div", { className: i, children: s })), (l[15] = i), (l[16] = s), (l[17] = a))
          : (a = l[17]),
        a
      )
    }
    function q(e) {
      let i,
        s,
        a,
        l,
        r,
        o,
        c = (0, n.c)(15),
        { icon: u, title: f, description: h, disabled: m, onClick: p } = e
      return (
        c[0] !== u
          ? ((i = (0, t.jsx)(k.I, { asset: u, className: "shrink-0 text-default" })), (c[0] = u), (c[1] = i))
          : (i = c[1]),
        c[2] !== f
          ? ((s = (0, t.jsx)("span", { className: "text-base leading-6.5", children: f })), (c[2] = f), (c[3] = s))
          : (s = c[3]),
        c[4] !== h
          ? ((a = (0, t.jsx)("span", { className: "text-sm leading-5 text-secondary", children: h })),
            (c[4] = h),
            (c[5] = a))
          : (a = c[5]),
        c[6] !== s || c[7] !== a
          ? ((l = (0, t.jsxs)("span", { className: "flex min-w-0 flex-1 flex-col", children: [s, a] })),
            (c[6] = s),
            (c[7] = a),
            (c[8] = l))
          : (l = c[8]),
        c[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, t.jsx)(k.I, { asset: d.h, className: "shrink-0 text-tertiary rtl:rotate-180" })), (c[9] = r))
          : (r = c[9]),
        c[10] !== m || c[11] !== p || c[12] !== i || c[13] !== l
          ? ((o = (0, t.jsxs)("button", {
              type: "button",
              disabled: m,
              onClick: p,
              className:
                "flex w-full cursor-interaction items-center gap-4 p-4 text-start hover:bg-surface-tertiary disabled:cursor-default",
              children: [i, l, r],
            })),
            (c[10] = m),
            (c[11] = p),
            (c[12] = i),
            (c[13] = l),
            (c[14] = o))
          : (o = c[14]),
        o
      )
    }
    function K() {
      let e,
        i = (0, n.c)(1)
      return (
        i[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)("div", { "aria-hidden": "true", className: "mx-4 border-b border-default" })), (i[0] = e))
          : (e = i[0]),
        e
      )
    }
    function Y(e) {
      let i,
        s,
        a,
        l = (0, n.c)(6),
        { value: r, label: o } = e
      return (
        l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = { copy: (0, t.jsx)(k.I, { asset: p }), copied: (0, t.jsx)(A.jFs, {}) }), (l[0] = i))
          : (i = l[0]),
        l[1] !== r ? ((s = (e) => (0, N.lW)(r, e)), (l[1] = r), (l[2] = s)) : (s = l[2]),
        l[3] !== o || l[4] !== s
          ? ((a = (0, t.jsx)(w.i, {
              renderButton: Z,
              iconOnly: !0,
              icons: i,
              ariaLabel: o,
              variant: "codeBlock",
              onCopy: s,
            })),
            (l[3] = o),
            (l[4] = s),
            (l[5] = a))
          : (a = l[5]),
        a
      )
    }
    function Z(e) {
      return (0, t.jsx)(C.d, { ...e, type: "button", size: "inline", color: "ghostTertiary" })
    }
    function Q(e) {
      let i,
        s,
        a,
        l,
        r = (0, n.c)(10),
        { label: o, value: d, action: c } = e
      return (
        r[0] !== o
          ? ((i = (0, t.jsx)("dt", { className: "text-sm leading-5 text-secondary", children: o })),
            (r[0] = o),
            (r[1] = i))
          : (i = r[1]),
        r[2] !== d
          ? ((s = (0, t.jsx)("dd", { className: "text-base leading-[23px] wrap-anywhere select-text", children: d })),
            (r[2] = d),
            (r[3] = s))
          : (s = r[3]),
        r[4] !== i || r[5] !== s
          ? ((a = (0, t.jsxs)("dl", { className: "flex min-w-0 flex-col gap-0.5", children: [i, s] })),
            (r[4] = i),
            (r[5] = s),
            (r[6] = a))
          : (a = r[6]),
        r[7] !== c || r[8] !== a
          ? ((l = (0, t.jsxs)("div", {
              className: "flex items-center justify-between gap-3 px-4 py-3.5",
              children: [a, c],
            })),
            (r[7] = c),
            (r[8] = a),
            (r[9] = l))
          : (l = r[9]),
        l
      )
    }
  },
  AWNZ(e, i, s) {
    var t = s("alUj"),
      n = s("niyd"),
      a = s("on57"),
      l = s("AApV"),
      r = s("To5n"),
      o = s("bVeK")
    let d = { start: "items-start", center: "items-center" },
      c = {
        default: "text-sm",
        nested: "text-sm",
        stacked: "text-sm",
        featured: "text-base [[data-settings-standard-rows]_&]:text-sm",
        recommendation: "text-[13px] leading-[18.571429px]",
      },
      u = {
        default: { padding: "py-3", gap: "gap-6" },
        large: { padding: "py-4", gap: "gap-6" },
        nested: { padding: "min-h-10 py-0.5", gap: "gap-3" },
      },
      f = {
        compact: {
          regular: "gap-4 py-2",
          featured:
            "gap-6 min-h-11 py-2 [[data-settings-standard-rows]_&]:min-h-0 [[data-settings-standard-rows]_&]:gap-4",
        },
        default: { regular: "gap-6 py-3", featured: "gap-6 py-4 [[data-settings-standard-rows]_&]:py-3" },
      }
    function h(e) {
      return e.preventDefault()
    }
    function m(e) {
      let i,
        s,
        l,
        r,
        o,
        u,
        f,
        h,
        m = (0, n.c)(27),
        {
          label: p,
          labelId: g,
          labelSizing: x,
          description: v,
          descriptionId: b,
          icon: y,
          labelWeight: w,
          variant: j,
          verticalAlignment: k,
        } = e,
        A = d[k],
        M = "grow" === (void 0 === x ? "grow" : x) && "flex-1"
      ;(m[0] !== A || m[1] !== M
        ? ((i = (0, a.A)("flex min-w-0 gap-3", A, M)), (m[0] = A), (m[1] = M), (m[2] = i))
        : (i = m[2]),
        m[3] !== y
          ? ((s = null != y ? (0, t.jsx)("span", { className: "flex shrink-0", children: y }) : null),
            (m[3] = y),
            (m[4] = s))
          : (s = m[4]))
      let N =
          v &&
          "recommendation" !== j &&
          "[[data-settings-panel]_&]:not-in-data-[typography=overview]:gap-1 [[data-settings-panel]_&]:not-in-data-[typography=overview]:py-0.5",
        _ = c[j]
      m[5] !== N || m[6] !== _
        ? ((l = (0, a.A)(
            "flex min-w-0 flex-1 flex-col gap-0.5 group-data-[density=compact]/settings:leading-4.5",
            N,
            _,
          )),
          (m[5] = N),
          (m[6] = _),
          (m[7] = l))
        : (l = m[7])
      let P = ("medium" === w || (null == w && "nested" !== j)) && "font-medium",
        C = null == w && "nested" === j && v && "[[data-settings-panel]_&]:font-medium"
      return (
        m[8] !== C || m[9] !== P
          ? ((r = (0, a.A)(
              "min-w-0 break-words text-default",
              P,
              C,
              "group-data-[typography=overview]/settings-surface:text-settings-overview-label group-data-[typography=overview]/settings-surface:font-settings-overview",
            )),
            (m[8] = C),
            (m[9] = P),
            (m[10] = r))
          : (r = m[10]),
        m[11] !== p || m[12] !== g || m[13] !== r
          ? ((o = (0, t.jsx)("div", { id: g, className: r, children: p })),
            (m[11] = p),
            (m[12] = g),
            (m[13] = r),
            (m[14] = o))
          : (o = m[14]),
        m[15] !== v || m[16] !== b || m[17] !== j
          ? ((u = v
              ? (0, t.jsx)("div", {
                  id: b,
                  className: (0, a.A)(
                    "min-w-0 text-xs leading-4 text-wrap break-words text-secondary group-data-[typography=overview]/settings-surface:font-normal",
                    "recommendation" !== j &&
                      "[[data-settings-panel]_&]:font-normal [[data-settings-panel]_&]:not-in-data-[typography=overview]:[font-size:inherit] [[data-settings-panel]_&]:not-in-data-[typography=overview]:[line-height:inherit]",
                  ),
                  children: v,
                })
              : null),
            (m[15] = v),
            (m[16] = b),
            (m[17] = j),
            (m[18] = u))
          : (u = m[18]),
        m[19] !== o || m[20] !== u || m[21] !== l
          ? ((f = (0, t.jsxs)("div", { className: l, children: [o, u] })),
            (m[19] = o),
            (m[20] = u),
            (m[21] = l),
            (m[22] = f))
          : (f = m[22]),
        m[23] !== f || m[24] !== i || m[25] !== s
          ? ((h = (0, t.jsxs)("div", { className: i, children: [s, f] })),
            (m[23] = f),
            (m[24] = i),
            (m[25] = s),
            (m[26] = h))
          : (h = m[26]),
        h
      )
    }
    s.d(
      i,
      {},
      {
        $5: function (e) {
          let i,
            s,
            l,
            r,
            o,
            d,
            c = (0, n.c)(18),
            { children: u, compactLabelInset: f, label: h, valueAlignment: m, variant: p } = e,
            g = void 0 === f || f,
            x = void 0 === m ? "start" : m,
            v = void 0 === p ? "default" : p,
            b =
              "compact" === v
                ? "h-[1.875rem] w-full grid-cols-[auto_minmax(0,1fr)] gap-x-6 overflow-x-hidden rounded-lg text-base leading-[18px] text-default electron:opacity-75"
                : "min-h-14 gap-1 py-2 ps-[var(--settings-line-item-inset,--spacing(4))] pe-4 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-[var(--settings-line-item-gap,--spacing(6))]"
          return (
            c[0] !== b ? ((i = (0, a.A)("grid items-center", b)), (c[0] = b), (c[1] = i)) : (i = c[1]),
            c[2] !== g || c[3] !== v
              ? ((s = (0, a.A)(
                  "min-w-0",
                  "compact" === v
                    ? (0, a.A)("flex items-center pe-2 text-start", g && "ps-1")
                    : "text-sm text-secondary",
                )),
                (c[2] = g),
                (c[3] = v),
                (c[4] = s))
              : (s = c[4]),
            c[5] !== h || c[6] !== s
              ? ((l = (0, t.jsx)("div", { className: s, children: h })), (c[5] = h), (c[6] = s), (c[7] = l))
              : (l = c[7]),
            c[8] !== x || c[9] !== v
              ? ((r = (0, a.A)(
                  "min-w-0",
                  "compact" === v
                    ? "flex items-center justify-end justify-self-stretch overflow-hidden"
                    : (0, a.A)("break-words whitespace-normal text-sm text-default", "end" === x && "text-end"),
                )),
                (c[8] = x),
                (c[9] = v),
                (c[10] = r))
              : (r = c[10]),
            c[11] !== u || c[12] !== r
              ? ((o = (0, t.jsx)("div", { className: r, children: u })), (c[11] = u), (c[12] = r), (c[13] = o))
              : (o = c[13]),
            c[14] !== i || c[15] !== l || c[16] !== o
              ? ((d = (0, t.jsxs)("div", { className: i, children: [l, o] })),
                (c[14] = i),
                (c[15] = l),
                (c[16] = o),
                (c[17] = d))
              : (d = c[17]),
            d
          )
        },
        ic: function (e) {
          let i,
            s,
            r,
            o,
            c = (0, n.c)(39),
            {
              label: u,
              labelSizing: h,
              labelWeight: p,
              layout: g,
              description: x,
              control: v,
              controlSizing: b,
              icon: y,
              className: w,
              id: j,
              inset: k,
              ref: A,
              size: M,
              searchAnchor: N,
              variant: _,
              verticalAlignment: P,
            } = e,
            C = void 0 === h ? "grow" : h,
            S = void 0 === g ? "default" : g,
            D = void 0 === b ? "minimum" : b,
            W = void 0 === k || k,
            T = void 0 === M ? "default" : M,
            z = void 0 === _ ? "default" : _,
            R = void 0 === P ? "center" : P,
            F = (0, l.useId)(),
            I = "split" === S && "default" === z,
            E = "default" === S && ("default" === z || "featured" === z || "recommendation" === z),
            U = null != u || null != x || null != y,
            B = "function" == typeof v,
            L = B && null != u ? `${F}-label` : void 0,
            V = B && x ? `${F}-description` : void 0,
            H = N ?? j,
            G = null == N ? void 0 : -1,
            O = W && !I && "px-[var(--settings-row-padding-inline,--spacing(4))]",
            q =
              W &&
              "nested" === z &&
              "group-data-[density=form]/settings:px-[var(--settings-row-padding-inline,--spacing(5))]",
            K =
              "stacked" === z &&
              "flex flex-col items-stretch gap-1 py-3 group-data-[density=compact]/settings:gap-0.5 group-data-[density=compact]/settings:py-2.5 group-data-[density=compact]/settings:first:pt-3.5 group-data-[density=compact]/settings:last:pb-4",
            Y =
              "nested" === z &&
              "flex min-h-10 justify-between gap-3 py-2 max-sm:min-h-0 max-sm:flex-col max-sm:items-stretch group-data-[density=form]/settings:min-h-12 sm:group-data-[density=form]/settings:py-0",
            Z = "stacked" !== z && d[R],
            Q = I && "grid grid-cols-1 gap-2 px-0 py-4 sm:grid-cols-3"
          return (
            c[0] !== w ||
            c[1] !== E ||
            c[2] !== T ||
            c[3] !== O ||
            c[4] !== q ||
            c[5] !== K ||
            c[6] !== Y ||
            c[7] !== Z ||
            c[8] !== Q ||
            c[9] !== z
              ? ((i = (0, a.A)(
                  "@container/settings-row",
                  O,
                  q,
                  K,
                  Y,
                  Z,
                  Q,
                  E && ["flex justify-between", "featured" === z ? f[T].featured : f[T].regular],
                  "recommendation" === z && "dark:bg-secondary-ghost-hover",
                  w,
                )),
                (c[0] = w),
                (c[1] = E),
                (c[2] = T),
                (c[3] = O),
                (c[4] = q),
                (c[5] = K),
                (c[6] = Y),
                (c[7] = Z),
                (c[8] = Q),
                (c[9] = z),
                (c[10] = i))
              : (i = c[10]),
            c[11] !== x ||
            c[12] !== V ||
            c[13] !== U ||
            c[14] !== y ||
            c[15] !== u ||
            c[16] !== L ||
            c[17] !== C ||
            c[18] !== p ||
            c[19] !== z ||
            c[20] !== R
              ? ((s = U
                  ? (0, t.jsx)(m, {
                      label: u,
                      labelId: L,
                      labelSizing: C,
                      labelWeight: p,
                      description: x,
                      descriptionId: V,
                      icon: y,
                      variant: z,
                      verticalAlignment: R,
                    })
                  : null),
                (c[11] = x),
                (c[12] = V),
                (c[13] = U),
                (c[14] = y),
                (c[15] = u),
                (c[16] = L),
                (c[17] = C),
                (c[18] = p),
                (c[19] = z),
                (c[20] = R),
                (c[21] = s))
              : (s = c[21]),
            c[22] !== v ||
            c[23] !== D ||
            c[24] !== V ||
            c[25] !== B ||
            c[26] !== E ||
            c[27] !== L ||
            c[28] !== I ||
            c[29] !== z
              ? ((r =
                  null != v && !1 !== v
                    ? (0, t.jsx)("div", {
                        className: (0, a.A)(
                          "stacked" === z && "w-full",
                          "nested" === z && "flex min-w-0 flex-1 items-center justify-end max-sm:justify-stretch",
                          I &&
                            (0, a.A)(
                              "flex min-w-0 max-w-full items-center justify-end gap-2",
                              "sm:col-span-2",
                              "grow" === D && "w-full",
                            ),
                          E &&
                            (0, a.A)(
                              "flex max-w-full items-center justify-end gap-2",
                              "grow" === D ? "min-w-0 flex-1" : "shrink-0",
                              "minimum" === D &&
                                "min-w-[min(--spacing(40),40cqw)] empty:min-w-0 group-data-[typography=overview]/settings-surface:min-w-0",
                            ),
                        ),
                        children: B ? v({ "aria-labelledby": L, "aria-describedby": V }) : v,
                      })
                    : null),
                (c[22] = v),
                (c[23] = D),
                (c[24] = V),
                (c[25] = B),
                (c[26] = E),
                (c[27] = L),
                (c[28] = I),
                (c[29] = z),
                (c[30] = r))
              : (r = c[30]),
            c[31] !== A || c[32] !== N || c[33] !== i || c[34] !== s || c[35] !== r || c[36] !== H || c[37] !== G
              ? ((o = (0, t.jsxs)("div", {
                  ref: A,
                  id: H,
                  "data-settings-search-entry": N,
                  tabIndex: G,
                  className: i,
                  children: [s, r],
                })),
                (c[31] = A),
                (c[32] = N),
                (c[33] = i),
                (c[34] = s),
                (c[35] = r),
                (c[36] = H),
                (c[37] = G),
                (c[38] = o))
              : (o = c[38]),
            o
          )
        },
        jj: function (e) {
          let i,
            s = (0, n.c)(2),
            { children: a } = e
          return (
            s[0] !== a
              ? ((i = (0, t.jsx)("span", { className: "text-xs text-secondary", children: a })), (s[0] = a), (s[1] = i))
              : (i = s[1]),
            i
          )
        },
        kG: function (e) {
          let i,
            s,
            l,
            o,
            d,
            c,
            f,
            p,
            g,
            x,
            v,
            b,
            y,
            w,
            j,
            k,
            A,
            M,
            N,
            _,
            P,
            C,
            S,
            D,
            W,
            T,
            z = (0, n.c)(64)
          z[0] !== e
            ? (({
                actions: i,
                actionsPlacement: b,
                ariaControls: s,
                ariaExpanded: l,
                ariaLabel: o,
                className: d,
                description: c,
                disabled: f,
                edgeRounding: y,
                highlightOnFocus: w,
                icon: p,
                label: x,
                searchAnchor: v,
                size: j,
                trailing: M,
                variant: k,
                wrapActions: A,
                ...g
              } = e),
              (z[0] = e),
              (z[1] = i),
              (z[2] = s),
              (z[3] = l),
              (z[4] = o),
              (z[5] = d),
              (z[6] = c),
              (z[7] = f),
              (z[8] = p),
              (z[9] = g),
              (z[10] = x),
              (z[11] = v),
              (z[12] = b),
              (z[13] = y),
              (z[14] = w),
              (z[15] = j),
              (z[16] = k),
              (z[17] = A),
              (z[18] = M))
            : ((i = z[1]),
              (s = z[2]),
              (l = z[3]),
              (o = z[4]),
              (d = z[5]),
              (c = z[6]),
              (f = z[7]),
              (p = z[8]),
              (g = z[9]),
              (x = z[10]),
              (v = z[11]),
              (b = z[12]),
              (y = z[13]),
              (w = z[14]),
              (j = z[15]),
              (k = z[16]),
              (A = z[17]),
              (M = z[18]))
          let R = void 0 === y ? "row" : y,
            F = void 0 === w || w,
            I = void 0 === j ? "default" : j,
            E = void 0 === k ? "default" : k,
            U = "recommendation" === E,
            B = !f && F,
            L = !f && null != i,
            V = "before-trailing" === (void 0 === b ? "end" : b) && L && null != M,
            H = void 0 !== A && A && L && !V,
            G = u["nested" === E ? "nested" : I],
            O = H && "basis-64",
            q = V ? "col-span-full row-start-1 grid grid-cols-subgrid" : "flex"
          z[19] !== d || z[20] !== V || z[21] !== G || z[22] !== O || z[23] !== q || z[24] !== E
            ? ((N = (0, a.A)(
                "min-w-0 flex-1 cursor-interaction items-center rounded-[inherit] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring disabled:cursor-default disabled:opacity-60",
                O,
                q,
                "empty" === E
                  ? "flex-col justify-center gap-4 px-6 py-10 text-center text-base text-tertiary select-none"
                  : (0, a.A)(
                      "px-[var(--settings-row-padding-inline,--spacing(4))] text-start",
                      G.padding,
                      V ? "gap-2" : G.gap,
                    ),
                d,
              )),
              (z[19] = d),
              (z[20] = V),
              (z[21] = G),
              (z[22] = O),
              (z[23] = q),
              (z[24] = E),
              (z[25] = N))
            : (N = z[25])
          let K = N
          ;(z[26] !== c || z[27] !== p || z[28] !== x || z[29] !== E
            ? ((_ =
                "empty" === E
                  ? (0, t.jsxs)(t.Fragment, { children: [p, x] })
                  : (0, t.jsx)(m, { label: x, description: c, icon: p, variant: E, verticalAlignment: "center" })),
              (z[26] = c),
              (z[27] = p),
              (z[28] = x),
              (z[29] = E),
              (z[30] = _))
            : (_ = z[30]),
            z[31] !== M
              ? ((P =
                  null != M
                    ? (0, t.jsx)("div", { className: "col-start-3 flex shrink-0 items-center gap-2", children: M })
                    : null),
                (z[31] = M),
                (z[32] = P))
              : (P = z[32]),
            z[33] !== _ || z[34] !== P
              ? ((C = (0, t.jsxs)(t.Fragment, { children: [_, P] })), (z[33] = _), (z[34] = P), (z[35] = C))
              : (C = z[35]))
          let Y = C,
            Z = null == v ? void 0 : -1,
            Q = V ? "grid grid-cols-[minmax(0,1fr)_auto_auto] gap-x-2" : "flex",
            $ = "row" === R,
            X = !f,
            J = !f && U,
            ee = B && U
          return (
            z[36] !== H ||
            z[37] !== B ||
            z[38] !== U ||
            z[39] !== Q ||
            z[40] !== $ ||
            z[41] !== X ||
            z[42] !== J ||
            z[43] !== ee
              ? ((S = (0, a.A)("group w-full items-center", Q, {
                  "flex-wrap": H,
                  "first:rounded-t-2xl last:rounded-b-2xl": $,
                  "dark:bg-secondary-ghost-hover": U,
                  "hover:bg-secondary-ghost-hover": X,
                  "focus-within:bg-secondary-ghost-hover": B,
                  "dark:hover:bg-background-secondary-soft-alpha": J,
                  "dark:focus-within:bg-background-secondary-soft-alpha": ee,
                })),
                (z[36] = H),
                (z[37] = B),
                (z[38] = U),
                (z[39] = Q),
                (z[40] = $),
                (z[41] = X),
                (z[42] = J),
                (z[43] = ee),
                (z[44] = S))
              : (S = z[44]),
            z[45] !== s || z[46] !== l || z[47] !== o || z[48] !== Y || z[49] !== f || z[50] !== g || z[51] !== K
              ? ((D =
                  null != g.to
                    ? (0, t.jsx)(r.N_, {
                        ...g,
                        className: K,
                        "aria-controls": s,
                        "aria-expanded": l,
                        "aria-label": o,
                        "aria-disabled": f || void 0,
                        tabIndex: f ? -1 : void 0,
                        onClick: f ? h : g.onClick,
                        children: Y,
                      })
                    : (0, t.jsx)("button", {
                        ...g,
                        className: K,
                        "aria-controls": s,
                        "aria-expanded": l,
                        "aria-label": o,
                        disabled: f,
                        type: "button",
                        children: Y,
                      })),
                (z[45] = s),
                (z[46] = l),
                (z[47] = o),
                (z[48] = Y),
                (z[49] = f),
                (z[50] = g),
                (z[51] = K),
                (z[52] = D))
              : (D = z[52]),
            z[53] !== i || z[54] !== H || z[55] !== V || z[56] !== L
              ? ((W = L
                  ? (0, t.jsx)("div", {
                      className: (0, a.A)(
                        "flex shrink-0 items-center gap-1",
                        H && "ms-auto max-w-full py-2",
                        V ? "relative col-start-2 row-start-1" : "pe-[var(--settings-row-padding-inline,--spacing(4))]",
                      ),
                      children: i,
                    })
                  : null),
                (z[53] = i),
                (z[54] = H),
                (z[55] = V),
                (z[56] = L),
                (z[57] = W))
              : (W = z[57]),
            z[58] !== v || z[59] !== Z || z[60] !== S || z[61] !== D || z[62] !== W
              ? ((T = (0, t.jsxs)("div", {
                  id: v,
                  "data-settings-search-entry": v,
                  tabIndex: Z,
                  className: S,
                  children: [D, W],
                })),
                (z[58] = v),
                (z[59] = Z),
                (z[60] = S),
                (z[61] = D),
                (z[62] = W),
                (z[63] = T))
              : (T = z[63]),
            T
          )
        },
        kf: function (e) {
          let i,
            s = (0, n.c)(2),
            { children: a } = e
          return (
            s[0] !== a
              ? ((i = (0, t.jsx)("span", { className: "text-tertiary", children: a })), (s[0] = a), (s[1] = i))
              : (i = s[1]),
            i
          )
        },
        lu: function (e) {
          let i,
            s,
            l,
            r,
            d,
            c,
            u,
            f,
            h,
            m,
            p = (0, n.c)(43),
            {
              id: g,
              ariaLabel: x,
              autoFocus: v,
              checked: b,
              description: y,
              highlightSelected: w,
              indicator: j,
              label: k,
              name: A,
              onChange: M,
              onClick: N,
              value: _,
              variant: P,
            } = e,
            C = void 0 === w || w,
            S = void 0 === j ? "radio" : j,
            D = void 0 === P ? "default" : P
          ;(p[0] !== b || p[1] !== y || p[2] !== C || p[3] !== S || p[4] !== D
            ? ((i = (0, a.A)(
                "relative flex has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[-2px] has-[:focus-visible]:outline-ring",
                "default" === D && [
                  "gap-3 px-[var(--settings-row-padding-inline,--spacing(4))] py-3 hover:bg-secondary-ghost-hover",
                  null != y ? "min-h-16 items-start" : "items-center",
                  { "bg-background-neutral-soft-alpha": b && C && "radio" === S },
                ],
                {
                  "items-center gap-4 px-4 py-4 hover:bg-secondary-ghost-hover": "form" === D,
                  "items-center gap-2": "inline" === D,
                  "after:ms-7": "checkmark" === S,
                },
              )),
              (p[0] = b),
              (p[1] = y),
              (p[2] = C),
              (p[3] = S),
              (p[4] = D),
              (p[5] = i))
            : (i = p[5]),
            p[6] !== x || p[7] !== g
              ? ((s = (0, t.jsx)("label", {
                  className: "absolute inset-0 cursor-interaction",
                  "aria-label": x,
                  htmlFor: g,
                })),
                (p[6] = x),
                (p[7] = g),
                (p[8] = s))
              : (s = p[8]),
            p[9] !== S || p[10] !== D
              ? ((l = (0, a.A)(
                  "z-10 cursor-interaction",
                  "checkmark" === S
                    ? "absolute inset-0 size-full opacity-0"
                    : (0, a.A)(
                        "relative shrink-0 appearance-auto accent-current",
                        "default" === D ? "mt-1 size-4" : "size-5",
                      ),
                )),
                (p[9] = S),
                (p[10] = D),
                (p[11] = l))
              : (l = p[11]))
          let W = null != y ? `${g}-description` : void 0
          ;(p[12] !== x ||
          p[13] !== v ||
          p[14] !== b ||
          p[15] !== g ||
          p[16] !== A ||
          p[17] !== M ||
          p[18] !== N ||
          p[19] !== l ||
          p[20] !== W ||
          p[21] !== _
            ? ((r = (0, t.jsx)("input", {
                id: g,
                className: l,
                "aria-label": x,
                "aria-describedby": W,
                autoFocus: v,
                type: "radio",
                name: A,
                value: _,
                checked: b,
                onChange: M,
                onClick: N,
              })),
              (p[12] = x),
              (p[13] = v),
              (p[14] = b),
              (p[15] = g),
              (p[16] = A),
              (p[17] = M),
              (p[18] = N),
              (p[19] = l),
              (p[20] = W),
              (p[21] = _),
              (p[22] = r))
            : (r = p[22]),
            p[23] !== b || p[24] !== S
              ? ((d = "checkmark" === S ? (0, t.jsx)(o.ALZ, { className: (0, a.A)(!b && "invisible") }) : null),
                (p[23] = b),
                (p[24] = S),
                (p[25] = d))
              : (d = p[25]))
          let T = "default" === D ? "text-sm font-medium" : "text-base"
          return (
            p[26] !== T ? ((c = (0, a.A)("text-default", T)), (p[26] = T), (p[27] = c)) : (c = p[27]),
            p[28] !== k || p[29] !== c
              ? ((u = (0, t.jsx)("span", { className: c, children: k })), (p[28] = k), (p[29] = c), (p[30] = u))
              : (u = p[30]),
            p[31] !== y || p[32] !== g
              ? ((f =
                  null != y
                    ? (0, t.jsx)("span", {
                        id: `${g}-description`,
                        className: "text-sm leading-5 text-secondary",
                        children: y,
                      })
                    : null),
                (p[31] = y),
                (p[32] = g),
                (p[33] = f))
              : (f = p[33]),
            p[34] !== u || p[35] !== f
              ? ((h = (0, t.jsxs)("span", {
                  className: "pointer-events-none relative flex min-w-0 flex-col gap-0.5",
                  children: [u, f],
                })),
                (p[34] = u),
                (p[35] = f),
                (p[36] = h))
              : (h = p[36]),
            p[37] !== h || p[38] !== i || p[39] !== s || p[40] !== r || p[41] !== d
              ? ((m = (0, t.jsxs)("div", { className: i, children: [s, r, d, h] })),
                (p[37] = h),
                (p[38] = i),
                (p[39] = s),
                (p[40] = r),
                (p[41] = d),
                (p[42] = m))
              : (m = p[42]),
            m
          )
        },
      },
    )
  },
  U9dx(e, i, s) {
    let t = (0, s("xvF4").a)({
      name: "arrow-rotate-clockwise-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.83374, y: 1.833496, width: 16.333008, height: 16.333008 },
        visualBounds: { x: 1.83374, y: 1.833496, width: 16.333008, height: 16.333008 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.83374, y: 1.833496, width: 16.333008, height: 16.333008 },
        center: { x: 10.000244, y: 10 },
        insets: { top: 1.833496, right: 1.833252, bottom: 1.833496, left: 1.83374 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10.000244, y: 10 }, foreground: { x: 10.000244, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10 1.82813c2.60938 0 4.92188 1.21875 6.42188 3.125v-1.03125c0-0.48438 0.39062-0.875 0.875-0.875 0.48437 0 0.875 0.39062 0.875 0.875v3.64062c0 0.48438-0.39063 0.875-0.875 0.875h-3.25c-0.48438 0-0.875-0.39062-0.875-0.875 0-0.46875 0.39062-0.875 0.875-0.875h1.45312c-1.125-1.85937-3.17187-3.10937-5.5-3.10937-3.54687 0-6.42187 2.875-6.42187 6.42187 0 3.54688 2.875 6.42188 6.42187 6.42188 3.04688 0 5.60938-2.14063 6.25-5 0.10938-0.46875 0.57813-0.76563 1.04688-0.65625 0.48437 0.10937 0.78125 0.57812 0.67187 1.04687-0.82812 3.64063-4.07812 6.35938-7.96875 6.35938-4.51562 0-8.17187-3.65625-8.17187-8.17188 0-4.51562 3.65625-8.17187 8.17187-8.17187z" fill="currentColor"/>',
      ],
    })
    s.d(i, {}, { $: t })
  },
  dezE(e, i, s) {
    let t = (0, s("xvF4").a)({
      name: "chevron-right-md-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 7.29126, y: 4.124512, width: 6.577881, height: 11.750977 },
        visualBounds: { x: 7.29126, y: 4.124512, width: 6.577881, height: 11.750977 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 7.29126, y: 4.124512, width: 6.577881, height: 11.750977 },
        center: { x: 10.580201, y: 10.000001 },
        insets: { top: 4.124512, right: 6.130859, bottom: 4.124511, left: 7.29126 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.580201, y: 10.000001 },
          foreground: { x: 10.580201, y: 10.000001 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M7.54688 14.375c-0.34375 0.34375-0.34375 0.90625 0 1.25 0.34375 0.32813 0.89062 0.32813 1.23437 0l4.70313-4.71875c0.51562-0.5 0.51562-1.3125 0-1.8125l-4.70313-4.71875c-0.34375-0.32812-0.89062-0.32812-1.23437 0-0.34375 0.34375-0.34375 0.90625 0 1.25l4.375 4.375-4.375 4.375z" fill="currentColor"/>',
      ],
    })
    s.d(i, {}, { h: t })
  },
}
//# sourceMappingURL=962824.1c6aa2fb04.js.map
