export const __rspack_esm_ids = [245794]
export const __webpack_modules__ = {
  hokd(e, t) {
    t.A = {
      MenuList: "MenuList-gjezMA",
      menuList: "MenuList-gjezMA",
      Menu: "Menu-Y3EFto",
      menu: "Menu-Y3EFto",
      MenuInner: "MenuInner-ZrRiTX",
      menuInner: "MenuInner-ZrRiTX",
      OptionsList: "OptionsList-jpIehd",
      optionsList: "OptionsList-jpIehd",
      PaginationSkeleton: "PaginationSkeleton-edUTot",
      paginationSkeleton: "PaginationSkeleton-edUTot",
      OptionInner: "OptionInner-V3xxTb",
      optionInner: "OptionInner-V3xxTb",
      Option: "Option-IKeYo8",
      option: "Option-IKeYo8",
      PressableInner: "PressableInner-Ya35Ka",
      pressableInner: "PressableInner-Ya35Ka",
      OptionCheck: "OptionCheck-uXx2dc",
      optionCheck: "OptionCheck-uXx2dc",
      OptionIndicatorSlot: "OptionIndicatorSlot-aAK7ws",
      optionIndicatorSlot: "OptionIndicatorSlot-aAK7ws",
      OptionGroupHeading: "OptionGroupHeading-UcajdJ",
      optionGroupHeading: "OptionGroupHeading-UcajdJ",
      OptionHardLimitHeading: "OptionHardLimitHeading-DtvUtK",
      optionHardLimitHeading: "OptionHardLimitHeading-DtvUtK",
      OptionsLimit: "OptionsLimit-PZU6Td",
      optionsLimit: "OptionsLimit-PZU6Td",
      Action: "Action-fsUaJe",
      action: "Action-fsUaJe",
      ActionInner: "ActionInner-tD_YOJ",
      actionInner: "ActionInner-tD_YOJ",
      ActionsContainer: "ActionsContainer-Z3o1kY",
      actionsContainer: "ActionsContainer-Z3o1kY",
      SearchControl: "SearchControl-LaHxo7",
      searchControl: "SearchControl-LaHxo7",
      SearchGhost: "SearchGhost-g7mPuc",
      searchGhost: "SearchGhost-g7mPuc",
      SearchInput: "SearchInput-XIVxsq",
      searchInput: "SearchInput-XIVxsq",
      SearchSelection: "SearchSelection-f9LTOa",
      searchSelection: "SearchSelection-f9LTOa",
      SearchEmpty: "SearchEmpty-DLPGW6",
      searchEmpty: "SearchEmpty-DLPGW6",
      NativeSelect: "NativeSelect-gu3gKj",
      nativeSelect: "NativeSelect-gu3gKj",
    }
  },
  IPpC(e, t, n) {
    n.d(t, { Kg: () => s, W2: () => o, in: () => l })
    var a = n("niyd"),
      i = n("AApV")
    function r(e, t) {
      return new Promise((n, a) => {
        if (t.aborted) return void a(t.reason instanceof Error ? t.reason : new DOMException("Aborted", "AbortError"))
        let i = globalThis.setTimeout(() => {
            ;(t.removeEventListener("abort", r), n())
          }, e),
          r = () => {
            ;(globalThis.clearTimeout(i),
              a(t.reason instanceof Error ? t.reason : new DOMException("Aborted", "AbortError")))
          }
        t.addEventListener("abort", r, { once: !0 })
      })
    }
    function o(e, t) {
      let n,
        r,
        o,
        s,
        l = (0, a.c)(9),
        d = (0, i.useRef)(null),
        c = (0, i.useRef)(!1)
      l[0] !== t
        ? ((n = () => {
            c.current || ((c.current = !0), t("shown"))
          }),
          (l[0] = t),
          (l[1] = n))
        : (n = l[1])
      let u = n
      return (
        l[2] !== u || l[3] !== e
          ? ((r = () => {
              let t = d.current
              if (!e || c.current || !t || "u" < typeof IntersectionObserver) return
              let n = !0,
                a = !1,
                i = function () {
                  n && a && "visible" === document.visibilityState && (u(), o())
                },
                r = new IntersectionObserver((e) => {
                  let [t] = e
                  ;((a = t.isIntersecting && t.intersectionRatio > 0), i())
                })
              function o() {
                ;((n = !1), r.disconnect(), document.removeEventListener("visibilitychange", i))
              }
              return (document.addEventListener("visibilitychange", i), r.observe(t), o)
            }),
            (o = [e, u]),
            (l[2] = u),
            (l[3] = e),
            (l[4] = r),
            (l[5] = o))
          : ((r = l[4]), (o = l[5])),
        (0, i.useEffect)(r, o),
        l[6] !== t || l[7] !== u
          ? ((s = {
              buttonRef: d,
              recordClick: function () {
                ;(u(), t("clicked"))
              },
            }),
            (l[6] = t),
            (l[7] = u),
            (l[8] = s))
          : (s = l[8]),
        s
      )
    }
    async function s({ read: e, start: t }, n, a) {
      let i = AbortSignal.any([n, AbortSignal.timeout(3e5)])
      i.throwIfAborted()
      let o = await t(i),
        l = !1
      for (; "pending" === o.status;) {
        ;(await r(2e3, i),
          document.hidden &&
            (await (function (e) {
              return (
                e.throwIfAborted(),
                new Promise((t, n) => {
                  let a = () => {
                      document.hidden ||
                        (document.removeEventListener("visibilitychange", a), e.removeEventListener("abort", i), t())
                    },
                    i = () => {
                      ;(document.removeEventListener("visibilitychange", a), n(e.reason))
                    }
                  ;(document.addEventListener("visibilitychange", a), e.addEventListener("abort", i, { once: !0 }))
                })
              )
            })(i)),
          i.throwIfAborted())
        try {
          o = await e(i)
        } catch (e) {
          if ((i.throwIfAborted(), !a(e))) throw e
          continue
        }
        "available" !== o.status || l || ((l = !0), i.throwIfAborted(), (o = await t(i)))
      }
      return (i.throwIfAborted(), o)
    }
    function l(e, t, n) {
      let a = (0, i.useRef)(null),
        [o, s] = (0, i.useState)("idle")
      return (
        (0, i.useEffect)(
          () => () => {
            a.current && (a.current.abort(), (a.current = null), n(!1))
          },
          [n],
        ),
        {
          status: o,
          suggest: async function () {
            if (a.current) return
            let i = new AbortController()
            ;((a.current = i), s("loading"), n(!0))
            try {
              let n = await (async function (e, t) {
                let n = performance.now()
                try {
                  return await e(t)
                } finally {
                  let e = Math.ceil(n + 6e3 - performance.now())
                  ;(e > 0 && (await r(e, t)), t.throwIfAborted())
                }
              })(e, i.signal)
              i.signal.aborted || s(t(n) > 0 ? "ready" : "empty")
            } catch {
              i.signal.aborted || s("error")
            } finally {
              a.current === i && ((a.current = null), n(!1))
            }
          },
          cancel: function () {
            ;(a.current?.abort(), (a.current = null), s("idle"), n(!1))
          },
        }
      )
    }
  },
  fX79(e, t, n) {
    n.d(t, {
      IL: () => x,
      ZR: () => M,
      Az: () => b,
      zp: () => w,
      bP: () => K,
      _k: () => W,
      FO: () => L,
      u: () => D,
      fR: () => S,
    })
    var a = n("alUj"),
      i = n("niyd"),
      r = n("H5Qk"),
      o = n("VsZQ"),
      s = n("on57"),
      l = n("gLTP"),
      d = n("nucZ"),
      c = n("AApV"),
      u = "primaryText-XXNyI0"
    function _(e) {
      let t,
        n,
        r,
        o,
        s = (0, i.c)(15),
        {
          primaryText: l,
          secondaryTexts: d,
          icon: c,
          rotationIntervalMs: u,
          className: _,
          primaryTextClassName: E,
          secondaryTextClassName: g,
          disableSecondaryAnimation: T,
        } = e,
        f = void 0 === u ? 2800 : u,
        I = void 0 !== T && T
      return (
        s[0] !== d
          ? ((r = d.filter(p)), (t = m), (n = r.join("\n")), (s[0] = d), (s[1] = t), (s[2] = n), (s[3] = r))
          : ((t = s[1]), (n = s[2]), (r = s[3])),
        s[4] !== t ||
        s[5] !== _ ||
        s[6] !== I ||
        s[7] !== c ||
        s[8] !== l ||
        s[9] !== E ||
        s[10] !== f ||
        s[11] !== g ||
        s[12] !== n ||
        s[13] !== r
          ? ((o = (0, a.jsx)(
              t,
              {
                primaryText: l,
                secondaryTexts: r,
                icon: c,
                rotationIntervalMs: f,
                className: _,
                primaryTextClassName: E,
                secondaryTextClassName: g,
                disableSecondaryAnimation: I,
              },
              n,
            )),
            (s[4] = t),
            (s[5] = _),
            (s[6] = I),
            (s[7] = c),
            (s[8] = l),
            (s[9] = E),
            (s[10] = f),
            (s[11] = g),
            (s[12] = n),
            (s[13] = r),
            (s[14] = o))
          : (o = s[14]),
        o
      )
    }
    function p(e) {
      return e.trim().length > 0
    }
    function m(e) {
      let t,
        n,
        r,
        o,
        _,
        p,
        m,
        g,
        T,
        f,
        I,
        A,
        C,
        h,
        v,
        O = (0, i.c)(36),
        {
          primaryText: N,
          secondaryTexts: y,
          icon: P,
          rotationIntervalMs: S,
          className: w,
          primaryTextClassName: b,
          secondaryTextClassName: R,
          disableSecondaryAnimation: x,
        } = e,
        [k, M] = (0, c.useState)(0)
      ;(O[0] !== S || O[1] !== y.length
        ? ((t = () => {
            if (y.length <= 1) return
            let e = window.setInterval(() => M((e) => (e + 1) % y.length), S)
            return () => window.clearInterval(e)
          }),
          (n = [S, y.length]),
          (O[0] = S),
          (O[1] = y.length),
          (O[2] = t),
          (O[3] = n))
        : ((t = O[2]), (n = O[3])),
        (0, c.useEffect)(t, n))
      let D = y[k] ?? ""
      O[4] !== y ? ((r = y.reduce(E, "") || "\xa0"), (O[4] = y), (O[5] = r)) : (r = O[5])
      let L = r
      return (
        O[6] !== w
          ? ((o = (0, s.A)("flex h-full w-full items-center justify-center", w)), (O[6] = w), (O[7] = o))
          : (o = O[7]),
        O[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, s.A)("flex flex-col items-start gap-1", "text-center sm:text-start")), (O[8] = _))
          : (_ = O[8]),
        O[9] !== b
          ? ((p = (0, s.A)(
              u,
              "text-token-text-secondary flex items-center gap-2 text-center text-base font-medium",
              b,
            )),
            (O[9] = b),
            (O[10] = p))
          : (p = O[10]),
        O[11] !== N
          ? ((m = (0, a.jsx)("span", { className: "max-sm:w-full", children: N })), (O[11] = N), (O[12] = m))
          : (m = O[12]),
        O[13] !== P
          ? ((g = (0, c.isValidElement)(P) ? (0, c.cloneElement)(P) : P), (O[13] = P), (O[14] = g))
          : (g = O[14]),
        O[15] !== p || O[16] !== m || O[17] !== g
          ? ((T = (0, a.jsxs)("div", { className: p, children: [m, g] })),
            (O[15] = p),
            (O[16] = m),
            (O[17] = g),
            (O[18] = T))
          : (T = O[18]),
        O[19] !== R
          ? ((f = (0, s.A)("text-token-text-tertiary relative grid h-5 items-center overflow-hidden text-sm", R)),
            (O[19] = R),
            (O[20] = f))
          : (f = O[20]),
        O[21] !== L
          ? ((I = (0, a.jsx)("span", {
              "aria-hidden": "true",
              className: "invisible col-start-1 row-start-1 whitespace-pre-wrap",
              children: L,
            })),
            (O[21] = L),
            (O[22] = I))
          : (I = O[22]),
        O[23] !== D || O[24] !== x
          ? ((A = x
              ? (0, a.jsx)("span", { className: "col-start-1 row-start-1", children: D })
              : (0, a.jsx)(l.N, {
                  mode: "wait",
                  children: (0, a.jsx)(
                    d.P.span,
                    {
                      initial: { opacity: 0, y: 8 },
                      animate: { opacity: 1, y: 0 },
                      exit: { opacity: 0, y: -8 },
                      transition: { duration: 0.35, ease: "easeInOut" },
                      className: "col-start-1 row-start-1",
                      children: D,
                    },
                    D,
                  ),
                })),
            (O[23] = D),
            (O[24] = x),
            (O[25] = A))
          : (A = O[25]),
        O[26] !== f || O[27] !== I || O[28] !== A
          ? ((C = (0, a.jsxs)("div", { className: f, role: "status", "aria-live": "polite", children: [I, A] })),
            (O[26] = f),
            (O[27] = I),
            (O[28] = A),
            (O[29] = C))
          : (C = O[29]),
        O[30] !== C || O[31] !== T
          ? ((h = (0, a.jsxs)("div", { className: _, children: [T, C] })), (O[30] = C), (O[31] = T), (O[32] = h))
          : (h = O[32]),
        O[33] !== h || O[34] !== o
          ? ((v = (0, a.jsx)("div", { className: o, children: h })), (O[33] = h), (O[34] = o), (O[35] = v))
          : (v = O[35]),
        v
      )
    }
    function E(e, t) {
      return t.length > e.length ? t : e
    }
    var g = n("RY1E")
    let T = [0.22, 1, 0.36, 1],
      f = [0.22, 1, 0.36, 1],
      I = (0, g.Y)({
        status: {
          id: "checkout.loading.pricingAnimation.status",
          defaultMessage: "Getting your checkout ready",
          description: "Screen-reader status announced while checkout is being prepared from the pricing page.",
        },
        filesTitle: {
          id: "checkout.loading.pricingAnimation.files.title",
          defaultMessage: "Making room for even more files",
          description:
            "Short supporting subtext below the files-themed headline in the pricing-to-checkout loading animation, shown after an end user selects a paid plan while checkout is prepared. It reassures the user that the selected plan increases file capacity. This centered supporting line should remain concise.",
        },
        filesSubtitle: {
          id: "checkout.loading.pricingAnimation.files.subtitle",
          defaultMessage: "Getting your plan ready",
          description:
            "Short centered headline above the files-themed visual in the pricing-to-checkout loading animation, shown after an end user selects a paid plan while checkout is prepared. It reassures the user that plan setup is in progress and may wrap across two lines.",
        },
        codexTitle: {
          id: "checkout.loading.pricingAnimation.codex.title",
          defaultMessage: "Clearing the path for bigger builds",
          description: "Headline describing expanded Codex capabilities while checkout loads.",
        },
        codexSubtitle: {
          id: "checkout.loading.pricingAnimation.codex.subtitle",
          defaultMessage: "Setting up your Codex upgrades",
          description: "Subtitle shown below the Codex checkout loading visual.",
        },
        imagesTitle: {
          id: "checkout.loading.pricingAnimation.images.title",
          defaultMessage: "Turning on the studio lights",
          description: "Headline describing expanded image creation capabilities while checkout loads.",
        },
        imagesSubtitle: {
          id: "checkout.loading.pricingAnimation.images.subtitle",
          defaultMessage: "More image creation, ready in a moment",
          description: "Subtitle shown below the image creation loading visual.",
        },
        intelligenceTitle: {
          id: "checkout.loading.pricingAnimation.intelligence.title",
          defaultMessage: "Setting up advanced intelligence",
          description: "Headline describing advanced intelligence options while checkout loads.",
        },
        intelligenceSubtitle: {
          id: "checkout.loading.pricingAnimation.intelligence.subtitle",
          defaultMessage: "Choose the right intelligence for every task",
          description: "Subtitle shown below the advanced intelligence loading visual.",
        },
      }),
      A = [
        {
          id: "files",
          glowClassName:
            "bg-[radial-gradient(ellipse_at_center,rgba(210,222,255,0.62)_0%,rgba(255,222,214,0.46)_42%,transparent_74%)]",
          darkImageSrc: "files-dark.webp",
          imageSrc: "files.webp",
          title: I.filesSubtitle,
          subtitle: I.filesTitle,
        },
        {
          id: "codex",
          glowClassName:
            "bg-[radial-gradient(ellipse_at_center,rgba(166,242,255,0.58)_0%,rgba(78,143,255,0.46)_46%,transparent_74%)]",
          darkImageSrc: "codex-dark.webp",
          imageSrc: "codex.webp",
          title: I.codexTitle,
          subtitle: I.codexSubtitle,
        },
        {
          id: "images",
          glowClassName:
            "bg-[radial-gradient(ellipse_at_center,rgba(190,235,181,0.54)_0%,rgba(255,205,132,0.44)_46%,transparent_74%)]",
          darkImageSrc: "images-dark.webp",
          imageSrc: "images.webp",
          title: I.imagesTitle,
          subtitle: I.imagesSubtitle,
        },
        {
          id: "intelligence",
          glowClassName:
            "bg-[radial-gradient(ellipse_at_center,rgba(255,229,141,0.54)_0%,rgba(255,178,107,0.4)_46%,transparent_74%)]",
          darkImageSrc: "intelligence-dark.webp",
          imageSrc: "intelligence.webp",
          title: I.intelligenceTitle,
          subtitle: I.intelligenceSubtitle,
        },
      ]
    function C(e) {
      let t,
        n,
        r,
        s,
        u,
        _,
        p,
        m,
        E,
        g,
        C,
        O,
        N,
        y,
        P,
        S,
        w,
        b,
        R,
        x,
        k,
        M,
        D,
        L,
        K,
        W,
        j,
        H,
        G,
        V,
        Y,
        U,
        F,
        B,
        $,
        z,
        q,
        Z,
        Q,
        J,
        X,
        ee = (0, i.c)(101),
        {
          assetBaseUrl: et,
          isDarkMode: en,
          isScreenAtLeastSm: ea,
          prefersReducedMotion: ei,
          exitRequested: er,
          exitTiming: eo,
          onExitReady: es,
        } = e,
        el = void 0 === et ? "/images/pricing-checkout-loading" : et,
        ed = void 0 !== er && er,
        ec = void 0 === eo ? "immediate" : eo,
        eu = (0, o.A)(),
        e_ = ea ? 1.4 : 1.05,
        [ep, em] = (0, c.useState)(0),
        [eE, eg] = (0, c.useState)(!1),
        [eT, ef] = (0, c.useState)(!1),
        [eI, eA] = (0, c.useState)(null),
        eC = (0, c.useRef)(null),
        eh = (0, c.useRef)(0),
        ev = (0, c.useRef)(!1),
        eO = ed && "fade_before_navigation" === ec && !ei && eT
      ;(ee[0] !== el || ee[1] !== en
        ? ((t = () => {
            for (let e of A) {
              let t = new window.Image()
              ;((t.src = `${el}/${en ? e.darkImageSrc : e.imageSrc}`), t.decode?.().catch(v))
            }
          }),
          (n = [el, en]),
          (ee[0] = el),
          (ee[1] = en),
          (ee[2] = t),
          (ee[3] = n))
        : ((t = ee[2]), (n = ee[3])),
        (0, c.useEffect)(t, n),
        ee[4] !== ed
          ? ((r = () => {
              ed || (ev.current = !1)
            }),
            (s = [ed]),
            (ee[4] = ed),
            (ee[5] = r),
            (ee[6] = s))
          : ((r = ee[5]), (s = ee[6])),
        (0, c.useEffect)(r, s),
        ee[7] !== eO || ee[8] !== es
          ? ((u = () => {
              if (!eO) return
              let e = window.setTimeout(() => es?.(), 200)
              return () => window.clearTimeout(e)
            }),
            (_ = [eO, es]),
            (ee[7] = eO),
            (ee[8] = es),
            (ee[9] = u),
            (ee[10] = _))
          : ((u = ee[9]), (_ = ee[10])),
        (0, c.useEffect)(u, _),
        ee[11] !== ep || ee[12] !== ed || ee[13] !== ec || ee[14] !== eE || ee[15] !== es || ee[16] !== ei
          ? ((p = () => {
              let e = () => {
                if (!ev.current) {
                  if (((ev.current = !0), "fade_before_navigation" === ec && !ei)) {
                    let e = eC.current
                    ;(eA(eE && null != e && performance.now() - e < 560 ? eh.current : ep), ef(!0))
                    return
                  }
                  es?.()
                }
              }
              if (ei) {
                ;((eC.current = null), ed && e())
                return
              }
              if (ed) return void e()
              let t = performance.now(),
                n = eC.current ?? t
              eC.current = n
              let a = Math.max(0, 3e3 - (t - n)),
                i = window.setTimeout(() => {
                  ;((eh.current = ep), (eC.current = performance.now()), eg(!0), em(h))
                }, a)
              return () => window.clearTimeout(i)
            }),
            (m = [ep, ed, ec, eE, es, ei]),
            (ee[11] = ep),
            (ee[12] = ed),
            (ee[13] = ec),
            (ee[14] = eE),
            (ee[15] = es),
            (ee[16] = ei),
            (ee[17] = p),
            (ee[18] = m))
          : ((p = ee[17]), (m = ee[18])),
        (0, c.useLayoutEffect)(p, m))
      let eN = A[ei ? 0 : eO ? (eI ?? ep) : ep],
        ey = !ei && eE && !eO,
        eP = `${el}/${en ? eN.darkImageSrc : eN.imageSrc}`,
        eS = "files" === eN.id && !en,
        ew = eS
          ? "absolute inset-x-[-4%] top-[-6%] h-[340px] rounded-full blur-[52px] bg-[radial-gradient(ellipse_at_center,rgba(195,208,255,0.58)_0%,rgba(225,203,245,0.38)_36%,rgba(255,216,200,0.35)_64%,transparent_88%)]"
          : "absolute inset-x-[6%] top-[-4%] h-[320px] rounded-full blur-[46px] " + eN.glowClassName
      ee[19] !== ei
        ? ((E = ei
            ? { duration: 0 }
            : {
                delay: 0.03,
                opacity: { duration: 0.56, ease: f },
                filter: { duration: 0.56, ease: f },
                scale: { duration: 0.56, ease: T },
                y: { duration: 0.56, ease: T },
              }),
          (ee[19] = ei),
          (ee[20] = E))
        : (E = ee[20])
      let eb = E
      ee[21] !== ei
        ? ((g = (e) => (ei ? { duration: 0 } : { delay: e / 1e3, duration: 0.44, ease: f })),
          (ee[21] = ei),
          (ee[22] = g))
        : (g = ee[22])
      let eR = g
      ee[23] !== eu ? ((C = eu.formatMessage(I.status)), (ee[23] = eu), (ee[24] = C)) : (C = ee[24])
      let ex =
        "flex h-[min(520px,calc(100dvh-16px))] min-h-0 w-full max-w-[520px] flex-col items-center justify-center px-4 py-6 text-center max-sm:h-[min(440px,calc(100dvh-16px))]" +
        (eO ? " not-motion-reduce:transition-opacity not-motion-reduce:ease-out" : "")
      ee[25] !== eO
        ? ((O = eO ? { opacity: 0, transitionDuration: "200ms" } : void 0), (ee[25] = eO), (ee[26] = O))
        : (O = ee[26])
      let ek = eN.id,
        eM = "pricing-checkout-loading-slide-" + eN.id,
        eD = ew + " max-sm:h-[280px] max-sm:blur-[40px]"
      ;(ee[27] !== ey ? ((N = !!ey && { opacity: 0, scale: 0.9, y: 6 }), (ee[27] = ey), (ee[28] = N)) : (N = ee[28]),
        ee[29] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = { opacity: 0.86, scale: 1, y: 0 }),
            (P = { opacity: 0, scale: 0.94, y: -6 }),
            (ee[29] = y),
            (ee[30] = P))
          : ((y = ee[29]), (P = ee[30])),
        ee[31] !== ei
          ? ((S = ei ? { duration: 0 } : { duration: 0.56, ease: f }), (ee[31] = ei), (ee[32] = S))
          : (S = ee[32]),
        ee[33] !== eD || ee[34] !== N || ee[35] !== S
          ? ((w = (0, a.jsx)(d.P.div, {
              "aria-hidden": "true",
              className: eD,
              initial: N,
              animate: y,
              exit: P,
              transition: S,
              "data-testid": "pricing-checkout-loading-glow",
            })),
            (ee[33] = eD),
            (ee[34] = N),
            (ee[35] = S),
            (ee[36] = w))
          : (w = ee[36]))
      let eL = "relative h-full w-full" + (eS ? " mix-blend-multiply" : "")
      ;(ee[37] !== e_ || ee[38] !== ey
        ? ((b = !!ey && { filter: "blur(4px)", opacity: 0, scale: e_ - 0.08, y: 8 }),
          (ee[37] = e_),
          (ee[38] = ey),
          (ee[39] = b))
        : (b = ee[39]),
        ee[40] !== e_
          ? ((R = { filter: "blur(0px)", opacity: 1, scale: e_, y: 0 }), (ee[40] = e_), (ee[41] = R))
          : (R = ee[41]))
      let eK = e_ - 0.1
      ;(ee[42] !== eK
        ? ((x = { filter: "blur(4px)", opacity: 0, scale: eK, y: -8 }), (ee[42] = eK), (ee[43] = x))
        : (x = ee[43]),
        ee[44] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = { willChange: "filter, opacity, transform" }), (ee[44] = k))
          : (k = ee[44]))
      let eW = eS ? 1932 : 1e3,
        ej = eS ? 1388 : 740
      return (
        ee[45] !== eP || ee[46] !== eW || ee[47] !== ej
          ? ((M = (0, a.jsx)("img", {
              alt: "",
              "aria-hidden": "true",
              src: eP,
              width: eW,
              height: ej,
              decoding: "async",
              loading: "eager",
              fetchPriority: "high",
              className: "h-full w-full object-contain",
            })),
            (ee[45] = eP),
            (ee[46] = eW),
            (ee[47] = ej),
            (ee[48] = M))
          : (M = ee[48]),
        ee[49] !== eL || ee[50] !== b || ee[51] !== R || ee[52] !== x || ee[53] !== M || ee[54] !== eb
          ? ((D = (0, a.jsx)(d.P.div, {
              className: eL,
              initial: b,
              animate: R,
              exit: x,
              transition: eb,
              style: k,
              "data-testid": "pricing-checkout-loading-visual",
              children: M,
            })),
            (ee[49] = eL),
            (ee[50] = b),
            (ee[51] = R),
            (ee[52] = x),
            (ee[53] = M),
            (ee[54] = eb),
            (ee[55] = D))
          : (D = ee[55]),
        ee[56] !== w || ee[57] !== D
          ? ((L = (0, a.jsxs)("div", {
              className:
                "relative flex h-[310px] min-h-0 w-full shrink items-center justify-center overflow-visible max-sm:h-[250px]",
              children: [w, D],
            })),
            (ee[56] = w),
            (ee[57] = D),
            (ee[58] = L))
          : (L = ee[58]),
        ee[59] !== ey ? ((K = !!ey && { opacity: 0, y: 8 }), (ee[59] = ey), (ee[60] = K)) : (K = ee[60]),
        ee[61] === Symbol.for("react.memo_cache_sentinel")
          ? ((W = { opacity: 1, y: 0 }), (j = { opacity: 0, y: -8 }), (ee[61] = W), (ee[62] = j))
          : ((W = ee[61]), (j = ee[62])),
        ee[63] !== eR ? ((H = eR(70)), (ee[63] = eR), (ee[64] = H)) : (H = ee[64]),
        ee[65] === Symbol.for("react.memo_cache_sentinel")
          ? ((G = { willChange: "opacity, transform" }), (ee[65] = G))
          : (G = ee[65]),
        ee[66] !== eu || ee[67] !== eN.title
          ? ((V = eu.formatMessage(eN.title)), (ee[66] = eu), (ee[67] = eN.title), (ee[68] = V))
          : (V = ee[68]),
        ee[69] !== K || ee[70] !== H || ee[71] !== V
          ? ((Y = (0, a.jsx)(d.P.h2, {
              className:
                "max-w-[400px] text-[28px] leading-[1.08] font-semibold tracking-[-0.02em] text-token-text-primary max-sm:text-[24px]",
              initial: K,
              animate: W,
              exit: j,
              transition: H,
              style: G,
              "data-testid": "pricing-checkout-loading-title",
              children: V,
            })),
            (ee[69] = K),
            (ee[70] = H),
            (ee[71] = V),
            (ee[72] = Y))
          : (Y = ee[72]),
        ee[73] !== ey ? ((U = !!ey && { opacity: 0, y: 8 }), (ee[73] = ey), (ee[74] = U)) : (U = ee[74]),
        ee[75] === Symbol.for("react.memo_cache_sentinel")
          ? ((F = { opacity: 1, y: 0 }), (B = { opacity: 0, y: -8 }), (ee[75] = F), (ee[76] = B))
          : ((F = ee[75]), (B = ee[76])),
        ee[77] !== eR ? (($ = eR(105)), (ee[77] = eR), (ee[78] = $)) : ($ = ee[78]),
        ee[79] === Symbol.for("react.memo_cache_sentinel")
          ? ((z = { willChange: "opacity, transform" }), (ee[79] = z))
          : (z = ee[79]),
        ee[80] !== eu || ee[81] !== eN.subtitle
          ? ((q = eu.formatMessage(eN.subtitle)), (ee[80] = eu), (ee[81] = eN.subtitle), (ee[82] = q))
          : (q = ee[82]),
        ee[83] !== U || ee[84] !== $ || ee[85] !== q
          ? ((Z = (0, a.jsx)(d.P.p, {
              className: "mt-3 text-base leading-6 text-token-text-secondary max-sm:text-sm",
              initial: U,
              animate: F,
              exit: B,
              transition: $,
              style: z,
              "data-testid": "pricing-checkout-loading-subtitle",
              children: q,
            })),
            (ee[83] = U),
            (ee[84] = $),
            (ee[85] = q),
            (ee[86] = Z))
          : (Z = ee[86]),
        ee[87] !== Y || ee[88] !== Z
          ? ((Q = (0, a.jsxs)("div", {
              className:
                "mx-auto mt-12 flex min-h-[120px] max-w-[440px] shrink-0 flex-col items-center px-2 pt-3 max-sm:mt-8",
              children: [Y, Z],
            })),
            (ee[87] = Y),
            (ee[88] = Z),
            (ee[89] = Q))
          : (Q = ee[89]),
        ee[90] !== ey || ee[91] !== eM || ee[92] !== L || ee[93] !== Q || ee[94] !== eN.id
          ? ((J = (0, a.jsx)("div", {
              "aria-hidden": "true",
              className: "relative h-[480px] min-h-0 w-full shrink max-sm:h-[390px]",
              children: (0, a.jsx)(l.N, {
                initial: !1,
                mode: "sync",
                children: (0, a.jsxs)(
                  d.P.section,
                  {
                    "data-testid": eM,
                    "data-active": "true",
                    "data-scene-entry-animated": ey,
                    className: "pointer-events-none absolute inset-0 flex flex-col items-center",
                    children: [L, Q],
                  },
                  ek,
                ),
              }),
            })),
            (ee[90] = ey),
            (ee[91] = eM),
            (ee[92] = L),
            (ee[93] = Q),
            (ee[94] = eN.id),
            (ee[95] = J))
          : (J = ee[95]),
        ee[96] !== C || ee[97] !== ex || ee[98] !== O || ee[99] !== J
          ? ((X = (0, a.jsx)("div", {
              role: "status",
              "aria-label": C,
              "aria-live": "polite",
              "aria-atomic": "true",
              className: ex,
              style: O,
              "data-testid": "pricing-checkout-loading-animation",
              children: J,
            })),
            (ee[96] = C),
            (ee[97] = ex),
            (ee[98] = O),
            (ee[99] = J),
            (ee[100] = X))
          : (X = ee[100]),
        X
      )
    }
    function h(e) {
      return (e + 1) % A.length
    }
    function v() {}
    let O = (0, g.Y)({
        loadingPrimary: {
          id: "checkout.loading.primary",
          defaultMessage: "Getting your plan ready",
          description: "Primary loading message shown while the custom checkout experience is booting",
        },
        turboBoost: {
          id: "checkout.loading.turboBoost",
          defaultMessage: "Giving your chat a little turbo boost",
          description:
            "Loading copy telling the user that their chat experience is being improved before checkout loads.",
        },
        advancedVoice: {
          id: "checkout.loading.advancedVoice",
          defaultMessage: "Unlocking access to advanced voice",
          description:
            "Loading copy telling the user that advanced voice capabilities are being prepared while checkout loads.",
        },
        imageGenerators: {
          id: "checkout.loading.imageGenerators",
          defaultMessage: "Warming up the image generators",
          description:
            "Loading copy telling the user that image generation features are being prepared while checkout loads.",
        },
        reasoningEngines: {
          id: "checkout.loading.reasoningEngines",
          defaultMessage: "Dusting off the reasoning engines",
          description:
            "Loading copy telling the user that advanced reasoning features are being prepared while checkout loads.",
        },
        moreFiles: {
          id: "checkout.loading.moreFiles",
          defaultMessage: "Making room for even more files",
          description:
            "Loading copy telling the user that additional file capacity is being prepared while checkout loads.",
        },
        bigIdeas: {
          id: "checkout.loading.bigIdeas",
          defaultMessage: "Setting the stage for your big ideas",
          description:
            "Loading copy telling the user that the workspace is being readied for their projects while checkout loads.",
        },
        preparingTeamWorkspace: {
          id: "checkout.loading.business.preparingTeamWorkspace",
          defaultMessage: "Preparing your team workspace",
          description:
            "Business checkout loading copy shown while the workspace setup is being prepared before checkout loads.",
        },
        turningOnAdvancedModels: {
          id: "checkout.loading.business.turningOnAdvancedModels",
          defaultMessage: "Turning on advanced models",
          description:
            "Business-focused checkout loading copy describing advanced model access being enabled before checkout loads.",
        },
        loadingTeamSettings: {
          id: "checkout.loading.business.loadingTeamSettings",
          defaultMessage: "Loading team settings and shared projects",
          description:
            "Business-focused checkout loading copy describing shared workspace setup before checkout loads.",
        },
        expandingConnectors: {
          id: "checkout.loading.business.expandingConnectors",
          defaultMessage: "Expanding connectors for company knowledge",
          description:
            "Business-focused checkout loading copy describing company knowledge connectors being prepared before checkout loads.",
        },
        gettingTeamReady: {
          id: "checkout.loading.business.gettingTeamReady",
          defaultMessage: "Getting your team ready to work",
          description:
            "Business-focused checkout loading copy describing team workspace preparation before checkout loads.",
        },
      }),
      N = {
        codex: [
          "preparingTeamWorkspace",
          "turningOnAdvancedModels",
          "loadingTeamSettings",
          "expandingConnectors",
          "gettingTeamReady",
        ],
        default: ["turboBoost", "advancedVoice", "imageGenerators", "reasoningEngines", "moreFiles", "bigIdeas"],
      }
    var y = n("k6JL"),
      P = "root-BSFpJ0"
    function S() {
      let e,
        t,
        n,
        a,
        r,
        o,
        s = (0, i.c)(8),
        [l, d] = (0, c.useState)(!1),
        [u, _] = (0, c.useState)(!1),
        p = (0, c.useRef)(null)
      s[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((e = () => {
            ;(p.current?.(), (p.current = null))
          }),
          (s[0] = e))
        : (e = s[0])
      let m = e
      s[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (e) => {
            ;(d(e), e || (_(!1), m()))
          }),
          (s[1] = t))
        : (t = s[1])
      let E = t
      s[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (e) => {
            let { enabled: t, prefersReducedMotion: n, hasLoadingOverlay: a, skipLoading: i } = e
            return !t || n || !a || i
              ? Promise.resolve()
              : (m(),
                new Promise((e) => {
                  ;((p.current = e), _(!0))
                }))
          }),
          (s[2] = n))
        : (n = s[2])
      let g = n
      return (
        s[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = () => m), (r = [m]), (s[3] = a), (s[4] = r))
          : ((a = s[3]), (r = s[4])),
        (0, c.useEffect)(a, r),
        s[5] !== u || s[6] !== l
          ? ((o = { showLoading: l, exitRequested: u, setShowLoading: E, waitForExit: g, onExitReady: m }),
            (s[5] = u),
            (s[6] = l),
            (s[7] = o))
          : (o = s[7]),
        o
      )
    }
    let w = "credit_checkout_loading_label_enabled",
      b = "checkout_loading_context",
      R = (0, r.YK)({
        ready: {
          id: "CheckoutRoute.gettingCreditCheckoutReady",
          defaultMessage: "Getting checkout ready",
          description: "Loading status above a spinner while preparing a credit purchase checkout.",
        },
      })
    function x(e) {
      let t,
        n,
        r,
        s,
        l,
        d = (0, i.c)(15),
        { mode: c, logoutVariant: u } = e,
        p = void 0 === c ? "switch" : c,
        m = (0, o.A)(),
        E = k.primary
      ;("logout" === p && (E = "all" === (void 0 === u ? "single" : u) ? k.logoutAllPrimary : k.logoutPrimary),
        d[0] !== m || d[1] !== E ? ((t = m.formatMessage(E)), (d[0] = m), (d[1] = E), (d[2] = t)) : (t = d[2]))
      let g = t
      ;(d[3] !== m ? ((n = m.formatMessage(k.secondary)), (d[3] = m), (d[4] = n)) : (n = d[4]),
        d[5] !== n ? ((r = [n]), (d[5] = n), (d[6] = r)) : (r = d[6]))
      let T = `w-full justify-center text-center ${"logout" === p ? "text-token-text-primary" : ""}`,
        f = `w-full text-center ${"logout" === p ? "text-token-text-secondary" : ""}`
      return (
        d[7] !== g || d[8] !== r || d[9] !== T || d[10] !== f
          ? ((s = (0, a.jsx)(_, {
              primaryText: g,
              secondaryTexts: r,
              className: "h-full px-6 [&>div]:items-center [&>div]:text-center",
              primaryTextClassName: T,
              secondaryTextClassName: f,
              disableSecondaryAnimation: !0,
            })),
            (d[7] = g),
            (d[8] = r),
            (d[9] = T),
            (d[10] = f),
            (d[11] = s))
          : (s = d[11]),
        d[12] !== g || d[13] !== s
          ? ((l = (0, a.jsx)("div", {
              className: `${P} accountSwitchLoading-kgwcHf fixed inset-0 z-[70] bg-[var(--checkout-bg-primary)] select-none`,
              role: "status",
              "aria-label": g,
              "aria-live": "polite",
              "aria-atomic": "true",
              children: s,
            })),
            (d[12] = g),
            (d[13] = s),
            (d[14] = l))
          : (l = d[14]),
        l
      )
    }
    let k = (0, r.YK)({
      primary: {
        id: "accountSwitch.loading.primary",
        defaultMessage: "Switching accounts",
        description: "Primary loading message shown while the app is loading after switching accounts",
      },
      secondary: {
        id: "accountSwitch.loading.secondary",
        defaultMessage: "Please wait",
        description: "Secondary loading message shown while the app is loading after switching accounts",
      },
      logoutPrimary: {
        id: "accountSwitch.loading.logoutPrimary",
        defaultMessage: "Logging out of account",
        description:
          "Primary loading message shown while the app temporarily switches accounts to log out a non-current account",
      },
      logoutAllPrimary: {
        id: "accountSwitch.loading.logoutAllPrimary",
        defaultMessage: "Logging out of all accounts",
        description: "Primary loading message shown while the app is logging out all stored switched accounts",
      },
    })
    function M(e) {
      let t,
        n,
        r,
        o = (0, i.c)(8),
        { primaryText: s, secondaryText: l } = e
      return (
        o[0] !== l ? ((t = [l]), (o[0] = l), (o[1] = t)) : (t = o[1]),
        o[2] !== s || o[3] !== t
          ? ((n = (0, a.jsx)("div", {
              className: "min-h-0 flex-1 overflow-y-auto",
              children: (0, a.jsx)(_, {
                primaryText: s,
                secondaryTexts: t,
                className: "h-full px-6 [&>div]:items-center [&>div]:text-center",
                primaryTextClassName: "w-full justify-center text-center",
                secondaryTextClassName: "w-full text-center",
                disableSecondaryAnimation: !0,
              }),
            })),
            (o[2] = s),
            (o[3] = t),
            (o[4] = n))
          : (n = o[4]),
        o[5] !== s || o[6] !== n
          ? ((r = (0, a.jsx)("div", {
              className: `${P} businessWorkspaceLoading-mOZO4i fixed inset-0 z-[120] flex flex-col bg-[var(--checkout-page-background)]`,
              role: "status",
              "aria-label": s,
              "aria-live": "polite",
              "aria-atomic": "true",
              children: n,
            })),
            (o[5] = s),
            (o[6] = n),
            (o[7] = r))
          : (r = o[7]),
        r
      )
    }
    function D({ fullPageLoadingEnabled: e, skipPricingLoadingEnabled: t }) {
      return e ? "message" : t ? "spinner" : "none"
    }
    function L(e) {
      let t,
        n,
        r,
        s,
        l = (0, i.c)(11),
        { isDarkMode: d, context: c } = e,
        _ = (0, o.A)()
      l[0] !== c || l[1] !== _
        ? ((t =
            "credits" === c
              ? void 0
              : _.formatMessage({
                  id: "CheckoutRoute.loadingCheckout",
                  description: "Screen-reader status shown while the payment checkout provider is loading.",
                  defaultMessage: "Loading checkout",
                })),
          (l[0] = c),
          (l[1] = _),
          (l[2] = t))
        : (t = l[2])
      let p = null == d ? void 0 : d ? "dark" : "light"
      return (
        l[3] !== c || l[4] !== _
          ? ((n =
              "credits" === c
                ? (0, a.jsx)("span", {
                    className: `${u} text-token-text-secondary text-center text-base font-medium`,
                    children: _.formatMessage(R.ready),
                  })
                : null),
            (l[3] = c),
            (l[4] = _),
            (l[5] = n))
          : (n = l[5]),
        l[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, a.jsx)(y.S, { className: "h-6 w-6" })), (l[6] = r))
          : (r = l[6]),
        l[7] !== t || l[8] !== p || l[9] !== n
          ? ((s = (0, a.jsxs)("div", {
              "aria-label": t,
              className: `${P} providerSpinner-NUvmk8 fixed inset-0 z-[120] flex flex-col items-center justify-center gap-3 bg-[var(--checkout-bg-primary)]`,
              "data-checkout-theme": p,
              role: "status",
              children: [n, r],
            })),
            (l[7] = t),
            (l[8] = p),
            (l[9] = n),
            (l[10] = s))
          : (s = l[10]),
        s
      )
    }
    function K(e) {
      let t,
        n,
        r = (0, i.c)(7),
        { children: o, loading: s, loadingContent: l, keepMounted: d } = e,
        c = void 0 === d || d
      r[0] !== o || r[1] !== c || r[2] !== s
        ? ((t = c
            ? (0, a.jsx)("div", {
                "aria-hidden": s,
                inert: s,
                className: s ? "pointer-events-none absolute inset-0 opacity-0" : "contents",
                children: o,
              })
            : s
              ? null
              : o),
          (r[0] = o),
          (r[1] = c),
          (r[2] = s),
          (r[3] = t))
        : (t = r[3])
      let u = s ? l : null
      return (
        r[4] !== t || r[5] !== u
          ? ((n = (0, a.jsxs)(a.Fragment, { children: [t, u] })), (r[4] = t), (r[5] = u), (r[6] = n))
          : (n = r[6]),
        n
      )
    }
    function W(e) {
      let t,
        n,
        r,
        s = (0, i.c)(20),
        {
          context: l,
          valuePropMessages: d,
          animation: c,
          isDarkMode: u,
          isScreenAtLeastSm: p,
          prefersReducedMotion: m,
          assetBaseUrl: E,
          exitRequested: g,
          onExitReady: T,
        } = e,
        f = void 0 === l ? "default" : l,
        I = void 0 !== g && g,
        A = (0, o.A)()
      if ("credits" === f) {
        let e
        return (
          s[0] !== u
            ? ((e = (0, a.jsx)(L, { isDarkMode: u, context: "credits" })), (s[0] = u), (s[1] = e))
            : (e = s[1]),
          e
        )
      }
      let h = "codex" === f ? "codex" : "default"
      s[2] !== d || s[3] !== h
        ? ((t = null != d && d.length > 0 ? d : N[h].map(j)), (s[2] = d), (s[3] = h), (s[4] = t))
        : (t = s[4])
      let v = t,
        y = null == u ? void 0 : u ? "dark" : "light"
      return (
        s[5] !== c ||
        s[6] !== E ||
        s[7] !== f ||
        s[8] !== I ||
        s[9] !== A ||
        s[10] !== u ||
        s[11] !== p ||
        s[12] !== T ||
        s[13] !== m ||
        s[14] !== v
          ? ((n =
              "pricing-to-checkout" === f && c?.enabled
                ? (0, a.jsx)(C, {
                    isDarkMode: !!u,
                    isScreenAtLeastSm: p,
                    prefersReducedMotion: m,
                    assetBaseUrl: E,
                    exitRequested: I,
                    exitTiming: null == T ? "immediate" : c.exitTiming,
                    onExitReady: T,
                  })
                : (0, a.jsx)(_, {
                    primaryText: A.formatMessage(O.loadingPrimary),
                    secondaryTexts: v.map((e) => A.formatMessage(e)),
                    primaryTextClassName: "w-full sm:min-w-[360px]",
                    secondaryTextClassName: "w-full sm:min-w-[360px]",
                    rotationIntervalMs: 2600,
                  })),
            (s[5] = c),
            (s[6] = E),
            (s[7] = f),
            (s[8] = I),
            (s[9] = A),
            (s[10] = u),
            (s[11] = p),
            (s[12] = T),
            (s[13] = m),
            (s[14] = v),
            (s[15] = n))
          : (n = s[15]),
        s[16] !== f || s[17] !== y || s[18] !== n
          ? ((r = (0, a.jsx)("div", {
              className: `${P} checkoutLoading-yH_5uS fixed inset-0 z-[120] flex items-center justify-center bg-[var(--checkout-bg-primary)]`,
              "data-checkout-theme": y,
              "data-checkout-loading-context": f,
              children: n,
            })),
            (s[16] = f),
            (s[17] = y),
            (s[18] = n),
            (s[19] = r))
          : (r = s[19]),
        r
      )
    }
    function j(e) {
      return O[e]
    }
  },
  k6JL(e, t, n) {
    var a = n("alUj"),
      i = n("niyd")
    n.d(
      t,
      {},
      {
        S: function (e) {
          let t,
            n,
            r,
            o = (0, i.c)(4),
            { className: s } = e,
            l = `${void 0 === s ? "h-5 w-5" : s} motion-safe:animate-spin`
          return (
            o[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, a.jsx)("path", {
                  d: "M9.5 2.9375V5.5625M9.5 13.4375V16.0625M2.9375 9.5H5.5625M13.4375 9.5H16.0625",
                  stroke: "currentColor",
                  strokeWidth: "1.875",
                  strokeLinecap: "round",
                })),
                (n = (0, a.jsx)("path", {
                  d: "M4.86011 4.85961L6.71627 6.71577M12.2847 12.2842L14.1409 14.1404M4.86011 14.1404L6.71627 12.2842M12.2847 6.71577L14.1409 4.85961",
                  stroke: "currentColor",
                  strokeWidth: "1.875",
                  strokeLinecap: "round",
                })),
                (o[0] = t),
                (o[1] = n))
              : ((t = o[0]), (n = o[1])),
            o[2] !== l
              ? ((r = (0, a.jsxs)("svg", {
                  "aria-hidden": "true",
                  className: l,
                  width: "20",
                  height: "20",
                  viewBox: "0 0 19 19",
                  fill: "none",
                  children: [t, n],
                })),
                (o[2] = l),
                (o[3] = r))
              : (r = o[3]),
            r
          )
        },
      },
    )
  },
  E2yB(e, t, n) {
    let a =
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/
    function i(e, t) {
      return (
        t?.allowExternal === !0 ||
        (t?.allowExternal === !1 && t.verifiedDomains?.some((t) => t.toLowerCase() === e.toLowerCase()) === !0)
      )
    }
    n.d(
      t,
      {},
      {
        H8: function (e, t) {
          let n = e?.trim() ?? "",
            i = n.length > 0 && a.test(n)
          return { checkoutEmail: n, hasCheckoutEmail: i, defaultEmail: i ? "" : (t ?? "") }
        },
        Ub: i,
        WL: a,
        ob: function (e, t, n) {
          if (!e || !a.test(e) || !t || !["professional", "education", "government", "unknown"].includes(t)) return
          let r = e.slice(e.lastIndexOf("@") + 1).toLowerCase()
          return i(r, n) ? r : void 0
        },
      },
    )
  },
  LA5s(e, t, n) {
    var a = n("alUj"),
      i = n("AApV"),
      r = n("Uokk"),
      o = n("E2yB")
    n.d(
      t,
      {},
      {
        M: function ({ value: e, domain: t, isValidEmail: n = (e) => o.WL.test(e.trim()), onAccept: s, children: l }) {
          let [d, c] = (0, i.useState)(!1),
            [u, _] = (0, i.useState)(!1),
            p =
              t && d && !u && e.length > 0 && !n(e)
                ? (function (e, t) {
                    let n = e.indexOf("@"),
                      a = -1 === n ? "" : e.slice(n),
                      i = "@" + t
                    if (a.length >= i.length || !i.startsWith(a.toLowerCase())) return
                    let r = e + i.slice(a.length)
                    return o.WL.test(r) ? r : void 0
                  })(e, t)
                : void 0,
            m = null != p,
            E = (0, i.useRef)(null),
            [g, T] = (0, i.useState)(!1)
          return (
            (0, i.useLayoutEffect)(() => {
              let e = E.current
              if (!m || !e) return
              let t = () => T(e.scrollWidth > e.clientWidth)
              t()
              let n = new ResizeObserver(t)
              for (let t of (n.observe(e), e.children)) n.observe(t)
              return () => n.disconnect()
            }, [m]),
            (0, a.jsxs)("div", {
              className: "min-w-0",
              onFocus: () => c(!0),
              onBlur: () => {
                ;(c(!1), _(!1))
              },
              onCompositionStart: () => _(!0),
              onCompositionEnd: () => _(!1),
              onKeyDown: (e) => {
                !p ||
                  "Tab" !== e.key ||
                  e.defaultPrevented ||
                  e.shiftKey ||
                  e.altKey ||
                  e.ctrlKey ||
                  e.metaKey ||
                  e.nativeEvent.isComposing ||
                  s(p)
              },
              children: [
                l(
                  null == p
                    ? null
                    : (0, a.jsxs)("span", {
                        "aria-hidden": "true",
                        ref: E,
                        className: "inline-flex min-w-0 max-w-full items-center",
                        style: m && g ? { visibility: "hidden" } : void 0,
                        children: [
                          (0, a.jsx)("span", { className: "shrink-0 whitespace-nowrap", children: p.slice(e.length) }),
                          (0, a.jsx)("kbd", {
                            className: "ms-1 shrink-0 rounded border border-current px-1 font-sans text-xs leading-4",
                            children: (0, a.jsx)(r.A, {
                              id: "admin-invite.domainCompletion.key",
                              defaultMessage: "Tab",
                              description:
                                "Small keyboard key label after a suggested email domain in workspace invites. Use the local name of the Tab key.",
                            }),
                          }),
                        ],
                      }),
                ),
                null != p &&
                  (0, a.jsx)("span", {
                    className: m && g ? "mt-1 block text-xs [overflow-wrap:anywhere]" : "sr-only",
                    role: "status",
                    children: (0, a.jsx)(r.A, {
                      id: "admin-invite.domainCompletion.hint",
                      defaultMessage: "Press Tab to complete the email address with @{domain}.",
                      description:
                        "Screen reader hint while entering a workspace invitation. The domain is the part of the inviter's email after the at sign. Tab accepts the suggested address.",
                      values: { domain: t },
                    }),
                  }),
              ],
            })
          )
        },
      },
    )
  },
  yO9A(e, t, n) {
    n.d(
      t,
      {},
      {
        o: function ({
          unifiedWorkspaceName: e,
          enrollmentEnabled: t,
          workspaceDiscoverable: n,
          discoverabilityChanged: a,
        }) {
          let i = !0 === e || (null != e && t)
          return {
            useUnifiedWorkspaceName: i,
            requestBody:
              a || (i && !0 !== e)
                ? {
                    value: n,
                    public_display_name: null,
                    use_workspace_name_for_discovery: i || n,
                    unified_workspace_name: i,
                  }
                : null,
          }
        },
      },
    )
  },
  M6da(e, t, n) {
    var a,
      i,
      r,
      o,
      s,
      l,
      d,
      c,
      u,
      _ =
        (((a = {}).CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_UNSPECIFIED =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_UNSPECIFIED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_MODAL_OPEN_REQUESTED =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_MODAL_OPEN_REQUESTED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_BATCH_RESULT_OBSERVED =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_BATCH_RESULT_OBSERVED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_EMAIL_REMOVED = "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_EMAIL_REMOVED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_EMAILS_ADDED = "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_EMAILS_ADDED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_SEND_CLICKED = "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_SEND_CLICKED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_SKIP_CLICKED = "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_SKIP_CLICKED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_UPLOAD_CLICKED = "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_UPLOAD_CLICKED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_DOMAIN_MISMATCH =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_DOMAIN_MISMATCH"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_SHARED = "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_SHARED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_CREATED = "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_CREATED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_REPLACED = "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_REPLACED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_REVOKED = "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_REVOKED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_AUDIENCE_ANYONE =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_AUDIENCE_ANYONE"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_AUDIENCE_WORKSPACE_DOMAINS =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_AUDIENCE_WORKSPACE_DOMAINS"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_AUTO_APPROVAL_ENABLED =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_AUTO_APPROVAL_ENABLED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_AUTO_APPROVAL_DISABLED =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_AUTO_APPROVAL_DISABLED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_SHOWN = "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_SHOWN"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_COPY_CLICKED =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_COPY_CLICKED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_EMAIL_DOMAIN_COMPLETION_ACCEPTED =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_EMAIL_DOMAIN_COMPLETION_ACCEPTED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_OPENED = "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_OPENED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_JOIN_CLICKED =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_JOIN_CLICKED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_SEAT_REQUEST_CLICKED =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_SEAT_REQUEST_CLICKED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_JOIN_SUCCEEDED =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_JOIN_SUCCEEDED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_SEAT_REQUEST_PENDING =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_SEAT_REQUEST_PENDING"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_JOIN_SEAT_REQUIRED =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_JOIN_SEAT_REQUIRED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_JOIN_FAILED =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_JOIN_FAILED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_SEAT_REQUEST_FAILED =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_SEAT_REQUEST_FAILED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_SEAT_REQUEST_UNCONFIRMED =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_SEAT_REQUEST_UNCONFIRMED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_SEAT_REQUEST_JOINED =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_SEAT_REQUEST_JOINED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_PURCHASE_AUTHORIZATION_SUBMITTED =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_PURCHASE_AUTHORIZATION_SUBMITTED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_SUGGEST_TEAMMATES_SHOWN =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_SUGGEST_TEAMMATES_SHOWN"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_SUGGEST_TEAMMATES_CLICKED =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_SUGGEST_TEAMMATES_CLICKED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_SUGGEST_TEAMMATES_ELIGIBILITY_CHECKED =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_SUGGEST_TEAMMATES_ELIGIBILITY_CHECKED"),
        (a.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_INTERACTION =
          "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_LINK_INTERACTION"),
        (a.UNRECOGNIZED = "UNRECOGNIZED"),
        a),
      p =
        (((i = {}).CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_UNSPECIFIED =
          "CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_UNSPECIFIED"),
        (i.CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_PROFILE_MENU = "CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_PROFILE_MENU"),
        (i.CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_SIDEBAR_FOOTER = "CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_SIDEBAR_FOOTER"),
        (i.CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_SIDEBAR_TINY_BAR =
          "CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_SIDEBAR_TINY_BAR"),
        (i.CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_WORKSPACE_MEMBERS =
          "CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_WORKSPACE_MEMBERS"),
        (i.CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_ADMIN_CONSOLE_MEMBERS =
          "CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_ADMIN_CONSOLE_MEMBERS"),
        (i.CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_OWNER_ONBOARDING =
          "CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_OWNER_ONBOARDING"),
        (i.CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_SHARED_LINK = "CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_SHARED_LINK"),
        (i.CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_WORKSPACE_OWNER_HOME_TILES =
          "CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_WORKSPACE_OWNER_HOME_TILES"),
        (i.CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_WORKSPACE_OWNER_CHECKLIST =
          "CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_WORKSPACE_OWNER_CHECKLIST"),
        (i.UNRECOGNIZED = "UNRECOGNIZED"),
        i),
      m =
        (((r = {}).CHATGPT_WORKSPACE_INVITE_EMAIL_INPUT_SOURCE_UNSPECIFIED =
          "CHATGPT_WORKSPACE_INVITE_EMAIL_INPUT_SOURCE_UNSPECIFIED"),
        (r.CHATGPT_WORKSPACE_INVITE_EMAIL_INPUT_SOURCE_MANUAL = "CHATGPT_WORKSPACE_INVITE_EMAIL_INPUT_SOURCE_MANUAL"),
        (r.CHATGPT_WORKSPACE_INVITE_EMAIL_INPUT_SOURCE_BULK = "CHATGPT_WORKSPACE_INVITE_EMAIL_INPUT_SOURCE_BULK"),
        (r.UNRECOGNIZED = "UNRECOGNIZED"),
        r),
      E =
        (((o = {}).CHATGPT_WORKSPACE_INVITE_LINK_SURFACE_UNSPECIFIED =
          "CHATGPT_WORKSPACE_INVITE_LINK_SURFACE_UNSPECIFIED"),
        (o.CHATGPT_WORKSPACE_INVITE_LINK_SURFACE_ADMIN_CONSOLE = "CHATGPT_WORKSPACE_INVITE_LINK_SURFACE_ADMIN_CONSOLE"),
        (o.CHATGPT_WORKSPACE_INVITE_LINK_SURFACE_INVITE_MEMBERS =
          "CHATGPT_WORKSPACE_INVITE_LINK_SURFACE_INVITE_MEMBERS"),
        (o.CHATGPT_WORKSPACE_INVITE_LINK_SURFACE_ONBOARDING = "CHATGPT_WORKSPACE_INVITE_LINK_SURFACE_ONBOARDING"),
        (o.UNRECOGNIZED = "UNRECOGNIZED"),
        o),
      g =
        (((s = {}).CHATGPT_WORKSPACE_INVITE_LINK_SHARE_METHOD_UNSPECIFIED =
          "CHATGPT_WORKSPACE_INVITE_LINK_SHARE_METHOD_UNSPECIFIED"),
        (s.CHATGPT_WORKSPACE_INVITE_LINK_SHARE_METHOD_CLIPBOARD =
          "CHATGPT_WORKSPACE_INVITE_LINK_SHARE_METHOD_CLIPBOARD"),
        (s.CHATGPT_WORKSPACE_INVITE_LINK_SHARE_METHOD_NATIVE_SHARE =
          "CHATGPT_WORKSPACE_INVITE_LINK_SHARE_METHOD_NATIVE_SHARE"),
        (s.UNRECOGNIZED = "UNRECOGNIZED"),
        s),
      T =
        (((l = {}).CHATGPT_WORKSPACE_INVITE_FLOW_DROPOFF_TYPE_UNSPECIFIED =
          "CHATGPT_WORKSPACE_INVITE_FLOW_DROPOFF_TYPE_UNSPECIFIED"),
        (l.CHATGPT_WORKSPACE_INVITE_FLOW_DROPOFF_TYPE_CLOSE = "CHATGPT_WORKSPACE_INVITE_FLOW_DROPOFF_TYPE_CLOSE"),
        (l.CHATGPT_WORKSPACE_INVITE_FLOW_DROPOFF_TYPE_CANCEL = "CHATGPT_WORKSPACE_INVITE_FLOW_DROPOFF_TYPE_CANCEL"),
        (l.UNRECOGNIZED = "UNRECOGNIZED"),
        l),
      f =
        (((d = {}).CHATGPT_WORKSPACE_INVITE_FLOW_ACTOR_ROLE_UNSPECIFIED =
          "CHATGPT_WORKSPACE_INVITE_FLOW_ACTOR_ROLE_UNSPECIFIED"),
        (d.CHATGPT_WORKSPACE_INVITE_FLOW_ACTOR_ROLE_WORKSPACE_OWNER =
          "CHATGPT_WORKSPACE_INVITE_FLOW_ACTOR_ROLE_WORKSPACE_OWNER"),
        (d.CHATGPT_WORKSPACE_INVITE_FLOW_ACTOR_ROLE_WORKSPACE_ADMIN =
          "CHATGPT_WORKSPACE_INVITE_FLOW_ACTOR_ROLE_WORKSPACE_ADMIN"),
        (d.CHATGPT_WORKSPACE_INVITE_FLOW_ACTOR_ROLE_WORKSPACE_MEMBER =
          "CHATGPT_WORKSPACE_INVITE_FLOW_ACTOR_ROLE_WORKSPACE_MEMBER"),
        (d.CHATGPT_WORKSPACE_INVITE_FLOW_ACTOR_ROLE_WORKSPACE_ANALYTICS_VIEWER =
          "CHATGPT_WORKSPACE_INVITE_FLOW_ACTOR_ROLE_WORKSPACE_ANALYTICS_VIEWER"),
        (d.UNRECOGNIZED = "UNRECOGNIZED"),
        d),
      I =
        (((c = {}).CHATGPT_WORKSPACE_INVITE_REMINDER_SOURCE_UNSPECIFIED =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_SOURCE_UNSPECIFIED"),
        (c.CHATGPT_WORKSPACE_INVITE_REMINDER_SOURCE_PROFILE = "CHATGPT_WORKSPACE_INVITE_REMINDER_SOURCE_PROFILE"),
        (c.CHATGPT_WORKSPACE_INVITE_REMINDER_SOURCE_DISCOVERY = "CHATGPT_WORKSPACE_INVITE_REMINDER_SOURCE_DISCOVERY"),
        (c.CHATGPT_WORKSPACE_INVITE_REMINDER_SOURCE_EMAIL_INVITE =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_SOURCE_EMAIL_INVITE"),
        (c.CHATGPT_WORKSPACE_INVITE_REMINDER_SOURCE_SHARED_INVITE =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_SOURCE_SHARED_INVITE"),
        (c.CHATGPT_WORKSPACE_INVITE_REMINDER_SOURCE_VISITOR = "CHATGPT_WORKSPACE_INVITE_REMINDER_SOURCE_VISITOR"),
        (c.UNRECOGNIZED = "UNRECOGNIZED"),
        c),
      A =
        (((u = {}).CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_UNSPECIFIED =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_UNSPECIFIED"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_COPIED =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_COPIED"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_COPY_FAILED =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_COPY_FAILED"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_OPENED_SIGNED_OUT =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_OPENED_SIGNED_OUT"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_OPENED_SAME_WORKSPACE =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_OPENED_SAME_WORKSPACE"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_OPENED_OTHER_WORKSPACE =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_OPENED_OTHER_WORKSPACE"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_UNAVAILABLE =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_UNAVAILABLE"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_REVIEW_SHOWN =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_REVIEW_SHOWN"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_PAID_REVIEW_SHOWN =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_PAID_REVIEW_SHOWN"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_APPROVE_CLICKED =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_APPROVE_CLICKED"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_CONFIRM_PURCHASE_CLICKED =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_CONFIRM_PURCHASE_CLICKED"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_APPROVED_EXISTING_SEAT =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_APPROVED_EXISTING_SEAT"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_APPROVED_PURCHASED_SEAT =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_APPROVED_PURCHASED_SEAT"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_PENDING_FULFILLMENT =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_PENDING_FULFILLMENT"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_PAYMENT_FAILED =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_PAYMENT_FAILED"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_DISCOVERY_REDIRECTED =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_DISCOVERY_REDIRECTED"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_OPENED_BY_OWNER =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_OPENED_BY_OWNER"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_OPENED_BY_NON_OWNER_MEMBER =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_OPENED_BY_NON_OWNER_MEMBER"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_WORKSPACE_NOT_LISTED =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_WORKSPACE_NOT_LISTED"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_VISITOR_REQUEST_CONFIRMED =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_VISITOR_REQUEST_CONFIRMED"),
        (u.CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_VISITOR_JOIN_CONFIRMED =
          "CHATGPT_WORKSPACE_INVITE_REMINDER_ACTION_TYPE_VISITOR_JOIN_CONFIRMED"),
        (u.UNRECOGNIZED = "UNRECOGNIZED"),
        u)
    n.d(
      t,
      {},
      {
        CZ: p,
        KO: { $type: "protobuf_analytics_events.v1.ChatgptWorkspaceInviteReminderAction" },
        LY: { $type: "protobuf_analytics_events.v1.ChatgptWorkspaceInviteFlowDroppedOff" },
        Nx: E,
        Pe: I,
        TC: { $type: "protobuf_analytics_events.v1.ChatgptWorkspaceInviteAbandonedWithPaidSeat" },
        UG: g,
        dm: m,
        kR: A,
        m7: T,
        md: _,
        p4: f,
        we: { $type: "protobuf_analytics_events.v1.ChatgptWorkspaceInviteAction" },
      },
    )
  },
  W2xS(e, t, n) {
    n.d(
      t,
      {},
      {
        B: function (e) {
          if (!e.startsWith("---\n")) return e
          let t = e.indexOf("\n---", 4)
          if (-1 === t) return e
          let n = e.slice(t + 4)
          return n.startsWith("\n") ? n.slice(1) : n
        },
        v: function (e) {
          return e.find((e) => "SKILL.md" === e) ?? [...e].sort().find((e) => e.endsWith("/SKILL.md"))
        },
      },
    )
  },
  iX0B(e, t, n) {
    var a = n("alUj")
    n.d(
      t,
      {},
      {
        v: (e) =>
          (0, a.jsx)("svg", {
            width: "1em",
            height: "1em",
            viewBox: "0 0 24 24",
            fill: "currentColor",
            ...e,
            children: (0, a.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M10.875 4.5C7.35418 4.5 4.5 7.35418 4.5 10.875C4.5 14.3958 7.35418 17.25 10.875 17.25C14.3958 17.25 17.25 14.3958 17.25 10.875C17.25 7.35418 14.3958 4.5 10.875 4.5ZM2.5 10.875C2.5 6.24962 6.24962 2.5 10.875 2.5C15.5004 2.5 19.25 6.24962 19.25 10.875C19.25 12.8273 18.582 14.6236 17.462 16.0478L21.2071 19.7929C21.5976 20.1834 21.5976 20.8166 21.2071 21.2071C20.8166 21.5976 20.1834 21.5976 19.7929 21.2071L16.0478 17.462C14.6236 18.582 12.8273 19.25 10.875 19.25C6.24962 19.25 2.5 15.5004 2.5 10.875Z",
              fill: "currentColor",
            }),
          }),
      },
    )
  },
  ArVo(e, t, n) {
    n.d(t, { p: () => s })
    var a = n("alUj"),
      i = n("on57"),
      r = n("AApV"),
      o = n("UIGa")
    let s = (e) => {
      let t = (0, r.useRef)(null),
        n = (0, r.useId)(),
        s = `search-ui-input-${n}`,
        {
          id: l,
          name: d,
          type: c = "text",
          variant: u = "outline",
          size: _ = "md",
          gutterSize: p,
          className: m,
          autoComplete: E,
          disabled: g = !1,
          readOnly: T = !1,
          invalid: f = !1,
          allowAutofillExtensions: I = "password" === c || !!d || (!!E && "off" !== E),
          onFocus: A,
          onBlur: C,
          onAnimationStart: h,
          onAutofill: v,
          autoSelect: O,
          startAdornment: N,
          endAdornment: y,
          inputClassName: P,
          pill: S = !1,
          opticallyAlign: w,
          ref: b,
          __isWidget: R,
          ...x
        } = e,
        [k, M] = (0, r.useState)(!1)
      return (
        (0, r.useEffect)(() => {
          O && t.current?.select()
        }, [O]),
        (0, a.jsxs)("div", {
          className: (0, i.A)("Container-fTF7Ag", m),
          "data-w-component": R ? "input" : "",
          "data-variant": u,
          "data-size": _,
          "data-gutter-size": p,
          "data-focused": k,
          "data-disabled": g ? "" : void 0,
          "data-readonly": T ? "" : void 0,
          "data-invalid": f ? "" : void 0,
          "data-pill": S ? "" : void 0,
          "data-optically-align": w,
          "data-has-start-adornment": N ? "" : void 0,
          "data-has-end-adornment": y ? "" : void 0,
          onMouseDown: (e) => {
            let n = t.current
            if (
              !e.target ||
              !(e.target instanceof Element) ||
              !n ||
              n.contains(e.target) ||
              e.target.closest("button, [type='button'], [role='button'], [role='menuitem']")
            )
              return
            ;(e.preventDefault(), document.activeElement !== n && n.focus())
            let { left: a, top: i } = n.getBoundingClientRect(),
              { clientX: r, clientY: o } = e,
              s = o < i || r < a
            if (1 === e.detail)
              if (s) n.setSelectionRange(0, 0)
              else {
                let e = n.value.length
                n.setSelectionRange(e, e)
              }
            else if (2 === e.detail) {
              let e = n.value.match(/\w+|[^\w\s]/g) || [],
                t = s ? e.at(0) : e.at(-1)
              if (t) {
                let e = s ? n.value.indexOf(t) : n.value.lastIndexOf(t)
                n.setSelectionRange(e, e + t.length)
              }
            } else n.select()
          },
          children: [
            N,
            (0, a.jsx)("input", {
              ...x,
              ref: (0, o.P)([b, t]),
              id: l || (I ? void 0 : s),
              className: (0, i.A)("Input-tCEPwu", P),
              type: c,
              name: d,
              autoComplete: E,
              readOnly: T,
              disabled: g,
              onFocus: (e) => {
                ;(M(!0), A?.(e))
              },
              onBlur: (e) => {
                ;(M(!1), C?.(e))
              },
              onAnimationStart: (e) => {
                ;(h?.(e), "native-autofill-in" === e.animationName && v?.())
              },
              "data-lpignore": !I || void 0,
              "data-1p-ignore": !I || void 0,
            }),
            y,
          ],
        })
      )
    }
  },
  y3Fg(e, t, n) {
    n.d(t, { G: () => E, U: () => g })
    var a = n("alUj"),
      i = n("on57"),
      r = n("JIN0"),
      o = n("AApV"),
      s = n("lNf7"),
      l = n("aRCa")
    let d = (e) =>
        (0, a.jsxs)("svg", {
          width: "1em",
          height: "1em",
          viewBox: "0 0 24 24",
          fill: "currentColor",
          ...e,
          children: [
            (0, a.jsx)("path", {
              d: "M13 12a1 1 0 1 0-2 0v4a1 1 0 1 0 2 0v-4Zm-1-2.5A1.25 1.25 0 1 0 12 7a1.25 1.25 0 0 0 0 2.5Z",
            }),
            (0, a.jsx)("path", {
              fillRule: "evenodd",
              d: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2ZM4 12a8 8 0 1 1 16 0 8 8 0 0 1-16 0Z",
              clipRule: "evenodd",
            }),
          ],
        }),
      c = ({ width: e, height: t, animate: n = !0, animation: r = "shimmer", className: o, style: s, ...l }) =>
        (0, a.jsx)("span", {
          ...l,
          "aria-hidden": "true",
          className: (0, i.A)("ShimmerBlock-HV5CoD", o),
          "data-animate": n ? "" : void 0,
          "data-animation": r,
          style: { width: e, height: t, ...s },
        })
    var u = n("JyQW"),
      _ = n("b3h3"),
      p = n("hokd")
    let m = ({ label: e }) => (0, a.jsx)(a.Fragment, { children: e })
    function E({ children: e }) {
      return (0, a.jsx)("div", {
        "data-select-footer": "",
        onKeyDown: (e) => {
          "Escape" !== e.key && "Tab" !== e.key && e.stopPropagation()
        },
        children: e,
      })
    }
    function g({
      options: e,
      state: t,
      value: n,
      searchTerm: r,
      emptyMessage: o = "No results found.",
      searchable: s,
      pagination: l,
      className: d,
      optionClassName: c,
      OptionView: u = m,
      optionIndicatorPosition: E = "start",
      onSelect: T,
    }) {
      let { listId: I, listRef: h, activeDescendant: v } = t,
        O = Array.isArray(n),
        y = {
          state: t,
          optionIndicatorPosition: E,
          optionClassName: c,
          OptionView: u,
          isSelected: (e) => (O ? n.includes(e.value) : e.value === ("" === n ? "" : t.valueAtOpen.current)),
          onSelect: T,
        },
        P = e.reduce((e, t) => e + ("options" in t ? t.options.length : 1), 0),
        S = l && "manual" !== l.mode && (l.hasNextPage || l.isFetching) ? l : void 0
      if (!e.length && !S)
        return (0, a.jsx)("div", {
          id: I,
          ref: h,
          tabIndex: -1,
          role: "listbox",
          "aria-multiselectable": O || void 0,
          children: (0, a.jsx)("div", {
            className: p.A.SearchEmpty,
            "data-text-only": "string" == typeof o ? "" : void 0,
            role: "status",
            children: o,
          }),
        })
      let w = (0, _.wr)(e),
        b = null == l && !w && e.length > 300,
        R = w
          ? e.map((e) => (0, a.jsx)(A, { group: e, rowProps: y, searchTerm: r, pagination: l }, e.label))
          : e.slice(0, null == l ? 300 : void 0).map((e) => (0, a.jsx)(N, { option: e, ...y }, e.value))
      return (0, a.jsxs)("div", {
        id: I,
        className: (0, i.A)(p.A.OptionsList, d),
        ref: h,
        role: "listbox",
        tabIndex: s ? -1 : 0,
        "aria-activedescendant": v,
        "aria-busy": S?.isFetching,
        "aria-multiselectable": O || void 0,
        children: [
          R,
          b && (0, a.jsx)(C, { numHidden: e.length - 300, optionIndicatorPosition: E }),
          S && (0, a.jsx)(f, { pagination: S, optionIndicatorPosition: E }, P),
        ],
      })
    }
    function T(e) {
      let t = e?.previousElementSibling
      for (; t && !t.hasAttribute("data-option-id");) t = t.previousElementSibling
      if (!e || !t) return
      let n = new ResizeObserver(([t]) => {
        let n = t?.borderBoxSize[0]?.blockSize
        null != n && e.style.setProperty("--select-option-height", `${n}px`)
      })
      return (n.observe(t, { box: "border-box" }), () => n.disconnect())
    }
    let f = ({ pagination: e, optionIndicatorPosition: t }) => {
        let n = (0, s.K)(e.onLoadMore),
          i = (0, o.useCallback)(
            (e) => {
              if (null == e) return
              let t = !0,
                a = new IntersectionObserver(
                  (e) => {
                    t && e.some((e) => e.isIntersecting) && ((t = !1), a.disconnect(), n())
                  },
                  { root: e.parentElement },
                )
              return (
                a.observe(e),
                () => {
                  ;((t = !1), a.disconnect())
                }
              )
            },
            [n],
          ),
          l = (0, r.s)(T, e.isFetching ? void 0 : i)
        return (0, a.jsx)("div", {
          "aria-hidden": !0,
          ref: l,
          children: ["48%", "34%", "42%"].map((n, i) =>
            (0, a.jsx)(
              "div",
              {
                className: p.A.PaginationSkeleton,
                children: (0, a.jsxs)("div", {
                  className: p.A.OptionInner,
                  children: [
                    "start" === t && (0, a.jsx)(v, { position: "start" }),
                    (0, a.jsx)(c, {
                      width: n,
                      height: "calc(var(--spacing) * 3)",
                      animate: e.isFetching,
                      style: { animationDelay: `${-(120 * i)}ms` },
                    }),
                  ],
                }),
              },
              n,
            ),
          ),
        })
      },
      I = { limit: 100, label: "Show all" }
    function A({ group: { label: e, options: t, optionsLimit: n = I }, rowProps: i, searchTerm: r, pagination: s }) {
      let l = (0, o.useId)(),
        { optionIndicatorPosition: d, state: c } = i,
        { setHighlightedValue: u } = c,
        [_, m] = (0, o.useState)(!1),
        E = null == s && n.limit < t.length && !r && !_,
        g = null == s && 300 < t.length && !E,
        T = t
      return (
        E ? (T = t.slice(0, n.limit)) : g && (T = t.slice(0, 300)),
        (0, a.jsxs)(a.Fragment, {
          children: [
            (0, a.jsxs)("div", {
              className: p.A.OptionGroupHeading,
              children: [
                "start" === d && (0, a.jsx)(v, { position: d }),
                e,
                "end" === d && (0, a.jsx)(v, { position: d }),
              ],
            }),
            T.map((e) => (0, a.jsx)(N, { option: e, ...i }, e.value)),
            E &&
              (0, a.jsx)(h, {
                value: `group-limit-${l}`,
                label: n.label,
                onPointerUp: () => {
                  ;(m(!0), u(t[n.limit]?.value ?? ""))
                },
                state: c,
                optionIndicatorPosition: d,
              }),
            g && (0, a.jsx)(C, { numHidden: t.length - 300, optionIndicatorPosition: d }),
          ],
        })
      )
    }
    let C = ({ numHidden: e, optionIndicatorPosition: t }) =>
        (0, a.jsxs)("div", {
          className: p.A.OptionHardLimitHeading,
          children: [
            "start" === t && (0, a.jsx)(v, { position: t }),
            `\u{2026}and ${e.toLocaleString()} more options. Use search to refine results further.`,
            "end" === t && (0, a.jsx)(v, { position: t }),
          ],
        }),
      h = ({ value: e, label: t, onPointerUp: n, state: r, optionIndicatorPosition: o }) => {
        let { listId: s, highlightedValue: l, setHighlightedValue: d } = r,
          c = e === l
        return (0, a.jsx)("div", {
          className: (0, i.A)(p.A.Option, p.A.OptionsLimit),
          id: (0, _.zi)(s, e),
          "data-option-id": e,
          "data-highlight": c ? "" : void 0,
          role: "option",
          "aria-selected": !1,
          onPointerUp: n,
          onPointerMove: () => {
            c || d(e)
          },
          onPointerLeave: () => {
            d((t) => (t !== e ? t : ""))
          },
          children: (0, a.jsxs)("div", {
            className: (0, i.A)(p.A.PressableInner, p.A.OptionInner),
            children: [
              "start" === o && (0, a.jsx)(v, { position: o }),
              t,
              "end" === o && (0, a.jsx)(v, { position: o }),
            ],
          }),
        })
      },
      v = ({ children: e, indicator: t = !1, position: n }) =>
        (0, a.jsx)("div", {
          className: p.A.OptionIndicatorSlot,
          "data-option-indicator-position": n,
          "data-select-option-indicator": t ? "" : void 0,
          children: e,
        }),
      O = ({ isSelected: e, position: t }) =>
        (0, a.jsx)(v, { indicator: !0, position: t, children: e && (0, a.jsx)(l.J, { className: p.A.OptionCheck }) })
    function N({
      option: e,
      state: t,
      optionClassName: n,
      OptionView: r,
      isSelected: o,
      optionIndicatorPosition: s,
      onSelect: l,
    }) {
      let { listId: c, highlightedValue: m, setHighlightedValue: E } = t,
        { value: g, disabled: T, tooltip: f } = e,
        I = o(e),
        A = g === m
      return (0, a.jsx)("div", {
        className: (0, i.A)(p.A.Option, n),
        id: (0, _.zi)(c, g),
        "data-highlight": A ? "" : void 0,
        role: "option",
        "aria-selected": I,
        "data-selected": I ? "" : void 0,
        "data-option-id": g,
        onPointerUp: T ? void 0 : () => l(e, I),
        onPointerMove: T
          ? void 0
          : () => {
              A || E(g)
            },
        onPointerLeave: T
          ? void 0
          : () => {
              E((e) => (e !== g ? e : ""))
            },
        "aria-disabled": T,
        "data-disabled": T ? "" : void 0,
        children: (0, a.jsxs)("div", {
          className: p.A.PressableInner,
          children: [
            (0, a.jsxs)("div", {
              className: p.A.OptionInner,
              children: [
                "start" === s && (0, a.jsx)(O, { isSelected: I, position: s }),
                (0, a.jsx)(r, { ...e }),
                f &&
                  (0, a.jsx)(u.m, {
                    content: f.content,
                    maxWidth: f.maxWidth,
                    side: "right",
                    children: (0, a.jsx)(d, {}),
                  }),
                "end" === s && (0, a.jsx)(O, { isSelected: I, position: s }),
              ],
            }),
            e.description &&
              (0, a.jsxs)("div", {
                className: p.A.OptionInner,
                children: [
                  "start" === s && (0, a.jsx)(v, { position: s }),
                  e.description,
                  "end" === s && (0, a.jsx)(v, { position: s }),
                ],
              }),
          ],
        }),
      })
    }
  },
  b3h3(e, t, n) {
    let a = (e) => "options" in e,
      i = (e) => !!e[0] && a(e[0]),
      r = (e, t) => {
        let n
        for (let i of e)
          if (a(i)) {
            let e = i.options.find((e) => e.value === t)
            if (e) {
              n = e
              break
            }
          } else if (i.value === t) {
            n = i
            break
          }
        return n
      }
    n.d(
      t,
      {},
      {
        Cd: (e) => {
          let t
          if (e.length) {
            for (let n of e)
              if (a(n)) {
                let e = n.options.find((e) => !e.disabled)
                if (e) {
                  t = e
                  break
                }
              } else if (!n.disabled) {
                t = n
                break
              }
            return t
          }
        },
        Lf: function (e, t) {
          return t ?? (i(e) ? e.reduce((e, t) => e + t.options.length, 0) : e.length) > 15
        },
        Np: function (e) {
          return e.length > 1 ? `${e.length} selected` : e[0]?.label
        },
        V$: (e, t) => e.label.toLowerCase().includes(t),
        eU: r,
        er: (e) => /^[a-zA-Z0-9]$/.test(e),
        ez: () => {
          let e,
            t = ""
          return (n) => {
            let a = n.toLowerCase()
            return (
              (t += a),
              e && clearTimeout(e),
              (e = setTimeout(() => {
                t = ""
              }, 500)),
              a.repeat(t.length) === t ? a : t
            )
          }
        },
        f2: (e, t, n) => {
          let a = t.trim().toLocaleLowerCase()
          if (!a) return e
          let r = (e) => n(e, a)
          return i(e)
            ? e.reduce((e, t) => {
                let n = t.options.filter(r)
                return (n.length && e.push({ ...t, options: n }), e)
              }, [])
            : e.reduce((e, t) => (r(t) && e.push(t), e), [])
        },
        op: function (e) {
          let { options: t, multiple: n, value: i } = e
          if (!n) {
            let e = r(t, i)
            return e ? [e] : []
          }
          if (e.selectedOptions) return e.selectedOptions
          let o = [],
            s = new Set(i)
          for (let e of t)
            if (a(e)) {
              let t = e.options.filter((e) => s.has(e.value))
              o = o.concat(t)
            } else s.has(e.value) && o.push(e)
          return o
        },
        rO: function (e, t, n) {
          return t.value ? (n ? e.filter((e) => e.value !== t.value) : e.concat(t)) : []
        },
        tE: (e, t, n) => {
          let i, r
          if (!e.length) return
          let o = !n,
            s = ({ disabled: e, label: a, value: i }) =>
              i === n ? ((o = !0), !1) : !e && a.toLowerCase().startsWith(t)
          for (let t of e)
            if (a(t)) {
              for (let e of t.options)
                if (s(e))
                  if (o) {
                    r = e
                    break
                  } else i = i || e
            } else if (s(t))
              if (o) {
                r = t
                break
              } else i = i || t
          return r || i
        },
        vO: a,
        wr: i,
        zi: (e, t) => `${e}-option-${encodeURIComponent(t)}`,
      },
    )
  },
  vGXl(e, t, n) {
    var a = n("AApV"),
      i = n("zZLM"),
      r = n("b3h3")
    let o = (e, t) => t.querySelector(`[data-option-id="${e}"]`),
      s = (e) => e.matches("[data-option-id]:not([data-disabled])")
    n.d(
      t,
      {},
      {
        W: function ({ options: e, searchable: t, searchValue: n, searchPredicate: i = r.V$, onSearchChange: o }) {
          let [s, l] = (0, a.useState)(""),
            d = t ? (n ?? s) : "",
            c = (0, a.useRef)(i)
          c.current = i
          let u = (0, a.useMemo)(() => (0, r.f2)(e, d, c.current), [e, d])
          return {
            searchTerm: d,
            filteredOptions: u,
            changeSearchTerm: (e) => {
              ;(l(e), o?.(e))
            },
            clearSearchTerm: () => {
              ;(l(""), d && o?.(""))
            },
          }
        },
        m: function ({ options: e, filteredOptions: t, open: n, selectedValue: l, searchTerm: d, pagination: c }) {
          let u = (0, a.useRef)(null),
            _ = (0, a.useRef)(null),
            p = `select-list-${(0, a.useId)()}`,
            m = (0, a.useRef)(l),
            E = (0, a.useMemo)(r.ez, []),
            g = (0, r.Cd)(t),
            [T, f] = (0, a.useState)(() => (0, r.eU)(t, l)?.value ?? g?.value ?? ""),
            I = (0, a.useRef)(d),
            A = (0, a.useRef)(null),
            C = c?.mode === "manual" && c.isFetching,
            h = () => {
              ;(_.current ?? u.current)?.focus({ preventScroll: !0 })
            }
          ;((0, a.useLayoutEffect)(() => {
            if (!n) return
            m.current = l
            let e = (0, r.eU)(t, l)?.value ?? g?.value ?? ""
            f(e)
            let a = (0, i.yQ)(() => {
              let t = u.current
              if (!t) return
              let n = o(e, t)
              if (n) {
                let e = t.clientHeight,
                  a = n.offsetTop,
                  i = n.offsetHeight,
                  r = t.scrollHeight - e
                t.scrollTop = Math.max(0, Math.min(a - e / 2 + i / 2, r))
              }
            })
            return (h(), a)
          }, [n]),
            (0, a.useLayoutEffect)(() => {
              n || (A.current = null)
            }, [n]),
            (0, a.useLayoutEffect)(() => {
              let e = null != c && I.current === d
              if (((I.current = d), !n || !u.current)) {
                A.current = null
                return
              }
              if (c?.mode === "manual") {
                let e = t.flatMap((e) => ("options" in e ? e.options : [e]))
                if (c.isFetching && !A.current)
                  A.current = { values: new Set(e.map((e) => e.value)), searchTerm: d, highlightedValue: T }
                else if (!c.isFetching && A.current) {
                  let t = A.current
                  A.current = null
                  let n = document.activeElement,
                    a = n === _.current || n === u.current,
                    i =
                      t.searchTerm === d && t.highlightedValue === T
                        ? e.find((e) => !e.disabled && !t.values.has(e.value))
                        : void 0
                  if (a && i) {
                    f(i.value)
                    let e = o(i.value, u.current)
                    if (e) {
                      let t = e.getBoundingClientRect(),
                        n = u.current.getBoundingClientRect()
                      t.top < n.top
                        ? (u.current.scrollTop -= n.top - t.top)
                        : t.bottom > n.bottom && (u.current.scrollTop += t.bottom - n.bottom)
                    }
                  }
                  if ((a && t.searchTerm === d && (_.current ?? u.current)?.focus({ preventScroll: !0 }), a && i))
                    return
                }
              } else A.current = null
              let a = (0, r.eU)(t, T)
              ;(e && a && !a.disabled) || (e || (u.current.scrollTop = 0), f((0, r.Cd)(t)?.value ?? ""))
            }, [t, d, null != c, C]))
          let v = T ? (0, r.zi)(p, T) : void 0
          return {
            listId: p,
            listRef: u,
            valueAtOpen: m,
            highlightedValue: T,
            setHighlightedValue: f,
            activeDescendant: v,
            focus: h,
            handleKeyDown: (t) => {
              if (t.nativeEvent.isComposing) return
              let n = t.key,
                a = T || g?.value || l,
                i = document.activeElement === _.current,
                d = u.current
              if (!d) return
              let c = () => {
                  let e = new PointerEvent("pointerup", { bubbles: !0, cancelable: !0, pointerType: "mouse" }),
                    t = o(T, d)
                  t?.dispatchEvent(e)
                },
                p = (e, t) => {
                  ;(f(e), t.scrollIntoView({ block: "nearest" }))
                },
                m = () => {
                  if (l) {
                    let e = o(l, d)
                    if (e) return void p(l, e)
                  }
                  if (g) {
                    let e = o(g.value, d)
                    e && p(g.value, e)
                  }
                }
              switch (n) {
                case "ArrowDown": {
                  if ((t.preventDefault(), !T || !o(T, d))) return void m()
                  let e = ((e, t) => {
                      let n = o(e, t),
                        a = n?.nextElementSibling,
                        i = 0
                      for (; a && i < 40;) {
                        if (s(a)) return a
                        ;((a = a.nextElementSibling), (i += 1))
                      }
                    })(T, d),
                    n = e?.getAttribute("data-option-id")
                  e && n && p(n, e)
                  return
                }
                case "ArrowUp": {
                  if ((t.preventDefault(), !T || !o(T, d))) return void m()
                  let e = ((e, t) => {
                      let n = o(e, t),
                        a = n?.previousElementSibling,
                        i = 0
                      for (; a && i < 40;) {
                        if (s(a)) return a
                        ;((a = a.previousElementSibling), (i += 1))
                      }
                    })(a, d),
                    n = e?.getAttribute("data-option-id")
                  e && n && p(n, e)
                  return
                }
                case "Enter":
                  ;(t.preventDefault(), c())
                  return
                case " ":
                  if (i) return
                  ;(t.preventDefault(), c())
                  return
              }
              if ((0, r.er)(n)) {
                if (i) return
                let a = E(n)
                t.stopPropagation()
                let s = (0, r.tE)(e, a, T)
                if (s) {
                  let e = o(s.value, d)
                  e && (f(s.value), e.scrollIntoView({ block: "nearest" }))
                }
              }
            },
            searchInputProps: {
              ref: _,
              role: "combobox",
              autoComplete: "off",
              autoCorrect: "off",
              spellCheck: !1,
              "aria-autocomplete": "list",
              "aria-controls": n ? p : void 0,
              "aria-expanded": n,
              "aria-activedescendant": n ? v : void 0,
            },
          }
        },
      },
    )
  },
  lNf7(e, t, n) {
    var a = n("AApV")
    n.d(
      t,
      {},
      {
        K: function (e) {
          let t = (0, a.useRef)(e)
          return ((t.current = e), (0, a.useCallback)((...e) => t.current(...e), []))
        },
      },
    )
  },
  khp7(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      r = n("aqd9")
    n.d(
      t,
      {},
      {
        W: function () {
          let e,
            t = (0, i.c)(1)
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)("span", {
                  ref: r.d,
                  "aria-hidden": "true",
                  className:
                    "loading-shimmer-mask pointer-events-none absolute start-3 top-1/2 h-2.5 w-1/2 -translate-y-1/2 rounded-full bg-text/10",
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        },
      },
    )
  },
  EOzk(e, t, n) {
    var a = n("E2yB")
    n.d(
      t,
      {},
      {
        I: function (e, t, n) {
          let i = new Set(t.map((e) => e?.trim().toLowerCase()))
          return [...new Set(e.map((e) => e.trim().toLowerCase()))]
            .filter((e) => a.WL.test(e) && !i.has(e))
            .slice(0, Math.min(5, n ?? 5))
        },
      },
    )
  },
  KxAz(e, t, n) {
    n.d(t, { P: () => o })
    var a = n("alUj"),
      i = n("niyd"),
      r = n("AApV")
    function o(e) {
      let t,
        n,
        o,
        s = (0, i.c)(8),
        { children: l, className: d, pending: c, rowCount: u } = e,
        _ = (0, r.useRef)(null),
        p = (0, r.useRef)(null)
      ;(s[0] !== c || s[1] !== u
        ? ((t = () => {
            let e = _.current
            if (!e) return
            if (c) {
              null == p.current && (p.current = { count: u, width: e.offsetWidth, height: e.offsetHeight })
              return
            }
            let t = p.current
            if (
              ((p.current = null),
              !t ||
                t.count === u ||
                t.width !== e.offsetWidth ||
                t.height === e.offsetHeight ||
                window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            )
              return
            let n = e.animate([{ height: `${t.height}px` }, { height: `${e.offsetHeight}px` }], {
              duration: 300,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            })
            return () => n.cancel()
          }),
          (n = [c, u]),
          (s[0] = c),
          (s[1] = u),
          (s[2] = t),
          (s[3] = n))
        : ((t = s[2]), (n = s[3])),
        (0, r.useLayoutEffect)(t, n))
      let m = `${d} rows-Z_Qz7z`,
        E = c || void 0
      return (
        s[4] !== l || s[5] !== m || s[6] !== E
          ? ((o = (0, a.jsx)("div", { ref: _, className: m, "aria-busy": E, children: l })),
            (s[4] = l),
            (s[5] = m),
            (s[6] = E),
            (s[7] = o))
          : (o = s[7]),
        o
      )
    }
  },
  YyJL(e, t, n) {
    n.d(t, { G: () => T, F: () => g })
    var a = n("alUj"),
      i = n("niyd"),
      r = n("IPpC"),
      o = n("on57"),
      s = n("VsZQ"),
      l = n("Uokk"),
      d = n("ygO2"),
      c = n("bVeK"),
      u = n("RNul"),
      _ = n("M6da"),
      p = n("fo2r"),
      m = n("yGJW"),
      E = n("OWtl")
    function g(e) {
      let t,
        n = (0, i.c)(5),
        { entryPoint: o, onSuggest: s, onSuggestions: l, onPendingChange: d, suggestedCount: c, disabled: u } = e,
        _ = (0, r.in)(s, l, d)
      return (
        n[0] !== u || n[1] !== o || n[2] !== _ || n[3] !== c
          ? ((t = (0, a.jsx)(T, { entryPoint: o, request: _, suggestedCount: c, disabled: u })),
            (n[0] = u),
            (n[1] = o),
            (n[2] = _),
            (n[3] = c),
            (n[4] = t))
          : (t = n[4]),
        t
      )
    }
    function T(e) {
      var t
      let n,
        g,
        T,
        f,
        I,
        A,
        C,
        h,
        v,
        O,
        N,
        y,
        P,
        S = (0, i.c)(33),
        { entryPoint: w, request: b, suggestedCount: R, disabled: x, ownerOnboarding: k } = e,
        { status: M, suggest: D, cancel: L } = b,
        K = (0, s.A)(),
        W = "loading" === M,
        j = "ready" === M && R > 0,
        { buttonRef: H, recordClick: G } =
          ((t = !W && !j && "empty" !== M),
          (N = (0, i.c)(3)),
          (y = (0, p.gh)(E.u)),
          N[0] !== w || N[1] !== y
            ? ((O = (e) => {
                ;(0, m.yy)(y, _.we, {
                  entryPoint: w,
                  action:
                    "shown" === e
                      ? _.md.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_SUGGEST_TEAMMATES_SHOWN
                      : _.md.CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_SUGGEST_TEAMMATES_CLICKED,
                })
              }),
              (N[0] = w),
              (N[1] = y),
              (N[2] = O))
            : (O = N[2]),
          (P = O),
          (0, r.W2)(t, P))
      S[0] !== K || S[1] !== W
        ? ((n = W
            ? K.formatMessage({ id: "workspaceInvite.suggestions.manual", defaultMessage: "Enter emails manually" })
            : void 0),
          (S[0] = K),
          (S[1] = W),
          (S[2] = n))
        : (n = S[2])
      let V = n
      S[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((g = (0, a.jsx)(l.A, {
            id: "workspaceInvite.suggestions.historyDisclosure",
            defaultMessage: "We\u2019ll use your chat history and plugins to suggest people you should invite.",
          })),
          (S[3] = g))
        : (g = S[3])
      let Y = g
      if ("error" === M) {
        let e
        ;(S[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(l.A, {
              id: "workspaceInvite.suggestions.error",
              defaultMessage: "Couldn't load suggestions. Try again or enter emails manually.",
            })),
            (S[4] = e))
          : (e = S[4]),
          (Y = e))
      } else if ("empty" === M) {
        let e
        ;(S[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(l.A, {
              id: "workspaceInvite.suggestions.empty",
              defaultMessage: "No suggestions found. You can enter emails manually.",
            })),
            (S[5] = e))
          : (e = S[5]),
          (Y = e))
      }
      let U = void 0 !== k && k && "onboardingSlot-zMYvcM"
      S[6] !== U ? ((T = (0, o.A)("cardSlot-w097Ph", U)), (S[6] = U), (S[7] = T)) : (T = S[7])
      let F = j || void 0
      return (
        S[8] !== H ||
        S[9] !== L ||
        S[10] !== V ||
        S[11] !== x ||
        S[12] !== W ||
        S[13] !== G ||
        S[14] !== M ||
        S[15] !== D
          ? ((f =
              "empty" !== M &&
              (0, a.jsxs)(d.$, {
                ref: H,
                type: "button",
                color: W ? "outlineActive" : "outlineSurface",
                radius: "full",
                size: "actionSm",
                className: "min-w-36",
                disabled: x && !W,
                "aria-label": V,
                title: V,
                onClick: () => {
                  W ? L() : (G(), D())
                },
                children: [
                  W
                    ? (0, a.jsx)(u.y, { as: "span", className: "size-4" })
                    : (0, a.jsx)(c.ZgQ, { "aria-hidden": "true" }),
                  W
                    ? (0, a.jsx)(l.A, {
                        id: "workspaceInvite.suggestions.loading",
                        defaultMessage: "Finding teammates\u2026",
                      })
                    : (0, a.jsx)(l.A, {
                        id: "workspaceInvite.suggestions.action",
                        defaultMessage: "Suggest teammates",
                      }),
                ],
              })),
            (S[8] = H),
            (S[9] = L),
            (S[10] = V),
            (S[11] = x),
            (S[12] = W),
            (S[13] = G),
            (S[14] = M),
            (S[15] = D),
            (S[16] = f))
          : (f = S[16]),
        S[17] !== Y
          ? ((I = (0, a.jsx)("p", {
              role: "status",
              className: "max-w-sm text-sm text-balance text-secondary",
              children: Y,
            })),
            (S[17] = Y),
            (S[18] = I))
          : (I = S[18]),
        S[19] !== f || S[20] !== I
          ? ((A = (0, a.jsx)("div", {
              className: "min-h-0 overflow-hidden",
              children: (0, a.jsxs)("div", {
                className: "flex w-full flex-col items-center gap-2 rounded-2xl border border-default p-4 text-center",
                children: [f, I],
              }),
            })),
            (S[19] = f),
            (S[20] = I),
            (S[21] = A))
          : (A = S[21]),
        S[22] !== j || S[23] !== A || S[24] !== T || S[25] !== F
          ? ((C = (0, a.jsx)("div", { className: T, "data-collapsed": F, inert: j, children: A })),
            (S[22] = j),
            (S[23] = A),
            (S[24] = T),
            (S[25] = F),
            (S[26] = C))
          : (C = S[26]),
        S[27] !== j || S[28] !== R
          ? ((h =
              j &&
              (0, a.jsx)("span", {
                role: "status",
                className: "sr-only",
                children: (0, a.jsx)(l.A, {
                  id: "workspaceInvite.suggestions.readyCount",
                  defaultMessage: "{count, plural, one {# suggestion ready} other {# suggestions ready}}",
                  values: { count: R },
                }),
              })),
            (S[27] = j),
            (S[28] = R),
            (S[29] = h))
          : (h = S[29]),
        S[30] !== C || S[31] !== h
          ? ((v = (0, a.jsxs)(a.Fragment, { children: [C, h] })), (S[30] = C), (S[31] = h), (S[32] = v))
          : (v = S[32]),
        v
      )
    }
  },
  BzGI(e, t, n) {
    var a = n("E2yB"),
      i = n("v2mk")
    function r(e, t) {
      let n = new Set(
          t.members
            .filter((e) => null == e.deactivated_time)
            .flatMap((e) => (null == e.email ? [] : [e.email.trim().toLowerCase()])),
        ),
        a = new Map(
          t.invitations
            .filter((e) => [2, 5, 6].includes(e.status))
            .flatMap((e) => (null == e.email_address ? [] : [[e.email_address.trim().toLowerCase(), e.id]])),
        )
      return e.map((e) =>
        "invited" === e.status
          ? e
          : n.has(e.email)
            ? { ...e, status: "member", pendingInviteId: void 0 }
            : a.has(e.email)
              ? "failed" === e.status
                ? { ...e, pendingInviteId: a.get(e.email) }
                : { ...e, status: "uncertain" === e.status ? "invited" : "pending" }
              : (0, i.E)(e.status, "member", "pending")
                ? { ...e, status: "ready", pendingInviteId: void 0 }
                : e,
      )
    }
    function o(e, t) {
      let n = e.subscription?.seat_capacity,
        a = new Set(
          e.members.flatMap((e) =>
            null == e.deactivated_time && null != e.email ? [e.email.trim().toLowerCase()] : [],
          ),
        ),
        i = e.invitations.filter(
          (e) =>
            [2, 5, 6].includes(e.status) && null != e.email_address && !a.has(e.email_address.trim().toLowerCase()),
        ),
        r = { default: null, prolite: null }
      if (null == n || 0 === n.length || i.some((e) => null == e.seat_type)) return r
      for (let e of ["default", "prolite"]) {
        let o = n.find((t) => t.type === e)
        if (null == o) {
          r[e] = 0
          continue
        }
        if (null == o.available) continue
        let s = new Set(
          i
            .filter((t) => t.seat_type === e)
            .flatMap((e) => (null == e.email_address ? [] : [e.email_address.trim().toLowerCase()])),
        )
        for (let n of t)
          n.seatType !== e ||
            ("invited" !== n.status && ("failed" !== n.status || null == n.pendingInviteId)) ||
            a.has(n.email) ||
            i.some((e) => e.email_address?.trim().toLowerCase() === n.email) ||
            s.add(n.email)
        r[e] = Math.max(0, o.available - s.size)
      }
      return r
    }
    function s(e) {
      return (0, i.E)(e.status, "invited", "member", "pending")
    }
    function l(e, t) {
      return (
        !s(e) &&
        ("failed" !== e.status || null == e.pendingInviteId) &&
        !t?.invitations.some((t) => [2, 5, 6].includes(t.status) && t.email_address?.trim().toLowerCase() === e.email)
      )
    }
    n.d(
      t,
      {},
      {
        Am: function (e, t) {
          let n = e.trim()
          if (null == t || a.WL.test(n)) return
          let [i, r = "", o] = n.split("@")
          if (null != o || !t.startsWith(r.toLowerCase())) return
          let s = `${i}@${t}`
          return a.WL.test(s) ? s : void 0
        },
        H: function (e, t) {
          let n = e.map((e) => ({ email: "", status: "ready", seatType: null, ...e }))
          if (null == t) return n
          let a = r(
              n.map((e) => ({ ...e, email: e.email.trim().toLowerCase(), seatType: e.seatType ?? "default" })),
              t,
            ),
            s = o(t, a),
            d = { prolite: s.prolite ?? 0, default: s.default ?? 0 },
            c = []
          for (let [e, i] of a.entries()) {
            let a = n[e]
            null != a && i.email && l(i, t) && (null == a.seatType ? c.push(a) : d[a.seatType]--)
          }
          function u() {
            return d.prolite > 0 ? "prolite" : d.default > 0 ? "default" : null
          }
          for (let e of c) {
            let t = u()
            null != t && ((e.seatType = t), d[t]--)
          }
          let _ = u()
          for (let e of n) !e.email.trim() && null != e.seatType && d[e.seatType]--
          return n.map((e, t) => {
            let n = a[t]?.status
            if ((0, i.E)(n, "member", "pending")) return { ...e, seatType: _ }
            if (!e.email.trim() && null == e.seatType) {
              let t = u()
              return (null != t && d[t]--, { ...e, seatType: t })
            }
            return e
          })
        },
        L8: o,
        QZ: function (e, t) {
          let n = r(t, e),
            a = o(e, n)
          for (let e of n) "uncertain" === e.status && (a[e.seatType] = null)
          return a
        },
        Tn: s,
        Wx: function (e) {
          let t = [],
            n = new Map(),
            i = e.map(() => void 0)
          return (
            e.forEach((e, r) => {
              let o = e?.email.trim().toLowerCase()
              if (null == e || !o) return
              if (!a.WL.test(o)) {
                i[r] = "invalid"
                return
              }
              let s = n.get(o)
              if (null != s) {
                ;((i[s] = "duplicate"), (i[r] = "duplicate"))
                return
              }
              ;(n.set(o, r), t.push({ ...e, email: o }))
            }),
            { rows: t, rowErrors: i }
          )
        },
        Zp: function (e, t, n) {
          if (null == e) return Math.min(null != t ? t - 1 : (n ?? 4), 5)
          let a = o(e, []),
            i = (a.default ?? 0) + (a.prolite ?? 0)
          return Math.min(null == a.default || null == a.prolite ? Math.max(i, 4) : i, 5)
        },
        bo: function (e) {
          let t,
            n = new Set(e.map((e) => e.email.trim().toLowerCase())),
            i = new Map(),
            r = 1
          for (let e of n) {
            if (!a.WL.test(e)) continue
            let n = e.slice(e.lastIndexOf("@") + 1),
              o = (i.get(n) ?? 0) + 1
            ;(i.set(n, o), o > r ? ((r = o), (t = n)) : o === r && (t = void 0))
          }
          return t
        },
        q$: l,
        zf: r,
      },
    )
  },
  kEHW(e, t, n) {
    n.d(t, { PaidOwnerNamePage: () => eA })
    var a = n("alUj"),
      i = n("niyd"),
      r = n("Qj3r"),
      o = n("fo2r"),
      s = n("AApV"),
      l = n("tvcH"),
      d = n("pqnj"),
      c = n("idvG"),
      u = n("nyOD"),
      _ = n("e4gl"),
      p = n("KsNH"),
      m = n("IPsH"),
      E = n("OWtl"),
      g = n("EOzk"),
      T = n("v2mk"),
      f = n("Uokk"),
      I = n("ygO2"),
      A = n("fUne"),
      C = n("mUDD")
    function h(e) {
      let t,
        n,
        r,
        o,
        s,
        l,
        d,
        c,
        u,
        _,
        p,
        m,
        E,
        g = (0, i.c)(31),
        T = !e.pending
      return (
        g[0] !== e
          ? ((t = (t) => {
              t || e.pending || e.onClose()
            }),
            (g[0] = e),
            (g[1] = t))
          : (t = g[1]),
        g[2] !== e
          ? ((n = (t) => {
              ;(t.preventDefault(), e.pending || e.onConfirm())
            }),
            (g[2] = e),
            (g[3] = n))
          : (n = g[3]),
        g[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, a.jsx)(C.OO, {
              children: (0, a.jsx)(C.c7, {
                variant: "chatgptConfirmation",
                title: (0, a.jsx)(A.L3, {
                  children: (0, a.jsx)(f.A, {
                    id: "workspaceOwnerOnboarding.invitations.autoApprove.confirmTitle",
                    defaultMessage: "Are you sure?",
                  }),
                }),
              }),
            })),
            (g[4] = r))
          : (r = g[4]),
        g[5] !== e.domain
          ? ((o = (0, a.jsx)(A.rr, {
              className: "text-sm leading-5 text-secondary",
              children: (0, a.jsx)(f.A, {
                id: "workspaceOwnerOnboarding.invitations.autoApprove.confirmDescription",
                defaultMessage:
                  "Turning on auto-approve will automatically add all users from {domain} who request to join the workspace. You will be billed for any additional seats.",
                values: { domain: e.domain },
              }),
            })),
            (g[5] = e.domain),
            (g[6] = o))
          : (o = g[6]),
        g[7] !== e.error
          ? ((s = e.error
              ? (0, a.jsx)("p", {
                  role: "alert",
                  className: "text-sm text-danger",
                  children: (0, a.jsx)(f.A, {
                    id: "workspaceOwnerOnboarding.invitations.autoApprove.confirmError",
                    defaultMessage: "Couldn't enable automatic approval. Please try again.",
                  }),
                })
              : null),
            (g[7] = e.error),
            (g[8] = s))
          : (s = g[8]),
        g[9] !== o || g[10] !== s
          ? ((l = (0, a.jsxs)(C.OO, { children: [o, s] })), (g[9] = o), (g[10] = s), (g[11] = l))
          : (l = g[11]),
        g[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, a.jsx)(f.A, {
              id: "workspaceOwnerOnboarding.invitations.autoApprove.cancel",
              defaultMessage: "Cancel",
            })),
            (g[12] = d))
          : (d = g[12]),
        g[13] !== e.onClose || g[14] !== e.pending
          ? ((c = (0, a.jsx)(I.$, {
              className: "flex-1 justify-center",
              color: "outlineGhost",
              size: "dialogAction",
              radius: "full",
              type: "button",
              disabled: e.pending,
              onClick: e.onClose,
              children: d,
            })),
            (g[13] = e.onClose),
            (g[14] = e.pending),
            (g[15] = c))
          : (c = g[15]),
        g[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, a.jsx)(f.A, {
              id: "workspaceOwnerOnboarding.invitations.autoApprove.confirm",
              defaultMessage: "Confirm",
            })),
            (g[16] = u))
          : (u = g[16]),
        g[17] !== e.pending
          ? ((_ = (0, a.jsx)(I.$, {
              className: "flex-1 justify-center",
              color: "primary",
              size: "dialogAction",
              radius: "full",
              type: "submit",
              loading: e.pending,
              children: u,
            })),
            (g[17] = e.pending),
            (g[18] = _))
          : (_ = g[18]),
        g[19] !== _ || g[20] !== c
          ? ((p = (0, a.jsx)(C.OO, {
              children: (0, a.jsxs)(C.Es, { variant: "chatgptConfirmation", children: [c, _] }),
            })),
            (g[19] = _),
            (g[20] = c),
            (g[21] = p))
          : (p = g[21]),
        g[22] !== p || g[23] !== n || g[24] !== l
          ? ((m = (0, a.jsxs)(C.R4, { as: "form", variant: "chatgptConfirmation", onSubmit: n, children: [r, l, p] })),
            (g[22] = p),
            (g[23] = n),
            (g[24] = l),
            (g[25] = m))
          : (m = g[25]),
        g[26] !== e.pending || g[27] !== T || g[28] !== t || g[29] !== m
          ? ((E = (0, a.jsx)(A.lG, {
              open: !0,
              size: "medium",
              variant: "chatgptConfirmation",
              showDialogClose: T,
              shouldIgnoreClickOutside: e.pending,
              onOpenChange: t,
              children: m,
            })),
            (g[26] = e.pending),
            (g[27] = T),
            (g[28] = t),
            (g[29] = m),
            (g[30] = E))
          : (E = g[30]),
        E
      )
    }
    var v = n("BzGI"),
      O = n("YyJL")
    let N = (0, o.T1)(
      E.u,
      (e, { scope: t, signal: n }) => {
        let a,
          i = n("idle"),
          r = null
        function o() {
          ;((r = null), a?.(), (a = void 0))
        }
        return {
          status$: i,
          suggest: async function (e, n, s) {
            if (r) return
            let l = new AbortController()
            ;((r = l), (a = () => s(!1)), t.set(i, "loading"), s(!0))
            try {
              let a = await (async function (e, t) {
                let n = performance.now()
                try {
                  return await e(t)
                } finally {
                  let e = Math.ceil(n + 6e3 - performance.now())
                  ;(e > 0 &&
                    (await new Promise((n, a) => {
                      t.throwIfAborted()
                      let i = globalThis.setTimeout(() => {
                          ;(t.removeEventListener("abort", r), n())
                        }, e),
                        r = () => {
                          ;(globalThis.clearTimeout(i),
                            a(t.reason instanceof Error ? t.reason : new DOMException("Aborted", "AbortError")))
                        }
                      t.addEventListener("abort", r, { once: !0 })
                    })),
                    t.throwIfAborted())
                }
              })(e, l.signal)
              l.signal.aborted || t.set(i, n(a) > 0 ? "ready" : "empty")
            } catch {
              l.signal.aborted || t.set(i, "error")
            } finally {
              r === l && o()
            }
          },
          cancel: function () {
            r && (r.abort(), o(), t.set(i, "idle"))
          },
        }
      },
      { autoDispose: !0 },
    )
    function y(e) {
      let t,
        n,
        r,
        l,
        d,
        c = (0, i.c)(17),
        { onSuggest: u, onSuggestions: _, onPendingChange: p, suggestedCount: m, disabled: E } = e,
        g = (0, o.uO)(N, (0, s.useId)()),
        T = (0, o.Ul)(g.status$)
      return (
        c[0] !== g.cancel ? ((t = () => g.cancel), (c[0] = g.cancel), (c[1] = t)) : (t = c[1]),
        c[2] !== g ? ((n = [g]), (c[2] = g), (c[3] = n)) : (n = c[3]),
        (0, s.useEffect)(t, n),
        c[4] !== p || c[5] !== u || c[6] !== _ || c[7] !== g
          ? ((r = () => g.suggest(u, _, p)), (c[4] = p), (c[5] = u), (c[6] = _), (c[7] = g), (c[8] = r))
          : (r = c[8]),
        c[9] !== g.cancel || c[10] !== T || c[11] !== r
          ? ((l = { status: T, cancel: g.cancel, suggest: r }),
            (c[9] = g.cancel),
            (c[10] = T),
            (c[11] = r),
            (c[12] = l))
          : (l = c[12]),
        c[13] !== E || c[14] !== m || c[15] !== l
          ? ((d = (0, a.jsx)(O.G, {
              ownerOnboarding: !0,
              entryPoint: "CHATGPT_WORKSPACE_INVITE_ENTRY_POINT_OWNER_ONBOARDING",
              disabled: E,
              suggestedCount: m,
              request: l,
            })),
            (c[13] = E),
            (c[14] = m),
            (c[15] = l),
            (c[16] = d))
          : (d = c[16]),
        d
      )
    }
    var P = n("E2yB"),
      S = n("LA5s"),
      w = n("elzr"),
      b = n("VsZQ"),
      R = n("H5Qk"),
      x = n("NXhR"),
      k = n("bVeK"),
      M = n("zLIa"),
      D = n("khp7"),
      L = n("KxAz"),
      K = n("Pk3g")
    function W(e) {
      let t,
        n = (0, i.c)(55),
        r = (0, b.A)(),
        o = (0, s.useId)(),
        l = (0, s.useRef)(null),
        d = e.pending || !0 === e.disabled || !0 === e.findingSuggestions,
        c = null != e.onCheckSaved || d || !0 === e.retryingCompletion
      if (n[0] !== d || n[1] !== c || n[2] !== o || n[3] !== r || n[4] !== e) {
        let i,
          s,
          u,
          _,
          p,
          m,
          E,
          g,
          A,
          C,
          h,
          O,
          N,
          y,
          b,
          R,
          W,
          F,
          B,
          $,
          z = e.rows.map(Y),
          q = null == e.inventory ? z : (0, v.zf)(z, e.inventory),
          Z = e.rows.map(
            (e, t) =>
              c ||
              (0, T.E)(e.status, "invited", "uncertain") ||
              ("failed" === e.status && null != (q[t] ?? e).pendingInviteId),
          ),
          Q = (0, v.Wx)(q).rows,
          J = null == e.inventory ? null : (0, v.L8)(e.inventory, Q),
          X = (0, v.bo)(Q),
          ee =
            !e.completionTreatment || (null == e.completionDomain && null != X && (0, P.Ub)(X, e.completionPolicy))
              ? X
              : void 0,
          et = q.some(V)
        n[6] === Symbol.for("react.memo_cache_sentinel") ? ((i = ["default", "prolite"]), (n[6] = i)) : (i = n[6])
        let en = i,
          ea = { default: 0, prolite: 0 }
        for (let t of Q) (0, v.q$)(t, e.inventory) && (ea[t.seatType] = ea[t.seatType] + 1)
        let ei = en.some((e) => {
          let t = J?.[e]
          return null != t && ea[e] > t
        })
        n[7] !== r
          ? ((s = en.map((e) => ({ value: e, label: r.formatMessage(U[e]) }))), (n[7] = r), (n[8] = s))
          : (s = n[8])
        let er = s
        n[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, a.jsx)(f.A, {
              id: "workspaceOwnerOnboarding.invitations.sendInvites",
              defaultMessage: "Send invites",
            })),
            (n[9] = u))
          : (u = n[9])
        let eo = u
        ;(e.countRecipients &&
          (eo = (0, a.jsx)(f.A, {
            id: "workspaceOwnerOnboarding.invitations.sendCount",
            defaultMessage: "Send {count, plural, one {# invite} other {# invites}}",
            values: { count: Q.filter(G).length },
          })),
          n[10] !== e.error
            ? ((_ =
                null == e.error
                  ? null
                  : (0, a.jsx)(f.A, { ...U["uncertain" === e.error ? "uncertainError" : e.error] })),
              (n[10] = e.error),
              (n[11] = _))
            : (_ = n[11]))
        let es = _
        if (e.savedChoiceConflict) {
          let t
          ;(n[12] !== e.savedChoiceConflict
            ? ((t = e.savedChoiceConflict.length
                ? (0, a.jsx)(f.A, {
                    id: "workspaceOwnerOnboarding.invitations.otherList",
                    defaultMessage:
                      "Another tab saved these invitations instead: {recipients}. Only the saved list will be used.",
                    values: { recipients: e.savedChoiceConflict.join(", ") },
                  })
                : (0, a.jsx)(f.A, {
                    id: "workspaceOwnerOnboarding.invitations.otherSkip",
                    defaultMessage: "Invitations were skipped in another tab. No invitations will be sent.",
                  })),
              (n[12] = e.savedChoiceConflict),
              (n[13] = t))
            : (t = n[13]),
            (es = t))
        }
        let el = Z.includes(!1),
          ed = e.timing
        ;(n[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, a.jsx)(f.A, {
              id: "workspaceOwnerOnboarding.invitations.title",
              defaultMessage: "Invite your team",
            })),
            (m = (0, a.jsx)(f.A, {
              id: "workspaceOwnerOnboarding.invitations.description",
              defaultMessage: "Add teammates to your workspace",
            })),
            (n[14] = p),
            (n[15] = m))
          : ((p = n[14]), (m = n[15])),
          n[16] !== e
            ? ((E = (t) => {
                ;(t.preventDefault(), e.onCheckSaved ? e.onCheckSaved() : e.onSubmit())
              }),
              (n[16] = e),
              (n[17] = E))
            : (E = n[17]))
        let ec = es,
          eu = e.suggestions
        ;(n[18] !== r ? ((g = r.formatMessage(U.uploadCsv)), (n[18] = r), (n[19] = g)) : (g = n[19]),
          n[20] !== e
            ? ((A = (t) => {
                let n = t.currentTarget.files?.[0]
                ;((t.currentTarget.value = ""), null != n && e.onCsv(n))
              }),
              (n[20] = e),
              (n[21] = A))
            : (A = n[21]),
          n[22] !== g || n[23] !== A
            ? ((C = (0, a.jsx)("input", {
                ref: l,
                "aria-label": g,
                type: "file",
                accept: ".csv,text/csv",
                hidden: !0,
                onChange: A,
              })),
              (n[22] = g),
              (n[23] = A),
              (n[24] = C))
            : (C = n[24]),
          n[25] === Symbol.for("react.memo_cache_sentinel")
            ? ((h = (0, a.jsx)(k.D_h, {})),
              (O = (0, a.jsx)(f.A, { id: "workspaceOwnerOnboarding.invitations.addMore", defaultMessage: "Add more" })),
              (n[25] = h),
              (n[26] = O))
            : ((h = n[25]), (O = n[26])),
          n[27] !== c || n[28] !== e.onAddRow
            ? ((N = (0, a.jsxs)(I.$, {
                className: "mt-auto shrink-0",
                color: "outlineSurface",
                size: "actionSm",
                radius: "full",
                disabled: c,
                onClick: e.onAddRow,
                children: [h, O],
              })),
              (n[27] = c),
              (n[28] = e.onAddRow),
              (n[29] = N))
            : (N = n[29]),
          n[30] !== e.csvFeedback
            ? ((y =
                null != e.csvFeedback &&
                ("error" in e.csvFeedback
                  ? (0, a.jsx)("p", {
                      role: "alert",
                      className: "text-sm text-danger",
                      children: (0, a.jsx)(f.A, { ...U[e.csvFeedback.error], values: { limit: 50 } }),
                    })
                  : (0, a.jsxs)("div", {
                      role: "status",
                      className: "flex flex-col text-sm text-secondary",
                      children: [
                        (0, a.jsx)(f.A, {
                          id: "workspaceOwnerOnboarding.invitations.csvResult",
                          defaultMessage: "{count, plural, one {# email added} other {# emails added}}",
                          values: { count: e.csvFeedback.count },
                        }),
                        e.csvFeedback.duplicateCount > 0 &&
                          (0, a.jsx)(f.A, {
                            id: "workspaceOwnerOnboarding.invitations.csvDuplicates",
                            defaultMessage: "{count, plural, one {# duplicate skipped} other {# duplicates skipped}}",
                            values: { count: e.csvFeedback.duplicateCount },
                          }),
                        e.csvFeedback.invalidLines.length > 0 &&
                          (0, a.jsx)(f.A, {
                            id: "workspaceOwnerOnboarding.invitations.csvInvalidLines",
                            defaultMessage: "Check CSV lines {lines} for invalid entries",
                            values: { lines: e.csvFeedback.invalidLines.join(", ") },
                          }),
                      ],
                    }))),
              (n[30] = e.csvFeedback),
              (n[31] = y))
            : (y = n[31]),
          n[32] !== c || n[33] !== e.inviteLink
            ? ((b = e.inviteLink && (0, a.jsx)("div", { inert: c, children: e.inviteLink })),
              (n[32] = c),
              (n[33] = e.inviteLink),
              (n[34] = b))
            : (b = n[34]),
          n[35] !== c ||
          n[36] !== o ||
          n[37] !== e.autoApprove ||
          n[38] !== e.autoApproveError ||
          n[39] !== e.onAutoApproveChange ||
          n[40] !== e.suggestedDomain
            ? ((R =
                e.autoApprove?.canEnable || e.autoApprove?.enabled || e.autoApprove?.pendingDomain
                  ? (0, a.jsxs)("div", {
                      className: "flex flex-col gap-2 aria-hidden:invisible",
                      "aria-hidden": e.autoApprove.pendingDomain,
                      inert: e.autoApprove.pendingDomain,
                      children: [
                        (0, a.jsxs)("div", {
                          className: "relative flex items-start gap-3 select-none",
                          children: [
                            (0, a.jsx)(x.S, {
                              id: `${o}-auto-approve`,
                              checked: e.autoApprove.enabled,
                              disabled: c || e.autoApprove.disabled,
                              onCheckedChange: e.onAutoApproveChange,
                            }),
                            (0, a.jsx)("label", {
                              htmlFor: `${o}-auto-approve`,
                              className: "text-sm text-secondary",
                              children:
                                null != e.suggestedDomain
                                  ? (0, a.jsx)(f.A, {
                                      id: "workspaceOwnerOnboarding.invitations.autoApprove.domain",
                                      defaultMessage: "Auto-approve join requests from members on {domain}",
                                      values: { domain: e.suggestedDomain },
                                    })
                                  : (0, a.jsx)(f.A, {
                                      id: "workspaceOwnerOnboarding.invitations.autoApprove.generic",
                                      defaultMessage: "Auto-approve join requests from eligible email domains",
                                    }),
                            }),
                          ],
                        }),
                        e.autoApproveError
                          ? (0, a.jsx)("p", {
                              role: "alert",
                              className: "text-sm text-danger",
                              children: (0, a.jsx)(f.A, {
                                id: "workspaceOwnerOnboarding.invitations.autoApprove.saveError",
                                defaultMessage: "Couldn't update automatic approval. Please try again.",
                              }),
                            })
                          : null,
                      ],
                    })
                  : null),
              (n[35] = c),
              (n[36] = o),
              (n[37] = e.autoApprove),
              (n[38] = e.autoApproveError),
              (n[39] = e.onAutoApproveChange),
              (n[40] = e.suggestedDomain),
              (n[41] = R))
            : (R = n[41]),
          n[42] !== c || n[43] !== e.autoApproveReadError || n[44] !== e.onRetryAutoApprove
            ? ((W = e.autoApproveReadError
                ? (0, a.jsxs)("div", {
                    className: "flex flex-col gap-2",
                    children: [
                      (0, a.jsx)("p", {
                        role: "alert",
                        className: "text-sm text-danger",
                        children: (0, a.jsx)(f.A, {
                          id: "workspaceOwnerOnboarding.invitations.autoApprove.readError",
                          defaultMessage: "Couldn't load automatic approval settings",
                        }),
                      }),
                      (0, a.jsx)(I.$, {
                        color: "ghostSecondary",
                        disabled: c,
                        onClick: e.onRetryAutoApprove,
                        children: (0, a.jsx)(f.A, {
                          id: "workspaceOwnerOnboarding.invitations.autoApprove.retryRead",
                          defaultMessage: "Try loading settings again",
                        }),
                      }),
                    ],
                  })
                : null),
              (n[42] = c),
              (n[43] = e.autoApproveReadError),
              (n[44] = e.onRetryAutoApprove),
              (n[45] = W))
            : (W = n[45]),
          n[46] !== e.readState
            ? ((F =
                "error" === e.readState
                  ? (0, a.jsx)("p", {
                      role: "alert",
                      className: "text-sm text-danger",
                      children: (0, a.jsx)(f.A, { ...U.read }),
                    })
                  : null),
              (n[46] = e.readState),
              (n[47] = F))
            : (F = n[47]),
          n[48] !== c || n[49] !== e.error || n[50] !== e.onRetryLoad || n[51] !== e.readState
            ? ((B =
                "error" === e.readState || (0, T.E)(e.error, "uncertain", "read", "capacity")
                  ? (0, a.jsx)(I.$, {
                      color: "ghostSecondary",
                      disabled: c,
                      onClick: e.onRetryLoad,
                      children: (0, a.jsx)(f.A, {
                        id: "workspaceOwnerOnboarding.invitations.refresh",
                        defaultMessage: "Try again",
                      }),
                    })
                  : null),
              (n[48] = c),
              (n[49] = e.error),
              (n[50] = e.onRetryLoad),
              (n[51] = e.readState),
              (n[52] = B))
            : (B = n[52]),
          n[53] !== ei
            ? (($ = ei
                ? (0, a.jsx)("p", {
                    role: "alert",
                    className: "text-sm text-danger",
                    children: (0, a.jsx)(f.A, { ...U.capacity }),
                  })
                : null),
              (n[53] = ei),
              (n[54] = $))
            : ($ = n[54]),
          (t = (0, a.jsxs)(K.E, {
            hasEditableInput: el,
            timing: ed,
            interactiveStep: d ? void 0 : "invitations",
            title: p,
            description: m,
            noValidate: !0,
            onSubmit: E,
            error: ec,
            actions: e.onCheckSaved
              ? (0, a.jsx)(I.$, {
                  type: "button",
                  size: "setupAction",
                  disabled: d,
                  onClick: e.onCheckSaved,
                  children: e.savedChoiceConflict
                    ? (0, a.jsx)(f.A, {
                        id: "workspaceOwnerOnboarding.invitations.continueSaved",
                        defaultMessage: "Continue with saved choice",
                      })
                    : (0, a.jsx)(f.A, {
                        id: "workspaceOwnerOnboarding.invitations.checkSaved",
                        defaultMessage: "Check saved invitations",
                      }),
                })
              : (0, a.jsx)(K.o, {
                  isPending: e.pending,
                  secondaryAction: (0, a.jsx)(I.$, {
                    type: "button",
                    color: "outlineSurface",
                    size: "setupAction",
                    radius: "full",
                    disabled: c,
                    onClick: () => l.current?.click(),
                    children: (0, a.jsx)(f.A, { ...U.uploadCsv }),
                  }),
                  continueLabel: e.canContinue ? e.continueLabel : eo,
                  disabled:
                    d ||
                    (!e.canContinue &&
                      (e.rows.every(H) || ei || (et && "ready" !== e.readState && "draft" !== e.readState))),
                  onSkip: e.onSkip,
                }),
            children: [
              eu,
              C,
              (0, a.jsxs)(L.P, {
                className: "flex min-w-0 flex-col items-start gap-4",
                pending: !0 === e.findingSuggestions,
                rowCount: e.rows.length,
                children: [
                  e.rows.map((t, n) => {
                    let i = q[n] ?? t,
                      s = n + 1,
                      l = `${o}-row-${s}`,
                      d = e.rowErrors[n],
                      c = i.status,
                      u = Z[n],
                      _ = (0, v.Am)(t.email, ee)
                    return (0, a.jsxs)(
                      "div",
                      {
                        className: "flex w-full flex-col gap-1",
                        "data-suggested": t.suggested || void 0,
                        children: [
                          (0, a.jsxs)("div", {
                            className:
                              "draft" === e.readState
                                ? void 0
                                : "grid grid-cols-[minmax(0,1fr)_9.5rem] items-start gap-3",
                            children: [
                              (0, a.jsx)(S.M, {
                                value: t.email,
                                domain: e.completionDomain,
                                onAccept: (t) => {
                                  ;(e.onRowChange(n, { email: t }), e.onCompletionAccepted?.())
                                },
                                children: (i) =>
                                  (0, a.jsxs)("div", {
                                    className: "relative",
                                    children: [
                                      (0, a.jsx)(M.pd, {
                                        id: `${l}-email`,
                                        variant: "onboarding",
                                        type: "email",
                                        autoComplete: "off",
                                        autoFocus: n === e.autoFocusRow && !t.email,
                                        spellCheck: !1,
                                        value: t.email,
                                        "aria-label": r.formatMessage(U.emailLabel, { number: s }),
                                        "aria-invalid": null != d || void 0,
                                        "aria-describedby": null != d || "ready" !== c ? `${l}-feedback` : void 0,
                                        placeholder: e.findingSuggestions
                                          ? void 0
                                          : r.formatMessage(U.emailPlaceholder),
                                        disabled: u,
                                        valueSuffix: (0, a.jsx)("span", {
                                          "aria-hidden": "true",
                                          className: "min-w-0 truncate text-tertiary has-[kbd]:flex-1",
                                          children: i ?? _?.slice(t.email.trim().length),
                                        }),
                                        onChange: (t) => e.onRowChange(n, { email: t.currentTarget.value }),
                                        onKeyDown: (t) => {
                                          !t.nativeEvent.isComposing &&
                                            ("Enter" === t.key && t.preventDefault(),
                                            !(null != _ && (0, T.E)(t.key, "Enter", "Tab")) ||
                                              t.shiftKey ||
                                              t.ctrlKey ||
                                              t.metaKey ||
                                              t.altKey ||
                                              e.onRowChange(n, { email: _ }))
                                        },
                                      }),
                                      e.findingSuggestions && !t.email && (0, a.jsx)(D.W, {}),
                                    ],
                                  }),
                              }),
                              "draft" !== e.readState &&
                                (0, v.q$)(i, e.inventory) &&
                                (0, a.jsx)(w.Select, {
                                  id: `${l}-seat`,
                                  "aria-label": r.formatMessage(U.seatLabel, { number: s }),
                                  size: "xl",
                                  triggerClassName: "font-normal",
                                  optionIndicatorPosition: "end",
                                  dropdownIconType: "chevronDown",
                                  pill: !1,
                                  block: !0,
                                  disabled: u,
                                  value: t.seatType,
                                  options: er,
                                  listMinWidth: 240,
                                  onChange: (t) => {
                                    let { value: a } = t
                                    return e.onRowChange(n, { seatType: a })
                                  },
                                }),
                            ],
                          }),
                          null != d
                            ? (0, a.jsx)("p", {
                                id: `${l}-feedback`,
                                role: "alert",
                                className: "text-sm text-danger",
                                children: (0, a.jsx)(f.A, { ...U[d] }),
                              })
                            : null,
                          null == d && "ready" !== c
                            ? (0, a.jsx)("p", {
                                id: `${l}-feedback`,
                                role: "status",
                                className: "text-sm text-secondary",
                                children: (0, a.jsx)(f.A, { ...U[c] }),
                              })
                            : null,
                          null == d && "ready" === c && null != _
                            ? (0, a.jsx)("span", {
                                role: "status",
                                className: "sr-only",
                                children: (0, a.jsx)(f.A, {
                                  id: "workspaceOwnerOnboarding.invitations.rowSuggestion",
                                  defaultMessage: "Suggested email: {email}. Press Enter or Tab to accept.",
                                  values: { email: _ },
                                }),
                              })
                            : null,
                        ],
                      },
                      l,
                    )
                  }),
                  N,
                ],
              }),
              y,
              b,
              R,
              W,
              F,
              B,
              $,
              q.some(j)
                ? (0, a.jsx)(I.$, {
                    color: "ghostSecondary",
                    disabled: c,
                    onClick: e.onManageInvitations,
                    children: (0, a.jsx)(f.A, {
                      id: "workspaceOwnerOnboarding.invitations.manageInvitations",
                      defaultMessage: "Manage invitations",
                    }),
                  })
                : null,
            ],
          })),
          (n[0] = d),
          (n[1] = c),
          (n[2] = o),
          (n[3] = r),
          (n[4] = e),
          (n[5] = t))
      } else t = n[5]
      return t
    }
    function j(e) {
      return "failed" === e.status
    }
    function H(e) {
      return !e.email.trim()
    }
    function G(e) {
      return !(0, v.Tn)(e)
    }
    function V(e) {
      return "" !== e.email && !(0, v.Tn)(e)
    }
    function Y(e) {
      return { ...e, email: e.email.trim().toLowerCase() }
    }
    let U = (0, R.YK)({
      uploadCsv: { id: "workspaceOwnerOnboarding.invitations.uploadCsv", defaultMessage: "Upload a CSV" },
      size: {
        id: "workspaceOwnerOnboarding.invitations.csvSize",
        defaultMessage: "Choose a CSV file no larger than 25 MB",
      },
      type: { id: "workspaceOwnerOnboarding.invitations.csvType", defaultMessage: "Choose a CSV file" },
      parse: {
        id: "workspaceOwnerOnboarding.invitations.csvParse",
        defaultMessage: "We couldn\u2019t read that CSV. Check the file and try again",
      },
      records: {
        id: "workspaceOwnerOnboarding.invitations.csvRecordLimit",
        defaultMessage: "No emails added. Choose a CSV with no more than {limit} data rows.",
      },
      rows: {
        id: "workspaceOwnerOnboarding.invitations.csvFormLimit",
        defaultMessage: "No emails added. This CSV would put the invitation form over {limit} rows.",
      },
      default: { id: "workspaceOwnerOnboarding.invitations.standardSeat", defaultMessage: "Standard Seat" },
      prolite: { id: "workspaceOwnerOnboarding.invitations.premiumSeat", defaultMessage: "Premium Seat" },
      emailLabel: { id: "workspaceOwnerOnboarding.invitations.rowEmail", defaultMessage: "Email {number}" },
      emailPlaceholder: { id: "workspaceOwnerOnboarding.invitations.rowEmailPlaceholder", defaultMessage: "Email" },
      seatLabel: { id: "workspaceOwnerOnboarding.invitations.rowSeatType", defaultMessage: "Seat type {number}" },
      invalid: {
        id: "workspaceOwnerOnboarding.invitations.invalidEmail",
        defaultMessage: "Enter a complete email address",
      },
      duplicate: {
        id: "workspaceOwnerOnboarding.invitations.duplicateRow",
        defaultMessage: "This email is already in the list",
      },
      invited: { id: "workspaceOwnerOnboarding.invitations.sent", defaultMessage: "Invitation sent" },
      member: { id: "workspaceOwnerOnboarding.invitations.member", defaultMessage: "Already a member" },
      pending: { id: "workspaceOwnerOnboarding.invitations.pendingInvite", defaultMessage: "Already invited" },
      failed: { id: "workspaceOwnerOnboarding.invitations.failed", defaultMessage: "Invitation failed" },
      uncertain: { id: "workspaceOwnerOnboarding.invitations.uncertain", defaultMessage: "Confirming result" },
      read: {
        id: "workspaceOwnerOnboarding.invitations.readError",
        defaultMessage: "We couldn\u2019t confirm your seats and invitations. Try again, or skip for now.",
      },
      capacity: {
        id: "workspaceOwnerOnboarding.invitations.capacityError",
        defaultMessage:
          "We couldn\u2019t confirm enough available seats for these invitations. Remove recipients or try again.",
      },
      partial: {
        id: "workspaceOwnerOnboarding.invitations.partialError",
        defaultMessage:
          "Some invitations failed. Try sending again for unsaved recipients, or manage invitations to resend saved ones.",
      },
      save: {
        id: "workspaceOwnerOnboarding.invitations.saveError",
        defaultMessage:
          "We couldn\u2019t confirm your invitations were saved. Try again or skip and review invitations from Home.",
      },
      inventoryChanged: {
        id: "workspaceOwnerOnboarding.invitations.inventoryChanged",
        defaultMessage: "Some recipients now need an invitation. Review their seats before sending.",
      },
      uncertainError: {
        id: "workspaceOwnerOnboarding.invitations.uncertainError",
        defaultMessage:
          "We couldn\u2019t confirm every invitation. Try again to confirm availability; confirmed invitations won\u2019t be resent.",
      },
      continue: {
        id: "workspaceOwnerOnboarding.invitations.continueError",
        defaultMessage: "We couldn\u2019t finish setup. Try again; saved invitations won\u2019t be resent.",
      },
    })
    function F(e) {
      let t,
        r,
        o,
        l,
        d,
        c,
        u,
        _,
        p,
        m,
        E,
        T,
        f,
        I,
        A,
        C,
        O,
        N,
        P = (0, i.c)(79)
      P[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = []), (P[0] = t)) : (t = P[0])
      let [S, w] = (0, s.useState)(t),
        [b, R] = (0, s.useState)(!1),
        [x, k] = (0, s.useState)(!1),
        [M, D] = (0, s.useState)(),
        [L, K] = (0, s.useState)(null),
        [j, H] = (0, s.useState)(!1),
        [G, V] = (0, s.useState)(null),
        [Y, U] = (0, s.useState)(!1),
        F = (0, s.useRef)(null),
        [ea, ei] = (0, s.useState)(!1),
        [er, eo] = (0, s.useState)(!1),
        es = (0, v.Zp)(e.inventory, e.checkoutSeatCount, e.preloadedRowCount)
      P[1] !== S ? ((r = (e, t) => S[t] ?? null), (P[1] = S), (P[2] = r)) : (r = P[2])
      let el = Array.from({ length: Math.max(x ? 1 : es, S.length) }, r),
        ed = (0, v.H)(el, e.inventory),
        ec = ed.map(en),
        eu = (0, v.Wx)(ec),
        e_ = null == e.inventory ? eu.rows : (0, v.zf)(eu.rows, e.inventory),
        ep = ec.some(et),
        em = null != L || (ep ? !eu.rowErrors.some(Boolean) && e_.every(v.Tn) : !0 === e.linkCopied),
        eE = { rows: ec, inventory: e.inventory, canContinue: em },
        [eg, eT] = (0, s.useState)(null),
        ef = Y || null != eg,
        eI = ef || e.isAdvancePending || ea
      ;(P[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((o = () => () => F.current?.abort()), (l = []), (P[3] = o), (P[4] = l))
        : ((o = P[3]), (l = P[4])),
        (0, s.useEffect)(o, l),
        P[5] !== eI || P[6] !== S || P[7] !== e || P[8] !== L
          ? ((d = async function (t) {
              if (eI || null != F.current || null != L) return
              if (t.size > 0x1900000) return void D({ error: "size" })
              if (!t.name.toLowerCase().endsWith(".csv") && "text/csv" !== t.type) return void D({ error: "type" })
              let a = new AbortController()
              ;((F.current = a), U(!0), e.onPendingChange?.(!0))
              try {
                let [e, i] = await Promise.all([
                    t.text(),
                    Promise.all([n.e(749940), n.e(174363)]).then(() => n("Qm5D")),
                  ]),
                  { parseInvitationCsv: r } = i
                if (!a.signal.aborted) {
                  let t = r(S, e),
                    n = S.findLastIndex(ee) + 1
                  if (null == t) D({ error: "records" })
                  else if (t.emails.length > 0 && n + t.emails.length > 50) D({ error: "rows" })
                  else {
                    let { emails: e, duplicateCount: a, invalidLines: i } = t
                    D({ count: e.length, duplicateCount: a, invalidLines: i })
                    let r = e.map(X)
                    ;(w([...S.slice(0, n), ...r, ...S.slice(n + r.length)]), V(null))
                  }
                }
              } catch {
                a.signal.aborted || D({ error: "parse" })
              }
              ;(e.onPendingChange?.(!1), a.signal.aborted || ((F.current = null), U(!1)))
            }),
            (P[5] = eI),
            (P[6] = S),
            (P[7] = e),
            (P[8] = L),
            (P[9] = d))
          : (d = P[9]))
      let eA = d
      P[10] !== e
        ? ((c = async function (t) {
            if (null != F.current || e.isAdvancePending || (t && !e.autoApprove?.canEnable)) return
            let n = new AbortController()
            ;((F.current = n), U(!0), eo(!1))
            try {
              ;(await e.onAutoApproveChange(t, n.signal), n.signal.aborted || ei(!1))
            } catch {
              n.signal.aborted || eo(!0)
            }
            n.signal.aborted || ((F.current = null), U(!1))
          }),
          (P[10] = e),
          (P[11] = c))
        : (c = P[11])
      let eC = c
      P[12] !== ef
        ? ((u = function () {
            ef || (ei(!1), eo(!1))
          }),
          (P[12] = ef),
          (P[13] = u))
        : (u = P[13])
      let eh = u,
        ev = async function (t) {
          if (eI || null != F.current || (!t && !em && !ep)) return
          if (!t && !L && eu.rowErrors.some(Boolean)) return void H(!0)
          t && e.onSkip?.(ec)
          let n = e_,
            a = new AbortController()
          ;((F.current = a), eT(eE), e.onPendingChange?.(!0), V(null))
          let i = !1
          try {
            let r = null
            if (!t && L?.skipped !== !0 && em && eu.rows.some(J)) {
              let t = await e.onRefreshInventory()
              null == t ? (r = "read") : (n = (0, v.zf)(eu.rows, t)).every(v.Tn) || (r = "inventoryChanged")
            } else if (null == L && !t && n.some(Q)) {
              let t = await e.onSend(n, a.signal)
              if (((n = t.rows), (r = t.error), !a.signal.aborted)) {
                let e = new Map(n.map(Z))
                w((t) => t.map((t) => (null == t ? null : (e.get(t.email.trim().toLowerCase()) ?? t))))
              }
            }
            if (!a.signal.aborted && (V(r), "inventoryChanged" === r && K(null), null == r)) {
              i = !0
              let r = L ?? { step: "invitations", skipped: t, invitedCount: (t ? ec : n).filter(q).length }
              ;(K(r), await e.onContinue(r), a.signal.aborted || K(null))
            }
          } catch {
            a.signal.aborted || V(i ? "continue" : "read")
          }
          ;(e.onPendingChange?.(!1), a.signal.aborted || ((F.current = null), eT(null)))
        },
        eO =
          null == e.onSuggest
            ? void 0
            : (0, a.jsx)(y, {
                onSuggest: e.onSuggest,
                suggestedCount: ec.filter(z).length,
                disabled: eI || "ready" !== e.readState || ep,
                onPendingChange: R,
                onSuggestions: (t) => {
                  let n = (0, g.I)(
                    t,
                    [...(e.inventory?.members.map($) ?? []), ...(e.inventory?.invitations.map(B) ?? [])],
                    es,
                  )
                  return (
                    w(
                      0 === n.length
                        ? S.slice(0, 1)
                        : n.map((e, t) => ({
                            ...ed[t],
                            seatType: ed[t]?.seatType ?? null,
                            email: e,
                            status: "ready",
                            suggested: !0,
                          })),
                    ),
                    k(!0),
                    n.length
                  )
                },
              }),
        eN = x && ep,
        ey = eg ?? eE,
        eP = null != L
      P[14] !== eA ? ((_ = (e) => void eA(e)), (P[14] = eA), (P[15] = _)) : (_ = P[15])
      let eS = er && !ea
      P[16] !== eI || P[17] !== e.autoApprove?.canEnable || P[18] !== eC
        ? ((p = (t) => {
            !eI && (eo(!1), t && e.autoApprove?.canEnable ? ei(!0) : t || eC(!1))
          }),
          (P[16] = eI),
          (P[17] = e.autoApprove?.canEnable),
          (P[18] = eC),
          (P[19] = p))
        : (p = P[19])
      let ew = S.length > es ? S.length - 1 : void 0
      P[20] !== eu || P[21] !== j ? ((m = j ? eu.rowErrors : []), (P[20] = eu), (P[21] = j), (P[22] = m)) : (m = P[22])
      let eb = ef || e.isAdvancePending
      return (
        P[23] !== ed || P[24] !== eI
          ? ((E = (e, t) => {
              let n = ed[e]
              if (eI || null == n) return
              let a =
                t.email?.trim() === ""
                  ? null
                  : {
                      email: t.email ?? n.email,
                      suggested: null == t.email ? n.suggested : void 0,
                      seatType: t.seatType ?? n.seatType,
                      status: "ready",
                    }
              ;(w((t) =>
                Array.from({ length: Math.max(t.length, e + 1) }, (n, i) => {
                  if (i === e) return a
                  let r = t[i] ?? null,
                    o = ed[i]?.seatType
                  return null != r && null == r.seatType && null != o ? { ...r, seatType: o } : r
                }),
              ),
                V(null))
            }),
            (P[23] = ed),
            (P[24] = eI),
            (P[25] = E))
          : (E = P[25]),
        P[26] !== el ? ((T = () => w([...el, null])), (P[26] = el), (P[27] = T)) : (T = P[27]),
        P[28] !== e ? ((f = () => void e.onRefreshInventory()), (P[28] = e), (P[29] = f)) : (f = P[29]),
        P[30] !== ev
          ? ((I = () => {
              ev(!1)
            }),
            (A = () => {
              ev(!0)
            }),
            (P[30] = ev),
            (P[31] = I),
            (P[32] = A))
          : ((I = P[31]), (A = P[32])),
        P[33] !== W ||
        P[34] !== ea ||
        P[35] !== M ||
        P[36] !== G ||
        P[37] !== b ||
        P[38] !== e.autoApprove ||
        P[39] !== e.autoApproveReadError ||
        P[40] !== e.completionDomain ||
        P[41] !== e.completionPolicy ||
        P[42] !== e.completionTreatment ||
        P[43] !== e.continueLabel ||
        P[44] !== e.inviteLink ||
        P[45] !== e.onCheckSaved ||
        P[46] !== e.onCompletionAccepted ||
        P[47] !== e.onManageInvitations ||
        P[48] !== e.onRetryAutoApprove ||
        P[49] !== e.readState ||
        P[50] !== e.savedChoiceConflict ||
        P[51] !== e.suggestedDomain ||
        P[52] !== e.timing ||
        P[53] !== eP ||
        P[54] !== _ ||
        P[55] !== eS ||
        P[56] !== p ||
        P[57] !== ew ||
        P[58] !== m ||
        P[59] !== eb ||
        P[60] !== E ||
        P[61] !== T ||
        P[62] !== f ||
        P[63] !== I ||
        P[64] !== A ||
        P[65] !== eO ||
        P[66] !== eN ||
        P[67] !== ey
          ? ((C = (0, a.jsx)(W, {
              savedChoiceConflict: e.savedChoiceConflict,
              onCheckSaved: e.onCheckSaved,
              timing: e.timing,
              suggestions: eO,
              countRecipients: eN,
              findingSuggestions: b,
              continueLabel: e.continueLabel,
              inviteLink: e.inviteLink,
              ...ey,
              retryingCompletion: eP,
              csvFeedback: M,
              onCsv: _,
              suggestedDomain: e.suggestedDomain,
              completionPolicy: e.completionPolicy,
              completionTreatment: e.completionTreatment,
              completionDomain: e.completionDomain,
              onCompletionAccepted: e.onCompletionAccepted,
              autoApprove: e.autoApprove,
              autoApproveReadError: e.autoApproveReadError,
              autoApproveError: eS,
              onRetryAutoApprove: e.onRetryAutoApprove,
              onAutoApproveChange: p,
              autoFocusRow: ew,
              rowErrors: m,
              readState: e.readState,
              pending: eb,
              disabled: ea,
              error: G,
              onRowChange: E,
              onAddRow: T,
              onRetryLoad: f,
              onManageInvitations: e.onManageInvitations,
              onSubmit: I,
              onSkip: A,
            })),
            (P[33] = W),
            (P[34] = ea),
            (P[35] = M),
            (P[36] = G),
            (P[37] = b),
            (P[38] = e.autoApprove),
            (P[39] = e.autoApproveReadError),
            (P[40] = e.completionDomain),
            (P[41] = e.completionPolicy),
            (P[42] = e.completionTreatment),
            (P[43] = e.continueLabel),
            (P[44] = e.inviteLink),
            (P[45] = e.onCheckSaved),
            (P[46] = e.onCompletionAccepted),
            (P[47] = e.onManageInvitations),
            (P[48] = e.onRetryAutoApprove),
            (P[49] = e.readState),
            (P[50] = e.savedChoiceConflict),
            (P[51] = e.suggestedDomain),
            (P[52] = e.timing),
            (P[53] = eP),
            (P[54] = _),
            (P[55] = eS),
            (P[56] = p),
            (P[57] = ew),
            (P[58] = m),
            (P[59] = eb),
            (P[60] = E),
            (P[61] = T),
            (P[62] = f),
            (P[63] = I),
            (P[64] = A),
            (P[65] = eO),
            (P[66] = eN),
            (P[67] = ey),
            (P[68] = C))
          : (C = P[68]),
        P[69] !== er || P[70] !== eh || P[71] !== ea || P[72] !== ef || P[73] !== e.suggestedDomain || P[74] !== eC
          ? ((O =
              ea && null != e.suggestedDomain
                ? (0, a.jsx)(h, {
                    domain: e.suggestedDomain,
                    pending: ef,
                    error: er,
                    onClose: eh,
                    onConfirm: () => void eC(!0),
                  })
                : null),
            (P[69] = er),
            (P[70] = eh),
            (P[71] = ea),
            (P[72] = ef),
            (P[73] = e.suggestedDomain),
            (P[74] = eC),
            (P[75] = O))
          : (O = P[75]),
        P[76] !== C || P[77] !== O
          ? ((N = (0, a.jsxs)(a.Fragment, { children: [C, O] })), (P[76] = C), (P[77] = O), (P[78] = N))
          : (N = P[78]),
        N
      )
    }
    function B(e) {
      return e.email_address
    }
    function $(e) {
      return e.email
    }
    function z(e) {
      return e.suggested
    }
    function q(e) {
      return "invited" === e.status
    }
    function Z(e) {
      return [e.email, e]
    }
    function Q(e) {
      return (0, T.E)(e.status, "ready", "failed", "uncertain")
    }
    function J(e) {
      return "invited" !== e.status
    }
    function X(e) {
      return { email: e, seatType: null, status: "ready" }
    }
    function ee(e) {
      return null != e
    }
    function et(e) {
      return "" !== e.email.trim()
    }
    function en(e) {
      return { ...e, seatType: e.seatType ?? "default" }
    }
    var ea = n("QA8G"),
      ei = n("ASxG")
    ;(n("hZax"), n("KpEg"), n("lBY1"))
    var er = n("Wp6t"),
      eo = n("Yscs"),
      es = n("UR81"),
      el = n("w6IS"),
      ed = n("YQNH")
    let ec = [
      "targeted-real-estate-promo-consumer-biz-corrected",
      "targeted-real-estate-promo-consumer-biz-correctedv3",
    ]
    function eu(e) {
      let t,
        n,
        r,
        o,
        l,
        d,
        c,
        _,
        p,
        m,
        E,
        g,
        T,
        I,
        A,
        C,
        h,
        v,
        O,
        N,
        y,
        P,
        S,
        R,
        k,
        D,
        L,
        W,
        j,
        H,
        G,
        V,
        Y,
        U,
        F,
        B,
        $,
        z,
        q,
        Z,
        Q,
        J,
        X,
        ee,
        et,
        en,
        ea = (0, i.c)(155),
        ei = (0, b.A)(),
        eu = (0, s.useId)()
      ea[0] !== e
        ? ((t = () => {
            let t, n, a
            return (
              (t = e.reviewDraft ?? e.submittedDraft),
              (n = t?.metadata.business_name ?? e.metadata.business_name),
              (a = t?.workspaceName ?? e.account?.name),
              {
                draft: t,
                businessName: n ?? a ?? "",
                workspaceName: null != n && null != a && a !== n ? a : void 0,
                customIndustry: t?.metadata.custom_industry ?? e.metadata.custom_industry ?? "",
              }
            )
          }),
          (ea[0] = e),
          (ea[1] = t))
        : (t = ea[1])
      let [em] = (0, s.useState)(t),
        { draft: eE } = em,
        [eg, eT] = (0, s.useState)(em.businessName),
        [ef, eI] = (0, s.useState)(em.workspaceName),
        [eA, eC] = (0, s.useState)(eE?.metadata.industry)
      ea[2] !== eE || ea[3] !== eA || ea[4] !== e
        ? ((n =
            eA ??
            (!eE && e.account
              ? (function (e) {
                  let t = e.metadata.industry
                  if (null != t) return "" === t ? "" : ed.v.find((e) => e === t)
                  let { entitlement: n } = e
                  if (!(0, es.Hw)(e.account?.plan_type) || !n?.has_active_subscription) return ""
                  let a = e.realEstateCampaignIds ?? ec
                  return [n.discount, ...(n.applied_discounts ?? []), ...(n.applied_benefits ?? [])].some(
                    (e) => e?.promo_campaign_id && a.includes(e.promo_campaign_id),
                  )
                    ? "industry_real_estate"
                    : ""
                })(e)
              : void 0)),
          (ea[2] = eE),
          (ea[3] = eA),
          (ea[4] = e),
          (ea[5] = n))
        : (n = ea[5])
      let eh = n,
        [ev, eO] = (0, s.useState)(em.customIndustry),
        [eN, ey] = (0, s.useState)(void 0),
        [eP, eS] = (0, s.useState)()
      ;(ea[6] !== eE
        ? ((r = () => {
            eE?.logo && (0, eo.G)(eE.logo).then(eS, () => eS(void 0))
          }),
          (o = [eE]),
          (ea[6] = eE),
          (ea[7] = r),
          (ea[8] = o))
        : ((r = ea[7]), (o = ea[8])),
        (0, s.useEffect)(r, o))
      let [ew, eb] = (0, s.useState)(!1),
        [eR, ex] = (0, s.useState)(e.submittedDraft && !e.showDiscoveryDisclosure ? "resume" : "idle"),
        [ek, eM] = (0, s.useState)(null),
        eD = (0, s.useRef)(!1),
        eL = ef ?? eg
      ea[9] !== eL ? ((l = eL.trim()), (ea[9] = eL), (ea[10] = l)) : (l = ea[10])
      let eK = l
      ea[11] !== eg || ea[12] !== eK
        ? ((d = !!eg.trim() && !!eK), (ea[11] = eg), (ea[12] = eK), (ea[13] = d))
        : (d = ea[13])
      let eW = d,
        ej = "resume" === eR && eW && !e.showDiscoveryDisclosure,
        eH = "pending" === eR || e.isAdvancePending || ej
      ea[14] !== eg || ea[15] !== ek
        ? ((c = "required" === ek && !eg.trim()), (ea[14] = eg), (ea[15] = ek), (ea[16] = c))
        : (c = ea[16])
      let eG = c
      ea[17] !== eg || ea[18] !== ek || ea[19] !== ef
        ? ((_ = "required" === ek && !(ef ?? eg).trim()), (ea[17] = eg), (ea[18] = ek), (ea[19] = ef), (ea[20] = _))
        : (_ = ea[20])
      let eV = _
      ea[21] !== e.metadata.industry
        ? ((p = !!e.metadata.industry && !ed.v.some((t) => t === e.metadata.industry)),
          (ea[21] = e.metadata.industry),
          (ea[22] = p))
        : (p = ea[22])
      let eY = p
      ea[23] !== eg ||
      ea[24] !== ev ||
      ea[25] !== eE?.logo ||
      ea[26] !== eK ||
      ea[27] !== eh ||
      ea[28] !== eN ||
      ea[29] !== e
        ? ((m = async function () {
            let t = { business_name: eg.trim(), industry: eh }
            return (
              void 0 !== eh && (t.custom_industry = "industry_other" === eh ? ev.trim() : ""),
              e.onSave({ metadata: t, workspaceName: eK, logo: void 0 === eN ? eE?.logo : (eN?.photo ?? null) })
            )
          }),
          (ea[23] = eg),
          (ea[24] = ev),
          (ea[25] = eE?.logo),
          (ea[26] = eK),
          (ea[27] = eh),
          (ea[28] = eN),
          (ea[29] = e),
          (ea[30] = m))
        : (m = ea[30])
      let eU = m
      ea[31] !== eU || ea[32] !== e
        ? ((E = function () {
            eD.current ||
              ((eD.current = !0),
              e.onPendingChange?.(!0),
              eU()
                .catch(() => {
                  ;(e.timing?.cancelSave(), eM("save"))
                })
                .finally(() => {
                  ;((eD.current = !1), ex("idle"), e.onPendingChange?.(!1))
                }))
          }),
          (ea[31] = eU),
          (ea[32] = e),
          (ea[33] = E))
        : (E = ea[33])
      let eF = E
      ea[34] !== eH || ea[35] !== ew || ea[36] !== e.timing || ea[37] !== eF || ea[38] !== eW
        ? ((g = function () {
            if (!eD.current && !eH && !ew) {
              if (!eW) return void eM("required")
              ;(e.timing?.startSave(), ex("pending"), eM(null), eF())
            }
          }),
          (ea[34] = eH),
          (ea[35] = ew),
          (ea[36] = e.timing),
          (ea[37] = eF),
          (ea[38] = eW),
          (ea[39] = g))
        : (g = ea[39])
      let eB = g
      ea[40] !== eF
        ? ((T = () => {
            eF()
          }),
          (ea[40] = eF),
          (ea[41] = T))
        : (T = ea[41])
      let e$ = (0, s.useEffectEvent)(T)
      if (
        (ea[42] !== e$ || ea[43] !== e.isAdvancePending || ea[44] !== ej
          ? ((I = () => {
              ej && !e.isAdvancePending && e$()
            }),
            (ea[42] = e$),
            (ea[43] = e.isAdvancePending),
            (ea[44] = ej),
            (ea[45] = I))
          : (I = ea[45]),
        ea[46] !== e.isAdvancePending || ea[47] !== ej
          ? ((A = [ej, e.isAdvancePending]), (ea[46] = e.isAdvancePending), (ea[47] = ej), (ea[48] = A))
          : (A = ea[48]),
        (0, s.useEffect)(I, A),
        ej)
      ) {
        let e
        return (
          ea[49] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(u.u, { stage: "opening_workspace" })), (ea[49] = e))
            : (e = ea[49]),
          e
        )
      }
      let ez = e.timing,
        eq = null != e.reviewDraft,
        eZ = eH || ew ? void 0 : "workspace"
      ;(ea[50] === Symbol.for("react.memo_cache_sentinel")
        ? ((C = (0, a.jsx)(f.A, {
            id: "workspaceOwnerOnboarding.workspace.title",
            defaultMessage: "Set up your workspace",
          })),
          (ea[50] = C))
        : (C = ea[50]),
        ea[51] !== e.onEntryShown
          ? ((h = (0, a.jsx)(er.U, { entry: "welcome", onVisible: e.onEntryShown, children: C })),
            (ea[51] = e.onEntryShown),
            (ea[52] = h))
          : (h = ea[52]),
        ea[53] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, a.jsx)(f.A, {
              id: "workspaceOwnerOnboarding.workspace.description",
              defaultMessage: "All members of the workspace will see the name and logo.",
            })),
            (ea[53] = v))
          : (v = ea[53]),
        ea[54] !== eB
          ? ((O = (e) => {
              ;(e.preventDefault(), eB())
            }),
            (ea[54] = eB),
            (ea[55] = O))
          : (O = ea[55]),
        ea[56] !== ek
          ? ((N = "save" === ek ? (0, a.jsx)(f.A, { ...ep.save }) : void 0), (ea[56] = ek), (ea[57] = N))
          : (N = ea[57]),
        ea[58] !== eH || ea[59] !== ew || ea[60] !== e.continueLabel
          ? ((y = (0, a.jsx)(K.o, { continueLabel: e.continueLabel, isPending: eH, disabled: ew })),
            (ea[58] = eH),
            (ea[59] = ew),
            (ea[60] = e.continueLabel),
            (ea[61] = y))
          : (y = ea[61]))
      let eQ = ef ?? eg,
        eJ = eE?.logo === void 0 ? e.account?.profile_picture_url : eP
      ea[62] !== eH || ea[63] !== eN || ea[64] !== e.colorKey || ea[65] !== eQ || ea[66] !== eJ
        ? ((P = (0, a.jsx)(el.H, {
            kind: "workspace-logo",
            name: eQ,
            colorKey: e.colorKey,
            initialUrl: eJ,
            value: eN,
            disabled: eH,
            onChange: ey,
            onEditingChange: eb,
          })),
          (ea[62] = eH),
          (ea[63] = eN),
          (ea[64] = e.colorKey),
          (ea[65] = eQ),
          (ea[66] = eJ),
          (ea[67] = P))
        : (P = ea[67])
      let eX = `${eu}-business-name`
      ;(ea[68] === Symbol.for("react.memo_cache_sentinel")
        ? ((S = (0, a.jsx)(f.A, { id: "workspaceOwnerOnboarding.businessName", defaultMessage: "Business name" })),
          (ea[68] = S))
        : (S = ea[68]),
        ea[69] !== eX
          ? ((R = (0, a.jsx)("label", { className: "font-medium", htmlFor: eX, children: S })),
            (ea[69] = eX),
            (ea[70] = R))
          : (R = ea[70]))
      let e0 = `${eu}-business-name`,
        e1 = eG ? `${eu}-business-name-error` : void 0
      ;(ea[71] !== ei
        ? ((k = ei.formatMessage({
            id: "workspaceOwnerOnboarding.workspace.businessNamePlaceholder",
            defaultMessage: "Acme Co",
          })),
          (ea[71] = ei),
          (ea[72] = k))
        : (k = ea[72]),
        ea[73] === Symbol.for("react.memo_cache_sentinel")
          ? ((D = (e) => eT(e.currentTarget.value)), (ea[73] = D))
          : (D = ea[73]),
        ea[74] !== eg || ea[75] !== eG || ea[76] !== eH || ea[77] !== e0 || ea[78] !== e1 || ea[79] !== k
          ? ((L = (0, a.jsx)(M.pd, {
              id: e0,
              "aria-invalid": eG,
              "aria-describedby": e1,
              placeholder: k,
              variant: "onboarding",
              autoComplete: "organization",
              required: !0,
              maxLength: 64,
              value: eg,
              disabled: eH,
              onChange: D,
            })),
            (ea[74] = eg),
            (ea[75] = eG),
            (ea[76] = eH),
            (ea[77] = e0),
            (ea[78] = e1),
            (ea[79] = k),
            (ea[80] = L))
          : (L = ea[80]),
        ea[81] !== eG || ea[82] !== eu
          ? ((W = eG
              ? (0, a.jsx)("span", {
                  id: `${eu}-business-name-error`,
                  role: "alert",
                  className: "text-danger",
                  children: (0, a.jsx)(f.A, { ...ep.businessNameRequired }),
                })
              : null),
            (ea[81] = eG),
            (ea[82] = eu),
            (ea[83] = W))
          : (W = ea[83]),
        ea[84] !== R || ea[85] !== L || ea[86] !== W
          ? ((j = (0, a.jsxs)("div", { className: "flex flex-col gap-2 text-sm", children: [R, L, W] })),
            (ea[84] = R),
            (ea[85] = L),
            (ea[86] = W),
            (ea[87] = j))
          : (j = ea[87]))
      let e2 = `${eu}-industry-label`,
        e5 = `${eu}-industry`
      ;(ea[88] === Symbol.for("react.memo_cache_sentinel")
        ? ((H = (0, a.jsx)(f.A, { id: "workspaceOwnerOnboarding.workspace.industry", defaultMessage: "Industry" })),
          (ea[88] = H))
        : (H = ea[88]),
        ea[89] !== e2 || ea[90] !== e5
          ? ((G = (0, a.jsx)("label", { className: "font-medium", id: e2, htmlFor: e5, children: H })),
            (ea[89] = e2),
            (ea[90] = e5),
            (ea[91] = G))
          : (G = ea[91]))
      let e4 = `${eu}-industry`,
        e3 = `${eu}-industry-label`,
        e6 = eh ?? (eY ? "saved" : "")
      if (
        (ea[92] !== ei ? ((V = ei.formatMessage(ed.j.noIndustry)), (ea[92] = ei), (ea[93] = V)) : (V = ea[93]),
        ea[94] !== eY || ea[95] !== ei)
      ) {
        let e
        ;(ea[97] !== ei
          ? ((e = (e) => ({ value: e, label: ei.formatMessage(ed.j[e]) })), (ea[97] = ei), (ea[98] = e))
          : (e = ea[98]),
          (Y = [...ed.v.map(e), ...(eY ? [{ value: "saved", label: ei.formatMessage(ed.j.savedIndustry) }] : [])]),
          (ea[94] = eY),
          (ea[95] = ei),
          (ea[96] = Y))
      } else Y = ea[96]
      ;(ea[99] === Symbol.for("react.memo_cache_sentinel")
        ? ((U = (e) => eC(ed.v.find((t) => t === e.value) ?? ("saved" === e.value ? void 0 : ""))), (ea[99] = U))
        : (U = ea[99]),
        ea[100] !== eH || ea[101] !== e4 || ea[102] !== e3 || ea[103] !== e6 || ea[104] !== V || ea[105] !== Y
          ? ((F = (0, a.jsx)(w.Select, {
              id: e4,
              "aria-labelledby": e3,
              size: "xl",
              triggerClassName: "font-normal",
              optionIndicatorPosition: "end",
              TriggerView: e_,
              clearable: !0,
              pill: !1,
              block: !0,
              disabled: eH,
              value: e6,
              placeholder: V,
              options: Y,
              onChange: U,
            })),
            (ea[100] = eH),
            (ea[101] = e4),
            (ea[102] = e3),
            (ea[103] = e6),
            (ea[104] = V),
            (ea[105] = Y),
            (ea[106] = F))
          : (F = ea[106]),
        ea[107] !== G || ea[108] !== F
          ? ((B = (0, a.jsxs)("div", { className: "flex flex-col gap-2 text-sm", children: [G, F] })),
            (ea[107] = G),
            (ea[108] = F),
            (ea[109] = B))
          : (B = ea[109]),
        ea[110] !== eH || ea[111] !== ev || ea[112] !== eu || ea[113] !== eh || ea[114] !== ei
          ? (($ =
              "industry_other" === eh
                ? (0, a.jsxs)("label", {
                    className: "flex flex-col gap-2 text-sm",
                    htmlFor: `${eu}-custom-industry`,
                    children: [
                      (0, a.jsx)(f.A, {
                        id: "workspaceOwnerOnboarding.workspace.customIndustry",
                        defaultMessage: "Your industry (optional)",
                      }),
                      (0, a.jsx)(M.pd, {
                        id: `${eu}-custom-industry`,
                        placeholder: ei.formatMessage({
                          id: "workspaceOwnerOnboarding.workspace.customIndustryPlaceholder",
                          defaultMessage: "Describe your industry",
                        }),
                        variant: "onboarding",
                        value: ev,
                        maxLength: 200,
                        disabled: eH,
                        onChange: (e) => eO(e.currentTarget.value),
                      }),
                    ],
                  })
                : null),
            (ea[110] = eH),
            (ea[111] = ev),
            (ea[112] = eu),
            (ea[113] = eh),
            (ea[114] = ei),
            (ea[115] = $))
          : ($ = ea[115]))
      let e7 = void 0 === ef
      ea[116] !== eg ? ((z = (e) => eI(e ? void 0 : eg)), (ea[116] = eg), (ea[117] = z)) : (z = ea[117])
      let e8 = e.showDiscoveryDisclosure ? `${eu}-workspace-name-description` : void 0
      return (
        ea[118] !== eH || ea[119] !== e7 || ea[120] !== z || ea[121] !== e8
          ? ((q = (0, a.jsx)(x.S, {
              variant: "choice",
              size: "sm",
              checked: e7,
              disabled: eH,
              onCheckedChange: z,
              "aria-describedby": e8,
            })),
            (ea[118] = eH),
            (ea[119] = e7),
            (ea[120] = z),
            (ea[121] = e8),
            (ea[122] = q))
          : (q = ea[122]),
        ea[123] === Symbol.for("react.memo_cache_sentinel")
          ? ((Z = (0, a.jsx)(f.A, {
              id: "workspaceOwnerOnboarding.workspace.useBusinessName",
              defaultMessage: "Use your business name for your workspace",
            })),
            (ea[123] = Z))
          : (Z = ea[123]),
        ea[124] !== q
          ? ((Q = (0, a.jsxs)("label", { className: "flex items-center gap-2", children: [q, Z] })),
            (ea[124] = q),
            (ea[125] = Q))
          : (Q = ea[125]),
        ea[126] !== eu || ea[127] !== e.showDiscoveryDisclosure
          ? ((J = e.showDiscoveryDisclosure
              ? (0, a.jsx)("p", {
                  id: `${eu}-workspace-name-description`,
                  className: "text-secondary",
                  children:
                    "conditional" === e.showDiscoveryDisclosure
                      ? (0, a.jsx)(f.A, {
                          id: "workspaceOwnerOnboarding.workspace.discoveryBeforeAccess",
                          defaultMessage:
                            "If workspace discovery is enabled, others at your company can find this workspace by name.",
                        })
                      : (0, a.jsx)(f.A, {
                          id: "workspaceOwnerOnboarding.workspace.discoveryDisclosure",
                          defaultMessage: "This will be visible and searchable by others at your company",
                        }),
                })
              : null),
            (ea[126] = eu),
            (ea[127] = e.showDiscoveryDisclosure),
            (ea[128] = J))
          : (J = ea[128]),
        ea[129] !== Q || ea[130] !== J
          ? ((X = (0, a.jsxs)("div", { className: "flex flex-col gap-2 text-sm", children: [Q, J] })),
            (ea[129] = Q),
            (ea[130] = J),
            (ea[131] = X))
          : (X = ea[131]),
        ea[132] !== eH ||
        ea[133] !== eu ||
        ea[134] !== ei ||
        ea[135] !== e.showDiscoveryDisclosure ||
        ea[136] !== ef ||
        ea[137] !== eV
          ? ((ee =
              void 0 !== ef
                ? (0, a.jsxs)("div", {
                    className: "flex flex-col gap-2 text-sm",
                    children: [
                      (0, a.jsx)("label", {
                        className: "font-medium",
                        htmlFor: `${eu}-workspace-name`,
                        children: (0, a.jsx)(f.A, {
                          id: "workspaceOwnerOnboarding.workspace.name",
                          defaultMessage: "Workspace name",
                        }),
                      }),
                      (0, a.jsx)(M.pd, {
                        id: `${eu}-workspace-name`,
                        "aria-invalid": eV,
                        "aria-describedby": eV
                          ? `${eu}-workspace-name-error`
                          : (e.showDiscoveryDisclosure && `${eu}-workspace-name-description`) || void 0,
                        placeholder: ei.formatMessage({
                          id: "workspaceOwnerOnboarding.workspace.namePlaceholder",
                          defaultMessage: "Workspace name",
                        }),
                        variant: "onboarding",
                        required: !0,
                        maxLength: 64,
                        value: ef,
                        disabled: eH,
                        onChange: (e) => eI(e.currentTarget.value),
                      }),
                      eV
                        ? (0, a.jsx)("span", {
                            id: `${eu}-workspace-name-error`,
                            role: "alert",
                            className: "text-danger",
                            children: (0, a.jsx)(f.A, { ...ep.workspaceNameRequired }),
                          })
                        : null,
                    ],
                  })
                : null),
            (ea[132] = eH),
            (ea[133] = eu),
            (ea[134] = ei),
            (ea[135] = e.showDiscoveryDisclosure),
            (ea[136] = ef),
            (ea[137] = eV),
            (ea[138] = ee))
          : (ee = ea[138]),
        ea[139] !== j || ea[140] !== B || ea[141] !== $ || ea[142] !== X || ea[143] !== ee
          ? ((et = (0, a.jsxs)("div", { className: "flex flex-col gap-7", children: [j, B, $, X, ee] })),
            (ea[139] = j),
            (ea[140] = B),
            (ea[141] = $),
            (ea[142] = X),
            (ea[143] = ee),
            (ea[144] = et))
          : (et = ea[144]),
        ea[145] !== e.timing ||
        ea[146] !== eq ||
        ea[147] !== eZ ||
        ea[148] !== h ||
        ea[149] !== O ||
        ea[150] !== N ||
        ea[151] !== y ||
        ea[152] !== P ||
        ea[153] !== et
          ? ((en = (0, a.jsxs)(K.E, {
              timing: ez,
              reviewSaved: eq,
              interactiveStep: eZ,
              noValidate: !0,
              title: h,
              description: v,
              onSubmit: O,
              error: N,
              actions: y,
              children: [P, et],
            })),
            (ea[145] = e.timing),
            (ea[146] = eq),
            (ea[147] = eZ),
            (ea[148] = h),
            (ea[149] = O),
            (ea[150] = N),
            (ea[151] = y),
            (ea[152] = P),
            (ea[153] = et),
            (ea[154] = en))
          : (en = ea[154]),
        en
      )
    }
    function e_(e) {
      let t,
        n = (0, i.c)(2)
      return (
        n[0] !== e.label
          ? ((t = (0, a.jsx)("span", { className: "block py-2 wrap-anywhere whitespace-normal", children: e.label })),
            (n[0] = e.label),
            (n[1] = t))
          : (t = n[1]),
        t
      )
    }
    let ep = (0, R.YK)({
      businessNameRequired: {
        id: "workspaceOwnerOnboarding.workspace.businessNameRequired",
        defaultMessage: "Enter your business name",
      },
      workspaceNameRequired: {
        id: "workspaceOwnerOnboarding.workspace.workspaceNameRequired",
        defaultMessage: "Enter a workspace name",
      },
      save: {
        id: "workspaceOwnerOnboarding.workspace.continueError",
        defaultMessage: "Couldn\u2019t continue setup. Saved changes are kept; try again",
      },
    })
    function em(e) {
      let t,
        n,
        r = (0, i.c)(5)
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = {}), (r[0] = t)) : (t = r[0]),
        r[1] !== e.checkoutSessionId || r[2] !== e.onSave || r[3] !== e.reviewDraft
          ? ((n = (0, a.jsx)(
              eu,
              {
                colorKey: e.checkoutSessionId,
                metadata: t,
                reviewDraft: e.reviewDraft,
                isAdvancePending: !1,
                showDiscoveryDisclosure: "conditional",
                onSave: e.onSave,
              },
              e.checkoutSessionId,
            )),
            (r[1] = e.checkoutSessionId),
            (r[2] = e.onSave),
            (r[3] = e.reviewDraft),
            (r[4] = n))
          : (n = r[4]),
        n
      )
    }
    ei.YOg(ei.YjP().min(1))
    var eE = n("Bbed"),
      eg = n("T1PX")
    let eT = (0, eE._)(async () => {
      let { PaymentCelebrationAnimation: e } = await n.e(91267).then(() => n("v0v9"))
      return e
    })
    function ef() {
      let e,
        t,
        n,
        r,
        o = (0, i.c)(13),
        l = (0, b.A)(),
        d = (0, eg.I)(),
        [c, u] = (0, s.useState)(!1),
        _ = c || d
      return (
        o[0] !== l || o[1] !== _
          ? ((e = _
              ? l.formatMessage({
                  id: "workspaceOwnerOnboarding.payment.playAnimation",
                  defaultMessage: "Play celebration animation",
                })
              : l.formatMessage({
                  id: "workspaceOwnerOnboarding.payment.pauseAnimation",
                  defaultMessage: "Pause celebration animation",
                })),
            (o[0] = l),
            (o[1] = _),
            (o[2] = e))
          : (e = o[2]),
        o[3] !== c ? ((t = () => u(!c)), (o[3] = c), (o[4] = t)) : (t = o[4]),
        o[5] !== _
          ? ((n = (0, a.jsx)("div", {
              className: "absolute inset-0",
              "aria-hidden": !0,
              children: (0, a.jsx)(eT, { paused: _ }),
            })),
            (o[5] = _),
            (o[6] = n))
          : (n = o[6]),
        o[7] !== _ || o[8] !== d || o[9] !== e || o[10] !== t || o[11] !== n
          ? ((r = (0, a.jsx)(I.$, {
              unstyled: !0,
              className:
                "relative mx-auto mb-7 aspect-[512/220] h-auto w-[438px] max-w-full rounded-[20px] bg-transparent p-0",
              disabled: d,
              disabledAppearance: "unchanged",
              "aria-pressed": _,
              "aria-label": e,
              onClick: t,
              children: n,
            })),
            (o[7] = _),
            (o[8] = d),
            (o[9] = e),
            (o[10] = t),
            (o[11] = n),
            (o[12] = r))
          : (r = o[12]),
        r
      )
    }
    function eI(e) {
      let t,
        n,
        r,
        o,
        l,
        d,
        c,
        u,
        _,
        p,
        m,
        E = (0, i.c)(28),
        g = (0, s.useRef)(!1),
        [T, I] = (0, s.useState)(!1),
        [A, C] = (0, s.useState)(!1)
      E[0] !== e
        ? ((t = async function () {
            if (!g.current && !e.isAdvancePending && "preparing" !== e.readiness) {
              ;((g.current = !0), I(!0), C(!1))
              try {
                "error" === e.readiness ? await e.onRetryReadiness() : await e.onContinue({ step: "payment_success" })
              } catch {
                C(!0)
              }
              ;((g.current = !1), I(!1))
            }
          }),
          (E[0] = e),
          (E[1] = t))
        : (t = E[1])
      let h = t,
        v = "ready" === e.readiness
      ;(E[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (0, a.jsx)(f.A, {
            id: "workspaceOwnerOnboarding.payment.title",
            defaultMessage: "Payment successful!",
          })),
          (E[2] = n))
        : (n = E[2]),
        E[3] !== e.onPaymentShown || E[4] !== v
          ? ((r = (0, a.jsx)(er.U, { ready: v, onVisible: e.onPaymentShown, children: n })),
            (E[3] = e.onPaymentShown),
            (E[4] = v),
            (E[5] = r))
          : (r = E[5]),
        E[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, a.jsx)(f.A, {
              id: "workspaceOwnerOnboarding.payment.setupDescription",
              defaultMessage: "Next, get you and your team set up on ChatGPT.",
            })),
            (l = (0, a.jsx)(ef, {})),
            (E[6] = o),
            (E[7] = l))
          : ((o = E[6]), (l = E[7])),
        E[8] !== h
          ? ((d = (e) => {
              ;(e.preventDefault(), h())
            }),
            (E[8] = h),
            (E[9] = d))
          : (d = E[9]),
        E[10] !== A || E[11] !== e.readiness
          ? ((c =
              A || "error" === e.readiness
                ? (0, a.jsx)(f.A, {
                    id: "workspaceOwnerOnboarding.payment.error",
                    defaultMessage: "Couldn\u2019t prepare your workspace. Try again",
                  })
                : void 0),
            (E[10] = A),
            (E[11] = e.readiness),
            (E[12] = c))
          : (c = E[12]))
      let O = T || e.isAdvancePending || "preparing" === e.readiness,
        N = "preparing" === e.readiness
      return (
        E[13] !== e.continueLabel || E[14] !== e.readiness
          ? ((u =
              "error" === e.readiness
                ? (0, a.jsx)(f.A, { id: "workspaceOwnerOnboarding.payment.retry", defaultMessage: "Try again" })
                : e.continueLabel),
            (E[13] = e.continueLabel),
            (E[14] = e.readiness),
            (E[15] = u))
          : (u = E[15]),
        E[16] !== u || E[17] !== O || E[18] !== N
          ? ((_ = (0, a.jsx)(K.o, { isPending: O, disabled: N, continueLabel: u })),
            (E[16] = u),
            (E[17] = O),
            (E[18] = N),
            (E[19] = _))
          : (_ = E[19]),
        E[20] !== e.readiness
          ? ((p =
              "preparing" === e.readiness
                ? (0, a.jsx)("div", {
                    role: "status",
                    className: "text-center text-sm text-secondary",
                    children: (0, a.jsx)(f.A, {
                      id: "workspaceOwnerOnboarding.payment.preparing",
                      defaultMessage: "Getting your workspace ready\u2026",
                    }),
                  })
                : null),
            (E[20] = e.readiness),
            (E[21] = p))
          : (p = E[21]),
        E[22] !== _ || E[23] !== p || E[24] !== r || E[25] !== d || E[26] !== c
          ? ((m = (0, a.jsx)(K.E, {
              title: r,
              description: o,
              illustration: l,
              onSubmit: d,
              error: c,
              actions: _,
              children: p,
            })),
            (E[22] = _),
            (E[23] = p),
            (E[24] = r),
            (E[25] = d),
            (E[26] = c),
            (E[27] = m))
          : (m = E[27]),
        m
      )
    }
    function eA(e) {
      let t,
        n,
        g,
        T,
        f,
        I,
        A,
        C,
        h,
        v,
        O,
        N,
        y,
        P,
        S,
        w,
        b = (0, i.c)(100),
        { checkoutSessionId: R, editor: x, buyer: k, processorEntity: M, onContinue: D } = e,
        L = (0, o.gh)(E.u)
      b[0] !== R || b[1] !== L
        ? ((t = () => {
            let e = L.get(_.B)
            return R.startsWith("oaics_") && e?.checkoutSessionId === R && e.standardOnly ? e.quantity : void 0
          }),
          (b[0] = R),
          (b[1] = L),
          (b[2] = t))
        : (t = b[2])
      let [K] = (0, s.useState)(t)
      b[3] !== k || b[4] !== R || b[5] !== M
        ? ((n = { checkout_session_id: R, processor_entity: M }),
          (T = r.I),
          (g = (0, p.uK)(k, n)),
          (b[3] = k),
          (b[4] = R),
          (b[5] = M),
          (b[6] = n),
          (b[7] = g),
          (b[8] = T))
        : ((n = b[6]), (g = b[7]), (T = b[8]))
      let W = null != K
      b[9] !== g || b[10] !== W
        ? ((f = { ...g, staleTime: 1 / 0, enabled: W }), (b[9] = g), (b[10] = W), (b[11] = f))
        : (f = b[11])
      let { data: j, refetch: H } = T(f),
        G = (0, s.useRef)(void 0),
        V = j?.current,
        [Y, U] = (0, s.useState)()
      b[12] !== Y ? ((I = Y ?? {}), (b[12] = Y), (b[13] = I)) : (I = b[13])
      let { revision: B, draft: $, profile: z } = I,
        [q, Z] = (0, s.useState)(),
        Q = q && j?.recipients,
        [J, X] = (0, s.useState)(!1),
        ee = (0, s.useRef)(!1),
        et = null != K
      b[14] !== k || b[15] !== et
        ? ((A = (0, m.m)({ ...k, enabled: et })), (b[14] = k), (b[15] = et), (b[16] = A))
        : (A = b[16])
      let { data: en } = (0, r.I)(A),
        [ei, er] = (0, s.useState)(),
        eo = 1 !== K && !V?.invitations
      b[17] !== eo || b[18] !== V?.draft || b[19] !== V?.invitations || b[20] !== V?.profile || b[21] !== ei
        ? ((C =
            ei ||
            (V?.profile ? (eo ? "invitations" : "submitted") : V?.draft || V?.invitations ? "profile" : "payment")),
          (b[17] = eo),
          (b[18] = V?.draft),
          (b[19] = V?.invitations),
          (b[20] = V?.profile),
          (b[21] = ei),
          (b[22] = C))
        : (C = b[22])
      let es = C,
        el = "profile" === es || "invitations" === es
      b[23] !== el ? ((h = { enabled: el }), (b[23] = el), (b[24] = h)) : (h = b[24])
      let { data: ed } = (0, o._U)(l.km, k, h)
      b[25] !== x || b[26] !== D
        ? ((v = function (e) {
            ;(x.release(e), D())
          }),
          (b[25] = x),
          (b[26] = D),
          (b[27] = v))
        : (v = b[27])
      let ec = v,
        eu = (0, s.useEffectEvent)(ec)
      ;(b[28] !== eu || b[29] !== es || b[30] !== V
        ? ((O = () => {
            "submitted" === es && V && eu(V)
          }),
          (b[28] = eu),
          (b[29] = es),
          (b[30] = V),
          (b[31] = O))
        : (O = b[31]),
        b[32] !== es || b[33] !== V ? ((N = [es, V]), (b[32] = es), (b[33] = V), (b[34] = N)) : (N = b[34]),
        (0, s.useEffect)(O, N),
        b[35] !== R || b[36] !== es || b[37] !== L
          ? ((y = () => {
              "workspace" === es ? (0, d.Gn)(L, R) : "payment" === es && (0, c.r)(L, R, "durable_business", "finish")
            }),
            (P = [L, R, es]),
            (b[35] = R),
            (b[36] = es),
            (b[37] = L),
            (b[38] = y),
            (b[39] = P))
          : ((y = b[38]), (P = b[39])),
        (0, s.useEffect)(y, P),
        b[40] !== k ||
        b[41] !== n ||
        b[42] !== R ||
        b[43] !== j ||
        b[44] !== x ||
        b[45] !== ec ||
        b[46] !== eo ||
        b[47] !== D ||
        b[48] !== K ||
        b[49] !== H ||
        b[50] !== B ||
        b[51] !== L
          ? ((S = async function (e, t) {
              let a
              ;("invitations" in e || ("profile" in e && !eo)) &&
                (0, c.R)(L, { checkoutSessionId: R, checkpoint: "owner_setup_submitted" })
              let i = null != K && (ee.current || void 0 === j) ? (await H({ throwOnError: !0 })).data : j
              if (
                (i?.current && (!G.current || i.current.revision > G.current.revision) && (G.current = i.current),
                null != K && i?.supported)
              ) {
                if (i.current) {
                  let t = await (0, p.yT)(e, i.current, B)
                  if (((ee.current = !1), "reuse" === t)) return i.current
                  if ("review" === t) return void U(i.current)
                }
                try {
                  ;((a = await (0, p.$J)(k, n, e, G.current?.revision, t)),
                    (G.current = a ?? G.current),
                    (ee.current = !1))
                } catch (t) {
                  throw (
                    (ee.current = !0),
                    "invitations" in e ? (er("invitations"), Z(e.invitations)) : "profile" in e && er("profile"),
                    t
                  )
                }
              }
              if (!a)
                if (G.current) ec(G.current)
                else if ("workspace" in e) (await x.submit(e.workspace), D())
                else throw Error("Workspace draft unavailable")
              return a
            }),
            (b[40] = k),
            (b[41] = n),
            (b[42] = R),
            (b[43] = j),
            (b[44] = x),
            (b[45] = ec),
            (b[46] = eo),
            (b[47] = D),
            (b[48] = K),
            (b[49] = H),
            (b[50] = B),
            (b[51] = L),
            (b[52] = S))
          : (S = b[52]))
      let e_ = S
      b[53] !== J || b[54] !== Q || b[55] !== ec || b[56] !== H || b[57] !== V || b[58] !== q
        ? ((w = async function () {
            if (J || !q) return
            if (Q && V) return void ec(V)
            X(!0)
            let { data: e, error: t } = await H()
            if ((X(!1), !t && e)) {
              if (((ee.current = !1), e.current && e.recipients)) {
                let t = new Set(q.map(ey))
                e.recipients.length === t.size && e.recipients.every((e) => t.has(e)) && ec(e.current)
                return
              }
              Z(void 0)
            }
          }),
          (b[53] = J),
          (b[54] = Q),
          (b[55] = ec),
          (b[56] = H),
          (b[57] = V),
          (b[58] = q),
          (b[59] = w))
        : (w = b[59])
      let ep = w
      switch (es) {
        case "submitted": {
          let e
          return (
            b[60] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(u.u, {})), (b[60] = e)) : (e = b[60]),
            e
          )
        }
        case "payment": {
          let e
          return (
            b[61] !== j || b[62] !== K || b[63] !== H
              ? ((e = (0, a.jsx)(eI, {
                  isAdvancePending: !1,
                  readiness: "ready",
                  onContinue: async () => {
                    ;(null != K && !j && (await H({ throwOnError: !0 })).data?.current) || er("workspace")
                  },
                })),
                (b[61] = j),
                (b[62] = K),
                (b[63] = H),
                (b[64] = e))
              : (e = b[64]),
            e
          )
        }
        case "workspace": {
          let e, t
          return (
            b[65] !== e_
              ? ((e = async (e) => {
                  ;(await e_({ workspace: e })) && (U(void 0), er("profile"))
                }),
                (b[65] = e_),
                (b[66] = e))
              : (e = b[66]),
            b[67] !== R || b[68] !== $ || b[69] !== B || b[70] !== e
              ? ((t = (0, a.jsx)(em, { reviewDraft: $, checkoutSessionId: R, onSave: e }, B)),
                (b[67] = R),
                (b[68] = $),
                (b[69] = B),
                (b[70] = e),
                (b[71] = t))
              : (t = b[71]),
            t
          )
        }
        case "profile": {
          let e,
            t,
            n = ed?.name ?? void 0,
            i = en?.profile_details.username ?? void 0
          return (
            b[72] !== ec || b[73] !== eo || b[74] !== e_
              ? ((e = async (e) => {
                  let t = await e_({ profile: e })
                  t && eo ? er("invitations") : t && ec(t)
                }),
                (b[72] = ec),
                (b[73] = eo),
                (b[74] = e_),
                (b[75] = e))
              : (e = b[75]),
            b[76] !== k.userId || b[77] !== z || b[78] !== B || b[79] !== n || b[80] !== i || b[81] !== e
              ? ((t = (0, a.jsx)(
                  ea.w,
                  { reviewDraft: z, userId: k.userId, initialName: n, initialHandle: i, onSave: e },
                  B,
                )),
                (b[76] = k.userId),
                (b[77] = z),
                (b[78] = B),
                (b[79] = n),
                (b[80] = i),
                (b[81] = e),
                (b[82] = t))
              : (t = b[82]),
            t
          )
        }
        case "invitations": {
          let e, t, n, i
          return (
            b[83] !== ep || b[84] !== q
              ? ((e = q ? () => void ep() : void 0), (b[83] = ep), (b[84] = q), (b[85] = e))
              : (e = b[85]),
            b[86] !== ec || b[87] !== K || b[88] !== e_
              ? ((t = async (e, t) => {
                  if (null == K || e.length >= K) return { rows: e, error: "capacity" }
                  try {
                    let n = await e_({ invitations: e.map(eC) }, t)
                    return (n && !t.aborted && ec(n), { rows: e, error: null })
                  } catch {
                    return { rows: e, error: "save" }
                  }
                }),
                (b[86] = ec),
                (b[87] = K),
                (b[88] = e_),
                (b[89] = t))
              : (t = b[89]),
            b[90] !== ec || b[91] !== e_
              ? ((n = async (e) => {
                  let { skipped: t } = e
                  if (t) {
                    let e = await e_({ invitations: [] })
                    e && ec(e)
                  }
                }),
                (b[90] = ec),
                (b[91] = e_),
                (b[92] = n))
              : (n = b[92]),
            b[93] !== J || b[94] !== Q || b[95] !== K || b[96] !== e || b[97] !== t || b[98] !== n
              ? ((i = (0, a.jsx)(F, {
                  readState: "draft",
                  savedChoiceConflict: Q,
                  onCheckSaved: e,
                  checkoutSeatCount: K,
                  inventory: void 0,
                  isAdvancePending: J,
                  autoApprove: void 0,
                  autoApproveReadError: !1,
                  onAutoApproveChange: eN,
                  onRefreshInventory: eO,
                  onRetryAutoApprove: ev,
                  onManageInvitations: eh,
                  onSend: t,
                  onContinue: n,
                })),
                (b[93] = J),
                (b[94] = Q),
                (b[95] = K),
                (b[96] = e),
                (b[97] = t),
                (b[98] = n),
                (b[99] = i))
              : (i = b[99]),
            i
          )
        }
      }
    }
    function eC(e) {
      return e.email
    }
    function eh() {}
    function ev() {}
    function eO() {
      return Promise.resolve(void 0)
    }
    function eN() {
      return Promise.resolve()
    }
    function ey(e) {
      return e.trim().toLowerCase()
    }
  },
  KpEg(e, t, n) {
    var a = n("fo2r"),
      i = n("CLax"),
      r = n("OiCI"),
      o = n("SPnB"),
      s = n("Kwur"),
      l = n("OWtl"),
      d = n("zdnx")
    let c = (0, a.vU)(l.u, (e, { get: t }) => ({
        queryKey: ["owner-onboarding", "workspace-settings", e.userId, e.workspaceId],
        enabled: t(o.o8) === e.userId && t(r.Sk) === e.workspaceId,
        staleTime: 0,
        refetchOnMount: !0,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
        queryFn: async ({ signal: t }) => {
          ;(0, d.M)(e)
          let n = await s.Request.safeGet("/accounts/{account_id}/settings", {
            parameters: { path: { account_id: e.workspaceId }, query: { include_workspace_discovery: !0 } },
            expectedIdentity: { accountId: e.workspaceId, userId: e.userId },
            signal: t,
          })
          return ((0, d.M)(e), n)
        },
      })),
      u = (0, a.vU)(l.u, (e, { get: t, scope: n }) => ({
        queryKey: ["owner-onboarding", "workspace", e.userId, e.workspaceId],
        enabled: t(o.o8) === e.userId && t(r.Sk) === e.workspaceId,
        staleTime: 0,
        refetchOnMount: !0,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
        queryFn: async ({ signal: t }) => {
          ;(0, d.M)(e)
          let [a, r, o] = await Promise.all([
            n.queryClient.fetchQuery({ ...n.query.getOptions(i.sE, e.workspaceId), staleTime: 0 }),
            _(e, t),
            n.queryClient.fetchQuery(n.query.getOptions(c, e)),
          ])
          ;(0, d.M)(e)
          let s = a.accounts[e.workspaceId],
            l = s?.account
          if (null == l || l.account_id !== e.workspaceId || "account-owner" !== l.account_user_role)
            throw Error("Owner workspace access unavailable")
          return { account: l, entitlement: s.entitlement, metadata: r, settings: o }
        },
      }))
    async function _(e, t) {
      ;(0, d.M)(e)
      let n = await s.Request.safeGet("/accounts/{account_id}/onboarding_metadata", {
        parameters: { path: { account_id: e.workspaceId } },
        additionalHeaders: { "ChatGPT-Account-ID": e.workspaceId },
        signal: t,
      })
      return ((0, d.M)(e), n)
    }
    n.d(
      t,
      {},
      {
        DA: _,
        If: async function (e, t, n, a, i) {
          ;(0, d.M)(t)
          let r = await s.Request.safePost("/accounts/{account_id}/settings/auto_accept_requests", {
            parameters: { path: { account_id: t.workspaceId } },
            expectedIdentity: { accountId: t.workspaceId, userId: t.userId },
            requestBody: null == i ? { value: n } : { value: n, source: i, process_pending_requests: !1 },
            signal: a,
          })
          if (
            ((0, d.M)(t),
            null != i &&
              (r?.auto_accept_requests !== n ||
                ("owner_setup" === i &&
                  (!("owner_setup_join_preference_confirmed" in r) || !0 !== r.owner_setup_join_preference_confirmed))))
          )
            throw Error("Workspace settings did not confirm the saved join preference")
          let o = e.query.getData(c, t)
          ;(null != o && e.query.setData(c, t, { ...o, auto_accept_requests: r.auto_accept_requests }),
            e.queryClient.invalidateQueries({ queryKey: ["workspace-settings", t.workspaceId] }))
        },
        if: async function (e, t) {
          ;(0, d.M)(e)
          let n = await s.Request.safePatch("/accounts/{account_id}/onboarding_metadata", {
            parameters: { path: { account_id: e.workspaceId } },
            additionalHeaders: { "ChatGPT-Account-ID": e.workspaceId },
            expectedIdentity: { userId: e.userId, accountId: e.workspaceId },
            requestBody: t,
          })
          return ((0, d.M)(e), n)
        },
        jz: c,
        yh: u,
      },
    )
  },
  YQNH(e, t, n) {
    let a = (0, n("H5Qk").YK)({
      industry_technology: {
        id: "workspaceOwnerOnboarding.industry.industry_technology",
        defaultMessage: "Software & technology",
      },
      industry_retail_and_commerce: {
        id: "workspaceOwnerOnboarding.industry.industry_retail_and_commerce",
        defaultMessage: "Retail & Consumer Products",
      },
      industry_food_beverage_and_agriculture: {
        id: "workspaceOwnerOnboarding.industry.industry_food_beverage_and_agriculture",
        defaultMessage: "Food, Beverage & Agriculture",
      },
      industry_travel_and_mobility: {
        id: "workspaceOwnerOnboarding.industry.industry_travel_and_mobility",
        defaultMessage: "Travel & Mobility",
      },
      industry_financial_services: {
        id: "workspaceOwnerOnboarding.industry.industry_financial_services",
        defaultMessage: "Financial Services",
      },
      industry_healthcare: {
        id: "workspaceOwnerOnboarding.industry.industry_healthcare",
        defaultMessage: "Healthcare",
      },
      industry_life_sciences: {
        id: "workspaceOwnerOnboarding.industry.industry_life_sciences",
        defaultMessage: "Life Sciences",
      },
      industry_education: { id: "workspaceOwnerOnboarding.industry.industry_education", defaultMessage: "Education" },
      industry_media_and_entertainment: {
        id: "workspaceOwnerOnboarding.industry.industry_media_and_entertainment",
        defaultMessage: "Media & Entertainment",
      },
      industry_legal_and_professional_services: {
        id: "workspaceOwnerOnboarding.industry.industry_legal_and_professional_services",
        defaultMessage: "Professional Services",
      },
      industry_industrial_and_manufacturing: {
        id: "workspaceOwnerOnboarding.industry.industry_industrial_and_manufacturing",
        defaultMessage: "Industrial & Manufacturing",
      },
      industry_energy_and_utilities: {
        id: "workspaceOwnerOnboarding.industry.industry_energy_and_utilities",
        defaultMessage: "Energy & Utilities",
      },
      industry_logistics_and_supply_chain: {
        id: "workspaceOwnerOnboarding.industry.industry_logistics_and_supply_chain",
        defaultMessage: "Logistics & Supply Chain",
      },
      industry_real_estate: {
        id: "workspaceOwnerOnboarding.industry.industry_real_estate",
        defaultMessage: "Real Estate & Construction",
      },
      industry_telecommunications: {
        id: "workspaceOwnerOnboarding.industry.industry_telecommunications",
        defaultMessage: "Telecommunications",
      },
      industry_public_sector_and_nonprofit: {
        id: "workspaceOwnerOnboarding.industry.industry_public_sector_and_nonprofit",
        defaultMessage: "Public Sector & Nonprofit",
      },
      industry_government: {
        id: "workspaceOwnerOnboarding.industry.industry_government",
        defaultMessage: "Government",
      },
      industry_research_and_science: {
        id: "workspaceOwnerOnboarding.industry.industry_research_and_science",
        defaultMessage: "Research & Science",
      },
      industry_other: { id: "workspaceOwnerOnboarding.industry.industry_other", defaultMessage: "Other" },
      noIndustry: { id: "workspaceOwnerOnboarding.industry.none", defaultMessage: "Choose your industry" },
      savedIndustry: { id: "workspaceOwnerOnboarding.industry.keep", defaultMessage: "Keep my existing industry" },
    })
    n.d(
      t,
      {},
      {
        j: a,
        v: [
          "industry_technology",
          "industry_retail_and_commerce",
          "industry_food_beverage_and_agriculture",
          "industry_travel_and_mobility",
          "industry_financial_services",
          "industry_healthcare",
          "industry_life_sciences",
          "industry_education",
          "industry_media_and_entertainment",
          "industry_legal_and_professional_services",
          "industry_industrial_and_manufacturing",
          "industry_energy_and_utilities",
          "industry_logistics_and_supply_chain",
          "industry_real_estate",
          "industry_telecommunications",
          "industry_public_sector_and_nonprofit",
          "industry_government",
          "industry_research_and_science",
          "industry_other",
        ],
      },
    )
  },
  lBY1(e, t, n) {
    n.d(t, { N: () => g })
    var a = n("niyd"),
      i = n("yO9A"),
      r = n("V6y6"),
      o = n("fo2r"),
      s = n("AApV"),
      l = n("CLax"),
      d = n("Kwur"),
      c = n("KsNH"),
      u = n("OWtl"),
      _ = n("hZax"),
      p = n("zdnx"),
      m = n("KpEg"),
      E = n("AUdp")
    function g(e) {
      let t,
        n,
        g,
        f,
        I,
        A,
        C,
        h = (0, a.c)(26),
        v = (0, o.gh)(u.u),
        O = e.identity,
        N = (0, r.jE)()
      h[0] !== O || h[1] !== e.checkoutSessionId || h[2] !== N
        ? ((t = (0, c.UK)(N, O, e.checkoutSessionId)), (h[0] = O), (h[1] = e.checkoutSessionId), (h[2] = N), (h[3] = t))
        : (t = h[3])
      let y = t
      h[4] !== y ? ((n = () => y), (h[4] = y), (h[5] = n)) : (n = h[5])
      let [P] = (0, s.useState)(n),
        S = (0, s.useRef)(P?.draft),
        w = (0, _.Zj)("570433461"),
        b = (0, s.useRef)(null),
        R = P?.draft ? P : void 0
      ;(h[6] !== O || h[7] !== v
        ? ((g = () => ((0, p.M)(O), v.queryClient.fetchQuery({ ...v.query.getOptions(m.yh, O), staleTime: 0 }))),
          (h[6] = O),
          (h[7] = v),
          (h[8] = g))
        : (g = h[8]),
        h[9] !== P || h[10] !== e
          ? ((f = async () => {
              ;(await e.onContinue?.({ step: "workspace" }), P?.revision || P?.acknowledge())
            }),
            (h[9] = P),
            (h[10] = e),
            (h[11] = f))
          : (f = h[11]),
        h[12] !== R || h[13] !== g || h[14] !== f
          ? ((I = (0, c.W$)(R, "workspace", g, f)), (h[12] = R), (h[13] = g), (h[14] = f), (h[15] = I))
          : (I = h[15]))
      let x = I
      return (
        h[16] !== O || h[17] !== P || h[18] !== x || h[19] !== v || h[20] !== w
          ? ((A = async (e, t) => {
              var n, a
              ;(0, p.M)(O)
              let r = P?.replace
              return x(
                async (n) => {
                  let a
                  ;(0, p.M)(O)
                  let r = "conditional" === t ? T(n.settings, w) : t
                  if (P?.draft && !r && T(n.settings, w))
                    throw Error("Review the workspace discovery disclosure before saving")
                  if (null != e.logo) {
                    if (b.current?.file !== e.logo) {
                      let t = await (async function (e, t, n) {
                        ;(0, p.M)(t)
                        let a = await (0, E.QK)({
                          file_name: n.name,
                          file_size: n.size,
                          mime_type: n.type,
                          use_case: "profile_picture",
                          store_in_library: !1,
                          width: 512,
                          height: 512,
                          entry_surface: "profile_picture",
                          selection_method: "file_picker",
                        })
                        return (
                          (0, p.M)(t),
                          await (0, E.uploadChatGptFileBytes)(e, {
                            file: n,
                            fileId: a.file_id,
                            contentType: n.type,
                            fileName: n.name,
                            uploadUrl: a.upload_url,
                            requiredHeaders: a.upload_headers ?? void 0,
                            uploadStrategy: a.direct_library_upload_strategy,
                          }),
                          (0, p.M)(t),
                          await (0, E.ez)(
                            {
                              file_id: a.file_id,
                              file_name: n.name,
                              mime_type: n.type,
                              use_case: "profile_picture",
                              index_for_retrieval: !1,
                              entry_surface: "profile_picture",
                            },
                            { resolveOnProcessingCompleted: !0, unhandledMimeTypePolicy: "reject" },
                          ),
                          (0, p.M)(t),
                          a.file_id
                        )
                      })(v, O, e.logo)
                      b.current = { file: e.logo, id: t }
                    }
                    a = b.current.id
                  } else void 0 !== e.logo && (a = "")
                  let o =
                    void 0 !== a &&
                    (a !== (n.account.profile_picture_id ?? "") || ("" === a && !!n.account.profile_picture_url))
                  ;((n.account.name !== e.workspaceName || o) &&
                    ((0, p.M)(O),
                    await d.Request.safePatch("/accounts/{account_id}", {
                      parameters: { path: { account_id: O.workspaceId } },
                      expectedIdentity: { userId: O.userId, accountId: O.workspaceId },
                      additionalHeaders: { "ChatGPT-Account-ID": O.workspaceId },
                      requestBody: { name: e.workspaceName, profile_picture_id: o ? a : void 0 },
                    }),
                    (0, p.M)(O),
                    await v.query.invalidate(l.sE, O.workspaceId)),
                    (0, p.M)(O))
                  let s = await (0, m.if)(O, e.metadata),
                    c = n.settings,
                    { requestBody: u } = (0, i.o)({
                      unifiedWorkspaceName: c.unified_workspace_name,
                      enrollmentEnabled: r && !0 === c.support_workspace_discovery,
                      workspaceDiscoverable: c.workspace_discoverable,
                      discoverabilityChanged: !1,
                    })
                  if (null != u) {
                    let e = await d.Request.safePost("/accounts/{account_id}/settings/workspace_discoverable", {
                      parameters: { path: { account_id: O.workspaceId } },
                      expectedIdentity: { accountId: O.workspaceId, userId: O.userId },
                      requestBody: u,
                    })
                    ;((0, p.M)(O),
                      (c = {
                        ...c,
                        workspace_discoverable: e.workspace_discoverable,
                        unified_workspace_name: e.unified_workspace_name,
                      }),
                      v.query.setData(m.jz, O, c))
                  }
                  ;(v.query.setData(m.yh, O, {
                    ...n,
                    account: { ...n.account, name: e.workspaceName },
                    metadata: s,
                    settings: c,
                  }),
                    P?.revision && P.draft && (await P.acknowledge()))
                },
                r &&
                  S.current &&
                  ((n = S.current),
                  (a = e),
                  n.workspaceName !== a.workspaceName ||
                    n.metadata.business_name !== a.metadata.business_name ||
                    (n.metadata.industry ?? "") !== (a.metadata.industry ?? "") ||
                    (n.metadata.custom_industry ?? "") !== (a.metadata.custom_industry ?? "") ||
                    n.logo !== a.logo)
                  ? async () => {
                      ;(await r(e), (S.current = e))
                    }
                  : void 0,
              )
            }),
            (h[16] = O),
            (h[17] = P),
            (h[18] = x),
            (h[19] = v),
            (h[20] = w),
            (h[21] = A))
          : (A = h[21]),
        h[22] !== P || h[23] !== A || h[24] !== w
          ? ((C = { paidName: P, unifiedWorkspaceNameEnabled: w, save: A }),
            (h[22] = P),
            (h[23] = A),
            (h[24] = w),
            (h[25] = C))
          : (C = h[25]),
        C
      )
    }
    function T(e, t) {
      let { useUnifiedWorkspaceName: n } = (0, i.o)({
        unifiedWorkspaceName: e.unified_workspace_name,
        enrollmentEnabled: t,
        workspaceDiscoverable: e.workspace_discoverable,
        discoverabilityChanged: !1,
      })
      return !0 === e.support_workspace_discovery && e.workspace_discoverable && n
    }
  },
  IMIO(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      r = n("on57"),
      o = n("RmvK"),
      s = n("nucZ"),
      l = n("T1PX")
    ;(n("V8uZ"),
      n.d(
        t,
        {},
        {
          P: function (e) {
            let t,
              n,
              d,
              c,
              u,
              _,
              p = (0, i.c)(16),
              { children: m, className: E } = e,
              g = (0, l.I)(),
              T = (0, o.tF)()
            p[0] !== E ? ((t = (0, r.A)("flex w-full flex-col items-center", E)), (p[0] = E), (p[1] = t)) : (t = p[1])
            let f = !T
            ;(p[2] !== g ? ((n = !g && { opacity: 0, y: 7 }), (p[2] = g), (p[3] = n)) : (n = p[3]),
              p[4] === Symbol.for("react.memo_cache_sentinel") ? ((d = { opacity: 1, y: 0 }), (p[4] = d)) : (d = p[4]),
              p[5] !== g
                ? ((c = g ? { opacity: 1, y: 0 } : { opacity: 0, y: -7 }), (p[5] = g), (p[6] = c))
                : (c = p[6]))
            let I = 0.2 * !g
            return (
              p[7] !== I ? ((u = { duration: I }), (p[7] = I), (p[8] = u)) : (u = p[8]),
              p[9] !== m || p[10] !== t || p[11] !== f || p[12] !== n || p[13] !== c || p[14] !== u
                ? ((_ = (0, a.jsx)(s.P.div, {
                    className: t,
                    inert: f,
                    initial: n,
                    animate: d,
                    exit: c,
                    transition: u,
                    children: m,
                  })),
                  (p[9] = m),
                  (p[10] = t),
                  (p[11] = f),
                  (p[12] = n),
                  (p[13] = c),
                  (p[14] = u),
                  (p[15] = _))
                : (_ = p[15]),
              _
            )
          },
        },
      ))
  },
  GFe9(e, t, n) {
    let a = (0, n("H5Qk").YK)({
      engineering: { id: "work.onboarding.workArea.engineering", defaultMessage: "Engineering" },
      data_science: { id: "work.onboarding.workArea.data_science", defaultMessage: "Data Science" },
      product_management: { id: "work.onboarding.workArea.product_management", defaultMessage: "Product" },
      design: { id: "work.onboarding.workArea.design", defaultMessage: "Design" },
      marketing: { id: "work.onboarding.workArea.marketing", defaultMessage: "Marketing" },
      sales: { id: "work.onboarding.workArea.sales", defaultMessage: "Sales" },
      finance: { id: "work.onboarding.workArea.finance", defaultMessage: "Finance" },
      operations: { id: "work.onboarding.workArea.operations", defaultMessage: "Operations" },
      people_hr: { id: "work.onboarding.workArea.people_hr", defaultMessage: "People & HR" },
      legal: { id: "work.onboarding.workArea.legal", defaultMessage: "Legal" },
      student: { id: "work.onboarding.workArea.student", defaultMessage: "Student" },
      something_else: { id: "work.onboarding.workArea.something_else", defaultMessage: "Something else" },
    })
    n.d(t, {}, { V: a })
  },
  e4gl(e, t, n) {
    var a = n("fo2r"),
      i = n("ASxG"),
      r = n("OWtl")
    let o = "oai/apps/businessCheckoutSeats",
      s = i.Ikc({ checkoutSessionId: i.YjP(), quantity: i.aig().int().positive(), standardOnly: i.zMY().optional() }),
      l = (0, a.vP)(
        r.u,
        () => {
          try {
            let e = window.localStorage.getItem(o)
            return null == e ? null : s.parse(JSON.parse(e))
          } catch {
            return null
          }
        },
        { getServerSnapshot: () => null },
      )
    n.d(
      t,
      {},
      {
        B: l,
        a: function (e, t, n, a) {
          if (!Number.isSafeInteger(n) || n < 1) return
          let i = { checkoutSessionId: t, quantity: n, standardOnly: a }
          e.set(l, i)
          try {
            window.localStorage.setItem(o, JSON.stringify(i))
          } catch {}
        },
      },
    )
  },
  Wp6t(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      r = n("AApV")
    function o(e) {
      return e.intersectionRatio > 0
    }
    n.d(
      t,
      {},
      {
        U: function (e) {
          let t,
            n,
            s,
            l,
            d = (0, i.c)(9),
            c = null != e.onVisible && !1 !== e.ready,
            u = (0, r.useRef)(null)
          d[0] !== e ? ((t = (t) => e.onVisible?.(t, e.entry)), (d[0] = e), (d[1] = t)) : (t = d[1])
          let _ = (0, r.useEffectEvent)(t)
          return (
            d[2] !== c || d[3] !== _
              ? ((n = () => {
                  let e = u.current
                  if (!c || null == e) return
                  let t = e.ownerDocument,
                    n = !1,
                    a = !0,
                    i = () => a && e.isConnected && n && "visible" === t.visibilityState,
                    r = () => {
                      i() && _(i)
                    },
                    s = new IntersectionObserver(
                      (e) => {
                        ;((n = e.some(o)), r())
                      },
                      { threshold: Number.EPSILON },
                    )
                  return (
                    s.observe(e),
                    t.addEventListener("visibilitychange", r),
                    () => {
                      ;((a = !1), s.disconnect(), t.removeEventListener("visibilitychange", r))
                    }
                  )
                }),
                (d[2] = c),
                (d[3] = _),
                (d[4] = n))
              : (n = d[4]),
            d[5] !== c ? ((s = [c]), (d[5] = c), (d[6] = s)) : (s = d[6]),
            (0, r.useEffect)(n, s),
            d[7] !== e.children
              ? ((l = (0, a.jsx)("span", { ref: u, children: e.children })), (d[7] = e.children), (d[8] = l))
              : (l = d[8]),
            l
          )
        },
      },
    )
  },
}
//# sourceMappingURL=245794.0318c46c57.js.map
