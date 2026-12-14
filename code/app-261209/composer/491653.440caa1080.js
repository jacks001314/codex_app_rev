export const __rspack_esm_ids = [491653]
export const __webpack_modules__ = {
  mwYe(e, t, n) {
    var l = n("alUj")
    ;(n("AApV"),
      (t.A = (e) =>
        (0, l.jsxs)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, l.jsx)("path", {
              d: "M17.4811 9.64068C17.817 9.50499 18.2007 9.6691 18.3366 10.0049C18.4719 10.3407 18.309 10.7226 17.9733 10.8585L16.4294 11.4835C16.0934 11.6194 15.7099 11.4571 15.5739 11.1211C15.4384 10.7853 15.6005 10.4016 15.9362 10.2657L17.4811 9.64068ZM1.72819 9.8692C1.86961 9.53549 2.25581 9.37914 2.58952 9.52056L4.1237 10.171C4.45703 10.3125 4.61262 10.6978 4.47135 11.0313C4.32985 11.3647 3.94456 11.5212 3.611 11.3799L2.07682 10.7305C1.7433 10.5892 1.58717 10.2028 1.72819 9.8692ZM12.6481 5.45025C12.7895 5.11668 13.1748 4.96039 13.5085 5.10162C13.8418 5.2431 13.9982 5.62845 13.8571 5.96197L13.2067 7.49713C13.0652 7.83032 12.6798 7.98582 12.3464 7.84478C12.0126 7.70336 11.8563 7.31716 11.9977 6.98345L12.6481 5.45025ZM6.6276 5.04791C6.96346 4.91198 7.34698 5.07448 7.48307 5.41021L8.10807 6.95513C8.24403 7.29108 8.0817 7.67462 7.74577 7.8106C7.40987 7.94654 7.02634 7.78412 6.8903 7.4483L6.2653 5.90338C6.12938 5.56743 6.29167 5.18387 6.6276 5.04791Z",
              fill: "currentColor",
            }),
            (0, l.jsx)("path", {
              d: "M10.001 10.255C12.4161 10.2558 14.3745 12.2149 14.375 14.63H5.625C5.62553 12.2144 7.58523 10.255 10.001 10.255Z",
              fill: "currentColor",
            }),
            (0, l.jsx)("rect", { x: 1.875, y: 14.005, width: 16.25, height: 1.25, rx: 0.625, fill: "currentColor" }),
          ],
        })))
  },
  QEsA(e, t, n) {
    var l = n("alUj")
    ;(n("AApV"),
      (t.A = (e) =>
        (0, l.jsx)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, l.jsx)("path", {
            d: "M10 5.14295V14.8441M10 5.14295C10 1.98209 14.8475 1.94468 14.8475 5.07797L14.8473 5.1067C17.1367 5.43539 18.0436 7.54498 16.4225 9.14006C17.8633 10.5577 17.3503 13.9054 15.4449 14.6301C14.8475 17.6527 10.8056 18.4821 10 14.8441M10 5.14295C10 1.98209 5.15249 1.94468 5.15249 5.07797L5.15265 5.1067C2.86325 5.43539 1.95642 7.54498 3.57746 9.14006C2.13674 10.5577 2.64974 13.9054 4.5551 14.6301C5.15249 17.6527 9.19444 18.4821 10 14.8441",
            stroke: "currentColor",
            strokeWidth: 1.33,
            strokeLinejoin: "round",
          }),
        })))
  },
  EBMk(e, t, n) {
    n.d(t, { Y: () => E })
    var l = n("alUj"),
      i = n("niyd"),
      r = n("fo2r"),
      a = n("ygO2"),
      o = n("OWtl"),
      s = n("Uokk"),
      d = n("RNul"),
      c = n("dClc")
    function u(e) {
      let t,
        n,
        a,
        o,
        s,
        u,
        h,
        g = (0, i.c)(20),
        { onClose: b, onSignIn: v, onCancel: x, status$: y } = e,
        C = (0, r.Ul)(y)
      if ("idle" === C || "success" === C) return null
      let L = "error" === C ? "warning" : "info"
      return (
        g[0] !== C
          ? ((t = "pending" === C || "redirecting" === C ? (0, l.jsx)(d.y, { className: "icon-xxs" }) : null),
            (g[0] = C),
            (g[1] = t))
          : (t = g[1]),
        g[2] === Symbol.for("react.memo_cache_sentinel") ? ((n = (0, l.jsx)(m, {})), (g[2] = n)) : (n = g[2]),
        g[3] !== t ? ((a = (0, l.jsxs)(l.Fragment, { children: [t, n] })), (g[3] = t), (g[4] = a)) : (a = g[4]),
        g[5] !== C ? ((o = "error" === C ? (0, l.jsx)(p, {}) : void 0), (g[5] = C), (g[6] = o)) : (o = g[6]),
        g[7] !== v || g[8] !== C
          ? ((s = "redirecting" === C ? void 0 : { label: (0, l.jsx)(m, {}), onClick: v }),
            (g[7] = v),
            (g[8] = C),
            (g[9] = s))
          : (s = g[9]),
        g[10] !== x || g[11] !== C
          ? ((u = "redirecting" === C ? void 0 : { label: (0, l.jsx)(f, {}), onClick: x }),
            (g[10] = x),
            (g[11] = C),
            (g[12] = u))
          : (u = g[12]),
        g[13] !== b || g[14] !== L || g[15] !== a || g[16] !== o || g[17] !== s || g[18] !== u
          ? ((h = (0, l.jsx)(c.T, {
              level: L,
              onClose: b,
              title: a,
              description: o,
              primaryAction: s,
              secondaryAction: u,
            })),
            (g[13] = b),
            (g[14] = L),
            (g[15] = a),
            (g[16] = o),
            (g[17] = s),
            (g[18] = u),
            (g[19] = h))
          : (h = g[19]),
        h
      )
    }
    function m() {
      let e,
        t = (0, i.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(s.A, {
              id: "chatgpt.moderation.cyber.daybreak.sign_in.label",
              defaultMessage: "Sign in",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function f() {
      let e,
        t = (0, i.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(s.A, {
              id: "chatgpt.moderation.cyber.daybreak.sign_in.cancel",
              defaultMessage: "Cancel sign-in",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function p() {
      let e,
        t = (0, i.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(s.A, {
              id: "chatgpt.moderation.cyber.daybreak.sign_in.error",
              defaultMessage: "We couldn\u2019t sign you in. Try again.",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    var h = n("AApV"),
      g = n("Ot7V"),
      b = n("SGsN"),
      v = n("kfGJ"),
      x = n("SPnB"),
      y = n("ZHMx"),
      C = n("Q4dB"),
      L = n("Wd6S"),
      M = n("ld84")
    let w = (0, r.vP)(o.u, () => "idle"),
      k = new WeakMap(),
      j = new WeakMap(),
      A = (0, r.un)(o.u, ({ get: e }) => ("pending" === e(w) && e(L.Kv)?.stage === "failed" ? "error" : e(w)))
    function S(e) {
      if (
        (j.has(e.node) ||
          j.set(
            e.node,
            e
              .get(b.Id)
              .custom({
                id: "daybreak-sign-in",
                duration: 0,
                onRemove: () => j.delete(e.node),
                content: ({ close: t }) =>
                  (0, h.createElement)(u, { onClose: t, onSignIn: () => S(e), onCancel: () => P(e), status$: A }),
              }),
          ),
        k.has(e.node))
      ) {
        let t = e.get(L.Kv)
        if (t?.stage === "failed") return void L.UL.get(e.node)?.retry()
        let n = t?.authUrl ?? e.get(M.b, v.fI)?.authUrl
        return void (
          null != n && (0, g.E0)({ href: n, initiator: "open_in_browser_bridge", openTarget: "external-browser" })
        )
      }
      let t = new AbortController()
      ;(k.set(e.node, t), e.set(w, "pending"))
      let n = e.get(x.PO),
        l = e.watch(({ get: t }) => {
          let l = t(x.PO)
          l.authLoading ||
            null == n.authMethod ||
            (l.authMethod === n.authMethod &&
              (null == n.userId || null == l.userId || l.userId === n.userId) &&
              (null == n.authenticatedAccountId ||
                null == l.authenticatedAccountId ||
                l.authenticatedAccountId === n.authenticatedAccountId)) ||
            P(e)
        })
      ;(t.signal.addEventListener("abort", l, { once: !0 }),
        (async function (e, t) {
          let n = await (0, y.NR)({
            scope: e,
            signal: t,
            reauthenticate: !0,
            presentation: "banner",
            useHostedLoginSuccessPage: !0,
            useStreamlinedLogin: !1,
          })
          if (t.aborted) return "error"
          let l = new URL(n.authUrl)
          l.searchParams.set("required_auth_method", "nonexportable_hardware_key")
          let i = l.toString()
          return (n.setBrowserUrl(i) &&
            (0, g.E0)({ href: i, initiator: "open_in_browser_bridge", openTarget: "external-browser" }),
          !(await n.completion).success || t.aborted)
            ? "error"
            : (await Promise.all([
                e.queryClient.invalidateQueries({ queryKey: ["daybreak-verified-access"] }),
                e.queryClient.invalidateQueries({ queryKey: ["chatgpt-daybreak-verified-access"] }),
                e.queryClient.invalidateQueries({ queryKey: C.$ }),
              ]),
              "success")
        })(e, t.signal)
          .then(
            (n) => {
              t.signal.aborted || (e.set(w, n), "success" === n && N(e))
            },
            () => {
              t.signal.aborted || (t.abort(), e.set(w, "error"))
            },
          )
          .finally(() => {
            ;(l(), t.signal.removeEventListener("abort", l), k.get(e.node) === t && k.delete(e.node))
          }))
    }
    function P(e) {
      ;(k.get(e.node)?.abort(), k.delete(e.node), e.set(w, "idle"), N(e))
    }
    function N(e) {
      ;(j.get(e.node)?.close(), j.delete(e.node))
    }
    function E(e) {
      let t,
        n,
        s,
        d,
        c,
        u,
        h = (0, i.c)(22),
        g = (0, r.gh)(o.u),
        b = (0, r.Ul)("link" === e.presentation ? "idle" : A)
      if ("link" === e.presentation) {
        let t, n
        return (
          h[0] !== g ? ((t = () => S(g)), (h[0] = g), (h[1] = t)) : (t = h[1]),
          h[2] !== e.children || h[3] !== t
            ? ((n = (0, l.jsx)("button", {
                type: "button",
                className: "cursor-pointer text-start align-baseline text-link-primary underline underline-offset-2",
                onClick: t,
                children: e.children,
              })),
              (h[2] = e.children),
              (h[3] = t),
              (h[4] = n))
            : (n = h[4]),
          n
        )
      }
      let { size: v } = e,
        x = "pending" === b || "redirecting" === b
      return (
        h[5] !== g ? ((t = () => S(g)), (h[5] = g), (h[6] = t)) : (t = h[6]),
        h[7] === Symbol.for("react.memo_cache_sentinel") ? ((n = (0, l.jsx)(m, {})), (h[7] = n)) : (n = h[7]),
        h[8] !== x || h[9] !== v || h[10] !== t
          ? ((s = (0, l.jsx)(a.$, { color: "primary", size: v, loading: x, disabled: x, onClick: t, children: n })),
            (h[8] = x),
            (h[9] = v),
            (h[10] = t),
            (h[11] = s))
          : (s = h[11]),
        h[12] !== g || h[13] !== v || h[14] !== b
          ? ((d =
              "pending" === b || "error" === b
                ? (0, l.jsx)(a.$, { color: "ghost", size: v, onClick: () => P(g), children: (0, l.jsx)(f, {}) })
                : null),
            (h[12] = g),
            (h[13] = v),
            (h[14] = b),
            (h[15] = d))
          : (d = h[15]),
        h[16] !== b
          ? ((c = "error" === b ? (0, l.jsx)("p", { role: "alert", children: (0, l.jsx)(p, {}) }) : null),
            (h[16] = b),
            (h[17] = c))
          : (c = h[17]),
        h[18] !== s || h[19] !== d || h[20] !== c
          ? ((u = (0, l.jsxs)(l.Fragment, { children: [s, d, c] })), (h[18] = s), (h[19] = d), (h[20] = c), (h[21] = u))
          : (u = h[21]),
        u
      )
    }
  },
  ze0a(e, t, n) {
    var l = n("alUj"),
      i = n("niyd"),
      r = n("on57")
    n.d(
      t,
      {},
      {
        I: function (e) {
          let t,
            n = (0, i.c)(4),
            { children: r, fit: a } = e
          if (!a) {
            let e
            return (
              n[0] !== r ? ((e = (0, l.jsx)(l.Fragment, { children: r })), (n[0] = r), (n[1] = e)) : (e = n[1]),
              e
            )
          }
          return (
            n[2] !== r
              ? ((t = (0, l.jsx)("div", {
                  className: "basis-min min-w-min grow-2",
                  children: (0, l.jsx)("div", {
                    className:
                      "flex w-max max-w-full min-w-min items-center [max-inline-size:calc-size(max-content,round(down,100%,size))]",
                    children: r,
                  }),
                })),
                (n[2] = r),
                (n[3] = t))
              : (t = n[3]),
            t
          )
        },
        T: function (e) {
          let t,
            n,
            a,
            o,
            s,
            d,
            c,
            u,
            m = (0, i.c)(26),
            { children: f, className: p, label: h, align: g, labelClassName: b, leading: v, preferNaturalWidth: x } = e,
            y = !(void 0 !== x && x),
            C = "end" === g
          m[0] !== p || m[1] !== y || m[2] !== C
            ? ((t = (0, r.A)(
                "relative flex min-w-token-button-composer items-center",
                { "grow-2 basis-token-button-composer": y, "flex-row-reverse": C },
                p,
              )),
              (m[0] = p),
              (m[1] = y),
              (m[2] = C),
              (m[3] = t))
            : (t = m[3])
          let L = "end" === g,
            M = null != v
          ;(m[4] !== L || m[5] !== M
            ? ((n = (0, r.A)(
                "pointer-events-none absolute inset-0 flex items-center *:pointer-events-auto *:shrink-0",
                {
                  "justify-end": L,
                  "@container/composer-control-slot text-(length:--spacing-token-button-composer)": M,
                },
              )),
              (m[4] = L),
              (m[5] = M),
              (m[6] = n))
            : (n = m[6]),
            m[7] !== v
              ? ((a =
                  null != v &&
                  (0, l.jsx)("span", {
                    className:
                      "me-1 hidden w-4 shrink-0 items-center justify-center @[calc(1em+1.25rem)]/composer-control-slot:flex",
                    children: v,
                  })),
                (m[7] = v),
                (m[8] = a))
              : (a = m[8]),
            m[9] !== f || m[10] !== n || m[11] !== a
              ? ((o = (0, l.jsx)("span", {
                  className: "@container/composer-control h-token-button-composer w-px min-w-0 grow",
                  children: (0, l.jsxs)("span", { className: n, children: [a, f] }),
                })),
                (m[9] = f),
                (m[10] = n),
                (m[11] = a),
                (m[12] = o))
              : (o = m[12]))
          let w = "start" === g ? "grid grid-cols-[minmax(0,max-content)]" : "flex",
            k = b ?? "px-2"
          return (
            m[13] !== w || m[14] !== k
              ? ((s = (0, r.A)(
                  "invisible max-w-full shrink-0 items-center overflow-hidden border border-transparent text-sm leading-[18px] whitespace-nowrap",
                  w,
                  k,
                )),
                (m[13] = w),
                (m[14] = k),
                (m[15] = s))
              : (s = m[15]),
            m[16] !== v
              ? ((d = null != v && (0, l.jsx)("span", { className: "w-5 shrink-0" })), (m[16] = v), (m[17] = d))
              : (d = m[17]),
            m[18] !== h || m[19] !== s || m[20] !== d
              ? ((c = (0, l.jsxs)("span", { "aria-hidden": !0, className: s, children: [d, h] })),
                (m[18] = h),
                (m[19] = s),
                (m[20] = d),
                (m[21] = c))
              : (c = m[21]),
            m[22] !== c || m[23] !== t || m[24] !== o
              ? ((u = (0, l.jsxs)("span", { className: t, children: [o, c] })),
                (m[22] = c),
                (m[23] = t),
                (m[24] = o),
                (m[25] = u))
              : (u = m[25]),
            u
          )
        },
      },
    )
  },
  hFXd(e, t, n) {
    n.d(t, {}, { F: "ComposerNavigation" })
  },
  KLZb(e, t, n) {
    n.d(t, { K: () => z, i: () => K })
    var l = n("alUj"),
      i = n("niyd"),
      r = n("JyQW"),
      a = n("nHyq"),
      o = n("on57"),
      s = n("AApV"),
      d = n("Uokk"),
      c = n("wD9O"),
      u = n("PK5N"),
      m = n("eR8N"),
      f = n("D1U2"),
      p = n("i94V"),
      h = n("ee3l"),
      g = n("ZfnQ"),
      b = n("UGJs"),
      v = n.n(b),
      x = n("dl1g"),
      y = n("VsZQ"),
      C = n("nsuH"),
      L = n("V8uZ"),
      M = n("HgLj"),
      w = n("kGIX"),
      k = n("moNn"),
      j = n("Disy")
    let A = 1e3 * L.RH.duration,
      S = (0, p.o)({ duration: A, bounce: L.RH.bounce, keyframes: [0, 1] }),
      P = { duration: A, easing: (0, h.K)((e) => S.next(e * A).value, A), fill: "both" }
    function N(e) {
      let t,
        n,
        r,
        a,
        c,
        u,
        m,
        f,
        p,
        h,
        g,
        b,
        v,
        L,
        A = (0, i.c)(36),
        { className: S, reasoningEffort: P, shouldReduceMotion: N, useProNaming: R } = e,
        T = void 0 !== R && R,
        D = (0, y.A)()
      A[0] !== T ? ((t = (0, k.$)(T, "default")), (A[0] = T), (A[1] = t)) : (t = A[1])
      let _ = t,
        O = (0, s.useRef)(null),
        H = (0, s.useRef)(null)
      A[2] === Symbol.for("react.memo_cache_sentinel") ? ((n = []), (A[2] = n)) : (n = A[2])
      let V = (0, s.useRef)(n),
        F = (0, s.useRef)(null),
        $ = (0, s.useRef)(null)
      A[3] !== P || A[4] !== N
        ? ((r = () => {
            let e = O.current,
              t = H.current
            if (null == e || null == t) return
            let n = Array.from(t.querySelectorAll("[data-reasoning-effort]")),
              l = n.find((e) => e.dataset.reasoningEffort === P)
            if (null == l) return
            let i = parseFloat(getComputedStyle(l).width),
              r = `${P}:${i}:${N}`
            if (F.current === r) return
            let a = null != F.current && !N
            ;((F.current = r), V.current.forEach(Z))
            let o = getComputedStyle(t).getPropertyValue("--blur-xs"),
              s = [
                [e, { width: `${i}px` }],
                ...n.map((e) => [e, { opacity: e === l ? "1" : "0", filter: e === l ? "blur(0px)" : `blur(${o})` }]),
              ],
              d = a ? I() : void 0
            V.current = s.flatMap((e) => {
              let [t, n] = e
              if (!a) return (Object.assign(t.style, n), [])
              let l = getComputedStyle(t),
                i = Object.fromEntries(Object.keys(n).map((e) => [e, l.getPropertyValue(e)])),
                r = t.animate([i, n], d)
              return ((r.onfinish = () => Z(r)), [r])
            })
          }),
          (A[3] = P),
          (A[4] = N),
          (A[5] = r))
        : (r = A[5])
      let B = r,
        K = (0, s.useEffectEvent)(B)
      A[6] !== B ? ((a = () => B()), (A[6] = B), (A[7] = a)) : (a = A[7])
      let U = (0, C.wY)(a)
      ;(A[8] !== D || A[9] !== P || A[10] !== N || A[11] !== K || A[12] !== T
        ? ((c = () => {
            ;($.current?.reasoningEffort !== P ||
              $.current.shouldReduceMotion !== N ||
              $.current.useProNaming !== T ||
              $.current.intl !== D) &&
              (($.current = { reasoningEffort: P, shouldReduceMotion: N, useProNaming: T, intl: D }),
              null != F.current && K())
          }),
          (A[8] = D),
          (A[9] = P),
          (A[10] = N),
          (A[11] = K),
          (A[12] = T),
          (A[13] = c))
        : (c = A[13]),
        A[14] !== D || A[15] !== P || A[16] !== N || A[17] !== T
          ? ((u = [P, N, T, D]), (A[14] = D), (A[15] = P), (A[16] = N), (A[17] = T), (A[18] = u))
          : (u = A[18]),
        (0, s.useLayoutEffect)(c, u),
        A[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = () => () => {
              ;(V.current.forEach(E), (F.current = null))
            }),
            (f = []),
            (A[19] = m),
            (A[20] = f))
          : ((m = A[19]), (f = A[20])),
        (0, s.useLayoutEffect)(m, f),
        A[21] !== S ? ((p = (0, o.A)(j.A.ModelPickerTriggerEffortLabel, S)), (A[21] = S), (A[22] = p)) : (p = A[22]))
      let q = _[P]
      return (
        A[23] !== q
          ? ((h = (0, l.jsx)("span", { className: "sr-only", children: (0, l.jsx)(d.A, { ...q }) })),
            (A[23] = q),
            (A[24] = h))
          : (h = A[24]),
        A[25] !== U ? ((g = (0, M.P)(H, U)), (A[25] = U), (A[26] = g)) : (g = A[26]),
        A[27] !== _
          ? ((b = x.n.map((e) =>
              (0, l.jsx)(
                "span",
                {
                  className: j.A.ModelPickerTriggerEffortText,
                  "aria-hidden": !0,
                  "data-reasoning-effort": e,
                  children: (0, l.jsx)(d.A, { ..._[e] }),
                },
                e,
              ),
            )),
            (A[27] = _),
            (A[28] = b))
          : (b = A[28]),
        A[29] !== g || A[30] !== b
          ? ((v = (0, l.jsx)("span", {
              className: j.A.ModelPickerTriggerEffortViewport,
              children: (0, l.jsx)("span", { ref: g, className: j.A.ModelPickerTriggerEffortLayers, children: b }),
            })),
            (A[29] = g),
            (A[30] = b),
            (A[31] = v))
          : (v = A[31]),
        A[32] !== p || A[33] !== h || A[34] !== v
          ? ((L = (0, l.jsxs)(w.O, { ref: O, className: p, collapse: "none", children: [h, v] })),
            (A[32] = p),
            (A[33] = h),
            (A[34] = v),
            (A[35] = L))
          : (L = A[35]),
        L
      )
    }
    function E(e) {
      return e.cancel()
    }
    function R(e) {
      let t,
        n,
        r,
        a,
        c,
        u = (0, i.c)(25),
        { className: m, reasoningEffort: f, shouldReduceMotion: p, sizingOnly: h, useProNaming: g } = e,
        b = void 0 !== g && g
      u[0] !== b ? ((t = (0, k.$)(b, "default")), (u[0] = b), (u[1] = t)) : (t = u[1])
      let x = t
      ;(u[2] !== f ? ((n = [f]), (u[2] = f), (u[3] = n)) : (n = u[3]),
        u[4] !== f || u[5] !== n ? ((r = { effort: f, labels: n }), (u[4] = f), (u[5] = n), (u[6] = r)) : (r = u[6]))
      let [y, C] = (0, s.useState)(r)
      if (y.effort !== f || (p && y.labels.length > 1)) {
        let e = [f]
        ;(p || (e = h ? [y.effort, f] : v()(y.labels, [f])), C({ effort: f, labels: e }))
      }
      if (1 === y.labels.length) {
        let e, t, n
        u[7] !== m ? ((e = (0, o.A)(j.A.FittedEffortLabel, m)), (u[7] = m), (u[8] = e)) : (e = u[8])
        let i = x[f]
        return (
          u[9] !== i ? ((t = (0, l.jsx)(d.A, { ...i })), (u[9] = i), (u[10] = t)) : (t = u[10]),
          u[11] !== f || u[12] !== e || u[13] !== t
            ? ((n = (0, l.jsx)("span", { className: e, "data-reasoning-effort": f, children: t })),
              (u[11] = f),
              (u[12] = e),
              (u[13] = t),
              (u[14] = n))
            : (n = u[14]),
          n
        )
      }
      return (
        u[15] !== f || u[16] !== y
          ? ((a = () => C((e) => (e === y ? { effort: f, labels: [f] } : e))), (u[15] = f), (u[16] = y), (u[17] = a))
          : (a = u[17]),
        u[18] !== m || u[19] !== f || u[20] !== y.labels || u[21] !== h || u[22] !== a || u[23] !== b
          ? ((c = (0, l.jsx)(T, {
              useProNaming: b,
              className: m,
              reasoningEffort: f,
              labels: y.labels,
              sizingOnly: h,
              onFinish: a,
            })),
            (u[18] = m),
            (u[19] = f),
            (u[20] = y.labels),
            (u[21] = h),
            (u[22] = a),
            (u[23] = b),
            (u[24] = c))
          : (c = u[24]),
        c
      )
    }
    function T(e) {
      let t,
        n,
        r,
        a,
        c,
        u,
        m,
        f,
        p,
        h,
        g,
        b = (0, i.c)(29),
        { className: v, reasoningEffort: x, labels: y, sizingOnly: C, onFinish: L, useProNaming: M } = e
      b[0] !== M ? ((t = (0, k.$)(M, "default")), (b[0] = M), (b[1] = t)) : (t = b[1])
      let w = t,
        A = (0, s.useRef)(null),
        S = (0, s.useEffectEvent)(L)
      b[2] === Symbol.for("react.memo_cache_sentinel") ? ((n = []), (b[2] = n)) : (n = b[2])
      let P = (0, s.useRef)(n)
      ;(b[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((r = () => () => {
            ;(P.current.forEach(_), (P.current = []))
          }),
          (a = []),
          (b[3] = r),
          (b[4] = a))
        : ((r = b[3]), (a = b[4])),
        (0, s.useLayoutEffect)(r, a),
        b[5] !== S || b[6] !== y[0] || b[7] !== x || b[8] !== C
          ? ((c = () => {
              let e = A.current
              if (!e) return
              let t = Array.from(e.children, (e) => {
                  let t = getComputedStyle(e)
                  return {
                    element: e,
                    effort: e.getAttribute("data-reasoning-effort"),
                    width: parseFloat(t.width),
                    current: C ? null : { opacity: t.opacity, filter: t.filter, transform: t.transform },
                  }
                }),
                n = P.current.length > 0,
                l = n ? parseFloat(getComputedStyle(e).width) : t[0]?.width,
                i = t.find((e) => e.effort === x)?.width
              if ((P.current.forEach(D), !l || !i)) return void S()
              let r = I(),
                a = e.animate([{ width: `${l}px` }, { width: `${i}px` }], r)
              for (let e of ((P.current = [a]), t)) {
                if (null == e.current || (n && e.effort !== x && 0 === Number(e.current.opacity))) continue
                let t = (t, n) => ({
                  opacity: +!!t,
                  filter: t ? "blur(0px)" : "blur(var(--blur-xs))",
                  transform: `scale(${Math.min(1, n / e.width)})`,
                })
                P.current.push(
                  e.element.animate(
                    [
                      n && Number(e.current.opacity) > 0 ? e.current : t(!n && e.effort === y[0], l),
                      t(e.effort === x, i),
                    ],
                    r,
                  ),
                )
              }
              a.onfinish = () => S()
            }),
            (b[5] = S),
            (b[6] = y[0]),
            (b[7] = x),
            (b[8] = C),
            (b[9] = c))
          : (c = b[9]),
        b[10] !== y || b[11] !== x || b[12] !== C
          ? ((u = [y, x, C]), (b[10] = y), (b[11] = x), (b[12] = C), (b[13] = u))
          : (u = b[13]),
        (0, s.useLayoutEffect)(c, u),
        b[14] !== v ? ((m = (0, o.A)(j.A.FittedEffortLabel, v)), (b[14] = v), (b[15] = m)) : (m = b[15]))
      let N = w[x]
      if (
        (b[16] !== N
          ? ((f = (0, l.jsx)("span", { className: "sr-only", children: (0, l.jsx)(d.A, { ...N }) })),
            (b[16] = N),
            (b[17] = f))
          : (f = b[17]),
        b[18] !== w || b[19] !== y)
      ) {
        let e
        ;(b[21] !== w
          ? ((e = (e) =>
              (0, l.jsx)(
                "span",
                { className: j.A.FittedEffort, "data-reasoning-effort": e, children: (0, l.jsx)(d.A, { ...w[e] }) },
                e,
              )),
            (b[21] = w),
            (b[22] = e))
          : (e = b[22]),
          (p = y.map(e)),
          (b[18] = w),
          (b[19] = y),
          (b[20] = p))
      } else p = b[20]
      return (
        b[23] !== p
          ? ((h = (0, l.jsx)("span", { ref: A, className: j.A.FittedEffortLayers, "aria-hidden": !0, children: p })),
            (b[23] = p),
            (b[24] = h))
          : (h = b[24]),
        b[25] !== h || b[26] !== m || b[27] !== f
          ? ((g = (0, l.jsxs)("span", { className: m, children: [f, h] })),
            (b[25] = h),
            (b[26] = m),
            (b[27] = f),
            (b[28] = g))
          : (g = b[28]),
        g
      )
    }
    function D(e) {
      return e.cancel()
    }
    function _(e) {
      return e.cancel()
    }
    function I() {
      return (0, g.n)() ? P : { ...P, easing: "ease-out" }
    }
    function Z(e) {
      e.onfinish = null
      let t = e.effect instanceof KeyframeEffect ? e.effect.target : null
      ;("idle" !== e.playState && t?.isConnected && t.getClientRects().length > 0 && e.commitStyles(), e.cancel())
    }
    var O = n("ygO2"),
      H = n("HOLv"),
      V = n("mwYe"),
      F = (e) =>
        (0, l.jsx)("svg", {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, l.jsx)("path", {
            d: "M11.9125 21.4125C11.5292 21.8625 11.0292 22.0958 10.4125 22.1125C9.79586 22.1291 9.29586 21.9208 8.91252 21.4875C8.53752 21.0541 8.45836 20.4541 8.67503 19.6875L9.68752 16H4.57502C4.00836 16 3.56669 15.8375 3.25002 15.5125C2.93336 15.1791 2.77502 14.7791 2.77502 14.3125C2.77502 13.8375 2.92919 13.4125 3.23752 13.0375L12.1375 2.47497C12.5209 2.02497 13.0209 1.79164 13.6375 1.77497C14.2542 1.75831 14.75 1.96664 15.125 2.39997C15.5084 2.83331 15.5917 3.43331 15.375 4.19997L14.3125 7.99998H19.425C19.9917 7.99998 20.4334 8.16664 20.75 8.49997C21.075 8.83331 21.2375 9.23748 21.2375 9.71247C21.2375 10.1791 21.0792 10.5958 20.7625 10.9625L11.9125 21.4125Z",
            fill: "currentColor",
          }),
        }),
      $ = n("ACoE"),
      B = n("mPFM")
    function K(e) {
      let t,
        n,
        c,
        f,
        p,
        h,
        g,
        b,
        v,
        x,
        y,
        C,
        L,
        w,
        A,
        S,
        P,
        N,
        E,
        R,
        T,
        D,
        _,
        I,
        Z,
        O,
        F,
        K,
        G,
        X,
        Q,
        Y,
        J,
        ee,
        et,
        en,
        el,
        ei,
        er,
        ea,
        eo,
        es,
        ed,
        ec = (0, i.c)(117)
      ec[0] !== e
        ? (({
            color: E,
            contentRef: n,
            daybreakAnimation: c,
            fitLabel: R,
            hideLabel: T,
            isOpen: h,
            dismissing: D,
            progress: y,
            lockReason: g,
            minimumContentWidth: b,
            openLabel: x,
            selectedLabel: L,
            selectedLabelCandidate: w,
            selectedServiceTierIconKind: A,
            shortcut: S,
            shouldReduceMotion: P,
            showDaybreakIndicator: _,
            showOpenLabel: N,
            tooltipComponent: I,
            tooltipContent: F,
            "data-model-picker-guide-open": p,
            triggerRef: K,
            useProNaming: Z,
            ref: C,
            onMouseDown: v,
            "aria-describedby": f,
            "aria-haspopup": O,
            ...t
          } = e),
          (ec[0] = e),
          (ec[1] = t),
          (ec[2] = n),
          (ec[3] = c),
          (ec[4] = f),
          (ec[5] = p),
          (ec[6] = h),
          (ec[7] = g),
          (ec[8] = b),
          (ec[9] = v),
          (ec[10] = x),
          (ec[11] = y),
          (ec[12] = C),
          (ec[13] = L),
          (ec[14] = w),
          (ec[15] = A),
          (ec[16] = S),
          (ec[17] = P),
          (ec[18] = N),
          (ec[19] = E),
          (ec[20] = R),
          (ec[21] = T),
          (ec[22] = D),
          (ec[23] = _),
          (ec[24] = I),
          (ec[25] = Z),
          (ec[26] = O),
          (ec[27] = F),
          (ec[28] = K))
        : ((t = ec[1]),
          (n = ec[2]),
          (c = ec[3]),
          (f = ec[4]),
          (p = ec[5]),
          (h = ec[6]),
          (g = ec[7]),
          (b = ec[8]),
          (v = ec[9]),
          (x = ec[10]),
          (y = ec[11]),
          (C = ec[12]),
          (L = ec[13]),
          (w = ec[14]),
          (A = ec[15]),
          (S = ec[16]),
          (P = ec[17]),
          (N = ec[18]),
          (E = ec[19]),
          (R = ec[20]),
          (T = ec[21]),
          (D = ec[22]),
          (_ = ec[23]),
          (I = ec[24]),
          (Z = ec[25]),
          (O = ec[26]),
          (F = ec[27]),
          (K = ec[28]))
      let eu = void 0 === E ? "ghost" : E,
        em = void 0 !== R && R,
        ef = void 0 !== T && T,
        ep = void 0 !== D && D,
        eh = void 0 !== _ && _,
        eg = void 0 === I ? r.m.Content : I,
        eb = void 0 !== Z && Z,
        ev = void 0 === O ? "menu" : O,
        { model: ex, reasoningEffort: ey } = w,
        eC = (0, s.useId)()
      ec[29] !== eb ? ((G = (0, k.$)(eb, "default")), (ec[29] = eb), (ec[30] = G)) : (G = ec[30])
      let eL = G,
        [eM, ew] = (0, s.useState)(!1),
        ek = h && N && null == c ? x : null,
        [ej, eA] = (0, s.useState)(ek)
      ep || ej === ek || eA(ek)
      let eS = t["aria-label"] && !1 !== ev && null == ek ? eC : void 0
      ec[31] !== c ||
      ec[32] !== em ||
      ec[33] !== L ||
      ec[34] !== w ||
      ec[35] !== A ||
      ec[36] !== P ||
      ec[37] !== eh ||
      ec[38] !== eb
        ? ((X = (0, l.jsx)(z, {
            useProNaming: eb,
            daybreakAnimation: c,
            selectedLabel: L,
            selectedLabelCandidate: w,
            selectedServiceTierIconKind: A,
            shouldReduceMotion: P,
            showDaybreakIndicator: eh,
            fitLabel: em,
          })),
          (ec[31] = c),
          (ec[32] = em),
          (ec[33] = L),
          (ec[34] = w),
          (ec[35] = A),
          (ec[36] = P),
          (ec[37] = eh),
          (ec[38] = eb),
          (ec[39] = X))
        : (X = ec[39])
      let eP = X,
        eN = !h && !ep && !p && eM
      ;(ec[40] !== ep || ec[41] !== p || ec[42] !== h
        ? ((Q = (e) => ew(e && !h && !ep && !p)), (ec[40] = ep), (ec[41] = p), (ec[42] = h), (ec[43] = Q))
        : (Q = ec[43]),
        ec[44] === Symbol.for("react.memo_cache_sentinel") ? ((Y = () => ew(!1)), (ec[44] = Y)) : (Y = ec[44]))
      let eE = h ? v : void 0
      ec[45] !== f || ec[46] !== p || ec[47] !== ef || ec[48] !== eS || ec[49] !== eC
        ? ((J = ef || (p && null != eS) ? [eC, p && f].filter(Boolean).join(" ") : (f ?? eS)),
          (ec[45] = f),
          (ec[46] = p),
          (ec[47] = ef),
          (ec[48] = eS),
          (ec[49] = eC),
          (ec[50] = J))
        : (J = ec[50])
      let eR = !1 === ev ? void 0 : h,
        eT = "usage" === g ? "limited" : eu,
        eD = "desktop" === g && "rounded-full border!",
        e_ = "desktop" === g && (h ? "border-transparent!" : "border-default!"),
        eI =
          em &&
          "@max-[1px]/composer-control:w-token-button-composer @max-[1px]/composer-control:justify-center @max-[1px]/composer-control:px-0!",
        eZ = null != c && "daybreak-toggle"
      ec[51] !== eD || ec[52] !== e_ || ec[53] !== eI || ec[54] !== eZ
        ? ((ee = (0, o.A)("max-w-full min-w-0", eD, e_, eI, eZ)),
          (ec[51] = eD),
          (ec[52] = e_),
          (ec[53] = eI),
          (ec[54] = eZ),
          (ec[55] = ee))
        : (ee = ec[55])
      let eO = c && (c.enabled ? "on" : "off"),
        eH = P || void 0
      ec[56] !== c
        ? ((et = (e) => {
            e.target instanceof HTMLElement &&
              e.target.dataset.daybreakAnimationEnd === e.currentTarget.dataset.daybreakAnimation &&
              c?.onComplete()
          }),
          (ec[56] = c),
          (ec[57] = et))
        : (et = ec[57])
      let eV = h ? "open" : "closed"
      ;(ec[58] !== C || ec[59] !== K
        ? ((en = (0, M.P)(C, K)), (ec[58] = C), (ec[59] = K), (ec[60] = en))
        : (en = ec[60]),
        ec[61] !== c
          ? ((el = c?.enabled === !0 ? (0, l.jsx)(u.N, {}, c.id) : null), (ec[61] = c), (ec[62] = el))
          : (el = ec[62]),
        ec[63] !== g || ec[64] !== ek
          ? ((ei =
              "usage" === g || ("desktop" === g && null == ek)
                ? (0, l.jsx)(H.I, {
                    "aria-hidden": !0,
                    asset: a.U,
                    className: (0, o.A)("shrink-0", "desktop" === g && "text-tip"),
                  })
                : null),
            (ec[63] = g),
            (ec[64] = ek),
            (ec[65] = ei))
          : (ei = ec[65]),
        ec[66] !== c ||
        ec[67] !== eL ||
        ec[68] !== em ||
        ec[69] !== ef ||
        ec[70] !== g ||
        ec[71] !== ex ||
        ec[72] !== ey ||
        ec[73] !== L ||
        ec[74] !== w.modelLabel ||
        ec[75] !== eC ||
        ec[76] !== eh
          ? ((er =
              (ef || em) &&
              (0, l.jsxs)("span", {
                className: em ? "inline-flex @[1px]/composer-control:hidden" : "contents",
                children: [
                  null != c
                    ? (0, l.jsx)(
                        u.n,
                        { className: (0, o.A)("icon-leading", "text-tertiary animate-(--daybreak-tint-animation)") },
                        c.id,
                      )
                    : null,
                  eh && null == c
                    ? (0, l.jsx)(V.A, {
                        "aria-hidden": !0,
                        className: "icon-leading text-tertiary",
                        "data-daybreak-indicator": !0,
                      })
                    : null,
                  (g && em) || eh || null != c
                    ? null
                    : (0, s.createElement)((0, B.s)(ey), {
                        "aria-hidden": !0,
                        className: "icon-leading text-tertiary",
                      }),
                  (0, l.jsx)("span", {
                    id: eC,
                    className: "sr-only",
                    children:
                      L ??
                      (0, l.jsxs)(l.Fragment, {
                        children: [
                          (0, l.jsx)(m.P, { model: ex, displayName: w.modelLabel, stripGptPrefix: !0 }),
                          "auto" !== ex
                            ? (0, l.jsxs)(l.Fragment, { children: [" ", (0, l.jsx)(d.A, { ...eL[ey] })] })
                            : null,
                        ],
                      }),
                  }),
                ],
              })),
            (ec[66] = c),
            (ec[67] = eL),
            (ec[68] = em),
            (ec[69] = ef),
            (ec[70] = g),
            (ec[71] = ex),
            (ec[72] = ey),
            (ec[73] = L),
            (ec[74] = w.modelLabel),
            (ec[75] = eC),
            (ec[76] = eh),
            (ec[77] = er))
          : (er = ec[77]),
        ec[78] !== n ||
        ec[79] !== em ||
        ec[80] !== ef ||
        ec[81] !== h ||
        ec[82] !== eS ||
        ec[83] !== b ||
        ec[84] !== ej ||
        ec[85] !== y ||
        ec[86] !== eP ||
        ec[87] !== P
          ? ((ea =
              !ef &&
              (0, l.jsx)("span", {
                className: em ? "hidden @[1px]/composer-control:inline-flex" : "contents",
                children: (0, l.jsx)($.m, {
                  categoryLabel: null,
                  collapse: "none",
                  icon: null,
                  indicator: "none",
                  selectedValue: (0, l.jsx)("span", {
                    className: j.A.ModelPickerTriggerContent,
                    ref: n,
                    style: null != ej && null != b ? { minWidth: b } : void 0,
                    children: em
                      ? eP
                      : (0, l.jsx)(q, {
                          isOpen: h,
                          initialWidth: b,
                          placeholder: ej,
                          progress: null == ej || P ? void 0 : y,
                          children: eP,
                        }),
                  }),
                  selectedValueId: em ? void 0 : eS,
                  selectedValueViewport: "expanded",
                  observeOverflow: !em,
                  foreground: "tertiary",
                }),
              })),
            (ec[78] = n),
            (ec[79] = em),
            (ec[80] = ef),
            (ec[81] = h),
            (ec[82] = eS),
            (ec[83] = b),
            (ec[84] = ej),
            (ec[85] = y),
            (ec[86] = eP),
            (ec[87] = P),
            (ec[88] = ea))
          : (ea = ec[88]),
        ec[89] !== t ||
        ec[90] !== ef ||
        ec[91] !== ev ||
        ec[92] !== ey ||
        ec[93] !== eE ||
        ec[94] !== J ||
        ec[95] !== eR ||
        ec[96] !== eT ||
        ec[97] !== ee ||
        ec[98] !== eO ||
        ec[99] !== eH ||
        ec[100] !== et ||
        ec[101] !== eV ||
        ec[102] !== en ||
        ec[103] !== el ||
        ec[104] !== ei ||
        ec[105] !== er ||
        ec[106] !== ea
          ? ((eo = (0, l.jsx)(r.m.Trigger, {
              onPointerDownCapture: Y,
              onFocus: U,
              children: (0, l.jsxs)(W, {
                ...t,
                onMouseDown: eE,
                descriptionId: J,
                "aria-expanded": eR,
                "aria-haspopup": ev,
                size: "composer",
                uniform: ef,
                color: eT,
                className: ee,
                "data-daybreak-animation": eO,
                "data-daybreak-reduced-motion": eH,
                onAnimationEnd: et,
                "data-composer-navigation-target": "reasoning",
                "data-selected-reasoning-effort": ey,
                "data-state": eV,
                ref: en,
                children: [el, ei, er, ea],
              }),
            })),
            (ec[89] = t),
            (ec[90] = ef),
            (ec[91] = ev),
            (ec[92] = ey),
            (ec[93] = eE),
            (ec[94] = J),
            (ec[95] = eR),
            (ec[96] = eT),
            (ec[97] = ee),
            (ec[98] = eO),
            (ec[99] = eH),
            (ec[100] = et),
            (ec[101] = eV),
            (ec[102] = en),
            (ec[103] = el),
            (ec[104] = ei),
            (ec[105] = er),
            (ec[106] = ea),
            (ec[107] = eo))
          : (eo = ec[107]))
      let eF = F ?? x
      return (
        ec[108] !== eg || ec[109] !== S || ec[110] !== eF
          ? ((es = (0, l.jsx)(eg, { shortcut: S, children: eF })),
            (ec[108] = eg),
            (ec[109] = S),
            (ec[110] = eF),
            (ec[111] = es))
          : (es = ec[111]),
        ec[112] !== eN || ec[113] !== Q || ec[114] !== eo || ec[115] !== es
          ? ((ed = (0, l.jsxs)(r.m.Root, {
              open: eN,
              onOpenChange: Q,
              delayDuration: 150,
              disableHoverableContent: !0,
              children: [eo, es],
            })),
            (ec[112] = eN),
            (ec[113] = Q),
            (ec[114] = eo),
            (ec[115] = es),
            (ec[116] = ed))
          : (ed = ec[116]),
        ed
      )
    }
    function U(e) {
      e.target.matches(":focus-visible") || e.preventDefault()
    }
    function q(e) {
      let t,
        n,
        r,
        a,
        d,
        u,
        m = (0, i.c)(24),
        { children: f, isOpen: p, initialWidth: h, placeholder: g, progress: b } = e,
        v = (0, c.dz)(),
        x = (0, s.useRef)(null),
        y = (0, s.useRef)(null),
        C = (0, s.useRef)(null),
        L = p ? null : f,
        [M, w] = (0, s.useState)(L)
      ;(p && null != b) || M === L || w(L)
      let k = null != M && null != b
      if (
        (m[0] !== h || m[1] !== p || m[2] !== b || m[3] !== v
          ? ((t = () => {
              let e = x.current,
                t = y.current,
                n = C.current
              if (null == b || null == t || null == n || null == e) return
              let l = h ?? (0, c.Ud)(n.getBoundingClientRect().width, v),
                i = (0, c.Ud)(t.getBoundingClientRect().width, v),
                r = (r) => {
                  ;((e.style.width = `${l + (i - l) * r}px`),
                    (t.style.opacity = String(Math.max(0, 2 * r - 1))),
                    (n.style.opacity = String(Math.max(0, 1 - 2 * r))),
                    1 === r && p && w(null))
                }
              r(b.get())
              let a = b.on("change", r)
              return () => {
                ;(a(), (e.style.width = ""), (t.style.opacity = ""))
              }
            }),
            (m[0] = h),
            (m[1] = p),
            (m[2] = b),
            (m[3] = v),
            (m[4] = t))
          : (t = m[4]),
        m[5] !== h || m[6] !== p || m[7] !== b || m[8] !== M || m[9] !== v
          ? ((n = [h, b, M, v, p]), (m[5] = h), (m[6] = p), (m[7] = b), (m[8] = M), (m[9] = v), (m[10] = n))
          : (n = m[10]),
        (0, s.useLayoutEffect)(t, n),
        null == g)
      )
        return f
      let A = k && j.A.ModelPickerTriggerOpeningLabel
      m[11] !== A ? ((r = (0, o.A)(j.A.ModelPickerTriggerPlaceholder, A)), (m[11] = A), (m[12] = r)) : (r = m[12])
      let S = !p
      return (
        m[13] !== g || m[14] !== r || m[15] !== S
          ? ((a = (0, l.jsx)("span", { className: r, "aria-hidden": S, ref: y, children: g })),
            (m[13] = g),
            (m[14] = r),
            (m[15] = S),
            (m[16] = a))
          : (a = m[16]),
        m[17] !== k || m[18] !== p || m[19] !== M
          ? ((d =
              k &&
              (0, l.jsx)("span", {
                "aria-hidden": p,
                className: (0, o.A)(j.A.ModelPickerTriggerOutgoingLabel, j.A.ModelPickerTriggerOpeningLabel),
                ref: C,
                children: M,
              })),
            (m[17] = k),
            (m[18] = p),
            (m[19] = M),
            (m[20] = d))
          : (d = m[20]),
        m[21] !== a || m[22] !== d
          ? ((u = (0, l.jsxs)("span", { className: "relative min-w-0 overflow-clip", ref: x, children: [a, d] })),
            (m[21] = a),
            (m[22] = d),
            (m[23] = u))
          : (u = m[23]),
        u
      )
    }
    function z(e) {
      let t,
        n,
        r,
        a,
        s,
        d,
        c,
        p,
        h = (0, i.c)(36),
        {
          daybreakAnimation: g,
          selectedLabel: b,
          selectedLabelCandidate: v,
          selectedServiceTierIconKind: x,
          shouldReduceMotion: y,
          showDaybreakIndicator: C,
          fitLabel: L,
          sizingOnly: M,
          useProNaming: w,
        } = e,
        k = void 0 === x ? null : x,
        A = void 0 !== C && C,
        S = void 0 !== L && L,
        P = void 0 !== M && M,
        E = void 0 !== w && w,
        { model: T, reasoningEffort: D } = v,
        _ = null != g ? "animate-(--daybreak-tint-animation) text-tertiary" : void 0
      return (
        h[0] !== g
          ? ((t =
              null != g
                ? (0, l.jsx)(
                    u.n,
                    {
                      className: (0, o.A)(
                        j.A.ModelPickerTriggerInlineModeIcon,
                        "text-default animate-(--daybreak-tint-animation)",
                      ),
                    },
                    g.id,
                  )
                : null),
            (h[0] = g),
            (h[1] = t))
          : (t = h[1]),
        h[2] !== g || h[3] !== A
          ? ((n =
              A && null == g
                ? (0, l.jsx)(V.A, {
                    "aria-hidden": !0,
                    className: j.A.ModelPickerTriggerInlineModeIcon,
                    "data-daybreak-indicator": !0,
                  })
                : null),
            (h[2] = g),
            (h[3] = A),
            (h[4] = n))
          : (n = h[4]),
        h[5] !== g || h[6] !== k || h[7] !== A
          ? ((r =
              A || null != g || "fast" !== k
                ? null
                : (0, l.jsx)(F, { "aria-hidden": !0, className: j.A.ModelPickerTriggerInlineModeIcon })),
            (h[5] = g),
            (h[6] = k),
            (h[7] = A),
            (h[8] = r))
          : (r = h[8]),
        h[9] !== g || h[10] !== k || h[11] !== A
          ? ((a =
              A || null != g || "fast" === k
                ? null
                : (0, l.jsx)(f.Z, { className: j.A.ModelPickerTriggerInlineModeIcon, iconKind: k })),
            (h[9] = g),
            (h[10] = k),
            (h[11] = A),
            (h[12] = a))
          : (a = h[12]),
        h[13] !== g || h[14] !== b || h[15] !== v.model || h[16] !== v.modelLabel
          ? ((s =
              null == b
                ? (0, l.jsx)("span", {
                    className: (0, o.A)(
                      j.A.ModelPickerTriggerModelLabel,
                      null != g && "text-default animate-(--daybreak-tint-animation)",
                    ),
                    "data-model-selection-label": v.model,
                    children: (0, l.jsx)(m.P, {
                      model: v.model,
                      displayName: v.modelLabel,
                      labelClassName: j.A.ModelPickerTriggerModelText,
                      stripGptPrefix: !0,
                    }),
                  })
                : (0, l.jsx)("span", {
                    className: (0, o.A)(
                      "min-w-0 truncate",
                      null != g && "text-default animate-(--daybreak-tint-animation)",
                    ),
                    children: b,
                  })),
            (h[13] = g),
            (h[14] = b),
            (h[15] = v.model),
            (h[16] = v.modelLabel),
            (h[17] = s))
          : (s = h[17]),
        h[18] !== s || h[19] !== t || h[20] !== n || h[21] !== r || h[22] !== a
          ? ((d = (0, l.jsxs)("span", { className: j.A.ModelPickerTriggerModelGroup, children: [t, n, r, a, s] })),
            (h[18] = s),
            (h[19] = t),
            (h[20] = n),
            (h[21] = r),
            (h[22] = a),
            (h[23] = d))
          : (d = h[23]),
        h[24] !== _ ||
        h[25] !== S ||
        h[26] !== T ||
        h[27] !== D ||
        h[28] !== b ||
        h[29] !== y ||
        h[30] !== P ||
        h[31] !== E
          ? ((c =
              null == b &&
              "auto" !== T &&
              (0, l.jsxs)(l.Fragment, {
                children: [
                  "\xa0",
                  S
                    ? (0, l.jsx)(R, {
                        useProNaming: E,
                        sizingOnly: P,
                        className: _,
                        reasoningEffort: D,
                        shouldReduceMotion: y,
                      })
                    : (0, l.jsx)(N, { useProNaming: E, className: _, reasoningEffort: D, shouldReduceMotion: y }),
                ],
              })),
            (h[24] = _),
            (h[25] = S),
            (h[26] = T),
            (h[27] = D),
            (h[28] = b),
            (h[29] = y),
            (h[30] = P),
            (h[31] = E),
            (h[32] = c))
          : (c = h[32]),
        h[33] !== d || h[34] !== c
          ? ((p = (0, l.jsxs)("span", { className: j.A.ModelPickerTriggerLabel, children: [d, c] })),
            (h[33] = d),
            (h[34] = c),
            (h[35] = p))
          : (p = h[35]),
        p
      )
    }
    function W(e) {
      let t,
        n,
        r,
        a,
        o = (0, i.c)(9)
      return (
        o[0] !== e ? (({ descriptionId: t, ...n } = e), (o[0] = e), (o[1] = t), (o[2] = n)) : ((t = o[1]), (n = o[2])),
        o[3] !== t || o[4] !== n
          ? ((r = [t, n["aria-describedby"]].filter(Boolean).join(" ") || void 0), (o[3] = t), (o[4] = n), (o[5] = r))
          : (r = o[5]),
        o[6] !== n || o[7] !== r
          ? ((a = (0, l.jsx)(O.$, { ...n, "aria-describedby": r })), (o[6] = n), (o[7] = r), (o[8] = a))
          : (a = o[8]),
        a
      )
    }
  },
  erx1(e, t, n) {
    var l = n("alUj"),
      i = n("niyd"),
      r = n("on57"),
      a = n("kCJ5"),
      o = n("hZX8"),
      s = n("gLTP"),
      d = n("AApV"),
      c = n("Uokk"),
      u = n("wD9O"),
      m = n("I6CU"),
      f = n("rB0a"),
      p = n("bVeK"),
      h = n("V8uZ"),
      g = n("HgLj"),
      b = n("Lhpx"),
      v = n("QpxR"),
      x = n("EGCJ"),
      y = n("ze0a"),
      C = n("KLZb"),
      L = n("A3YJ"),
      M = n("Disy")
    let w = { duration: 0.15, ease: h.Yw }
    function k() {
      return !1
    }
    n.d(
      t,
      {},
      {
        Y: function (e) {
          let t,
            n,
            h,
            j,
            A,
            S,
            P,
            N,
            E,
            R,
            T,
            D,
            _,
            I,
            Z,
            O,
            H,
            V,
            F,
            $,
            B,
            K,
            U,
            q,
            z,
            W,
            G,
            X,
            Q,
            Y = (0, i.c)(154),
            {
              align: J,
              compactAutoModel: ee,
              contentRef: et,
              portalContainer: en,
              contentWidth: el,
              disabled: ei,
              guide: er,
              initialPowerSelectionId: ea,
              isExplicitModelSelection: eo,
              stackLabels: es,
              menuFooter: ed,
              menuHeader: ec,
              menuView: eu,
              modelListConfig: em,
              selectionTiming: ef,
              openTiming: ep,
              modelSelectionDisabled: eh,
              onCloseAutoFocus: eg,
              onCommitPower: eb,
              onCancelPower: ev,
              onStartPower: ex,
              onEscapeKeyDown: ey,
              onInteractOutside: eC,
              onOpenChange: eL,
              onConfirmCurrentSelection: eM,
              onSelectComplete: ew,
              onSelectPower: ek,
              onSelectServiceTier: ej,
              onToggleMenuView: eA,
              open: eS,
              sliderSections: eP,
              powerSelectionDisabled: eN,
              powerSelections: eE,
              reasoningEffortTooltip: eR,
              selectedLabelCandidate: eT,
              selectedPowerSelection: eD,
              selectedServiceTier: e_,
              serviceTierOptions: eI,
              serviceTierOptionsLoading: eZ,
              showAutoModeSlider: eO,
              isMergedPicker: eH,
              shouldReduceMotion: eV,
              triggerConfig: eF,
              useProNaming: e$,
            } = e,
            eB = void 0 === J ? "end" : J,
            eK = void 0 !== eo && eo,
            eU = void 0 !== eh && eh,
            eq = void 0 !== eN && eN,
            ez = void 0 === e_ ? null : e_
          Y[0] !== eI ? ((t = void 0 === eI ? [] : eI), (Y[0] = eI), (Y[1] = t)) : (t = Y[1])
          let eW = t,
            eG = void 0 !== eZ && eZ,
            eX = void 0 !== eO && eO,
            eQ = void 0 !== eH && eH,
            eY = void 0 !== e$ && e$,
            eJ = (0, u.dz)(),
            { presentation: e1, container: e0 } = (0, d.use)(v.x),
            e5 = (0, d.use)(x.a),
            { triggerRef: e4 } = eF,
            e2 = (0, d.useRef)(null),
            e3 = (0, d.useRef)(!1),
            [e7, e6] = (0, d.useState)(),
            e8 = (0, a.d)(0)
          Y[2] !== e8
            ? ((n = () => ({ subscribe: (e) => e8.on("change", e), getSnapshot: () => e8.get() > 0 })),
              (Y[2] = e8),
              (Y[3] = n))
            : (n = Y[3])
          let [e9] = (0, d.useState)(n),
            te = (0, d.useSyncExternalStore)(e9.subscribe, !eQ || eS || eV ? k : e9.getSnapshot, k),
            tt = (0, d.useRef)(null)
          Y[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((h = function (e) {
                null != tt.current && (tt.current.style.opacity = 1 === e ? "" : String(e))
              }),
              (Y[4] = h))
            : (h = Y[4])
          let tn = h
          Y[5] !== e8
            ? ((j = function (e) {
                ;(tn(1), (tt.current = e), tn(e8.get()))
              }),
              (Y[5] = e8),
              (Y[6] = j))
            : (j = Y[6])
          let tl = j
          ;((0, o.L)(e8, "change", tn),
            Y[7] !== e0 ||
            Y[8] !== te ||
            Y[9] !== eQ ||
            Y[10] !== eS ||
            Y[11] !== en ||
            Y[12] !== e1 ||
            Y[13] !== e8 ||
            Y[14] !== e4
              ? ((A = () => {
                  var e
                  let t,
                    n,
                    l,
                    i,
                    r = tt.current
                  if (!eQ || eS || !r) return
                  let a = r.closest("[data-radix-popper-content-wrapper]"),
                    o = "pane" === e1 && r.contains(document.activeElement) ? e4?.current : null,
                    s = te
                      ? ((t = (e = r).querySelector("[data-model-picker-list]")),
                        (n = t?.scrollTop),
                        (l = e.getAnimations?.({ subtree: !0 }).map((e) => ({ animation: e, time: e.currentTime }))),
                        () => {
                          if (l?.length) {
                            for (let t of e.getAnimations({ subtree: !0 })) t.cancel()
                            for (let { animation: e, time: t } of l) null != t && (e.pause(), (e.currentTime = t))
                          }
                          t && n && (t.scrollTop = n)
                        })
                      : void 0,
                    d = !1
                  return (
                    queueMicrotask(() => {
                      d ||
                        !a ||
                        a.isConnected ||
                        (o?.isConnected &&
                          document.hasFocus() &&
                          document.activeElement === document.body &&
                          o.focus({ preventScroll: !0 }),
                        s &&
                          ((a.inert = !0),
                          (r.inert = !0),
                          r.setAttribute("aria-hidden", "true"),
                          (tt.current = r),
                          (r.style.opacity = String(e8.get())),
                          (e0 ?? en ?? document.body).append(a),
                          s(),
                          (i = a)))
                    }),
                    () => {
                      ;((d = !0), i && tt.current === r && (tt.current = null), i?.remove())
                    }
                  )
                }),
                (S = [e0, te, eQ, eS, en, e1, e8, e4]),
                (Y[7] = e0),
                (Y[8] = te),
                (Y[9] = eQ),
                (Y[10] = eS),
                (Y[11] = en),
                (Y[12] = e1),
                (Y[13] = e8),
                (Y[14] = e4),
                (Y[15] = A),
                (Y[16] = S))
              : ((A = Y[15]), (S = Y[16])),
            (0, d.useLayoutEffect)(A, S),
            Y[17] !== eQ || Y[18] !== eS || Y[19] !== e8 || Y[20] !== eV
              ? ((P = () => {
                  let e = +!!eS
                  return !eV && (eS || eQ) ? (e8.get() !== e ? (0, L.e)(e8, e, w, eS) : void 0) : void e8.jump(e)
                }),
                (N = [eS, e8, eV, eQ]),
                (Y[17] = eQ),
                (Y[18] = eS),
                (Y[19] = e8),
                (Y[20] = eV),
                (Y[21] = P),
                (Y[22] = N))
              : ((P = Y[21]), (N = Y[22])),
            (0, d.useLayoutEffect)(P, N))
          let ti =
            !(null != eD && (eE.length >= 2 || (null != eF.lockReason && 1 === eE.length))) &&
            (null == ej || eW.length < 2)
              ? "advanced"
              : eu
          Y[23] !== eF
            ? (({ openLabel: E, leadingAccessory: R, ...T } = eF), (Y[23] = eF), (Y[24] = E), (Y[25] = R), (Y[26] = T))
            : ((E = Y[24]), (R = Y[25]), (T = Y[26]))
          let tr = eT.model === ee ? void 0 : E
          Y[27] !== ei ||
          Y[28] !== eL ||
          Y[29] !== ep ||
          Y[30] !== eF.fitLabel ||
          Y[31] !== eF.hideLabel ||
          Y[32] !== eJ
            ? ((D = function (e) {
                if (e && ei) return
                let t = e && null != ep ? performance.now() : void 0
                if (e && !eF.fitLabel) {
                  let e = e2.current
                  eF.hideLabel || null == e || e6((0, u.Ud)(e.getBoundingClientRect().width, eJ))
                } else e6(void 0)
                eL(e, t)
              }),
              (Y[27] = ei),
              (Y[28] = eL),
              (Y[29] = ep),
              (Y[30] = eF.fitLabel),
              (Y[31] = eF.hideLabel),
              (Y[32] = eJ),
              (Y[33] = D))
            : (D = Y[33])
          let ta = D,
            to = "desktop" === eF.lockReason,
            ts = eQ || "expanded" === el,
            td = eS ? ep : void 0
          ;(Y[34] !== ta ? ((_ = () => ta(!1)), (Y[34] = ta), (Y[35] = _)) : (_ = Y[35]),
            Y[36] !== ti ||
            Y[37] !== ee ||
            Y[38] !== ea ||
            Y[39] !== eK ||
            Y[40] !== eQ ||
            Y[41] !== ed ||
            Y[42] !== ec ||
            Y[43] !== em ||
            Y[44] !== eU ||
            Y[45] !== ev ||
            Y[46] !== eb ||
            Y[47] !== eM ||
            Y[48] !== ew ||
            Y[49] !== ek ||
            Y[50] !== ej ||
            Y[51] !== ex ||
            Y[52] !== eA ||
            Y[53] !== eS ||
            Y[54] !== eq ||
            Y[55] !== eE ||
            Y[56] !== eR ||
            Y[57] !== eT.model ||
            Y[58] !== eT.modelLabel ||
            Y[59] !== eD ||
            Y[60] !== ez ||
            Y[61] !== ef ||
            Y[62] !== eW ||
            Y[63] !== eG ||
            Y[64] !== eV ||
            Y[65] !== eX ||
            Y[66] !== eP ||
            Y[67] !== es ||
            Y[68] !== td ||
            Y[69] !== _ ||
            Y[70] !== eF.lockReason ||
            Y[71] !== e4 ||
            Y[72] !== eY
              ? ((I = (0, l.jsx)(m.e, {
                  useProNaming: eY,
                  active: eS,
                  openTiming: td,
                  selectionTiming: ef,
                  triggerRef: e4,
                  compactAutoModel: ee,
                  initialPowerSelectionId: ea,
                  isExplicitModelSelection: eK,
                  stackLabels: es,
                  menuFooter: ed,
                  menuHeader: ec,
                  menuView: ti,
                  modelListConfig: em,
                  modelSelectionDisabled: eU,
                  onClosePicker: _,
                  onCommitPower: eb,
                  onStartPower: ex,
                  onCancelPower: ev,
                  onConfirmCurrentSelection: eM,
                  onSelectComplete: ew,
                  onSelectPower: ek,
                  onSelectServiceTier: ej,
                  onToggleMenuView: eA,
                  powerSelectionDisabled: eq,
                  sliderSections: eP,
                  powerSelections: eE,
                  reasoningEffortTooltip: eR,
                  fallbackModelLabel: eT.modelLabel,
                  selectedModel: eT.model,
                  selectedPowerSelection: eD,
                  selectedServiceTier: ez,
                  serviceTierOptions: eW,
                  serviceTierOptionsLoading: eG,
                  showAutoModeSlider: eX,
                  lockReason: eF.lockReason,
                  isMergedPicker: eQ,
                  shouldReduceMotion: eV,
                })),
                (Y[36] = ti),
                (Y[37] = ee),
                (Y[38] = ea),
                (Y[39] = eK),
                (Y[40] = eQ),
                (Y[41] = ed),
                (Y[42] = ec),
                (Y[43] = em),
                (Y[44] = eU),
                (Y[45] = ev),
                (Y[46] = eb),
                (Y[47] = eM),
                (Y[48] = ew),
                (Y[49] = ek),
                (Y[50] = ej),
                (Y[51] = ex),
                (Y[52] = eA),
                (Y[53] = eS),
                (Y[54] = eq),
                (Y[55] = eE),
                (Y[56] = eR),
                (Y[57] = eT.model),
                (Y[58] = eT.modelLabel),
                (Y[59] = eD),
                (Y[60] = ez),
                (Y[61] = ef),
                (Y[62] = eW),
                (Y[63] = eG),
                (Y[64] = eV),
                (Y[65] = eX),
                (Y[66] = eP),
                (Y[67] = es),
                (Y[68] = td),
                (Y[69] = _),
                (Y[70] = eF.lockReason),
                (Y[71] = e4),
                (Y[72] = eY),
                (Y[73] = I))
              : (I = Y[73]))
          let tc = I
          Y[74] !== eT ||
          Y[75] !== eV ||
          Y[76] !== eF.daybreakAnimation ||
          Y[77] !== eF.fitLabel ||
          Y[78] !== eF.selectedLabel ||
          Y[79] !== eF.selectedServiceTierIconKind ||
          Y[80] !== eF.showDaybreakIndicator ||
          Y[81] !== eY
            ? ((Z = {
                useProNaming: eY,
                daybreakAnimation: eF.daybreakAnimation,
                selectedLabel: eF.selectedLabel,
                selectedLabelCandidate: eT,
                selectedServiceTierIconKind: eF.selectedServiceTierIconKind,
                shouldReduceMotion: eV,
                showDaybreakIndicator: eF.showDaybreakIndicator,
                fitLabel: eF.fitLabel,
              }),
              (Y[74] = eT),
              (Y[75] = eV),
              (Y[76] = eF.daybreakAnimation),
              (Y[77] = eF.fitLabel),
              (Y[78] = eF.selectedLabel),
              (Y[79] = eF.selectedServiceTierIconKind),
              (Y[80] = eF.showDaybreakIndicator),
              (Y[81] = eY),
              (Y[82] = Z))
            : (Z = Y[82])
          let tu = Z
          Y[83] !== tu ? ((O = (0, l.jsx)(C.K, { ...tu })), (Y[83] = tu), (Y[84] = O)) : (O = Y[84])
          let tm = eF["aria-label"]
          Y[85] === Symbol.for("react.memo_cache_sentinel") ? ((H = (0, l.jsx)(p.UBC, {})), (Y[85] = H)) : (H = Y[85])
          let tf = ei || eU || er?.modelSlug === eT.model ? null : er,
            tp = (0, b.ot)(eJ) + 3,
            th = !ts && "work" === el && M.A.ModelPickerDropdownContentWork,
            tg = ts && M.A.ModelPickerDropdownContentExpanded
          ;(Y[86] !== to || Y[87] !== th || Y[88] !== tg
            ? ((V = (0, r.A)(M.A.ModelPickerDropdownContent, th, tg, to && [M.A.DesktopReasoning, "rounded-[28px]!"])),
              (Y[86] = to),
              (Y[87] = th),
              (Y[88] = tg),
              (Y[89] = V))
            : (V = Y[89]),
            Y[90] !== tl || Y[91] !== et || Y[92] !== eQ || Y[93] !== eS
              ? ((F = eS || eQ ? (e) => (0, g.P)(et, tl)(e) : et),
                (Y[90] = tl),
                (Y[91] = et),
                (Y[92] = eQ),
                (Y[93] = eS),
                (Y[94] = F))
              : (F = Y[94]),
            Y[95] === Symbol.for("react.memo_cache_sentinel")
              ? (($ = {
                  backgroundColor:
                    "var(--model-picker-background, color-mix(in oklab, var(--color-surface-elevated-secondary) 90%, transparent))",
                }),
                (Y[95] = $))
              : ($ = Y[95]),
            Y[96] !== te || Y[97] !== T
              ? ((B = (e) => {
                  ;(T.onFocus?.(e), (te || e3.current) && e.preventDefault())
                }),
                (Y[96] = te),
                (Y[97] = T),
                (Y[98] = B))
              : (B = Y[98]))
          let tb = null == tr ? "default" : "custom"
          ;(Y[99] !== tr
            ? ((K =
                tr ?? (0, l.jsx)(c.A, { id: "composer.intelligenceDropdown.tooltip", defaultMessage: "Select model" })),
              (Y[99] = tr),
              (Y[100] = K))
            : (K = Y[100]),
            Y[101] !== tb || Y[102] !== K
              ? ((U = (0, l.jsx)("span", { children: K }, tb)), (Y[101] = tb), (Y[102] = K), (Y[103] = U))
              : (U = Y[103]))
          let tv = !eF.fitLabel && eT.model !== ee && "simple" === ti
          ;(Y[104] !== ei || Y[105] !== ta || Y[106] !== eS
            ? ((q = (e) => {
                0 !== e.detail || eS || ei || ta(!0)
              }),
              (Y[104] = ei),
              (Y[105] = ta),
              (Y[106] = eS),
              (Y[107] = q))
            : (q = Y[107]),
            Y[108] !== ei ||
            Y[109] !== te ||
            Y[110] !== e7 ||
            Y[111] !== eS ||
            Y[112] !== e8 ||
            Y[113] !== T ||
            Y[114] !== eT ||
            Y[115] !== eV ||
            Y[116] !== B ||
            Y[117] !== U ||
            Y[118] !== tv ||
            Y[119] !== q ||
            Y[120] !== eY
              ? ((z = (0, l.jsx)(C.i, {
                  useProNaming: eY,
                  ...T,
                  onFocus: B,
                  contentRef: e2,
                  disabled: ei,
                  isOpen: eS,
                  progress: e8,
                  dismissing: te,
                  minimumContentWidth: e7,
                  openLabel: U,
                  selectedLabelCandidate: eT,
                  shouldReduceMotion: eV,
                  showOpenLabel: tv,
                  onClick: q,
                })),
                (Y[108] = ei),
                (Y[109] = te),
                (Y[110] = e7),
                (Y[111] = eS),
                (Y[112] = e8),
                (Y[113] = T),
                (Y[114] = eT),
                (Y[115] = eV),
                (Y[116] = B),
                (Y[117] = U),
                (Y[118] = tv),
                (Y[119] = q),
                (Y[120] = eY),
                (Y[121] = z))
              : (z = Y[121]),
            Y[122] !== eQ || Y[123] !== eg || Y[124] !== e5
              ? ((W = (e) => {
                  ;(eQ &&
                    ((e3.current = !0),
                    queueMicrotask(() => {
                      e3.current = !1
                    })),
                    e5 || document.hasFocus() || e.preventDefault(),
                    eg?.(e))
                }),
                (Y[122] = eQ),
                (Y[123] = eg),
                (Y[124] = e5),
                (Y[125] = W))
              : (W = Y[125]),
            Y[126] !== eQ || Y[127] !== tc || Y[128] !== eS
              ? ((G = eQ ? (0, l.jsx)(s.N, { children: eS && tc }) : tc),
                (Y[126] = eQ),
                (Y[127] = tc),
                (Y[128] = eS),
                (Y[129] = G))
              : (G = Y[129]),
            Y[130] !== eB ||
            Y[131] !== ei ||
            Y[132] !== ta ||
            Y[133] !== ey ||
            Y[134] !== eC ||
            Y[135] !== eS ||
            Y[136] !== en ||
            Y[137] !== O ||
            Y[138] !== tm ||
            Y[139] !== tf ||
            Y[140] !== tp ||
            Y[141] !== V ||
            Y[142] !== F ||
            Y[143] !== z ||
            Y[144] !== W ||
            Y[145] !== G ||
            Y[146] !== e4
              ? ((X = (0, l.jsx)(f.v, {
                  submenuLabel: O,
                  submenuAriaLabel: tm,
                  submenuIcon: H,
                  submenuTriggerRef: e4,
                  guide: tf,
                  align: eB,
                  sideOffset: tp,
                  contentClassName: V,
                  contentRef: F,
                  portalContainer: en,
                  contentStyle: $,
                  disabled: ei,
                  open: eS,
                  triggerButton: z,
                  onCloseAutoFocus: W,
                  onEscapeKeyDown: ey,
                  onInteractOutside: eC,
                  onOpenChange: ta,
                  children: G,
                })),
                (Y[130] = eB),
                (Y[131] = ei),
                (Y[132] = ta),
                (Y[133] = ey),
                (Y[134] = eC),
                (Y[135] = eS),
                (Y[136] = en),
                (Y[137] = O),
                (Y[138] = tm),
                (Y[139] = tf),
                (Y[140] = tp),
                (Y[141] = V),
                (Y[142] = F),
                (Y[143] = z),
                (Y[144] = W),
                (Y[145] = G),
                (Y[146] = e4),
                (Y[147] = X))
              : (X = Y[147]))
          let tx = X
          return (
            Y[148] !== R || Y[149] !== tx || Y[150] !== tu || Y[151] !== eF.fitLabel || Y[152] !== eF.lockReason
              ? ((Q = eF.fitLabel
                  ? (0, l.jsx)(y.T, {
                      align: "end",
                      className: "flex-[1_1_fit-content]",
                      label: (0, l.jsxs)(l.Fragment, {
                        children: [
                          eF.lockReason && (0, l.jsx)("span", { className: "w-5 shrink-0" }),
                          (0, l.jsx)("span", {
                            className: M.A.ModelPickerTriggerContent,
                            children: (0, l.jsx)(C.K, { ...tu, sizingOnly: !0 }),
                          }),
                        ],
                      }),
                      leading: R,
                      preferNaturalWidth: !0,
                      children: tx,
                    })
                  : tx),
                (Y[148] = R),
                (Y[149] = tx),
                (Y[150] = tu),
                (Y[151] = eF.fitLabel),
                (Y[152] = eF.lockReason),
                (Y[153] = Q))
              : (Q = Y[153]),
            Q
          )
        },
      },
    )
  },
  Zdup(e, t, n) {
    var l = n("alUj"),
      i = n("RqCy"),
      r = n("Uokk"),
      a = n("SPnB"),
      o = n("TjgH"),
      s = n("OWtl"),
      d = n("OMIV"),
      c = n("l2g8"),
      u = n("UR81")
    let m = (0, i.Ee)(s.u, (e, { get: t }) => e.derived$(null, () => (0, u.Hw)(t(a.e0)) && t(d.JW, "3922917020")))
    n.d(
      t,
      {},
      {
        $: function (e, t) {
          if (!t || Date.now() >= Date.UTC(2027, 0, 1)) return e
          let n = (0, l.jsx)(o.E, {
            variant: "success",
            className: "min-h-4! px-1.5! text-2xs! font-normal! tracking-normal normal-nums!",
            children: (0, l.jsx)(r.A, { ...c.sN.businessFastOffer }),
          })
          return e.map((e) => ("fast" === e.iconKind ? { ...e, freeFastBadge: n } : e))
        },
        v: m,
      },
    )
  },
  m5SM(e, t, n) {
    var l = n("alUj"),
      i = n("niyd"),
      r = n("RqCy"),
      a = n("on57"),
      o = n("PGrW"),
      s = n("VsZQ"),
      d = n("Uokk"),
      c = n("SPnB"),
      u = n("EBMk"),
      m = n("jJiE"),
      f = n("MrQ5"),
      p = n("ZtSy"),
      h = n("F0xz"),
      g = n("OMIV"),
      b = n("iu1h"),
      v = n("a6Ex")
    function x() {}
    function y(e) {
      let t,
        n,
        r = (0, i.c)(8),
        { requirement: a, remoteHostName: o } = e
      r[0] !== o
        ? ((t =
            o &&
            (0, l.jsx)(
              "code",
              { className: "rounded bg-current/10 box-decoration-clone px-1 font-mono wrap-anywhere", children: o },
              "hostName",
            )),
          (r[0] = o),
          (r[1] = t))
        : (t = r[1])
      let s = t
      if ("unavailable" === a) {
        let e
        return (
          r[2] !== s
            ? ((e = (0, l.jsx)(d.A, {
                id: "composer.modelPicker.daybreak.remoteAccessUnavailable",
                defaultMessage: "Couldn\u2019t check Daybreak access on {hostName}. Reopen the menu to try again.",
                values: { hostName: s },
              })),
              (r[2] = s),
              (r[3] = e))
            : (e = r[3]),
          e
        )
      }
      if ("signin" === a && null != o) {
        let e
        return (
          r[4] !== s
            ? ((e = (0, l.jsx)(d.A, {
                id: "composer.modelPicker.daybreak.remoteHardwareKeySigninRequired",
                defaultMessage: "To access Daybreak, sign in to Codex on {hostName} with your hardware key.",
                values: { hostName: s },
              })),
              (r[4] = s),
              (r[5] = e))
            : (e = r[5]),
          e
        )
      }
      if ("signin" === a) {
        let e
        return (
          r[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsxs)(l.Fragment, {
                children: [(0, l.jsx)(l.Fragment, { children: (0, l.jsx)(L, {}) }), null],
              })),
              (r[6] = e))
            : (e = r[6]),
          e
        )
      }
      return (
        r[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, l.jsx)(d.A, {
              id: "composer.modelPicker.daybreak.securitySetupRequired",
              defaultMessage: "Set up a security key to use Daybreak. <settings>Go to Security settings</settings>",
              values: { settings: C },
            })),
            (r[7] = n))
          : (n = r[7]),
        n
      )
    }
    function C(e) {
      return (0, l.jsx)(
        p.G,
        {
          className: "block",
          href: "https://chatgpt.com/open-security-settings",
          initiator: "open_in_browser_bridge",
          children: e,
        },
        "settings",
      )
    }
    function L() {
      let e,
        t = (0, i.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(d.A, {
              id: "composer.modelPicker.daybreak.hardwareKeySigninAction",
              defaultMessage: "Use the hardware security key you approved for Daybreak. <signin>Sign in again</signin>",
              values: { signin: M },
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function M(e) {
      return (0, l.jsx)(u.Y, { presentation: "link", children: e }, "signin")
    }
    n.d(
      t,
      {},
      {
        O: function (e) {
          let t,
            n,
            u,
            p,
            C,
            L,
            M,
            w = (0, i.c)(40),
            {
              availableAccess: k,
              disabled: j,
              enabled: A,
              planBlocked: S,
              onPlanBlockedAttempt: P,
              isSaving: N,
              securityRequirement: E,
              remoteHostName: R,
              remoteAccessStatus: T,
              tooltipText: D,
              idePlan: _,
              onEnabledChange: I,
            } = e,
            Z = void 0 !== S && S,
            O = void 0 !== N && N,
            H = void 0 === E ? null : E,
            V = (0, s.A)(),
            F = (0, o.L7)((0, r.yv)(c.MS)),
            $ = (0, o.No)((0, r.WT)(!!(0, v.x1)(F, _) && "blue" === k && g.JW, "2502526155")),
            B = (0, m.y)(),
            K = null != H || Z,
            U = j || null != T
          if (null == k && !A && !K) return null
          let q = "error" === T ? "unavailable" : H
          if ("red" === k) {
            let e
            ;(w[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(d.A, {
                  id: "composer.modelPicker.daybreak.redDescription",
                  defaultMessage:
                    "Enable Daybreak for more permissive capabilities across models, as well as access to specialized cyber models",
                })),
                (w[2] = e))
              : (e = w[2]),
              (t = e))
          } else if ($) {
            let e
            ;(w[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(d.A, {
                  id: "composer.modelPicker.daybreak.blueDescriptionSafetyTraining",
                  defaultMessage:
                    "Enable Daybreak for more permissive capabilities across models. Eligible chats may be used for safety training.",
                })),
                (w[3] = e))
              : (e = w[3]),
              (t = e))
          } else {
            let e
            ;(w[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(d.A, {
                  id: "composer.modelPicker.daybreak.blueDescription",
                  defaultMessage: "Enable Daybreak for more permissive cybersecurity capabilities",
                })),
                (w[4] = e))
              : (e = w[4]),
              (t = e))
          }
          let z = D ?? t
          if (Z) {
            let e
            ;(w[5] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, l.jsx)(d.A, { ...b.pp })), (w[5] = e))
              : (e = w[5]),
              (z = e))
          } else if (null != q) {
            let e
            ;(w[6] !== R || w[7] !== q
              ? ((e = (0, l.jsx)(y, { requirement: q, remoteHostName: R })), (w[6] = R), (w[7] = q), (w[8] = e))
              : (e = w[8]),
              (z = e))
          }
          let W = K && "cursor-not-allowed"
          w[9] !== W ? ((n = (0, a.A)("select-none", W)), (w[9] = W), (w[10] = n)) : (n = w[10])
          let G = O || "pending" === T || void 0,
            X = A && !K,
            Q = U || O || K || void 0
          w[11] !== A || w[12] !== V || w[13] !== K
            ? ((u =
                A && !K
                  ? V.formatMessage({
                      id: "composer.modelPicker.daybreak.disable",
                      defaultMessage: "Turn off Daybreak",
                    })
                  : V.formatMessage({
                      id: "composer.modelPicker.daybreak.enable",
                      defaultMessage: "Turn on Daybreak",
                    })),
              (w[11] = A),
              (w[12] = V),
              (w[13] = K),
              (w[14] = u))
            : (u = w[14])
          let Y = U || K,
            J = K || null != T,
            ee = null != H && !Z,
            et = K ? "description" : void 0,
            en = Z ? P : void 0
          w[15] !== U || w[16] !== A || w[17] !== O || w[18] !== I || w[19] !== K
            ? ((p = (e) => {
                ;(e.preventDefault(), O || U || K || I(!A))
              }),
              (w[15] = U),
              (w[16] = A),
              (w[17] = O),
              (w[18] = I),
              (w[19] = K),
              (w[20] = p))
            : (p = w[20])
          let el = A && !K,
            ei = U || K
          return (
            w[21] !== el || w[22] !== ei
              ? ((C = (0, l.jsx)(h.l, {
                  className: "pointer-events-none",
                  "aria-hidden": !0,
                  checked: el,
                  disabled: ei,
                  onChange: x,
                  size: "sm",
                  tabIndex: -1,
                })),
                (w[21] = el),
                (w[22] = ei),
                (w[23] = C))
              : (C = w[23]),
            w[24] === Symbol.for("react.memo_cache_sentinel")
              ? ((L = (0, l.jsx)(d.A, { id: "composer.modelPicker.daybreak.label", defaultMessage: "Daybreak" })),
                (w[24] = L))
              : (L = w[24]),
            w[25] !== Y ||
            w[26] !== J ||
            w[27] !== ee ||
            w[28] !== et ||
            w[29] !== en ||
            w[30] !== p ||
            w[31] !== C ||
            w[32] !== n ||
            w[33] !== G ||
            w[34] !== X ||
            w[35] !== Q ||
            w[36] !== u ||
            w[37] !== z ||
            w[38] !== B
              ? ((M = (0, l.jsx)(f.ms.Item, {
                  className: n,
                  "aria-busy": G,
                  "aria-checked": X,
                  "aria-disabled": Q,
                  "aria-label": u,
                  disabled: Y,
                  focusableWhenDisabled: J,
                  tooltipInteractive: ee,
                  tooltipVariant: et,
                  onClickCapture: en,
                  onSelect: p,
                  rightIcon: C,
                  role: "menuitemcheckbox",
                  tooltipText: z,
                  tooltipAlign: "start",
                  tooltipSide: B,
                  children: L,
                })),
                (w[25] = Y),
                (w[26] = J),
                (w[27] = ee),
                (w[28] = et),
                (w[29] = en),
                (w[30] = p),
                (w[31] = C),
                (w[32] = n),
                (w[33] = G),
                (w[34] = X),
                (w[35] = Q),
                (w[36] = u),
                (w[37] = z),
                (w[38] = B),
                (w[39] = M))
              : (M = w[39]),
            M
          )
        },
      },
    )
  },
  PK5N(e, t, n) {
    var l = n("alUj"),
      i = n("niyd"),
      r = n("on57"),
      a = n("mwYe")
    let o = "absolute inset-0 size-full! [&>:not(:first-child)]:hidden"
    n.d(
      t,
      {},
      {
        N: function (e) {
          let t,
            n,
            r = (0, i.c)(2)
          return (
            r[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, l.jsx)("span", {
                  className:
                    "absolute inset-0 animate-(--daybreak-glow-animation) bg-daybreak-wash opacity-0 [--daybreak-peak-opacity:0.72]",
                  "data-daybreak-animation-end": "on",
                })),
                (r[0] = t))
              : (t = r[0]),
            r[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, l.jsxs)("span", {
                  "aria-hidden": !0,
                  className:
                    "pointer-events-none absolute inset-0 -z-1 overflow-hidden rounded-[inherit] forced-colors:invisible",
                  children: [
                    t,
                    (0, l.jsx)("span", {
                      className:
                        "absolute inset-0 [display:var(--daybreak-veil-display,block)] animate-(--daybreak-glow-animation) opacity-0 [filter:blur(4.77px)] [--daybreak-peak-opacity:0.4036923]",
                      children: (0, l.jsx)("span", {
                        className:
                          "absolute inset-0 animate-(--daybreak-sweep-animation) bg-daybreak-veil mask-[linear-gradient(to_right,black_calc(50%_-_27.25%_/3),transparent_calc(50%_+_27.25%_/3))] mask-size-[300%_100%] mask-no-repeat",
                      }),
                    }),
                  ],
                })),
                (r[1] = n))
              : (n = r[1]),
            n
          )
        },
        n: function (e) {
          let t,
            n,
            s,
            d,
            c,
            u = (0, i.c)(7),
            { className: m } = e
          return (
            u[0] !== m ? ((t = (0, r.A)("relative inline-block shrink-0", m)), (u[0] = m), (u[1] = t)) : (t = u[1]),
            u[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, l.jsx)(a.A, { className: "absolute inset-0 size-full! [&>path:first-child]:hidden" })),
                (u[2] = n))
              : (n = u[2]),
            u[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((s = (0, l.jsx)(a.A, { className: o })), (u[3] = s))
              : (s = u[3]),
            u[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((d = (0, l.jsxs)("span", {
                  className: "absolute inset-0 animate-(--daybreak-sun-animation)",
                  "data-daybreak-animation-end": "off",
                  children: [
                    n,
                    (0, l.jsx)("span", {
                      className: "absolute inset-0 [clip-path:inset(0_0_29.975%)]",
                      children: (0, l.jsxs)("span", {
                        className: "absolute inset-0 origin-[50%_73.15%] animate-(--daybreak-ray-animation)",
                        children: [s, (0, l.jsx)(a.A, { className: (0, r.A)(o, "origin-[50%_73.15%] rotate-180") })],
                      }),
                    }),
                  ],
                })),
                (u[4] = d))
              : (d = u[4]),
            u[5] !== t
              ? ((c = (0, l.jsx)("span", {
                  "aria-hidden": !0,
                  className: t,
                  "data-daybreak-indicator": !0,
                  children: d,
                })),
                (u[5] = t),
                (u[6] = c))
              : (c = u[6]),
            c
          )
        },
      },
    )
  },
  I6CU(e, t, n) {
    n.d(t, { e: () => eF })
    var l = n("alUj"),
      i = n("niyd"),
      r = n("TDVu"),
      a = n("AApV"),
      o = n("Uokk"),
      s = n("hFXd"),
      d = n("bVeK"),
      c = n("MrQ5"),
      u = n("MdJ0"),
      m = n("HOLv"),
      f = n("XcNx")
    function p(e) {
      let t,
        n,
        r,
        a,
        o,
        s = (0, i.c)(21)
      s[0] !== e ? (({ value: n, ...t } = e), (s[0] = e), (s[1] = t), (s[2] = n)) : ((t = s[1]), (n = s[2]))
      let { ariaLabel: d, label: p, children: h, onOpenChange: g } = t
      s[3] !== p || s[4] !== n
        ? ((r =
            void 0 === n
              ? void 0
              : (0, l.jsxs)(l.Fragment, {
                  children: [
                    (0, l.jsx)("span", { children: p }),
                    (0, l.jsx)("span", {
                      className: "flex min-w-0 flex-1 justify-end text-tertiary",
                      children: (0, l.jsx)("span", { className: "min-w-0 truncate", children: n }),
                    }),
                  ],
                })),
          (s[3] = p),
          (s[4] = n),
          (s[5] = r))
        : (r = s[5])
      let b = r
      if ((0, f.x)({ chromeExtension: !0, extension: !0 })) {
        let e, t, n
        return (
          s[6] !== b || s[7] !== p
            ? ((e = b ? (0, l.jsx)("span", { className: "flex min-w-0 items-center gap-3", children: b }) : p),
              (s[6] = b),
              (s[7] = p),
              (s[8] = e))
            : (e = s[8]),
          s[9] !== d || s[10] !== e
            ? ((t = (0, l.jsx)(c.ms.Item, { "aria-label": d, children: e })), (s[9] = d), (s[10] = e), (s[11] = t))
            : (t = s[11]),
          s[12] !== h || s[13] !== g || s[14] !== t
            ? ((n = (0, l.jsx)(c.ms.SubmenuItem, { onOpenChange: g, trigger: t, children: h })),
              (s[12] = h),
              (s[13] = g),
              (s[14] = t),
              (s[15] = n))
            : (n = s[15]),
          n
        )
      }
      return (
        s[16] !== b
          ? ((a =
              b &&
              (0, l.jsxs)("div", {
                className: "flex w-full min-w-0 items-center gap-3",
                children: [b, (0, l.jsx)(m.I, { className: "shrink-0 text-tertiary", "aria-hidden": !1, asset: u.q })],
              })),
            (s[16] = b),
            (s[17] = a))
          : (a = s[17]),
        s[18] !== t || s[19] !== a
          ? ((o = (0, l.jsx)(c.ms.FlyoutSubmenuItem, { ...t, triggerContent: a })),
            (s[18] = t),
            (s[19] = a),
            (s[20] = o))
          : (o = s[20]),
        o
      )
    }
    var h = n("VsZQ"),
      g = n("TWUU"),
      b = n("moNn"),
      v = n("xvF4")
    let x = (0, v.a)({
      name: "model-lock-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 2.728516, y: 0.939453, width: 14.543945, height: 18.242188 },
        visualBounds: { x: 2.728516, y: 0.939453, width: 14.543945, height: 18.242188 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.728516, y: 0.939453, width: 14.543945, height: 18.242188 },
        center: { x: 10.000489, y: 10.060547 },
        insets: { top: 0.939453, right: 2.727539, bottom: 0.818359, left: 2.728516 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.000489, y: 10.060547 },
          foreground: { x: 10.000489, y: 10.060547 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10 8.54688c1.4375 0 2.60938 1.17187 2.60938 2.60937 0 1.21875-0.82813 2.23438-1.9375 2.53125v1.40625c0 0.35938-0.3125 0.65625-0.67188 0.65625-0.35937 0-0.67187-0.29687-0.67187-0.65625v-1.40625c-1.10938-0.29687-1.9375-1.3125-1.9375-2.53125 0-1.4375 1.17187-2.60937 2.60937-2.60937zM10 9.875c-0.70312 0-1.28125 0.57813-1.28125 1.28125 0 0.70313 0.57813 1.28125 1.28125 1.28125 0.70313 0 1.28125-0.57812 1.28125-1.28125 0-0.70312-0.57812-1.28125-1.28125-1.28125z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M10 0.9375c2.1875 0 3.96875 1.78125 3.96875 3.96875v0.90625c1.98438 1.3125 3.29688 3.54688 3.29688 6.09375 0 4.01563-3.25 7.28125-7.26563 7.28125-4.01562 0-7.26562-3.26562-7.26562-7.28125 0-2.54687 1.3125-4.79687 3.29687-6.09375v-0.90625c0-2.1875 1.78125-3.96875 3.96875-3.96875zM10 5.96875c-3.28125 0-5.9375 2.65625-5.9375 5.9375 0 3.28125 2.65625 5.9375 5.9375 5.95313 3.28125 0 5.9375-2.67188 5.9375-5.95313 0-3.28125-2.65625-5.9375-5.9375-5.9375zM10 2.26563c-1.45312 0-2.64062 1.1875-2.64062 2.64062v0.23438c0.8125-0.32813 1.70312-0.5 2.64062-0.5 0.9375 0 1.82813 0.17187 2.64063 0.5v-0.23438c0-1.45312-1.1875-2.64062-2.64063-2.64062z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var y = n("Snxv"),
      C = n("on57"),
      L = n("HgnK"),
      M = n("kCJ5"),
      w = n("qRNE"),
      k = n("rxNx"),
      j = n("nucZ"),
      A = n("gLTP"),
      S = n("eWgO"),
      P = n("RqCy"),
      N = n("PGrW"),
      E = n("IDNd"),
      R = n("RU3e")
    n("aXWg")
    var T = n("V8uZ"),
      D = n("A3YJ"),
      _ = n("ZxXe")
    function I(e) {
      return 1 === e ? 14 : 13
    }
    function Z(e) {
      return {
        fixedWidth: e.reduce((e, t) => e + 2 * I(t.length) + 8, -8),
        intervals: e.reduce((e, t) => e + t.length - 1, 0),
      }
    }
    function O(e, t) {
      let { left: n, width: l } = e.getBoundingClientRect(),
        i = l / e.offsetWidth
      return H(e.offsetWidth, t).map((e) => n + e * i)
    }
    function H(e, t) {
      let { fixedWidth: n, intervals: l } = Z(t),
        i = 0 === l ? 0 : (e - n) / l,
        r = 0 === l ? (e - n) / 2 : 0
      return t.flatMap(({ length: e }) => {
        let t = r + I(e)
        return ((r = t + i * (e - 1) + I(e) + 8), Array.from({ length: e }, (e, n) => t + i * n))
      })
    }
    function V(e, t) {
      let n = e.findIndex((e) => e >= t)
      if (n < 0) return e.length - 1
      if (0 === n) return 0
      let l = e[n - 1]
      return n - 1 + (0, w.q)(0, 1, (t - l) / (e[n] - l))
    }
    var F = n("gm3p")
    let $ = Array.from({ length: 29 }, (e, t) => ({
      x: (0, F.R)(t, 1),
      y: (0, F.R)(t, 2),
      phase: 2 * Math.PI * (0, F.R)(t, 3),
      radius: 0.6 + (0, F.R)(t, 4),
    }))
    function B(e) {
      let t,
        n,
        r,
        o,
        s,
        d,
        c,
        u,
        m,
        f,
        p,
        h,
        g,
        b,
        v,
        x,
        y = (0, i.c)(51),
        {
          active: C,
          shouldReduceMotion: L,
          gap: A,
          progress: S,
          joined: P,
          tint: N,
          sections: E,
          clip: R,
          fastModeEnabled: T,
        } = e,
        D = (0, a.useRef)(null),
        I = (0, M.d)(0)
      y[0] !== N ? ((t = () => -0.16 * N.get()), (y[0] = N), (y[1] = t)) : (t = y[1])
      let Z = (0, k.G)(t)
      y[2] !== R || y[3] !== N
        ? ((n = { clipPath: R, "--power-slider-fill-tint": N }), (y[2] = R), (y[3] = N), (y[4] = n))
        : (n = y[4])
      let O = n
      y[5] !== A || y[6] !== I
        ? ((r = () =>
            (function (e, t) {
              let n = (0, w.q)(0, 1, (32 - e) / 12.56) * Math.min(1, e / (32 - 12.56)),
                l = 14 * (1 + 0.12 * n + t),
                i = 14 * (1 - 0.095 * n + t)
              if (e >= 28) return `M${-e} ${-l} a${l} ${l} 0 1 1 0 ${2 * l} a${l} ${l} 0 1 1 0 ${-2 * l}Z`
              let r = (e / (l + i)) ** 2,
                a = Math.sqrt(1 - r * r),
                o = -e + l * r,
                s = -i * r,
                d = (s - o) / 2,
                c = (d * r) / a
              return `M${o} ${-l * a}
    c${d} ${c} ${d} ${(l - i) * a + c} ${s - o} ${(l - i) * a}
    A${i} ${i} 0 1 1 ${s} ${i * a}
    c${-d} ${-c} ${-d} ${(l - i) * a - c} ${o - s} ${(l - i) * a}
    A${l} ${l} 0 1 1 ${o} ${-l * a}Z`
            })(Math.max(0, A.get()), I.get())),
          (y[5] = A),
          (y[6] = I),
          (y[7] = r))
        : (r = y[7])
      let V = (0, k.G)(r)
      y[8] !== A
        ? ((o = () => {
            let e = A.get()
            return e < 28 ? 0 : (0, w.q)(0, 1, (32 - e) / 4)
          }),
          (y[8] = A),
          (y[9] = o))
        : (o = y[9])
      let F = (0, k.G)(o)
      y[10] !== E
        ? ((s = (e) =>
            H(e, E)
              .slice(0, -1)
              .map((t) => t / e)),
          (y[10] = E),
          (y[11] = s))
        : (s = y[11])
      let B = (0, a.useEffectEvent)(s)
      y[12] !== T ? ((d = () => (T ? 1.8 : 1)), (y[12] = T), (y[13] = d)) : (d = y[13])
      let K = (0, a.useEffectEvent)(d)
      ;(y[14] !== C ||
      y[15] !== A ||
      y[16] !== K ||
      y[17] !== B ||
      y[18] !== I ||
      y[19] !== P ||
      y[20] !== S ||
      y[21] !== L
        ? ((c = () => {
            let e = D.current
            if (!C || L || null == e || "u" < typeof ResizeObserver) return
            let t = e.getContext("2d")
            if (null == t) return
            let n = 0,
              l = [],
              i = 0,
              r = 0,
              a = 0,
              o = 1,
              s = P.get(),
              d = P.get() > 0 ? -1 / 0 : null,
              c = (e) => {
                i = 0
                let u = (0, w.q)(0, 50, e - r)
                r = e
                let m = (0, w.q)(0, 1, P.get()),
                  f = (0, w.q)(0, 1, (32 - A.get()) / 12.56),
                  p = (1 - Math.cos(Math.PI * S.get())) / 2,
                  h = Math.max(m, p + (1 - p) * 0.42 * f)
                s = 0 === h ? s * 0.02 ** (u / 280) : h + (s - h) * Math.exp(-u / 90)
                let g = null == (d = m > 0 ? (d ?? e) : null) ? 1 / 0 : e - d
                if (
                  (I.set(g < 162 ? 0.245 * Math.sin((Math.PI * g) / 162) : 0),
                  t.clearRect(0, 0, n, 24),
                  0 === h && s < 0.02)
                ) {
                  s = 0
                  return
                }
                o += (K() - o) * Math.min(1, u / 100)
                let b = (0, w.q)(0, 1, (g - 620) / 440)
                ;((a += (u / 1e3) * o * (0.82 - 0.287 * b)),
                  (function (e, t, n, l, i, r) {
                    for (let a = 0; a < $.length + n.length; a++) {
                      let o = $[a % $.length],
                        s = n[a - $.length],
                        d = s ?? o.x,
                        c = o.phase + l * (1.8 + o.y) + (null == s ? 0 : Math.PI),
                        u = i ** (0.7 + 0.6 * o.x),
                        m = 0.5 + Math.cos(c) * (0.3 + 0.18 * o.x),
                        f = Math.sin(c) * (5 + 5 * o.y),
                        p = Math.max(0, 1 - Math.abs(r - (1 - d) * 300 - 50) / 80)
                      ;((e.globalAlpha = Math.min(1, 3 * i) * (0.4 + 0.4 * o.y + 0.2 * p)),
                        e.beginPath(),
                        e.arc(
                          t * (d + (m - d) * u),
                          12 + (null == s ? (o.y - 0.5) * 16 * (1 - u) : 0) + f * u,
                          (null == s ? o.radius : 1.8) * (1 + p),
                          0,
                          2 * Math.PI,
                        ),
                        e.fill())
                    }
                  })(t, n, l, a, s, g),
                  (i = requestAnimationFrame(c)))
              },
              u = function () {
                0 === n
                  ? (cancelAnimationFrame(i), (i = 0))
                  : 0 === i && (32 > A.get() || s > 0) && ((r = performance.now()), (i = requestAnimationFrame(c)))
              },
              m = new ResizeObserver((i) => {
                let [r] = i
                l = B((n = r.contentRect.width))
                let a = Math.min(2, window.devicePixelRatio)
                ;((e.width = Math.ceil(n * a)),
                  (e.height = 24 * a),
                  t.scale(a, a),
                  (t.fillStyle = getComputedStyle(e).color),
                  u())
              })
            m.observe(e)
            let f = A.on("change", u)
            return () => {
              ;(m.disconnect(), f(), cancelAnimationFrame(i), I.set(0), t.clearRect(0, 0, n, 24))
            }
          }),
          (y[14] = C),
          (y[15] = A),
          (y[16] = K),
          (y[17] = B),
          (y[18] = I),
          (y[19] = P),
          (y[20] = S),
          (y[21] = L),
          (y[22] = c))
        : (c = y[22]),
        y[23] !== C || y[24] !== A || y[25] !== I || y[26] !== P || y[27] !== S || y[28] !== L
          ? ((u = [C, A, I, P, S, L]),
            (y[23] = C),
            (y[24] = A),
            (y[25] = I),
            (y[26] = P),
            (y[27] = S),
            (y[28] = L),
            (y[29] = u))
          : (u = y[29]),
        (0, a.useLayoutEffect)(c, u))
      let U = `1 / span ${E.length}`
      return (
        y[30] !== U ? ((m = { gridColumn: U }), (y[30] = U), (y[31] = m)) : (m = y[31]),
        y[32] !== C || y[33] !== Z || y[34] !== L
          ? ((f = (0, l.jsx)(_.He, {
              active: C,
              className: "TintedMask-okl5cz",
              luminanceOffset: Z,
              reveal: !1,
              shouldReduceMotion: L,
            })),
            (y[32] = C),
            (y[33] = Z),
            (y[34] = L),
            (y[35] = f))
          : (f = y[35]),
        y[36] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, l.jsx)("canvas", { className: "Particles-P4KylU", ref: D })), (y[36] = p))
          : (p = y[36]),
        y[37] !== O || y[38] !== f
          ? ((h = (0, l.jsxs)(j.P.div, { className: "Fill-cLAqBM", style: O, children: [f, p] })),
            (y[37] = O),
            (y[38] = f),
            (y[39] = h))
          : (h = y[39]),
        y[40] !== F ? ((g = (0, l.jsx)(j.P.circle, { r: 14, opacity: F })), (y[40] = F), (y[41] = g)) : (g = y[41]),
        y[42] !== V ? ((b = (0, l.jsx)(j.P.path, { d: V })), (y[42] = V), (y[43] = b)) : (b = y[43]),
        y[44] !== g || y[45] !== b
          ? ((v = (0, l.jsxs)("svg", { className: "Lenses-zy6Jjg", viewBox: "-14 -14 28 28", children: [g, b] })),
            (y[44] = g),
            (y[45] = b),
            (y[46] = v))
          : (v = y[46]),
        y[47] !== m || y[48] !== h || y[49] !== v
          ? ((x = (0, l.jsxs)("div", { className: "Orbit-iNLGlK", "aria-hidden": "true", style: m, children: [h, v] })),
            (y[47] = m),
            (y[48] = h),
            (y[49] = v),
            (y[50] = x))
          : (x = y[50]),
        x
      )
    }
    var K = n("LQE8")
    function U(e) {
      return `inset(0 ${14 + Math.max(0, e)}px 0 0 round 12px 0 0 12px)`
    }
    var q = "Thumb-hwJ5wX",
      z = "Tick-pg_l_t",
      W = "Track-eoFI82"
    let G = { ...T.Ft, restDelta: 1e-4, restSpeed: 0.001 },
      X = 32 / 28,
      Q = new Set(["ArrowDown", "ArrowLeft", "ArrowRight", "ArrowUp", "End", "Home", "PageDown", "PageUp"]),
      Y = { duration: 0.3, ease: T.Wu },
      J = { delay: 0.15, duration: 0.35, ease: [0.42, 0, 0.58, 1] },
      ee = { duration: 0.25, ease: [0.42, 0, 1, 1] },
      et = { delay: 0.1, duration: 0.3, ease: "linear" },
      en = {
        opacity: { delay: 0.05, duration: 0.5, ease: "linear" },
        x: { delay: 0.05, duration: 0.5, ease: "easeOut" },
      },
      el = {
        opacity: { delay: 1, duration: 0.55, ease: [0.42, 0, 1, 1] },
        x: { delay: 0.2, duration: 1.35, ease: [0.42, 0, 1, 1] },
      },
      ei = { duration: 0.08, ease: [0.42, 0, 0.58, 1] },
      er = { duration: 0.25, ease: [0.42, 0, 0.58, 1] },
      ea = { duration: 0 },
      eo = {
        isDragging: !1,
        isPointerDown: !1,
        isThumbHovered: !1,
        maxBurstKey: 0,
        previewBaseOptionId: null,
        previewIndex: null,
        previewOptionIds: [],
      }
    function es(e) {
      var t, n, r
      let o,
        s,
        c,
        u,
        f,
        p,
        h,
        g,
        b,
        v,
        j,
        A,
        T,
        I,
        H,
        F,
        $,
        W,
        Y,
        J,
        ee,
        et,
        en,
        el,
        ei,
        er,
        ea,
        es,
        ep,
        eh,
        ex,
        ey,
        eC,
        eL,
        eM = (0, i.c)(49),
        {
          active: ew,
          sections: ek,
          shouldDeferSelection: ej,
          renderSection: eA,
          onHold: eS,
          disabled: eP,
          showLockedPowerSlider: eN,
          serviceTier: eE,
          initialOptionId: eR,
          keyboardControlFocused: eT,
          onCommitOption: eD,
          onCancelOption: e_,
          onStartOption: eI,
          onClearDeferredPreview: eZ,
          onConfirmCurrentOption: eO,
          onPreviewOption: eH,
          onSelectOption: eV,
          selectedOptionId: eF,
          shouldReduceMotion: e$,
          transitionsReady: eB,
        } = e,
        eK = void 0 !== eP && eP,
        eU = void 0 !== eN && eN,
        eq = ((ee = (0, a.useContext)(E.Gc)), (et = R.PT), !0 === (0, N.No)((0, P.yv)(ew && ee && et))),
        ez = ek.filter(em),
        eW = ez.flat()
      eM[0] !== eF
        ? ((o = (e) => {
            let { id: t } = e
            return t === eF
          }),
          (eM[0] = eF),
          (eM[1] = o))
        : (o = eM[1])
      let eG = Math.max(0, eW.findIndex(o))
      eM[2] !== eG ? ((s = (e, t) => t > eG && null != e.activation), (eM[2] = eG), (eM[3] = s)) : (s = eM[3])
      let eX = eW.findIndex(s),
        eQ = eW[eX],
        eY = eW[eX - 1],
        eJ = (function (e, t) {
          let n,
            l,
            r,
            o,
            s,
            d = (0, i.c)(23),
            c = e?.activation,
            u = (0, M.d)(0),
            m = (0, M.d)(0),
            [f, p] = (0, a.useState)(!1),
            h = (0, a.useRef)(null),
            [g, b] = (0, a.useState)(!1)
          d[0] !== t || d[1] !== u
            ? ((n = function () {
                null != h.current && ((h.current = null), u.jump(0), b(!1), t?.(null))
              }),
              (d[0] = t),
              (d[1] = u),
              (d[2] = n))
            : (n = d[2])
          let v = n
          d[3] !== c || d[4] !== v || d[5] !== t || d[6] !== e || d[7] !== u || d[8] !== m
            ? ((l = function (n) {
                if (null == e || null == c) return
                let l = e.id
                ;(m.set((0, w.q)(0, 1, n / c.distance)),
                  p(n > 0),
                  n <= c.distance - c.retreat
                    ? v()
                    : n >= c.distance &&
                      null == h.current &&
                      ((h.current = performance.now()),
                      t?.({ selectionId: l, progress: u, ready: !1 }),
                      (0, K.i)(u, 1, {
                        duration: c.durationMs / 1e3,
                        ease: "linear",
                        onComplete() {
                          ;(b(!0), t?.({ selectionId: l, progress: u, ready: !0 }))
                        },
                      })))
              }),
              (d[3] = c),
              (d[4] = v),
              (d[5] = t),
              (d[6] = e),
              (d[7] = u),
              (d[8] = m),
              (d[9] = l))
            : (l = d[9])
          let x = l
          d[10] !== c
            ? ((r = function () {
                return null != c && null != h.current && performance.now() - h.current >= c.durationMs
              }),
              (d[10] = c),
              (d[11] = r))
            : (r = d[11])
          let y = r
          d[12] !== v || d[13] !== m
            ? ((o = function () {
                ;(v(), m.jump(0), p(!1))
              }),
              (d[12] = v),
              (d[13] = m),
              (d[14] = o))
            : (o = d[14])
          let C = o
          return (
            d[15] !== C || d[16] !== y || d[17] !== x || d[18] !== u || d[19] !== m || d[20] !== f || d[21] !== g
              ? ((s = { ready: g, move: x, completed: y, cancel: C, progress: u, pulling: f, pull: m }),
                (d[15] = C),
                (d[16] = y),
                (d[17] = x),
                (d[18] = u),
                (d[19] = m),
                (d[20] = f),
                (d[21] = g),
                (d[22] = s))
              : (s = d[22]),
            s
          )
        })(!ew || eK || eU || eY?.isLocked || eY?.isCurrentOnly || eQ?.isLocked ? void 0 : eQ, eS)
      eM[4] !== eE ? ((c = (0, S.Pg)(eE)), (eM[4] = eE), (eM[5] = c)) : (c = eM[5])
      let e1 = c,
        e0 = null != e1,
        e5 = (0, L.I)(),
        e4 = e$ ?? e5 ?? !1,
        e2 = e0 ? "active" : "inactive"
      eM[6] !== e0 || eM[7] !== e2
        ? ((u = { enabled: e0, phase: e2, sequence: 0 }), (eM[6] = e0), (eM[7] = e2), (eM[8] = u))
        : (u = eM[8])
      let [e3, e7] = (0, a.useState)(u),
        [e6, e8] = (0, a.useReducer)(ev, eo),
        [e9, te] = (0, a.useState)(null),
        tt = (0, a.useRef)(null),
        tn = (0, a.useRef)(!1),
        tl = (0, a.useRef)(null),
        ti = (0, a.useRef)(null),
        tr = (0, a.useRef)(null),
        ta = (0, a.useRef)(null),
        to = (0, a.useRef)(null),
        ts = (0, a.useRef)(null),
        td = (0, a.useRef)({ accumulatedDelta: 0, lastEventTime: 0 }),
        {
          isDragging: tc,
          isPointerDown: tu,
          isThumbHovered: tm,
          maxBurstKey: tf,
          previewBaseOptionId: tp,
          previewIndex: th,
        } = e6,
        tg = eK && (eU || eW.some(eu)),
        tb = eK || eW.length <= 1,
        tv = null != (null == th ? void 0 : eW[th])
      null != th && eF !== tp && e8({ type: "preview_acknowledged", optionId: eF })
      let tx = eW.length - 1,
        ty = tv && null != th ? th : eG,
        tC = eW[ty],
        tL = eJ.ready || (eJ.pulling && eQ?.variant === "orbit") ? eX : ty,
        tM = (0, M.d)(0),
        tw = ez.findIndex((e) => e.includes(eW[tL])),
        tk = ez.slice(0, tw + 1),
        tj = ez[tw],
        tA = !tb && tw > 0 && 1 === tj.length && "orbit" === tj[0].variant && !tj[0].isLocked,
        tS =
          ((t = tA && (!eJ.pulling || eJ.ready)),
          (n = eJ.pull),
          (r = eq && !e4),
          (ep = (0, i.c)(20)),
          (eh = (0, M.d)(+!!t)),
          (ex = (0, M.d)(+!!t)),
          (ey = (0, M.d)(0)),
          ep[0] !== eh || ep[1] !== n || ep[2] !== ey
            ? ((en = () => (35 - 26 * n.get() * (1 - 0.44 * n.get())) * (1 - eh.get()) + 5.78 * ey.get()),
              (ep[0] = eh),
              (ep[1] = n),
              (ep[2] = ey),
              (ep[3] = en))
            : (en = ep[3]),
          (eC = (0, k.G)(en)),
          (eL = (0, k.G)(eC, U)),
          ep[4] !== r || ep[5] !== eh || ep[6] !== t
            ? ((el = () =>
                r && eh.get() !== Number(t)
                  ? (0, D.e)(eh, Number(t), { type: "spring", stiffness: 490, damping: 32 })
                  : void eh.jump(Number(t))),
              (ei = [r, eh, t]),
              (ep[4] = r),
              (ep[5] = eh),
              (ep[6] = t),
              (ep[7] = el),
              (ep[8] = ei))
            : ((el = ep[7]), (ei = ep[8])),
          (0, a.useLayoutEffect)(el, ei),
          ep[9] !== r || ep[10] !== t || ep[11] !== ex
            ? ((er = () =>
                r && t && 1 !== ex.get()
                  ? (0, D.e)(ex, 1, { duration: 0.14, ease: "linear" })
                  : void ex.jump(Number(t))),
              (ea = [r, t, ex]),
              (ep[9] = r),
              (ep[10] = t),
              (ep[11] = ex),
              (ep[12] = er),
              (ep[13] = ea))
            : ((er = ep[12]), (ea = ep[13])),
          (0, a.useLayoutEffect)(er, ea),
          ep[14] !== eL || ep[15] !== eC || ep[16] !== eh || ep[17] !== ey || ep[18] !== ex
            ? ((es = { clip: eL, gap: eC, join: eh, retreat: ey, tint: ex }),
              (ep[14] = eL),
              (ep[15] = eC),
              (ep[16] = eh),
              (ep[17] = ey),
              (ep[18] = ex),
              (ep[19] = es))
            : (es = ep[19]),
          es),
        tP = !tb && tC?.variant === "highlighted" && !tC.isLocked
      eM[9] !== eR
        ? ((f = (e) => {
            let { id: t } = e
            return t === eR
          }),
          (eM[9] = eR),
          (eM[10] = f))
        : (f = eM[10])
      let tN = eW.findIndex(f),
        tE = e9 ?? ty,
        tR = (0, M.d)(!e4 && tN >= 0 ? tN : tE)
      ;(e3.enabled !== e0 && e7({ enabled: e0, phase: e0 ? "entering" : "exiting", sequence: e3.sequence + 1 }),
        eM[11] !== e0
          ? ((p = () => {
              let e = window.setTimeout(
                () => {
                  e7((e) => {
                    let t = e0 ? "active" : "inactive"
                    return e.enabled === e0 && e.phase !== t ? { ...e, phase: t } : e
                  })
                },
                e0 ? 1200 : 350,
              )
              return () => window.clearTimeout(e)
            }),
            (h = [e0]),
            (eM[11] = e0),
            (eM[12] = p),
            (eM[13] = h))
          : ((p = eM[12]), (h = eM[13])),
        (0, a.useEffect)(p, h))
      let tT = (e, t) => {
          let n = eW[e],
            l = "pointer" === (void 0 === t ? "pointer" : t) ? ta.current : null
          if (tb || null == n || n.id === (l ?? tC)?.id) return
          if (null != l) ta.current = n
          else if (ej?.(n)) return n
          let i = "highlighted" === n.variant && !n.isLocked
          return (
            eV(n),
            e8({
              type: "value_preview",
              atMax: i,
              baseOptionId: tv && null != tp ? tp : eF,
              enteredMax: i && !tP,
              index: e,
              optionId: n.id,
            }),
            n
          )
        },
        tD = () => {
          ;(eJ.cancel(), tS.retreat.jump(0))
          let e = ta.current
          ;((ta.current = null),
            (tr.current = null),
            te(null),
            (ts.current = null),
            e8({ type: "pointer_up" }),
            (null != eH || (null != e && ej?.(e))) &&
              (e8({ type: "preview_canceled" }), null != eH ? eH(null) : eZ?.()))
        },
        t_ = (0, a.useEffectEvent)(() => {
          null != ta.current && tD()
        }),
        tI = eq && !eK && eW.some(ec) ? [eF, ...eW.map(ed)].join("/") : null
      ;(eM[14] !== t_ || eM[15] !== tI || eM[16] !== tu
        ? ((g = () => {
            if (!tu || null == tI) return
            let e = () => t_(),
              t = (t) => {
                "Escape" === t.key && e()
              }
            return (
              window.addEventListener("keydown", t, !0),
              window.addEventListener("blur", e),
              document.addEventListener("visibilitychange", e),
              () => {
                ;(window.removeEventListener("keydown", t, !0),
                  window.removeEventListener("blur", e),
                  document.removeEventListener("visibilitychange", e),
                  e())
              }
            )
          }),
          (eM[14] = t_),
          (eM[15] = tI),
          (eM[16] = tu),
          (eM[17] = g))
        : (g = eM[17]),
        eM[18] !== tI || eM[19] !== tu ? ((b = [tI, tu]), (eM[18] = tI), (eM[19] = tu), (eM[20] = b)) : (b = eM[20]),
        (0, a.useLayoutEffect)(g, b))
      let tZ = (e) => {
          let t = eW.find((e) => {
            let { id: t } = e
            return t === tr.current
          })
          null != e && null != t && e.id !== t.id && eD?.(e, t)
        },
        tO = (0, a.useEffectEvent)((e) => {
          if (e.ctrlKey || tb || tx <= 0) return
          ;(e.preventDefault(), e.stopPropagation())
          let t = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : -e.deltaY
          "webkitDirectionInvertedFromDevice" in e && !0 === e.webkitDirectionInvertedFromDevice && (t *= -1)
          let n = e.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? t : 30 * Math.sign(t)
          if (0 === n) return
          let l = td.current
          if (
            ((e.timeStamp - l.lastEventTime > 160 || Math.sign(n) !== Math.sign(l.accumulatedDelta)) &&
              (l.accumulatedDelta = 0),
            (l.lastEventTime = e.timeStamp),
            (l.accumulatedDelta = l.accumulatedDelta + n),
            30 > Math.abs(l.accumulatedDelta))
          )
            return
          let i = Math.sign(l.accumulatedDelta)
          l.accumulatedDelta = l.accumulatedDelta - 30 * i
          let r = (0, w.q)(0, tx, ty + i)
          if (r === ty || eW[r]?.activation != null) {
            l.accumulatedDelta = 0
            return
          }
          let a = tT(r, "wheel")
          ;(null != a && null != tC && eD?.(a, tC), tD())
        })
      if (
        (eM[21] !== tO
          ? ((v = () => {
              let e = tt.current
              if (null == e) return
              let t = (e) => tO(e)
              return (e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t))
            }),
            (eM[21] = tO),
            (eM[22] = v))
          : (v = eM[22]),
        eM[23] === Symbol.for("react.memo_cache_sentinel") ? ((j = [tt]), (eM[23] = j)) : (j = eM[23]),
        (0, a.useEffect)(v, j),
        eM[24] !== tR || eM[25] !== tc || eM[26] !== tu || eM[27] !== tE || eM[28] !== e4 || eM[29] !== eq
          ? ((A = () => {
              if (!eq || e4) return void tR.jump(tE)
              if (tu && null != ts.current) {
                tc && tR.jump(tE)
                return
              }
              return (0, D.e)(tR, tE, G)
            }),
            (T = [eq, tR, tE, tc, tu, e4]),
            (eM[24] = tR),
            (eM[25] = tc),
            (eM[26] = tu),
            (eM[27] = tE),
            (eM[28] = e4),
            (eM[29] = eq),
            (eM[30] = A),
            (eM[31] = T))
          : ((A = eM[30]), (T = eM[31])),
        (0, a.useLayoutEffect)(A, T),
        null == tC)
      )
        return null
      let tH = !tb && (tm || tu),
        tV = function (e, t) {
          let n = eW[e]
          if (!ew || eK || eU || n.isLocked) return
          let l = n.id === t.id,
            i = l ? n.onReselect?.() : n.id,
            r = l
              ? eW.find((e) => {
                  let { id: t } = e
                  return t === i
                })
              : n
          null == r || r.isLocked || r.id === t.id || (r.onEnter?.(t.id), eV(r), eD?.(r, t))
        },
        tF = function (e) {
          let t = ts.current
          if (null == t || !(e.target instanceof Element) || !e.target.hasPointerCapture(e.pointerId)) return
          let n = e.clientX - t.x,
            l = eW[t.index],
            i = l.activation?.unlockDistance
          if ((Math.abs(n) > 4 && (tn.current = !0), null != i && ta.current?.id === l.id)) {
            if (Math.abs(n) < i) return void tS.retreat.set((0, w.q)(0, 1, -n / i))
            tS.retreat.jump(0)
          }
          e8({ type: "pointer_move" })
          let r = t.grab + n,
            a = V(t.centers, r)
          ;(eX > 0 && (eJ.move(r - t.centers[eX - 1]), (a = Math.min(a, eX - 1))),
            null != i && t.index > 0 && n < 0 && (a = Math.min(a, t.index - 1)),
            te(a),
            tT(Math.round(a)))
        }
      ;(eM[32] === Symbol.for("react.memo_cache_sentinel")
        ? ((I = (0, C.A)("ThumbScale-Hvw8Fr", "ThumbInput-uGPr52")), (eM[32] = I))
        : (I = eM[32]),
        eM[33] !== tb
          ? ((H = (e) => {
              let t = ti.current
              tb || (null != t && t.x === e.clientX && t.y === e.clientY) || e8({ type: "thumb_hover", hovered: !0 })
            }),
            (eM[33] = tb),
            (eM[34] = H))
          : (H = eM[34]),
        eM[35] === Symbol.for("react.memo_cache_sentinel")
          ? ((F = () => {
              e8({ type: "thumb_hover", hovered: !1 })
            }),
            (eM[35] = F))
          : (F = eM[35]),
        eM[36] !== tP || eM[37] !== tf || eM[38] !== e4 || eM[39] !== tA || eM[40] !== eq
          ? (($ =
              eq && !e4 && !tA && tP && tf > 0
                ? (0, l.jsx)("span", {
                    className: "MaxBurst-OgP0dQ",
                    "data-model-picker-power-slider-max-burst": !0,
                    children: (0, l.jsx)(_.UH, {}, tf),
                  })
                : null),
            (eM[36] = tP),
            (eM[37] = tf),
            (eM[38] = e4),
            (eM[39] = tA),
            (eM[40] = eq),
            (eM[41] = $))
          : ($ = eM[41]))
      let t$ = !e4 && tH ? X : 1
      eM[42] !== t$ ? ((W = { scale: t$ }), (eM[42] = t$), (eM[43] = W)) : (W = eM[43])
      let tB = (0, l.jsxs)(y.zi, {
        ref: tl,
        "aria-hidden": !0,
        className: I,
        onBlur: tD,
        onPointerMove: H,
        onPointerLeave: F,
        tabIndex: -1,
        children: [
          $,
          (0, l.jsx)("span", {
            className: "ThumbWrapper-lnCvLe",
            style: W,
            children: (0, l.jsx)("span", {
              className: q,
              children:
                (tC.isLocked || tg) &&
                (0, l.jsx)("span", {
                  className: "flex size-full items-center justify-center",
                  children: tg && eU ? (0, l.jsx)(m.I, { asset: x }) : (0, l.jsx)(d.nr3, {}),
                }),
            }),
          }),
        ],
      })
      return (
        eM[44] !== tu || eM[45] !== eH
          ? ((Y = () => {
              tu || eH?.(null)
            }),
            (eM[44] = tu),
            (eM[45] = eH),
            (eM[46] = Y))
          : (Y = eM[46]),
        eM[47] !== tE ? ((J = [tE]), (eM[47] = tE), (eM[48] = J)) : (J = eM[48]),
        (0, l.jsx)("div", {
          className: "Container-qxn8NG",
          "data-keyboard-focused": eT,
          "data-model-picker-power-slider": "",
          children: (0, l.jsxs)(y.bL, {
            className: "Root-MhaajB",
            style: {
              gridTemplateColumns: (function (e) {
                let { fixedWidth: t, intervals: n } = Z(e)
                return e
                  .map(({ length: e }) => (1 === e ? "28px" : `calc(${26}px + (100% - ${t}px) * ${(e - 1) / n})`))
                  .join(" ")
              })(ez),
              columnGap: 8,
            },
            "data-orbit": tA,
            "data-locked": tg,
            "data-dragging": !tb && tc,
            "data-fast-mode": e0,
            "data-fast-mode-dot-transition": e3.phase,
            "data-highlighted": tP,
            "data-pointer-down": !tb && tu,
            "data-reduced-motion": e4,
            dir: "ltr",
            disabled: tb,
            max: Math.max(tx, 1),
            min: 0,
            onClick: (e) => {
              e.stopPropagation()
              let t = eb(e.target)
              null == t || (0 !== e.detail && tn.current) || tV(t, tC)
            },
            onKeyDown: (e) => {
              ;(eX >= 0 || e.target !== tl.current) && Q.has(e.key) && e.preventDefault()
            },
            onKeyDownCapture: (e) => {
              Q.has(e.key) && (tr.current = tC.id)
            },
            onLostPointerCapture: tD,
            onPointerCancel: () => {
              ;(tD(), null != to.current && (e8({ type: "preview_canceled" }), to.current()), (to.current = null))
            },
            onPointerDown: (e) => {
              if (e.defaultPrevented || ("touch" === e.pointerType && !e.isPrimary) || 0 !== e.button)
                return void e.preventDefault()
              if (((ti.current = { x: e.clientX, y: e.clientY }), tb)) e.preventDefault()
              else {
                ;((ts.current = null), (tn.current = !1))
                let t = eb(e.target)
                if (null != t && t !== ty) return void e.preventDefault()
                let n = O(e.currentTarget, ez)
                if (
                  ((to.current = e_ ?? null),
                  eI?.(),
                  (tr.current = tC.id),
                  (ta.current = tC),
                  e.target === tl.current || null != t)
                ) {
                  tR.stop()
                  let l = t ?? (0, w.q)(0, tx, tR.get()),
                    i = Math.floor(l),
                    r = n[i] + (n[Math.ceil(l)] - n[i]) * (l - i)
                  ;((ts.current = { x: e.clientX, centers: n, grab: r, index: ty }),
                    (e.target instanceof Element && (null != t || 1 === ez.length)
                      ? e.target
                      : e.currentTarget
                    ).setPointerCapture(e.pointerId),
                    e.preventDefault())
                } else {
                  ez.length > 1 &&
                    e.target instanceof Element &&
                    (e.target.setPointerCapture(e.pointerId), e.preventDefault())
                  let t = Math.round(V(n, e.clientX))
                  eW[t]?.activation == null && tT(t)
                }
                e8({ type: "pointer_down" })
              }
            },
            onPointerMove: (e) => {
              if (
                (e.stopPropagation(),
                (ti.current = { x: e.clientX, y: e.clientY }),
                !tb && 0 === e.buttons && null != eH)
              ) {
                let t = eW[Math.round(V(O(e.currentTarget, ez), e.clientX))]
                eH(t?.isLocked ? t.id : null)
              }
              tb || 0 === e.buttons || (e.preventDefault(), tF(e))
            },
            onPointerLeave: Y,
            onPointerUp: function (e) {
              ;(e.preventDefault(), (to.current = null))
              let t = ta.current
              ;(!tb &&
                null != t &&
                e.target instanceof Element &&
                e.target.hasPointerCapture(e.pointerId) &&
                (eJ.completed()
                  ? tV(eX, t)
                  : tr.current !== t.id
                    ? tZ(t)
                    : t.isLocked
                      ? eD?.(t, t)
                      : tn.current || null != eb(e.target) || (null != t.onReselect ? tV(ty, t) : eO?.())),
                tD())
            },
            onValueChange: (e) => {
              let t = e[0]
              null != t && null == ta.current && tT(Math.round(t))
            },
            onValueCommit: (e) => {
              ;(tZ(eW[Math.round(e.at(0) ?? -1)]), tD())
            },
            step: 1,
            ref: tt,
            value: J,
            children: [
              tA
                ? (0, l.jsx)(B, {
                    active: eq,
                    sections: tk,
                    shouldReduceMotion: e4,
                    gap: tS.gap,
                    clip: tS.clip,
                    progress: eJ.progress,
                    joined: tS.join,
                    tint: tS.tint,
                    fastModeEnabled: e0,
                  })
                : (0, l.jsx)(ef, {
                    active: eq,
                    sections: tk,
                    displayedIndex: ty,
                    animatedIndex: tR,
                    fastModeTransitionState: e3,
                    isMax: tP,
                    maxBurstKey: tf,
                    serviceTierKind: e1,
                    shouldReduceMotion: e4,
                    transitionsReady: void 0 === eB || eB,
                  }),
              ez.map((e, t) => {
                let n = eW.indexOf(e[0]),
                  i = 1 === e.length ? e[0] : void 0,
                  r = t === tw,
                  a = t < tw,
                  o =
                    null != i
                      ? (0, l.jsxs)("span", {
                          className: (0, C.A)(q, "SingleTick-Fqwjxi"),
                          "data-selected": r,
                          "data-joining": a || (tA && r),
                          children: [
                            a && (0, l.jsx)("span", { className: z, "data-selected": "true" }),
                            !a &&
                              null != i.Icon &&
                              (0, l.jsx)(i.Icon, {
                                progress: e4 || i !== eQ ? tM : eJ.progress,
                                joined: r && (!eJ.pulling || eJ.ready),
                              }),
                            !a && null == i.Icon && (eU || i.isLocked) && (0, l.jsx)(d.nr3, {}),
                          ],
                        })
                      : (0, l.jsx)(eg, {
                          start: n,
                          options: e,
                          displayedIndex: ty,
                          animatedIndex: tR,
                          isLockedScale: tg,
                          separate: t > tw,
                          children: e.includes(tC) && tB,
                        })
                return (0, l.jsx)(
                  "div",
                  {
                    className: "Section-eHlrUZ",
                    "data-variant": i?.variant,
                    "data-single-tick": null != i ? n : void 0,
                    "data-passed": a,
                    children: eA ? eA(o, i) : o,
                  },
                  e[0].id,
                )
              }),
            ],
          }),
        })
      )
    }
    function ed(e) {
      let { id: t } = e
      return t
    }
    function ec(e) {
      return null != e.activation
    }
    function eu(e) {
      let { isLocked: t } = e
      return t
    }
    function em(e) {
      return e.length > 0
    }
    function ef(e) {
      let t,
        n,
        r,
        a,
        o,
        s,
        d,
        c,
        u,
        m,
        f,
        p = (0, i.c)(42),
        {
          active: h,
          sections: g,
          displayedIndex: b,
          animatedIndex: v,
          fastModeTransitionState: x,
          isMax: C,
          maxBurstKey: L,
          serviceTierKind: M,
          shouldReduceMotion: S,
          transitionsReady: P,
        } = e
      p[0] !== g ? ((t = Z(g)), (p[0] = g), (p[1] = t)) : (t = p[1])
      let { fixedWidth: N, intervals: E } = t,
        R = g[g.length - 1],
        T = E + g.length - 1,
        D = h && !S,
        I = null != M,
        O = 0 === T ? 0 : (b / T) * 100
      p[2] !== T || p[3] !== N || p[4] !== E || p[5] !== R.length
        ? ((n = (e) => {
            if (1 === R.length) return "14px"
            let t = (0, w.q)(0, R.length - 1, T - e)
            return `calc(13px + (100% - ${N}px) * ${t / E})`
          }),
          (p[2] = T),
          (p[3] = N),
          (p[4] = E),
          (p[5] = R.length),
          (p[6] = n))
        : (n = p[6])
      let H = (0, k.G)(v, n),
        V = (0, k.G)(H, eh),
        F = (0, k.G)(H, ep),
        $ = I ? 1 : 0.9
      p[7] !== $ ? ((r = (e) => `translateX(calc(${$} * ${e}))`), (p[7] = $), (p[8] = r)) : (r = p[8])
      let B = (0, k.G)(H, r),
        K = `1 / span ${g.length}`
      return (
        p[9] !== K ? ((a = { gridColumn: K }), (p[9] = K), (p[10] = a)) : (a = p[10]),
        p[11] !== V ? ((o = { transform: V }), (p[11] = V), (p[12] = o)) : (o = p[12]),
        p[13] !== h ||
        p[14] !== B ||
        p[15] !== x ||
        p[16] !== C ||
        p[17] !== L ||
        p[18] !== S ||
        p[19] !== D ||
        p[20] !== P
          ? ((s = C
              ? (0, l.jsxs)(
                  j.P.span,
                  {
                    animate: { opacity: 1 },
                    className: "MaxEffects-UlPrfl",
                    exit: { opacity: 0 },
                    initial: { opacity: 0 },
                    style: { transform: B },
                    transition: S ? ea : Y,
                    children: [
                      (0, l.jsx)(_.He, { active: h, reveal: D && L > 0, shouldReduceMotion: S }),
                      (0, l.jsx)(A.N, {
                        children:
                          D && !x.enabled
                            ? (0, l.jsx)(
                                j.P.span,
                                {
                                  animate: { opacity: 1, transition: "exiting" === x.phase ? en : J, x: 0 },
                                  className: "ParticleTransition-Td0jiq",
                                  exit: { opacity: 0, transition: el, x: -110 },
                                  initial: !!P && { opacity: 0, x: 28 * ("exiting" === x.phase) },
                                  children: (0, l.jsx)(_.ui, { animationActive: h }),
                                },
                                `max-particles-${x.sequence}`,
                              )
                            : null,
                      }),
                    ],
                  },
                  "max-effects",
                )
              : null),
            (p[13] = h),
            (p[14] = B),
            (p[15] = x),
            (p[16] = C),
            (p[17] = L),
            (p[18] = S),
            (p[19] = D),
            (p[20] = P),
            (p[21] = s))
          : (s = p[21]),
        p[22] !== s ? ((d = (0, l.jsx)(A.N, { initial: !1, children: s })), (p[22] = s), (p[23] = d)) : (d = p[23]),
        p[24] !== o || p[25] !== d
          ? ((c = (0, l.jsx)(j.P.span, { "aria-hidden": !0, className: "Range-CJS9gM", style: o, children: d })),
            (p[24] = o),
            (p[25] = d),
            (p[26] = c))
          : (c = p[26]),
        p[27] !== h ||
        p[28] !== F ||
        p[29] !== O ||
        p[30] !== x ||
        p[31] !== C ||
        p[32] !== M ||
        p[33] !== D ||
        p[34] !== P
          ? ((u =
              D && x.enabled
                ? (0, l.jsx)(
                    j.P.span,
                    {
                      animate: { opacity: 1 },
                      className: "FastParticleClip-Xnp9Xs",
                      exit: { opacity: 0, transition: C ? et : er },
                      initial: { opacity: 0 },
                      style: { clipPath: F },
                      transition: C ? ee : ei,
                      children: (0, l.jsx)(_.MD, {
                        animationActive: h,
                        initialStartPercent: P ? O : 0,
                        speedMultiplier: "ultrafast" === M ? 2 : 1,
                      }),
                    },
                    `fast-particles-${x.sequence}`,
                  )
                : null),
            (p[27] = h),
            (p[28] = F),
            (p[29] = O),
            (p[30] = x),
            (p[31] = C),
            (p[32] = M),
            (p[33] = D),
            (p[34] = P),
            (p[35] = u))
          : (u = p[35]),
        p[36] !== u ? ((m = (0, l.jsx)(A.N, { initial: !1, children: u })), (p[36] = u), (p[37] = m)) : (m = p[37]),
        p[38] !== m || p[39] !== a || p[40] !== c
          ? ((f = (0, l.jsxs)(y.CC, { className: W, style: a, children: [c, m] })),
            (p[38] = m),
            (p[39] = a),
            (p[40] = c),
            (p[41] = f))
          : (f = p[41]),
        f
      )
    }
    function ep(e) {
      return `inset(0 ${e} 0 0)`
    }
    function eh(e) {
      return `translateX(calc(-1 * ${e}))`
    }
    function eg(e) {
      let t,
        n,
        r,
        a,
        o,
        s,
        c,
        u = (0, i.c)(27),
        { start: m, options: f, displayedIndex: p, animatedIndex: h, isLockedScale: g, separate: b, children: v } = e,
        x = f.length - 1
      u[0] !== x || u[1] !== m
        ? ((t = (e) => ex(100 * (0, w.q)(0, 1, (e - m) / x))), (u[0] = x), (u[1] = m), (u[2] = t))
        : (t = u[2])
      let y = (0, k.G)(h, t),
        L = b && W
      if (
        (u[3] !== L ? ((n = (0, C.A)("TickRail-KLjYfZ", L)), (u[3] = L), (u[4] = n)) : (n = u[4]),
        u[5] !== p || u[6] !== g || u[7] !== x || u[8] !== f || u[9] !== m)
      ) {
        let e
        ;(u[11] !== p || u[12] !== g || u[13] !== x || u[14] !== m
          ? ((e = (e, t) =>
              (0, l.jsx)(
                "span",
                {
                  className: z,
                  "data-locked": g || e.isLocked,
                  "data-selected": m + t <= p,
                  style: { left: ex((t / x) * 100) },
                  children:
                    e.isLocked && !g
                      ? (0, l.jsx)("span", {
                          className: "absolute inset-0 flex items-center justify-center",
                          children: (0, l.jsx)(d.nr3, {}),
                        })
                      : null,
                },
                e.id,
              )),
            (u[11] = p),
            (u[12] = g),
            (u[13] = x),
            (u[14] = m),
            (u[15] = e))
          : (e = u[15]),
          (r = f.map(e)),
          (u[5] = p),
          (u[6] = g),
          (u[7] = x),
          (u[8] = f),
          (u[9] = m),
          (u[10] = r))
      } else r = u[10]
      return (
        u[16] !== n || u[17] !== r
          ? ((a = (0, l.jsx)("div", { className: n, children: r })), (u[16] = n), (u[17] = r), (u[18] = a))
          : (a = u[18]),
        u[19] !== y ? ((o = { x: y }), (u[19] = y), (u[20] = o)) : (o = u[20]),
        u[21] !== v || u[22] !== o
          ? ((s = (0, l.jsx)(j.P.div, { className: "ThumbRail-wSdbev", style: o, children: v })),
            (u[21] = v),
            (u[22] = o),
            (u[23] = s))
          : (s = u[23]),
        u[24] !== a || u[25] !== s
          ? ((c = (0, l.jsxs)(l.Fragment, { children: [a, s] })), (u[24] = a), (u[25] = s), (u[26] = c))
          : (c = u[26]),
        c
      )
    }
    function eb(e) {
      if (!(e instanceof Element)) return
      let t = e.closest("[data-single-tick]")
      return null == t ? void 0 : Number(t.dataset.singleTick)
    }
    function ev(e, t) {
      switch (t.type) {
        case "pointer_down":
          return { ...e, isDragging: !1, isPointerDown: !0 }
        case "pointer_move":
          return e.isPointerDown && !e.isDragging ? { ...e, isDragging: !0 } : e
        case "pointer_up":
          return { ...e, isDragging: !1, isPointerDown: !1, isThumbHovered: !1 }
        case "preview_canceled":
          return { ...e, previewBaseOptionId: null, previewIndex: null, previewOptionIds: [] }
        case "preview_acknowledged": {
          let n = e.previewOptionIds.indexOf(t.optionId),
            l = -1 === n ? [] : e.previewOptionIds.slice(n + 1)
          return {
            ...e,
            previewBaseOptionId: 0 === l.length ? null : t.optionId,
            previewIndex: 0 === l.length ? null : e.previewIndex,
            previewOptionIds: l,
          }
        }
        case "thumb_hover":
          return { ...e, isThumbHovered: t.hovered }
        case "value_preview":
          return {
            ...e,
            maxBurstKey: t.enteredMax ? e.maxBurstKey + 1 : t.atMax ? e.maxBurstKey : 0,
            previewBaseOptionId: t.baseOptionId,
            previewIndex: t.index,
            previewOptionIds: null == e.previewBaseOptionId ? [t.optionId] : [...e.previewOptionIds, t.optionId],
          }
      }
    }
    function ex(e) {
      return `calc(${e}% + ${13 * (1 - e / 50)}px)`
    }
    var ey = n("buU0")
    function eC(e) {
      var t, n, r
      let d,
        u,
        m,
        f,
        p,
        v,
        x,
        y,
        C,
        L,
        M,
        w = (0, i.c)(65),
        {
          active: k,
          choiceRef: j,
          canConfirmSelection: A,
          deferredPowerModel: S,
          disabled: P,
          serviceTier: N,
          initialPowerSelectionId: E,
          onCommitPower: R,
          onCancelPower: T,
          onStartPower: D,
          onConfirmCurrentSelection: _,
          onHold: I,
          onPreviewPower: Z,
          previewPowerChanges: O,
          onSelectComplete: H,
          onSelectPower: V,
          sections: F,
          reasoningEffortTooltip: $,
          selectedPowerSelection: B,
          showAutoModeSlider: K,
          lockReason: U,
          shouldReduceMotion: q,
          transitionsReady: z,
          showUsageReminder: W,
          useProNaming: G,
        } = e,
        X = void 0 !== P && P,
        Q = void 0 !== K && K,
        Y = (0, h.A)(),
        J = (0, b.$)(void 0 !== G && G, "work-slider"),
        ee = (0, a.useId)(),
        et = (0, a.useId)(),
        [en, el] = (0, a.useState)(!1),
        ei = (0, a.useRef)(!1)
      if (w[0] !== F || w[1] !== B.id) {
        let e
        ;((d = F.flat()),
          w[4] !== B.id
            ? ((e = (e) => {
                let { id: t } = e
                return t === B.id
              }),
              (w[4] = B.id),
              (w[5] = e))
            : (e = w[5]),
          (u = d.findIndex(e)),
          (w[0] = F),
          (w[1] = B.id),
          (w[2] = d),
          (w[3] = u))
      } else ((d = w[2]), (u = w[3]))
      let er = u
      w[6] !== k ||
      w[7] !== ee ||
      w[8] !== A ||
      w[9] !== j ||
      w[10] !== S ||
      w[11] !== X ||
      w[12] !== et ||
      w[13] !== Y ||
      w[14] !== U ||
      w[15] !== R ||
      w[16] !== _ ||
      w[17] !== H ||
      w[18] !== V ||
      w[19] !== d ||
      w[20] !== $ ||
      w[21] !== B ||
      w[22] !== Q
        ? ((m = function (e, t) {
            let n = t?.label,
              i = t?.id === B.id
            return (0, l.jsx)(c.ms.Item, {
              allowWrap: !0,
              role: null == n ? "menuitem" : "menuitemcheckbox",
              "aria-checked": null == n ? void 0 : i,
              "aria-describedby": `${ee} ${et}`,
              "aria-keyshortcuts": "ArrowLeft ArrowRight",
              "aria-label":
                n ??
                (Q
                  ? Y.formatMessage({
                      id: "composer.modelPicker.autoMode.keyboardControl.ariaLabel",
                      defaultMessage: "Auto mode",
                    })
                  : Y.formatMessage({
                      id: "composer.modelPicker.workPower.keyboardControl.ariaLabel",
                      defaultMessage: "Power",
                    })),
              className: ey.A.SliderKeyboardControl,
              "data-reasoning-slider": !0,
              ref:
                null == n &&
                null != j &&
                k &&
                !X &&
                null == U &&
                ((A && null != _ && !B.isLocked) || d.some((e) => !e.isLocked && e.model !== B.model))
                  ? j
                  : void 0,
              disabled: !k || X || (null != n && t?.isLocked),
              onBlur: () => el(!1),
              onFocus: (e) => {
                el(e.currentTarget.matches(":focus-visible:not(:hover)"))
              },
              onKeyDown: (e) => {
                if (X) return
                let n = e.code === s.F
                if (null == t && "Enter" === e.key) {
                  ;(e.preventDefault(), e.stopPropagation(), B.isLocked ? R?.(B, B) : H?.())
                  return
                }
                let l =
                  "ArrowLeft" === e.key || (n && "ArrowUp" === e.key)
                    ? "decrease"
                    : "ArrowRight" === e.key || (n && "ArrowDown" === e.key)
                      ? "increase"
                      : null
                if (null == l) return
                let i = (0, g.cp)(d, B, l)
                ;(null != S && e.defaultPrevented && e.target !== e.currentTarget && (ei.current || i?.model === S)) ||
                  (el(!0),
                  e.preventDefault(),
                  e.stopPropagation(),
                  null != i && i.id !== B.id && null == i.activation && (V(i), R?.(i, B)))
              },
              onKeyDownCapture: () => {
                ei.current = !1
              },
              onPointerDownCapture: () => el(!1),
              onPointerMove: null == n ? eM : void 0,
              onPointerDown: (e) => {
                null == t && e.target === e.currentTarget && e.stopPropagation()
              },
              onPointerMoveCapture: () => el(!1),
              onSelect: eL,
              tooltipText: n ?? $,
              tooltipSide: null != n ? "top" : void 0,
              variant: "unstyled",
              children: e,
            })
          }),
          (w[6] = k),
          (w[7] = ee),
          (w[8] = A),
          (w[9] = j),
          (w[10] = S),
          (w[11] = X),
          (w[12] = et),
          (w[13] = Y),
          (w[14] = U),
          (w[15] = R),
          (w[16] = _),
          (w[17] = H),
          (w[18] = V),
          (w[19] = d),
          (w[20] = $),
          (w[21] = B),
          (w[22] = Q),
          (w[23] = m))
        : (m = w[23])
      let ea = m,
        eo = ey.A,
        ed =
          er >= 0 &&
          (0, l.jsx)(o.A, {
            id: "composer.modelPicker.workPower.keyboardControl.value.v2",
            defaultMessage:
              "{value}, {position} of {total}.{showUsageReminder, select, true { Consumes usage faster} other {}}",
            values: {
              position: er + 1,
              total: d.length,
              value:
                ((t = B),
                (n = Y),
                (r = J),
                t.isLocked
                  ? n.formatMessage(
                      { id: "composer.modelPicker.lockedModel.ariaLabel", defaultMessage: "{model}, locked" },
                      { model: t.modelLabel },
                    )
                  : (t.sliderLabel ?? `${t.modelLabel} ${n.formatMessage(r[t.reasoningEffort])}`)),
              showUsageReminder: void 0 !== W && W,
            },
          })
      ;(w[24] !== ee || w[25] !== ed || w[26] !== eo.KeyboardAnnouncement
        ? ((f = (0, l.jsx)("span", {
            "aria-live": "polite",
            className: eo.KeyboardAnnouncement,
            id: ee,
            role: "status",
            children: ed,
          })),
          (w[24] = ee),
          (w[25] = ed),
          (w[26] = eo.KeyboardAnnouncement),
          (w[27] = f))
        : (f = w[27]),
        w[28] !== Q
          ? ((p = Q
              ? (0, l.jsx)(o.A, {
                  id: "composer.modelPicker.autoMode.keyboardControl.instructions",
                  defaultMessage: "Use Left and Right arrow keys to adjust Auto mode",
                })
              : (0, l.jsx)(o.A, {
                  id: "composer.modelPicker.workPower.keyboardControl.instructions",
                  defaultMessage: "Use Left and Right arrow keys to adjust power",
                })),
            (w[28] = Q),
            (w[29] = p))
          : (p = w[29]),
        w[30] !== et || w[31] !== p
          ? ((v = (0, l.jsx)("span", { className: ey.A.KeyboardAnnouncement, id: et, children: p })),
            (w[30] = et),
            (w[31] = p),
            (w[32] = v))
          : (v = w[32]))
      let ec = null != U
      ;(w[33] !== Z ? ((x = () => Z(null)), (w[33] = Z), (w[34] = x)) : (x = w[34]),
        w[35] !== S ? ((y = (e) => e.model === S), (w[35] = S), (w[36] = y)) : (y = w[36]),
        w[37] !== S || w[38] !== R
          ? ((C = (e, t) => {
              ;((ei.current = e.model === S), R?.(e, t))
            }),
            (w[37] = S),
            (w[38] = R),
            (w[39] = C))
          : (C = w[39]))
      let eu = O ? Z : void 0
      return (
        w[40] !== k ||
        w[41] !== X ||
        w[42] !== E ||
        w[43] !== en ||
        w[44] !== T ||
        w[45] !== _ ||
        w[46] !== I ||
        w[47] !== V ||
        w[48] !== D ||
        w[49] !== ea ||
        w[50] !== F ||
        w[51] !== B.id ||
        w[52] !== N ||
        w[53] !== q ||
        w[54] !== ec ||
        w[55] !== x ||
        w[56] !== y ||
        w[57] !== C ||
        w[58] !== eu ||
        w[59] !== z
          ? ((L = (0, l.jsx)(es, {
              onHold: I,
              showLockedPowerSlider: ec,
              active: k,
              disabled: X,
              serviceTier: N,
              initialOptionId: E,
              keyboardControlFocused: en,
              onStartOption: D,
              onCancelOption: T,
              onClearDeferredPreview: x,
              onConfirmCurrentOption: _,
              shouldDeferSelection: y,
              onCommitOption: C,
              onPreviewOption: eu,
              onSelectOption: V,
              sections: F,
              renderSection: ea,
              selectedOptionId: B.id,
              shouldReduceMotion: q,
              transitionsReady: z,
            })),
            (w[40] = k),
            (w[41] = X),
            (w[42] = E),
            (w[43] = en),
            (w[44] = T),
            (w[45] = _),
            (w[46] = I),
            (w[47] = V),
            (w[48] = D),
            (w[49] = ea),
            (w[50] = F),
            (w[51] = B.id),
            (w[52] = N),
            (w[53] = q),
            (w[54] = ec),
            (w[55] = x),
            (w[56] = y),
            (w[57] = C),
            (w[58] = eu),
            (w[59] = z),
            (w[60] = L))
          : (L = w[60]),
        w[61] !== f || w[62] !== v || w[63] !== L
          ? ((M = (0, l.jsxs)(l.Fragment, { children: [f, v, L] })), (w[61] = f), (w[62] = v), (w[63] = L), (w[64] = M))
          : (M = w[64]),
        M
      )
    }
    function eL(e) {
      return e.preventDefault()
    }
    function eM(e) {
      return e.preventDefault()
    }
    var ew = n("GzR8")
    let ek = (0, v.a)({
      name: "chevron-right-lg-bold-12",
      canvas: {
        width: 12,
        height: 12,
        viewBox: "0 0 12 12",
        frame: { x: 0, y: 0, width: 12, height: 12 },
        inkBounds: { x: 3.924805, y: 1.549805, width: 5.046631, height: 8.900391 },
        visualBounds: { x: 3.924805, y: 1.549805, width: 5.046631, height: 8.900391 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.924805, y: 1.549805, width: 5.046631, height: 8.900391 },
        center: { x: 6.448121, y: 6.000001 },
        insets: { top: 1.549805, right: 3.028564, bottom: 1.549804, left: 3.924805 },
        anchors: { frame: { x: 6, y: 6 }, ink: { x: 6.448121, y: 6.000001 }, foreground: { x: 6.448121, y: 6.000001 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M4.134375 9.253125c-0.28125 0.271875-0.28125 0.721875 0 0.99375 0.271875 0.271875 0.7125 0.271875 0.984375 0l3.571875-3.571875c0.375-0.375 0.375-0.975 0-1.35l-3.571875-3.571875c-0.271875-0.271875-0.7125-0.271875-0.984375 0-0.28125 0.271875-0.28125 0.721875 0 0.99375l3.253125 3.253125-3.253125 3.253125z" fill="currentColor"/>',
      ],
    })
    var ej = n("RmvK"),
      eA = n("eR8N"),
      eS = n("iGy4"),
      eP = n("l2g8"),
      eN = n("ysbC")
    function eE(e) {
      let t,
        n,
        s = (0, i.c)(27),
        {
          className: d,
          contentRef: u,
          disabled: m,
          keepOpenOnSelect: f,
          selectedServiceTier: g,
          serviceTierOptions: b,
          serviceTierOptionsLoading: v,
          triggerContent: x,
          onClosePicker: y,
          onSelectServiceTier: C,
        } = e,
        L = (0, h.A)(),
        [M, w] = (0, a.useState)(!1),
        k = (0, a.useRef)(null)
      if (0 === b.length) return null
      if (
        s[0] !== d ||
        s[1] !== u ||
        s[2] !== m ||
        s[3] !== L ||
        s[4] !== f ||
        s[5] !== y ||
        s[6] !== C ||
        s[7] !== M ||
        s[8] !== g ||
        s[9] !== b ||
        s[10] !== v ||
        s[11] !== x
      ) {
        n = Symbol.for("react.early_return_sentinel")
        e: {
          let e, i, a
          s[14] !== L
            ? ((e = (e) => {
                if ("fast" !== e.iconKind) return e
                let t = e.description
                if ("string" != typeof t) {
                  let n = { speedMultiplier: e.speedMultiplier ?? 1.5 }
                  t =
                    null != e.freeFastBadge
                      ? L.formatMessage(
                          {
                            id: "composer.intelligencePicker.fastMode.advanced.offerSpeed",
                            defaultMessage: "{speedMultiplier, number}x speed",
                          },
                          n,
                        )
                      : L.formatMessage(
                          {
                            id: "composer.intelligencePicker.fastMode.advanced.subtitle.withMultiplier",
                            defaultMessage: "{speedMultiplier, number}x speed, more usage",
                          },
                          n,
                        )
                }
                return {
                  ...e,
                  label:
                    "string" == typeof e.label
                      ? e.label
                      : L.formatMessage({
                          id: "composer.intelligencePicker.fastMode.advanced.title",
                          defaultMessage: "Fast",
                        }),
                  description: t,
                }
              }),
              (s[14] = L),
              (s[15] = e))
            : (e = s[15])
          let h = b.map(e),
            j =
              h.find((e) => {
                let { value: t } = e
                return t === g
              }) ?? h.find(eR),
            A =
              null == j
                ? void 0
                : L.formatMessage(
                    { id: "composer.intelligenceDropdown.speed.rowAriaLabel", defaultMessage: "Speed {speed}" },
                    { speed: (0, eN.K)(L, j.label) },
                  )
          s[16] !== f || s[17] !== C || s[18] !== g || s[19] !== v || s[20] !== x
            ? ((i = (e) => {
                let t = e.value === g,
                  n = null != e.freeFastBadge
                return (0, l.jsx)(
                  c.ms.Item,
                  {
                    role: "menuitemradio",
                    "aria-checked": t,
                    allowWrap: n,
                    disabled: v,
                    subTextAllowWrap: !0,
                    rightIconAsset: t ? r.G : void 0,
                    SubText:
                      "" === e.description
                        ? void 0
                        : (0, l.jsx)("span", {
                            className: "text-codex-description",
                            children: (0, eN.B)(e.description),
                          }),
                    onSelect: (t) => {
                      ;(f && null == x && t.preventDefault(), C(e.value))
                    },
                    children: n
                      ? (0, l.jsxs)("span", {
                          className: "flex flex-wrap items-center gap-1.5",
                          children: [(0, eN.B)(e.label), e.freeFastBadge],
                        })
                      : (0, eN.B)(e.label),
                  },
                  e.value ?? "standard",
                )
              }),
              (s[16] = f),
              (s[17] = C),
              (s[18] = g),
              (s[19] = v),
              (s[20] = x),
              (s[21] = i))
            : (i = s[21])
          let S = h.map(i)
          if (null != x) {
            let e, t, i, r
            ;(s[22] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (e) => {
                  e.preventDefault()
                  let t = k.current
                  t?.ownerDocument.hasFocus() &&
                    t.ownerDocument.activeElement === t.ownerDocument.body &&
                    t.focus({ preventScroll: !0 })
                }),
                (s[22] = e))
              : (e = s[22]),
              s[23] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (e) => {
                    let t = e.currentTarget.matches(":dir(rtl)")
                    e.key === (t ? "ArrowRight" : "ArrowLeft") && (e.preventDefault(), w(!1))
                  }),
                  (s[23] = t))
                : (t = s[23]),
              s[24] === Symbol.for("react.memo_cache_sentinel")
                ? ((i = (e) => {
                    let t = e.currentTarget.matches(":dir(rtl)")
                    e.key === (t ? "ArrowLeft" : "ArrowRight") && (e.preventDefault(), w(!0))
                  }),
                  (r = (e) => {
                    0 === e.detail && w(!0)
                  }),
                  (s[24] = i),
                  (s[25] = r))
                : ((i = s[24]), (r = s[25])),
              (n = (0, l.jsx)(c.Ab, {
                contentRef: u,
                align: "start",
                side: "top",
                open: M,
                onOpenChange: w,
                onCloseAutoFocus: e,
                onEscapeKeyDown: y,
                onContentKeyDownCapture: t,
                contentClassName: "w-[233px]",
                disabled: m,
                triggerButton: (0, l.jsx)("button", {
                  ref: k,
                  type: "button",
                  role: "menuitem",
                  tabIndex: -1,
                  className: d,
                  "aria-label": A,
                  onKeyDown: i,
                  onClick: r,
                  children: x,
                }),
                children: S,
              })))
            break e
          }
          ;(s[26] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, l.jsx)(o.A, { id: "settings.agent.speed.label", defaultMessage: "Speed" })), (s[26] = a))
            : (a = s[26]),
            (t = (0, l.jsx)(p, {
              ariaLabel: A,
              label: a,
              value: null != j ? (0, eN.B)(j.label) : void 0,
              contentClassName: "w-[233px]",
              children: S,
            })))
        }
        ;((s[0] = d),
          (s[1] = u),
          (s[2] = m),
          (s[3] = L),
          (s[4] = f),
          (s[5] = y),
          (s[6] = C),
          (s[7] = M),
          (s[8] = g),
          (s[9] = b),
          (s[10] = v),
          (s[11] = x),
          (s[12] = t),
          (s[13] = n))
      } else ((t = s[12]), (n = s[13]))
      return n !== Symbol.for("react.early_return_sentinel") ? n : t
    }
    function eR(e) {
      let { value: t } = e
      return null == t
    }
    function eT(e) {
      let t,
        n,
        r,
        s,
        u,
        f,
        p,
        g,
        v,
        x,
        y,
        C,
        L,
        M,
        w,
        k,
        j,
        S,
        P,
        N,
        E,
        R,
        T,
        D,
        _ = (0, i.c)(152),
        {
          active: I,
          fallbackModelLabel: Z,
          committedModel: O,
          holdProgress: H,
          isAutoSelection: V,
          isExplicitModelSelection: F,
          isMergedPicker: $,
          stackLabels: B,
          modelSelectionDisabled: K,
          powerSelectionDisabled: U,
          onClosePicker: q,
          onResetToDefault: z,
          onSelectServiceTier: W,
          onToggle: G,
          resetToDefaultDisabled: X,
          resetChoiceRef: Q,
          selectedPowerSelection: Y,
          selectedServiceTier: J,
          serviceTierOptions: ee,
          serviceTierOptionsLoading: et,
          speedMenuRef: en,
          shouldReduceMotion: el,
          showAutoModeSlider: ei,
          showEffortHeader: er,
          holding: ea,
          showUsageWarning: eo,
          useProNaming: es,
        } = e,
        ed = void 0 !== U && U,
        ec = void 0 !== ei && ei,
        eu = void 0 !== es && es,
        em = (0, h.A)()
      _[0] !== eu ? ((t = (0, b.$)(eu, "default")), (_[0] = eu), (_[1] = t)) : (t = _[1])
      let ef = t,
        ep = Y?.labels,
        eh = Y?.isLocked === !0,
        eg = Y?.reasoningEffort,
        eb = eh ? void 0 : Y?.variant,
        ev = "highlighted" === eb,
        ex = ep?.effort
      _[2] !== eg || _[3] !== ef || _[4] !== ex
        ? ((n = ex ?? (null == eg ? null : (0, l.jsx)(o.A, { ...ef[eg] }))),
          (_[2] = eg),
          (_[3] = ef),
          (_[4] = ex),
          (_[5] = n))
        : (n = _[5])
      let eC = n,
        eL = ep?.model,
        eM = !ec && null != Y && B,
        ew = (0, a.useId)(),
        ej = (0, a.useId)()
      _[6] !== J ? ((r = (0, eP.Qw)(J)), (_[6] = J), (_[7] = r)) : (r = _[7])
      let eN = r
      _[8] !== ee ? ((s = ee.find(eI)), (_[8] = ee), (_[9] = s)) : (s = _[9])
      let eR = s
      _[10] !== ee ? ((u = ee.find(e_)), (_[10] = ee), (_[11] = u)) : (u = _[11])
      let eT = u
      _[12] !== em || _[13] !== eN
        ? ((f = eN
            ? em.formatMessage({
                id: "composer.intelligencePicker.standardMode.toggle.enable.ariaLabel",
                defaultMessage: "Enable standard mode",
              })
            : em.formatMessage({
                id: "composer.intelligencePicker.fastMode.toggle.enable.ariaLabel",
                defaultMessage: "Enable fast mode",
              })),
          (_[12] = em),
          (_[13] = eN),
          (_[14] = f))
        : (f = _[14])
      let eO = f
      _[15] !== eO || _[16] !== eT || _[17] !== $
        ? ((p =
            $ && "string" == typeof eT?.description
              ? { title: "string" == typeof eT.label ? eT.label : eO, subtitle: eT.description }
              : void 0),
          (_[15] = eO),
          (_[16] = eT),
          (_[17] = $),
          (_[18] = p))
        : (p = _[18])
      let eV = p
      _[19] !== V || _[20] !== eV
        ? ((g =
            V && null == eV
              ? (0, l.jsx)(o.A, {
                  id: "composer.intelligencePicker.fastMode.auto.tooltip.title",
                  defaultMessage: "Fast on eligible models",
                })
              : null),
          (_[19] = V),
          (_[20] = eV),
          (_[21] = g))
        : (g = _[21])
      let eF = g
      _[22] !== V
        ? ((v = V
            ? (0, l.jsx)(o.A, {
                id: "composer.intelligencePicker.fastMode.auto.tooltip.description",
                defaultMessage: "More usage when Fast runs.",
              })
            : (0, l.jsx)(o.A, {
                id: "composer.intelligencePicker.fastMode.moreUsage.tooltip",
                defaultMessage: "More usage",
              })),
          (_[22] = V),
          (_[23] = v))
        : (v = _[23])
      let e$ = v
      _[24] !== e$ || _[25] !== eT?.freeFastBadge
        ? ((x = eT?.freeFastBadge != null ? (0, l.jsx)(o.A, { ...eP.sN.businessFastOffer }) : e$),
          (_[24] = e$),
          (_[25] = eT?.freeFastBadge),
          (_[26] = x))
        : (x = _[26])
      let eB = x,
        eK = eV?.subtitle ?? eB
      if (_[27] !== J || _[28] !== ee) {
        let e
        ;(_[30] !== J
          ? ((e = (e) => {
              let { value: t } = e
              return t === J
            }),
            (_[30] = J),
            (_[31] = e))
          : (e = _[31]),
          (y = ee.find(e)),
          (_[27] = J),
          (_[28] = ee),
          (_[29] = y))
      } else y = _[29]
      let eU = y,
        eq = ee.some(eD),
        ez = null != W && ee.length > 1,
        eW = ez && null != eR && null != eT,
        eG = eU?.value != null,
        eX = er && null != ex && null == eL,
        eQ = F && !eX && (ea || eo) && !eh,
        eY = eq ? eG : eN,
        eJ = eY ? d.gti : d.h2I
      ;(_[32] !== eJ || _[33] !== eU?.iconKind
        ? ((C =
            eU?.iconKind === "ultrafast"
              ? (0, l.jsx)(eS.A, { "aria-hidden": !0, className: ey.A.UltrafastIcon })
              : (0, l.jsx)(eJ, {})),
          (_[32] = eJ),
          (_[33] = eU?.iconKind),
          (_[34] = C))
        : (C = _[34]),
        _[35] !== eY || _[36] !== C
          ? ((L = (0, l.jsx)("span", {
              className: ey.A.FastModeToggleContent,
              "data-fast-mode-enabled": eY,
              children: C,
            })),
            (_[35] = eY),
            (_[36] = C),
            (_[37] = L))
          : (L = _[37]))
      let e1 = L,
        e0 = null
      if (ez && eq) {
        let e
        ;(_[38] !== q || _[39] !== W || _[40] !== J || _[41] !== ee || _[42] !== et || _[43] !== e1 || _[44] !== en
          ? ((e = (0, l.jsx)(eE, {
              contentRef: en,
              className: ey.A.FastModeToggle,
              disabled: et,
              keepOpenOnSelect: !0,
              selectedServiceTier: J,
              serviceTierOptions: ee,
              serviceTierOptionsLoading: et,
              triggerContent: e1,
              onClosePicker: q,
              onSelectServiceTier: W,
            })),
            (_[38] = q),
            (_[39] = W),
            (_[40] = J),
            (_[41] = ee),
            (_[42] = et),
            (_[43] = e1),
            (_[44] = en),
            (_[45] = e))
          : (e = _[45]),
          (e0 = e))
      } else if (eW) {
        let e,
          t,
          n,
          i,
          r,
          a,
          s,
          d = eV?.title ?? eO
        _[46] !== eT || _[47] !== eN || _[48] !== W || _[49] !== eR
          ? ((e = (e) => {
              ;(e.preventDefault(), W(eN ? eR.value : eT.value))
            }),
            (_[46] = eT),
            (_[47] = eN),
            (_[48] = W),
            (_[49] = eR),
            (_[50] = e))
          : (e = _[50])
        let u = V || void 0
        ;(_[51] !== eF || _[52] !== eT || _[53] !== eV?.title
          ? ((t =
              eV?.title ??
              eF ??
              (0, l.jsx)(o.A, {
                id: "composer.intelligencePicker.fastMode.speed.tooltip.withMultiplier",
                defaultMessage: "{speedMultiplier, number}x speed",
                values: { speedMultiplier: eT.speedMultiplier ?? 1.5 },
              })),
            (_[51] = eF),
            (_[52] = eT),
            (_[53] = eV?.title),
            (_[54] = t))
          : (t = _[54]),
          _[55] !== t ? ((n = (0, l.jsx)("span", { children: t })), (_[55] = t), (_[56] = n)) : (n = _[56]),
          _[57] !== eK
            ? ((i = "" !== eK && (0, l.jsx)("span", { className: "opacity-65", children: eK })),
              (_[57] = eK),
              (_[58] = i))
            : (i = _[58]),
          _[59] !== u || _[60] !== n || _[61] !== i
            ? ((r = (0, l.jsxs)("span", { "aria-hidden": u, className: "flex flex-col text-start", children: [n, i] })),
              (_[59] = u),
              (_[60] = n),
              (_[61] = i),
              (_[62] = r))
            : (r = _[62]),
          _[63] !== eF || _[64] !== ew || _[65] !== eK
            ? ((a = (0, l.jsxs)("span", { className: ey.A.KeyboardAnnouncement, id: ew, children: [eF, " ", eK] })),
              (_[63] = eF),
              (_[64] = ew),
              (_[65] = eK),
              (_[66] = a))
            : (a = _[66]),
          _[67] !== ew ||
          _[68] !== eN ||
          _[69] !== et ||
          _[70] !== e1 ||
          _[71] !== d ||
          _[72] !== e ||
          _[73] !== r ||
          _[74] !== a
            ? ((s = (0, l.jsxs)(c.ms.Item, {
                "aria-checked": eN,
                "aria-describedby": ew,
                "aria-label": d,
                className: ey.A.FastModeToggle,
                disabled: et,
                onSelect: e,
                role: "menuitemcheckbox",
                tooltipSide: "top",
                tooltipText: r,
                variant: "unstyled",
                children: [a, e1],
              })),
              (_[67] = ew),
              (_[68] = eN),
              (_[69] = et),
              (_[70] = e1),
              (_[71] = d),
              (_[72] = e),
              (_[73] = r),
              (_[74] = a),
              (_[75] = s))
            : (s = _[75]),
          (e0 = s))
      }
      let e5 = $ && ev && "ultra" === eg,
        e4 = O ?? "",
        e2 = V && !ec ? ey.A.AutoViewControls : ey.A.ViewControls,
        e3 = (eM ?? F) && !eh,
        e7 = null != e0,
        e6 = !1 === eM,
        e8 = K ? void 0 : ej,
        e9 = (V && K) || void 0
      _[76] !== em || _[77] !== K
        ? ((M = K
            ? void 0
            : em.formatMessage({
                id: "composer.modelPicker.modelList.open.ariaLabel",
                defaultMessage: "Select model",
              })),
          (_[76] = em),
          (_[77] = K),
          (_[78] = M))
        : (M = _[78])
      let te = !K
      _[79] !== K || _[80] !== G
        ? ((w = (e) => {
            ;(e.preventDefault(), K || G())
          }),
          (_[79] = K),
          (_[80] = G),
          (_[81] = w))
        : (w = _[81])
      let tt = K ? -1 : 0,
        tn = Y?.id ?? Z
      return (
        _[82] !== O ||
        _[83] !== e4 ||
        _[84] !== Z ||
        _[85] !== ea ||
        _[86] !== eX ||
        _[87] !== eh ||
        _[88] !== eL ||
        _[89] !== Y ||
        _[90] !== eQ
          ? ((k = eX
              ? null
              : (0, l.jsxs)("span", {
                  className: ey.A.ViewToggleModelLabel,
                  "data-model-selection-label": eQ || eh ? void 0 : e4,
                  children: [
                    ea &&
                      (0, l.jsx)(o.A, {
                        id: "composer.modelPicker.power.keepHolding",
                        defaultMessage: "Keep holding to enable",
                      }),
                    eQ &&
                      !ea &&
                      (0, l.jsx)(o.A, {
                        id: "composer.modelPicker.power.ultraUsageWarning",
                        defaultMessage: "Consumes usage limits faster",
                      }),
                    !eQ &&
                      (eh
                        ? (0, l.jsx)(o.A, {
                            id: "composer.modelPicker.lockedModel.unlockLabel",
                            defaultMessage: "Unlock {model}",
                            values: {
                              model: (0, l.jsx)("span", {
                                className: "inline-flex",
                                children: (0, l.jsx)(eA.P, {
                                  model: Y.model,
                                  displayName: Y.modelLabel,
                                  stripGptPrefix: !0,
                                }),
                              }),
                            },
                          })
                        : (eL ??
                          (0, l.jsx)(eA.P, {
                            model: Y?.model ?? O ?? "",
                            displayName: Y?.modelLabel ?? Z,
                            stripGptPrefix: !0,
                          }))),
                  ],
                })),
            (_[82] = O),
            (_[83] = e4),
            (_[84] = Z),
            (_[85] = ea),
            (_[86] = eX),
            (_[87] = eh),
            (_[88] = eL),
            (_[89] = Y),
            (_[90] = eQ),
            (_[91] = k))
          : (k = _[91]),
        _[92] !== e4 ||
        _[93] !== eC ||
        _[94] !== e5 ||
        _[95] !== H ||
        _[96] !== eX ||
        _[97] !== F ||
        _[98] !== ev ||
        _[99] !== eh ||
        _[100] !== ep?.effortIsModelName ||
        _[101] !== ed ||
        _[102] !== eL ||
        _[103] !== el ||
        _[104] !== eM ||
        _[105] !== er ||
        _[106] !== B ||
        _[107] !== eb
          ? ((j =
              er && !eh
                ? (0, l.jsx)("span", {
                    className: ey.A.ViewToggleEffortLabel,
                    "data-model-selection-label": ep?.effortIsModelName ? e4 : void 0,
                    "data-power-disabled": ed,
                    "data-accent": eM ?? (F || null != eL),
                    "data-effort-only": eX,
                    "data-maximum": (null == B || e5) && ev,
                    "data-orbit": "orbit" === eb,
                    "data-merged-highlight": e5,
                    children: el || null == H ? eC : (0, l.jsx)(eZ, { progress: H, children: eC }),
                  })
                : null),
            (_[92] = e4),
            (_[93] = eC),
            (_[94] = e5),
            (_[95] = H),
            (_[96] = eX),
            (_[97] = F),
            (_[98] = ev),
            (_[99] = eh),
            (_[100] = ep?.effortIsModelName),
            (_[101] = ed),
            (_[102] = eL),
            (_[103] = el),
            (_[104] = eM),
            (_[105] = er),
            (_[106] = B),
            (_[107] = eb),
            (_[108] = j))
          : (j = _[108]),
        _[109] !== eQ || _[110] !== B
          ? ((S =
              !eQ &&
              (!1 === B
                ? (0, l.jsx)(m.I, { className: ey.A.ViewToggleIcon, asset: ek })
                : (0, l.jsx)(d.INk, { className: ey.A.ViewToggleIcon }))),
            (_[109] = eQ),
            (_[110] = B),
            (_[111] = S))
          : (S = _[111]),
        _[112] !== ej || _[113] !== tn || _[114] !== k || _[115] !== j || _[116] !== S
          ? ((P = (0, l.jsxs)("span", { className: ey.A.ViewToggleContent, id: ej, children: [k, j, S] }, tn)),
            (_[112] = ej),
            (_[113] = tn),
            (_[114] = k),
            (_[115] = j),
            (_[116] = S),
            (_[117] = P))
          : (P = _[117]),
        _[118] !== e8 || _[119] !== e9 || _[120] !== M || _[121] !== te || _[122] !== w || _[123] !== tt || _[124] !== P
          ? ((N = (0, l.jsx)(c.ms.Item, {
              "aria-describedby": e8,
              "aria-disabled": e9,
              "aria-label": M,
              className: ey.A.ViewToggle,
              "data-interactive": te,
              "data-model-picker-view-toggle": !0,
              onSelect: w,
              tabIndex: tt,
              variant: "unstyled",
              children: P,
            })),
            (_[118] = e8),
            (_[119] = e9),
            (_[120] = M),
            (_[121] = te),
            (_[122] = w),
            (_[123] = tt),
            (_[124] = P),
            (_[125] = N))
          : (N = _[125]),
        _[126] !== $ || _[127] !== el || _[128] !== e0 || _[129] !== e1
          ? ((E =
              $ && !el
                ? (0, l.jsx)(A.N, { initial: !1, children: e0 && (0, l.jsx)(eH, { icon: e1, children: e0 }) })
                : e0),
            (_[126] = $),
            (_[127] = el),
            (_[128] = e0),
            (_[129] = e1),
            (_[130] = E))
          : (E = _[130]),
        _[131] !== ev || _[132] !== E
          ? ((R = (0, l.jsx)("div", { className: ey.A.HeaderShortcuts, "data-max-power-selection": ev, children: E })),
            (_[131] = ev),
            (_[132] = E),
            (_[133] = R))
          : (R = _[133]),
        _[134] !== I || _[135] !== em || _[136] !== V || _[137] !== eh || _[138] !== z || _[139] !== Q || _[140] !== X
          ? ((T =
              V || eh || null == z
                ? null
                : (0, l.jsx)(c.ms.Item, {
                    "aria-label": em.formatMessage({
                      id: "composer.modelPicker.resetToDefault",
                      defaultMessage: "Reset to default",
                    }),
                    className: ey.A.ResetToDefault,
                    disabled: X,
                    ref: I && !X ? Q : void 0,
                    onSelect: (e) => {
                      ;(e.preventDefault(), z())
                    },
                    tooltipSide: "top",
                    tooltipText: (0, l.jsx)(o.A, {
                      id: "composer.modelPicker.resetToDefault",
                      defaultMessage: "Reset to default",
                    }),
                    variant: "unstyled",
                    children: (0, l.jsx)("span", {
                      className: ey.A.ResetToDefaultContent,
                      children: (0, l.jsx)(d.aEL, {}),
                    }),
                  })),
            (_[134] = I),
            (_[135] = em),
            (_[136] = V),
            (_[137] = eh),
            (_[138] = z),
            (_[139] = Q),
            (_[140] = X),
            (_[141] = T))
          : (T = _[141]),
        _[142] !== er ||
        _[143] !== eQ ||
        _[144] !== e2 ||
        _[145] !== e3 ||
        _[146] !== e7 ||
        _[147] !== e6 ||
        _[148] !== N ||
        _[149] !== R ||
        _[150] !== T
          ? ((D = (0, l.jsxs)("div", {
              className: e2,
              "data-explicit-model": e3,
              "data-has-speed-control": e7,
              "data-inline-model": e6,
              "data-effort-header": er,
              "data-ultra-warning-visible": eQ,
              children: [N, R, T],
            })),
            (_[142] = er),
            (_[143] = eQ),
            (_[144] = e2),
            (_[145] = e3),
            (_[146] = e7),
            (_[147] = e6),
            (_[148] = N),
            (_[149] = R),
            (_[150] = T),
            (_[151] = D))
          : (D = _[151]),
        D
      )
    }
    function eD(e) {
      let { iconKind: t, value: n } = e
      return null != n && "fast" !== t
    }
    function e_(e) {
      let { iconKind: t } = e
      return "fast" === t
    }
    function eI(e) {
      let { value: t } = e
      return null == t
    }
    function eZ(e) {
      let t,
        n,
        r = (0, i.c)(5),
        { children: a, progress: o } = e,
        s = (0, k.G)(o, eO)
      return (
        r[0] !== s ? ((t = { maskImage: s }), (r[0] = s), (r[1] = t)) : (t = r[1]),
        r[2] !== a || r[3] !== t
          ? ((n = (0, l.jsx)(j.P.span, { style: t, children: a })), (r[2] = a), (r[3] = t), (r[4] = n))
          : (n = r[4]),
        n
      )
    }
    function eO(e) {
      let t = `${100 * e}%`,
        n = `min(0.32em, ${t}, 100% - ${t})`,
        l = 0.65 + 0.35 * (1 - Math.min(e / 0.18, 1)) ** 3
      return `linear-gradient(to right, black calc(${t} - ${n}), rgb(0 0 0 / ${l}) calc(${t} + ${n}))`
    }
    function eH(e) {
      let t,
        n,
        r,
        a,
        o,
        s,
        d = (0, i.c)(13),
        { children: c, icon: u } = e,
        m = (0, ej.tF)()
      d[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = { opacity: 0 }),
          (n = { opacity: 1 }),
          (r = { opacity: 0 }),
          (a = { type: "spring", duration: 0.2, bounce: 0 }),
          (d[0] = t),
          (d[1] = n),
          (d[2] = r),
          (d[3] = a))
        : ((t = d[0]), (n = d[1]), (r = d[2]), (a = d[3]))
      let f = m ? void 0 : ey.A.ExitingSpeedControl,
        p = !m,
        h = !m || void 0
      return (
        d[4] !== c || d[5] !== u || d[6] !== m
          ? ((o = m ? c : (0, l.jsx)("span", { className: ey.A.FastModeToggle, children: u })),
            (d[4] = c),
            (d[5] = u),
            (d[6] = m),
            (d[7] = o))
          : (o = d[7]),
        d[8] !== f || d[9] !== p || d[10] !== h || d[11] !== o
          ? ((s = (0, l.jsx)(j.P.div, {
              initial: t,
              animate: n,
              exit: r,
              transition: a,
              className: f,
              inert: p,
              "aria-hidden": h,
              children: o,
            })),
            (d[8] = f),
            (d[9] = p),
            (d[10] = h),
            (d[11] = o),
            (d[12] = s))
          : (s = d[12]),
        s
      )
    }
    var eV = n("TnlE")
    function eF(e) {
      let t,
        n,
        u,
        m,
        f,
        h,
        g,
        b,
        v,
        x,
        y,
        C,
        L,
        M,
        w,
        k,
        j,
        A,
        S,
        P,
        N,
        E,
        R,
        T,
        D,
        _,
        I,
        Z,
        O,
        H,
        V,
        F,
        $,
        B = (0, i.c)(85),
        {
          active: K,
          compactAutoModel: U,
          fallbackModelLabel: q,
          selectionTiming: z,
          openTiming: W,
          triggerRef: G,
          initialPowerSelectionId: X,
          isExplicitModelSelection: Q,
          stackLabels: Y,
          menuFooter: J,
          menuGroup: ee,
          menuHeader: et,
          menuView: en,
          modelListConfig: el,
          modelSelectionDisabled: ei,
          onClosePicker: er,
          onCommitPower: ea,
          onCancelPower: eo,
          onStartPower: es,
          onConfirmCurrentSelection: ed,
          onSelectComplete: ec,
          onSelectPower: eu,
          onSelectServiceTier: em,
          onToggleMenuView: ef,
          sliderSections: ep,
          powerSelectionDisabled: eh,
          powerSelections: eg,
          reasoningEffortTooltip: eb,
          selectedModel: ev,
          selectedPowerSelection: ex,
          selectedServiceTier: eL,
          serviceTierOptions: eM,
          serviceTierOptionsLoading: ek,
          showAutoModeSlider: ej,
          lockReason: eA,
          isMergedPicker: eS,
          shouldReduceMotion: eP,
          useProNaming: eN,
        } = e,
        eE = void 0 !== Q && Q,
        eR = void 0 !== ei && ei,
        eD = void 0 !== eh && eh,
        e_ = void 0 !== eS && eS,
        eI = void 0 !== eN && eN,
        eZ = (0, a.useRef)(void 0),
        eO = (0, a.use)(ew.D)?.submenu?.onSelect
      B[0] !== eO
        ? ((t = function (e) {
            return null == eO || null == e
              ? e
              : (...t) => {
                  ;(eO(), e(...t))
                }
          }),
          (B[0] = eO),
          (B[1] = t))
        : (t = B[1])
      let eH = t
      B[2] !== eO || B[3] !== ed || B[4] !== eH
        ? ((n = eH(ed) ?? eO), (B[2] = eO), (B[3] = ed), (B[4] = eH), (B[5] = n))
        : (n = B[5])
      let eF = n,
        eU = function (e, t) {
          let n
          try {
            n = z?.prepare(ev, e, K && !eR ? eW.current : null, G?.current ?? null)
          } catch {}
          let l = t()
          if ("string" == typeof l) {
            eO?.()
            try {
              n?.(l)
            } catch {}
          }
        },
        eq = (0, a.useId)(),
        ez = (0, a.useId)(),
        eW = (0, a.useRef)(null),
        eG = (0, a.useRef)(null),
        eX = (0, a.useRef)(null),
        eQ = (0, a.useRef)(null),
        eY = ev === U,
        eJ = eY && void 0 !== ej && ej,
        e1 = null != ex && (!eY || eJ)
      B[6] === Symbol.for("react.memo_cache_sentinel")
        ? ((u = { advanced: void 0, simple: void 0 }), (B[6] = u))
        : (u = B[6])
      let [e0, e5] = (0, a.useState)(u),
        e4 = null == ee,
        [e2, e3] = (0, a.useState)(!e4),
        [e7, e6] = (0, a.useState)(null),
        [e8, e9] = (0, a.useState)(null)
      B[7] !== eg || B[8] !== ep ? ((m = ep ?? [eg]), (B[7] = eg), (B[8] = ep), (B[9] = m)) : (m = B[9])
      let te = m,
        tt = te.flat(),
        [tn, tl] = (0, a.useState)(null)
      B[10] !== tn?.selectionId || B[11] !== e8
        ? ((f = (e) => {
            let { id: t } = e
            return t === (tn?.selectionId ?? e8)
          }),
          (B[10] = tn?.selectionId),
          (B[11] = e8),
          (B[12] = f))
        : (f = B[12])
      let ti = tt.find(f),
        tr = ti ?? ex,
        ta = e_ && !eY && !eD && !tr?.isLocked && tr?.reasoningEffort === "ultra",
        to = tt.some(eB),
        ts = "advanced" === en,
        td = (0, a.useRef)(null),
        [tc, tu] = (0, a.useState)(""),
        tm
      ;(null == tm && "" !== tc && tu(""),
        B[13] !== e7
          ? ((h = () => {
              if (null == e7) return
              let e = window.setTimeout(() => e6(null), 2e3)
              return () => window.clearTimeout(e)
            }),
            (g = [e7]),
            (B[13] = e7),
            (B[14] = h),
            (B[15] = g))
          : ((h = B[14]), (g = B[15])),
        (0, a.useEffect)(h, g),
        B[16] === Symbol.for("react.memo_cache_sentinel") ? ((b = []), (B[16] = b)) : (b = B[16]),
        (0, a.useLayoutEffect)(() => {
          let e = eW.current,
            t = eX.current
          if (null == e || null == t) return
          let n = function () {
            if (null == e || null == t) return
            let n = e.offsetHeight,
              l = t.offsetHeight
            e5((e) => (e.simple === n && e.advanced === l ? e : { advanced: l, simple: n }))
          }
          n()
          let l = window.requestAnimationFrame(() => {
              e3(!0)
            }),
            i = "u" < typeof ResizeObserver ? null : new ResizeObserver(n)
          return (
            i?.observe(e),
            i?.observe(t),
            () => {
              ;(window.cancelAnimationFrame(l), i?.disconnect())
            }
          )
        }, b),
        B[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = () => {
              td.current?.scrollTo({ top: 0 })
            }),
            (B[17] = v))
          : (v = B[17]),
        B[18] !== en || B[19] !== tc ? ((x = [en, tc]), (B[18] = en), (B[19] = tc), (B[20] = x)) : (x = B[20]),
        (0, a.useLayoutEffect)(v, x))
      let tf = ee?.focusOnOpen
      ;(B[21] !== K ||
      B[22] !== eJ ||
      B[23] !== eY ||
      B[24] !== eE ||
      B[25] !== ts ||
      B[26] !== en ||
      B[27] !== eD ||
      B[28] !== tf
        ? ((y = [K, eJ, eY, eE, ts, tf, en, eD]),
          (B[21] = K),
          (B[22] = eJ),
          (B[23] = eY),
          (B[24] = eE),
          (B[25] = ts),
          (B[26] = en),
          (B[27] = eD),
          (B[28] = tf),
          (B[29] = y))
        : (y = B[29]),
        (0, a.useLayoutEffect)(() => {
          let e = ts ? eX.current : eW.current,
            t = e?.querySelector('[role^="menuitem"]:not([data-disabled]):not([data-interactive="false"])')
          if (K && !ts) {
            if (ee?.focusOnOpen === !1) return
            let n = eD || (eY && !eJ) ? t : e?.querySelector("[data-reasoning-slider]")
            n?.focus({ preventScroll: !0 })
            return
          }
          if (null == eQ.current || (eQ.current === en && document.activeElement !== document.body)) return
          eQ.current = null
          let n = e?.querySelector('[role="menuitemradio"][aria-checked="true"]:not([data-disabled])')
          ;(e?.querySelector('input[type="search"]') ?? n ?? t)?.focus({ preventScroll: !ts })
        }, y),
        B[30] !== K || B[31] !== eE || B[32] !== ts || B[33] !== en || B[34] !== eD
          ? ((C = [K, eE, ts, en, eD]),
            (B[30] = K),
            (B[31] = eE),
            (B[32] = ts),
            (B[33] = en),
            (B[34] = eD),
            (B[35] = C))
          : (C = B[35]),
        (0, a.useEffect)(() => {
          K &&
            ts &&
            document.activeElement === document.body &&
            eX.current?.closest('[role="menu"]')?.focus({ preventScroll: !0 })
        }, C),
        B[36] === Symbol.for("react.memo_cache_sentinel")
          ? ((L = function (e) {
              let t = eG.current
              null == t || e.nativeEvent.composedPath().includes(t) || e.preventDefault()
            }),
            (B[36] = L))
          : (L = B[36]))
      let tp = L
      B[37] !== ee || B[38] !== en
        ? ((M = function (e) {
            let t = e.target
            if (e.defaultPrevented || !(t instanceof HTMLElement)) return
            if ("Enter" === e.key || " " === e.key) {
              t.matches('[data-interactive="true"], [role="menuitemradio"], [role="menuitem"]') && (eQ.current = en)
              return
            }
            if (
              ("Tab" !== e.key && "ArrowDown" !== e.key && "ArrowUp" !== e.key) ||
              ("Tab" !== e.key && null != t.closest('[role="slider"]')) ||
              (e.code === s.F && null != t.closest("[data-reasoning-slider]"))
            )
              return
            let n = Array.from(
                (ee?.containerRef.current ?? e.currentTarget).querySelectorAll(
                  'input[type="search"], [role^="menuitem"]:not([data-disabled]):not([data-interactive="false"])',
                ),
              ).filter(e$),
              l = n.findIndex((e) => e === t || e.contains(t))
            if (-1 === l || 0 === n.length) return
            let i = (l + ("ArrowUp" === e.key || ("Tab" === e.key && e.shiftKey) ? -1 : 1) + n.length) % n.length
            ;(e.preventDefault(), e.stopPropagation(), n[i]?.focus())
          }),
          (B[37] = ee),
          (B[38] = en),
          (B[39] = M))
        : (M = B[39])
      let th = M,
        tg = tm?.filter(el, tc) ?? el,
        tb = eR || tg.selectionBusy ? void 0 : W?.observe,
        tv = ts ? tb : void 0
      B[40] !== en || B[41] !== ef || B[42] !== W
        ? ((w = function (e) {
            ;(e !== en && W?.cancel(), ef(e))
          }),
          (B[40] = en),
          (B[41] = ef),
          (B[42] = W),
          (B[43] = w))
        : (w = B[43])
      let tx = w,
        ty = [],
        tC = [],
        tL = [],
        tM = { internal: [], older: tC, experiment: tL }
      for (let e of tg.options) (null == e.group ? ty : tM[e.group]).push(tk(e))
      B[44] !== W
        ? ((k = function (e) {
            e && W?.cancel()
          }),
          (B[44] = W),
          (B[45] = k))
        : (k = B[45])
      let tw = k
      function tk(e) {
        return (0, l.jsx)(
          c.ms.Item,
          {
            "aria-checked": e.selected,
            "aria-describedby": e.isRateLimited ? ez : (e.isLocked && eq) || void 0,
            ref: e.disabled || e.isLocked || e.isRateLimited || (e.selected && !tg.canConfirmSelection) ? void 0 : tv,
            "data-model-selected": e.selected || void 0,
            disabled: e.disabled,
            focusableWhenDisabled: e.focusableWhenDisabled || "auto" === e.id,
            rightIcon: e.isLocked || e.isRateLimited ? (0, l.jsx)(d.nr3, {}) : void 0,
            rightIconAsset: e.selected ? r.G : void 0,
            role: "menuitemradio",
            SubText: e.subText,
            tooltipText: e.tooltipText,
            tooltipOnBeforeOpen: e.tooltipOnBeforeOpen,
            tooltipVariant: "description",
            onSelect: (t) => {
              ;(t.preventDefault(),
                !e.selected || e.isLocked
                  ? e.isLocked || e.disabled || e.isRateLimited
                    ? e.onSelect()
                    : eU(t.target, e.onSelect)
                  : eF?.(e.id, "model-list"),
                tx("simple"))
            },
            children: e.label,
          },
          e.id,
        )
      }
      let tj = ty.splice(0, tg.defaultOption?.index ?? 0)
      ;(B[46] !== z ? ((j = z && ((e) => z.capture(e.nativeEvent))), (B[46] = z), (B[47] = j)) : (j = B[47]),
        B[48] !== W || B[49] !== z
          ? ((A = (e) => {
              ;(W?.input(e.nativeEvent), z?.capture(e.nativeEvent))
            }),
            (B[48] = W),
            (B[49] = z),
            (B[50] = A))
          : (A = B[50]),
        B[51] !== W ? ((S = (e) => W?.input(e.nativeEvent)), (B[51] = W), (B[52] = S)) : (S = B[52]),
        B[53] !== th || B[54] !== W || B[55] !== z
          ? ((P = (e) => {
              ;(W?.input(e.nativeEvent),
                z?.capture(e.nativeEvent),
                ("Tab" !== e.key || (e.target instanceof HTMLInputElement && "search" === e.target.type)) && th(e))
            }),
            (B[53] = th),
            (B[54] = W),
            (B[55] = z),
            (B[56] = P))
          : (P = B[56]),
        B[57] !== th
          ? ((N = (e) => {
              "Tab" === e.key && th(e)
            }),
            (B[57] = th),
            (B[58] = N))
          : (N = B[58]),
        B[59] !== W
          ? ((E = (e) => {
              ;(W?.input(e.nativeEvent), (eQ.current = null))
            }),
            (B[59] = W),
            (B[60] = E))
          : (E = B[60]))
      let tA =
        null == e0[en]
          ? void 0
          : `min(${e0[en]}px, var(--app-menu-max-height, var(--radix-dropdown-menu-content-available-height)))`
      B[61] !== tA ? ((R = { height: tA }), (B[61] = tA), (B[62] = R)) : (R = B[62])
      let tS = eH(tg.onResetToDefault ?? (eE ? tg.defaultOption?.onSelect : void 0))
      ;(B[63] !== em || B[64] !== eH ? ((T = eH(em)), (B[63] = em), (B[64] = eH), (B[65] = T)) : (T = B[65]),
        B[66] !== tx ? ((D = () => tx("advanced")), (B[66] = tx), (B[67] = D)) : (D = B[67]))
      let tP = !ts,
        tN =
          e1 &&
          (0, l.jsx)("div", {
            className: ey.A.SimpleView,
            children: (0, l.jsx)(eC, {
              sections: te,
              onHold: tl,
              useProNaming: eI,
              active: K && !ts,
              canConfirmSelection: tg.canConfirmSelection,
              choiceRef: tb,
              deferredPowerModel: U,
              disabled: eD,
              showAutoModeSlider: eJ,
              lockReason: eA,
              serviceTier: eL,
              onStartPower: () => {
                ;(e6(null), es?.())
              },
              onCancelPower:
                null == eo
                  ? void 0
                  : () => {
                      ;(e9(null), eo())
                    },
              onCommitPower: (e, t) => {
                eU("slider", () => {
                  e9(null)
                  let n = (to || e.model === U) && !e.isLocked ? eu(e) : eZ.current
                  eZ.current = void 0
                  let l = !e.isLocked && n === e.model
                  l && eE && !e_ && ("ultra" === e.reasoningEffort || "persistent" === e.reasoningEffort) && e6(e.id)
                  let i = l && e.model !== t.model
                  return (i ? W?.confirmSliderStep() : l && eO?.(), ea?.(e, t), i ? n : void 0)
                })
              },
              previewPowerChanges: to,
              onPreviewPower: e9,
              onConfirmCurrentSelection: eF,
              onSelectComplete: ec,
              onSelectPower: (e) => {
                let t = to || e.model === U
                if ((e9(t ? e.id : null), !t)) {
                  let t = eu(e)
                  eZ.current = "string" == typeof t ? t : void 0
                }
              },
              initialPowerSelectionId: X,
              reasoningEffortTooltip: eb,
              selectedPowerSelection: ex,
              shouldReduceMotion: eP,
              transitionsReady: e2,
              showUsageReminder: ta,
            }),
          })
      return (
        B[68] !== ta
          ? ((_ =
              ta &&
              (0, l.jsx)("p", {
                className:
                  "mx-1 mt-1 mb-2.5 text-center text-suggestion-description font-normal text-tertiary select-none",
                children: (0, l.jsx)(o.A, {
                  id: "composer.modelPicker.power.usageReminder",
                  defaultMessage: "Consumes usage faster",
                }),
              })),
            (B[68] = ta),
            (B[69] = _))
          : (_ = B[69]),
        B[70] !== tP || B[71] !== tN || B[72] !== _
          ? ((I = (0, l.jsxs)("div", { className: ey.A.SliderMotion, "data-active": tP, children: [tN, _] })),
            (B[70] = tP),
            (B[71] = tN),
            (B[72] = _),
            (B[73] = I))
          : (I = B[73]),
        B[74] !== J
          ? ((Z = null == J ? null : (0, l.jsx)("div", { className: ey.A.MenuFooter, children: J })),
            (B[74] = J),
            (B[75] = Z))
          : (Z = B[75]),
        B[76] !== tc || B[77] !== tm
          ? ((O = null != tm && (0, l.jsx)(tm.Input, { query: tc, onChange: tu })),
            (B[76] = tc),
            (B[77] = tm),
            (B[78] = O))
          : (O = B[78]),
        B[79] === Symbol.for("react.memo_cache_sentinel")
          ? ((H = (0, l.jsx)(o.A, {
              id: "composer.modelPicker.lockedModel.status",
              defaultMessage: "Locked, opens access options",
            })),
            (B[79] = H))
          : (H = B[79]),
        B[80] !== eq
          ? ((V = (0, l.jsx)("span", { id: eq, className: "sr-only", children: H })), (B[80] = eq), (B[81] = V))
          : (V = B[81]),
        B[82] === Symbol.for("react.memo_cache_sentinel")
          ? ((F = (0, l.jsx)(o.A, {
              id: "composer.modelPicker.rateLimitedModel.status",
              defaultMessage: "Usage limit reached",
            })),
            (B[82] = F))
          : (F = B[82]),
        B[83] !== ez
          ? (($ = (0, l.jsx)("span", { id: ez, className: "sr-only", children: F })), (B[83] = ez), (B[84] = $))
          : ($ = B[84]),
        (0, l.jsxs)("div", {
          role: "group",
          "aria-label": ee?.label,
          className: ey.A.Menu,
          "data-lock-reason": eA,
          "data-reduced-motion": eP,
          "data-transitions-ready": e2,
          "data-menu-preserve-search-focus": null != tm || void 0,
          "data-model-picker-view": en,
          "data-merged-picker": e_,
          onClickCapture: j,
          onPointerUpCapture: A,
          onWheelCapture: S,
          onKeyDownCapture: P,
          onKeyDown: N,
          onPointerDownCapture: E,
          style: R,
          children: [
            (0, l.jsx)(eV.q, {
              active: !ts,
              animate: e4,
              children: (0, l.jsxs)("div", {
                className: ey.A.ViewPanel,
                ref: eW,
                onPointerMoveCapture: tp,
                onPointerOutCapture: tp,
                children: [
                  (0, l.jsxs)("div", {
                    className: ey.A.SliderTopRowMotion,
                    "data-active": !ts,
                    children: [
                      et,
                      (0, l.jsx)(eT, {
                        useProNaming: eI,
                        active: K && !ts,
                        committedModel: null == ti ? ev : void 0,
                        fallbackModelLabel: q,
                        isAutoSelection: eY,
                        isExplicitModelSelection: eE,
                        isMergedPicker: e_,
                        stackLabels: Y,
                        modelSelectionDisabled: eR,
                        powerSelectionDisabled: eD,
                        onClosePicker: er,
                        onResetToDefault: tS,
                        onSelectServiceTier: T,
                        onToggle: D,
                        resetChoiceRef:
                          null != tb && (null == tg.onResetToDefault || null != tg.canResetToDefault)
                            ? (e) =>
                                tb(e, null == tg.onResetToDefault ? tg.defaultOption?.canSelect : tg.canResetToDefault)
                            : void 0,
                        resetToDefaultDisabled: eR || tg.defaultOption?.disabled,
                        selectedPowerSelection: tr,
                        selectedServiceTier: eL,
                        serviceTierOptions: eM,
                        serviceTierOptionsLoading: ek,
                        speedMenuRef: eG,
                        shouldReduceMotion: eP,
                        showAutoModeSlider: eJ,
                        showEffortHeader: null != tr && (eJ || (ti?.model ?? ev) !== U),
                        holding: null != tn && !tn.ready,
                        holdProgress: tn?.progress,
                        showUsageWarning: e7 === tr?.id && e7 === ex?.id,
                      }),
                    ],
                  }),
                  I,
                  Z,
                ],
              }),
            }),
            (0, l.jsx)(eV.q, {
              active: ts,
              animate: e4,
              children: (0, l.jsx)("div", {
                className: ey.A.ViewPanel,
                ref: eX,
                children: (0, l.jsxs)(eV.C, {
                  active: ts,
                  children: [
                    O,
                    (0, l.jsxs)("div", {
                      className: ey.A.ModelList,
                      "data-model-picker-list": !0,
                      ref: td,
                      children: [
                        et,
                        tg.beforeModels,
                        null != tg.featuredModelRow &&
                          (0, l.jsx)(eK, { row: tg.featuredModelRow, choiceRef: tv, selectChoice: eU }),
                        !1 !== tg.showHeading &&
                          (0, l.jsxs)(c.ms.SectionLabel, {
                            className: "flex items-center gap-1",
                            children: [
                              (0, l.jsx)(o.A, {
                                id: "composer.modelPicker.modelList.heading",
                                defaultMessage: "Select model",
                              }),
                              tg.headingHint,
                            ],
                          }),
                        V,
                        $,
                        tj,
                        null == tg.defaultOption
                          ? null
                          : (0, l.jsx)(c.ms.Item, {
                              "aria-checked": tg.defaultOption.selected,
                              disabled: tg.defaultOption.disabled,
                              ref:
                                tg.defaultOption.disabled || (tg.defaultOption.selected && !tg.canConfirmSelection)
                                  ? void 0
                                  : (e) => tv?.(e, tg.defaultOption?.canSelect),
                              rightIconAsset: tg.defaultOption.selected ? r.G : void 0,
                              role: "menuitemradio",
                              SubText: (0, l.jsx)("span", {
                                className: ey.A.DefaultDescription,
                                children: (0, l.jsx)(o.A, {
                                  id: "composer.modelPicker.default.description",
                                  defaultMessage: "Recommended set of models",
                                }),
                              }),
                              subTextAllowWrap: !0,
                              onSelect: (e) => {
                                ;(e.preventDefault(),
                                  tg.defaultOption?.selected
                                    ? eF?.(void 0, "model-list")
                                    : eU(e.target, () => tg.defaultOption?.onSelect()),
                                  tx("simple"))
                              },
                              children: (0, l.jsx)(o.A, {
                                id: "composer.modelPicker.default.label",
                                defaultMessage: "Default",
                              }),
                            }),
                        null != tm &&
                          "" !== tc.trim() &&
                          0 === tg.options.length &&
                          !tg.sections?.length &&
                          (0, l.jsx)("div", {
                            role: "status",
                            className: "px-row-x py-row-y text-sm text-tertiary",
                            children: (0, l.jsx)(o.A, {
                              id: "composer.modelPicker.modelList.noMatches",
                              defaultMessage: "No models found",
                            }),
                          }),
                        ty,
                        tg.sections?.map((e) => {
                          let { label: t, options: n } = e
                          return (0, l.jsxs)(
                            "div",
                            {
                              role: "group",
                              "aria-label": t,
                              children: [(0, l.jsx)(c.ms.SectionLabel, { children: t }), n.map(tk)],
                            },
                            t,
                          )
                        }),
                        !1,
                        tC.length > 0 &&
                          (0, l.jsx)(p, {
                            onOpenChange: tw,
                            contentClassName: "w-[233px]",
                            label: (0, l.jsx)(o.A, {
                              id: "composer.modelPicker.modelList.older",
                              defaultMessage: "Older models",
                            }),
                            children: tC,
                          }),
                        tL.length > 0 &&
                          (0, l.jsx)(p, {
                            contentClassName: "w-80",
                            onOpenChange: tw,
                            label: (0, l.jsx)(o.A, {
                              id: "composer.modelPicker.modelList.experiments",
                              defaultMessage: "Experiments",
                            }),
                            children: tL,
                          }),
                        tg.extras,
                      ],
                    }),
                  ],
                }),
              }),
            }),
          ],
        })
      )
    }
    function e$(e) {
      return null == e.closest('[inert], [hidden], [aria-hidden="true"]')
    }
    function eB(e) {
      let { activation: t, isLocked: n, isCurrentOnly: l } = e
      return null != t || n || l
    }
    function eK({ row: e, selectChoice: t, choiceRef: n }) {
      return (0, a.cloneElement)(e, { selectChoice: t, choiceRef: n })
    }
  },
  A3YJ(e, t, n) {
    var l = n("LQE8")
    n.d(
      t,
      {},
      {
        e: function (e, t, n, i = !1) {
          let r
          if (document.hidden) return void e.jump(t)
          let a = () => {
              document.removeEventListener("visibilitychange", s)
            },
            o = () => {
              ;(r?.(), a())
            },
            s = () => {
              document.hidden && (o(), e.jump(t))
            }
          document.addEventListener("visibilitychange", s)
          let d = () => {
            if (document.hidden) return void s()
            let i = (0, l.i)(e, t, { ...n, onComplete: a })
            r = () => i.stop()
          }
          if (i) {
            let e = requestAnimationFrame(d)
            r = () => cancelAnimationFrame(e)
          } else d()
          return o
        },
      },
    )
  },
  u2Do(e, t, n) {
    var l = n("mz2o")
    function i(e) {
      return (
        !document.hidden &&
        e.isConnected &&
        !e.closest('[inert], [hidden], [aria-hidden="true"], [aria-disabled="true"], [data-disabled], :disabled') &&
        e.checkVisibility?.({ opacityProperty: !0, visibilityProperty: !0 }) === !0
      )
    }
    function r(e, t, n) {
      let l = e.getBoundingClientRect(),
        i = t ? l.left + t.intersectionRect.left - t.boundingClientRect.left : l.left,
        r = t ? l.top + t.intersectionRect.top - t.boundingClientRect.top : l.top,
        a = Math.max(0, i),
        o = Math.max(0, r),
        s = Math.min(window.innerWidth, i + (t?.intersectionRect.width ?? l.width)),
        d = Math.min(window.innerHeight, r + (t?.intersectionRect.height ?? l.height))
      if (s <= a || d <= o) return !1
      let c = (a + s) / 2,
        u = (o + d) / 2
      function m(t, l) {
        let i = document.elementFromPoint(t, l)
        return !!e.contains(i) || (n?.(i), !1)
      }
      if (m(c, u)) return !0
      let f = Math.min(1, (s - a) / 2),
        p = Math.min(1, (d - o) / 2)
      return m(a + f, u) || m(s - f, u) || m(c, o + p) || m(c, d - p)
    }
    n.d(
      t,
      {},
      {
        c: function () {
          let e, t, n, a
          function o() {
            ;(a?.(), (a = void 0), (t = void 0), (n = void 0), (e = void 0))
          }
          return {
            start: function (s, d = performance.now()) {
              let c
              if ((o(), document.hidden)) return
              let u = (0, l.NB)(s, "model_picker_open_to_first_selectable_model")
              if (null == u) return
              let m = new Map(),
                f = new MutationObserver(h),
                p = new IntersectionObserver(
                  (e) => {
                    if (a === b) {
                      for (let t of e) m.has(t.target) && m.set(t.target, t)
                      g()
                    }
                  },
                  { threshold: [0, 1e-4] },
                )
              function h() {
                a === b && null == c && m.size > 0 && (c = requestAnimationFrame(g))
              }
              function g() {
                let e = performance.now()
                ;(null != c && (cancelAnimationFrame(c), (c = void 0)), f.disconnect())
                let t = new Set()
                for (let [t, l] of m)
                  if (
                    null != l &&
                    l.isIntersecting &&
                    !(l.intersectionRect.width <= 0) &&
                    !(l.intersectionRect.height <= 0)
                  ) {
                    if (i(t) && r(t, l, n)) return void (o(), u?.(e - d))
                    n(t)
                  }
                function n(e) {
                  for (let n = e; null != n && !t.has(n); n = n.parentElement)
                    (t.add(n),
                      f.observe(n, { attributes: !0, childList: !0 }),
                      n
                        .getAnimations()
                        .some(
                          (e) =>
                            "running" === e.playState &&
                            0 !== e.playbackRate &&
                            Number.isFinite(e.effect?.getTiming().iterations),
                        ) && h())
                }
              }
              function b() {
                ;(p.disconnect(),
                  f.disconnect(),
                  null != c && cancelAnimationFrame(c),
                  m.clear(),
                  document.removeEventListener("visibilitychange", o))
              }
              function v(e) {
                let t = performance.now(),
                  n = e.composedPath().find((e) => e instanceof Element && m.has(e))
                null != n &&
                  i(n) &&
                  (e instanceof KeyboardEvent
                    ? n.contains(document.activeElement) && r(n)
                    : n.contains(document.elementFromPoint(e.clientX, e.clientY))) &&
                  (o(), u?.(t - d))
              }
              ;((a = b),
                document.addEventListener("visibilitychange", o),
                (t = (e) => {
                  e.isTrusted &&
                    (e instanceof WheelEvent || (e instanceof KeyboardEvent && "Enter" !== e.key && " " !== e.key)
                      ? e.target instanceof Element &&
                        e.target.closest("[data-reasoning-slider]") &&
                        (n = () => {
                          e.eventPhase !== Event.NONE && v(e)
                        })
                      : (e instanceof KeyboardEvent || 0 === e.button) && v(e))
                }),
                (e = (e) => (
                  m.set(e, null),
                  p.observe(e),
                  () => {
                    ;(m.delete(e),
                      p.unobserve(e),
                      0 === m.size && (f.disconnect(), null != c && (cancelAnimationFrame(c), (c = void 0))))
                  }
                )))
            },
            cancel: o,
            input: (e) => t?.(e),
            confirmSliderStep: () => n?.(),
            observe: (t, n) => (null != t && null != e && n?.() !== !1 ? e(t) : void 0),
          }
        },
      },
    )
  },
  gm3p(e, t, n) {
    n.d(
      t,
      {},
      {
        R: function (e, t) {
          let n = 43758.5453 * Math.sin((e + 1) * 12.9898 + 78.233 * t)
          return n - Math.floor(n)
        },
      },
    )
  },
  rB0a(e, t, n) {
    var l = n("alUj"),
      i = n("niyd"),
      r = n("AApV"),
      a = n("MrQ5"),
      o = n("Bbed"),
      s = n("GzR8")
    let d = (0, o._)(() =>
      n
        .e(790783)
        .then(() => n("OVtV"))
        .then((e) => e.VisibleGuide),
    )
    n.d(
      t,
      {},
      {
        v: function (e) {
          let t,
            n,
            o,
            c,
            u,
            m,
            f,
            p = (0, i.c)(41)
          p[0] !== e ? (({ guide: t, ...n } = e), (p[0] = e), (p[1] = t), (p[2] = n)) : ((t = p[1]), (n = p[2]))
          let h = (0, r.use)(s.D),
            g = (0, r.useId)(),
            [b, v] = (0, r.useState)(null),
            [x, y] = (0, r.useState)(null),
            [C, L] = (0, r.useState)(null),
            M = null != t && !n.disabled && !n.open && t.modelSlug !== C,
            w = M && x === t.modelSlug
          null == t && null != C ? L(null) : null != t && n.open && null != x && C !== x && L(x)
          let k = h?.submenu
          if (null != k) {
            let e,
              t,
              i,
              r = n.submenuTriggerRef ?? null
            return (
              p[3] !== n || p[4] !== k
                ? ((e = () => {
                    ;(k.onSelect?.(), n.open || n.onOpenChange?.(!0))
                  }),
                  (p[3] = n),
                  (p[4] = k),
                  (p[5] = e))
                : (e = p[5]),
              p[6] !== n.disabled || p[7] !== k
                ? ((t = (e) => {
                    n.disabled || ("Enter" !== e.key && " " !== e.key) || k.onSelect?.()
                  }),
                  (p[6] = n.disabled),
                  (p[7] = k),
                  (p[8] = t))
                : (t = p[8]),
              p[9] !== n.children ||
              p[10] !== n.contentClassName ||
              p[11] !== n.contentRef ||
              p[12] !== n.disabled ||
              p[13] !== n.onEscapeKeyDown ||
              p[14] !== n.onInteractOutside ||
              p[15] !== n.onOpenChange ||
              p[16] !== n.open ||
              p[17] !== k ||
              p[18] !== r ||
              p[19] !== e ||
              p[20] !== t
                ? ((i = (0, l.jsx)(a.ms.FlyoutSubmenuItem, {
                    ...k,
                    contentClassName: n.contentClassName,
                    buttonRef: r,
                    contentRef: n.contentRef,
                    disabled: n.disabled,
                    open: n.open,
                    onOpenChange: n.onOpenChange,
                    onEscapeKeyDown: n.onEscapeKeyDown,
                    onInteractOutside: n.onInteractOutside,
                    onSelect: e,
                    onTriggerKeyDown: t,
                    children: n.children,
                  })),
                  (p[9] = n.children),
                  (p[10] = n.contentClassName),
                  (p[11] = n.contentRef),
                  (p[12] = n.disabled),
                  (p[13] = n.onEscapeKeyDown),
                  (p[14] = n.onInteractOutside),
                  (p[15] = n.onOpenChange),
                  (p[16] = n.open),
                  (p[17] = k),
                  (p[18] = r),
                  (p[19] = e),
                  (p[20] = t),
                  (p[21] = i))
                : (i = p[21]),
              i
            )
          }
          let j = h?.button ?? n.triggerButton
          return (
            p[22] !== M
              ? ((o = M ? (e) => v(e?.closest("[data-floating-composer-options]") ? null : e) : void 0),
                (p[22] = M),
                (p[23] = o))
              : (o = p[23]),
            p[24] !== g || p[25] !== w
              ? ((c = w
                  ? { "aria-describedby": g, "data-codex-escape-boundary": "", "data-model-picker-guide-open": !0 }
                  : void 0),
                (p[24] = g),
                (p[25] = w),
                (p[26] = c))
              : (c = p[26]),
            p[27] !== n || p[28] !== j || p[29] !== o || p[30] !== c
              ? ((u = (0, l.jsx)(a.yl, { ...n, triggerButton: j, onTriggerElementChange: o, triggerAttributes: c })),
                (p[27] = n),
                (p[28] = j),
                (p[29] = o),
                (p[30] = c),
                (p[31] = u))
              : (u = p[31]),
            p[32] !== b || p[33] !== t || p[34] !== g || p[35] !== M || p[36] !== w
              ? ((m =
                  M &&
                  null != b &&
                  (0, l.jsx)(
                    d,
                    { anchor: b, guide: t, id: g, open: w, onDismiss: () => L(t.modelSlug), onVisibleChange: y },
                    t.modelSlug,
                  )),
                (p[32] = b),
                (p[33] = t),
                (p[34] = g),
                (p[35] = M),
                (p[36] = w),
                (p[37] = m))
              : (m = p[37]),
            p[38] !== u || p[39] !== m
              ? ((f = (0, l.jsxs)(l.Fragment, { children: [u, m] })), (p[38] = u), (p[39] = m), (p[40] = f))
              : (f = p[40]),
            f
          )
        },
      },
    )
  },
  ysbC(e, t, n) {
    var l = n("alUj"),
      i = n("Uokk")
    n.d(
      t,
      {},
      {
        B: function (e) {
          return "string" == typeof e ? (0, l.jsx)(l.Fragment, { children: e }) : (0, l.jsx)(i.A, { ...e })
        },
        K: function (e, t) {
          return "string" == typeof t ? t : e.formatMessage(t)
        },
      },
    )
  },
  mPFM(e, t, n) {
    n.d(t, { s: () => o })
    var l = n("alUj")
    n("AApV")
    var i = (e) =>
        (0, l.jsx)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, l.jsx)("path", {
            d: "M5.15265 5.1067L5.15249 5.07797C5.15249 1.94468 10 1.98209 10 5.14295M5.15265 5.1067C2.86325 5.43539 1.95642 7.54498 3.57746 9.14006C2.13674 10.5577 2.64974 13.9055 4.5551 14.6301M5.15265 5.1067C5.65427 5.10296 6.07518 5.23205 6.5 5.5M10 5.14295V14.8441M10 5.14295C10 1.98209 14.8475 1.94468 14.8475 5.07797L14.8473 5.1067C17.1367 5.43539 18.0436 7.54498 16.4225 9.14006M16.4225 9.14006C17.8633 10.5577 17.3503 13.9055 15.4449 14.6301M16.4225 9.14006C16.0155 9.55318 15.5515 9.8173 15 10M15.4449 14.6301C14.8475 17.6527 10.8056 18.4821 10 14.8441M15.4449 14.6301C14.7053 14.8875 13.936 14.9026 13.2195 14.5622M10 14.8441C9.19444 18.4821 5.15249 17.6527 4.5551 14.6301M4.5551 14.6301C5.30044 14.872 5.97165 14.8815 6.71286 14.6301M3.55286 9.19444C4.06138 8.69613 4.75784 8.38889 5.52606 8.38889M10 10.8056C10.5085 10.3072 11.2318 10 12 10M7 11C7.5 12.5 9.02282 12.6094 10 12.1452M8 7C8.5 6.5 9.59453 6.50623 9.59453 6.50623M14.8344 5.16667C14.8344 6.11941 14.2831 6.94338 13.482 7.33695",
            stroke: "currentColor",
            strokeWidth: 1.33,
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }),
        }),
      r = n("QEsA")
    let a = {
      none: r.A,
      minimal: r.A,
      low: (e) =>
        (0, l.jsx)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, l.jsx)("path", {
            d: "M3.57715 9.14006L4.04365 9.61398C4.17064 9.48898 4.24215 9.31824 4.24215 9.14006C4.24215 8.96187 4.17064 8.79114 4.04365 8.66614L3.57715 9.14006ZM5.15176 5.1067L5.2463 5.76495C5.57512 5.71772 5.81866 5.43507 5.81675 5.10288L5.15176 5.1067ZM5.15159 5.07797L4.48658 5.07797L4.4866 5.08179L5.15159 5.07797ZM14.843 5.07797L15.508 5.08179V5.07797H14.843ZM14.8429 5.1067L14.1779 5.10288C14.176 5.43508 14.4195 5.71772 14.7483 5.76495L14.8429 5.1067ZM16.4175 9.14006L15.951 8.66614C15.824 8.79114 15.7525 8.96187 15.7525 9.14006C15.7525 9.31824 15.824 9.48898 15.951 9.61398L16.4175 9.14006ZM15.4402 14.6301L15.2037 14.0085C14.9894 14.0901 14.8322 14.2762 14.7878 14.5012L15.4402 14.6301ZM4.55443 14.6301L5.20682 14.5012C5.16237 14.2762 5.00519 14.0901 4.79089 14.0085L4.55443 14.6301ZM3.09513 8.71956C2.83286 8.97666 2.82866 9.39769 3.08576 9.65997C3.34287 9.92224 3.7639 9.92643 4.02617 9.66933L3.56065 9.19444L3.09513 8.71956ZM5.53312 9.05389C5.90039 9.05389 6.19812 8.75616 6.19812 8.38889C6.19812 8.02162 5.90039 7.72389 5.53312 7.72389V8.38889V9.05389ZM17.915 12.0141C17.915 11.6468 17.6173 11.3491 17.25 11.3491C16.8827 11.3491 16.585 11.6468 16.585 12.0141H17.25H17.915ZM13.5092 13.9616C13.1774 13.804 12.7807 13.9451 12.6231 14.2768C12.4655 14.6085 12.6066 15.0052 12.9383 15.1629L13.2237 14.5622L13.5092 13.9616ZM15.4949 5.16667C15.4949 4.7994 15.1972 4.50167 14.8299 4.50167C14.4626 4.50167 14.1649 4.7994 14.1649 5.16667H14.8299H15.4949ZM13.1847 6.74014C12.8551 6.90215 12.7192 7.30068 12.8813 7.63029C13.0433 7.9599 13.4418 8.09576 13.7714 7.93376L13.4781 7.33695L13.1847 6.74014ZM5.15159 5.07797L4.4866 5.08179L4.48677 5.11052L5.15176 5.1067L5.81675 5.10288L5.81658 5.07415L5.15159 5.07797ZM14.8429 5.1067L15.5078 5.11052L15.508 5.08179L14.843 5.07797L14.178 5.07415L14.1779 5.10288L14.8429 5.1067ZM9.9973 5.14295H9.3323V14.8441H9.9973H10.6623V5.14295H9.9973ZM4.55443 14.6301L3.90204 14.759C4.25458 16.5434 5.63923 17.7323 7.12511 17.8958C7.87456 17.9783 8.64869 17.7972 9.29719 17.2971C9.94516 16.7974 10.4185 16.0183 10.6466 14.9878L9.9973 14.8441L9.34802 14.7004C9.17348 15.4889 8.83979 15.9703 8.48503 16.2439C8.13082 16.517 7.70652 16.6218 7.27056 16.5738C6.38561 16.4764 5.45144 15.7394 5.20682 14.5012L4.55443 14.6301ZM9.9973 14.8441L9.34802 14.9878C9.57611 16.0183 10.0494 16.7974 10.6974 17.2971C11.3459 17.7972 12.12 17.9783 12.8695 17.8958C14.3554 17.7323 15.74 16.5434 16.0926 14.759L15.4402 14.6301L14.7878 14.5012C14.5432 15.7394 13.609 16.4764 12.7241 16.5738C12.2881 16.6218 11.8638 16.517 11.5096 16.2439C11.1548 15.9703 10.8211 15.4889 10.6466 14.7004L9.9973 14.8441ZM3.57715 9.14006L3.11064 8.66614C2.18346 9.57881 1.94764 11.0213 2.15573 12.2555C2.36341 13.4872 3.06063 14.7733 4.31796 15.2516L4.55443 14.6301L4.79089 14.0085C4.14357 13.7623 3.63207 13.0121 3.46722 12.0344C3.3028 11.0592 3.53066 10.1189 4.04365 9.61398L3.57715 9.14006ZM5.15176 5.1067L5.05722 4.44845C3.73212 4.63877 2.69942 5.3659 2.28198 6.39944C1.85534 7.45575 2.141 8.6595 3.11064 9.61398L3.57715 9.14006L4.04365 8.66614C3.39287 8.02554 3.32155 7.37696 3.51519 6.89753C3.71803 6.39533 4.28285 5.90332 5.2463 5.76495L5.15176 5.1067ZM16.4175 9.14006L16.884 9.61398C17.8536 8.6595 18.1393 7.45575 17.7126 6.39944C17.2952 5.3659 16.2625 4.63877 14.9374 4.44846L14.8429 5.1067L14.7483 5.76495C15.7118 5.90332 16.2766 6.39533 16.4794 6.89753C16.6731 7.37696 16.6017 8.02554 15.951 8.66614L16.4175 9.14006ZM15.4402 14.6301L15.6766 15.2516C16.934 14.7733 17.6312 13.4872 17.8389 12.2555C18.047 11.0213 17.8111 9.57881 16.884 8.66614L16.4175 9.14006L15.951 9.61398C16.464 10.1189 16.6918 11.0592 16.5274 12.0344C16.3625 13.0121 15.851 13.7623 15.2037 14.0085L15.4402 14.6301ZM14.843 5.07797H15.508C15.508 4.10693 15.1251 3.33444 14.5176 2.81595C13.9241 2.30945 13.1557 2.07735 12.4131 2.08519C11.6702 2.09304 10.9049 2.34143 10.3156 2.85907C9.71327 3.38814 9.3323 4.1672 9.3323 5.14295H9.9973H10.6623C10.6623 4.53827 10.8871 4.12733 11.1933 3.85831C11.5126 3.57787 11.9587 3.42007 12.4272 3.41512C12.896 3.41017 13.3391 3.55865 13.6542 3.82759C13.9552 4.08455 14.178 4.48236 14.178 5.07797H14.843ZM9.9973 5.14295H10.6623C10.6623 4.1672 10.2813 3.38814 9.67903 2.85907C9.08973 2.34143 8.32438 2.09304 7.58147 2.08519C6.83888 2.07735 6.07048 2.30945 5.47703 2.81595C4.86953 3.33444 4.48659 4.10693 4.48659 5.07797H5.15159H5.81659C5.81659 4.48236 6.03937 4.08455 6.34044 3.82759C6.65556 3.55865 7.09859 3.41017 7.56742 3.41512C8.03594 3.42007 8.48203 3.57787 8.80129 3.85831C9.10756 4.12733 9.3323 4.53827 9.3323 5.14295H9.9973ZM3.56065 9.19444L4.02617 9.66933C4.41526 9.28791 4.94623 9.05389 5.53312 9.05389V8.38889V7.72389C4.58414 7.72389 3.7227 8.10436 3.09513 8.71956L3.56065 9.19444ZM17.25 12.0141H16.585C16.585 13.2042 15.6207 14.1686 14.4316 14.1686V14.8336V15.4986C16.3557 15.4986 17.915 13.9383 17.915 12.0141H17.25ZM14.4316 14.8336V14.1686C14.1002 14.1686 13.788 14.0941 13.5092 13.9616L13.2237 14.5622L12.9383 15.1629C13.3917 15.3783 13.8985 15.4986 14.4316 15.4986V14.8336ZM14.8299 5.16667H14.1649C14.1649 5.85639 13.7666 6.45415 13.1847 6.74014L13.4781 7.33695L13.7714 7.93376C14.791 7.43261 15.4949 6.38243 15.4949 5.16667H14.8299Z",
            fill: "currentColor",
          }),
        }),
      medium: (e) =>
        (0, l.jsx)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, l.jsx)("path", {
            d: "M3.57746 9.14006L4.04387 9.61406C4.17091 9.48906 4.24246 9.31829 4.24246 9.14006C4.24246 8.96183 4.17091 8.79106 4.04387 8.66605L3.57746 9.14006ZM5.15265 5.1067L5.24716 5.76495C5.576 5.71774 5.81955 5.43508 5.81764 5.10288L5.15265 5.1067ZM5.15249 5.07797L4.48747 5.07797L4.4875 5.08179L5.15249 5.07797ZM14.8475 5.07797L15.5125 5.08179V5.07797H14.8475ZM14.8473 5.1067L14.1824 5.10288C14.1805 5.43509 14.424 5.71774 14.7528 5.76495L14.8473 5.1067ZM16.4225 9.14006L15.9561 8.66605C15.8291 8.79106 15.7575 8.96183 15.7575 9.14006C15.7575 9.31829 15.8291 9.48906 15.9561 9.61406L16.4225 9.14006ZM15.4449 14.6301L15.2085 14.0085C14.9942 14.09 14.837 14.2762 14.7925 14.5011L15.4449 14.6301ZM4.5551 14.6301L5.20748 14.5011C5.16302 14.2762 5.00581 14.09 4.79149 14.0085L4.5551 14.6301ZM3.08743 8.71947C2.82511 8.97653 2.82084 9.39756 3.07789 9.65988C3.33494 9.9222 3.75597 9.92647 4.01829 9.66942L3.55286 9.19444L3.08743 8.71947ZM5.52606 9.05389C5.89333 9.05389 6.19106 8.75616 6.19106 8.38889C6.19106 8.02162 5.89333 7.72389 5.52606 7.72389V8.38889V9.05389ZM17.9123 12.0141C17.9123 11.6468 17.6146 11.3491 17.2473 11.3491C16.88 11.3491 16.5823 11.6468 16.5823 12.0141H17.2473H17.9123ZM14.4279 14.1686C14.0606 14.1686 13.7629 14.4663 13.7629 14.8336C13.7629 15.2008 14.0606 15.4986 14.4279 15.4986V14.8336V14.1686ZM7.86868 11.5445C7.53694 11.3869 7.14026 11.5281 6.98267 11.8598C6.82507 12.1915 6.96625 12.5882 7.29799 12.7458L7.58333 12.1452L7.86868 11.5445ZM10.2853 12.7458C10.6171 12.5882 10.7583 12.1915 10.6007 11.8598C10.4431 11.5281 10.0464 11.3869 9.71465 11.5445L10 12.1452L10.2853 12.7458ZM15.4994 5.16667C15.4994 4.7994 15.2017 4.50167 14.8344 4.50167C14.4671 4.50167 14.1694 4.7994 14.1694 5.16667H14.8344H15.4994ZM13.1888 6.7401C12.8592 6.90206 12.7232 7.30057 12.8852 7.6302C13.0472 7.95983 13.4457 8.09576 13.7753 7.9338L13.482 7.33695L13.1888 6.7401ZM11.3077 10.009C11.675 10.009 11.9727 9.71123 11.9727 9.34396C11.9727 8.97669 11.675 8.67896 11.3077 8.67896L11.3077 9.34396L11.3077 10.009ZM5.15249 5.07797L4.4875 5.08179L4.48766 5.11052L5.15265 5.1067L5.81764 5.10288L5.81747 5.07414L5.15249 5.07797ZM14.8473 5.1067L15.5123 5.11052L15.5125 5.08179L14.8475 5.07797L14.1825 5.07415L14.1824 5.10288L14.8473 5.1067ZM4.5551 14.6301L3.90272 14.759C4.25542 16.5436 5.64061 17.7324 7.12679 17.8958C7.8764 17.9783 8.6507 17.7972 9.29938 17.2972C9.94755 16.7975 10.4211 16.0184 10.6493 14.9879L10 14.8441L9.35073 14.7003C9.17613 15.4888 8.84234 15.9702 8.48741 16.2438C8.133 16.517 7.70844 16.6218 7.27219 16.5738C6.38665 16.4764 5.45217 15.7392 5.20748 14.5011L4.5551 14.6301ZM10 14.8441L9.35073 14.9879C9.57891 16.0184 10.0524 16.7975 10.7006 17.2972C11.3493 17.7972 12.1236 17.9783 12.8732 17.8958C14.3594 17.7324 15.7446 16.5436 16.0973 14.759L15.4449 14.6301L14.7925 14.5011C14.5478 15.7392 13.6134 16.4764 12.7278 16.5738C12.2916 16.6218 11.867 16.517 11.5126 16.2438C11.1577 15.9702 10.8239 15.4888 10.6493 14.7003L10 14.8441ZM3.57746 9.14006L3.11104 8.66605C2.18352 9.57872 1.94758 11.0213 2.15576 12.2556C2.36354 13.4874 3.06106 14.7733 4.31871 15.2516L4.5551 14.6301L4.79149 14.0085C4.14378 13.7622 3.63213 13.0119 3.46724 12.0343C3.30276 11.0592 3.53068 10.119 4.04387 9.61406L3.57746 9.14006ZM5.15265 5.1067L5.05814 4.44845C3.73273 4.63874 2.69968 5.36578 2.28207 6.39936C1.85523 7.45578 2.14106 8.65961 3.11104 9.61406L3.57746 9.14006L4.04387 8.66605C3.39282 8.02542 3.32155 7.37692 3.51522 6.89761C3.71811 6.39545 4.28317 5.90335 5.24716 5.76495L5.15265 5.1067ZM16.4225 9.14006L16.889 9.61406C17.8589 8.65961 18.1448 7.45578 17.7179 6.39936C17.3003 5.36578 16.2673 4.63874 14.9419 4.44845L14.8473 5.1067L14.7528 5.76495C15.7168 5.90335 16.2819 6.39545 16.4848 6.89761C16.6785 7.37692 16.6072 8.02543 15.9561 8.66605L16.4225 9.14006ZM15.4449 14.6301L15.6813 15.2516C16.9389 14.7733 17.6365 13.4874 17.8442 12.2556C18.0524 11.0213 17.8165 9.57872 16.889 8.66605L16.4225 9.14006L15.9561 9.61406C16.4693 10.119 16.6972 11.0592 16.5328 12.0343C16.3679 13.0119 15.8562 13.7622 15.2085 14.0085L15.4449 14.6301ZM14.8475 5.07797H15.5125C15.5125 4.10684 15.1294 3.33433 14.5217 2.81587C13.9281 2.30941 13.1595 2.07735 12.4167 2.08519C11.6737 2.09304 10.9081 2.34139 10.3186 2.85899C9.71615 3.38803 9.335 4.16712 9.335 5.14295H10H10.665C10.665 4.53836 10.8898 4.12744 11.1962 3.85839C11.5156 3.57791 11.962 3.42007 12.4308 3.41512C12.8999 3.41017 13.3432 3.55869 13.6585 3.82767C13.9597 4.08466 14.1825 4.48245 14.1825 5.07797H14.8475ZM10 5.14295H10.665C10.665 4.16711 10.2839 3.38803 9.68135 2.85899C9.09187 2.34138 8.32633 2.09304 7.58327 2.08519C6.84051 2.07735 6.07193 2.30941 5.4783 2.81587C4.87061 3.33433 4.48749 4.10684 4.48749 5.07797H5.15249H5.81749C5.81749 4.48245 6.0403 4.08466 6.34152 3.82767C6.6568 3.55869 7.1001 3.41016 7.56922 3.41512C8.03803 3.42007 8.48437 3.57791 8.8038 3.85839C9.11021 4.12744 9.335 4.53836 9.335 5.14295H10ZM3.55286 9.19444L4.01829 9.66942C4.40755 9.28797 4.93881 9.05389 5.52606 9.05389V8.38889V7.72389C4.57687 7.72389 3.71521 8.1043 3.08743 8.71947L3.55286 9.19444ZM17.2473 12.0141H16.5823C16.5823 13.204 15.6177 14.1686 14.4279 14.1686V14.8336V15.4986C16.3523 15.4986 17.9123 13.9385 17.9123 12.0141H17.2473ZM8.79167 12.4165V11.7515C8.46002 11.7515 8.14763 11.677 7.86868 11.5445L7.58333 12.1452L7.29799 12.7458C7.75149 12.9613 8.25847 13.0815 8.79167 13.0815V12.4165ZM10 12.1452L9.71465 11.5445C9.4357 11.677 9.12331 11.7515 8.79167 11.7515V12.4165V13.0815C9.32487 13.0815 9.83184 12.9613 10.2853 12.7458L10 12.1452ZM14.8344 5.16667H14.1694C14.1694 5.85626 13.771 6.45405 13.1888 6.7401L13.482 7.33695L13.7753 7.9338C14.7951 7.43272 15.4994 6.38256 15.4994 5.16667H14.8344ZM10 5.14295H9.335V9.99353H10H10.665V5.14295H10ZM10 9.99353H9.335V14.8441H10H10.665V9.99353H10ZM10 9.99353L10.5453 10.3741C10.566 10.3445 10.6529 10.245 10.7997 10.1558C10.9392 10.0709 11.1103 10.009 11.3077 10.009L11.3077 9.34396L11.3077 8.67896C10.3455 8.67896 9.69036 9.27525 9.45467 9.61295L10 9.99353Z",
            fill: "currentColor",
          }),
        }),
      high: (e) =>
        (0, l.jsx)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, l.jsx)("path", {
            d: "M3.57746 9.14006L4.04387 9.61406C4.17091 9.48906 4.24246 9.31829 4.24246 9.14006C4.24246 8.96183 4.17091 8.79106 4.04387 8.66605L3.57746 9.14006ZM5.15265 5.1067L5.24716 5.76495C5.576 5.71774 5.81955 5.43508 5.81764 5.10288L5.15265 5.1067ZM5.15249 5.07797L4.48747 5.07797L4.4875 5.08179L5.15249 5.07797ZM14.8475 5.07797L15.5125 5.08179V5.07797H14.8475ZM14.8473 5.1067L14.1824 5.10288C14.1805 5.43509 14.424 5.71774 14.7528 5.76495L14.8473 5.1067ZM16.4225 9.14006L15.9561 8.66605C15.8291 8.79106 15.7575 8.96183 15.7575 9.14006C15.7575 9.31829 15.8291 9.48906 15.9561 9.61406L16.4225 9.14006ZM15.4449 14.6301L15.2085 14.0085C14.9942 14.09 14.837 14.2762 14.7925 14.5011L15.4449 14.6301ZM4.5551 14.6301L5.20748 14.5011C5.16302 14.2762 5.00581 14.09 4.79149 14.0085L4.5551 14.6301ZM3.08743 8.71947C2.82511 8.97653 2.82084 9.39756 3.07789 9.65988C3.33494 9.9222 3.75597 9.92647 4.01829 9.66941L3.55286 9.19444L3.08743 8.71947ZM5.52606 9.05389C5.89333 9.05389 6.19106 8.75616 6.19106 8.38889C6.19106 8.02162 5.89333 7.72389 5.52606 7.72389V8.38889V9.05389ZM9.53457 10.3306C9.27225 10.5876 9.26798 11.0087 9.52503 11.271C9.78208 11.5333 10.2031 11.5376 10.4654 11.2805L10 10.8056L9.53457 10.3306ZM11.9732 10.665C12.3405 10.665 12.6382 10.3673 12.6382 10C12.6382 9.63273 12.3405 9.335 11.9732 9.335V10V10.665ZM17.9123 12.0141C17.9123 11.6468 17.6146 11.3491 17.2473 11.3491C16.88 11.3491 16.5823 11.6468 16.5823 12.0141H17.2473H17.9123ZM13.5049 13.9616C13.1731 13.804 12.7764 13.9451 12.6189 14.2769C12.4613 14.6086 12.6024 15.0053 12.9342 15.1629L13.2195 14.5622L13.5049 13.9616ZM7.86868 11.5445C7.53694 11.3869 7.14026 11.5281 6.98267 11.8598C6.82507 12.1915 6.96625 12.5882 7.29799 12.7458L7.58333 12.1452L7.86868 11.5445ZM10.2853 12.7458C10.6171 12.5882 10.7583 12.1915 10.6007 11.8598C10.4431 11.5281 10.0464 11.3869 9.71465 11.5445L10 12.1452L10.2853 12.7458ZM8.10085 6.17688C7.76911 6.33448 7.62793 6.73116 7.78552 7.0629C7.94312 7.39464 8.3398 7.53581 8.67154 7.37822L8.38619 6.77755L8.10085 6.17688ZM9.59453 7.17123C9.96179 7.17123 10.2595 6.8735 10.2595 6.50623C10.2595 6.13896 9.96179 5.84123 9.59453 5.84123V6.50623V7.17123ZM15.4994 5.16667C15.4994 4.7994 15.2017 4.50167 14.8344 4.50167C14.4671 4.50167 14.1694 4.7994 14.1694 5.16667H14.8344H15.4994ZM13.1888 6.7401C12.8592 6.90206 12.7232 7.30057 12.8852 7.6302C13.0472 7.95983 13.4457 8.09576 13.7753 7.9338L13.4821 7.33695L13.1888 6.7401ZM5.15249 5.07797L4.4875 5.08179L4.48766 5.11052L5.15265 5.1067L5.81764 5.10288L5.81747 5.07414L5.15249 5.07797ZM14.8473 5.1067L15.5123 5.11052L15.5125 5.08179L14.8475 5.07797L14.1825 5.07415L14.1824 5.10288L14.8473 5.1067ZM10 5.14295H9.335V14.8441H10H10.665V5.14295H10ZM4.5551 14.6301L3.90272 14.759C4.25542 16.5436 5.64061 17.7324 7.12679 17.8958C7.8764 17.9783 8.6507 17.7972 9.29938 17.2972C9.94755 16.7975 10.4211 16.0184 10.6493 14.9879L10 14.8441L9.35073 14.7003C9.17613 15.4888 8.84234 15.9702 8.48741 16.2438C8.133 16.517 7.70844 16.6218 7.27219 16.5738C6.38665 16.4764 5.45217 15.7392 5.20748 14.5011L4.5551 14.6301ZM10 14.8441L9.35073 14.9879C9.57891 16.0184 10.0524 16.7975 10.7006 17.2972C11.3493 17.7972 12.1236 17.9783 12.8732 17.8958C14.3594 17.7324 15.7446 16.5436 16.0973 14.759L15.4449 14.6301L14.7925 14.5011C14.5478 15.7392 13.6134 16.4764 12.7278 16.5738C12.2916 16.6218 11.867 16.517 11.5126 16.2438C11.1577 15.9702 10.8239 15.4888 10.6493 14.7003L10 14.8441ZM3.57746 9.14006L3.11104 8.66605C2.18352 9.57872 1.94758 11.0213 2.15576 12.2555C2.36354 13.4874 3.06106 14.7733 4.31871 15.2516L4.5551 14.6301L4.79149 14.0085C4.14378 13.7622 3.63213 13.0119 3.46724 12.0343C3.30276 11.0592 3.53068 10.119 4.04387 9.61406L3.57746 9.14006ZM5.15265 5.1067L5.05814 4.44845C3.73273 4.63874 2.69968 5.36578 2.28207 6.39936C1.85523 7.45578 2.14106 8.65961 3.11104 9.61406L3.57746 9.14006L4.04387 8.66605C3.39282 8.02542 3.32155 7.37692 3.51521 6.89761C3.71811 6.39545 4.28317 5.90335 5.24716 5.76495L5.15265 5.1067ZM16.4225 9.14006L16.889 9.61406C17.8589 8.65961 18.1448 7.45578 17.7179 6.39936C17.3003 5.36578 16.2673 4.63874 14.9419 4.44845L14.8473 5.1067L14.7528 5.76495C15.7168 5.90335 16.2819 6.39545 16.4848 6.89761C16.6785 7.37692 16.6072 8.02542 15.9561 8.66605L16.4225 9.14006ZM15.4449 14.6301L15.6813 15.2516C16.9389 14.7733 17.6365 13.4874 17.8442 12.2556C18.0524 11.0213 17.8165 9.57872 16.889 8.66605L16.4225 9.14006L15.9561 9.61406C16.4693 10.119 16.6972 11.0592 16.5328 12.0343C16.3679 13.0119 15.8562 13.7622 15.2085 14.0085L15.4449 14.6301ZM14.8475 5.07797H15.5125C15.5125 4.10684 15.1294 3.33433 14.5217 2.81587C13.9281 2.30941 13.1595 2.07735 12.4167 2.08519C11.6737 2.09304 10.9081 2.34139 10.3186 2.85899C9.71615 3.38803 9.335 4.16711 9.335 5.14295H10H10.665C10.665 4.53836 10.8898 4.12744 11.1962 3.85839C11.5156 3.57791 11.962 3.42007 12.4308 3.41512C12.8999 3.41017 13.3432 3.55869 13.6585 3.82767C13.9597 4.08466 14.1825 4.48245 14.1825 5.07797H14.8475ZM10 5.14295H10.665C10.665 4.16711 10.2839 3.38803 9.68135 2.85899C9.09187 2.34138 8.32633 2.09304 7.58327 2.08519C6.84051 2.07735 6.07193 2.30941 5.4783 2.81587C4.87061 3.33433 4.48749 4.10684 4.48749 5.07797H5.15249H5.81749C5.81749 4.48245 6.0403 4.08466 6.34152 3.82767C6.6568 3.55869 7.1001 3.41016 7.56922 3.41512C8.03803 3.42007 8.48437 3.57791 8.8038 3.85839C9.11021 4.12744 9.335 4.53836 9.335 5.14295H10ZM3.55286 9.19444L4.01829 9.66941C4.40755 9.28797 4.93881 9.05389 5.52606 9.05389V8.38889V7.72389C4.57687 7.72389 3.71521 8.1043 3.08743 8.71947L3.55286 9.19444ZM10 10.8056L10.4654 11.2805C10.8547 10.8991 11.3859 10.665 11.9732 10.665V10V9.335C11.024 9.335 10.1624 9.71541 9.53457 10.3306L10 10.8056ZM17.2473 12.0141H16.5823C16.5823 13.204 15.6177 14.1686 14.4279 14.1686V14.8336V15.4986C16.3523 15.4986 17.9123 13.9385 17.9123 12.0141H17.2473ZM14.4279 14.8336V14.1686C14.0962 14.1686 13.7838 14.0941 13.5049 13.9616L13.2195 14.5622L12.9342 15.1629C13.3877 15.3783 13.8947 15.4986 14.4279 15.4986V14.8336ZM8.79167 12.4165V11.7515C8.46002 11.7515 8.14763 11.677 7.86868 11.5445L7.58333 12.1452L7.29799 12.7458C7.75149 12.9613 8.25847 13.0815 8.79167 13.0815V12.4165ZM10 12.1452L9.71465 11.5445C9.4357 11.677 9.12331 11.7515 8.79167 11.7515V12.4165V13.0815C9.32487 13.0815 9.83184 12.9613 10.2853 12.7458L10 12.1452ZM8.38619 6.77755L8.67154 7.37822C8.95049 7.24571 9.26288 7.17123 9.59453 7.17123V6.50623V5.84123C9.06133 5.84123 8.55435 5.96145 8.10085 6.17688L8.38619 6.77755ZM14.8344 5.16667H14.1694C14.1694 5.85626 13.771 6.45405 13.1888 6.7401L13.4821 7.33695L13.7753 7.9338C14.7951 7.43272 15.4994 6.38256 15.4994 5.16667H14.8344Z",
            fill: "currentColor",
          }),
        }),
      xhigh: i,
      max: i,
      ultra: i,
      persistent: i,
    }
    function o(e) {
      return a[e]
    }
  },
  jJiE(e, t, n) {
    var l = n("ibLK")
    n.d(
      t,
      {},
      {
        y: function () {
          return (0, l.U)("(min-width: 768px)") ? "right" : "bottom"
        },
      },
    )
  },
  S1FS(e, t, n) {
    var l = n("RqCy"),
      i = n("OWtl"),
      r = n("bAhY"),
      a = n("mz2o")
    let o = "[data-model-selection-label]",
      s = '[data-reasoning-slider], [role="slider"]',
      d = '[aria-hidden="true"], [hidden], [inert], .sr-only',
      c = (0, l.Q8)(
        i.u,
        (e, t, { scope: n }) => {
          let l = { current: null },
            i = { current: null },
            c = {
              capture: (e) =>
                (function (e, t, n) {
                  try {
                    if (!(0, a.et)(e)) return
                  } catch {
                    return
                  }
                  if (!(n.target instanceof Element)) return
                  let l = n.target.closest(`[role="menuitemradio"], ${s}`)
                  if (
                    null == l ||
                    ("pointerup" === n.type && !l.matches(s)) ||
                    (n instanceof KeyboardEvent &&
                      !["Enter", " ", "ArrowLeft", "ArrowRight", "Home", "End"].includes(n.key)) ||
                    ("click" === n.type && 0 === n.detail && t.current?.element === l)
                  )
                    return
                  t.current?.clear()
                  let i = window.setTimeout(o, 0),
                    r = { element: l, startedAt: n.timeStamp, clear: o }
                  function o() {
                    ;(window.clearTimeout(i), t.current === r && (t.current = null))
                  }
                  t.current = r
                })(n, l, e),
              prepare: (e, t, c, m) => {
                let f = l.current
                return (f?.clear(), null == f || null == c)
                  ? void i.current?.()
                  : (function (e, t, n, l, i, c, m) {
                      if (
                        (m.current?.(),
                        null == t || null == l || ("slider" === n ? !t.element.matches(s) : t.element !== n))
                      )
                        return
                      let f = l.ownerDocument,
                        p = f.defaultView
                      if (null == p || "visible" !== f.visibilityState) return
                      let h = (0, a.NB)(e, "model_selection_to_visible_label")
                      if (null == h) return
                      let g = null == i ? [l] : [l, i],
                        b = () => g.flatMap((e) => Array.from(e.querySelectorAll(o))),
                        v = new Set(
                          b()
                            .filter((e) => e.dataset.modelSelectionLabel === c || "" === e.dataset.modelSelectionLabel)
                            .map((e) => u(e, !1))
                            .filter(Boolean),
                        )
                      return (e) => {
                        let n
                        if (e === c) return
                        let i = !1,
                          a = new AbortController(),
                          s = () => {
                            ;(a.abort(),
                              y.disconnect(),
                              n?.(),
                              p.clearTimeout(C),
                              m.current === s && (m.current = null))
                          },
                          x = () => {
                            a.signal.aborted ||
                              null != n ||
                              (n = (0, r.n)(p, () => {
                                n = void 0
                                let r = l.isConnected && null == l.closest('[role="menu"][data-state="closed"]')
                                if ((i && !r) || "visible" !== f.visibilityState || !g.some((e) => e.isConnected))
                                  return void s()
                                for (let n of ((i = r), b())) {
                                  if (n.dataset.modelSelectionLabel !== e || !n.isConnected || null != n.closest(d))
                                    continue
                                  let l = u(n, !0)
                                  if (l && !v.has(l)) {
                                    ;(h(p.performance.now() - t.startedAt), s())
                                    return
                                  }
                                }
                              }))
                          },
                          y = new p.MutationObserver((e) => {
                            null == n &&
                              e.some(
                                ({ attributeName: e, target: t }) =>
                                  "style" !== e ||
                                  (t instanceof p.Element && (null != t.closest(o) || null != t.querySelector(o))),
                              ) &&
                              x()
                          }),
                          C = p.setTimeout(s, 1e4)
                        for (let e of ((m.current = s),
                        f.addEventListener(
                          "visibilitychange",
                          () => {
                            "visible" !== f.visibilityState && s()
                          },
                          { signal: a.signal },
                        ),
                        p.addEventListener("pagehide", s, { signal: a.signal }),
                        g))
                          (e.addEventListener("transitionstart", x, { signal: a.signal }),
                            e.addEventListener("transitionend", x, { signal: a.signal }),
                            e.addEventListener("animationend", x, { signal: a.signal }),
                            y.observe(e, {
                              subtree: !0,
                              childList: !0,
                              characterData: !0,
                              attributes: !0,
                              attributeFilter: [
                                "data-model-selection-label",
                                "aria-hidden",
                                "inert",
                                "data-state",
                                "style",
                              ],
                            }))
                        x()
                      }
                    })(n, f, t, c.closest("[data-model-picker-view]"), m, e, i)
              },
            }
          return e.derived$(null, () => c, {
            watched: () => () => {
              ;(l.current?.clear(), i.current?.())
            },
          })
        },
        { autoDispose: !0 },
      )
    function u(e, t) {
      let n = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_TEXT),
        l = ""
      for (let i = n.nextNode(); null != i; i = n.nextNode()) {
        let n = i.parentElement
        if (null == n) continue
        let r = n.closest(d)
        !(null != r && e.contains(r)) &&
          (!t || n.checkVisibility?.({ opacityProperty: !0, visibilityProperty: !0 })) &&
          (l += i.textContent ?? "")
      }
      return l.trim()
    }
    n.d(t, {}, { A5: c })
  },
  vwBR(e, t, n) {
    var l = n("H5Qk"),
      i = n("UDfN"),
      r = n("J7aR")
    let a = (0, l.zR)({ id: "composer.modelPicker.auto.manualTurn", defaultMessage: "Start a new chat to use Auto." })
    n.d(
      t,
      {},
      {
        i: function (e, t, n = !1, o, s, d = !0) {
          return e
            ?.filter(({ model: e }) => null == t || (e !== r.je && e !== r.WJ))
            .flatMap((e) => {
              if ("auto" === e.model && null == d) return []
              let c = null != o ? !o.includes(e.model) : "boolean" == typeof t && !(0, r.YP)(e, t)
              if ("boolean" == typeof t && c && (null != s ? !s.includes(e.model) : !(0, r.YP)(e, !t))) return []
              let u = null
              return (
                "auto" === e.model && "side-chat" === d
                  ? (u = (0, l.zR)({
                      id: "composer.modelPicker.auto.sideChatUnavailable",
                      defaultMessage: "Auto is not available for this side chat.",
                    }))
                  : "auto" === e.model && !1 === d
                    ? (u = a)
                    : (!1 === t ? c : "standard" === t && (0, i.Qt)(e.model))
                      ? (u = (0, l.zR)({
                          id: "composer.modelPicker.daybreak.modelDisabled",
                          defaultMessage: "Turn on Daybreak to use this model",
                        }))
                      : ("boolean" == typeof t ? t && c : null != t && (0, i._M)(e.model, t, n)) &&
                        (u = (0, l.zR)({
                          id: "composer.modelPicker.daybreak.modelUnavailable",
                          defaultMessage: "Turn off Daybreak to use this model",
                        })),
                [{ model: e, disabledReason: u }]
              )
            })
        },
        x: a,
      },
    )
  },
  nHyq(e, t, n) {
    let l = (0, n("xvF4").a)({
      name: "model-lock-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 2.189453, y: 0.757813, width: 11.621094, height: 14.579102 },
        visualBounds: { x: 2.189453, y: 0.757813, width: 11.621094, height: 14.579102 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.189453, y: 0.757813, width: 11.621094, height: 14.579102 },
        center: { x: 8, y: 8.047364 },
        insets: { top: 0.757813, right: 2.189453, bottom: 0.663085, left: 2.189453 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8.047364 }, foreground: { x: 8, y: 8.047364 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8 6.85c1.15 0 2.0875 0.925 2.0875 2.075 0 0.975-0.6625 1.775-1.5625 2.0125v1.125c0 0.3-0.2375 0.5375-0.525 0.5375-0.2875 0-0.525-0.2375-0.525-0.5375v-1.125c-0.9-0.2375-1.55-1.0375-1.55-2.0125 0-1.15 0.925-2.075 2.075-2.075zM8 7.9c-0.5625 0-1.025 0.4625-1.025 1.025 0 0.575 0.4625 1.0375 1.025 1.0375 0.575 0 1.025-0.4625 1.0375-1.0375 0-0.5625-0.4625-1.025-1.0375-1.025z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M8 0.7625c1.75 0 3.175 1.4125 3.175 3.1625v0.7375c1.5875 1.0375 2.6375 2.825 2.6375 4.8625 0 3.2125-2.6 5.8125-5.8125 5.8125-3.2125 0-5.8125-2.6-5.8125-5.8125 0-2.0375 1.05-3.825 2.6375-4.8625v-0.7375c0-1.75 1.425-3.1625 3.175-3.1625zM8 4.7625c-2.625 0-4.7625 2.1375-4.7625 4.7625 0 2.625 2.1375 4.7625 4.7625 4.7625 2.625 0 4.7625-2.1375 4.7625-4.7625 0-2.625-2.1375-4.7625-4.7625-4.7625zM8 1.8125c-1.175 0-2.125 0.95-2.125 2.1125v0.1875c0.6625-0.25 1.375-0.4 2.125-0.4 0.75 0 1.4625 0.15 2.125 0.4v-0.1875c0-1.1625-0.95-2.1125-2.125-2.1125z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { U: l })
  },
}
//# sourceMappingURL=491653.440caa1080.js.map
