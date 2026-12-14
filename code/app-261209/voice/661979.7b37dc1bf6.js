export const __rspack_esm_ids = [661979]
export const __webpack_modules__ = {
  P1ny(e, t, o) {
    o.d(t, { PublicCallFeedbackDialog: () => k })
    var s = o("alUj"),
      a = o("niyd"),
      n = o("kjzf"),
      r = o("fo2r"),
      i = o("AApV"),
      l = o("Kwur"),
      c = o("svjy"),
      d = o("OWtl"),
      u = o("on57"),
      f = o("VsZQ"),
      p = o("Uokk"),
      m = o("ygO2"),
      h = o("fUne"),
      g = o("ZtSy"),
      b = o("zLIa")
    function x(e) {
      let t,
        o,
        n,
        r,
        l,
        c,
        d,
        g,
        x,
        y,
        _,
        j,
        k,
        I,
        q,
        w,
        S,
        A,
        C,
        M,
        U = (0, a.c)(64),
        {
          options: D,
          loading: N,
          error: T,
          pending: z,
          showDisclosure: L,
          requireResponse: P,
          detailsMaxLength: R,
          restoreFocus: G,
          onClose: F,
          onRetry: E,
          onSubmit: K,
        } = e,
        O = void 0 === L || L,
        V = void 0 !== P && P,
        W = (0, f.A)()
      U[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = []), (U[0] = t)) : (t = U[0])
      let [Z, $] = (0, i.useState)(t),
        [H, Q] = (0, i.useState)("")
      U[1] !== H || U[2] !== T || U[3] !== N || U[4] !== z || U[5] !== Z || U[6] !== V
        ? ((o = !N && !T && !z && (!V || Z.length > 0 || H.trim().length > 0)),
          (U[1] = H),
          (U[2] = T),
          (U[3] = N),
          (U[4] = z),
          (U[5] = Z),
          (U[6] = V),
          (U[7] = o))
        : (o = U[7])
      let B = o
      ;(U[8] !== G
        ? ((n = {
            "aria-describedby": void 0,
            onCloseAutoFocus: (e) => {
              null != G && (e.preventDefault(), G())
            },
          }),
          (U[8] = G),
          (U[9] = n))
        : (n = U[9]),
        U[10] !== F
          ? ((r = (e) => {
              e || F()
            }),
            (U[10] = F),
            (U[11] = r))
          : (r = U[11]),
        U[12] !== B || U[13] !== H || U[14] !== K || U[15] !== Z
          ? ((l = (e) => {
              ;(e.preventDefault(), B && K(Z, H))
            }),
            (U[12] = B),
            (U[13] = H),
            (U[14] = K),
            (U[15] = Z),
            (U[16] = l))
          : (l = U[16]),
        U[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, s.jsx)(h.L3, {
              className: "shrink-0 p-4 pe-14 text-lg font-normal select-none",
              children: (0, s.jsx)(p.A, { id: "voice.feedback.negativeTitle", defaultMessage: "What went wrong?" }),
            })),
            (U[17] = c))
          : (c = U[17]),
        U[18] !== N
          ? ((d =
              N &&
              (0, s.jsx)("p", {
                role: "status",
                children: (0, s.jsx)(p.A, {
                  id: "voice.feedback.loading",
                  defaultMessage: "Loading feedback options\u2026",
                }),
              })),
            (U[18] = N),
            (U[19] = d))
          : (d = U[19]),
        U[20] !== T || U[21] !== N || U[22] !== E
          ? ((g =
              !N &&
              T &&
              (0, s.jsxs)("div", {
                role: "alert",
                children: [
                  (0, s.jsx)("p", {
                    children: (0, s.jsx)(p.A, {
                      id: "voice.feedback.optionsError",
                      defaultMessage: "Couldn\u2019t load feedback options",
                    }),
                  }),
                  (0, s.jsx)(m.$, {
                    color: "secondary",
                    type: "button",
                    onClick: E,
                    children: (0, s.jsx)(p.A, { id: "voice.feedback.retry", defaultMessage: "Try again" }),
                  }),
                ],
              })),
            (U[20] = T),
            (U[21] = N),
            (U[22] = E),
            (U[23] = g))
          : (g = U[23]),
        U[24] !== T || U[25] !== N || U[26] !== D || U[27] !== z || U[28] !== Z
          ? ((x =
              !N &&
              !T &&
              D?.map((e) =>
                (0, s.jsx)(
                  "button",
                  {
                    type: "button",
                    "aria-pressed": Z.includes(e.reason),
                    disabled: z,
                    className: (0, u.A)(
                      "cursor-interaction inline-flex items-center justify-center gap-2 rounded-full border border-default px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      Z.includes(e.reason)
                        ? "bg-primary-solid text-primary-solid"
                        : "text-default hover:bg-surface-secondary",
                    ),
                    onClick: () =>
                      $((t) => (t.includes(e.reason) ? t.filter((t) => t !== e.reason) : [...t, e.reason])),
                    children: e.display_name,
                  },
                  e.reason,
                ),
              )),
            (U[24] = T),
            (U[25] = N),
            (U[26] = D),
            (U[27] = z),
            (U[28] = Z),
            (U[29] = x))
          : (x = U[29]),
        U[30] !== N || U[31] !== g || U[32] !== x || U[33] !== d
          ? ((y = (0, s.jsxs)("div", {
              className: "flex flex-wrap gap-3 select-none",
              "aria-busy": N,
              children: [d, g, x],
            })),
            (U[30] = N),
            (U[31] = g),
            (U[32] = x),
            (U[33] = d),
            (U[34] = y))
          : (y = U[34]),
        U[35] === Symbol.for("react.memo_cache_sentinel") ? ((_ = (e) => Q(e.target.value)), (U[35] = _)) : (_ = U[35]),
        U[36] !== W
          ? ((j = W.formatMessage({ id: "voice.feedback.detailsLabel", defaultMessage: "Something else" })),
            (U[36] = W),
            (U[37] = j))
          : (j = U[37]),
        U[38] !== W
          ? ((k = W.formatMessage({ id: "voice.feedback.detailsPlaceholder", defaultMessage: "Something else" })),
            (U[38] = W),
            (U[39] = k))
          : (k = U[39]),
        U[40] !== H || U[41] !== R || U[42] !== z || U[43] !== j || U[44] !== k
          ? ((I = (0, s.jsx)("div", {
              className: "mt-6",
              children: (0, s.jsx)(b.pd, {
                name: "voice-conversation-feedback-details",
                autoComplete: "off",
                disabled: z,
                maxLength: R,
                value: H,
                onChange: _,
                "aria-label": j,
                placeholder: k,
              }),
            })),
            (U[40] = H),
            (U[41] = R),
            (U[42] = z),
            (U[43] = j),
            (U[44] = k),
            (U[45] = I))
          : (I = U[45]),
        U[46] !== O
          ? ((q =
              O &&
              (0, s.jsx)("div", {
                className: "mt-4 rounded-lg bg-surface-secondary p-3 text-xs text-secondary",
                children: (0, s.jsx)(p.A, {
                  id: "voice.feedback.disclosure",
                  defaultMessage:
                    "Submitting feedback will include this full conversation to help improve ChatGPT, even if 'Improve the model for everyone' is turned off. <link>Learn more</link>",
                  values: { link: v },
                }),
              })),
            (U[46] = O),
            (U[47] = q))
          : (q = U[47]))
      let J = !B
      return (
        U[48] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, s.jsx)(p.A, { id: "voice.feedback.submit", defaultMessage: "Submit" })), (U[48] = w))
          : (w = U[48]),
        U[49] !== z || U[50] !== J
          ? ((S = (0, s.jsx)("div", {
              className: "mt-5 flex justify-end sm:mt-4",
              children: (0, s.jsx)(m.$, {
                color: "primary",
                size: "dialog",
                type: "submit",
                disabled: J,
                loading: z,
                children: w,
              }),
            })),
            (U[49] = z),
            (U[50] = J),
            (U[51] = S))
          : (S = U[51]),
        U[52] !== y || U[53] !== I || U[54] !== q || U[55] !== S
          ? ((A = (0, s.jsxs)("div", { className: "min-h-0 overflow-y-auto p-4 pt-1", children: [y, I, q, S] })),
            (U[52] = y),
            (U[53] = I),
            (U[54] = q),
            (U[55] = S),
            (U[56] = A))
          : (A = U[56]),
        U[57] !== A || U[58] !== l
          ? ((C = (0, s.jsxs)("form", { className: "flex max-h-dvh flex-col", onSubmit: l, children: [c, A] })),
            (U[57] = A),
            (U[58] = l),
            (U[59] = C))
          : (C = U[59]),
        U[60] !== C || U[61] !== n || U[62] !== r
          ? ((M = (0, s.jsx)(h.lG, {
              open: !0,
              size: "feedback",
              variant: "chatgpt",
              contentProps: n,
              onOpenChange: r,
              children: C,
            })),
            (U[60] = C),
            (U[61] = n),
            (U[62] = r),
            (U[63] = M))
          : (M = U[63]),
        M
      )
    }
    function v(e) {
      return (0, s.jsx)(
        g.G,
        {
          appearance: "secondary",
          initiator: "open_in_browser_bridge",
          href: "https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance",
          openTarget: "external-browser",
          children: e,
        },
        "learn-more",
      )
    }
    var y = o("jIx1")
    let _ = (0, r.RD)(d.u, ({ get: e }) => {
        let t = e(y.zI)
        return {
          queryKey: ["voice-feedback-options", "dot_post_call", t?.accountId, t?.requestUserId, e(c.g).locale],
          staleTime: 1 / 0,
          queryFn:
            null == t
              ? n.hT
              : ({ signal: e }) =>
                  l.Request.safeGet("/conversation/voice/feedback-options", {
                    parameters: { query: { entry_point: "dot_post_call" } },
                    expectedIdentity: { accountId: t.accountId, userId: t.requestUserId },
                    signal: e,
                  }),
        }
      }),
      j = (0, r.RD)(d.u, ({ get: e }) => {
        let t = e(y.zI)
        return {
          queryKey: ["dot-call-feedback-training", t?.accountId, t?.requestUserId],
          retry: !1,
          queryFn:
            null == t
              ? n.hT
              : ({ signal: e }) =>
                  l.Request.safeGet("/accounts/data_usage_for_training", {
                    additionalHeaders: { "ChatGPT-Account-ID": t.accountId },
                    expectedIdentity: { accountId: t.accountId, userId: t.requestUserId },
                    signal: e,
                  }),
        }
      })
    function k(e) {
      let t,
        o,
        n,
        l,
        c,
        u,
        f = (0, a.c)(25),
        { room: p, restoreFocus: m, onSubmit: h, onClose: g } = e,
        b = (0, r.gh)(d.u),
        { data: v, isPending: k, isError: q, refetch: w } = (0, r.Ul)(_),
        { data: S, isPending: A, isError: C, refetch: M } = (0, r.Ul)(j)
      ;(f[0] !== g || f[1] !== p || f[2] !== b
        ? ((t = () =>
            b.watch((e) => {
              let { get: t } = e
              ;(0, y.te)(t(y.zI), p) || g()
            })),
          (o = [b, p, g]),
          (f[0] = g),
          (f[1] = p),
          (f[2] = b),
          (f[3] = t),
          (f[4] = o))
        : ((t = f[3]), (o = f[4])),
        (0, i.useEffect)(t, o))
      let U = q || !v?.options.length
      f[5] !== v?.options || f[6] !== v?.options.filter
        ? ((n = v?.options.filter(I)), (f[5] = v?.options), (f[6] = v?.options.filter), (f[7] = n))
        : (n = f[7])
      let D = k || A,
        N = U || C,
        T = S?.data_usage_for_training === "permitted"
      return (
        f[8] !== U || f[9] !== w || f[10] !== M || f[11] !== C
          ? ((l = () => {
              ;(U && w(), C && M())
            }),
            (f[8] = U),
            (f[9] = w),
            (f[10] = M),
            (f[11] = C),
            (f[12] = l))
          : (l = f[12]),
        f[13] !== g || f[14] !== h
          ? ((c = (e, t) => {
              ;(g(), h(t.trim() ? [...e, "other"] : e, t))
            }),
            (f[13] = g),
            (f[14] = h),
            (f[15] = c))
          : (c = f[15]),
        f[16] !== g ||
        f[17] !== m ||
        f[18] !== n ||
        f[19] !== D ||
        f[20] !== N ||
        f[21] !== T ||
        f[22] !== l ||
        f[23] !== c
          ? ((u = (0, s.jsx)(x, {
              options: n,
              loading: D,
              error: N,
              pending: !1,
              requireResponse: !0,
              detailsMaxLength: 1e3,
              showDisclosure: T,
              restoreFocus: m,
              onClose: g,
              onRetry: l,
              onSubmit: c,
            })),
            (f[16] = g),
            (f[17] = m),
            (f[18] = n),
            (f[19] = D),
            (f[20] = N),
            (f[21] = T),
            (f[22] = l),
            (f[23] = c),
            (f[24] = u))
          : (u = f[24]),
        u
      )
    }
    function I(e) {
      return "other" !== e.reason
    }
  },
}
//# sourceMappingURL=661979.7b37dc1bf6.js.map
