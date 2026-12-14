export const __rspack_esm_ids = [991618]
export const __webpack_modules__ = {
  GRQZ(e, a) {
    a.A = {
      scope: "scope-QdG_CW",
      responsivePair: "responsivePair-TDsTdz",
      pair: "pair-cSWch_",
      dividedPair: "dividedPair-oB1Zau",
      column: "column-ULCLtz",
      intro: "intro-WhNnM5",
      sharedPreamble: "sharedPreamble-zuYCL3",
      midResponseSlot: "midResponseSlot-b4TJpk",
    }
  },
  xPkd(e, a, s) {
    s.d(a, {
      Ob: () => L,
      EI: () => X,
      AR: () => p,
      Mi: () => A,
      Mq: () => z,
      KG: () => P,
      cK: () => R,
      BK: () => O,
      x9: () => I,
      Ue: () => c,
      HV: () => h,
      LP: () => u,
      Rn: () => q,
      dy: () => f,
      eN: () => k,
      _b: () => Q,
    })
    var d,
      n = s("alUj"),
      o = s("niyd"),
      i = s("Uokk"),
      l = s("Xxci"),
      t = "_e893ba624652f34",
      r = "_b8b8d5aeb2b9107"
    let c = (e) => {
        let a,
          s,
          d,
          c,
          h,
          u,
          m = (0, o.c)(18),
          { aboutAdContent: x, adsContent: p, personalizationUnavailable: f, onLearnMoreClick: g, primitives: j } = e,
          v = void 0 !== f && f,
          { Favicon: A, FormattedText: M, Link: y } = j
        m[0] !== x?.advertiser_brands || m[1] !== p
          ? ((a =
              x?.advertiser_brands ??
              (function (e) {
                switch (e.type) {
                  case "single_advertiser_ad_unit":
                    return [e.advertiser_brand]
                  case "multi_advertiser_ad_unit":
                    return e.ads.map((e) => e.advertiser_brand)
                }
              })(p)),
            (m[0] = x?.advertiser_brands),
            (m[1] = p),
            (m[2] = a))
          : (a = m[2])
        let k = a
        return (
          m[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, n.jsx)(i.A, { id: "bazaar.about.advertiserHeader", defaultMessage: "Sponsored by" })),
              (m[3] = s))
            : (s = m[3]),
          m[4] !== A || m[5] !== k
            ? ((d = k?.map((e) =>
                (0, n.jsx)(
                  "div",
                  {
                    className: "_ffc586a83b37b16",
                    children: (0, n.jsxs)("div", {
                      className: "_ffd86c82fb7536a",
                      children: [
                        (0, n.jsx)(A, { brand: e, className: "_88858aed9188ad6" }, e.favicon_url ?? e.url),
                        (0, n.jsxs)("div", {
                          className: "_e174dddb9e67cb6",
                          children: [
                            (0, n.jsx)("span", { className: "_db82b59eec3e991", children: e.name }),
                            (0, n.jsx)("span", {
                              children: (function (e) {
                                try {
                                  return new URL(e).host
                                } catch {
                                  return null
                                }
                              })(e.url),
                            }),
                          ],
                        }),
                      ],
                    }),
                  },
                  e.name,
                ),
              )),
              (m[4] = A),
              (m[5] = k),
              (m[6] = d))
            : (d = m[6]),
          m[7] !== d
            ? ((c = (0, n.jsx)(b, {
                title: s,
                children: (0, n.jsx)("div", { className: "_dffc5a5ef4cc3da", children: d }),
              })),
              (m[7] = d),
              (m[8] = c))
            : (c = m[8]),
          m[9] !== M || m[10] !== y || m[11] !== x?.sections || m[12] !== g || m[13] !== v
            ? ((h = v
                ? (0, n.jsx)(_, { onLearnMoreClick: g, Link: y })
                : (x?.sections?.map((e, a) =>
                    (0, n.jsx)(
                      b,
                      {
                        title: e.title,
                        children: (0, n.jsx)(M, { className: t, useSafeUrls: !1, children: e.body_markdown }),
                      },
                      a,
                    ),
                  ) ??
                  (0, n.jsxs)(n.Fragment, {
                    children: [
                      (0, n.jsx)(b, {
                        title: (0, n.jsx)(i.A, { id: "IlBCX1", defaultMessage: "Why you\u2019re seeing this ad" }),
                        children: (0, n.jsx)(i.A, {
                          id: "chatgpt.ads.transparency_modal.why_section.body",
                          defaultMessage:
                            "This ad may be matched to broad topics from this chat or your past chats. <link>Learn more</link>",
                          values: { link: (e) => (0, n.jsx)(y, { to: l.Y, className: r, onClick: g, children: e }) },
                        }),
                      }),
                      (0, n.jsx)(b, {
                        title: (0, n.jsx)(i.A, { id: "nHpm20", defaultMessage: "What\u2019s shared with advertisers" }),
                        children: (0, n.jsx)(i.A, {
                          id: "DGYIUo",
                          defaultMessage:
                            "Advertisers only receive broad, non-identifying stats about how their ad performed \u2014 like total views or clicks.",
                        }),
                      }),
                      (0, n.jsx)(b, {
                        title: (0, n.jsx)(i.A, { id: "6NU2yL", defaultMessage: "Your data is kept private" }),
                        children: (0, n.jsx)(i.A, {
                          id: "PNdAH6",
                          defaultMessage: "Your chats and personal information aren\u2019t shared with advertisers.",
                        }),
                      }),
                    ],
                  }))),
              (m[9] = M),
              (m[10] = y),
              (m[11] = x?.sections),
              (m[12] = g),
              (m[13] = v),
              (m[14] = h))
            : (h = m[14]),
          m[15] !== c || m[16] !== h
            ? ((u = (0, n.jsxs)("div", { className: "_b64a561d0db507e", children: [c, h] })),
              (m[15] = c),
              (m[16] = h),
              (m[17] = u))
            : (u = m[17]),
          u
        )
      },
      _ = (e) => {
        let a,
          s,
          d,
          t,
          c,
          _ = (0, o.c)(8),
          { onLearnMoreClick: h, Link: u } = e
        return (
          _[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, n.jsx)(i.A, {
                id: "bazaar.aboutAd.personalizationUnavailable.why.title",
                defaultMessage: "Why you\u2019re seeing this ad",
              })),
              (_[0] = a))
            : (a = _[0]),
          _[1] !== u || _[2] !== h
            ? ((s = (0, n.jsx)(b, {
                title: a,
                children: (0, n.jsx)(i.A, {
                  id: "bazaar.aboutAd.personalizationUnavailable.why.body",
                  defaultMessage:
                    "This ad matched the limited data that\u2019s used to deliver you ads, like general location, context, and device type. <link>Learn more</link>",
                  values: { link: (e) => (0, n.jsx)(u, { to: l.Y, className: r, onClick: h, children: e }) },
                }),
              })),
              (_[1] = u),
              (_[2] = h),
              (_[3] = s))
            : (s = _[3]),
          _[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((d = (0, n.jsx)(b, {
                title: (0, n.jsx)(i.A, {
                  id: "bazaar.aboutAd.personalizationUnavailable.shared.title",
                  defaultMessage: "What\u2019s shared with advertisers",
                }),
                children: (0, n.jsx)(i.A, {
                  id: "bazaar.aboutAd.personalizationUnavailable.shared.body",
                  defaultMessage:
                    "Advertisers only receive broad, non-identifying stats about how their ad performed \u2014 like total views or clicks.",
                }),
              })),
              (_[4] = d))
            : (d = _[4]),
          _[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, n.jsx)(b, {
                title: (0, n.jsx)(i.A, {
                  id: "bazaar.aboutAd.personalizationUnavailable.private.title",
                  defaultMessage: "Your data is kept private",
                }),
                children: (0, n.jsx)(i.A, {
                  id: "bazaar.aboutAd.personalizationUnavailable.private.body",
                  defaultMessage: "Your chats and personal information aren\u2019t shared with advertisers.",
                }),
              })),
              (_[5] = t))
            : (t = _[5]),
          _[6] !== s ? ((c = (0, n.jsxs)(n.Fragment, { children: [s, d, t] })), (_[6] = s), (_[7] = c)) : (c = _[7]),
          c
        )
      },
      b = (e) => {
        let a,
          s,
          d,
          i = (0, o.c)(7),
          { title: l, children: r } = e
        return (
          i[0] !== l
            ? ((a = (0, n.jsx)("h3", { className: "_1d649e01133b2c5", children: l })), (i[0] = l), (i[1] = a))
            : (a = i[1]),
          i[2] !== r ? ((s = (0, n.jsx)("div", { className: t, children: r })), (i[2] = r), (i[3] = s)) : (s = i[3]),
          i[4] !== a || i[5] !== s
            ? ((d = (0, n.jsxs)("div", { className: "_5a55d677a06196a", children: [a, s] })),
              (i[4] = a),
              (i[5] = s),
              (i[6] = d))
            : (d = i[6]),
          d
        )
      },
      h = (e) => {
        let a,
          s,
          d = (0, o.c)(5),
          { personalizationUnavailable: l, title: t } = e
        return (
          d[0] !== l || d[1] !== t
            ? ((a = l
                ? (0, n.jsx)(i.A, {
                    id: "bazaar.aboutAd.personalizationUnavailable.title",
                    defaultMessage: "About this ad",
                  })
                : (t ?? (0, n.jsx)(i.A, { id: "I9R7dd", defaultMessage: "About this ad" }))),
              (d[0] = l),
              (d[1] = t),
              (d[2] = a))
            : (a = d[2]),
          d[3] !== a
            ? ((s = (0, n.jsx)("span", { className: "_b96b9f398491d5b", children: a })), (d[3] = a), (d[4] = s))
            : (s = d[4]),
          s
        )
      },
      u = () => {
        let e,
          a = (0, o.c)(1)
        return (
          a[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(i.A, { id: "zPgVnK", defaultMessage: "Go ad-free" })), (a[0] = e))
            : (e = a[0]),
          e
        )
      }
    var m = s("on57"),
      x = s("AApV")
    let p = (e) => {
      let a,
        s,
        d,
        i,
        l,
        t,
        r = (0, o.c)(18),
        { formId: c, feedbackText: _, onFeedbackTextChange: b, onSubmit: h, label: u } = e,
        p = (0, x.useId)()
      r[0] !== _ ? ((a = _.trim()), (r[0] = _), (r[1] = a)) : (a = r[1])
      let f = a,
        g = 0 === f.length
      return (
        r[2] !== g || r[3] !== h || r[4] !== f
          ? ((s = (e) => {
              ;(e.preventDefault(), g || h(f))
            }),
            (r[2] = g),
            (r[3] = h),
            (r[4] = f),
            (r[5] = s))
          : (s = r[5]),
        r[6] !== b ? ((d = (e) => b(e.target.value)), (r[6] = b), (r[7] = d)) : (d = r[7]),
        r[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, m.A)("_cadc02c706f30bc", "_c28c7d1666e8220")), (r[8] = i))
          : (i = r[8]),
        r[9] !== _ || r[10] !== u || r[11] !== d || r[12] !== p
          ? ((l = (0, n.jsx)("textarea", {
              id: p,
              "aria-label": u,
              name: p,
              rows: 5,
              value: _,
              onChange: d,
              className: i,
            })),
            (r[9] = _),
            (r[10] = u),
            (r[11] = d),
            (r[12] = p),
            (r[13] = l))
          : (l = r[13]),
        r[14] !== c || r[15] !== s || r[16] !== l
          ? ((t = (0, n.jsx)("form", { id: c, className: "_dce31a218228200", onSubmit: s, children: l })),
            (r[14] = c),
            (r[15] = s),
            (r[16] = l),
            (r[17] = t))
          : (t = r[17]),
        t
      )
    }
    function f(e) {
      return {
        title: e.formatMessage({ id: "bazaar.customFeedbackModal.title", defaultMessage: "Share feedback on this ad" }),
        sendLabel: e.formatMessage({ id: "bazaar.customFeedbackModal.send", defaultMessage: "Send" }),
      }
    }
    var g = s("VsZQ"),
      j = "_9a62ca62cfbfa11",
      v = "_f7946e97825b8cf"
    let A = (e) => {
      let a,
        s,
        d,
        l,
        t,
        r,
        c,
        _,
        b,
        h = (0, o.c)(43),
        {
          feedbackType: u,
          data: m,
          isPending: x,
          viewState: p,
          selectedOptionId: f,
          complete: A,
          onUndo: y,
          onClickOption: k,
          onSomethingElseClick: z,
          onReportClick: N,
          submitImmediately: w,
          undoEnabled: S,
          shouldShowGoAdFreeUpsell: P,
          onUpsellClick: T,
          disableGoAdFreeButton: C,
          goAdFreeDisabledTooltip: R,
          primitives: L,
        } = e,
        I = (0, g.A)(),
        { Button: Y, CloseButton: D, Tooltip: E, Box: O } = L
      ;(h[0] !== T ? ((a = () => T?.()), (h[0] = T), (h[1] = a)) : (a = h[1]),
        h[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, n.jsx)(i.A, { id: "bazaar.feedback.upgrade", defaultMessage: "Go ad-free" })), (h[2] = s))
          : (s = h[2]),
        h[3] !== Y || h[4] !== C || h[5] !== a
          ? ((d = (0, n.jsx)(Y, { disabled: C, onClick: a, children: s })),
            (h[3] = Y),
            (h[4] = C),
            (h[5] = a),
            (h[6] = d))
          : (d = h[6]))
      let U = d
      if ("completed" === p) return null
      if ("confirm-submit" === p) {
        let e, a
        return (
          h[7] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(i.A, { id: "Ojct+h", defaultMessage: "Thanks for your feedback" })), (h[7] = e))
            : (e = h[7]),
          h[8] !== D || h[9] !== A
            ? ((a = (0, n.jsxs)("div", {
                className: "_b43ee6f08edb2e8",
                role: "status",
                "aria-live": "polite",
                children: [e, (0, n.jsx)(D, { onClick: A, className: "_7787e3559c292a1" })],
              })),
              (h[8] = D),
              (h[9] = A),
              (h[10] = a))
            : (a = h[10]),
          a
        )
      }
      h[11] !== u || h[12] !== I
        ? ((l =
            "ads-hidden" === u
              ? I.formatMessage({ id: "bazaar.feedback.inline.title.hidden", defaultMessage: "Ad hidden" })
              : "ads-not-interested" === u
                ? I.formatMessage({
                    id: "bazaar.feedback.inline.title.not_interested",
                    defaultMessage: "Not interested",
                  })
                : I.formatMessage({ id: "bazaar.feedback.inline.title.reported", defaultMessage: "Ad reported" })),
          (h[11] = u),
          (h[12] = I),
          (h[13] = l))
        : (l = h[13])
      let G = l
      return (
        h[14] !== G
          ? ((t = (0, n.jsx)("h3", { className: "_114b40b5c095119", children: G })), (h[14] = G), (h[15] = t))
          : (t = h[15]),
        h[16] !== D || h[17] !== A || h[18] !== I || h[19] !== y || h[20] !== S
          ? ((r = S
              ? (0, n.jsx)("button", {
                  type: "button",
                  className: "_2c362acfd55ebe3",
                  onClick: () => {
                    ;(A(), y?.())
                  },
                  children: (0, n.jsx)(i.A, { id: "bazaar.feedback.undo", defaultMessage: "Undo" }),
                })
              : (0, n.jsx)(D, {
                  onClick: A,
                  "aria-label": I.formatMessage({ id: "Ai4CeH", defaultMessage: "Close without feedback" }),
                  className: "_68f2df8744a4562",
                })),
            (h[16] = D),
            (h[17] = A),
            (h[18] = I),
            (h[19] = y),
            (h[20] = S),
            (h[21] = r))
          : (r = h[21]),
        h[22] !== t || h[23] !== r
          ? ((c = (0, n.jsxs)("div", { className: "_71463a80b467dae", children: [t, r] })),
            (h[22] = t),
            (h[23] = r),
            (h[24] = c))
          : (c = h[24]),
        h[25] !== E ||
        h[26] !== m ||
        h[27] !== u ||
        h[28] !== R ||
        h[29] !== I ||
        h[30] !== x ||
        h[31] !== k ||
        h[32] !== N ||
        h[33] !== z ||
        h[34] !== f ||
        h[35] !== P ||
        h[36] !== w ||
        h[37] !== U
          ? ((_ = x
              ? (0, n.jsxs)("div", {
                  className: "_d4f5728550652c5 group skeleton",
                  children: [
                    (0, n.jsx)("p", {
                      className: j,
                      children: (0, n.jsx)("div", { className: "_832e789087c63c5 skeleton-child", "aria-hidden": !0 }),
                    }),
                    (0, n.jsx)("div", { className: "_002020b9bff2bbb", children: Array.from({ length: 3 }).map(M) }),
                  ],
                })
              : m
                ? (0, n.jsxs)(n.Fragment, {
                    children: [
                      m.preamble && (0, n.jsx)("p", { className: j, children: m.preamble }),
                      (0, n.jsxs)("div", {
                        className: "_20cb43551adacb2",
                        role: w ? "group" : "radiogroup",
                        "aria-label": I.formatMessage({ id: "1r6MDU", defaultMessage: "Options" }),
                        children: [
                          m.options.map((e) =>
                            (0, n.jsx)(
                              "button",
                              {
                                type: "button",
                                role: w ? void 0 : "radio",
                                "aria-checked": w ? void 0 : e.id === f,
                                className: "_24b06097a8c6a21",
                                onClick: () => k(e.id),
                                children: e.text,
                              },
                              e.id,
                            ),
                          ),
                          w || "ads-hidden" !== u
                            ? null
                            : (0, n.jsx)("button", {
                                type: "button",
                                className: v,
                                onClick: N,
                                children: (0, n.jsx)(i.A, {
                                  id: "bazaar.ad.action.report",
                                  defaultMessage: "Report this ad",
                                }),
                              }),
                          (0, n.jsx)("button", {
                            type: "button",
                            className: v,
                            onClick: z,
                            children: (0, n.jsx)(i.A, { id: "bazaar.ad.action.other", defaultMessage: "Other" }),
                          }),
                        ],
                      }),
                      (0, n.jsx)("p", {
                        className: "_930f9a4671a3586",
                        children: (0, n.jsx)(i.A, {
                          id: "kLUR1M",
                          defaultMessage:
                            "Feedback will be used to improve the ads experience and help make ads more relevant to you.",
                        }),
                      }),
                      !w && P
                        ? (0, n.jsx)("div", {
                            children: R
                              ? (0, n.jsx)(E, { label: R, wide: !0, labelTextAlign: "left", children: U })
                              : U,
                          })
                        : null,
                    ],
                  })
                : (0, n.jsx)("p", {
                    className: "_e342885707e45f8",
                    children: (0, n.jsx)(i.A, {
                      id: "bazaar.feedback.inline.unavailable",
                      defaultMessage: "Feedback options aren't available right now.",
                    }),
                  })),
            (h[25] = E),
            (h[26] = m),
            (h[27] = u),
            (h[28] = R),
            (h[29] = I),
            (h[30] = x),
            (h[31] = k),
            (h[32] = N),
            (h[33] = z),
            (h[34] = f),
            (h[35] = P),
            (h[36] = w),
            (h[37] = U),
            (h[38] = _))
          : (_ = h[38]),
        h[39] !== O || h[40] !== c || h[41] !== _
          ? ((b = (0, n.jsxs)(O, {
              role: "status",
              "aria-live": "polite",
              className: "_ba95ebb1eaf24ac",
              children: [c, _],
            })),
            (h[39] = O),
            (h[40] = c),
            (h[41] = _),
            (h[42] = b))
          : (b = h[42]),
        b
      )
    }
    function M(e, a) {
      return (0, n.jsx)("div", { className: "_60aa44ff46cecd9 skeleton-child", "aria-hidden": !0 }, a)
    }
    var y = "_6cc24083b78988c"
    function k(e, a, s) {
      let d = "ads-hidden" === a,
        n = "ads-not-interested" === a,
        o = d
          ? e.formatMessage({ id: "bazaar.hideFeedbackModal.title", defaultMessage: "Ad hidden" })
          : n
            ? e.formatMessage({ id: "bazaar.notInterestedFeedbackModal.title", defaultMessage: "Not interested" })
            : e.formatMessage({ id: "bazaar.reportFeedbackModal.title", defaultMessage: "Ad reported" }),
        i = d
          ? e.formatMessage({
              id: "bazaar.hideFeedbackModal.description",
              defaultMessage: "You'll see fewer ads like this. Please tell us why you hid this ad.",
            })
          : n
            ? e.formatMessage({
                id: "bazaar.notInterestedFeedbackModal.description",
                defaultMessage: "We\u2019ll show you fewer ads like this.",
              })
            : e.formatMessage({
                id: "bazaar.reportFeedbackModal.description",
                defaultMessage: "Thanks. Your report helps us improve ads.",
              })
      return {
        title: o,
        description: i,
        prompt:
          d || n
            ? e.formatMessage({
                id: "bazaar.ad.feedback.question.fewer_ads",
                defaultMessage: "Why do you want to see fewer ads like this?",
              })
            : e.formatMessage({
                id: "bazaar.ad.feedback.question.report",
                defaultMessage: "What\u2019s wrong with this ad?",
              }),
        primaryButtonTitle: s
          ? e.formatMessage({ id: "bazaar.feedbackModal.button.undo", defaultMessage: "Undo" })
          : e.formatMessage({ id: "bazaar.hideFeedbackModal.button.done", defaultMessage: "Done" }),
      }
    }
    function z(e) {
      let a,
        s,
        d,
        l,
        t,
        r,
        c = (0, o.c)(23),
        {
          data: _,
          isPending: b,
          feedbackType: h,
          undoEnabled: u,
          onClickOption: m,
          onSomethingElseClick: x,
          onReport: p,
        } = e,
        f = (0, g.A)()
      c[0] !== h || c[1] !== f || c[2] !== u
        ? ((a = k(f, h, u)), (c[0] = h), (c[1] = f), (c[2] = u), (c[3] = a))
        : (a = c[3])
      let { description: j, prompt: v } = a,
        A = "ads-hidden" === h
      return (
        c[4] !== j
          ? ((s = (0, n.jsx)("p", { className: "_02200e382defda2", children: j })), (c[4] = j), (c[5] = s))
          : (s = c[5]),
        c[6] !== v
          ? ((d = (0, n.jsx)("h3", { className: "_c43c094aec90dd8", children: v })), (c[6] = v), (c[7] = d))
          : (d = c[7]),
        c[8] !== _ ||
        c[9] !== f ||
        c[10] !== A ||
        c[11] !== b ||
        c[12] !== m ||
        c[13] !== p ||
        c[14] !== x ||
        c[15] !== u
          ? ((l = b
              ? (0, n.jsxs)("div", {
                  className: "_c20f2186cb58316 group skeleton",
                  children: [
                    (0, n.jsx)("div", { className: "_5199eaeecde593a skeleton-child", "aria-hidden": !0 }),
                    (0, n.jsx)("div", { className: "_61175cd6bd2d266", children: Array.from({ length: 3 }).map(N) }),
                  ],
                })
              : _
                ? (0, n.jsxs)("div", {
                    className: "_2df7dc8e6633cf9",
                    role: "group",
                    "aria-label": f.formatMessage({
                      id: "bazaar.hideFeedbackModal.feedback.options.label",
                      defaultMessage: "Ad feedback options",
                    }),
                    children: [
                      _.options.map((e) =>
                        (0, n.jsx)(
                          "button",
                          { type: "button", className: y, onClick: () => m(e.id), children: e.text },
                          e.id,
                        ),
                      ),
                      (0, n.jsx)("button", {
                        type: "button",
                        className: y,
                        onClick: x,
                        children: (0, n.jsx)(i.A, { id: "bazaar.ad.action.other", defaultMessage: "Other" }),
                      }),
                      !u && A
                        ? (0, n.jsx)("button", {
                            type: "button",
                            className: y,
                            onClick: p,
                            children: (0, n.jsx)(i.A, {
                              id: "bazaar.ad.action.report",
                              defaultMessage: "Report this ad",
                            }),
                          })
                        : null,
                    ],
                  })
                : (0, n.jsx)("p", {
                    className: "_e5a75a692767a5c",
                    children: (0, n.jsx)(i.A, {
                      id: "bazaar.hideFeedbackModal.feedback.unavailable",
                      defaultMessage: "Feedback options aren't available right now.",
                    }),
                  })),
            (c[8] = _),
            (c[9] = f),
            (c[10] = A),
            (c[11] = b),
            (c[12] = m),
            (c[13] = p),
            (c[14] = x),
            (c[15] = u),
            (c[16] = l))
          : (l = c[16]),
        c[17] !== d || c[18] !== l
          ? ((t = (0, n.jsxs)("div", { className: "_3ef7e4f2e88f3e2", children: [d, l] })),
            (c[17] = d),
            (c[18] = l),
            (c[19] = t))
          : (t = c[19]),
        c[20] !== s || c[21] !== t
          ? ((r = (0, n.jsxs)("div", { className: "_c84b2ae87f49ff4", children: [s, t] })),
            (c[20] = s),
            (c[21] = t),
            (c[22] = r))
          : (r = c[22]),
        r
      )
    }
    function N(e, a) {
      return (0, n.jsx)("div", { className: "_b8fa7c2b5984372 skeleton-child", "aria-hidden": !0 }, a)
    }
    var w = "_e802d91da47c909",
      S = "_6944db4c3e1cd7a"
    let P = (e) => {
      let a,
        s,
        d,
        l,
        t = (0, o.c)(13),
        {
          personalizationUnavailable: r,
          impressionRef: c,
          onIntent: _,
          onClick: b,
          IntentTrigger: h,
          ChevronRightSmIcon: u,
        } = e,
        m = void 0 !== r && r
      return (
        t[0] !== u || t[1] !== m
          ? ((a = m
              ? (0, n.jsx)(i.A, {
                  id: "bazaar.ad.onboarding.label.personalizationUnavailable",
                  defaultMessage:
                    "Ads do not influence the answers you get from ChatGPT. Your chats stay private. <link>Learn about ads</link>",
                  values: {
                    link: (e) => (0, n.jsxs)("span", { className: w, children: [e, (0, n.jsx)(u, { className: S })] }),
                  },
                })
              : (0, n.jsx)(i.A, {
                  id: "bazaar.ad.onboarding.label",
                  defaultMessage:
                    "Ads do not influence the answers you get from ChatGPT. Your chats stay private. <link>Learn about ads and personalization</link>",
                  values: {
                    link: (e) => (0, n.jsxs)("span", { className: w, children: [e, (0, n.jsx)(u, { className: S })] }),
                  },
                })),
            (t[0] = u),
            (t[1] = m),
            (t[2] = a))
          : (a = t[2]),
        t[3] !== b || t[4] !== a
          ? ((s = (0, n.jsx)("button", { className: "_25dd8ffbf72553d group", onClick: b, children: a })),
            (t[3] = b),
            (t[4] = a),
            (t[5] = s))
          : (s = t[5]),
        t[6] !== h || t[7] !== _ || t[8] !== s
          ? ((d = (0, n.jsx)(h, { onIntent: _, children: s })), (t[6] = h), (t[7] = _), (t[8] = s), (t[9] = d))
          : (d = t[9]),
        t[10] !== c || t[11] !== d
          ? ((l = (0, n.jsx)("div", { ref: c, className: "_cc6f21b5073d2f0", children: d })),
            (t[10] = c),
            (t[11] = d),
            (t[12] = l))
          : (l = t[12]),
        l
      )
    }
    var T = "_c61c54682e05e07",
      C = "_6e2f7ab28c64377"
    let R =
        (((d = {})[(d.ANSWERS_TRUST = 0)] = "ANSWERS_TRUST"),
        (d[(d.DATA_PRIVATE = 1)] = "DATA_PRIVATE"),
        (d[(d.PRIVATELY_PERSONALIZED = 2)] = "PRIVATELY_PERSONALIZED"),
        (d[(d.TRANSPARENCY_CONTROL = 3)] = "TRANSPARENCY_CONTROL"),
        d),
      L = [R.ANSWERS_TRUST, R.DATA_PRIVATE, R.PRIVATELY_PERSONALIZED, R.TRANSPARENCY_CONTROL],
      I = (e) => {
        let a,
          s,
          d,
          t,
          r,
          c,
          _,
          b,
          h,
          u,
          m,
          x,
          p,
          f,
          g,
          j,
          v,
          A,
          M,
          y,
          k,
          z,
          N,
          w,
          S,
          P,
          L,
          I,
          O,
          U,
          G,
          F,
          W,
          K,
          V = (0, o.c)(89),
          {
            activeIndex: Z,
            onboardingImages: B,
            isPersonalizationUnavailable: H,
            shouldShowGoAdFreeUpsell: X,
            goAdFreeUrl: Q,
            onSettingsClick: J,
            onUpsellClick: q,
            onLearnMoreClick: $,
            onClose: ee,
            onSelect: ea,
            icons: es,
            CloseButton: ed,
            Link: en,
          } = e,
          {
            arrowUpCircle: eo,
            chat: ei,
            clock: el,
            cross: et,
            eyeOff: er,
            info: ec,
            laptop: e_,
            mapPin: eb,
            thumbMixed: eh,
            trash: eu,
          } = es
        ;(V[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, n.jsx)(i.A, { id: "u7QO7k", defaultMessage: "Answers you can trust" })),
            (s = (0, n.jsx)(i.A, {
              id: "GeyWOx",
              defaultMessage:
                "We don\u2019t let advertisers influence what ChatGPT says. When we do show ads, they\u2019re always separate and labeled.",
            })),
            (V[0] = a),
            (V[1] = s))
          : ((a = V[0]), (s = V[1])),
          V[2] !== B.trust
            ? ((d = (0, n.jsx)(Y, { headerImage: B.trust, title: a, description: s }, R.ANSWERS_TRUST)),
              (V[2] = B.trust),
              (V[3] = d))
            : (d = V[3]),
          V[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, n.jsx)(i.A, { id: "jX41Yh", defaultMessage: "Your data stays private" })),
              (r = (0, n.jsx)(i.A, {
                id: "AhTZRz",
                defaultMessage: "Advertisers never see your chats, history, memories, or personal details.",
              })),
              (V[4] = t),
              (V[5] = r))
            : ((t = V[4]), (r = V[5])),
          V[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((c = (0, n.jsx)(i.A, { id: "MKbfJd", defaultMessage: "Chats and history" })), (V[6] = c))
            : (c = V[6]),
          V[7] !== et
            ? ((_ = (0, n.jsx)(D, { className: T, icon: et, children: c })), (V[7] = et), (V[8] = _))
            : (_ = V[8]),
          V[9] === Symbol.for("react.memo_cache_sentinel")
            ? ((b = (0, n.jsx)(i.A, { id: "C4XnJ3", defaultMessage: "Memories" })), (V[9] = b))
            : (b = V[9]),
          V[10] !== et
            ? ((h = (0, n.jsx)(D, { className: T, icon: et, children: b })), (V[10] = et), (V[11] = h))
            : (h = V[11]),
          V[12] === Symbol.for("react.memo_cache_sentinel")
            ? ((u = (0, n.jsx)(i.A, {
                id: "bazaar.ad.onboarding.privacy.nameEmail",
                defaultMessage: "Name and email",
              })),
              (V[12] = u))
            : (u = V[12]),
          V[13] !== et
            ? ((m = (0, n.jsx)(D, { className: T, icon: et, children: u })), (V[13] = et), (V[14] = m))
            : (m = V[14]),
          V[15] === Symbol.for("react.memo_cache_sentinel")
            ? ((x = (0, n.jsx)(i.A, {
                id: "bazaar.ad.onboarding.privacy.locationIpAddress",
                defaultMessage: "Location and IP address",
              })),
              (V[15] = x))
            : (x = V[15]),
          V[16] !== et
            ? ((p = (0, n.jsx)(D, { className: T, icon: et, children: x })), (V[16] = et), (V[17] = p))
            : (p = V[17]),
          V[18] !== B.privacy || V[19] !== m || V[20] !== p || V[21] !== _ || V[22] !== h
            ? ((f = (0, n.jsxs)(
                Y,
                { headerImage: B.privacy, title: t, description: r, children: [_, h, m, p] },
                R.DATA_PRIVATE,
              )),
              (V[18] = B.privacy),
              (V[19] = m),
              (V[20] = p),
              (V[21] = _),
              (V[22] = h),
              (V[23] = f))
            : (f = V[23]),
          V[24] === Symbol.for("react.memo_cache_sentinel")
            ? ((g = (0, n.jsx)(i.A, { id: "wJexvp", defaultMessage: "What shapes the ads you see" })), (V[24] = g))
            : (g = V[24]),
          V[25] !== en || V[26] !== H || V[27] !== $ || V[28] !== J
            ? ((j = H
                ? (0, n.jsx)(i.A, {
                    id: "bazaar.ad.onboarding.personalizationUnavailable.description",
                    defaultMessage:
                      "You\u2019ll get ads based on limited data that stays only on ChatGPT. Personalized ads aren\u2019t available in your region yet. <link>Learn more</link>",
                    values: {
                      link: (e) =>
                        (0, n.jsx)(en, {
                          to: l.Y,
                          target: "_blank",
                          onClick: () => $?.(R.PRIVATELY_PERSONALIZED),
                          className: C,
                          children: e,
                        }),
                    },
                  })
                : (0, n.jsx)(i.A, {
                    id: "cvScNt",
                    defaultMessage:
                      "You\u2019ll get relevant ads using information that stays only on ChatGPT. Manage personalization anytime in <link>settings</link>.",
                    values: {
                      link: (e) =>
                        (0, n.jsx)("span", {
                          onClick: J,
                          onKeyDown: (e) => {
                            ;("Enter" === e.key || " " === e.key) && J?.()
                          },
                          className: C,
                          role: "link",
                          tabIndex: 0,
                          children: e,
                        }),
                    },
                  })),
              (V[25] = en),
              (V[26] = H),
              (V[27] = $),
              (V[28] = J),
              (V[29] = j))
            : (j = V[29]),
          V[30] !== ei || V[31] !== el || V[32] !== e_ || V[33] !== eb || V[34] !== eh || V[35] !== H
            ? ((v = H
                ? (0, n.jsxs)(n.Fragment, {
                    children: [
                      (0, n.jsx)(D, {
                        icon: ei,
                        children: (0, n.jsx)(i.A, {
                          id: "bazaar.ad.onboarding.personalizationUnavailable.currentChat",
                          defaultMessage: "The topic of your current chat",
                        }),
                      }),
                      (0, n.jsx)(D, {
                        icon: e_,
                        children: (0, n.jsx)(i.A, {
                          id: "bazaar.ad.onboarding.personalizationUnavailable.device",
                          defaultMessage: "Basic info about your device",
                        }),
                      }),
                      (0, n.jsx)(D, {
                        icon: eb,
                        children: (0, n.jsx)(i.A, {
                          id: "bazaar.ad.onboarding.personalizationUnavailable.location",
                          defaultMessage: "Your general location, if applicable",
                        }),
                      }),
                    ],
                  })
                : (0, n.jsxs)(n.Fragment, {
                    children: [
                      (0, n.jsx)(D, {
                        icon: ei,
                        children: (0, n.jsx)(i.A, { id: "vyUeZ8", defaultMessage: "What you\u2019re discussing now" }),
                      }),
                      (0, n.jsx)(D, {
                        icon: eh,
                        children: (0, n.jsx)(i.A, { id: "9X+Kmt", defaultMessage: "Ads you hide or engage with" }),
                      }),
                      (0, n.jsx)(D, {
                        icon: el,
                        children: (0, n.jsx)(i.A, { id: "S9D6CI", defaultMessage: "Your past chats and memory" }),
                      }),
                    ],
                  })),
              (V[30] = ei),
              (V[31] = el),
              (V[32] = e_),
              (V[33] = eb),
              (V[34] = eh),
              (V[35] = H),
              (V[36] = v))
            : (v = V[36]),
          V[37] !== B.personalization || V[38] !== j || V[39] !== v
            ? ((A = (0, n.jsx)(
                Y,
                { headerImage: B.personalization, title: g, description: j, children: v },
                R.PRIVATELY_PERSONALIZED,
              )),
              (V[37] = B.personalization),
              (V[38] = j),
              (V[39] = v),
              (V[40] = A))
            : (A = V[40]),
          V[41] === Symbol.for("react.memo_cache_sentinel")
            ? ((M = (0, n.jsx)(i.A, { id: "TZ5hXX", defaultMessage: "Transparency and control" })), (V[41] = M))
            : (M = V[41]),
          V[42] !== en || V[43] !== $
            ? ((y = (0, n.jsx)(i.A, {
                id: "QFJ7RI",
                defaultMessage:
                  "You\u2019re in control of the ads you see and how your data is used. <link>Learn more</link>",
                values: {
                  link: (e) =>
                    (0, n.jsx)(en, {
                      to: l.Y,
                      target: "_blank",
                      onClick: () => $?.(R.TRANSPARENCY_CONTROL),
                      className: C,
                      children: e,
                    }),
                },
              })),
              (V[42] = en),
              (V[43] = $),
              (V[44] = y))
            : (y = V[44]),
          V[45] === Symbol.for("react.memo_cache_sentinel")
            ? ((k = (0, n.jsx)(i.A, { id: "YDoeRV", defaultMessage: "Hide ads you\u2019re not interested in" })),
              (V[45] = k))
            : (k = V[45]),
          V[46] !== er ? ((z = (0, n.jsx)(D, { icon: er, children: k })), (V[46] = er), (V[47] = z)) : (z = V[47]),
          V[48] === Symbol.for("react.memo_cache_sentinel")
            ? ((N = (0, n.jsx)(i.A, { id: "PLNAzK", defaultMessage: "See why an ad was shown to you" })), (V[48] = N))
            : (N = V[48]),
          V[49] !== ec ? ((w = (0, n.jsx)(D, { icon: ec, children: N })), (V[49] = ec), (V[50] = w)) : (w = V[50]),
          V[51] === Symbol.for("react.memo_cache_sentinel")
            ? ((S = (0, n.jsx)(i.A, { id: "lOimhT", defaultMessage: "Delete your ad data anytime" })), (V[51] = S))
            : (S = V[51]),
          V[52] !== eu ? ((P = (0, n.jsx)(D, { icon: eu, children: S })), (V[52] = eu), (V[53] = P)) : (P = V[53]),
          V[54] !== en || V[55] !== Q || V[56] !== H || V[57] !== q || V[58] !== X
            ? ((L = H
                ? (0, n.jsx)(i.A, {
                    id: "bazaar.ad.onboarding.personalizationUnavailable.transparency.goAdFree",
                    defaultMessage: "Go <link>ad-free</link>",
                    values: { link: (e) => (0, n.jsx)(en, { to: Q, target: "_blank", className: C, children: e }) },
                  })
                : (0, n.jsx)(i.A, {
                    id: "zaMBO4",
                    defaultMessage: "Go ad-free with <link>ChatGPT Plus</link>",
                    values: {
                      link: (e) =>
                        X
                          ? (0, n.jsx)("span", {
                              onClick: q,
                              onKeyDown: (e) => {
                                ;("Enter" === e.key || " " === e.key) && q?.()
                              },
                              className: C,
                              role: "link",
                              tabIndex: 0,
                              children: e,
                            })
                          : (0, n.jsx)(n.Fragment, { children: e }),
                    },
                  })),
              (V[54] = en),
              (V[55] = Q),
              (V[56] = H),
              (V[57] = q),
              (V[58] = X),
              (V[59] = L))
            : (L = V[59]),
          V[60] !== eo || V[61] !== L
            ? ((I = (0, n.jsx)(D, { icon: eo, children: L })), (V[60] = eo), (V[61] = L), (V[62] = I))
            : (I = V[62]),
          V[63] !== B.transparency || V[64] !== y || V[65] !== z || V[66] !== w || V[67] !== P || V[68] !== I
            ? ((O = (0, n.jsxs)(
                Y,
                { headerImage: B.transparency, title: M, description: y, children: [z, w, P, I] },
                R.TRANSPARENCY_CONTROL,
              )),
              (V[63] = B.transparency),
              (V[64] = y),
              (V[65] = z),
              (V[66] = w),
              (V[67] = P),
              (V[68] = I),
              (V[69] = O))
            : (O = V[69]),
          V[70] !== f || V[71] !== A || V[72] !== O || V[73] !== d
            ? ((U = [d, f, A, O]), (V[70] = f), (V[71] = A), (V[72] = O), (V[73] = d), (V[74] = U))
            : (U = V[74]))
        let em = U
        return (
          V[75] !== ed || V[76] !== ee
            ? ((G = (0, n.jsx)(ed, { className: "_2ce765ca1910807", onClick: ee })),
              (V[75] = ed),
              (V[76] = ee),
              (V[77] = G))
            : (G = V[77]),
          V[78] !== Z || V[79] !== em
            ? ((F = em.map((e, a) => (0, n.jsx)("div", { hidden: Z !== a, children: e }, a))),
              (V[78] = Z),
              (V[79] = em),
              (V[80] = F))
            : (F = V[80]),
          V[81] !== Z || V[82] !== ea || V[83] !== em.length
            ? ((W = (0, n.jsx)(E, { count: em.length, activeIndex: Z, onSelect: ea })),
              (V[81] = Z),
              (V[82] = ea),
              (V[83] = em.length),
              (V[84] = W))
            : (W = V[84]),
          V[85] !== G || V[86] !== F || V[87] !== W
            ? ((K = (0, n.jsxs)(n.Fragment, { children: [G, F, W] })),
              (V[85] = G),
              (V[86] = F),
              (V[87] = W),
              (V[88] = K))
            : (K = V[88]),
          K
        )
      }
    function Y(e) {
      let a,
        s,
        d,
        i,
        l,
        t,
        r,
        c = (0, o.c)(17),
        { headerImage: _, title: b, description: h, children: u } = e
      return (
        c[0] !== _
          ? ((a = (0, n.jsx)("div", {
              className: "_ca071c8227c87ce",
              children: (0, n.jsx)("img", { src: _, className: "_cfdbaa82746a6e0", alt: "" }),
            })),
            (c[0] = _),
            (c[1] = a))
          : (a = c[1]),
        c[2] !== b
          ? ((s = (0, n.jsx)("h3", { className: "_87063716e52ffff", children: b })), (c[2] = b), (c[3] = s))
          : (s = c[3]),
        c[4] !== h
          ? ((d = h && (0, n.jsx)("p", { className: "_ec42403cc55a961", children: h })), (c[4] = h), (c[5] = d))
          : (d = c[5]),
        c[6] !== s || c[7] !== d
          ? ((i = (0, n.jsxs)("div", { className: "_55fa701bf0b005d", children: [s, d] })),
            (c[6] = s),
            (c[7] = d),
            (c[8] = i))
          : (i = c[8]),
        c[9] !== u
          ? ((l = u && (0, n.jsx)("ul", { className: "_6cd6bc2f7b98986", children: u })), (c[9] = u), (c[10] = l))
          : (l = c[10]),
        c[11] !== i || c[12] !== l
          ? ((t = (0, n.jsxs)("div", { className: "_b118f297f9c4ad6", children: [i, l] })),
            (c[11] = i),
            (c[12] = l),
            (c[13] = t))
          : (t = c[13]),
        c[14] !== a || c[15] !== t
          ? ((r = (0, n.jsxs)("div", { className: "_89e75ad7f73815f", children: [a, t] })),
            (c[14] = a),
            (c[15] = t),
            (c[16] = r))
          : (r = c[16]),
        r
      )
    }
    function D(e) {
      let a,
        s,
        d,
        i = (0, o.c)(8),
        { icon: l, className: t, children: r } = e
      return (
        i[0] !== t ? ((a = (0, m.A)("_93718a3837fce0a", t)), (i[0] = t), (i[1] = a)) : (a = i[1]),
        i[2] !== l ? ((s = (0, n.jsx)(l, { className: "_44802c387e1ecec" })), (i[2] = l), (i[3] = s)) : (s = i[3]),
        i[4] !== r || i[5] !== a || i[6] !== s
          ? ((d = (0, n.jsxs)("li", { className: a, children: [s, r] })),
            (i[4] = r),
            (i[5] = a),
            (i[6] = s),
            (i[7] = d))
          : (d = i[7]),
        d
      )
    }
    let E = (e) => {
        let a,
          s,
          d = (0, o.c)(7),
          { count: i, activeIndex: l, onSelect: t } = e,
          r = (0, g.A)()
        return (
          d[0] !== i ? ((a = Array.from({ length: i })), (d[0] = i), (d[1] = a)) : (a = d[1]),
          d[2] !== l || d[3] !== r || d[4] !== t || d[5] !== a
            ? ((s = (0, n.jsx)("div", {
                className: "_ab44702a8223d2d",
                children: a.map((e, a) =>
                  (0, n.jsx)(
                    "button",
                    {
                      type: "button",
                      className: (0, m.A)("_139a15bd14f07e8", l === a ? "_56e2ffdc6f6de25" : "_46a639ff9e77e9b"),
                      "aria-label": r.formatMessage(
                        { id: "/WtnCk", defaultMessage: "Go to section {sectionIndex}" },
                        { sectionIndex: a + 1 },
                      ),
                      onClick: () => t(a),
                    },
                    a,
                  ),
                ),
              })),
              (d[2] = l),
              (d[3] = r),
              (d[4] = t),
              (d[5] = a),
              (d[6] = s))
            : (s = d[6]),
          s
        )
      },
      O = (e) => {
        let a,
          s = (0, o.c)(2),
          { isLastPage: d } = e
        return (
          s[0] !== d
            ? ((a = d
                ? (0, n.jsx)(i.A, { id: "XWZUuk", defaultMessage: "Done" })
                : (0, n.jsx)(i.A, { id: "K5S/6O", defaultMessage: "Next" })),
              (s[0] = d),
              (s[1] = a))
            : (a = s[1]),
          a
        )
      },
      U = (0, s("H5Qk").YK)({
        betterAdsTitle: {
          id: "bazaar.consentModal.variants.betterAdsTitle",
          defaultMessage: "Get better ads in ChatGPT",
        },
        betterAdsIntro: {
          id: "bazaar.consentModal.variants.betterAdsIntro",
          defaultMessage:
            "Allow OpenAI to choose better ads for you based on your conversations, interactions, and preferences.",
        },
        genericAdsTitle: {
          id: "bazaar.consentModal.variants.genericAdsTitle",
          defaultMessage: "You\u2019re seeing generic ads",
        },
        genericAdsIntro: {
          id: "bazaar.consentModal.variants.genericAdsIntro",
          defaultMessage:
            "Allow OpenAI to personalize them for you based on your conversations, interactions, and preferences.",
        },
        sharedRelevanceTitle: {
          id: "bazaar.consentModal.variants.sharedRelevanceTitle",
          defaultMessage: "Make ads more relevant for you",
        },
        enablePersonalizationIntro: {
          id: "bazaar.consentModal.variants.enablePersonalizationIntro",
          defaultMessage: "You can control this anytime in Settings.",
        },
        enablePersonalizationLabel: {
          id: "bazaar.consentModal.variants.enablePersonalizationLabel",
          defaultMessage: "Enable personalization",
        },
        enablePersonalizationDetail: {
          id: "bazaar.consentModal.variants.enablePersonalizationDetail",
          defaultMessage:
            "Allow OpenAI to choose ads for you based on your conversations, interactions, and preferences.",
        },
        makeAdsRelevantIntro: {
          id: "bazaar.consentModal.variants.makeAdsRelevantIntro",
          defaultMessage: "See ads that better match your interests.",
        },
        makeAdsRelevantDetail: {
          id: "bazaar.consentModal.variants.makeAdsRelevantDetail",
          defaultMessage:
            "OpenAI will choose more relevant ads based on your conversations, interactions, and preferences.",
        },
        makeAdsRelevantGenericLabel: {
          id: "bazaar.consentModal.variants.makeAdsRelevantGenericLabel",
          defaultMessage: "Keep ads less relevant",
        },
        chooseAdsExperienceTitle: {
          id: "bazaar.consentModal.variants.chooseAdsExperienceTitle",
          defaultMessage: "Choose your ads experience",
        },
        chooseAdsExperienceIntro: {
          id: "bazaar.consentModal.variants.chooseAdsExperienceIntro",
          defaultMessage: "You\u2019re eligible for an improved experience.",
        },
        chooseAdsExperienceDetail: {
          id: "bazaar.consentModal.variants.chooseAdsExperienceDetail",
          defaultMessage:
            "Allow OpenAI to personalize ads for you based on your conversations, interactions, and preferences.",
        },
        sharedAllowPersonalization: {
          id: "bazaar.consentModal.variants.sharedAllowPersonalization",
          defaultMessage: "Allow personalization",
        },
        sharedMakeAdsRelevant: {
          id: "bazaar.consentModal.variants.sharedMakeAdsRelevant",
          defaultMessage: "Make ads more relevant",
        },
        sharedKeepGeneric: { id: "bazaar.consentModal.variants.sharedKeepGeneric", defaultMessage: "Keep generic ads" },
        sharedPrivacy: {
          id: "bazaar.consentModal.variants.sharedPrivacy",
          defaultMessage:
            "Your conversations are never shared with advertisers. Change your choice anytime in Settings. <link>Learn more</link>",
        },
        enablePersonalizationPrivacy: {
          id: "bazaar.consentModal.variants.enablePersonalizationPrivacy",
          defaultMessage:
            "Your conversations are never shared with advertisers. <link>Learn more about ads in ChatGPT</link>",
        },
      }),
      G = new Map([
        [
          "better_ads_1s",
          {
            flow: "immediate",
            title: U.betterAdsTitle,
            introduction: U.betterAdsIntro,
            personalizedLabel: U.sharedAllowPersonalization,
            genericLabel: U.sharedKeepGeneric,
            privacy: U.sharedPrivacy,
          },
        ],
        [
          "generic_ads_1s",
          {
            flow: "immediate",
            title: U.genericAdsTitle,
            introduction: U.genericAdsIntro,
            personalizedLabel: U.sharedMakeAdsRelevant,
            genericLabel: U.sharedKeepGeneric,
            privacy: U.sharedPrivacy,
          },
        ],
        [
          "enable_personalization_2s",
          {
            flow: "confirm",
            title: U.sharedRelevanceTitle,
            introduction: U.enablePersonalizationIntro,
            personalizedLabel: U.enablePersonalizationLabel,
            personalizedDetail: U.enablePersonalizationDetail,
            genericLabel: U.sharedKeepGeneric,
            privacy: U.enablePersonalizationPrivacy,
          },
        ],
        [
          "make_ads_relevant_2s",
          {
            flow: "confirm",
            title: U.sharedRelevanceTitle,
            introduction: U.makeAdsRelevantIntro,
            personalizedLabel: U.sharedAllowPersonalization,
            personalizedDetail: U.makeAdsRelevantDetail,
            genericLabel: U.makeAdsRelevantGenericLabel,
            privacy: U.sharedPrivacy,
          },
        ],
        [
          "choose_ads_experience_2s",
          {
            flow: "confirm",
            title: U.chooseAdsExperienceTitle,
            introduction: U.chooseAdsExperienceIntro,
            personalizedLabel: U.sharedMakeAdsRelevant,
            personalizedDetail: U.chooseAdsExperienceDetail,
            genericLabel: U.sharedKeepGeneric,
            privacy: U.sharedPrivacy,
          },
        ],
      ])
    function F(e) {
      return null == e ? void 0 : G.get(e)
    }
    var W = "_4a63b321a060e0f",
      K = "_f80680802038d2f",
      V = "_4289d931783126a"
    function Z(e) {
      let a,
        s,
        d,
        l,
        t,
        r,
        c,
        _,
        b,
        h,
        u,
        p = (0, o.c)(37),
        { copy: f, artwork: g, closeButton: j, privacy: v, Button: A, isSaving: M, onSave: y } = e,
        [k, z] = (0, x.useState)()
      p[0] !== v
        ? ((a = (0, n.jsx)("p", { className: "_90c0150468069bb", children: v })), (p[0] = v), (p[1] = a))
        : (a = p[1])
      let N = a,
        w = null != g && "_d0da093c7ce82ff"
      ;(p[2] !== w ? ((s = (0, m.A)("_258cd593af9bb01", w)), (p[2] = w), (p[3] = s)) : (s = p[3]),
        p[4] !== f.title
          ? ((d = (0, n.jsx)("h2", {
              "aria-hidden": "true",
              className: "_fe00a95d1cd374b",
              children: (0, n.jsx)(i.A, { ...f.title }),
            })),
            (p[4] = f.title),
            (p[5] = d))
          : (d = p[5]))
      let S = null == g && "immediate" === f.flow && "_39dc63cd88a2f6b"
      return (
        p[6] !== S ? ((l = (0, m.A)("_f576300294e9647", S)), (p[6] = S), (p[7] = l)) : (l = p[7]),
        p[8] !== f.introduction
          ? ((t = (0, n.jsx)("p", { children: (0, n.jsx)(i.A, { ...f.introduction }) })),
            (p[8] = f.introduction),
            (p[9] = t))
          : (t = p[9]),
        p[10] !== f.flow
          ? ((r =
              "immediate" === f.flow &&
              (0, n.jsx)("p", {
                children: (0, n.jsx)(i.A, {
                  id: "bazaar.consentModal.variants.genericAlternative",
                  defaultMessage:
                    "Otherwise, you\u2019ll still see generic ads based on limited info like your current conversation topic and location.",
                }),
              })),
            (p[10] = f.flow),
            (p[11] = r))
          : (r = p[11]),
        p[12] !== l || p[13] !== t || p[14] !== r
          ? ((c = (0, n.jsxs)("div", { className: l, children: [t, r] })),
            (p[12] = l),
            (p[13] = t),
            (p[14] = r),
            (p[15] = c))
          : (c = p[15]),
        p[16] !== d || p[17] !== c
          ? ((_ = (0, n.jsxs)("div", { children: [d, c] })), (p[16] = d), (p[17] = c), (p[18] = _))
          : (_ = p[18]),
        p[19] !== A ||
        p[20] !== f.flow ||
        p[21] !== f.genericLabel ||
        p[22] !== f.personalizedDetail ||
        p[23] !== f.personalizedLabel ||
        p[24] !== N ||
        p[25] !== M ||
        p[26] !== y ||
        p[27] !== k
          ? ((b =
              "immediate" === f.flow
                ? (0, n.jsxs)(n.Fragment, {
                    children: [
                      (0, n.jsxs)("div", {
                        className: "_6acf16374989aca",
                        children: [
                          (0, n.jsx)(A, {
                            type: "button",
                            color: "secondary",
                            className: W,
                            disabled: M,
                            loading: M,
                            onClick: () => y("personalized"),
                            children: (0, n.jsx)(i.A, { ...f.personalizedLabel }),
                          }),
                          (0, n.jsx)(A, {
                            type: "button",
                            color: "secondary",
                            className: W,
                            disabled: M,
                            loading: M,
                            onClick: () => y("generic"),
                            children: (0, n.jsx)(i.A, { ...f.genericLabel }),
                          }),
                        ],
                      }),
                      N,
                    ],
                  })
                : (0, n.jsxs)("form", {
                    className: "_8124ae3c4a2daa9",
                    onSubmit: (e) => {
                      ;(e.preventDefault(), null == k || M || y(k))
                    },
                    children: [
                      (0, n.jsxs)("fieldset", {
                        className: "_6ebdfa28324863f",
                        disabled: M,
                        children: [
                          (0, n.jsxs)("label", {
                            className: K,
                            children: [
                              (0, n.jsx)("input", {
                                type: "radio",
                                name: "personalization",
                                value: "personalized",
                                checked: "personalized" === k,
                                onChange: () => z("personalized"),
                              }),
                              (0, n.jsxs)("span", {
                                children: [
                                  (0, n.jsx)(i.A, { ...f.personalizedLabel }),
                                  (0, n.jsx)("span", {
                                    className: V,
                                    children: (0, n.jsx)(i.A, { ...f.personalizedDetail }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, n.jsxs)("label", {
                            className: K,
                            children: [
                              (0, n.jsx)("input", {
                                type: "radio",
                                name: "personalization",
                                value: "generic",
                                checked: "generic" === k,
                                onChange: () => z("generic"),
                              }),
                              (0, n.jsxs)("span", {
                                children: [
                                  (0, n.jsx)(i.A, { ...f.genericLabel }),
                                  (0, n.jsx)("span", {
                                    className: V,
                                    children: (0, n.jsx)(i.A, {
                                      id: "bazaar.consentModal.variants.genericDetail",
                                      defaultMessage:
                                        "You\u2019ll still see ads based on limited info like your current conversation topic, location, time of day, and device type.",
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      N,
                      (0, n.jsx)(A, {
                        type: "submit",
                        color: "primary",
                        className: "_5cf077541ad0f15",
                        disabled: null == k || M,
                        loading: M,
                        children: (0, n.jsx)(i.A, { id: "bazaar.consentModal.variants.save", defaultMessage: "Save" }),
                      }),
                    ],
                  })),
            (p[19] = A),
            (p[20] = f.flow),
            (p[21] = f.genericLabel),
            (p[22] = f.personalizedDetail),
            (p[23] = f.personalizedLabel),
            (p[24] = N),
            (p[25] = M),
            (p[26] = y),
            (p[27] = k),
            (p[28] = b))
          : (b = p[28]),
        p[29] !== _ || p[30] !== b || p[31] !== s
          ? ((h = (0, n.jsxs)("div", { className: s, children: [_, b] })),
            (p[29] = _),
            (p[30] = b),
            (p[31] = s),
            (p[32] = h))
          : (h = p[32]),
        p[33] !== g || p[34] !== j || p[35] !== h
          ? ((u = (0, n.jsxs)("div", { className: "_81b98b5887c1a67", children: [g, j, h] })),
            (p[33] = g),
            (p[34] = j),
            (p[35] = h),
            (p[36] = u))
          : (u = p[36]),
        u
      )
    }
    var B = "_cdf20992de49ba7",
      H = "_a6cf21d2b139e06"
    function X(e) {
      let a,
        s,
        d,
        l,
        t,
        r,
        c,
        _,
        b,
        h,
        u,
        m,
        x,
        p,
        f,
        j,
        v,
        A,
        M,
        y = (0, o.c)(81),
        {
          reminderImage: k,
          simpleConsentUi: z,
          copyVariant: N,
          artwork: w,
          CloseIcon: S,
          onDismiss: P,
          isSaving: T,
          onSave: C,
          Button: R,
        } = e,
        L = void 0 !== z && z,
        I = (0, g.A)()
      y[0] !== S || y[1] !== I || y[2] !== T || y[3] !== P
        ? ((a =
            null != P
              ? (0, n.jsx)("button", {
                  type: "button",
                  "aria-label": I.formatMessage({ id: "bazaar.consentModal.reminder.close", defaultMessage: "Close" }),
                  disabled: T,
                  onClick: P,
                  className: "_e86b126e6de5649",
                  children: (0, n.jsx)(S, { "aria-hidden": "true", className: "icon" }),
                })
              : null),
          (y[0] = S),
          (y[1] = I),
          (y[2] = T),
          (y[3] = P),
          (y[4] = a))
        : (a = y[4])
      let Y = a
      y[5] !== N ? ((s = F(N)), (y[5] = N), (y[6] = s)) : (s = y[6])
      let D = s
      if (null != D) {
        let e, a, s
        return (
          y[7] === Symbol.for("react.memo_cache_sentinel") ? ((e = { link: J }), (y[7] = e)) : (e = y[7]),
          y[8] !== D.privacy
            ? ((a = (0, n.jsx)(i.A, { ...D.privacy, values: e })), (y[8] = D.privacy), (y[9] = a))
            : (a = y[9]),
          y[10] !== R || y[11] !== w || y[12] !== Y || y[13] !== D || y[14] !== T || y[15] !== C || y[16] !== a
            ? ((s = (0, n.jsx)(Z, {
                copy: D,
                artwork: w,
                closeButton: Y,
                privacy: a,
                Button: R,
                isSaving: T,
                onSave: C,
              })),
              (y[10] = R),
              (y[11] = w),
              (y[12] = Y),
              (y[13] = D),
              (y[14] = T),
              (y[15] = C),
              (y[16] = a),
              (y[17] = s))
            : (s = y[17]),
          s
        )
      }
      y[18] === Symbol.for("react.memo_cache_sentinel")
        ? ((d = (0, n.jsx)(i.A, {
            id: "bazaar.consentModal.oneStep.allow.description",
            defaultMessage:
              "To show more relevant ads, allow OpenAI to use information about your conversations, interactions, and preferences across ChatGPT and our services to personalize the ads you see. <link>Learn more</link>.",
            values: { link: J },
          })),
          (y[18] = d))
        : (d = y[18])
      let E = d
      if (L) {
        let e, a, s, d, o, l, t, r, c, _, b, h
        return (
          y[19] !== I || y[20] !== L ? ((e = Q(I, L)), (y[19] = I), (y[20] = L), (y[21] = e)) : (e = y[21]),
          y[22] !== e
            ? ((a = (0, n.jsx)("h2", { className: "_f03910c2dc070b2", children: e })), (y[22] = e), (y[23] = a))
            : (a = y[23]),
          y[24] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, n.jsx)("p", { children: E })),
              (d = (0, n.jsx)("p", {
                children: (0, n.jsx)(i.A, {
                  id: "bazaar.consentModal.oneStep.conversationsPrivate",
                  defaultMessage: "Your conversations are never shared with advertisers. You can change this any time.",
                }),
              })),
              (y[24] = s),
              (y[25] = d))
            : ((s = y[24]), (d = y[25])),
          y[26] !== C ? ((o = () => C("personalized")), (y[26] = C), (y[27] = o)) : (o = y[27]),
          y[28] === Symbol.for("react.memo_cache_sentinel")
            ? ((l = (0, n.jsx)(i.A, { id: "bazaar.consentModal.oneStep.allow.personalized", defaultMessage: "Allow" })),
              (y[28] = l))
            : (l = y[28]),
          y[29] !== R || y[30] !== T || y[31] !== o
            ? ((t = (0, n.jsx)(R, {
                type: "button",
                color: "secondary",
                fullWidth: !0,
                loading: T,
                disabled: T,
                className: H,
                onClick: o,
                children: l,
              })),
              (y[29] = R),
              (y[30] = T),
              (y[31] = o),
              (y[32] = t))
            : (t = y[32]),
          y[33] !== C ? ((r = () => C("generic")), (y[33] = C), (y[34] = r)) : (r = y[34]),
          y[35] === Symbol.for("react.memo_cache_sentinel")
            ? ((c = (0, n.jsx)(i.A, {
                id: "bazaar.consentModal.oneStep.allow.generic",
                defaultMessage: "Don\u2019t allow",
              })),
              (y[35] = c))
            : (c = y[35]),
          y[36] !== R || y[37] !== T || y[38] !== r
            ? ((_ = (0, n.jsx)(R, {
                type: "button",
                color: "secondary",
                fullWidth: !0,
                loading: T,
                disabled: T,
                className: H,
                onClick: r,
                children: c,
              })),
              (y[36] = R),
              (y[37] = T),
              (y[38] = r),
              (y[39] = _))
            : (_ = y[39]),
          y[40] !== t || y[41] !== _
            ? ((b = (0, n.jsxs)("div", { className: "_8311c86f4d2df80", children: [t, _] })),
              (y[40] = t),
              (y[41] = _),
              (y[42] = b))
            : (b = y[42]),
          y[43] !== Y || y[44] !== b || y[45] !== a
            ? ((h = (0, n.jsxs)("div", { className: "_fbb2987f4794650", children: [Y, a, s, d, b] })),
              (y[43] = Y),
              (y[44] = b),
              (y[45] = a),
              (y[46] = h))
            : (h = y[46]),
          h
        )
      }
      return (
        y[47] !== k
          ? ((l = (0, n.jsx)("img", { src: k, alt: "", draggable: !1, className: "_2d7c48218873842" })),
            (y[47] = k),
            (y[48] = l))
          : (l = y[48]),
        y[49] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)("div", { className: "_70376987b530af7" })),
            (r = (0, n.jsx)("div", { className: "_10f961bbe5d47b9" })),
            (y[49] = t),
            (y[50] = r))
          : ((t = y[49]), (r = y[50])),
        y[51] !== Y || y[52] !== l
          ? ((c = (0, n.jsxs)("div", { className: "_04f5c6c7b620885", children: [l, t, r, Y] })),
            (y[51] = Y),
            (y[52] = l),
            (y[53] = c))
          : (c = y[53]),
        y[54] !== I ? ((_ = Q(I)), (y[54] = I), (y[55] = _)) : (_ = y[55]),
        y[56] !== _
          ? ((b = (0, n.jsx)("div", {
              className: "_f40c726aa7d226a",
              children: (0, n.jsx)("h2", { className: "_c9f1bb9ede9af90", children: _ }),
            })),
            (y[56] = _),
            (y[57] = b))
          : (b = y[57]),
        y[58] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, n.jsx)("p", {
              className: "_923997914cdbc72",
              children: (0, n.jsx)(i.A, {
                id: "bazaar.consentModal.reminder.description",
                defaultMessage:
                  "Want more relevant ads and suggestions? Enable personalization for more tailored recommendations in ChatGPT.",
              }),
            })),
            (y[58] = h))
          : (h = y[58]),
        y[59] !== C ? ((u = () => C("generic")), (y[59] = C), (y[60] = u)) : (u = y[60]),
        y[61] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, n.jsx)(i.A, {
              id: "bazaar.consentModal.reminder.generic",
              defaultMessage: "No, keep generic ads",
            })),
            (y[61] = m))
          : (m = y[61]),
        y[62] !== R || y[63] !== T || y[64] !== u
          ? ((x = (0, n.jsx)(R, {
              color: "secondary",
              type: "button",
              disabled: T,
              loading: T,
              onClick: u,
              className: B,
              children: m,
            })),
            (y[62] = R),
            (y[63] = T),
            (y[64] = u),
            (y[65] = x))
          : (x = y[65]),
        y[66] !== C ? ((p = () => C("personalized")), (y[66] = C), (y[67] = p)) : (p = y[67]),
        y[68] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, n.jsx)(i.A, {
              id: "bazaar.consentModal.reminder.personalized",
              defaultMessage: "Yes, personalize my ads",
            })),
            (y[68] = f))
          : (f = y[68]),
        y[69] !== R || y[70] !== T || y[71] !== p
          ? ((j = (0, n.jsx)(R, {
              color: "secondary",
              type: "button",
              disabled: T,
              loading: T,
              onClick: p,
              className: `${B} _b58bab03e566f69`,
              children: f,
            })),
            (y[69] = R),
            (y[70] = T),
            (y[71] = p),
            (y[72] = j))
          : (j = y[72]),
        y[73] !== x || y[74] !== j
          ? ((v = (0, n.jsxs)("div", { className: "_babcd9df59b825c", children: [x, j] })),
            (y[73] = x),
            (y[74] = j),
            (y[75] = v))
          : (v = y[75]),
        y[76] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, n.jsx)("p", { className: "_92d633a4e86e4f8", children: E })), (y[76] = A))
          : (A = y[76]),
        y[77] !== b || y[78] !== v || y[79] !== c
          ? ((M = (0, n.jsxs)("div", { className: "_51651706726ecaf", children: [c, b, h, v, A] })),
            (y[77] = b),
            (y[78] = v),
            (y[79] = c),
            (y[80] = M))
          : (M = y[80]),
        M
      )
    }
    function Q(e, a = !1, s) {
      let d = F(s)
      return null != d
        ? e.formatMessage(d.title)
        : a
          ? e.formatMessage({ id: "bazaar.consentModal.title", defaultMessage: "Make ads relevant for you" })
          : e.formatMessage({
              id: "bazaar.consentModal.reminder.title",
              defaultMessage: "You\u2019re still seeing generic ads",
            })
    }
    function J(e) {
      let a,
        s = (0, o.c)(2)
      return (
        s[0] !== e
          ? ((a = (0, n.jsx)("a", {
              href: l.Y,
              target: "_blank",
              rel: "noreferrer noopener",
              className: "_9b621cb01d4515b",
              children: e,
            })),
            (s[0] = e),
            (s[1] = a))
          : (a = s[1]),
        a
      )
    }
    function q({
      ads: e,
      onAdvance: a,
      onClose: s,
      selectedAdToken: d,
      setSelectedAdToken: o,
      title: l,
      primitives: t,
    }) {
      let { Button: r, Header: c, RadioRoot: _, RadioItem: b, RadioIndicator: h } = t
      return {
        body: (0, n.jsxs)(n.Fragment, {
          children: [
            (0, n.jsx)(c, {
              header: (0, n.jsx)(i.A, {
                id: "bazaar.reportAdModal.selectAd.header",
                defaultMessage: "Please tell us which ad you want to report",
              }),
            }),
            (0, n.jsx)(_, {
              value: d,
              onValueChange: o,
              className: "_1ff8f872033d1dd",
              children: e.map((e, a) =>
                (0, n.jsx)(
                  b,
                  {
                    value: e.adDataToken,
                    checked: d === e.adDataToken,
                    onSelect: () => o(e.adDataToken),
                    label:
                      e.displayName ||
                      (0, n.jsx)(i.A, {
                        id: "bazaar.reportAdModal.selectAd.fallbackLabel",
                        defaultMessage: "Ad {position}",
                        values: { position: a + 1 },
                      }),
                    children: (0, n.jsx)(h, {}),
                  },
                  e.adDataToken,
                ),
              ),
            }),
          ],
        }),
        primaryButton: (0, n.jsx)(r, {
          color: "primary",
          onClick: a,
          disabled: !d,
          children: (0, n.jsx)(i.A, { id: "vS+mDE", defaultMessage: "Next" }),
        }),
        secondaryButton: (0, n.jsx)(r, {
          color: "secondary",
          onClick: s,
          children: (0, n.jsx)(i.A, { id: "03LewM", defaultMessage: "Cancel" }),
        }),
        title: l,
      }
    }
  },
  ClgW(e, a, s) {
    var d = s("alUj"),
      n = s("niyd"),
      o = s("on57"),
      i = s("Uokk"),
      l = s("fUne"),
      t = s("mUDD"),
      r = s("a6Zv"),
      c = s("GRQZ")
    s.d(
      a,
      {},
      {
        MT: function () {
          let e,
            a = (0, n.c)(1)
          return (
            a[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, d.jsx)("p", {
                  role: "alert",
                  className: "text-sm text-codex-description",
                  children: (0, d.jsx)(i.A, {
                    id: "chatgpt.ads.controls.actionUnavailable",
                    defaultMessage: "We couldn\u2019t complete this action. Please try again later",
                  }),
                })),
                (a[0] = e))
              : (e = a[0]),
            e
          )
        },
        Y8: function () {
          let e,
            a = (0, n.c)(1)
          return (
            a[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, d.jsx)("p", {
                  role: "status",
                  className: "text-sm text-codex-description",
                  children: (0, d.jsx)(i.A, { id: "chatgpt.ads.controls.loading", defaultMessage: "Loading\u2026" }),
                })),
                (a[0] = e))
              : (e = a[0]),
            e
          )
        },
        kg: function (e) {
          let a,
            s,
            i,
            _,
            b,
            h,
            u,
            m,
            x = (0, n.c)(20),
            { title: p, children: f, footer: g, onClose: j, pending: v } = e,
            A = void 0 !== v && v,
            M = (0, r.Y)() && "dark"
          return (
            x[0] !== M ? ((a = (0, o.A)(c.A.scope, M)), (x[0] = M), (x[1] = a)) : (a = x[1]),
            x[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((s = { "aria-describedby": void 0 }), (x[2] = s))
              : (s = x[2]),
            x[3] !== j || x[4] !== A
              ? ((i = (e) => {
                  e || A || j()
                }),
                (x[3] = j),
                (x[4] = A),
                (x[5] = i))
              : (i = x[5]),
            x[6] !== p
              ? ((_ = (0, d.jsx)(t.OO, {
                  children: (0, d.jsx)(t.c7, { title: (0, d.jsx)(l.L3, { children: p }), titleSize: "dialog" }),
                })),
                (x[6] = p),
                (x[7] = _))
              : (_ = x[7]),
            x[8] !== f ? ((b = (0, d.jsx)(t.OO, { children: f })), (x[8] = f), (x[9] = b)) : (b = x[9]),
            x[10] !== g
              ? ((h = (0, d.jsx)(t.OO, { children: (0, d.jsx)(t.Es, { children: g }) })), (x[10] = g), (x[11] = h))
              : (h = x[11]),
            x[12] !== _ || x[13] !== b || x[14] !== h
              ? ((u = (0, d.jsxs)(t.R4, { className: "gap-4", children: [_, b, h] })),
                (x[12] = _),
                (x[13] = b),
                (x[14] = h),
                (x[15] = u))
              : (u = x[15]),
            x[16] !== a || x[17] !== i || x[18] !== u
              ? ((m = (0, d.jsx)(l.lG, {
                  open: !0,
                  variant: "chatgpt",
                  size: "wide",
                  contentClassName: a,
                  contentProps: s,
                  onOpenChange: i,
                  children: u,
                })),
                (x[16] = a),
                (x[17] = i),
                (x[18] = u),
                (x[19] = m))
              : (m = x[19]),
            m
          )
        },
      },
    )
  },
}
//# sourceMappingURL=991618.2f8e0b7bf7.js.map
