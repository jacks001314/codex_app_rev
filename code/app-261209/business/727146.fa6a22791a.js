export const __rspack_esm_ids = [727146]
export const __webpack_modules__ = {
  efon(e, n, t) {
    t.d(n, { BusinessProfileAdAccountsDialog: () => eq })
    var s = t("alUj"),
      a = t("niyd"),
      i = t("V6y6"),
      o = t("wBBm"),
      c = t("fo2r"),
      l = t("meUz"),
      r = t("AApV"),
      d = t("VsZQ"),
      u = t("Uokk"),
      f = t("H5Qk"),
      m = t("To5n"),
      g = t("ASxG"),
      p = t("SPnB"),
      h = t("gBBO"),
      _ = t("h6fL"),
      b = t("Kwur"),
      y = t("w5lF"),
      A = t("MM0V"),
      x = t("ygO2"),
      j = t("NXhR"),
      v = t("fUne"),
      P = t("MrQ5"),
      w = t("ZtSy"),
      I = t("Ot7V"),
      S = t("aQvR"),
      M = t("bVeK"),
      C = t("RNul"),
      k = t("aXWg"),
      E = t("OWtl"),
      N = t("hZax"),
      T = t("v2mk"),
      F = t("soaw"),
      R = t("eShZ"),
      D = t("ZGhC"),
      O = t("DcBU"),
      U = t("bOSa"),
      q = t("ty20"),
      L = t("oIjr"),
      G = t("FQ4k"),
      B = t("nOZk"),
      z = t("XpF1"),
      H = t("msRV"),
      K = t("Gnfq"),
      Q = t("mUDD")
    function Y(e) {
      let n,
        t,
        i,
        o,
        c,
        l,
        r,
        d,
        f,
        m,
        g,
        p,
        h,
        _ = (0, a.c)(36),
        {
          title: b,
          children: y,
          details: A,
          compact: x,
          confirmLabel: j,
          disabled: P,
          onBack: w,
          onConfirm: I,
          returnFocusRef: S,
        } = e,
        M = void 0 !== x && x
      ;(_[0] !== w
        ? ((n = (e) => {
            e || w()
          }),
          (_[0] = w),
          (_[1] = n))
        : (n = _[1]),
        _[2] !== S
          ? ((t = {
              onCloseAutoFocus: (e) => {
                ;(e.preventDefault(), S.current?.focus())
              },
            }),
            (_[2] = S),
            (_[3] = t))
          : (t = _[3]))
      let C = M ? "default" : "chatgptConfirmation"
      ;(_[4] !== P || _[5] !== I
        ? ((i = (e) => {
            ;(e.preventDefault(), P || I())
          }),
          (_[4] = P),
          (_[5] = I),
          (_[6] = i))
        : (i = _[6]),
        _[7] !== b
          ? ((o = (0, s.jsx)(Q.OO, {
              children: (0, s.jsx)(Q.c7, { variant: "chatgptConfirmation", title: (0, s.jsx)(v.L3, { children: b }) }),
            })),
            (_[7] = b),
            (_[8] = o))
          : (o = _[8]),
        _[9] !== y
          ? ((c = (0, s.jsx)(v.rr, { className: "text-sm leading-5 text-secondary", children: y })),
            (_[9] = y),
            (_[10] = c))
          : (c = _[10]),
        _[11] !== A || _[12] !== c
          ? ((l = (0, s.jsxs)(Q.OO, { children: [c, A] })), (_[11] = A), (_[12] = c), (_[13] = l))
          : (l = _[13]))
      let k = M ? "large" : "default"
      return (
        _[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, s.jsx)(u.A, { id: "businessProfiles.adAccounts.adminAccess.back", defaultMessage: "Go back" })),
            (_[14] = r))
          : (r = _[14]),
        _[15] !== w
          ? ((d = (0, s.jsx)(q.d, {
              type: "button",
              color: "outlineGhost",
              size: "formAction",
              onClick: w,
              children: r,
            })),
            (_[15] = w),
            (_[16] = d))
          : (d = _[16]),
        _[17] !== j || _[18] !== P
          ? ((f = (0, s.jsx)(q.d, { type: "submit", color: "primary", size: "formAction", disabled: P, children: j })),
            (_[17] = j),
            (_[18] = P),
            (_[19] = f))
          : (f = _[19]),
        _[20] !== d || _[21] !== f
          ? ((m = (0, s.jsxs)(Q.Es, { variant: "chatgptConfirmation", children: [d, f] })),
            (_[20] = d),
            (_[21] = f),
            (_[22] = m))
          : (m = _[22]),
        _[23] !== m || _[24] !== k
          ? ((g = (0, s.jsx)(Q.OO, { spacing: k, children: m })), (_[23] = m), (_[24] = k), (_[25] = g))
          : (g = _[25]),
        _[26] !== g || _[27] !== C || _[28] !== i || _[29] !== o || _[30] !== l
          ? ((p = (0, s.jsxs)(Q.R4, { as: "form", variant: C, onSubmit: i, children: [o, l, g] })),
            (_[26] = g),
            (_[27] = C),
            (_[28] = i),
            (_[29] = o),
            (_[30] = l),
            (_[31] = p))
          : (p = _[31]),
        _[32] !== p || _[33] !== n || _[34] !== t
          ? ((h = (0, s.jsx)(v.lG, {
              open: !0,
              variant: "chatgptConfirmation",
              size: "medium",
              showDialogClose: !1,
              onOpenChange: n,
              contentProps: t,
              children: p,
            })),
            (_[32] = p),
            (_[33] = n),
            (_[34] = t),
            (_[35] = h))
          : (h = _[35]),
        h
      )
    }
    function W(e) {
      let n,
        t,
        i,
        o,
        c,
        l,
        r,
        d,
        f = (0, a.c)(17)
      f[0] !== e
        ? (({ addAdAccountAdmins: t, connectSecondary: i, ...n } = e), (f[0] = e), (f[1] = n), (f[2] = t), (f[3] = i))
        : ((n = f[1]), (t = f[2]), (i = f[3]))
      let m = void 0 !== i && i
      return (
        f[4] !== m
          ? ((o = m
              ? (0, s.jsx)(u.A, {
                  id: "businessProfiles.adAccounts.adminAccess.secondaryTitle",
                  defaultMessage: "Add ad account admins?",
                })
              : (0, s.jsx)(u.A, {
                  id: "businessProfiles.adAccounts.adminAccess.title",
                  defaultMessage: "Admin access may change",
                })),
            (f[4] = m),
            (f[5] = o))
          : (o = f[5]),
        f[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, s.jsx)(u.A, {
              id: "businessProfiles.adAccounts.adminAccess.connect",
              defaultMessage: "Connect ad account",
            })),
            (f[6] = c))
          : (c = f[6]),
        f[7] !== m
          ? ((l =
              !m &&
              (0, s.jsx)(u.A, {
                id: "businessProfiles.adAccounts.adminAccess.description",
                defaultMessage:
                  "Business profile admins who haven\u2019t joined the ad account\u2019s organization will get an email invitation. They may lose access to this profile until they accept it.",
              })),
            (f[7] = m),
            (f[8] = l))
          : (l = f[8]),
        f[9] !== t || f[10] !== m
          ? ((r =
              t &&
              (0, s.jsx)("span", {
                className: m ? void 0 : "mt-2 block",
                children: m
                  ? (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.adminAccess.addSecondaryAdmins",
                      defaultMessage:
                        "Eligible ad account admins already in this business profile\u2019s organization will receive admin access. Eligible admins outside the organization will receive an invitation and get access after accepting it.",
                    })
                  : (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.adminAccess.addAdmins",
                      defaultMessage: "Current ad account admins will also get admin access to this business profile.",
                    }),
              })),
            (f[9] = t),
            (f[10] = m),
            (f[11] = r))
          : (r = f[11]),
        f[12] !== n || f[13] !== o || f[14] !== l || f[15] !== r
          ? ((d = (0, s.jsxs)(Y, { ...n, title: o, confirmLabel: c, children: [l, r] })),
            (f[12] = n),
            (f[13] = o),
            (f[14] = l),
            (f[15] = r),
            (f[16] = d))
          : (d = f[16]),
        d
      )
    }
    var X = t("sfaI"),
      V = t("on57"),
      Z = t("VyY1")
    let J = "mt-3 rounded-2xl border border-default",
      $ = "min-w-0 text-sm leading-5 font-medium",
      ee = "mt-1 block font-normal text-secondary"
    function en(e) {
      let n,
        t,
        i,
        o,
        c,
        l,
        f,
        m,
        g,
        p,
        h,
        _,
        b,
        y,
        A,
        x,
        j,
        v,
        P,
        w,
        I,
        S,
        C,
        k,
        E,
        N,
        T = (0, a.c)(125)
      T[0] !== e
        ? (({ prompt: l, adAccountId: t, allowAgentOverride: i, allowKeep: o, onConfirm: c, ...n } = e),
          (T[0] = e),
          (T[1] = n),
          (T[2] = t),
          (T[3] = i),
          (T[4] = o),
          (T[5] = c),
          (T[6] = l))
        : ((n = T[1]), (t = T[2]), (i = T[3]), (o = T[4]), (c = T[5]), (l = T[6]))
      let F = (0, d.A)(),
        [R, D] = (0, r.useState)(""),
        O =
          null != l.retained_add_ad_account_admins ||
          null != l.retained_keep_existing_agent ||
          null != l.retained_agent_followup,
        U = (o || "" !== R) && null != l.target_agent_name && !O,
        q = l.retained_keep_existing_agent ? "keep" : "copy",
        L = o || "keep" !== R ? R : "",
        G = U ? L : q,
        [B, z] = (0, r.useState)(null),
        [H, K] = (0, r.useState)(""),
        Q = l.agent_followup_offer
      T[7] !== l.retained_agent_followup
        ? ((f = l.retained_agent_followup?.split(":")[0]), (T[7] = l.retained_agent_followup), (T[8] = f))
        : (f = T[8])
      let W = f
      if (
        T[9] !== n ||
        T[10] !== t ||
        T[11] !== G ||
        T[12] !== H ||
        T[13] !== B ||
        T[14] !== F ||
        T[15] !== Q ||
        T[16] !== c ||
        T[17] !== l ||
        T[18] !== O
      ) {
        _ = Symbol.for("react.early_return_sentinel")
        e: {
          let e,
            a = (function (e, n) {
              let t = e.agent_followup_offer,
                {
                  campaign_count: s,
                  ads_published: a,
                  bp_published: i,
                  campaign_names: o,
                  pause_campaign_names: c,
                  pause_unavailable: l,
                  pause_token: r,
                  switch_and_pause_token: d,
                  token: u,
                } = t ?? {},
                f = s ?? 0,
                m = !0 === a && !i,
                g = !0 === a && f > 0,
                p = Object.entries(o ?? {}),
                h = g && p.length === f,
                _ = Object.entries(c ?? {}),
                b = !n && !l && _.length > 0 && null != r && (!g || null != d),
                y = l || (_.length > 0 && !b),
                A = null != t && !e.retained_agent_followup && (m || g || b || y || null == s)
              return {
                count: f,
                canPublish: m,
                canSwitch: g,
                needsFollowup: A,
                campaigns: h ? p : null,
                pauseUnavailable: y,
                ...(b
                  ? { pauses: _, switchToken: d, selectionToken: r }
                  : { pauses: null, switchToken: u, selectionToken: e.agent_copy_token }),
              }
            })(l, O),
            { canPublish: i, canSwitch: o, needsFollowup: r, campaigns: d, pauses: f } = a
          g = r
          let b = null != d,
            y = null != f
          if (
            (T[24] !== Q?.bp_published
              ? ((e =
                  Q?.bp_published &&
                  (0, s.jsx)("span", {
                    className: "mt-2 block",
                    children: (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.followup.republish",
                      defaultMessage:
                        "Connecting publishes the chosen settings, including unpublished edits, to your live business profile agent.",
                    }),
                  })),
                (T[24] = Q?.bp_published),
                (T[25] = e))
              : (e = T[25]),
            (p = e),
            (m = a.pauseUnavailable
              ? (0, s.jsx)("span", {
                  className: "mt-1 block",
                  children: (0, s.jsx)(u.A, {
                    id: "businessProfiles.adAccounts.followup.pauseUnavailable",
                    defaultMessage:
                      "We can\u2019t automatically pause dedicated agent campaigns. Pause them in Ads Manager and recreate them to use your business profile agent.",
                  }),
                })
              : Q?.pause_campaign_names == null &&
                (0, s.jsx)("span", {
                  className: "mt-1 block",
                  children: (0, s.jsx)(u.A, {
                    id: "businessProfiles.adAccounts.copyAgent.recreateDedicatedCampaigns",
                    defaultMessage:
                      "Recreate any dedicated agent campaigns in Ads Manager to use your business profile agent",
                  }),
                })),
            (h = function (e) {
              let n = "connect"
              e && o ? (n = "switch") : (Q?.bp_published || (e && i)) && (n = "publish")
              let t = "switch" === n ? a.switchToken : a.selectionToken
              c("keep" === G, l.retained_agent_followup ?? (Q ? `${n}:${t}` : void 0))
            }),
            Q && B === G && g)
          ) {
            let e, c, r, g, A, x, j, v, P
            T[26] !== y
              ? ((e = y
                  ? (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.followup.skipEligible",
                      defaultMessage: "Don\u2019t switch eligible campaigns",
                    })
                  : (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.followup.skip",
                      defaultMessage: "Leave campaigns as they are",
                    })),
                (T[26] = y),
                (T[27] = e))
              : (e = T[27])
            let w = e,
              { followupTitle: I, applyLabel: S } = (function ({ count: e, canPublish: n, canSwitch: t }) {
                return n && t
                  ? {
                      followupTitle: (0, s.jsx)(u.A, {
                        id: "businessProfiles.adAccounts.followup.publishSwitchTitle",
                        defaultMessage:
                          "Publish your agent and switch {count, plural, one {# campaign} other {# campaigns}}?",
                        values: { count: e },
                      }),
                      applyLabel: (0, s.jsx)(u.A, {
                        id: "businessProfiles.adAccounts.followup.publishSwitch",
                        defaultMessage: "Publish and switch {count, plural, one {# campaign} other {# campaigns}}",
                        values: { count: e },
                      }),
                    }
                  : n
                    ? {
                        followupTitle: (0, s.jsx)(u.A, {
                          id: "businessProfiles.adAccounts.followup.publishTitle",
                          defaultMessage: "Publish your business profile agent?",
                        }),
                        applyLabel: (0, s.jsx)(u.A, {
                          id: "businessProfiles.adAccounts.followup.publish",
                          defaultMessage: "Publish agent",
                        }),
                      }
                    : t
                      ? {
                          followupTitle: (0, s.jsx)(u.A, {
                            id: "businessProfiles.adAccounts.followup.switchTitle",
                            defaultMessage:
                              "Switch {count, plural, one {# campaign} other {# campaigns}} to your business profile agent?",
                            values: { count: e },
                          }),
                          applyLabel: (0, s.jsx)(u.A, {
                            id: "businessProfiles.adAccounts.followup.switch",
                            defaultMessage: "Switch {count, plural, one {# campaign} other {# campaigns}}",
                            values: { count: e },
                          }),
                        }
                      : {
                          followupTitle: (0, s.jsx)(u.A, {
                            id: "businessProfiles.adAccounts.followup.reviewCampaignsTitle",
                            defaultMessage: "Review campaigns before connecting",
                          }),
                          applyLabel: null,
                        }
              })(a)
            T[28] === Symbol.for("react.memo_cache_sentinel")
              ? ((c = () => {
                  z(null)
                }),
                (T[28] = c))
              : (c = T[28])
            let M = n.disabled || (null != S && "" === H)
            ;(T[29] !== H || T[30] !== h
              ? ((r = () => h("apply" === H)), (T[29] = H), (T[30] = h), (T[31] = r))
              : (r = T[31]),
              T[32] !== I
                ? ((g = (0, s.jsx)("span", { tabIndex: -1, ref: ea, children: I })), (T[32] = I), (T[33] = g))
                : (g = T[33]),
              T[34] === Symbol.for("react.memo_cache_sentinel")
                ? ((A = (0, s.jsx)(u.A, { id: "businessProfiles.adAccounts.connect", defaultMessage: "Connect" })),
                  (T[34] = A))
                : (A = T[34]))
            let C = b && (0, s.jsx)(ei, { campaigns: d, adAccountId: t, compact: y }),
              k = y && (0, s.jsx)(ei, { campaigns: f, adAccountId: t, compact: b, ineligible: !0 }),
              E =
                null != S &&
                (0, s.jsxs)(X.z, {
                  className: J,
                  variant: "list",
                  value: H,
                  onChange: K,
                  "aria-label": F.formatMessage({
                    id: "businessProfiles.adAccounts.followup.options",
                    defaultMessage: "Publishing and campaign options",
                  }),
                  children: [
                    (0, s.jsx)(X.z.Item, {
                      value: "apply",
                      block: !0,
                      children: (0, s.jsxs)("span", {
                        className: $,
                        children: [
                          S,
                          i &&
                            (0, s.jsx)("span", {
                              className: ee,
                              children: (0, s.jsx)(u.A, {
                                id: "businessProfiles.adAccounts.followup.pendingEdits",
                                defaultMessage: "Publishing includes unpublished edits",
                              }),
                            }),
                          o &&
                            (0, s.jsx)("span", {
                              className: ee,
                              children: (0, s.jsx)(u.A, {
                                id: "businessProfiles.adAccounts.followup.eligibleAtConnect",
                                defaultMessage:
                                  "Only campaigns still eligible when you connect will switch. Paused campaigns stay paused.",
                              }),
                            }),
                        ],
                      }),
                    }),
                    (0, s.jsx)(X.z.Item, {
                      value: "skip",
                      block: !0,
                      children: (0, s.jsx)("span", {
                        className: $,
                        children: i
                          ? (0, s.jsxs)(s.Fragment, {
                              children: [
                                (0, s.jsx)(u.A, {
                                  id: "businessProfiles.adAccounts.followup.draft",
                                  defaultMessage: "Save as draft",
                                }),
                                (0, s.jsx)("span", {
                                  className: ee,
                                  children: (0, s.jsx)(u.A, {
                                    id: "businessProfiles.adAccounts.followup.draftImpact",
                                    defaultMessage: "Don\u2019t publish or switch campaigns",
                                  }),
                                }),
                              ],
                            })
                          : w,
                      }),
                    }),
                  ],
                })
            ;(T[35] !== C || T[36] !== k || T[37] !== E
              ? ((x = (0, s.jsxs)(s.Fragment, { children: [C, k, E] })),
                (T[35] = C),
                (T[36] = k),
                (T[37] = E),
                (T[38] = x))
              : (x = T[38]),
              T[39] !== G || T[40] !== l.source_agent_name || T[41] !== l.target_agent_name
                ? ((j = (0, s.jsx)("span", {
                    className: "wrap-anywhere",
                    children:
                      "keep" === G
                        ? (0, s.jsx)(u.A, {
                            id: "businessProfiles.adAccounts.followup.keepAgent",
                            defaultMessage: "Your business profile will keep \u201C{name}\u201D.",
                            values: { name: l.target_agent_name },
                          })
                        : (0, s.jsx)(u.A, {
                            id: "businessProfiles.adAccounts.followup.copySettingsFrom",
                            defaultMessage: "Your business profile agent will use settings from \u201C{name}\u201D.",
                            values: { name: l.source_agent_name },
                          }),
                  })),
                  (T[39] = G),
                  (T[40] = l.source_agent_name),
                  (T[41] = l.target_agent_name),
                  (T[42] = j))
                : (j = T[42]),
              T[43] !== Q.campaign_count
                ? ((v =
                    null == Q.campaign_count &&
                    (0, s.jsx)("span", {
                      className: "mt-2 block",
                      children: (0, s.jsx)(u.A, {
                        id: "businessProfiles.adAccounts.followup.retryFromAccountPicker",
                        defaultMessage:
                          "Campaign switching is unavailable. Go back to ad account selection to try again, or connect without switching campaigns.",
                      }),
                    })),
                  (T[43] = Q.campaign_count),
                  (T[44] = v))
                : (v = T[44]))
            let N =
              o &&
              !b &&
              (0, s.jsx)("span", {
                className: "mt-2 block",
                children: (0, s.jsx)(u.A, {
                  id: "businessProfiles.adAccounts.followup.switchEligibility",
                  defaultMessage: "Only campaigns where the agent is optional can switch",
                }),
              })
            ;(T[45] !== n ||
            T[46] !== m ||
            T[47] !== p ||
            T[48] !== x ||
            T[49] !== j ||
            T[50] !== v ||
            T[51] !== N ||
            T[52] !== M ||
            T[53] !== r ||
            T[54] !== g
              ? ((P = (0, s.jsxs)(Y, {
                  ...n,
                  compact: !0,
                  onBack: c,
                  disabled: M,
                  onConfirm: r,
                  title: g,
                  confirmLabel: A,
                  details: x,
                  children: [j, p, v, N, m],
                })),
                (T[45] = n),
                (T[46] = m),
                (T[47] = p),
                (T[48] = x),
                (T[49] = j),
                (T[50] = v),
                (T[51] = N),
                (T[52] = M),
                (T[53] = r),
                (T[54] = g),
                (T[55] = P))
              : (P = T[55]),
              (_ = P))
            break e
          }
        }
        ;((T[9] = n),
          (T[10] = t),
          (T[11] = G),
          (T[12] = H),
          (T[13] = B),
          (T[14] = F),
          (T[15] = Q),
          (T[16] = c),
          (T[17] = l),
          (T[18] = O),
          (T[19] = m),
          (T[20] = g),
          (T[21] = p),
          (T[22] = h),
          (T[23] = _))
      } else ((m = T[19]), (g = T[20]), (p = T[21]), (h = T[22]), (_ = T[23]))
      if (_ !== Symbol.for("react.early_return_sentinel")) return _
      T[56] === Symbol.for("react.memo_cache_sentinel")
        ? ((b = (0, s.jsx)(u.A, {
            id: "businessProfiles.adAccounts.copyAgent.copyToProfileTitle",
            defaultMessage: "Copy agent settings to your business profile?",
          })),
          (T[56] = b))
        : (b = T[56])
      let V = b
      if (U) {
        let e, n
        ;(T[57] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(u.A, {
              id: "businessProfiles.adAccounts.copyAgent.chooseConnectedSettings",
              defaultMessage: "Choose settings for your connected agent",
            })),
            (T[57] = e))
          : (e = T[57]),
          (V = e),
          T[58] !== i
            ? ((n = i
                ? (0, s.jsx)(u.A, {
                    id: "businessProfiles.adAccounts.copyAgent.connectedSettingsAtConnect",
                    defaultMessage:
                      "Your business profile and ad account each have an agent. Once connected, they\u2019ll use one business profile agent. Choose which settings it should use when the connection is made.",
                  })
                : (0, s.jsx)(u.A, {
                    id: "businessProfiles.adAccounts.copyAgent.connectedSettings",
                    defaultMessage:
                      "Your business profile and ad account each have an agent. Once connected, they\u2019ll use one business profile agent. Choose which settings it should use.",
                  })),
              (T[58] = i),
              (T[59] = n))
            : (n = T[59]),
          (y = n))
      } else if (O) {
        let e, n
        ;(T[60] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(u.A, {
              id: "businessProfiles.adAccounts.followup.resume",
              defaultMessage: "Finish connecting your agent",
            })),
            (T[60] = e))
          : (e = T[60]),
          (V = e))
        let t = "keep" === G ? "yes" : "no",
          a = W ?? "connect"
        ;(T[61] !== l.source_agent_name || T[62] !== l.target_agent_name || T[63] !== t || T[64] !== a
          ? ((n = (0, s.jsx)(u.A, {
              id: "businessProfiles.adAccounts.followup.savedChoices",
              defaultMessage:
                "{keep, select, yes {You chose to keep your business profile agent \u201C{target}\u201D.} other {You chose to copy settings from your ad account agent \u201C{source}\u201D to your business profile draft.}}{action, select, switch { You also chose to publish the agent and switch eligible campaigns.} publish { This connection includes publishing the agent.} other {}}",
              values: { keep: t, source: l.source_agent_name, target: l.target_agent_name, action: a },
            })),
            (T[61] = l.source_agent_name),
            (T[62] = l.target_agent_name),
            (T[63] = t),
            (T[64] = a),
            (T[65] = n))
          : (n = T[65]),
          (y = n))
      } else if (i) {
        let e
        ;(T[66] !== l.target_agent_name
          ? ((e =
              null == l.target_agent_name
                ? (0, s.jsx)(u.A, {
                    id: "businessProfiles.adAccounts.copyAgent.copyToNewProfileDraft",
                    defaultMessage:
                      "We\u2019ll create a draft using your ad account agent\u2019s current settings. If a draft already exists when you connect, we\u2019ll replace matching settings.",
                  })
                : (0, s.jsx)(u.A, {
                    id: "businessProfiles.adAccounts.copyAgent.copyToCurrentProfileDraft",
                    defaultMessage:
                      "Your business profile agent is currently \u201C{target}\u201D. When you connect, we\u2019ll copy your ad account agent\u2019s settings into your profile draft, replacing matching settings.",
                    values: { target: l.target_agent_name },
                  })),
            (T[66] = l.target_agent_name),
            (T[67] = e))
          : (e = T[67]),
          (y = e))
      } else if (null == l.target_agent_name) {
        let e
        ;(T[68] !== l.source_agent_name
          ? ((e = (0, s.jsx)(u.A, {
              id: "businessProfiles.adAccounts.copyAgent.confirmNewDraft",
              defaultMessage:
                "Create a business profile draft with settings from \u201C{source}\u201D. You can review it before publishing.",
              values: { source: l.source_agent_name },
            })),
            (T[68] = l.source_agent_name),
            (T[69] = e))
          : (e = T[69]),
          (y = e))
      } else {
        let e
        ;(T[70] !== l.source_agent_name || T[71] !== l.target_agent_name
          ? ((e = (0, s.jsx)(u.A, {
              id: "businessProfiles.adAccounts.copyAgent.confirmExistingDraft",
              defaultMessage:
                "Replace matching settings in the draft for \u201C{target}\u201D with those from \u201C{source}\u201D",
              values: { source: l.source_agent_name, target: l.target_agent_name },
            })),
            (T[70] = l.source_agent_name),
            (T[71] = l.target_agent_name),
            (T[72] = e))
          : (e = T[72]),
          (y = e))
      }
      let Z = n.disabled || "" === G
      ;(T[73] !== G || T[74] !== g || T[75] !== h
        ? ((A = () => {
            "" !== G && (g ? (K(""), z(G)) : h(!1))
          }),
          (T[73] = G),
          (T[74] = g),
          (T[75] = h),
          (T[76] = A))
        : (A = T[76]),
        T[77] !== g
          ? ((x = g
              ? (0, s.jsx)(u.A, { id: "businessProfiles.adAccounts.followup.continue", defaultMessage: "Continue" })
              : (0, s.jsx)(u.A, { id: "businessProfiles.adAccounts.connect", defaultMessage: "Connect" })),
            (T[77] = g),
            (T[78] = x))
          : (x = T[78]),
        T[79] !== o ||
        T[80] !== L ||
        T[81] !== U ||
        T[82] !== F ||
        T[83] !== l.source_agent_name ||
        T[84] !== l.target_agent_name
          ? ((j =
              U &&
              (0, s.jsx)("div", {
                className: J,
                children: (0, s.jsxs)(X.z, {
                  "aria-label": F.formatMessage({
                    id: "businessProfiles.adAccounts.copyAgent.settingsSource",
                    defaultMessage: "Settings for your connected agent",
                  }),
                  value: L,
                  onChange: D,
                  variant: "list",
                  children: [
                    o &&
                      (0, s.jsx)(X.z.Item, {
                        value: "keep",
                        block: !0,
                        children: (0, s.jsxs)("span", {
                          className: $,
                          children: [
                            (0, s.jsx)(u.A, {
                              id: "businessProfiles.adAccounts.copyAgent.useBusinessProfileSettings",
                              defaultMessage: "Use settings from your business profile <name>{target}</name>",
                              values: { target: l.target_agent_name, name: es },
                            }),
                            (0, s.jsx)("span", {
                              className: ee,
                              children: (0, s.jsx)(u.A, {
                                id: "businessProfiles.adAccounts.copyAgent.useExistingSettings",
                                defaultMessage: "Keep this agent\u2019s existing settings",
                              }),
                            }),
                          ],
                        }),
                      }),
                    (0, s.jsx)(X.z.Item, {
                      value: "copy",
                      block: !0,
                      children: (0, s.jsxs)("span", {
                        className: $,
                        children: [
                          (0, s.jsx)(u.A, {
                            id: "businessProfiles.adAccounts.copyAgent.useAdAccountSettings",
                            defaultMessage: "Use settings from your ad account <name>{source}</name>",
                            values: { source: l.source_agent_name, name: et },
                          }),
                          (0, s.jsx)("span", {
                            className: ee,
                            children: (0, s.jsx)(u.A, {
                              id: "businessProfiles.adAccounts.copyAgent.copySupportedSettings",
                              defaultMessage:
                                "Copy supported settings into your business profile draft, replacing matching settings",
                            }),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              })),
            (T[79] = o),
            (T[80] = L),
            (T[81] = U),
            (T[82] = F),
            (T[83] = l.source_agent_name),
            (T[84] = l.target_agent_name),
            (T[85] = j))
          : (j = T[85]),
        T[86] !== i || T[87] !== G || T[88] !== Q || T[89] !== l.target_agent_name || T[90] !== W
          ? ((v =
              "copy" === G &&
              (0, s.jsxs)("details", {
                className: "mt-2 text-sm leading-5 text-secondary",
                children: [
                  (0, s.jsx)("summary", {
                    className: "cursor-interaction font-medium text-primary",
                    children: (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.copyAgent.settingsDetails",
                      defaultMessage: "What gets copied?",
                    }),
                  }),
                  (0, s.jsx)("p", {
                    className: "mt-2",
                    children: (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.copyAgent.includedFields",
                      defaultMessage:
                        "Copies instructions, description, conversation starters, and eligible business info, header color, and standalone privacy policy URL",
                    }),
                  }),
                  (0, s.jsx)("p", {
                    className: "mt-2",
                    children: (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.copyAgent.feedAndToolDetails",
                      defaultMessage:
                        "Sync product feeds separately. Product-set filters don\u2019t transfer, so excluded products may appear. Tools, actions, and plugins don\u2019t transfer.",
                    }),
                  }),
                  (0, s.jsx)("p", {
                    className: "mt-2",
                    children: (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.copyAgent.leadFormDetails",
                      defaultMessage:
                        "A selected lead form becomes an inactive draft. Past responses stay in Ads Manager.",
                    }),
                  }),
                  (i || null != l.target_agent_name) &&
                    (0, s.jsx)("p", {
                      className: "mt-2",
                      children: (0, s.jsx)(u.A, {
                        id: "businessProfiles.adAccounts.copyAgent.retainedDraftSettings",
                        defaultMessage:
                          "An existing draft keeps its feeds, filters, tools, and lead form. Filters, tools, or forms can block previewing or publishing.",
                      }),
                    }),
                  !Q &&
                    !W &&
                    (0, s.jsx)("p", {
                      className: "mt-2",
                      children: (0, s.jsx)(u.A, {
                        id: "businessProfiles.adAccounts.copyAgent.publishDraft",
                        defaultMessage: "Publish to make changes live",
                      }),
                    }),
                ],
              })),
            (T[86] = i),
            (T[87] = G),
            (T[88] = Q),
            (T[89] = l.target_agent_name),
            (T[90] = W),
            (T[91] = v))
          : (v = T[91]),
        T[92] === Symbol.for("react.memo_cache_sentinel")
          ? ((P = (0, s.jsx)(M.Ko7, { className: "mt-0.5 text-warning" })), (T[92] = P))
          : (P = T[92]),
        T[93] !== Q || T[94] !== l.source_agent_name
          ? ((w =
              Q &&
              (0, s.jsx)(u.A, {
                id: "businessProfiles.adAccounts.copyAgent.deactivateAndPause",
                defaultMessage: "The ad account agent \u201C{source}\u201D will be deactivated",
                values: { source: l.source_agent_name },
              })),
            (T[93] = Q),
            (T[94] = l.source_agent_name),
            (T[95] = w))
          : (w = T[95]),
        T[96] !== U || T[97] !== Q || T[98] !== l.source_agent_name
          ? ((I =
              !Q &&
              U &&
              (0, s.jsx)(u.A, {
                id: "businessProfiles.adAccounts.copyAgent.deactivationEitherChoice",
                defaultMessage:
                  "Either way, the separate ad account agent (currently \u201C{source}\u201D) will be deactivated. Ads using it may be paused.",
                values: { source: l.source_agent_name },
              })),
            (T[96] = U),
            (T[97] = Q),
            (T[98] = l.source_agent_name),
            (T[99] = I))
          : (I = T[99]),
        T[100] !== U || T[101] !== Q || T[102] !== l.source_agent_name
          ? ((S =
              !Q &&
              !U &&
              (0, s.jsx)(u.A, {
                id: "businessProfiles.adAccounts.copyAgent.namedAdAccountDeactivation",
                defaultMessage:
                  "The ad account agent (currently \u201C{source}\u201D) will be deactivated. Ads using it may be paused.",
                values: { source: l.source_agent_name },
              })),
            (T[100] = U),
            (T[101] = Q),
            (T[102] = l.source_agent_name),
            (T[103] = S))
          : (S = T[103]))
      let en = "" !== G && !g && m
      ;(T[104] !== w || T[105] !== I || T[106] !== S || T[107] !== en
        ? ((C = (0, s.jsxs)("p", {
            role: "alert",
            className: "mt-3 flex items-start gap-2 text-sm leading-5 text-default",
            children: [P, (0, s.jsxs)("span", { className: "min-w-0 wrap-anywhere", children: [w, I, S, en] })],
          })),
          (T[104] = w),
          (T[105] = I),
          (T[106] = S),
          (T[107] = en),
          (T[108] = C))
        : (C = T[108]),
        T[109] !== C || T[110] !== j || T[111] !== v
          ? ((k = (0, s.jsxs)(s.Fragment, { children: [j, v, C] })),
            (T[109] = C),
            (T[110] = j),
            (T[111] = v),
            (T[112] = k))
          : (k = T[112]))
      let eo = !g && p
      return (
        T[113] !== l.retained_add_ad_account_admins
          ? ((E =
              l.retained_add_ad_account_admins &&
              (0, s.jsx)("span", {
                className: "mt-2 block",
                children: (0, s.jsx)(u.A, {
                  id: "businessProfiles.adAccounts.copyAgent.adminSharing",
                  defaultMessage:
                    "Finishing this connection also adds the ad account admins, as approved in the original connection.",
                }),
              })),
            (T[113] = l.retained_add_ad_account_admins),
            (T[114] = E))
          : (E = T[114]),
        T[115] !== n ||
        T[116] !== y ||
        T[117] !== k ||
        T[118] !== eo ||
        T[119] !== E ||
        T[120] !== Z ||
        T[121] !== A ||
        T[122] !== x ||
        T[123] !== V
          ? ((N = (0, s.jsxs)(Y, {
              ...n,
              compact: !0,
              disabled: Z,
              onConfirm: A,
              title: V,
              confirmLabel: x,
              details: k,
              children: [y, eo, E],
            })),
            (T[115] = n),
            (T[116] = y),
            (T[117] = k),
            (T[118] = eo),
            (T[119] = E),
            (T[120] = Z),
            (T[121] = A),
            (T[122] = x),
            (T[123] = V),
            (T[124] = N))
          : (N = T[124]),
        N
      )
    }
    function et(e) {
      return (0, s.jsx)("span", { className: "block font-normal wrap-anywhere", children: e }, "name")
    }
    function es(e) {
      return (0, s.jsx)("span", { className: "block font-normal wrap-anywhere", children: e }, "name")
    }
    function ea(e) {
      e?.focus()
    }
    function ei(e) {
      let n,
        t,
        i,
        o,
        c,
        l,
        r,
        f,
        m = (0, a.c)(24),
        { campaigns: g, adAccountId: p, compact: h, ineligible: _ } = e,
        b = void 0 !== _ && _,
        y = (0, d.A)()
      ;(m[0] !== b
        ? ((n = (0, s.jsx)("h3", {
            className: "text-base leading-5 font-semibold",
            children: b
              ? (0, s.jsx)(u.A, {
                  id: "businessProfiles.adAccounts.followup.ineligibleCampaigns",
                  defaultMessage: "Ineligible campaigns",
                })
              : (0, s.jsx)(u.A, {
                  id: "businessProfiles.adAccounts.followup.eligibleCampaigns",
                  defaultMessage: "Eligible campaigns",
                }),
          })),
          (m[0] = b),
          (m[1] = n))
        : (n = m[1]),
        m[2] !== g.length || m[3] !== h
          ? ((t =
              g.length > (h ? 2 : 3) &&
              (0, s.jsx)("span", {
                className: "text-xs text-secondary",
                children: (0, s.jsx)(u.A, {
                  id: "businessProfiles.adAccounts.followup.scrollCampaigns",
                  defaultMessage: "Scroll to see all {count}",
                  values: { count: g.length },
                }),
              })),
            (m[2] = g.length),
            (m[3] = h),
            (m[4] = t))
          : (t = m[4]),
        m[5] !== n || m[6] !== t
          ? ((i = (0, s.jsxs)("div", { className: "flex items-baseline justify-between gap-2", children: [n, t] })),
            (m[5] = n),
            (m[6] = t),
            (m[7] = i))
          : (i = m[7]),
        m[8] !== g.length || m[9] !== b
          ? ((o =
              b &&
              (0, s.jsx)("p", {
                className: "mt-1 text-sm leading-5 text-secondary",
                children: (0, s.jsx)(u.A, {
                  id: "businessProfiles.adAccounts.followup.pauseDedicated",
                  defaultMessage:
                    "{count, plural, one {This campaign will be paused when you connect. Recreate it in Ads Manager to use your business profile agent.} other {These campaigns will be paused when you connect. Recreate them in Ads Manager to use your business profile agent.}}",
                  values: { count: g.length },
                }),
              })),
            (m[8] = g.length),
            (m[9] = b),
            (m[10] = o))
          : (o = m[10]))
      let A = h ? "max-h-16" : "max-h-24"
      return (
        m[11] !== A
          ? ((c = (0, V.A)("mt-2 overflow-y-auto overscroll-contain rounded-xl bg-secondary-soft text-sm", A)),
            (m[11] = A),
            (m[12] = c))
          : (c = m[12]),
        m[13] !== p || m[14] !== g || m[15] !== y
          ? ((l = g.map((e) => {
              let [n, t] = e,
                a = (0, Z.KU)(p, window.location.hostname, n),
                i = g.some((e) => {
                  let [s, a] = e
                  return s !== n && a === t
                })
              return (0, s.jsx)(
                "li",
                {
                  className: "h-8 border-b border-subtle last:border-b-0",
                  children: (0, s.jsxs)(w.G, {
                    href: a,
                    initiator: "external_link",
                    openAsWebsite: !0,
                    openTarget: "external-browser",
                    appearance: "inherit",
                    underline: "hover",
                    className: "flex h-full min-w-0 items-center gap-1.5 px-3 hover:bg-secondary-ghost-hover",
                    title: t
                      ? y.formatMessage(
                          {
                            id: "businessProfiles.adAccounts.followup.campaignTitle",
                            defaultMessage: "{name} \xb7 {id}",
                          },
                          { name: t, id: n },
                        )
                      : n,
                    children: [
                      (0, s.jsx)("bdi", { className: "truncate", children: t || n }),
                      t &&
                        i &&
                        (0, s.jsx)("span", {
                          className: "shrink-0 text-xs text-secondary",
                          children: (0, s.jsx)(u.A, {
                            id: "businessProfiles.adAccounts.followup.campaignSuffix",
                            defaultMessage: "\u2026{suffix}",
                            values: { suffix: n.slice(-6) },
                          }),
                        }),
                      (0, s.jsx)(S.g, {
                        href: a,
                        openTarget: "external-browser",
                        size: 12,
                        className: "ms-auto shrink-0 text-secondary",
                      }),
                    ],
                  }),
                },
                n,
              )
            })),
            (m[13] = p),
            (m[14] = g),
            (m[15] = y),
            (m[16] = l))
          : (l = m[16]),
        m[17] !== c || m[18] !== l
          ? ((r = (0, s.jsx)("ul", { className: c, children: l })), (m[17] = c), (m[18] = l), (m[19] = r))
          : (r = m[19]),
        m[20] !== i || m[21] !== o || m[22] !== r
          ? ((f = (0, s.jsxs)("div", { className: "mt-4", children: [i, o, r] })),
            (m[20] = i),
            (m[21] = o),
            (m[22] = r),
            (m[23] = f))
          : (f = m[23]),
        f
      )
    }
    function eo(e) {
      let n,
        t = (0, a.c)(10),
        { field: i, actual: o, limit: c } = e
      if ("conversation_starters" === i) {
        let e
        return (
          t[0] !== o || t[1] !== c
            ? ((e = (0, s.jsx)(u.A, {
                id: "businessProfiles.adAccounts.copyAgent.starterCountLimit",
                defaultMessage:
                  "The Ads agent has {actual, number} conversation starters. The limit is {limit, number}. Remove starters in Ads Manager, save the agent draft, then try connecting again.",
                values: { actual: o, limit: c },
              })),
              (t[0] = o),
              (t[1] = c),
              (t[2] = e))
            : (e = t[2]),
          e
        )
      }
      if ("privacy_policy_url" === i) {
        let e
        return (
          t[3] !== o || t[4] !== c
            ? ((e = (0, s.jsx)(u.A, {
                id: "businessProfiles.adAccounts.copyAgent.privacyUrlSupport",
                defaultMessage:
                  "The agent\u2019s privacy policy URL is {actual, number} characters. The limit is {limit, number}. Contact <help>Ads Support</help> to update it.",
                values: { actual: o, limit: c, help: ec },
              })),
              (t[3] = o),
              (t[4] = c),
              (t[5] = e))
            : (e = t[5]),
          e
        )
      }
      return (
        t[6] !== o || t[7] !== i || t[8] !== c
          ? ((n = (0, s.jsx)(u.A, {
              id: "businessProfiles.adAccounts.copyAgent.editableTextLengthLimit",
              defaultMessage:
                "{field, select, instructions {The Ads agent instructions have} description {The Ads agent description has} other {A conversation starter has}} {actual, number} characters. The limit is {limit, number}. Shorten this field in Ads Manager, save the agent draft, then try connecting again.",
              values: { field: i, actual: o, limit: c },
            })),
            (t[6] = o),
            (t[7] = i),
            (t[8] = c),
            (t[9] = n))
          : (n = t[9]),
        n
      )
    }
    function ec(e) {
      return (0, s.jsx)(w.G, {
        href: "mailto:ads-support@openai.com",
        initiator: "external_link",
        openTarget: "external-browser",
        children: e,
      })
    }
    let el = g.g1P(g.YjP(), g.YjP().trim()),
      er = g.YjP().regex(/^[a-f0-9]{64}$/),
      ed = g.Ikc({
        error: g.Ikc({
          code: g.euz("business_profile_agent_copy_required"),
          agent_copy_token: g.YjP().min(1).max(4096),
          source_agent_name: g.YjP().trim().min(1),
          target_agent_name: g.YjP().trim().min(1).nullable(),
          retained_add_ad_account_admins: g.zMY().nullish(),
          retained_request_id: g.gZm().nullish(),
          agent_followup_offer: g
            .Ikc({
              ads_published: g.zMY(),
              bp_published: g.zMY(),
              campaign_count: g.aig().int().nonnegative().nullable(),
              campaign_names: el.nullish(),
              token: er,
              pause_campaign_names: el.nullish(),
              pause_token: er.nullish(),
              switch_and_pause_token: er.nullish(),
              pause_unavailable: g.zMY().nullish(),
            })
            .nullish(),
          retained_agent_followup: g.YjP().nullish(),
          retained_keep_existing_agent: g.zMY().nullish(),
        }),
      }),
      eu = g.Ikc({
        field: g.k5n([
          "instructions",
          "description",
          "conversation_starters",
          "conversation_starter",
          "privacy_policy_url",
        ]),
        actual: g.aig().int().nonnegative(),
        limit: g.aig().int().positive(),
      }),
      ef = g.Ikc({ agent_copy_text_limit: eu })
    function em(e) {
      return ef.safeParse(e).data?.agent_copy_text_limit
    }
    function eg(e) {
      if (
        R.FetchError.hasStatus(e, 409) &&
        "business_profile_agent_copy_text_limit" === e.errorCode &&
        e.diagnosticError instanceof y.rX
      )
        return em(e.diagnosticError.jsonError)
    }
    function ep(e) {
      if (R.FetchError.hasStatus(e, 409) && e.diagnosticError instanceof y.rX)
        return ed.safeParse(e.diagnosticError.json).data?.error
    }
    var eh = t.p + "assets/header-banner.212db0f9ab.png",
      e_ = t.p + "assets/520ae36faaea.svg"
    function eb() {
      let e,
        n,
        t = (0, a.c)(2)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("div", {
              className: "banner-voZZBB",
              children: (0, s.jsxs)("div", {
                className: "bannerImage-YoLwcf",
                children: [
                  (0, s.jsx)("img", { src: eh, alt: "" }),
                  (0, s.jsx)("div", { className: "bannerFade-wbH6Gx" }),
                ],
              }),
            })),
            (t[0] = e))
          : (e = t[0]),
        t[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)("div", {
              "aria-hidden": !0,
              className: "header-JyPOPv",
              children: (0, s.jsxs)("div", {
                className: "canvas-S909EV",
                children: [
                  e,
                  (0, s.jsx)("div", {
                    className: "logo-IDWWUK",
                    children: (0, s.jsx)("img", { src: e_, alt: "", className: "dark:invert" }),
                  }),
                  (0, s.jsx)("div", { className: "fade-HLDbkV" }),
                ],
              }),
            })),
            (t[1] = n))
          : (n = t[1]),
        n
      )
    }
    var ey = t("JYBD"),
      eA = t("QJBO"),
      ex = t("UbDh")
    function ej(e) {
      let n,
        t,
        i,
        l,
        d,
        f,
        g,
        b,
        y,
        A,
        x,
        j,
        v,
        P,
        w,
        I,
        S,
        M,
        C,
        N,
        T,
        F,
        R,
        D = (0, a.c)(96),
        { authority: U, adAccountId: L, children: G, legacyRow: B, onLinkChanged: z, adminFailureMessage: H } = e,
        K = (0, c.gh)(E.u),
        Q = (0, _.As)(),
        Y = (0, c.Ul)(k.s),
        W = (0, m.$P)("/auth/login"),
        X = (0, c.Ul)(ex.cX)
      D[0] !== L || D[1] !== U ? ((n = { ...U, adAccountId: L }), (D[0] = L), (D[1] = U), (D[2] = n)) : (n = D[2])
      let V = n
      D[3] !== Q || D[4] !== U ? ((t = !Q.isLoading && (0, h.s)(Q, U)), (D[3] = Q), (D[4] = U), (D[5] = t)) : (t = D[5])
      let Z = t,
        J = Y && Z
      D[6] !== J ? ((i = { enabled: J }), (D[6] = J), (D[7] = i)) : (i = D[7])
      let { data: $, error: ee, refetch: en, isFetching: et, isSuccess: es } = (0, c._U)(eA.nu, V, i)
      ;(D[8] !== U || D[9] !== Z || D[10] !== K || D[11] !== V
        ? ((l = async (e) => {
            let { step: n, token: t, operationId: s } = e
            if (!Z || (0, ex.yD)(K.get(p.PO), U)) throw Error("The account changed before retrying enrollment.")
            return (0, eA.JA)(V, s, n, t)
          }),
          (D[8] = U),
          (D[9] = Z),
          (D[10] = K),
          (D[11] = V),
          (D[12] = l))
        : (l = D[12]),
        D[13] !== z || D[14] !== en || D[15] !== K || D[16] !== V
          ? ((d = async (e) => {
              let n = (0, eA.gp)(V)
              ;(await K.queryClient.cancelQueries({ queryKey: n, exact: !0 }),
                "connected" === e.status ? K.queryClient.setQueryData(n, e) : (z(), await en()))
            }),
            (D[13] = z),
            (D[14] = en),
            (D[15] = K),
            (D[16] = V),
            (D[17] = d))
          : (d = D[17]),
        D[18] !== en
          ? ((f = () => {
              en()
            }),
            (D[18] = en),
            (D[19] = f))
          : (f = D[19]),
        D[20] !== l || D[21] !== d || D[22] !== f
          ? ((g = { retry: !1, mutationFn: l, onSuccess: d, onError: f }),
            (D[20] = l),
            (D[21] = d),
            (D[22] = f),
            (D[23] = g))
          : (g = D[23]))
      let ea = (0, o.n)(g)
      if (
        (D[24] !== L || D[25] !== U || D[26] !== Z || D[27] !== $ || D[28] !== K
          ? ((y = () => {
              if (!Z || $?.status !== "connected") return
              let e = K.get(eA.JQ).find(
                (e) => (0, ex.Kk)(e, U) && e.adAccountId === L && e.requestId === $.operation_id,
              )
              null != e && (0, eA.HE)(K, e)
            }),
            (b = [L, U, Z, $, K]),
            (D[24] = L),
            (D[25] = U),
            (D[26] = Z),
            (D[27] = $),
            (D[28] = K),
            (D[29] = b),
            (D[30] = y))
          : ((b = D[29]), (y = D[30])),
        (0, r.useEffect)(y, b),
        es && null == $)
      )
        return B
      if (!Z) return G
      D[31] !== $ ? ((A = $ ?? {}), (D[31] = $), (D[32] = A)) : (A = D[32])
      let {
        profile_roster_status: ei,
        profile_roster_retry_token: eo,
        ad_account_admins_status: ec,
        ad_account_admins_retry_token: el,
      } = A
      ;(D[33] !== eo || D[34] !== ei
        ? ((x = { step: "profile_roster", status: ei, token: eo, label: eP.rosterStatus, retryLabel: eP.retryRoster }),
          (D[33] = eo),
          (D[34] = ei),
          (D[35] = x))
        : (x = D[35]),
        D[36] !== el || D[37] !== ec
          ? ((j = {
              step: "ad_account_admins",
              status: ec,
              token: el,
              label: eP.adminsStatus,
              retryLabel: eP.retryAdmins,
            }),
            (D[36] = el),
            (D[37] = ec),
            (D[38] = j))
          : (j = D[38]),
        D[39] !== x || D[40] !== j ? ((v = [x, j]), (D[39] = x), (D[40] = j), (D[41] = v)) : (v = D[41]))
      let er = v
      D[42] !== $?.operation_id || D[43] !== ea.variables || D[44] !== er
        ? ((P = er.filter((e) => {
            let { step: n, status: t } = e
            return (
              null != t &&
              "skipped" !== t &&
              ("succeeded" !== t || (ea.variables?.step === n && ea.variables.operationId === $?.operation_id))
            )
          })),
          (D[42] = $?.operation_id),
          (D[43] = ea.variables),
          (D[44] = er),
          (D[45] = P))
        : (P = D[45])
      let ed = P,
        eu =
          null != $ &&
          (ed.length > 0 ||
            "needs_publish" === $.followup_status ||
            "pending" === $.campaign_updates_status ||
            "failed" === $.campaign_updates_status),
        ef = ea.variables,
        em = ef?.step === "profile_roster" ? eo : el,
        eg = ee ?? (ef?.token === em ? ea.error : null)
      D[46] !== L || D[47] !== U.profileId || D[48] !== eg
        ? ((w = (0, O.ID)(eg, U.profileId, L)), (D[46] = L), (D[47] = U.profileId), (D[48] = eg), (D[49] = w))
        : (w = D[49])
      let ep = w,
        eh = ep?.kind === "challenge" ? ep.challenge : null,
        e_ = er.some(ev)
      D[50] !== eg || D[51] !== e_ || D[52] !== ep
        ? ((I = null != ep ? "tenant_policy" : ((0, ex.Di)(eg) ?? (e_ ? "session" : null))),
          (D[50] = eg),
          (D[51] = e_),
          (D[52] = ep),
          (D[53] = I))
        : (I = D[53])
      let eb = I,
        ey = eh?.tenant_id ?? $?.tenant_id
      D[54] !== ey ? ((S = (0, O.t7)(ey)), (D[54] = ey), (D[55] = S)) : (S = D[55])
      let ej = S,
        ew = eh?.reauthentication ?? $?.reauthentication,
        eI = X?.status === "signing-in"
      D[56] !== U || D[57] !== W || D[58] !== eb || D[59] !== en || D[60] !== ea || D[61] !== K || D[62] !== ej
        ? ((M = async () => {
            null != eb &&
              (await (0, ex.F0)(K, U, null != ej ? "tenant_policy" : eb, W, void 0, void 0, void 0, ej ?? void 0),
              K.get(ex.cX)?.status === "success" && (ea.reset(), en()))
          }),
          (D[56] = U),
          (D[57] = W),
          (D[58] = eb),
          (D[59] = en),
          (D[60] = ea),
          (D[61] = K),
          (D[62] = ej),
          (D[63] = M))
        : (M = D[63])
      let eS = M
      return (
        D[64] !== H ||
        D[65] !== $ ||
        D[66] !== ee ||
        D[67] !== et ||
        D[68] !== ea ||
        D[69] !== eu ||
        D[70] !== eI ||
        D[71] !== ed
          ? ((C =
              eu &&
              (0, s.jsxs)("div", {
                className: "flex flex-col gap-1 text-sm text-secondary",
                children: [
                  (0, s.jsx)("p", {
                    className: "font-medium text-default",
                    children: (0, s.jsx)(u.A, { ...eP.connected }),
                  }),
                  "needs_publish" === $.followup_status &&
                    (0, s.jsx)("p", {
                      role: "alert",
                      children: (0, s.jsx)(u.A, {
                        id: "businessProfiles.adAccounts.campaigns.publishFailed",
                        defaultMessage:
                          "Your agent wasn\u2019t published. Publish it in Agent builder, then finish any switches you chose in Ads Manager.",
                      }),
                    }),
                  "pending" === $.campaign_updates_status &&
                    null == ee &&
                    (0, s.jsx)("p", {
                      role: "status",
                      children: (0, s.jsx)(u.A, {
                        id: "businessProfiles.adAccounts.campaigns.pending",
                        defaultMessage: "Campaign updates pending",
                      }),
                    }),
                  "failed" === $.campaign_updates_status &&
                    (0, s.jsx)("p", {
                      role: "alert",
                      children: (0, s.jsx)(u.A, {
                        id: "businessProfiles.adAccounts.campaigns.failed",
                        defaultMessage:
                          "Some campaigns couldn\u2019t be updated. Check campaign status and agent assignments in Ads Manager.",
                      }),
                    }),
                  ed.map((e) => {
                    let { step: n, status: t, token: a, label: i, retryLabel: o } = e,
                      c = "ad_account_admins" === n && "failed" === t && null != $.reason ? H($.reason) : null
                    return (0, s.jsxs)(
                      "div",
                      {
                        className: "flex flex-wrap items-center justify-between gap-2",
                        children: [
                          (0, s.jsx)("span", {
                            children:
                              "needs_reauth" !== t || a
                                ? (0, s.jsx)(u.A, { ...(c ?? i), values: { status: t } })
                                : (0, s.jsx)(u.A, {
                                    id: "businessProfiles.adAccounts.enrollment.initiatorSignIn",
                                    defaultMessage:
                                      "The person who connected this account needs to sign in to finish updating access",
                                  }),
                          }),
                          ("failed" === t || "needs_reauth" === t) &&
                            a &&
                            (0, s.jsx)(q.d, {
                              type: "button",
                              size: "dialog",
                              color: "outlineGhost",
                              disabled: ea.isPending || et || !!ee || eI,
                              onClick: () => ea.mutate({ step: n, token: a, operationId: $.operation_id }),
                              children: (0, s.jsx)(u.A, { ...o }),
                            }),
                        ],
                      },
                      n,
                    )
                  }),
                ],
              })),
            (D[64] = H),
            (D[65] = $),
            (D[66] = ee),
            (D[67] = et),
            (D[68] = ea),
            (D[69] = eu),
            (D[70] = eI),
            (D[71] = ed),
            (D[72] = C))
          : (C = D[72]),
        D[73] !== U || D[74] !== ew || D[75] !== eb || D[76] !== X || D[77] !== eS || D[78] !== eI
          ? ((N =
              null != eb && "no_compatible_method" !== ew && "unavailable" !== ew
                ? (0, s.jsxs)("div", {
                    className: "flex flex-wrap items-center gap-2",
                    children: [
                      X?.status === "error" && (0, ex.Kk)(X.authority, U)
                        ? (0, s.jsx)("span", { role: "alert", children: (0, s.jsx)(u.A, { ...eP.signInFailed }) })
                        : null,
                      (0, s.jsx)(q.d, {
                        type: "button",
                        size: "dialog",
                        color: "outlineGhost",
                        disabled: eI,
                        onClick: () => void eS(),
                        children: (0, s.jsx)(u.A, { ...eP.signIn }),
                      }),
                    ],
                  })
                : null),
            (D[73] = U),
            (D[74] = ew),
            (D[75] = eb),
            (D[76] = X),
            (D[77] = eS),
            (D[78] = eI),
            (D[79] = N))
          : (N = D[79]),
        D[80] !== ew
          ? ((T =
              "no_compatible_method" === ew &&
              (0, s.jsx)("p", { role: "alert", children: (0, s.jsx)(u.A, { ...eP.noMethod }) })),
            (D[80] = ew),
            (D[81] = T))
          : (T = D[81]),
        D[82] !== ew ||
        D[83] !== $?.campaign_updates_status ||
        D[84] !== ee ||
        D[85] !== eg ||
        D[86] !== et ||
        D[87] !== en ||
        D[88] !== ea
          ? ((F =
              (null != eg || "unavailable" === ew) &&
              (0, s.jsxs)("div", {
                className: "flex flex-wrap items-center gap-2",
                children: [
                  (0, s.jsx)("span", {
                    role: "alert",
                    children:
                      null != ee && $?.campaign_updates_status === "pending"
                        ? (0, s.jsx)(u.A, {
                            id: "businessProfiles.adAccounts.campaigns.readError",
                            defaultMessage: "Couldn\u2019t check campaign progress",
                          })
                        : (0, s.jsx)(u.A, { ...(null != ee ? eP.readError : eP.retryError) }),
                  }),
                  (0, s.jsx)(q.d, {
                    type: "button",
                    size: "dialog",
                    color: "outlineGhost",
                    disabled: et,
                    onClick: () => {
                      ;(ea.reset(), en())
                    },
                    children: (0, s.jsx)(u.A, { ...eP.refresh }),
                  }),
                ],
              })),
            (D[82] = ew),
            (D[83] = $?.campaign_updates_status),
            (D[84] = ee),
            (D[85] = eg),
            (D[86] = et),
            (D[87] = en),
            (D[88] = ea),
            (D[89] = F))
          : (F = D[89]),
        D[90] !== G || D[91] !== C || D[92] !== N || D[93] !== T || D[94] !== F
          ? ((R = (0, s.jsxs)("div", { className: "flex flex-col gap-2", children: [G, C, N, T, F] })),
            (D[90] = G),
            (D[91] = C),
            (D[92] = N),
            (D[93] = T),
            (D[94] = F),
            (D[95] = R))
          : (R = D[95]),
        R
      )
    }
    function ev(e) {
      let { status: n, token: t } = e
      return "needs_reauth" === n && !!t
    }
    let eP = (0, f.YK)({
      connected: { id: "businessProfiles.adAccounts.enrollment.connected", defaultMessage: "Connected" },
      rosterStatus: {
        id: "businessProfiles.adAccounts.enrollment.rosterStatus",
        defaultMessage:
          "{status, select, pending {Business profile admin access is queued.} running {Updating business profile admin access\u2026} succeeded {Business profile admin access updated.} needs_reauth {Sign in again to update business profile admin access.} other {Business profile admin access could not be updated.}}",
      },
      adminsStatus: {
        id: "businessProfiles.adAccounts.enrollment.adminsStatus",
        defaultMessage:
          "{status, select, pending {Ad account admin sharing is queued.} running {Sharing profile access with ad account admins\u2026} succeeded {Profile access shared with ad account admins.} needs_reauth {Sign in again to share access with ad account admins.} other {Access could not be shared with ad account admins.}}",
      },
      retryRoster: {
        id: "businessProfiles.adAccounts.enrollment.retryRoster",
        defaultMessage: "Retry profile admin access",
      },
      retryAdmins: {
        id: "businessProfiles.adAccounts.enrollment.retryAdmins",
        defaultMessage: "Retry ad account admin sharing",
      },
      signIn: { id: "businessProfiles.adAccounts.enrollment.signIn", defaultMessage: "Sign in again" },
      signInFailed: {
        id: "businessProfiles.adAccounts.enrollment.signInFailed",
        defaultMessage: "Sign-in was unsuccessful. Try again.",
      },
      noMethod: {
        id: "businessProfiles.adAccounts.enrollment.noMethod",
        defaultMessage: "Your organization has no compatible sign-in method for this request.",
      },
      readError: {
        id: "businessProfiles.adAccounts.enrollment.readError",
        defaultMessage: "Couldn\u2019t check admin enrollment.",
      },
      retryError: {
        id: "businessProfiles.adAccounts.enrollment.retryError",
        defaultMessage: "The enrollment retry could not be confirmed.",
      },
      refresh: { id: "businessProfiles.adAccounts.enrollment.refresh", defaultMessage: "Refresh status" },
    })
    var ew = t("VNnP"),
      eI = t("kvmP"),
      eS = t("FQ6U")
    function eM() {
      let e,
        n = (0, a.c)(1)
      return (
        n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(u.A, {
              id: "businessProfiles.adAccounts.confirmPriorDisconnect",
              defaultMessage: "Confirm disconnection",
            })),
            (n[0] = e))
          : (e = n[0]),
        e
      )
    }
    function eC(e) {
      var n, t, i
      let d,
        f,
        g,
        y,
        x,
        j,
        P,
        w,
        I,
        S,
        M,
        C,
        k,
        L,
        G,
        B,
        K,
        Q,
        Y,
        W,
        X,
        V,
        Z,
        J,
        $,
        ee,
        en,
        et,
        es,
        ea,
        ei,
        eo,
        ec,
        el,
        er,
        ed,
        eu = (0, a.c)(144),
        { intent: ef, account: em, onBack: eg, onCompleted: ep } = e,
        eh = (0, c.gh)(E.u)
      eu[0] === Symbol.for("react.memo_cache_sentinel") ? ((d = U.oD), (eu[0] = d)) : (d = eu[0])
      let e_ = (0, N.Zj)(d),
        eb = (0, _.As)(),
        eA = (0, F.a)(),
        ej = (0, m.$P)("/auth/login"),
        [ev, eP] = (0, r.useState)(!1),
        { authority: ew, adAccountId: eC, action: eN, operationId: eT, expectedPrimaryRevision: eF } = ef
      eu[1] !== eC || eu[2] !== ew || eu[3] !== e_
        ? ((f = { authority: ew, separateConnectionRecovery: e_, passive: !0, selectedAdAccountId: eC }),
          (eu[1] = eC),
          (eu[2] = ew),
          (eu[3] = e_),
          (eu[4] = f))
        : (f = eu[4])
      let eR = f,
        { data: eD, error: eO, isFetching: eU, refetch: eq } = (0, c._U)(eS.fI, eR),
        eL = (0, c.Ul)(ex.cX),
        eG = (0, ey.Qw)(eD, ew, eC)
      eu[5] !== eb || eu[6] !== ew ? ((g = (0, h.s)(eb, ew)), (eu[5] = eb), (eu[6] = ew), (eu[7] = g)) : (g = eu[7])
      let eB = g
      eu[8] !== eC || eu[9] !== ew.profileId || eu[10] !== eD
        ? ((y =
            eD?.business_profile_id === ew.profileId
              ? eD.accounts.find((e) => {
                  let { id: n } = e
                  return n === eC
                })
              : void 0),
          (eu[8] = eC),
          (eu[9] = ew.profileId),
          (eu[10] = eD),
          (eu[11] = y))
        : (y = eu[11])
      let ez = y,
        eH = ez?.name ?? em?.name ?? null,
        eK = eL?.status === "signing-in",
        eQ = null != eG && (0, ey.iK)(ef, eG),
        eY = (0, ey.Q1)(ew, eD)
      eu[12] !== eC || eu[13] !== eY ? ((x = eY.get(eC)), (eu[12] = eC), (eu[13] = eY), (eu[14] = x)) : (x = eu[14])
      let eW = x,
        eX = "disconnect" === eN && eW?.operationId === eT && eW.expectedPrimaryRevision === eF,
        eV =
          eB &&
          null != eG &&
          (eX ||
            ((eD?.can_connect === !0 ||
              eD?.can_connect_secondary === !0 ||
              eQ ||
              (0, T.E)(eG.state, "disconnecting", "reconnecting")) &&
              (0, ey.o3)(ef, eG))),
        eZ = "disconnect" === eN && eG?.state === "connected" && "available" !== eG.disconnect_readiness,
        eJ = eV && !eZ
      ;(eu[15] !== eN ||
      eu[16] !== eC ||
      eu[17] !== ew ||
      eu[18] !== eF ||
      eu[19] !== ef ||
      eu[20] !== eT ||
      eu[21] !== eR ||
      eu[22] !== eh
        ? ((j = async () => {
            let e = eh.get(eS.fI, eR),
              n = (0, ey.Qw)(e.data, ew, eC),
              t = "disconnect" === eN && n?.state === "disconnected" && (0, ey.Eq)(eh, ef),
              s = eh.get(p.PO)
            if (
              s.authLoading ||
              s.authenticatedAccountId !== ew.accountId ||
              s.userId !== ew.userId ||
              (0, ex.yD)(s, ew) ||
              null != e.error ||
              e.isFetching ||
              null == n ||
              (!t &&
                ((e.data?.can_connect !== !0 &&
                  e.data?.can_connect_secondary !== !0 &&
                  !(0, ey.iK)(ef, n) &&
                  !(0, T.E)(n.state, "disconnecting", "reconnecting")) ||
                  !(0, ey.o3)(ef, n))) ||
              ((0, ey.iK)(ef, n) && !(0, ey.Eq)(eh, ef)) ||
              ("disconnect" === eN && "connected" === n.state && "available" !== n.disconnect_readiness)
            )
              throw new R.FetchError("Connection changed", 409)
            let a = "disconnect" === eN ? eF.replace(/^confirm-v1:/, "connected" === n.state ? "release-v1:" : "") : eF
            ;(0, ey.Gk)(eh, ef)
            let i = await b.Request.safePost(
              "/chat/frontend/v1/business-profiles/{business_profile_id}/ad-accounts/connection-lifecycle",
              {
                parameters: { path: { business_profile_id: ew.profileId } },
                requestBody: { ad_account_id: eC, action: eN, operation_id: eT, expected_primary_revision: a },
                additionalHeaders: {
                  "ChatGPT-Account-ID": ew.accountId,
                  [l.zBc]: ew.accountId,
                  "x-openai-use-sheep": "1",
                },
                expectedIdentity: { accountId: ew.accountId, userId: ew.userId },
                expectedResourceId: eC,
                expectedErrorStatuses: [401, 403, 404, 409, 422, 503],
                authRecovery: "passive",
                retry: "never",
              },
            )
            if (
              "business-profile-ad-account-lifecycle-v1" !== i.protocol ||
              i.business_profile_id !== ew.profileId ||
              i.ad_account_id !== eC ||
              i.action !== eN ||
              i.operation_id !== eT ||
              i.state !== ("disconnect" === eN ? "disconnected" : "connected") ||
              "string" != typeof i.primary_revision ||
              0 === i.primary_revision.length ||
              i.primary_revision.length > 256
            )
              throw new R.FetchError("Connection completion could not be confirmed", 503)
            return i
          }),
          (eu[15] = eN),
          (eu[16] = eC),
          (eu[17] = ew),
          (eu[18] = eF),
          (eu[19] = ef),
          (eu[20] = eT),
          (eu[21] = eR),
          (eu[22] = eh),
          (eu[23] = j))
        : (j = eu[23]),
        eu[24] !== em?.icon_url ||
        eu[25] !== eH ||
        eu[26] !== eN ||
        eu[27] !== eC ||
        eu[28] !== ew ||
        eu[29] !== ef ||
        eu[30] !== eA ||
        eu[31] !== ep ||
        eu[32] !== eh ||
        eu[33] !== ez?.icon_url
          ? ((P = async (e) => {
              ;((0, ey.Hy)(eh, ef), "disconnect" === eN && (0, ex.pW)(eh, ew, eC))
              let n = [!1, !0].map((e) => ({ authority: ew, separateConnectionRecovery: e })),
                t = { authority: ew, separateConnectionRecovery: !0 }
              await Promise.all([
                ...n.map((e) => eh.query.cancel(eS.fI, e, { exact: !0 })),
                eh.query.cancel(eS.c6, t, { exact: !0 }),
              ])
              let s = !(0, ex.yD)(eh.get(p.PO), ew),
                a = "reconnect" === eN ? { id: eC, name: eH, icon_url: ez?.icon_url ?? em?.icon_url ?? null } : void 0
              if (s) {
                for (let t of n) eh.query.setData(eS.fI, t, (n) => ek(n, ef, e.primary_revision, a))
                eh.query.setData(eS.c6, t, (n) => ek(n, ef, e.primary_revision))
              }
              for (let e of n)
                (eh.query.invalidate(eS.xP, e, { refetchType: "none" }),
                  eh.query.invalidate(eS.fI, e, { exact: !0, refetchType: s ? "active" : "none" }),
                  eh.query.invalidate(eS.fI, { ...e, passive: !0, selectedAdAccountId: eC }, { refetchType: "none" }))
              ;(eh.query.invalidate(eS.c6, t, { refetchType: s ? "active" : "none" }),
                (0, z.xz)(eh.queryClient, ew.accountId, ew.profileId),
                eA() && s && ep(a))
            }),
            (eu[24] = em?.icon_url),
            (eu[25] = eH),
            (eu[26] = eN),
            (eu[27] = eC),
            (eu[28] = ew),
            (eu[29] = ef),
            (eu[30] = eA),
            (eu[31] = ep),
            (eu[32] = eh),
            (eu[33] = ez?.icon_url),
            (eu[34] = P))
          : (P = eu[34]),
        eu[35] !== ew || eu[36] !== eh
          ? ((w = async (e, n) => {
              eh.queryClient.resetQueries({ queryKey: (0, H.zl)(ew).queryKey, exact: !0 })
              let t = { queryKey: (0, eI.VX)(ew), exact: !0 }
              ;(await eh.queryClient.cancelQueries(t),
                eh.queryClient.invalidateQueries(
                  null == n ? t : { queryKey: ["business-profiles", ew.accountId, ew.profileId] },
                ))
            }),
            (eu[35] = ew),
            (eu[36] = eh),
            (eu[37] = w))
          : (w = eu[37]),
        eu[38] !== j || eu[39] !== P || eu[40] !== w
          ? ((I = { mutationFn: j, onSuccess: P, onSettled: w, retry: !1, gcTime: 0 }),
            (eu[38] = j),
            (eu[39] = P),
            (eu[40] = w),
            (eu[41] = I))
          : (I = eu[41]))
      let { mutate: e$, error: e0, isPending: e1, reset: e2 } = (0, o.n)(I),
        e3 = eO ?? e0
      eu[42] !== eC || eu[43] !== e3 || eu[44] !== ew.profileId
        ? ((S = (0, O.ID)(e3, ew.profileId, eC)), (eu[42] = eC), (eu[43] = e3), (eu[44] = ew.profileId), (eu[45] = S))
        : (S = eu[45])
      let e4 = S,
        e5 = e4?.kind === "challenge" ? e4.challenge : null,
        e6 = e5?.reauthentication,
        e7 = "no_compatible_method" === e6,
        e8 = e3 instanceof R.FetchError && (401 === e3.status || "available" === e6)
      eu[46] !== e0 ? ((M = R.FetchError.hasStatus(e0, 409)), (eu[46] = e0), (eu[47] = M)) : (M = eu[47])
      let e9 = M
      eu[48] !== e3 || eu[49] !== e4
        ? ((C = R.FetchError.hasStatus(e3, 403) && null == e4), (eu[48] = e3), (eu[49] = e4), (eu[50] = C))
        : (C = eu[50])
      let ne = C,
        nn = null == eO && !eU,
        nt = null != eD && nn && !eV,
        ns = e1 || eK,
        na = e7 || ne,
        ni = !eB || ns,
        no = !eJ || eU || ns || na || e9
      eu[51] === Symbol.for("react.memo_cache_sentinel")
        ? ((k = (0, s.jsx)(u.A, { id: "businessProfiles.adAccounts.lifecycleRefresh", defaultMessage: "Refresh" })),
          (eu[51] = k))
        : (k = eu[51])
      let nc = k,
        nl =
          ((n = eN),
          (t = eX),
          (i = eQ),
          t
            ? {
                title: (0, s.jsx)(u.A, {
                  id: "businessProfiles.adAccounts.finishDisconnectTitle",
                  defaultMessage: "Confirm disconnection?",
                }),
                submit: (0, s.jsx)(eM, {}),
              }
            : "disconnect" === n
              ? {
                  title: (0, s.jsx)(u.A, {
                    id: "businessProfiles.adAccounts.disconnectTitle",
                    defaultMessage: "Disconnect ad account?",
                  }),
                  submit: (0, s.jsx)(u.A, {
                    id: "businessProfiles.adAccounts.confirmDisconnect",
                    defaultMessage: "Disconnect",
                  }),
                }
              : {
                  title: i
                    ? (0, s.jsx)(u.A, {
                        id: "businessProfiles.adAccounts.finishReconnectTitle",
                        defaultMessage: "Finish reconnecting ad account?",
                      })
                    : (0, s.jsx)(u.A, {
                        id: "businessProfiles.adAccounts.reconnectTitle",
                        defaultMessage: "Reconnect ad account?",
                      }),
                  submit: (0, s.jsx)(u.A, {
                    id: "businessProfiles.adAccounts.confirmReconnect",
                    defaultMessage: "Reconnect",
                  }),
                })
      eu[52] !== ew ||
      eu[53] !== e8 ||
      eu[54] !== e5 ||
      eu[55] !== ef ||
      eu[56] !== eA ||
      eu[57] !== ej ||
      eu[58] !== e2 ||
      eu[59] !== eh ||
      eu[60] !== ni
        ? ((L = async () => {
            if (!e8 || ni) return
            let e = (0, ey.Cv)(eh, ef)
            null == e
              ? eP(!0)
              : (await (0, ex.F0)(
                  eh,
                  ew,
                  null == e5 ? "session" : "tenant_policy",
                  ej,
                  void 0,
                  void 0,
                  void 0,
                  e5?.tenant_id,
                  void 0,
                  void 0,
                  e,
                ),
                eA() && (eh.get(ex.cX)?.status === "success" ? (e2(), eP(!1)) : eP(!0)))
          }),
          (eu[52] = ew),
          (eu[53] = e8),
          (eu[54] = e5),
          (eu[55] = ef),
          (eu[56] = eA),
          (eu[57] = ej),
          (eu[58] = e2),
          (eu[59] = eh),
          (eu[60] = ni),
          (eu[61] = L))
        : (L = eu[61])
      let nr = L
      return (
        eu[62] !== e$ || eu[63] !== no
          ? ((G = (e) => {
              ;(e.preventDefault(), no || e$())
            }),
            (eu[62] = e$),
            (eu[63] = no),
            (eu[64] = G))
          : (G = eu[64]),
        eu[65] !== nl.title
          ? ((B = (0, s.jsx)(v.L3, { children: nl.title })), (eu[65] = nl.title), (eu[66] = B))
          : (B = eu[66]),
        eu[67] !== eH
          ? ((K = eH ? (0, s.jsx)("p", { className: "text-sm text-default", children: eH }) : null),
            (eu[67] = eH),
            (eu[68] = K))
          : (K = eu[68]),
        eu[69] !== eC
          ? ((Q = (0, s.jsx)("p", { className: "text-sm text-secondary select-text", children: eC })),
            (eu[69] = eC),
            (eu[70] = Q))
          : (Q = eu[70]),
        eu[71] !== K || eu[72] !== Q
          ? ((Y = (0, s.jsxs)("div", { children: [K, Q] })), (eu[71] = K), (eu[72] = Q), (eu[73] = Y))
          : (Y = eu[73]),
        eu[74] !== eN
          ? ((W =
              "disconnect" === eN
                ? (0, s.jsx)(A.l, {
                    type: "warning",
                    role: "alert",
                    variant: "callout",
                    content: (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.disconnectAccessWarning",
                      defaultMessage:
                        "If ownership changes, anyone who only has access through the ad account\u2019s organization will lose access to this profile. Agent ads may stop running, and this ad account\u2019s Agent builder will be unavailable until you reconnect.",
                    }),
                  })
                : null),
            (eu[74] = eN),
            (eu[75] = W))
          : (W = eu[75]),
        eu[76] !== eN || eu[77] !== eQ
          ? ((X =
              "reconnect" === eN && eQ
                ? (0, s.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.finishReconnectDescription",
                      defaultMessage: "Retry to confirm the connection you already started",
                    }),
                  })
                : null),
            (eu[76] = eN),
            (eu[77] = eQ),
            (eu[78] = X))
          : (X = eu[78]),
        eu[79] !== eN || eu[80] !== eQ
          ? ((V =
              "reconnect" !== eN || eQ
                ? null
                : (0, s.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.reconnectDescription",
                      defaultMessage: "Reconnect this ad account to the same business profile and shared agent",
                    }),
                  })),
            (eu[79] = eN),
            (eu[80] = eQ),
            (eu[81] = V))
          : (V = eu[81]),
        eu[82] !== eN
          ? ((Z = (0, s.jsx)("p", {
              className: "text-sm text-secondary",
              children:
                "disconnect" === eN
                  ? (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.disconnectOwnership",
                      defaultMessage:
                        "If you connected a directly owned profile to Ads, disconnecting the last primary ad account may return the profile to its direct owner. Disconnecting a secondary account or a workspace-owned profile leaves ownership unchanged. Saved content stays with the profile, including edits made while the organization owned it. Ad account details stop syncing.",
                    })
                  : (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.reconnectOwnership",
                      defaultMessage:
                        "Your saved agent content stays. Reconnecting a primary ad account can make its organization the owner of this profile again.",
                    }),
            })),
            (J =
              "disconnect" === eN
                ? (0, s.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.disconnectLeadSync",
                      defaultMessage:
                        "If this ad account is used for Lead Sync, disconnecting can stop lead delivery. After reconnecting, check Lead Sync. You may need to set it up again.",
                    }),
                  })
                : null),
            (eu[82] = eN),
            (eu[83] = Z),
            (eu[84] = J))
          : ((Z = eu[83]), (J = eu[84])),
        eu[85] !== eZ ||
        eu[86] !== eG?.disconnect_readiness ||
        eu[87] !== nn ||
        eu[88] !== eq ||
        eu[89] !== nc ||
        eu[90] !== eV
          ? (($ =
              eV && eZ && nn
                ? (0, s.jsx)(A.l, {
                    type: "error",
                    role: "alert",
                    variant: "callout",
                    content: (0, s.jsx)(eE, { migrationRequired: eG?.disconnect_readiness === "migration_required" }),
                    primaryCtaText: nc,
                    primaryCtaColor: "outlineGhost",
                    onPrimaryCtaClick: () => void eq(),
                  })
                : null),
            (eu[85] = eZ),
            (eu[86] = eG?.disconnect_readiness),
            (eu[87] = nn),
            (eu[88] = eq),
            (eu[89] = nc),
            (eu[90] = eV),
            (eu[91] = $))
          : ($ = eu[91]),
        eu[92] !== na || eu[93] !== e8 || eu[94] !== eO || eu[95] !== eq || eu[96] !== nc
          ? ((ee =
              null == eO || e8 || na
                ? null
                : (0, s.jsx)(A.l, {
                    type: "error",
                    role: "alert",
                    variant: "callout",
                    content: (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.lifecycleReadError",
                      defaultMessage: "Couldn\u2019t check this connection. Refresh before continuing",
                    }),
                    primaryCtaText: nc,
                    primaryCtaColor: "outlineGhost",
                    onPrimaryCtaClick: () => void eq(),
                  })),
            (eu[92] = na),
            (eu[93] = e8),
            (eu[94] = eO),
            (eu[95] = eq),
            (eu[96] = nc),
            (eu[97] = ee))
          : (ee = eu[97]),
        eu[98] !== nt || eu[99] !== e9
          ? ((en =
              nt || e9
                ? (0, s.jsx)(A.l, {
                    type: "error",
                    role: "alert",
                    variant: "callout",
                    content: (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.lifecycleChanged",
                      defaultMessage:
                        "This connection changed. Go back and review its current status before trying again",
                    }),
                  })
                : null),
            (eu[98] = nt),
            (eu[99] = e9),
            (eu[100] = en))
          : (en = eu[100]),
        eu[101] !== e7
          ? ((et = e7
              ? (0, s.jsx)(A.l, {
                  type: "error",
                  role: "alert",
                  variant: "callout",
                  content: (0, s.jsxs)("div", {
                    className: "flex flex-col gap-3",
                    children: [
                      (0, s.jsx)(u.A, {
                        id: "businessProfiles.adAccounts.lifecycleNoCompatible",
                        defaultMessage:
                          "The sign-in requirements don\u2019t match. Try a different ChatGPT workspace or contact your administrator",
                      }),
                      (0, s.jsx)(D.U, {}),
                    ],
                  }),
                })
              : null),
            (eu[101] = e7),
            (eu[102] = et))
          : (et = eu[102]),
        eu[103] !== ne
          ? ((es = ne
              ? (0, s.jsx)(A.l, {
                  type: "error",
                  role: "alert",
                  variant: "callout",
                  content: (0, s.jsx)(u.A, {
                    id: "businessProfiles.adAccounts.lifecyclePermission",
                    defaultMessage: "You need admin access to this business profile and ad account",
                  }),
                })
              : null),
            (eu[103] = ne),
            (eu[104] = es))
          : (es = eu[104]),
        eu[105] !== na || eu[106] !== e8 || eu[107] !== e9 || eu[108] !== e0
          ? ((ea =
              (null == e0 && !e8) || e9 || na
                ? null
                : (0, s.jsx)(A.l, {
                    type: "error",
                    role: "alert",
                    variant: "callout",
                    content: e8
                      ? (0, s.jsx)(u.A, {
                          id: "businessProfiles.adAccounts.lifecycleSignInRequired",
                          defaultMessage: "Sign in again, then review and confirm this action",
                        })
                      : (0, s.jsx)(u.A, {
                          id: "businessProfiles.adAccounts.lifecycleUnconfirmed",
                          defaultMessage:
                            "We couldn\u2019t confirm this change. Review the connection\u2019s status before trying again",
                        }),
                  })),
            (eu[105] = na),
            (eu[106] = e8),
            (eu[107] = e9),
            (eu[108] = e0),
            (eu[109] = ea))
          : (ea = eu[109]),
        eu[110] !== ev
          ? ((ei = ev
              ? (0, s.jsx)("p", {
                  role: "alert",
                  className: "text-sm text-danger",
                  children: (0, s.jsx)(u.A, {
                    id: "businessProfiles.adAccounts.lifecycleSignInError",
                    defaultMessage: "Couldn\u2019t complete sign-in. Try again",
                  }),
                })
              : null),
            (eu[110] = ev),
            (eu[111] = ei))
          : (ei = eu[111]),
        eu[112] === Symbol.for("react.memo_cache_sentinel")
          ? ((eo = (0, s.jsx)(u.A, { id: "businessProfiles.adAccounts.lifecycleBack", defaultMessage: "Back" })),
            (eu[112] = eo))
          : (eo = eu[112]),
        eu[113] !== eg
          ? ((ec = (0, s.jsx)(q.d, {
              type: "button",
              color: "outlineGhost",
              size: "dialog",
              onClick: eg,
              children: eo,
            })),
            (eu[113] = eg),
            (eu[114] = ec))
          : (ec = eu[114]),
        eu[115] !== eN ||
        eu[116] !== e8 ||
        eu[117] !== e1 ||
        eu[118] !== nl.submit ||
        eu[119] !== nr ||
        eu[120] !== ni ||
        eu[121] !== eK ||
        eu[122] !== no
          ? ((el = e8
              ? (0, s.jsx)(q.d, {
                  type: "button",
                  color: "primary",
                  size: "dialog",
                  loading: eK,
                  disabled: ni,
                  onClick: () => void nr(),
                  children: (0, s.jsx)(u.A, {
                    id: "businessProfiles.adAccounts.lifecycleSignIn",
                    defaultMessage: "Sign in again",
                  }),
                })
              : (0, s.jsx)(q.d, {
                  type: "submit",
                  color: "disconnect" === eN ? "danger" : "primary",
                  size: "dialog",
                  loading: e1,
                  disabled: no,
                  children: nl.submit,
                })),
            (eu[115] = eN),
            (eu[116] = e8),
            (eu[117] = e1),
            (eu[118] = nl.submit),
            (eu[119] = nr),
            (eu[120] = ni),
            (eu[121] = eK),
            (eu[122] = no),
            (eu[123] = el))
          : (el = eu[123]),
        eu[124] !== ec || eu[125] !== el
          ? ((er = (0, s.jsxs)("div", { className: "flex flex-wrap justify-end gap-2", children: [ec, el] })),
            (eu[124] = ec),
            (eu[125] = el),
            (eu[126] = er))
          : (er = eu[126]),
        eu[127] !== G ||
        eu[128] !== B ||
        eu[129] !== Y ||
        eu[130] !== W ||
        eu[131] !== X ||
        eu[132] !== V ||
        eu[133] !== Z ||
        eu[134] !== J ||
        eu[135] !== $ ||
        eu[136] !== ee ||
        eu[137] !== en ||
        eu[138] !== et ||
        eu[139] !== es ||
        eu[140] !== ea ||
        eu[141] !== ei ||
        eu[142] !== er
          ? ((ed = (0, s.jsxs)("form", {
              className: "flex flex-col gap-4 px-6 pt-4 pb-6",
              onSubmit: G,
              children: [B, Y, W, X, V, Z, J, $, ee, en, et, es, ea, ei, er],
            })),
            (eu[127] = G),
            (eu[128] = B),
            (eu[129] = Y),
            (eu[130] = W),
            (eu[131] = X),
            (eu[132] = V),
            (eu[133] = Z),
            (eu[134] = J),
            (eu[135] = $),
            (eu[136] = ee),
            (eu[137] = en),
            (eu[138] = et),
            (eu[139] = es),
            (eu[140] = ea),
            (eu[141] = ei),
            (eu[142] = er),
            (eu[143] = ed))
          : (ed = eu[143]),
        ed
      )
    }
    function ek(e, n, t, s) {
      let { authority: a, adAccountId: i, action: o } = n
      if (e?.business_profile_id !== a.profileId) return e
      let c = (0, ey.Qw)(e, a, i)
      if (null != c && (c.primary_revision === t || !(0, ey.o3)(n, c))) return e
      let l = e.accounts.filter(({ id: e }) => e !== i)
      "reconnect" === o && null != s && l.push({ id: i, name: s.name, icon_url: s.icon_url })
      let r = e.ad_account_lifecycle
      if (r?.[i] == null) return { ...e, accounts: l }
      let d = { ...r }
      return (delete d[i], { ...e, accounts: l, ad_account_lifecycle: d })
    }
    function eE(e) {
      let n,
        t = (0, a.c)(2),
        { migrationRequired: i } = e
      if (i) {
        let e
        return (
          t[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(u.A, {
                id: "businessProfiles.adAccounts.disconnectMigrationRequired",
                defaultMessage:
                  "This account uses an older agent setup. It must be updated before you can disconnect. Contact your account representative for help.",
              })),
              (t[0] = e))
            : (e = t[0]),
          e
        )
      }
      return (
        t[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)(u.A, {
              id: "businessProfiles.adAccounts.disconnectUnavailable",
              defaultMessage:
                "Disconnect isn\u2019t available right now. Refresh this connection\u2019s status before trying again.",
            })),
            (t[1] = n))
          : (n = t[1]),
        n
      )
    }
    var eN = t("FIwH")
    let eT = "business_profile_connect_admin_sharing_mismatch",
      eF = "business_profile_connect_original_admin_required",
      eR = "business_profile_connect_local_agent_unavailable",
      eD = "business_profile_placeholder_form_policy_preflight_conflict",
      eO = g.KCZ([
        g.Ikc({ existing_ads_agent: g.euz(!0) }).transform(() => ny.existingAdsAgentLinkingUnavailable),
        g.Ikc({ empty_ads_profile: g.euz(!0) }).transform(() => ny.emptyAdsProfileLinkingUnavailable),
      ])
    function eU(e) {
      return (0, T.E)(e, "needs_publish", "needs_switch") ? { followupStatus: e } : {}
    }
    function eq(e) {
      let n,
        t,
        i,
        o,
        l,
        f,
        m,
        g,
        p,
        h,
        _,
        b,
        y,
        x = (0, a.c)(79),
        {
          manager: j,
          authority: P,
          onClose: w,
          onCloseAutoFocus: I,
          initialView: S,
          preferredAdAccountId: C,
          handoff: k,
          resumedFromSignIn: N,
          onConnected: T,
        } = e,
        F = void 0 !== N && N,
        R = (0, c.gh)(E.u),
        D = !0 === j.capabilities.workspace_linked,
        O = (0, r.useRef)(!1),
        U = (0, r.useRef)(!1),
        [G, B] = (0, r.useState)("connect" === (void 0 === S ? "manage" : S)),
        [z, H] = (0, r.useState)(),
        [K, Q] = (0, r.useState)(),
        [Y, W] = (0, r.useState)(null),
        [X, V] = (0, r.useState)(),
        Z = (0, d.A)(),
        J = (0, c.Ul)(ex.Vq)
      x[0] !== P || x[1] !== J || x[2] !== Y?.intent
        ? ((n = Y?.intent ?? (null != J && (0, ex.Kk)(J.authority, P) ? J.lifecycle : void 0)),
          (x[0] = P),
          (x[1] = J),
          (x[2] = Y?.intent),
          (x[3] = n))
        : (n = x[3])
      let $ = n,
        ee = null == $ && (J?.confirming ?? G)
      x[4] !== P || x[5] !== R
        ? ((t = () => {
            ;(W(null), R.set(ex.Vq, (e) => (null != e && (0, ex.Kk)(e.authority, P) ? { ...e, lifecycle: void 0 } : e)))
          }),
          (x[4] = P),
          (x[5] = R),
          (x[6] = t))
        : (t = x[6])
      let en = t
      x[7] !== P || x[8] !== J || x[9] !== R
        ? ((i = (e) => {
            null == J
              ? B(e)
              : R.set(ex.Vq, (n) => (null != n && (0, ex.Kk)(n.authority, P) ? { ...n, confirming: e } : n))
          }),
          (x[7] = P),
          (x[8] = J),
          (x[9] = R),
          (x[10] = i))
        : (i = x[10])
      let et = i
      x[11] !== w || x[12] !== R
        ? ((o = () => {
            U.current || ((O.current = !0), (0, ex.D$)(R), w())
          }),
          (x[11] = w),
          (x[12] = R),
          (x[13] = o))
        : (o = x[13])
      let es = o,
        ea = ee ? "confirmationClose-GiVYFo" : void 0
      x[14] !== Z ? ((l = Z.formatMessage(ny.close)), (x[14] = Z), (x[15] = l)) : (l = x[15])
      let ei = ee ? "text-media-background" : void 0
      ;(x[16] !== ei ? ((f = (0, s.jsx)(M.pgK, { className: ei })), (x[16] = ei), (x[17] = f)) : (f = x[17]),
        x[18] !== es || x[19] !== f || x[20] !== ea || x[21] !== l
          ? ((m = (0, s.jsx)(q.d, {
              type: "button",
              color: "ghostActive",
              size: "iconCircleLg",
              className: ea,
              "aria-label": l,
              onClick: es,
              children: f,
            })),
            (x[18] = es),
            (x[19] = f),
            (x[20] = ea),
            (x[21] = l),
            (x[22] = m))
          : (m = x[22]))
      let eo = m
      if (null != $) {
        let e,
          n,
          t = Y?.account
        ;(x[23] !== en || x[24] !== et
          ? ((e = (e) => {
              ;(V(e), null != e && et(!1), en())
            }),
            (x[23] = en),
            (x[24] = et),
            (x[25] = e))
          : (e = x[25]),
          x[26] !== en || x[27] !== $ || x[28] !== t || x[29] !== e
            ? ((n = (0, s.jsx)(eC, { intent: $, account: t, onBack: en, onCompleted: e }, $.operationId)),
              (x[26] = en),
              (x[27] = $),
              (x[28] = t),
              (x[29] = e),
              (x[30] = n))
            : (n = x[30]),
          (g = n))
      } else if (ee) {
        let e,
          n,
          t = z ?? C,
          a = null != J
        ;(x[31] !== T || x[32] !== et
          ? ((e = (e) => !O.current && (et(!1), T?.(e), null != T)), (x[31] = T), (x[32] = et), (x[33] = e))
          : (e = x[33]),
          x[34] !== P ||
          x[35] !== eo ||
          x[36] !== K ||
          x[37] !== k ||
          x[38] !== F ||
          x[39] !== t ||
          x[40] !== a ||
          x[41] !== e
            ? ((n = (0, s.jsx)(eQ, {
                authority: P,
                closeButton: eo,
                dismissalBlockedRef: U,
                preferredAdAccountId: t,
                handoff: k,
                resumedFromSignIn: F,
                restoreAfterSignIn: a,
                connectMode: K,
                onLifecycle: W,
                onConnected: e,
              })),
              (x[34] = P),
              (x[35] = eo),
              (x[36] = K),
              (x[37] = k),
              (x[38] = F),
              (x[39] = t),
              (x[40] = a),
              (x[41] = e),
              (x[42] = n))
            : (n = x[42]),
          (g = n))
      } else {
        let e, n, t, a, i, o, c, l
        ;(x[43] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(v.L3, {
              className: "min-w-0 flex-1 py-1 text-heading-md leading-7 font-semibold",
              children: (0, s.jsx)(u.A, { ...ny.manageTitle }),
            })),
            (x[43] = e))
          : (e = x[43]),
          x[44] !== eo
            ? ((n = (0, s.jsxs)("div", { className: "flex items-start gap-3 ps-6 pe-4 pt-4", children: [e, eo] })),
              (x[44] = eo),
              (x[45] = n))
            : (n = x[45]),
          x[46] !== D
            ? ((t =
                D &&
                (0, s.jsx)(A.l, {
                  type: "info",
                  variant: "callout",
                  layout: "verticalIcon",
                  icon: (0, s.jsx)(M.zOs, {}),
                  content: (0, s.jsx)(u.A, { ...ny.workspaceOwnership }),
                })),
              (x[46] = D),
              (x[47] = t))
            : (t = x[47]),
          x[48] === Symbol.for("react.memo_cache_sentinel") ? ((a = () => V(void 0)), (x[48] = a)) : (a = x[48]),
          x[49] !== et
            ? ((i = (e, n) => {
                ;(H(e), Q(n), et(!0))
              }),
              (x[49] = et),
              (x[50] = i))
            : (i = x[50]),
          x[51] !== P || x[52] !== X || x[53] !== i || x[54] !== D
            ? ((o = (0, s.jsx)(eL, {
                authority: P,
                workspaceLinked: D,
                pendingReconnect: X,
                onRetireReconnectReceipt: a,
                onLifecycle: W,
                onConnect: i,
              })),
              (x[51] = P),
              (x[52] = X),
              (x[53] = i),
              (x[54] = D),
              (x[55] = o))
            : (o = x[55]),
          x[56] !== t || x[57] !== o
            ? ((c = (0, s.jsxs)("div", { className: "flex flex-col gap-3 px-6 pt-4 pb-6", children: [t, o] })),
              (x[56] = t),
              (x[57] = o),
              (x[58] = c))
            : (c = x[58]),
          x[59] !== n || x[60] !== c
            ? ((l = (0, s.jsxs)(s.Fragment, { children: [n, c] })), (x[59] = n), (x[60] = c), (x[61] = l))
            : (l = x[61]),
          (g = l))
      }
      x[62] !== es
        ? ((p = (e) => {
            e || es()
          }),
          (x[62] = es),
          (x[63] = p))
        : (p = x[63])
      let ec = ee ? "beacon" : "large",
        el = null != $
      ;(x[64] !== I
        ? ((h = { "aria-describedby": void 0, onCloseAutoFocus: I }), (x[64] = I), (x[65] = h))
        : (h = x[65]),
        x[66] !== g
          ? ((_ = (0, s.jsx)("div", {
              className: "max-h-[calc(100dvh-2rem)] overflow-y-auto select-none",
              children: g,
            })),
            (x[66] = g),
            (x[67] = _))
          : (_ = x[67]),
        x[68] !== p || x[69] !== ec || x[70] !== el || x[71] !== h || x[72] !== _
          ? ((b = (0, s.jsx)(v.lG, {
              open: !0,
              onOpenChange: p,
              variant: "onboarding",
              backdrop: "modal",
              size: ec,
              showDialogClose: el,
              contentProps: h,
              children: _,
            })),
            (x[68] = p),
            (x[69] = ec),
            (x[70] = el),
            (x[71] = h),
            (x[72] = _),
            (x[73] = b))
          : (b = x[73]))
      let er = b
      return (
        x[74] !== es || x[75] !== ee || x[76] !== er || x[77] !== j
          ? ((y = ee
              ? (0, s.jsx)(L.BusinessProfileVerificationEntry, {
                  manager: j,
                  purpose: "connect-ad-accounts",
                  onExit: es,
                  children: er,
                })
              : er),
            (x[74] = es),
            (x[75] = ee),
            (x[76] = er),
            (x[77] = j),
            (x[78] = y))
          : (y = x[78]),
        y
      )
    }
    function eL(e) {
      let n,
        t,
        i,
        o,
        l,
        f,
        m,
        g,
        p,
        h,
        b,
        y,
        A,
        x,
        j,
        v,
        P,
        w,
        I = (0, a.c)(101),
        {
          authority: S,
          workspaceLinked: C,
          pendingReconnect: k,
          onRetireReconnectReceipt: F,
          onConnect: R,
          onLifecycle: D,
        } = e,
        O = (0, c.gh)(E.u)
      I[0] === Symbol.for("react.memo_cache_sentinel") ? ((n = U.oD), (I[0] = n)) : (n = I[0])
      let L = (0, N.Zj)(n)
      I[1] !== S || I[2] !== L
        ? ((t = { authority: S, separateConnectionRecovery: L }), (I[1] = S), (I[2] = L), (I[3] = t))
        : (t = I[3])
      let G = t,
        z = (0, c.Ul)(ex.RX),
        H = (0, c.Ul)(eA.JQ),
        K = (0, _.As)(),
        Q = (0, d.A)(),
        { data: Y, error: W, isFetching: X, refetch: V } = (0, c._U)(eS.fI, G)
      I[4] !== L ? ((i = { enabled: L }), (I[4] = L), (I[5] = i)) : (i = I[5])
      let { data: Z, error: J, isFetching: $, refetch: ee } = (0, c._U)(eS.c6, G, i),
        en = L ? J : null
      I[6] !== W || I[7] !== en
        ? ((o = null != (0, ex.Di)(en) ? en : (W ?? en)), (I[6] = W), (I[7] = en), (I[8] = o))
        : (o = I[8])
      let et = o,
        es = null != W && !X,
        ea = null != en && !$,
        ei = L ? Z : Y
      I[9] !== K || I[10] !== S || I[11] !== ei
        ? ((l = !K.isLoading && nP(K, S) ? ei : void 0), (I[9] = K), (I[10] = S), (I[11] = ei), (I[12] = l))
        : (l = I[12])
      let eo = (0, ey.Q1)(S, l),
        ec = Y?.business_profile_id === S.profileId && (!L || Z?.business_profile_id === S.profileId)
      if (
        (I[13] !== z ||
        I[14] !== S ||
        I[15] !== et ||
        I[16] !== X ||
        I[17] !== $ ||
        I[18] !== F ||
        I[19] !== k ||
        I[20] !== ei ||
        I[21] !== ec ||
        I[22] !== O
          ? ((f = () => {
              ;(null != k && (ec || null != et) && F(), null != et || X || $ || ns(O, z, ei, S))
            }),
            (m = [z, S, et, X, $, F, k, ei, ec, O]),
            (I[13] = z),
            (I[14] = S),
            (I[15] = et),
            (I[16] = X),
            (I[17] = $),
            (I[18] = F),
            (I[19] = k),
            (I[20] = ei),
            (I[21] = ec),
            (I[22] = O),
            (I[23] = f),
            (I[24] = m))
          : ((f = I[23]), (m = I[24])),
        (0, r.useEffect)(f, m),
        null != et)
      ) {
        let e, n, t, a, i
        I[25] !== et ? ((e = (0, ex.Di)(et)), (I[25] = et), (I[26] = e)) : (e = I[26])
        let o = e
        if (null != o) {
          let e
          return (
            I[27] !== S || I[28] !== o
              ? ((e = (0, s.jsx)(nf, { authority: S, reason: o })), (I[27] = S), (I[28] = o), (I[29] = e))
              : (e = I[29]),
            e
          )
        }
        let c = !es && !ea
        if (
          (I[30] !== V || I[31] !== ee || I[32] !== es || I[33] !== ea
            ? ((n = () => {
                ;(es && V(), ea && ee())
              }),
              (I[30] = V),
              (I[31] = ee),
              (I[32] = es),
              (I[33] = ea),
              (I[34] = n))
            : (n = I[34]),
          I[35] !== et || I[36] !== n || I[37] !== c
            ? ((t = (0, s.jsx)(nm, { error: et, disabled: c, onRetry: n })),
              (I[35] = et),
              (I[36] = n),
              (I[37] = c),
              (I[38] = t))
            : (t = I[38]),
          I[39] !== S || I[40] !== R || I[41] !== H)
        ) {
          let e, n
          ;(I[43] !== S
            ? ((e = (e) => (0, ex.Kk)(e, S) && "retry_connection" !== e.phase), (I[43] = S), (I[44] = e))
            : (e = I[44]),
            I[45] !== R
              ? ((n = (e) =>
                  (0, s.jsx)(
                    q.d,
                    {
                      type: "button",
                      color: "outlineGhost",
                      size: "dialog",
                      onClick: () => R(e.adAccountId),
                      children: (0, s.jsx)(u.A, {
                        id: "businessProfiles.adAccounts.checkSavedConnection",
                        defaultMessage: "Check connection status for {id}",
                        values: { id: e.adAccountId },
                      }),
                    },
                    e.requestId,
                  )),
                (I[45] = R),
                (I[46] = n))
              : (n = I[46]),
            (a = H.filter(e).map(n)),
            (I[39] = S),
            (I[40] = R),
            (I[41] = H),
            (I[42] = a))
        } else a = I[42]
        return (
          I[47] !== t || I[48] !== a
            ? ((i = (0, s.jsxs)(s.Fragment, { children: [t, a] })), (I[47] = t), (I[48] = a), (I[49] = i))
            : (i = I[49]),
          i
        )
      }
      if (!ec) {
        let e, n, t
        return (
          I[50] !== k ? ((e = null != k && (0, s.jsx)(no, { account: k })), (I[50] = k), (I[51] = e)) : (e = I[51]),
          I[52] === Symbol.for("react.memo_cache_sentinel") ? ((n = (0, s.jsx)(nd, {})), (I[52] = n)) : (n = I[52]),
          I[53] !== e ? ((t = (0, s.jsxs)(s.Fragment, { children: [e, n] })), (I[53] = e), (I[54] = t)) : (t = I[54]),
          t
        )
      }
      if (
        I[55] !== z ||
        I[56] !== S ||
        I[57] !== Y.accounts ||
        I[58] !== Y.can_connect ||
        I[59] !== Y.can_connect_secondary ||
        I[60] !== Q ||
        I[61] !== X ||
        I[62] !== $ ||
        I[63] !== R ||
        I[64] !== D ||
        I[65] !== H ||
        I[66] !== Z ||
        I[67] !== V ||
        I[68] !== ee ||
        I[69] !== ei ||
        I[70] !== eo ||
        I[71] !== L ||
        I[72] !== C
      ) {
        let e,
          n = (0, ey.ok)(ei, S),
          t = Object.entries(n ?? {}),
          a = (ei?.accounts ?? []).filter(
            (e) => (!0 === e.admin_enrollment_pending || (L && !0 === e.connection_pending)) && nn(n?.[e.id]),
          )
        ;((y = Y.accounts.length > 0 || a.length > 0 || t.some(eK)),
          (p = !0 === Y.can_connect_secondary),
          (b = !Y.can_connect && !p),
          I[79] !== p || I[80] !== Y.can_connect || I[81] !== y
            ? ((h = "primary"),
              y ? (h = "additional-secondary") : !Y.can_connect && p && (h = "first-secondary"),
              (I[79] = p),
              (I[80] = Y.can_connect),
              (I[81] = y),
              (I[82] = h))
            : (h = I[82]),
          (g = "primary" === h ? Y.can_connect : p),
          I[83] !== S ? ((e = (e) => (0, ex.Kk)(e, S)), (I[83] = S), (I[84] = e)) : (e = I[84]))
        let i = H.filter(e),
          o = new Set(i.filter(eH).map(ez)),
          c = (function (e, n) {
            let t = new Set()
            for (let n of e) !0 !== n.connection_pending && t.add(n.id)
            for (let e of n) e.connection_pending && t.delete(e.id)
            return t
          })(Y.accounts, a),
          l = na(
            Y.accounts,
            z
              .filter(
                (e) =>
                  (0, ex.Kk)(e.authority, S) &&
                  "submitted" === e.submission &&
                  "connect" === e.action &&
                  !nt(e, ei, S) &&
                  nn(n?.[e.adAccountId]),
              )
              .map(eB)
              .concat(i.map(eG)),
            a,
          )
        for (let [e, n] of t)
          ((0, T.E)(n.state, "disconnecting", "reconnecting") || eo.has(e)) &&
            !l.some((n) => n.id === e) &&
            l.push(Z?.accounts.find((n) => n.id === e) ?? { id: e, name: null, icon_url: null, connection_pending: !1 })
        ;((A =
          0 === l.length
            ? (0, s.jsx)("p", {
                className: "mx-auto max-w-91.5 text-center text-[13px] leading-[18px] text-tertiary",
                children: (0, s.jsx)(u.A, { ...(C ? ny.workspaceAccountsEmpty : ny.empty) }),
              })
            : (0, s.jsx)("ul", {
                className: "flex flex-col gap-3",
                children: l.map((e) => {
                  let t = n?.[e.id],
                    a = null == t || "connected" === t.state,
                    i = a && c.has(e.id),
                    l = i ? (0, B.e3)(e.id) : void 0,
                    r = null
                  ;(0, eS.kT)(e) &&
                    a &&
                    (r = (0, s.jsx)(q.d, {
                      type: "button",
                      color: "outlineGhost",
                      size: "dialog",
                      "aria-label": Q.formatMessage(ny.finishConnectionForAccount, { id: e.id }),
                      onClick: () => R(e.id),
                      children: (0, s.jsx)(u.A, { ...ny.finishConnection }),
                    }))
                  let d = null
                  null == t ||
                    (e.connection_pending && a && !i) ||
                    (d = (0, s.jsx)(e4, {
                      authority: S,
                      account: e,
                      response: ei,
                      savedDisconnect: eo.get(e.id),
                      disabled: b,
                      refreshing: L ? $ : X,
                      onRefresh: () => {
                        L ? ee() : V()
                      },
                      onSelect: D,
                    }))
                  let f = (0, s.jsxs)("div", {
                    className: "flex min-h-11 items-center justify-between gap-3",
                    children: [
                      (0, s.jsx)(no, { account: e, adsManagerHref: l, showPendingStatus: !0 }),
                      (0, s.jsxs)("div", {
                        className: "flex flex-wrap items-center justify-end gap-2",
                        children: [d, r],
                      }),
                    ],
                  })
                  return (0, s.jsx)(
                    "li",
                    {
                      children: i
                        ? (0, s.jsx)(ej, {
                            authority: S,
                            adAccountId: e.id,
                            legacyRow: f,
                            adminFailureMessage: e8,
                            onLinkChanged: () => {
                              ;(V(), L && ee())
                            },
                            children: (0, s.jsxs)("div", {
                              className: "flex min-h-11 items-center justify-between gap-3",
                              children: [(0, s.jsx)(no, { account: e, adsManagerHref: l }), d, o.has(e.id) && r],
                            }),
                          })
                        : f,
                    },
                    e.id,
                  )
                }),
              })),
          (I[55] = z),
          (I[56] = S),
          (I[57] = Y.accounts),
          (I[58] = Y.can_connect),
          (I[59] = Y.can_connect_secondary),
          (I[60] = Q),
          (I[61] = X),
          (I[62] = $),
          (I[63] = R),
          (I[64] = D),
          (I[65] = H),
          (I[66] = Z),
          (I[67] = V),
          (I[68] = ee),
          (I[69] = ei),
          (I[70] = eo),
          (I[71] = L),
          (I[72] = C),
          (I[73] = g),
          (I[74] = p),
          (I[75] = h),
          (I[76] = b),
          (I[77] = y),
          (I[78] = A))
      } else ((g = I[73]), (p = I[74]), (h = I[75]), (b = I[76]), (y = I[77]), (A = I[78]))
      ;(I[85] !== b
        ? ((x =
            b &&
            (0, s.jsx)("p", {
              role: "status",
              className: "text-sm leading-5 text-secondary",
              children: (0, s.jsx)(u.A, { ...ny.unavailable }),
            })),
          (I[85] = b),
          (I[86] = x))
        : (x = I[86]),
        I[87] !== h || I[88] !== R ? ((j = () => R(void 0, h)), (I[87] = h), (I[88] = R), (I[89] = j)) : (j = I[89]))
      let el = !g
      return (
        I[90] !== p || I[91] !== y
          ? ((v =
              !y || p
                ? (0, s.jsxs)(s.Fragment, {
                    children: [
                      (0, s.jsx)(M.sqn, {}),
                      (0, s.jsx)(u.A, { ...(y ? ny.connectAnotherAccount : ny.connectAccount) }),
                    ],
                  })
                : (0, s.jsx)("span", {
                    className: "whitespace-normal",
                    children: (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.connectMoreComingSoon",
                      defaultMessage: "Connecting more ad accounts is coming soon",
                    }),
                  })),
            (I[90] = p),
            (I[91] = y),
            (I[92] = v))
          : (v = I[92]),
        I[93] !== j || I[94] !== el || I[95] !== v
          ? ((P = (0, s.jsx)(q.d, {
              type: "button",
              color: "outlineGhost",
              size: "dialog",
              className: "w-full justify-center",
              onClick: j,
              disabled: el,
              children: v,
            })),
            (I[93] = j),
            (I[94] = el),
            (I[95] = v),
            (I[96] = P))
          : (P = I[96]),
        I[97] !== P || I[98] !== A || I[99] !== x
          ? ((w = (0, s.jsxs)(s.Fragment, { children: [A, x, P] })),
            (I[97] = P),
            (I[98] = A),
            (I[99] = x),
            (I[100] = w))
          : (w = I[100]),
        w
      )
    }
    function eG(e) {
      return e.adAccountId
    }
    function eB(e) {
      return e.adAccountId
    }
    function ez(e) {
      return e.adAccountId
    }
    function eH(e) {
      return "retry_direct" === e.phase
    }
    function eK(e) {
      let [, n] = e
      return "disconnected" !== n.state
    }
    function eQ(e) {
      let n,
        t,
        i,
        o,
        l,
        d,
        u,
        f,
        m,
        g = (0, a.c)(44),
        p = (0, c.gh)(E.u),
        h = (0, _.As)(),
        { authority: b, handoff: y } = e
      g[0] !== h || g[1] !== b ? ((n = nP(h, b)), (g[0] = h), (g[1] = b), (g[2] = n)) : (n = g[2])
      let A = n,
        x = (0, r.useRef)(null)
      ;(g[3] !== h.isLoading || g[4] !== b || g[5] !== A || g[6] !== y || g[7] !== p
        ? ((t = () => {
            if (h.isLoading || !A || null == y) return
            let e = () => {
              "hidden" !== document.visibilityState &&
                x.current !== y.flowId &&
                ((x.current = y.flowId),
                (0, ew.DN)(p, b, y, "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_STEP_CONNECT_SHOWN"))
            }
            return (
              e(),
              document.addEventListener("visibilitychange", e),
              () => document.removeEventListener("visibilitychange", e)
            )
          }),
          (i = [h.isLoading, b, A, y, p]),
          (g[3] = h.isLoading),
          (g[4] = b),
          (g[5] = A),
          (g[6] = y),
          (g[7] = p),
          (g[8] = t),
          (g[9] = i))
        : ((t = g[8]), (i = g[9])),
        (0, r.useEffect)(t, i))
      let j = (0, c.Ul)(eA.JQ),
        [v, P] = (0, r.useState)(),
        w = v ?? e.preferredAdAccountId
      g[10] !== w || g[11] !== j || g[12] !== e.authority || g[13] !== e.connectMode
        ? ((o = (0, T.E)(e.connectMode, "first-secondary", "additional-secondary")
            ? void 0
            : j.find((n) => (0, ex.Kk)(n, e.authority) && (null == w || n.adAccountId === w))),
          (g[10] = w),
          (g[11] = j),
          (g[12] = e.authority),
          (g[13] = e.connectMode),
          (g[14] = o))
        : (o = g[14])
      let I = o,
        S = null != I && (!0 === I.canDismiss || null == I.startedAt)
      if (
        (g[15] !== I || g[16] !== p
          ? ((l = () => {
              if (I?.startedAt == null || I.canDismiss || (0, T.E)(I.phase, "retry_connection", "retry_direct")) return
              let e = I.startedAt + 6e4 - Date.now()
              if (e <= 0) return void (0, eA.VI)(p, I)
              let n = window.setTimeout(() => (0, eA.VI)(p, I), e)
              return () => window.clearTimeout(n)
            }),
            (d = [I, p]),
            (g[15] = I),
            (g[16] = p),
            (g[17] = l),
            (g[18] = d))
          : ((l = g[17]), (d = g[18])),
        (0, r.useEffect)(l, d),
        null != I && (h.isLoading || !A))
      ) {
        let n,
          t,
          a,
          i = h.isLoading && !S
        g[19] !== i || g[20] !== e.closeButton
          ? ((n = null != e.closeButton && !i && (0, s.jsx)(nl, { closeButton: e.closeButton })),
            (g[19] = i),
            (g[20] = e.closeButton),
            (g[21] = n))
          : (n = g[21])
        let o = i ? e.dismissalBlockedRef : void 0
        return (
          g[22] !== o ? ((t = (0, s.jsx)(nd, { dismissalBlockedRef: o })), (g[22] = o), (g[23] = t)) : (t = g[23]),
          g[24] !== n || g[25] !== t
            ? ((a = (0, s.jsxs)(s.Fragment, { children: [n, t] })), (g[24] = n), (g[25] = t), (g[26] = a))
            : (a = g[26]),
          a
        )
      }
      if (I?.phase === "polling" || (I?.phase === "submitting" && null == v)) {
        let n
        return (
          g[27] !== S ||
          g[28] !== y ||
          g[29] !== I ||
          g[30] !== e.closeButton ||
          g[31] !== e.dismissalBlockedRef ||
          g[32] !== e.onConnected
            ? ((n = (0, s.jsx)(
                e7,
                {
                  operation: I,
                  canDismissPending: S,
                  handoff: y,
                  closeButton: e.closeButton,
                  dismissalBlockedRef: e.dismissalBlockedRef,
                  onConnected: e.onConnected,
                },
                I.requestId,
              )),
              (g[27] = S),
              (g[28] = y),
              (g[29] = I),
              (g[30] = e.closeButton),
              (g[31] = e.dismissalBlockedRef),
              (g[32] = e.onConnected),
              (g[33] = n))
            : (n = g[33]),
          n
        )
      }
      let M = w ?? I?.adAccountId
      return (
        g[34] !== S || g[35] !== I || g[36] !== e || g[37] !== M
          ? ((u = (0, s.jsx)(eX, {
              ...e,
              preferredAdAccountId: M,
              pendingOperation: I,
              canDismissPending: S,
              onSubmittedAccount: P,
            })),
            (g[34] = S),
            (g[35] = I),
            (g[36] = e),
            (g[37] = M),
            (g[38] = u))
          : (u = g[38]),
        g[39] !== I
          ? ((f = I?.phase === "retry_start" && (0, s.jsx)(eY, { operation: I }, I.requestId)),
            (g[39] = I),
            (g[40] = f))
          : (f = g[40]),
        g[41] !== u || g[42] !== f
          ? ((m = (0, s.jsxs)(s.Fragment, { children: [u, f] })), (g[41] = u), (g[42] = f), (g[43] = m))
          : (m = g[43]),
        m
      )
    }
    function eY(e) {
      let n,
        t,
        s,
        i = (0, a.c)(10),
        { operation: o } = e,
        l = (0, c.gh)(E.u),
        d = (0, c.Ul)(k.s)
      i[0] !== d ? ((n = { enabled: d }), (i[0] = d), (i[1] = n)) : (n = i[1])
      let { data: u, isSuccess: f, isFetching: m } = (0, c._U)(eA.pK, o, n),
        g = null != o.agentOverride && u?.retry_placeholder_connect === !0
      return (
        i[2] !== g || i[3] !== m || i[4] !== f || i[5] !== o || i[6] !== l || i[7] !== d
          ? ((t = () => {
              d &&
                f &&
                !g &&
                !m &&
                !(0, ex.yD)(l.get(p.PO), o) &&
                l.get(eA.JQ).includes(o) &&
                (0, eA.cM)(l, o, "polling")
            }),
            (s = [g, m, f, o, l, d]),
            (i[2] = g),
            (i[3] = m),
            (i[4] = f),
            (i[5] = o),
            (i[6] = l),
            (i[7] = d),
            (i[8] = t),
            (i[9] = s))
          : ((t = i[8]), (s = i[9])),
        (0, r.useEffect)(t, s),
        null
      )
    }
    function eW() {
      let e,
        n = (0, a.c)(1)
      return (n[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = U.H8), (n[0] = e)) : (e = n[0]), (0, N.Zj)(e))
    }
    function eX(e) {
      var n, t, f, g, h, y, w, S
      let k,
        L,
        B,
        z,
        H,
        Q,
        Y,
        X,
        V,
        Z,
        J,
        $,
        ee,
        et,
        es,
        ea,
        ei,
        eo,
        ec,
        el,
        er,
        ed,
        eu,
        ef,
        em,
        eh,
        e_,
        eb,
        ej,
        ev,
        eP,
        eI,
        eM,
        eC,
        ek,
        eE,
        eF,
        eR,
        eD,
        eO,
        eq,
        eL,
        eG,
        eB,
        ez,
        eH,
        eK,
        eQ,
        eY,
        eX,
        e4,
        e7,
        e8,
        nd,
        nu,
        nf,
        n_,
        nA,
        nx = (0, a.c)(238),
        {
          authority: nj,
          pendingOperation: nv,
          canDismissPending: nw,
          onSubmittedAccount: nI,
          closeButton: nS,
          dismissalBlockedRef: nM,
          onLifecycle: nC,
          onConnected: nk,
          preferredAdAccountId: nE,
          handoff: nN,
          resumedFromSignIn: nT,
          restoreAfterSignIn: nF,
          connectMode: nR,
        } = e,
        nD = void 0 !== nT && nT,
        nO = void 0 === nF || nF,
        nU = (0, c.gh)(E.u),
        nq = (0, F.a)(),
        nL = (0, d.A)(),
        nG = (0, _.As)(),
        nB = (0, i.jE)(),
        [nz, nH] = (0, r.useState)(null),
        [nK, nQ] = (0, r.useState)(null),
        nY = (0, r.useId)(),
        [nW, nX] = (0, r.useState)(null),
        nV = (0, r.useRef)(null),
        nZ = (0, r.useRef)(nE ?? null),
        nJ = (0, r.useRef)(null),
        n$ = eW()
      nx[0] === Symbol.for("react.memo_cache_sentinel") ? ((V = U.oD), (nx[0] = V)) : (V = nx[0])
      let n0 = (0, N.Zj)(V),
        n1 = nN?.flowId
      nx[1] !== nj || nx[2] !== n1 || nx[3] !== n0
        ? ((Z = { authority: nj, separateConnectionRecovery: n0, handoffFlowId: n1 }),
          (nx[1] = nj),
          (nx[2] = n1),
          (nx[3] = n0),
          (nx[4] = Z))
        : (Z = nx[4])
      let n2 = Z,
        n3 = nv?.phase,
        n4 = "retry_start" === n3,
        n5 = (0, r.useRef)(n0),
        n6 = (0, c.Ul)(ex.cX),
        n7 = (0, c.Ul)(ex.RX),
        n8 = (0, N.Zj)("1442645551"),
        n9 = (0, N.Zj)("786954243") && !1,
        te = n6?.status === "signing-in",
        tn = (0, r.useRef)(null),
        tt = n6?.status === "error",
        ts = (0, r.useRef)(null),
        [ta, ti] = (0, r.useState)(null),
        to = ta === n0,
        [tc, tl] = (0, r.useState)(!1),
        tr = (0, r.useRef)(!0)
      nx[5] !== nG || nx[6] !== nj ? ((J = nP(nG, nj)), (nx[5] = nG), (nx[6] = nj), (nx[7] = J)) : (J = nx[7])
      let td = J,
        tu = td && !te
      ;(nx[8] !== n0
        ? (($ = () => (
            (tr.current = !0),
            (n5.current = n0),
            () => {
              tr.current = !1
            }
          )),
          (ee = [n0]),
          (nx[8] = n0),
          (nx[9] = $),
          (nx[10] = ee))
        : (($ = nx[9]), (ee = nx[10])),
        (0, r.useLayoutEffect)($, ee),
        nx[11] !== tu ? ((et = { enabled: tu }), (nx[11] = tu), (nx[12] = et)) : (et = nx[12]))
      let {
          data: tf,
          error: tm,
          isFetching: tg,
          isFetchingNextPage: tp,
          isFetchNextPageError: th,
          hasNextPage: t_,
          fetchNextPage: tb,
          refetch: ty,
        } = (0, c._U)(eS.xP, n2, et),
        tA = n0 && tu
      nx[13] !== tA ? ((es = { enabled: tA }), (nx[13] = tA), (nx[14] = es)) : (es = nx[14])
      let { data: tx, error: tj, isFetching: tv, refetch: tP } = (0, c._U)(eS.c6, n2, es)
      nx[15] === Symbol.for("react.memo_cache_sentinel") ? ((ea = { enabled: !1 }), (nx[15] = ea)) : (ea = nx[15])
      let { data: tw, error: tI, isFetching: tS, refetch: tM } = (0, c._U)(eS.fI, n2, ea),
        { accountId: tC, userId: tk, profileId: tE } = nj
      nx[16] !== nj || nx[17] !== nU
        ? ((ei = () => {
            nU.set(ex.Vq, (e) =>
              e?.resumedFromSignIn && (0, ex.Kk)(e.authority, nj) ? { ...e, resumedFromSignIn: !1 } : e,
            )
          }),
          (nx[16] = nj),
          (nx[17] = nU),
          (nx[18] = ei))
        : (ei = nx[18])
      let tN = ei
      ;(nx[19] !== nj || nx[20] !== nq || nx[21] !== nk || nx[22] !== nU
        ? ((eo = (e, n, t) => {
            if (null == e) return
            let { connection: s, saved: a } = e,
              i = null != t && (0, ex.pW)(nU, nj, s.adAccountId, t.attempt) && nq() && !1 !== nk(s)
            a?.phase === "retry_direct" && (i || null == s.followupStatus) && (0, eA.Ov)(nU, a)
          }),
          (nx[19] = nj),
          (nx[20] = nq),
          (nx[21] = nk),
          (nx[22] = nU),
          (nx[23] = eo))
        : (eo = nx[23]),
        nx[24] !== nj || nx[25] !== nU
          ? ((ec = (e, n, t) => {
              let { adAccountId: s, backgroundConnect: a, agentCopyToken: i, agentOverride: o } = n
              if (null == t || !nU.get(ex.RX).some((e) => e.attemptId === t.attempt.attemptId)) return
              let c = R.FetchError.hasStatus(e, 409) && e.errorCode === eT,
                { attempt: l, previouslyPending: r, previouslyDraft: d } = t,
                u = !0 === l.addAdAccountAdmins,
                f = !0 === l.connectSecondary
              if (!c) {
                if (
                  !1 !== r ||
                  !(function (e, { checkTextLimit: n, secondaryConnection: t }) {
                    return e instanceof R.FetchError
                      ? !!np(e) ||
                          (!!n && null != eg(e)) ||
                          (409 === e.status && (ng.has(e.errorCode ?? "") || (t && nh(e))))
                      : e instanceof eA.u8
                  })(e, { checkTextLimit: a || (!o && null == i), secondaryConnection: f })
                )
                  return
                if (!d && !f && !u) return void (0, ex.pW)(nU, nj, s, l)
              }
              let m = c ? !u : u,
                g = { authority: { ...nj }, adAccountId: s, checked: m }
              try {
                ;((0, ex.Eg)(nU, nj, s, m || void 0, {
                  action: l.action,
                  submission: r ? "submitted" : "draft",
                  attemptId: l.attemptId,
                  connectSecondary: l.connectSecondary,
                }),
                  c && nQ(g))
              } catch {
                nQ({ ...g, saveFailed: !0 })
              }
            }),
            (nx[24] = nj),
            (nx[25] = nU),
            (nx[26] = ec))
          : (ec = nx[26]))
      let {
        mutate: tT,
        error: tF,
        isPending: tR,
        reset: tD,
        variables: tO,
      } = (0, o.n)({
        onMutate: (e) => {
          let {
              adAccountId: n,
              attemptId: t,
              addAdAccountAdmins: s,
              connectSecondary: a,
              persistedEnrollment: i,
              action: o,
            } = e,
            c = nU.get(ex.RX).some((e) => (0, ex.pJ)(e, nj, n) && e.connectSecondary === a && "draft" === e.submission),
            l =
              !0 === i ||
              tf?.pages.some((e) => e.accounts.some((e) => e.id === n && !0 === e.connection_pending)) === !0 ||
              tV?.accounts.some((e) => e.id === n && !0 === e.connection_pending) === !0 ||
              nU
                .get(ex.RX)
                .some((e) => (0, ex.pJ)(e, nj, n) && e.connectSecondary === a && "submitted" === e.submission),
            r = (0, ex.Eg)(nU, nj, n, s, { action: o, persistedEnrollment: i, attemptId: t, connectSecondary: a })
          return ((ts.current = r), { previouslyPending: l, previouslyDraft: c, read: n2, attempt: r })
        },
        mutationFn: async (e) => {
          let {
            adAccountId: n,
            addAdAccountAdmins: t,
            agentCopyToken: s,
            agentFollowup: a,
            agentOverride: i,
            attemptId: o,
            backgroundConnect: c,
            connectSecondary: r,
          } = e
          ;(tN(),
            tn.current?.(),
            (0, ew.DN)(nU, nj, nN, "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_STEP_CONNECT_SUBMITTED"),
            (0, G.s)(nU, nj, { operation: "connect", outcome: "submitted", surface: "connect", ad_account_id: n }))
          let d = {
              parameters: { path: { business_profile_id: tE } },
              expectedResourceId: n,
              additionalHeaders: { "ChatGPT-Account-ID": tC, [l.zBc]: tC, "x-openai-use-sheep": "1" },
              expectedIdentity: { accountId: tC, userId: tk },
              expectedErrorStatuses: [401, 403, 404, 409, 422, 503],
              retry: "never",
            },
            u = !0 === r ? void 0 : (0, eA.wJ)(nU, nj, n, o, t, c, n1, i, a, s),
            f = u?.phase === "retry_direct" ? null : u
          null != f && nI(n)
          let m = n4 && f?.agentOverride != null,
            g =
              null != f
                ? (0, eA.TQ)(nU, f).then((e) => (m && e6(nU, f) && nU.query.setData(eA.pK, f, e), e))
                : b.Request.safePost("/chat/frontend/v1/business-profiles/{business_profile_id}/ad-accounts/connect", {
                    ...d,
                    requestBody: {
                      ad_account_id: n,
                      ...(i && { agent_override: i }),
                      ...(a && { agent_followup: a }),
                      ...(null != s && { agent_copy_token: s }),
                      ...(!0 === r ? { connect_secondary: !0 } : {}),
                      ...(!0 === t ? { add_ad_account_admins: !0 } : {}),
                    },
                  }),
            p = await g.catch((e) => {
              if (
                (u?.phase === "retry_direct" &&
                  e instanceof R.FetchError &&
                  e.status >= 400 &&
                  e.status < 500 &&
                  ![401, 403, 408, 429].includes(e.status) &&
                  (0, eA.Ov)(nU, u),
                null != f)
              ) {
                if (!e6(nU, f)) return null
                e instanceof R.FetchError &&
                408 !== e.status &&
                !(e.status >= 500) &&
                0 !== e.status &&
                (!m || (401 !== e.status && 403 !== e.status))
                  ? (0, eA.Ov)(nU, f)
                  : (0, eA.cM)(nU, f, "polling")
              }
              if (null != ep(e)) throw e
              ;(null == f || f.adsManagerFlowId === n1) &&
                (0, ew.DN)(
                  nU,
                  nj,
                  nN,
                  "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_STEP_CONNECT_RESULT",
                  "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_OUTCOME_FAILED",
                )
              let t = (0, O.ID)(e, tE, n)
              throw (
                (0, G.s)(nU, nj, {
                  operation: "connect",
                  outcome: "failed",
                  surface: "connect",
                  ad_account_id: n,
                  http_status: e instanceof R.FetchError ? e.status : void 0,
                  reason: (0, ex.Di)(e) ?? void 0,
                  tenant_id: t?.kind === "challenge" ? t.challenge.tenant_id : void 0,
                }),
                e
              )
            })
          if (null == p) return null
          if (
            p.business_profile_id !== tE ||
            p.ad_account_id !== n ||
            (null == f && !0 === t && !0 !== p.ad_account_admins_enrolled)
          )
            throw (
              (null == f || f.adsManagerFlowId === n1) &&
                (0, ew.DN)(
                  nU,
                  nj,
                  nN,
                  "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_STEP_CONNECT_RESULT",
                  "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_OUTCOME_FAILED",
                ),
              (0, G.s)(nU, nj, {
                operation: "connect",
                outcome: "response_mismatch",
                surface: "connect",
                ad_account_id: n,
              }),
              Error("Ad account connection response did not match the selected profile and account")
            )
          return null != f
            ? (e6(nU, f) && (0, eA.cM)(nU, f, "polling"), null)
            : ((0, G.s)(nU, nj, {
                operation: "connect",
                outcome: "acknowledged",
                surface: "connect",
                ad_account_id: n,
              }),
              (0, ew.DN)(
                nU,
                nj,
                nN,
                "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_STEP_CONNECT_RESULT",
                n === nN?.adAccountId
                  ? "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_OUTCOME_SUCCEEDED"
                  : "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_OUTCOME_DIFFERENT_ACCOUNT",
              ),
              {
                saved: u,
                connection: {
                  businessProfileId: p.business_profile_id,
                  adAccountId: p.ad_account_id,
                  ...eU(p.followup_status),
                },
              })
        },
        onSuccess: eo,
        onError: ec,
        onSettled: (e, n, t, s) => {
          let { adAccountId: a } = t
          if (
            (null == n && null == e) ||
            n instanceof eA.u8 ||
            (n instanceof R.FetchError && (np(n) || null != ne(n))) ||
            !e5(nU, nj, n0, n1)
          )
            return
          nB.invalidateQueries({ queryKey: ["business-profiles", tC, "list"], refetchType: "none" })
          let i = n$ && e9(n) ? (0, O.ID)(n, tE, a) : null,
            o =
              i?.kind === "challenge" &&
              "available" === i.challenge.reauthentication &&
              null != s &&
              s.read.separateConnectionRecovery === n5.current &&
              tr.current
          ;(o && ti(n0),
            !n0 && tr.current && null != s && tl(!0),
            (async function () {
              if (
                (await nU.query.cancel(n0 ? eS.c6 : eS.fI, n2, { exact: !0 }),
                !(n5.current !== n0 || (0, ex.yD)(nU.get(p.PO), nj)))
              ) {
                if (tr.current) return n0 ? tP() : tM()
                n0 ? await nU.query.invalidate(eS.c6, n2) : await nU.query.invalidate(eS.fI, n2)
              }
            })()
              .then(async (e) => {
                o &&
                  (await (async function (e, n, t, s) {
                    let { read: a, attempt: i } = t,
                      o = () =>
                        tr.current &&
                        ts.current === i &&
                        nU.get(ex.RX).includes(i) &&
                        a.separateConnectionRecovery === n5.current &&
                        nZ.current === e &&
                        !(0, ex.yD)(nU.get(p.PO), nj)
                    if (!o() || !s) return
                    let c = nU.get(eS.xP, a)
                    null == c.error &&
                      c.data?.pages.every((e) => e.business_profile_id === tE) === !0 &&
                      (c.data.pages.some((n) => n.accounts.some((n) => n.id === e)) ||
                        nU.get(ex.RX).some((n) => (0, ex.pJ)(n, nj, e))) &&
                      (await (0, ex.F0)(
                        nU,
                        nj,
                        "tenant_policy",
                        sF,
                        void 0,
                        e,
                        void 0,
                        n,
                        i.addAdAccountAdmins,
                        { action: i.action, connectSecondary: !0 === i.connectSecondary },
                        void 0,
                        void 0,
                        n1,
                      ),
                      o() && nU.get(ex.cX)?.status === "success" && tD())
                  })(a, i.challenge.tenant_id, s, e?.error == null && e?.data?.business_profile_id === tE))
              })
              .finally(() => {
                ;(!n0 && tr.current && ts.current === s?.attempt && tl(!1),
                  o && tr.current && ts.current === s.attempt && ti(null))
              }))
        },
        retry: !1,
        gcTime: 0,
      })
      ;(nx[27] !== tC ||
      nx[28] !== td ||
      nx[29] !== tR ||
      nx[30] !== tE ||
      nx[31] !== nU ||
      nx[32] !== n0 ||
      nx[33] !== te ||
      nx[34] !== tk
        ? ((el = () => {
            if (!td || te || tR) return
            let e = (0, eS.Tw)(nU, {
              authority: { accountId: tC, userId: tk, profileId: tE },
              separateConnectionRecovery: n0,
            })
            return ((tn.current = e), e)
          }),
          (er = [nU, tC, tk, tE, td, te, tR, n0]),
          (nx[27] = tC),
          (nx[28] = td),
          (nx[29] = tR),
          (nx[30] = tE),
          (nx[31] = nU),
          (nx[32] = n0),
          (nx[33] = te),
          (nx[34] = tk),
          (nx[35] = el),
          (nx[36] = er))
        : ((el = nx[35]), (er = nx[36])),
        (0, r.useEffect)(el, er),
        nx[37] !== tm
          ? ((ed = R.FetchError.hasStatus(tm, 401, 403, 404)), (nx[37] = tm), (nx[38] = ed))
          : (ed = nx[38]))
      let tU = ed
      nx[39] !== tI ? ((eu = R.FetchError.hasStatus(tI, 401, 403, 404)), (nx[39] = tI), (nx[40] = eu)) : (eu = nx[40])
      let tq = eu
      nx[41] !== tI || nx[42] !== tF || nx[43] !== tq || nx[44] !== n0
        ? ((ef = !n0 && (tq || e9(tF)) ? tI : null),
          (nx[41] = tI),
          (nx[42] = tF),
          (nx[43] = tq),
          (nx[44] = n0),
          (nx[45] = ef))
        : (ef = nx[45])
      let tL = ef,
        tG = tm ?? tL
      "session" === (0, ex.Di)(tL)
        ? (tG = tL)
        : n0 &&
          ("session" === (0, ex.Di)(tj) || ("session" !== (0, ex.Di)(tm) && (null != (0, ex.Di)(tj) || !tU))) &&
          (tG = tj ?? tm)
      let tB = (0, ex.Di)(tG),
        tz = n0 && tG === tj,
        tH = null != tL && tG === tL,
        tK = tg
      ;(tz ? (tK = tv) : tH && (tK = tS),
        nx[46] !== tU || nx[47] !== tm || nx[48] !== tf || nx[49] !== th || nx[50] !== tE
          ? ((em = null != tf && tf.pages.every((e) => e.business_profile_id === tE) && (null == tm || (th && !tU))),
            (nx[46] = tU),
            (nx[47] = tm),
            (nx[48] = tf),
            (nx[49] = th),
            (nx[50] = tE),
            (nx[51] = em))
          : (em = nx[51]))
      let tQ = em,
        tY = !n0 || (tx?.business_profile_id === tE && null == tj),
        tW = tQ && tY
      if (
        nx[52] !== tw ||
        nx[53] !== tI ||
        nx[54] !== tE ||
        nx[55] !== nB ||
        nx[56] !== n2 ||
        nx[57] !== nU.query ||
        nx[58] !== n0
      ) {
        let e = nU.query.getOptions(eS.fI, n2).queryKey
        ;((eh =
          n0 || null != tI || nB.getQueryState(e)?.isInvalidated === !0 || tw?.business_profile_id !== tE ? null : tw),
          (nx[52] = tw),
          (nx[53] = tI),
          (nx[54] = tE),
          (nx[55] = nB),
          (nx[56] = n2),
          (nx[57] = nU.query),
          (nx[58] = n0),
          (nx[59] = eh))
      } else eh = nx[59]
      let tX = eh,
        tV = n0 ? tx : tX,
        tZ = n0 ? tx : (tX ?? tf?.pages[0])
      ;(nx[60] !== tZ ||
      nx[61] !== nj ||
      nx[62] !== n7 ||
      nx[63] !== tS ||
      nx[64] !== tv ||
      nx[65] !== tR ||
      nx[66] !== tj ||
      nx[67] !== nU
        ? ((e_ = () => {
            tR || tS || tv || null != tj || ns(nU, n7, tZ, nj)
          }),
          (eb = [tZ, nj, n7, tS, tv, tR, tj, nU]),
          (nx[60] = tZ),
          (nx[61] = nj),
          (nx[62] = n7),
          (nx[63] = tS),
          (nx[64] = tv),
          (nx[65] = tR),
          (nx[66] = tj),
          (nx[67] = nU),
          (nx[68] = e_),
          (nx[69] = eb))
        : ((e_ = nx[68]), (eb = nx[69])),
        (0, r.useEffect)(e_, eb))
      let tJ = tO?.adAccountId
      nx[70] !== nj || nx[71] !== tf?.pages || nx[72] !== tf?.pages.map || nx[73] !== tX || nx[74] !== tx
        ? ((ej = (e) =>
            tf?.pages.map((n) => (0, ey.Qw)(n, nj, e)).find(e3) ??
            (0, ey.Qw)(tx, nj, e) ??
            (0, ey.Qw)(tX ?? void 0, nj, e)),
          (nx[70] = nj),
          (nx[71] = tf?.pages),
          (nx[72] = tf?.pages.map),
          (nx[73] = tX),
          (nx[74] = tx),
          (nx[75] = ej))
        : (ej = nx[75])
      let t$ = ej
      nx[76] !== tW || nx[77] !== tf || nx[78] !== tx?.ad_account_admin_enrollment_supported || nx[79] !== n0
        ? ((ev = tW && tf.pages.every(e2) && (!n0 || tx?.ad_account_admin_enrollment_supported === !0)),
          (nx[76] = tW),
          (nx[77] = tf),
          (nx[78] = tx?.ad_account_admin_enrollment_supported),
          (nx[79] = n0),
          (nx[80] = ev))
        : (ev = nx[80])
      let t0 = ev
      nx[81] !== tX || nx[82] !== tx || nx[83] !== n0
        ? ((eP = (e) => (n0 ? tx?.[e] === !0 : tX?.[e] !== !1)),
          (nx[81] = tX),
          (nx[82] = tx),
          (nx[83] = n0),
          (nx[84] = eP))
        : (eP = nx[84])
      let t1 = eP,
        t2 = tf?.pages.every(e1) === !0 && t1("can_connect"),
        t3 = tf?.pages.every(e0) === !0 && t1("can_connect_secondary"),
        t4 = t2 || t3,
        t5 = tW ? tf.pages.flatMap(e$) : [],
        t6 = na(
          t5,
          tW
            ? [
                ...n7
                  .filter(
                    (e) =>
                      (0, ex.Kk)(e.authority, nj) &&
                      "submitted" === e.submission &&
                      !nt(e, tZ, nj) &&
                      nn(t$(e.adAccountId)),
                  )
                  .map(eJ),
                ...(null == nv ? [] : [nv.adAccountId]),
              ]
            : [],
          tW ? (tV?.accounts ?? []).filter(eS.kT) : [],
        ).filter((e) => t4 || (0, eS.kT)(e)),
        t7 = tW && t4 && 0 === t6.length && !t_ && null == tG && null == tF,
        t8 = nz ?? nE
      nx[85] !== t8 ? ((eI = (e) => e.id === t8), (nx[85] = t8), (nx[86] = eI)) : (eI = nx[86])
      let t9 = t6.find(eI),
        se = null == t9 ? void 0 : t$(t9.id),
        sn = null != se && "connected" !== se.state,
        st = null != nv && nv.adAccountId === t8,
        ss = (0, eS.kT)(t9),
        { selectedAttempt: sa, connectSecondary: si } =
          ((k = st ? "primary" : nR),
          null !=
          (L = n7.find(
            (e) =>
              (0, ex.pJ)(e, nj, t8) &&
              (null == k || (!0 === e.connectSecondary) == ("primary" !== k)) &&
              !("submitted" === e.submission && nt(e, tZ, nj)),
          ))
            ? { selectedAttempt: L, connectSecondary: !0 === L.connectSecondary }
            : !st && ss && null != t9
              ? {
                  selectedAttempt: L,
                  connectSecondary:
                    ((n = t9.id),
                    (t = tZ),
                    (f = tf?.pages),
                    (B = (e) => e.secondary_ad_account_ids?.includes(n) === !0),
                    (null != t && B(t)) || f?.some(B) === !0),
                }
              : { selectedAttempt: L, connectSecondary: null == k ? t3 : "primary" !== k }),
        so = si ? t3 : t2,
        sc = t9?.connection_pending === !0,
        sl = n4 || "submitting" === n3,
        sr = st && sl,
        sd = st && "retry_direct" === nv.phase,
        su = sd || (sr && null != nv.agentOverride)
      nx[87] !== nj || nx[88] !== nK || nx[89] !== t8
        ? ((eM = null != nK && (0, ex.Kk)(nK.authority, nj) && nK.adAccountId === t8 ? nK : null),
          (nx[87] = nj),
          (nx[88] = nK),
          (nx[89] = t8),
          (nx[90] = eM))
        : (eM = nx[90])
      let sf = eM,
        sm = sr || sd,
        {
          submitted: sg,
          persistedEnrollment: sp,
          pendingEnrollment: sh,
          enrollAdmins: s_,
        } = ((g = t9),
        (h = sa),
        (y = sf),
        (w = sm ? nv : void 0),
        (z = h?.submission === "submitted"),
        (H = h?.addAdAccountAdmins === !0),
        (Y = (Q = g?.admin_enrollment_pending === !0) || (z && H)),
        (X = null != w ? !0 === w.addAdAccountAdmins : Y || (null != y ? y.checked : H)),
        { submitted: z, persistedEnrollment: Q, pendingEnrollment: Y, enrollAdmins: X }),
        sb = s_ && !sp,
        sy = sb && (!t0 || (sc && !sg && !su)),
        sA = n0 && tv,
        sx = te || tR || to,
        sj = sx || !td,
        sv = tR || !tu,
        sP = so || ss,
        sw = (sn && null == nC) || sj || (!n0 && (tq || tc || tS)) || (tg && !tp) || sA || !tW || !sP,
        sI = sw || (!sn && sy),
        sS =
          ((S = tF),
          (R.FetchError.hasStatus(S, 409) &&
            (0, T.E)(
              S.errorCode,
              "business_profile_ad_account_admin_enrollment_limit",
              "business_profile_ad_account_admin_enrollment_candidate_limit",
              "business_profile_ad_account_admin_enrollment_group_inventory_unsupported",
            )) ||
            (sb &&
              R.FetchError.hasStatus(tF, 409) &&
              "business_profile_ad_account_admin_enrollment_unavailable" === tF.errorCode)),
        sM = sf?.saveFailed === !0
      nx[91] !== n$ || nx[92] !== tF
        ? ((eC = n$ && e9(tF)), (nx[91] = n$), (nx[92] = tF), (nx[93] = eC))
        : (eC = nx[93])
      let sC = eC,
        sk = sC ? (0, O.ID)(tF, tE, tJ) : null,
        sE = sk?.kind === "challenge" && "no_compatible_method" === sk.challenge.reauthentication,
        sN = ny.compatibilityUnavailable
      sE ? (sN = ny.noCompatibleMethod) : to && (sN = ny.checkingSignIn)
      let sT = "session" !== tB && sE ? null : (tB ?? (sC ? null : (0, ex.Di)(tF))),
        sF = (0, m.$P)("/auth/login"),
        sR = null != sT,
        sD = !sI && !sR && !sE && !sS && !sM && null != t9,
        sO = n4 && tW && !tg && !tv && !tS && (sy || null == t9 || !sP),
        sU = function () {
          if (si) return !s_
          let { queryKey: e, staleTime: n } = nU.query.getOptions(eS.xP, n2),
            t = nB.getQueryCache().find({ queryKey: e, exact: !0 })
          return (
            null != t9 &&
            !ss &&
            !sg &&
            !s_ &&
            "number" == typeof n &&
            t?.isStaleByTime(n) === !1 &&
            "success" === t.state.status &&
            t.state.data === tf &&
            tf?.pages.every(eZ) === !0
          )
        },
        sq = function (e) {
          ;((nZ.current = e),
            tT({
              adAccountId: e,
              backgroundConnect: !si && !sd && (sr || n8),
              attemptId: sr ? nv.attemptId : crypto.randomUUID(),
              ...(su && {
                agentOverride: nv.agentOverride,
                agentCopyToken: nv.agentCopyToken,
                agentFollowup: nv.agentFollowup,
              }),
              ...(s_ ? { addAdAccountAdmins: !0 } : {}),
              ...(si ? { connectSecondary: !0 } : {}),
              persistedEnrollment: sp || (su && s_),
              action: "connect",
            }))
        },
        sL = tR && !te,
        sG = sl || (sL && tO?.backgroundConnect === !0),
        sB = sG ? nw || sO : sL && (tO?.agentOverride != null || tO?.agentCopyToken != null),
        sz = sG && !sB
      ;(nx[94] !== sz
        ? ((ek = () => sz), (eE = [sz]), (nx[94] = sz), (nx[95] = ek), (nx[96] = eE))
        : ((ek = nx[95]), (eE = nx[96])),
        (0, r.useImperativeHandle)(nM, ek, eE),
        (0, r.useEffect)(() => {
          sO && null != nv && (0, eA.VI)(nU, nv)
        }, [nv, sO, nU]))
      let sH = function () {
          return sR
            ? ny.signInAgain
            : to
              ? ny.checkingSignInButton
              : sC && !sE
                ? ny.retry
                : sn
                  ? ny.reviewReconnect
                  : ss
                    ? ny.finishConnection
                    : ny.connect
        },
        sK = null
      sR
        ? (sK = tt ? "sign_in_failed" : sT)
        : !sC || te || to || (sK = sE ? "no_compatible_method" : "compatibility_unavailable")
      let sQ = null == nS ? null : (0, s.jsx)(nl, { closeButton: sz || (sL && !sB) ? void 0 : nS })
      nx[97] !== tF ? ((eF = ep(tF)), (nx[97] = tF), (nx[98] = eF)) : (eF = nx[98])
      let sY = eF,
        sW =
          null != sY &&
          null != t9 &&
          tO?.adAccountId === t9.id &&
          !0 !== tO.connectSecondary &&
          td &&
          (t4 || ss) &&
          !sn &&
          null == tG &&
          !sR,
        sX = (0, N.Zj)(!!sW && "3845114981"),
        sV = sY?.retained_add_ad_account_admins,
        sZ = null == sV ? void 0 : sY?.retained_request_id,
        sJ = (0, N.Zj)(!!sW && null != sY.target_agent_name && null == sV && "2063911380"),
        s$ = null != sV ? null != sZ : sX
      if (t7 && !sI && !sR) {
        let e, n, t, a, i, o, c
        if (si) {
          let e, n, t, a
          return (
            nx[99] !== nR
              ? ((e = (0, s.jsx)(v.L3, {
                  className: "text-center text-heading-lg leading-7 font-semibold",
                  children:
                    "first-secondary" === nR
                      ? (0, s.jsx)(u.A, {
                          id: "businessProfiles.adAccounts.noAccountsTitle",
                          defaultMessage: "No ad accounts available",
                        })
                      : (0, s.jsx)(u.A, {
                          id: "businessProfiles.adAccounts.noAdditionalAccountsTitle",
                          defaultMessage: "No additional ad accounts available",
                        }),
                })),
                (nx[99] = nR),
                (nx[100] = e))
              : (e = nx[100]),
            nx[101] !== nR
              ? ((n = (0, s.jsx)("p", {
                  className: "text-sm leading-5 text-secondary",
                  children:
                    "first-secondary" === nR
                      ? (0, s.jsx)(u.A, {
                          id: "businessProfiles.adAccounts.noAccountsDescription",
                          defaultMessage: "To connect an ad account, you must be an admin of that account.",
                        })
                      : (0, s.jsx)(u.A, {
                          id: "businessProfiles.adAccounts.noAdditionalAccountsDescription",
                          defaultMessage: "To connect another ad account, you must be an admin of that account.",
                        }),
                })),
                (nx[101] = nR),
                (nx[102] = n))
              : (n = nx[102]),
            nx[103] !== e || nx[104] !== n
              ? ((t = (0, s.jsxs)("div", { className: "flex flex-col gap-6 px-8 pt-6 pb-8", children: [e, n] })),
                (nx[103] = e),
                (nx[104] = n),
                (nx[105] = t))
              : (t = nx[105]),
            nx[106] !== sQ || nx[107] !== t
              ? ((a = (0, s.jsxs)(s.Fragment, { children: [sQ, t] })), (nx[106] = sQ), (nx[107] = t), (nx[108] = a))
              : (a = nx[108]),
            a
          )
        }
        nx[109] !== tE ? ((e = (0, K.ND)(tE, !0)), (nx[109] = tE), (nx[110] = e)) : (e = nx[110])
        let l = e
        ;(nx[111] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)(v.L3, {
              className: "text-center text-heading-lg leading-7 font-semibold",
              children: (0, s.jsx)(u.A, {
                id: "businessProfiles.adAccounts.createTitle",
                defaultMessage: "Create an ad account",
              }),
            })),
            (nx[111] = n))
          : (n = nx[111]),
          nx[112] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, s.jsx)("p", {
                className: "text-sm leading-5 text-secondary",
                children: (0, s.jsx)(u.A, {
                  id: "businessProfiles.adAccounts.createDescription",
                  defaultMessage:
                    "We notice that you don't have an ad account yet. Creating an ad account will let you promote your business agent to more people across ChatGPT.",
                }),
              })),
              (nx[112] = t))
            : (t = nx[112]),
          nx[113] !== l
            ? ((a = (e) => {
                ;(0, I.PQ)({
                  event: e,
                  href: l,
                  disposition: "new-tab",
                  initiator: "open_in_browser_bridge",
                  openAsWebsite: !0,
                  openTarget: "external-browser",
                })
              }),
              (nx[113] = l),
              (nx[114] = a))
            : (a = nx[114]),
          nx[115] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = (0, s.jsx)(u.A, {
                id: "businessProfiles.adAccounts.createAccount",
                defaultMessage: "Create ad account",
              })),
              (nx[115] = i))
            : (i = nx[115]),
          nx[116] !== l || nx[117] !== a
            ? ((o = (0, s.jsxs)("div", {
                className: "flex flex-col gap-6 px-8 pt-6 pb-8",
                children: [
                  n,
                  t,
                  (0, s.jsx)(x.z, {
                    color: "primary",
                    size: "formAction",
                    radius: "full",
                    href: l,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    onClick: a,
                    children: i,
                  }),
                ],
              })),
              (nx[116] = l),
              (nx[117] = a),
              (nx[118] = o))
            : (o = nx[118]))
        let r = o
        return (
          nx[119] !== r || nx[120] !== sQ
            ? ((c = (0, s.jsxs)(s.Fragment, { children: [sQ, r] })), (nx[119] = r), (nx[120] = sQ), (nx[121] = c))
            : (c = nx[121]),
          c
        )
      }
      nx[122] === Symbol.for("react.memo_cache_sentinel")
        ? ((eR = (0, s.jsx)(v.L3, {
            className: "text-center text-heading-lg leading-7 font-semibold",
            children: (0, s.jsx)(u.A, { ...ny.confirmTitle }),
          })),
          (nx[122] = eR))
        : (eR = nx[122])
      let s0 =
        null != t9
          ? (0, s.jsx)(no, { account: t9 })
          : (0, s.jsxs)("span", {
              className: "flex min-h-9 items-center gap-3 text-secondary",
              children: [
                (0, s.jsx)(M.TGw, {}),
                0 === t5.length && null == tG && (!tW || (t_ && t4))
                  ? (0, s.jsx)("span", { role: "status", children: (0, s.jsx)(u.A, { ...ny.loading }) })
                  : (0, s.jsx)(u.A, { ...ny.chooseAccount }),
              ],
            })
      ;(nx[123] !== s0
        ? ((eD = (0, s.jsx)("div", { className: "min-w-0 flex-1", children: s0 })), (nx[123] = s0), (nx[124] = eD))
        : (eD = nx[124]),
        nx[125] === Symbol.for("react.memo_cache_sentinel")
          ? ((eO = (0, s.jsx)(M.Hsq, {})), (nx[125] = eO))
          : (eO = nx[125]))
      let s1 = P.ms,
        s2 = t9?.id ?? "",
        s3 = (e) => {
          ;(tN(), (nZ.current = e), (ts.current = null), ti(null), tl(!1), nH(e), nQ(null), tD())
        }
      nx[126] !== nL
        ? ((eq = (e) =>
            (0, s.jsx)(
              P.ms.RadioItem,
              {
                value: e.id,
                textValue: e.name ?? nL.formatMessage(ny.accountFallback),
                icon: (0, s.jsx)(ni, { account: e }),
                SubText: (0, s.jsx)("span", { className: "block truncate", title: e.id, children: e.id }),
                children: e.name ?? (0, s.jsx)(u.A, { ...ny.accountFallback }),
              },
              e.id,
            )),
          (nx[126] = nL),
          (nx[127] = eq))
        : (eq = nx[127])
      let s4 = t6.map(eq)
      ;(nx[128] !== s1.RadioGroup || nx[129] !== s2 || nx[130] !== s3 || nx[131] !== s4
        ? ((eL = (0, s.jsx)(s1.RadioGroup, { value: s2, onValueChange: s3, children: s4 })),
          (nx[128] = s1.RadioGroup),
          (nx[129] = s2),
          (nx[130] = s3),
          (nx[131] = s4),
          (nx[132] = eL))
        : (eL = nx[132]),
        nx[133] !== tp
          ? ((eG = tp
              ? (0, s.jsxs)("div", {
                  role: "status",
                  className: "flex items-center gap-2 px-3 py-2 text-sm text-secondary",
                  children: [
                    (0, s.jsx)(C.y, {}),
                    (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.loadingMore",
                      defaultMessage: "Loading more accounts\u2026",
                    }),
                  ],
                })
              : null),
            (nx[133] = tp),
            (nx[134] = eG))
          : (eG = nx[134]),
        nx[135] !== tm ||
        nx[136] !== tQ ||
        nx[137] !== tb ||
        nx[138] !== th ||
        nx[139] !== tB ||
        nx[140] !== sv ||
        nx[141] !== tG ||
        nx[142] !== ty ||
        nx[143] !== tM ||
        nx[144] !== tP ||
        nx[145] !== tH ||
        nx[146] !== tK ||
        nx[147] !== tz
          ? ((eB =
              null != tG && null == tB
                ? (0, s.jsx)(nm, {
                    error: tG,
                    disabled: tK || sv,
                    onRetry: () => {
                      tz
                        ? tP()
                        : tH
                          ? tM()
                          : th &&
                              tQ &&
                              !(
                                tm instanceof R.FetchError &&
                                (422 === tm.status || (400 === tm.status && "unknown_parameter" === tm.errorCode))
                              )
                            ? tb({ cancelRefetch: !1 })
                            : ty()
                    },
                  })
                : null),
            (nx[135] = tm),
            (nx[136] = tQ),
            (nx[137] = tb),
            (nx[138] = th),
            (nx[139] = tB),
            (nx[140] = sv),
            (nx[141] = tG),
            (nx[142] = ty),
            (nx[143] = tM),
            (nx[144] = tP),
            (nx[145] = tH),
            (nx[146] = tK),
            (nx[147] = tz),
            (nx[148] = eB))
          : (eB = nx[148]),
        nx[149] !== tW || nx[150] !== so
          ? ((ez =
              tW &&
              !so &&
              (0, s.jsx)("p", {
                role: "status",
                className: "text-sm leading-5 text-secondary",
                children: (0, s.jsx)(u.A, { ...ny.unavailable }),
              })),
            (nx[149] = tW),
            (nx[150] = so),
            (nx[151] = ez))
          : (ez = nx[151]))
      let s5 = si ? ny.secondaryDescription : ny.description
      ;(nx[152] !== s5
        ? ((eH = (0, s.jsx)("p", {
            className: "text-sm leading-5 text-secondary",
            children: (0, s.jsx)(u.A, { ...s5 }),
          })),
          (nx[152] = s5),
          (nx[153] = eH))
        : (eH = nx[153]),
        nx[154] !== nj ||
        nx[155] !== si ||
        nx[156] !== sc ||
        nx[157] !== sw ||
        nx[158] !== s_ ||
        nx[159] !== nY ||
        nx[160] !== t0 ||
        nx[161] !== sn ||
        nx[162] !== sh ||
        nx[163] !== sp ||
        nx[164] !== sm ||
        nx[165] !== nU ||
        nx[166] !== t9 ||
        nx[167] !== sa ||
        nx[168] !== sg
          ? ((eK =
              !sn && (sp || t0 || (s_ && !sh)) && null != t9 && (!sc || sh || sg || s_)
                ? (0, s.jsxs)("div", {
                    className: "relative flex items-start gap-3",
                    children: [
                      (0, s.jsx)(j.S, {
                        id: nY,
                        checked: s_,
                        disabled: sw || sm || sh || (sc && !s_),
                        onCheckedChange: (e) => {
                          if (!sc || !e) {
                            if (!e && sa?.submission === "draft")
                              try {
                                ;(0, ex.Eg)(nU, nj, t9.id, void 0, {
                                  action: sa.action,
                                  submission: "draft",
                                  attemptId: sa.attemptId,
                                  connectSecondary: sa.connectSecondary,
                                })
                              } catch {
                                nQ({ authority: { ...nj }, adAccountId: t9.id, checked: s_, saveFailed: !0 })
                                return
                              }
                            nQ({ authority: { ...nj }, adAccountId: t9.id, checked: e })
                          }
                        },
                      }),
                      (0, s.jsx)("label", {
                        htmlFor: nY,
                        className: "text-sm leading-5",
                        children: si
                          ? (0, s.jsx)(u.A, {
                              id: "businessProfiles.adAccounts.addSecondaryAdmins",
                              defaultMessage: "Add eligible ad account admins as admins of this business profile",
                            })
                          : (0, s.jsx)(u.A, {
                              id: "businessProfiles.adAccounts.addAdmins",
                              defaultMessage: "Add all current ad account admins as admins of this business profile",
                            }),
                      }),
                    ],
                  })
                : null),
            (nx[154] = nj),
            (nx[155] = si),
            (nx[156] = sc),
            (nx[157] = sw),
            (nx[158] = s_),
            (nx[159] = nY),
            (nx[160] = t0),
            (nx[161] = sn),
            (nx[162] = sh),
            (nx[163] = sp),
            (nx[164] = sm),
            (nx[165] = nU),
            (nx[166] = t9),
            (nx[167] = sa),
            (nx[168] = sg),
            (nx[169] = eK))
          : (eK = nx[169]),
        nx[170] !== sM
          ? ((eQ = sM
              ? (0, s.jsx)("p", {
                  role: "alert",
                  className: "text-sm leading-5 text-secondary",
                  children: (0, s.jsx)(u.A, {
                    id: "businessProfiles.adAccounts.adminChoiceSaveFailed",
                    defaultMessage: "Your choice couldn\u2019t be saved. Try changing it again.",
                  }),
                })
              : null),
            (nx[170] = sM),
            (nx[171] = eQ))
          : (eQ = nx[171]),
        nx[172] !== sy || nx[173] !== sh
          ? ((eY = sy
              ? (0, s.jsx)("p", {
                  role: "status",
                  className: "text-sm leading-5 text-secondary",
                  children: sh
                    ? (0, s.jsx)(u.A, {
                        id: "businessProfiles.adAccounts.addAdminsUnavailable",
                        defaultMessage:
                          "Adding ad account admins isn\u2019t available right now. Try again later to finish this connection",
                      })
                    : (0, s.jsx)(u.A, { ...ny.adminEnrollmentUnavailable }),
                })
              : null),
            (nx[172] = sy),
            (nx[173] = sh),
            (nx[174] = eY))
          : (eY = nx[174]),
        nx[175] !== sI || nx[176] !== tF || nx[177] !== nE || nx[178] !== tG || nx[179] !== nD || nx[180] !== t9
          ? ((eX =
              nD && !sI && null == tG && null == tF && null != t9 && t9.id === nE
                ? (0, s.jsx)(A.l, {
                    type: "info",
                    role: "status",
                    variant: "callout",
                    layout: "verticalIcon",
                    icon: (0, s.jsx)(M.zOs, {}),
                    content: (0, s.jsx)(u.A, { ...ny.resumedFromSignIn }),
                  })
                : null),
            (nx[175] = sI),
            (nx[176] = tF),
            (nx[177] = nE),
            (nx[178] = tG),
            (nx[179] = nD),
            (nx[180] = t9),
            (nx[181] = eX))
          : (eX = nx[181]),
        nx[182] !== sT || nx[183] !== tB || nx[184] !== tt || nx[185] !== sR
          ? ((e4 = sR
              ? (0, s.jsx)(eN.d, { variant: "banner", reason: sT, signInFailed: tt, reading: null != tB })
              : null),
            (nx[182] = sT),
            (nx[183] = tB),
            (nx[184] = tt),
            (nx[185] = sR),
            (nx[186] = e4))
          : (e4 = nx[186]),
        nx[187] !== to || nx[188] !== sC || nx[189] !== sN || nx[190] !== sE || nx[191] !== sR || nx[192] !== te
          ? ((e7 =
              sC && (sE || (!sR && !te))
                ? (0, s.jsx)(A.l, {
                    type: to ? "info" : "error",
                    role: to ? "status" : "alert",
                    variant: "callout",
                    layout: "verticalIcon",
                    icon: (0, s.jsx)(M.zOs, {}),
                    content: (0, s.jsxs)("div", {
                      className: "flex flex-col gap-3",
                      children: [(0, s.jsx)(u.A, { ...sN }), sE ? (0, s.jsx)(D.U, {}) : null],
                    }),
                  })
                : null),
            (nx[187] = to),
            (nx[188] = sC),
            (nx[189] = sN),
            (nx[190] = sE),
            (nx[191] = sR),
            (nx[192] = te),
            (nx[193] = e7))
          : (e7 = nx[193]),
        nx[194] !== tO?.connectSecondary ||
        nx[195] !== sC ||
        nx[196] !== tF ||
        nx[197] !== sp ||
        nx[198] !== sW ||
        nx[199] !== sR
          ? ((e8 =
              sR || null == tF || sC || sW
                ? null
                : (0, s.jsx)(nb, {
                    error: tF,
                    connecting: !0,
                    secondaryConnection: tO?.connectSecondary === !0,
                    persistedEnrollment: sp,
                  })),
            (nx[194] = tO?.connectSecondary),
            (nx[195] = sC),
            (nx[196] = tF),
            (nx[197] = sp),
            (nx[198] = sW),
            (nx[199] = sR),
            (nx[200] = e8))
          : (e8 = nx[200]))
      let s6 = null != nW || sW ? void 0 : "polite",
        s7 = sL ? void 0 : "sr-only"
      ;(nx[201] !== sL ? ((nd = sL && (0, s.jsx)(nc, {})), (nx[201] = sL), (nx[202] = nd)) : (nd = nx[202]),
        nx[203] !== s6 || nx[204] !== s7 || nx[205] !== nd
          ? ((nu = (0, s.jsx)("div", { "aria-live": s6, "aria-atomic": "true", className: s7, children: nd })),
            (nx[203] = s6),
            (nx[204] = s7),
            (nx[205] = nd),
            (nx[206] = nu))
          : (nu = nx[206]),
        nx[207] !== sB || nx[208] !== nS
          ? ((nf = sB && null != nS && (0, s.jsx)(nr, {})), (nx[207] = sB), (nx[208] = nS), (nx[209] = nf))
          : (nf = nx[209]),
        nx[210] !== nj ||
        nx[211] !== sD ||
        nx[212] !== sL ||
        nx[213] !== sH ||
        nx[214] !== sj ||
        nx[215] !== tR ||
        nx[216] !== n6 ||
        nx[217] !== sR ||
        nx[218] !== te
          ? ((n_ = sL
              ? null
              : (0, s.jsx)(q.d, {
                  ref: nV,
                  type: "submit",
                  color: "primary",
                  size: "formAction",
                  className: "w-full",
                  loading: sR ? te && null == n6.owner && (0, ex.Kk)(n6.authority, nj) : tR,
                  disabled: sR ? sj : !sD,
                  children: (0, s.jsx)(u.A, { ...sH() }),
                })),
            (nx[210] = nj),
            (nx[211] = sD),
            (nx[212] = sL),
            (nx[213] = sH),
            (nx[214] = sj),
            (nx[215] = tR),
            (nx[216] = n6),
            (nx[217] = sR),
            (nx[218] = te),
            (nx[219] = n_))
          : (n_ = nx[219]))
      let s8 = (0, s.jsxs)("form", {
        ref: (e) => {
          if (null == e) return
          if (null == sK) {
            nJ.current = null
            return
          }
          let n = null != tB ? tG : tF
          ;(nJ.current?.error !== n || nJ.current.reason !== sK) &&
            ((nJ.current = { error: n, reason: sK }),
            (0, G.s)(nU, nj, {
              operation: "auth_notice",
              outcome: "shown",
              surface: "connect",
              reason: sK,
              ad_account_id: tJ,
              tenant_id: sk?.kind === "challenge" ? sk.challenge.tenant_id : void 0,
            }))
        },
        className: "flex flex-col gap-6 px-8 pt-6 pb-8",
        onSubmit: (e) => {
          ;(e.preventDefault(),
            sR
              ? sx ||
                (async () => {
                  !tu ||
                    null == sT ||
                    (n9 && null == tB && "tenant_policy" === sT && null == tJ) ||
                    (await (0, ex.F0)(
                      nU,
                      nj,
                      sT,
                      sF,
                      void 0,
                      nO || s_ || si ? t8 : void 0,
                      n9 && null == tB && "tenant_policy" === (0, ex.Di)(tF) ? tJ : void 0,
                      void 0,
                      !!s_ || void 0,
                      { action: "connect", connectSecondary: si },
                      void 0,
                      !n0 && null != (0, ex.Di)(tL)
                        ? async () => {
                            let e = { ...n2, separateConnectionRecovery: !1 }
                            ;(await nU.query.cancel(eS.fI, e, { exact: !0 }),
                              await nU.query.invalidate(eS.fI, e, { refetchType: "none" }),
                              (0, ex.yD)(nU.get(p.PO), nj) || (await nU.query.fetch(eS.fI, e).catch(eV)))
                          }
                        : void 0,
                      n1,
                    ),
                    tr.current &&
                      !(0, ex.yD)(nU.get(p.PO), nj) &&
                      nU.get(ex.cX)?.status === "success" &&
                      (nH(null), (nZ.current = nE ?? null), tD()))
                })()
              : sD &&
                (sn && null != se
                  ? nC?.({ intent: (0, ey.pK)(nU, nj, t9.id, se), account: t9 })
                  : sd || sU()
                    ? sq(t9.id)
                    : nX({ accountId: t9.id, connectSecondary: si, addAdAccountAdmins: s_ })))
        },
        children: [
          eR,
          (0, s.jsxs)(P.Ab, {
            align: "start",
            matchTriggerWidth: !0,
            modal: !0,
            size: "select",
            triggerButton: (0, s.jsxs)(q.d, {
              type: "button",
              color: "outlineGhost",
              size: "surveyCard",
              className: "w-full justify-between text-start accountSelector-U_ACXo",
              disabled: sv || n4 || (!n0 && tc) || !tW || 0 === t6.length,
              "aria-busy": tg || sA,
              "aria-label":
                null == t9
                  ? nL.formatMessage(ny.chooseAccount)
                  : nL.formatMessage(ny.selectedAccount, {
                      name: t9.name ?? nL.formatMessage(ny.accountFallback),
                      id: t9.id,
                    }),
              children: [eD, eO],
            }),
            children: [eL, eG],
          }),
          eB,
          ez,
          eH,
          eK,
          eQ,
          eY,
          eX,
          e4,
          e7,
          e8,
          nu,
          nf,
          n_,
        ],
      })
      return (
        nx[220] !== s$ ||
        nx[221] !== sJ ||
        nx[222] !== tO ||
        nx[223] !== sD ||
        nx[224] !== nW ||
        nx[225] !== sq ||
        nx[226] !== si ||
        nx[227] !== sY ||
        nx[228] !== s_ ||
        nx[229] !== sn ||
        nx[230] !== tT ||
        nx[231] !== tD ||
        nx[232] !== sV ||
        nx[233] !== sZ ||
        nx[234] !== t9 ||
        nx[235] !== sW ||
        nx[236] !== n8
          ? ((nA = sW
              ? (0, s.jsx)(
                  en,
                  {
                    prompt: sY,
                    adAccountId: t9.id,
                    allowAgentOverride: s$,
                    allowKeep: sJ,
                    disabled: !sD,
                    returnFocusRef: nV,
                    onBack: tD,
                    onConfirm: (e, n) => {
                      let t = null != sZ || (n8 && s$),
                        s = e ? "keep_existing_agent" : s$ || void 0,
                        a =
                          null != s &&
                          tO.agentFollowup === n &&
                          tO.agentOverride === s &&
                          (null == sV || sV === (!0 === tO.addAdAccountAdmins))
                      tT({
                        ...tO,
                        backgroundConnect: t,
                        ...(t && { attemptId: sZ ?? (a ? tO.attemptId : crypto.randomUUID()) }),
                        agentOverride: s,
                        agentFollowup: n,
                        agentCopyToken: s$ ? void 0 : sY.agent_copy_token,
                        ...(null != sV && { addAdAccountAdmins: sV || void 0, persistedEnrollment: sV }),
                      })
                    },
                  },
                  sY.agent_copy_token,
                )
              : null != nW &&
                (0, s.jsx)(W, {
                  addAdAccountAdmins: nW.addAdAccountAdmins,
                  connectSecondary: nW.connectSecondary,
                  disabled:
                    !sD || sn || t9.id !== nW.accountId || si !== nW.connectSecondary || s_ !== nW.addAdAccountAdmins,
                  returnFocusRef: nV,
                  onBack: () => nX(null),
                  onConfirm: () => {
                    ;(nX(null), sq(nW.accountId))
                  },
                })),
            (nx[220] = s$),
            (nx[221] = sJ),
            (nx[222] = tO),
            (nx[223] = sD),
            (nx[224] = nW),
            (nx[225] = sq),
            (nx[226] = si),
            (nx[227] = sY),
            (nx[228] = s_),
            (nx[229] = sn),
            (nx[230] = tT),
            (nx[231] = tD),
            (nx[232] = sV),
            (nx[233] = sZ),
            (nx[234] = t9),
            (nx[235] = sW),
            (nx[236] = n8),
            (nx[237] = nA))
          : (nA = nx[237]),
        (0, s.jsxs)(s.Fragment, { children: [sQ, s8, nA] })
      )
    }
    function eV() {}
    function eZ(e) {
      return !0 === e.is_sole_profile_admin
    }
    function eJ(e) {
      return e.adAccountId
    }
    function e$(e) {
      return e.accounts
    }
    function e0(e) {
      return !0 === e.can_connect_secondary
    }
    function e1(e) {
      return e.can_connect
    }
    function e2(e) {
      return !0 === e.ad_account_admin_enrollment_supported
    }
    function e3(e) {
      return null != e
    }
    function e4(e) {
      let n,
        t,
        i,
        o,
        l,
        r,
        d,
        f = (0, a.c)(35),
        {
          authority: m,
          account: g,
          response: p,
          savedDisconnect: h,
          disabled: _,
          refreshing: b,
          onRefresh: y,
          onSelect: A,
        } = e,
        x = (0, c.gh)(E.u),
        { id: j } = g
      f[0] !== j || f[1] !== m || f[2] !== p
        ? ((n = (0, ey.Qw)(p, m, j)), (f[0] = j), (f[1] = m), (f[2] = p), (f[3] = n))
        : (n = f[3])
      let v = n,
        P = (0, ey.S0)(m, j, v)
      if (null == v || ("disconnected" === v.state && null == h)) return null
      let w = h ?? P,
        I = null == P && "connected" === v.state && "available" !== v.disconnect_readiness
      if (null != h) {
        let e
        ;(f[4] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, s.jsx)(eM, {})), (f[4] = e)) : (e = f[4]),
          (t = e))
      } else if ("disconnecting" === v.state) {
        let e
        ;(f[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(u.A, {
              id: "businessProfiles.adAccounts.finishDisconnect",
              defaultMessage: "Finish disconnecting",
            })),
            (f[5] = e))
          : (e = f[5]),
          (t = e))
      } else if ("reconnecting" === v.state || null != P) {
        let e
        ;(f[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(u.A, {
              id: "businessProfiles.adAccounts.finishReconnect",
              defaultMessage: "Finish reconnecting",
            })),
            (f[6] = e))
          : (e = f[6]),
          (t = e))
      } else {
        let e
        ;(f[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(u.A, { id: "businessProfiles.adAccounts.disconnect", defaultMessage: "Disconnect" })),
            (f[7] = e))
          : (e = f[7]),
          (t = e))
      }
      return (
        f[8] !== _ || f[9] !== I || f[10] !== v || f[11] !== b || f[12] !== h || f[13] !== w
          ? ((i = I || (null != h && b) || (_ && null == w && !(0, T.E)(v.state, "disconnecting", "reconnecting"))),
            (f[8] = _),
            (f[9] = I),
            (f[10] = v),
            (f[11] = b),
            (f[12] = h),
            (f[13] = w),
            (f[14] = i))
          : (i = f[14]),
        f[15] !== g || f[16] !== j || f[17] !== m || f[18] !== v || f[19] !== A || f[20] !== w || f[21] !== x
          ? ((o = () => {
              null == w
                ? A({ intent: (0, ey.pK)(x, m, j, v), account: g })
                : (0, ey.Eq)(x, w)
                  ? A({ intent: w, account: g })
                  : (0, ey.Hy)(x, w)
            }),
            (f[15] = g),
            (f[16] = j),
            (f[17] = m),
            (f[18] = v),
            (f[19] = A),
            (f[20] = w),
            (f[21] = x),
            (f[22] = o))
          : (o = f[22]),
        f[23] !== t || f[24] !== i || f[25] !== o
          ? ((l = (0, s.jsx)(q.d, {
              type: "button",
              color: "outlineGhost",
              size: "dialog",
              disabled: i,
              onClick: o,
              children: t,
            })),
            (f[23] = t),
            (f[24] = i),
            (f[25] = o),
            (f[26] = l))
          : (l = f[26]),
        f[27] !== I || f[28] !== v || f[29] !== y || f[30] !== b
          ? ((r = I
              ? (0, s.jsxs)(s.Fragment, {
                  children: [
                    (0, s.jsx)("p", {
                      role: "status",
                      className: "text-sm text-secondary",
                      children: (0, s.jsx)(eE, { migrationRequired: "migration_required" === v.disconnect_readiness }),
                    }),
                    (0, s.jsx)(q.d, {
                      type: "button",
                      color: "outlineGhost",
                      size: "dialog",
                      disabled: b,
                      onClick: y,
                      children: (0, s.jsx)(u.A, {
                        id: "businessProfiles.adAccounts.lifecycleRefresh",
                        defaultMessage: "Refresh",
                      }),
                    }),
                  ],
                })
              : null),
            (f[27] = I),
            (f[28] = v),
            (f[29] = y),
            (f[30] = b),
            (f[31] = r))
          : (r = f[31]),
        f[32] !== l || f[33] !== r
          ? ((d = (0, s.jsxs)("div", { className: "flex max-w-72 flex-col items-end gap-2", children: [l, r] })),
            (f[32] = l),
            (f[33] = r),
            (f[34] = d))
          : (d = f[34]),
        d
      )
    }
    function e5(e, n, t, s) {
      ;((0, z.xz)(e.queryClient, n.accountId, n.profileId),
        e.queryClient.resetQueries({ queryKey: (0, eI.VX)(n), exact: !0 }),
        e.queryClient.resetQueries({ queryKey: (0, H.zl)(n).queryKey, exact: !0 }))
      let a = !(0, ex.yD)(e.get(p.PO), n)
      for (let i of [!1, !0]) {
        let o = { authority: n, separateConnectionRecovery: i }
        ;(e.query.invalidate(eS.xP, o, { refetchType: "none" }),
          (i || t || !a) &&
            (e.query.cancel(eS.fI, o, { exact: !0 }),
            null != s && e.query.cancel(eS.fI, { ...o, handoffFlowId: s }, { exact: !0 })),
          e.query.invalidate(eS.fI, o, { refetchType: a && i && t ? "active" : "none" }))
      }
      let i = { authority: n, separateConnectionRecovery: !0 }
      return (
        (t && a) ||
          (e.query.cancel(eS.c6, i, { exact: !0 }),
          null != s && e.query.cancel(eS.c6, { ...i, handoffFlowId: s }, { exact: !0 })),
        e.query.invalidate(eS.c6, i, { refetchType: "none" }),
        a
      )
    }
    function e6(e, n) {
      return e.get(eA.JQ).some((e) => e.attemptId === n.attemptId && "submitting" === e.phase)
    }
    function e7(e) {
      let n,
        t,
        i,
        l,
        d,
        f,
        g,
        h,
        _,
        b,
        y,
        x,
        j,
        P,
        w,
        I,
        S,
        M,
        C,
        F,
        L,
        B,
        z,
        H,
        K,
        Q,
        Y,
        W,
        X = (0, a.c)(174),
        {
          operation: V,
          canDismissPending: Z,
          handoff: J,
          closeButton: $,
          dismissalBlockedRef: ee,
          onConnected: en,
        } = e,
        et = (0, c.gh)(E.u),
        es = (0, m.$P)("/auth/login")
      X[0] === Symbol.for("react.memo_cache_sentinel") ? ((n = U.oD), (X[0] = n)) : (n = X[0])
      let ea = (0, N.Zj)(n),
        ei = eW(),
        ec = (0, N.Zj)("786954243"),
        el = (0, c.Ul)(ex.cX),
        er = (0, c.Ul)(k.s)
      X[1] !== er ? ((t = { enabled: er }), (X[1] = er), (X[2] = t)) : (t = X[2])
      let { data: ed, error: eu, refetch: ef } = (0, c._U)(eA.pK, V, t)
      ;(X[3] !== ed || X[4] !== V || X[5] !== et
        ? ((i = () => {
            "submitting" === V.phase && null != ed && et.get(eA.JQ).includes(V) && (0, eA.cM)(et, V, "polling")
          }),
          (l = [ed, V, et]),
          (X[3] = ed),
          (X[4] = V),
          (X[5] = et),
          (X[6] = i),
          (X[7] = l))
        : ((i = X[6]), (l = X[7])),
        (0, r.useEffect)(i, l),
        X[8] !== ed ? ((d = ed ?? {}), (X[8] = ed), (X[9] = d)) : (d = X[9]))
      let {
          status: eg,
          reason: ep,
          ad_account_admins_enrolled: eh,
          campaign_updates_status: e_,
          followup_status: eb,
        } = d,
        ey = "needs_reauth" === eg,
        ej = "succeeded" === eg,
        ev = "failed" === eg,
        eP = ed?.retry_placeholder_connect === !0,
        eI = ej && !0 === V.addAdAccountAdmins && !0 !== eh,
        eS = "connected" === eg || (ej && !eI),
        eM = ev || ey || eI,
        eC = null != V.agentOverride && eP,
        ek = !eS && !eM,
        eE = ek && !Z && null == eu
      ;(X[10] !== eE
        ? ((f = () => eE), (g = [eE]), (X[10] = eE), (X[11] = f), (X[12] = g))
        : ((f = X[11]), (g = X[12])),
        (0, r.useImperativeHandle)(ee, f, g),
        X[13] !== eu || X[14] !== V || X[15] !== et || X[16] !== ek
          ? ((h = () => {
              null != eu && ek && (0, eA.VI)(et, V)
            }),
            (_ = [eu, V, et, ek]),
            (X[13] = eu),
            (X[14] = V),
            (X[15] = et),
            (X[16] = ek),
            (X[17] = h),
            (X[18] = _))
          : ((h = X[17]), (_ = X[18])),
        (0, r.useEffect)(h, _))
      let eT = null != J && V.adsManagerFlowId === J.flowId,
        eF = (0, r.useRef)(null)
      ;(X[19] !== eM || X[20] !== J || X[21] !== V || X[22] !== eT || X[23] !== et
        ? ((b = () => {
            !(!eT || !eM || eF.current === V.attemptId || (0, ex.yD)(et.get(p.PO), V)) &&
              et.get(eA.JQ).some((e) => e.attemptId === V.attemptId) &&
              ((eF.current = V.attemptId),
              (0, ew.DN)(
                et,
                V,
                J,
                "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_STEP_CONNECT_RESULT",
                "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_OUTCOME_FAILED",
              ))
          }),
          (y = [eM, J, V, eT, et]),
          (X[19] = eM),
          (X[20] = J),
          (X[21] = V),
          (X[22] = eT),
          (X[23] = et),
          (X[24] = b),
          (X[25] = y))
        : ((b = X[24]), (y = X[25])),
        (0, r.useEffect)(b, y),
        X[26] !== e_ ||
        X[27] !== eb ||
        X[28] !== J ||
        X[29] !== eS ||
        X[30] !== en ||
        X[31] !== V ||
        X[32] !== eT ||
        X[33] !== et ||
        X[34] !== ea
          ? ((x = () => {
              let e
              !eS ||
                (0, ex.yD)(et.get(p.PO), V) ||
                !et.get(eA.JQ).some((e) => e.attemptId === V.attemptId) ||
                ((0, eA.HE)(et, V) &&
                  ((0, G.s)(et, V, {
                    operation: "connect",
                    outcome: "acknowledged",
                    surface: "connect",
                    ad_account_id: V.adAccountId,
                  }),
                  null != J &&
                    (e =
                      V.adAccountId !== J.adAccountId
                        ? "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_OUTCOME_DIFFERENT_ACCOUNT"
                        : eT
                          ? "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_OUTCOME_SUCCEEDED"
                          : "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_OUTCOME_ALREADY_CONNECTED"),
                  null != e &&
                    (0, ew.DN)(et, V, J, "CHATGPT_BUSINESS_PROFILE_ADS_MANAGER_HANDOFF_STEP_CONNECT_RESULT", e),
                  en({
                    businessProfileId: V.profileId,
                    adAccountId: V.adAccountId,
                    ...eU(eb),
                    ...(e_ && { campaignUpdatesStatus: e_ }),
                  }),
                  e5(et, V, ea, J?.flowId)))
            }),
            (j = [e_, eb, J, eS, en, V, eT, et, ea]),
            (X[26] = e_),
            (X[27] = eb),
            (X[28] = J),
            (X[29] = eS),
            (X[30] = en),
            (X[31] = V),
            (X[32] = eT),
            (X[33] = et),
            (X[34] = ea),
            (X[35] = x),
            (X[36] = j))
          : ((x = X[35]), (j = X[36])),
        (0, r.useEffect)(x, j),
        X[37] !== J?.flowId || X[38] !== ep || X[39] !== et || X[40] !== ea
          ? ((P = (e) => {
              if ("admin_enrollment_unavailable" === ep) {
                let n = et.get(ex.RX).find((n) => n.attemptId === e.attemptId && (0, ex.pJ)(n, e, e.adAccountId))
                if (null != n)
                  try {
                    ;(0, ex.Eg)(et, n.authority, n.adAccountId, n.addAdAccountAdmins, { ...n, submission: "draft" })
                  } catch {
                    ;(0, ex.pW)(et, e, e.adAccountId, n)
                  }
                ;(0, eA.Ov)(et, e)
              } else (0, eA.cM)(et, e, "retry_connection")
              e5(et, e, ea, J?.flowId)
            }),
            (X[37] = J?.flowId),
            (X[38] = ep),
            (X[39] = et),
            (X[40] = ea),
            (X[41] = P))
          : (P = X[41]))
      let eR = P
      X[42] !== et
        ? ((w = (e, n) =>
            (0, ex.yD)(et.get(p.PO), e)
              ? void 0
              : et
                  .get(eA.JQ)
                  .find(
                    (t) =>
                      (0, ex.Kk)(t, e) &&
                      t.adAccountId === e.adAccountId &&
                      t.attemptId === e.attemptId &&
                      t.requestId === n &&
                      (0, T.E)(t.phase, "submitting", "polling"),
                  )),
          (X[42] = et),
          (X[43] = w))
        : (w = X[43])
      let eD = w
      ;(X[44] !== et ? ((I = (e) => (0, eA.TQ)(et, e)), (X[44] = et), (X[45] = I)) : (I = X[45]),
        X[46] !== eD || X[47] !== ep || X[48] !== eR || X[49] !== et
          ? ((S = (e, n) => {
              let t = eD(n, e.operation_id)
              null != t &&
                ("failed" !== e.status || e.reason !== ep || (t.agentOverride && !0 === e.retry_placeholder_connect)
                  ? et.query.setData(eA.pK, t, e)
                  : eR(t))
            }),
            (X[46] = eD),
            (X[47] = ep),
            (X[48] = eR),
            (X[49] = et),
            (X[50] = S))
          : (S = X[50]),
        X[51] !== eC || X[52] !== eD || X[53] !== eR || X[54] !== et
          ? ((M = (e, n) => {
              let t = eD(n, n.requestId)
              null != t &&
                (e instanceof R.FetchError &&
                e.status >= 400 &&
                e.status < 500 &&
                408 !== e.status &&
                !(eC && (401 === e.status || 403 === e.status))
                  ? eR(t)
                  : et.query.invalidate(eA.pK, t, { exact: !0 }))
            }),
            (X[51] = eC),
            (X[52] = eD),
            (X[53] = eR),
            (X[54] = et),
            (X[55] = M))
          : (M = X[55]),
        X[56] !== I || X[57] !== S || X[58] !== M
          ? ((C = { mutationFn: I, onSuccess: S, onError: M }), (X[56] = I), (X[57] = S), (X[58] = M), (X[59] = C))
          : (C = X[59]))
      let { mutate: eq, isPending: eL } = (0, o.n)(C)
      X[60] !== eu || X[61] !== V.adAccountId || X[62] !== V.profileId
        ? ((F = (0, O.ID)(eu, V.profileId, V.adAccountId)),
          (X[60] = eu),
          (X[61] = V.adAccountId),
          (X[62] = V.profileId),
          (X[63] = F))
        : (F = X[63])
      let eG = F,
        eB = eG?.kind === "challenge" ? eG.challenge : null,
        ez = ey || null != eG
      X[64] !== eu || X[65] !== ez
        ? ((L = ez ? "tenant_policy" : (0, ex.Di)(eu)), (X[64] = eu), (X[65] = ez), (X[66] = L))
        : (L = X[66])
      let eH = L,
        eK = ed?.reauthentication ?? eB?.reauthentication,
        eQ = !ei && null == eK && (ey || null != eB),
        eY = ed?.tenant_id ?? eB?.tenant_id
      X[67] !== eY ? ((B = (0, O.t7)(eY)), (X[67] = eY), (X[68] = B)) : (B = X[68])
      let eX = B
      if (ez && !eQ && ("available" !== eK || null == eX)) {
        let e,
          n,
          t,
          a,
          i,
          o,
          c = "no_compatible_method" === eK,
          l = c ? ny.noCompatibleMethod : ny.compatibilityUnavailable
        ;(X[69] !== l ? ((e = (0, s.jsx)(u.A, { ...l })), (X[69] = l), (X[70] = e)) : (e = X[70]),
          X[71] !== c ? ((n = c ? (0, s.jsx)(D.U, {}) : null), (X[71] = c), (X[72] = n)) : (n = X[72]),
          X[73] !== e || X[74] !== n
            ? ((t = (0, s.jsxs)("div", { className: "flex flex-col gap-3", children: [e, n] })),
              (X[73] = e),
              (X[74] = n),
              (X[75] = t))
            : (t = X[75]),
          X[76] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, s.jsx)(u.A, { ...ny.retry })), (X[76] = a))
            : (a = X[76]),
          X[77] !== eC || X[78] !== ey || X[79] !== V || X[80] !== ef || X[81] !== eR || X[82] !== eq
            ? ((i = () => {
                eC ? eq(V) : ey ? eR(V) : ef()
              }),
              (X[77] = eC),
              (X[78] = ey),
              (X[79] = V),
              (X[80] = ef),
              (X[81] = eR),
              (X[82] = eq),
              (X[83] = i))
            : (i = X[83]),
          X[84] !== t || X[85] !== i
            ? ((o = (0, s.jsx)(A.l, {
                type: "error",
                role: "alert",
                variant: "callout",
                content: t,
                primaryCtaText: a,
                primaryCtaColor: "outlineGhost",
                onPrimaryCtaClick: i,
              })),
              (X[84] = t),
              (X[85] = i),
              (X[86] = o))
            : (o = X[86]),
          (z = o))
      } else if (null != eH) {
        let e, n, t, a, i, o
        X[87] !== eH ||
        X[88] !== eC ||
        X[89] !== ec ||
        X[90] !== eQ ||
        X[91] !== es ||
        X[92] !== ey ||
        X[93] !== V ||
        X[94] !== ef ||
        X[95] !== eT ||
        X[96] !== et ||
        X[97] !== eX
          ? ((e = async () => {
              ;(eC && (0, eA.cM)(et, V, "retry_start"),
                await (0, ex.F0)(
                  et,
                  V,
                  eH,
                  es,
                  void 0,
                  V.adAccountId,
                  void 0,
                  eQ ? void 0 : eX,
                  V.addAdAccountAdmins,
                  { connectSecondary: !1, ...(ey && !eC ? {} : { submittedAttemptId: V.attemptId }) },
                  void 0,
                  void 0,
                  eT ? V.adsManagerFlowId : void 0,
                ))
              let e = et.get(ex.cX)
              if (null != e && (0, ex.Kk)(e.authority, V)) {
                if (eC) {
                  "error" === e.status && (0, eA.cM)(et, V, "polling")
                  return
                }
                "error" !== e.status && (ey ? (0, eA.cM)(et, V, "retry_connection") : "success" === e.status && ef())
              }
            }),
            (X[87] = eH),
            (X[88] = eC),
            (X[89] = ec),
            (X[90] = eQ),
            (X[91] = es),
            (X[92] = ey),
            (X[93] = V),
            (X[94] = ef),
            (X[95] = eT),
            (X[96] = et),
            (X[97] = eX),
            (X[98] = e))
          : (e = X[98])
        let c = e,
          l = el?.status === "error"
        X[99] !== eH || X[100] !== l
          ? ((n = (0, s.jsx)(eN.d, { variant: "banner", reason: eH, signInFailed: l })),
            (X[99] = eH),
            (X[100] = l),
            (X[101] = n))
          : (n = X[101])
        let r = el?.status === "signing-in"
        ;(X[102] !== c ? ((t = () => void c()), (X[102] = c), (X[103] = t)) : (t = X[103]),
          X[104] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, s.jsx)(u.A, { ...ny.signInAgain })), (X[104] = a))
            : (a = X[104]),
          X[105] !== r || X[106] !== t
            ? ((i = (0, s.jsx)(q.d, {
                type: "button",
                color: "primary",
                size: "formAction",
                disabled: r,
                onClick: t,
                children: a,
              })),
              (X[105] = r),
              (X[106] = t),
              (X[107] = i))
            : (i = X[107]),
          X[108] !== n || X[109] !== i
            ? ((o = (0, s.jsxs)(s.Fragment, { children: [n, i] })), (X[108] = n), (X[109] = i), (X[110] = o))
            : (o = X[110]),
          (z = o))
      } else if (null != eu) {
        let e, n
        ;(X[111] !== eu || X[112] !== V || X[113] !== ef || X[114] !== et
          ? ((e = () => {
              "submitting" !== V.phase && R.FetchError.hasStatus(eu, 404) ? (0, eA.cM)(et, V, "retry_start") : ef()
            }),
            (X[111] = eu),
            (X[112] = V),
            (X[113] = ef),
            (X[114] = et),
            (X[115] = e))
          : (e = X[115]),
          X[116] !== eu || X[117] !== e
            ? ((n = (0, s.jsx)(nm, { error: eu, onRetry: e })), (X[116] = eu), (X[117] = e), (X[118] = n))
            : (n = X[118]),
          (z = n))
      } else if (ev || eI) {
        let e, n, t, a, i, o, c, l, r, d
        X[119] !== ed || X[120] !== ep
          ? ((e = "agent_migration_required" === ep ? em(ed) : void 0), (X[119] = ed), (X[120] = ep), (X[121] = e))
          : (e = X[121])
        let f = e
        X[122] !== ed || X[123] !== ev || X[124] !== ep
          ? ((n = ev && "already_connected" === ep ? eO.safeParse(ed).data : void 0),
            (X[122] = ed),
            (X[123] = ev),
            (X[124] = ep),
            (X[125] = n))
          : (n = X[125])
        let m = n,
          g = ep ?? ""
        X[126] !== g ? ((t = nj.has(g)), (X[126] = g), (X[127] = t)) : (t = X[127])
        let p = t
        X[128] !== g || X[129] !== f
          ? ((a = null != f ? (0, s.jsx)(eo, { ...f }) : (0, s.jsx)(u.A, { ...e8(g) })),
            (X[128] = g),
            (X[129] = f),
            (X[130] = a))
          : (a = X[130])
        let h = a
        X[131] !== m || X[132] !== h
          ? ((i = null != m ? (0, s.jsx)(n_, { message: m }) : (0, s.jsx)("p", { role: "alert", children: h })),
            (X[131] = m),
            (X[132] = h),
            (X[133] = i))
          : (i = X[133])
        let _ = null != m ? "formAction" : "dialogAction"
        ;(X[134] !== eC ||
        X[135] !== J?.flowId ||
        X[136] !== V ||
        X[137] !== p ||
        X[138] !== ep ||
        X[139] !== eR ||
        X[140] !== eq ||
        X[141] !== eP ||
        X[142] !== et ||
        X[143] !== ea
          ? ((o = () => {
              p
                ? ((0, ex.pW)(et, V, V.adAccountId, V), (0, eA.Ov)(et, V), e5(et, V, ea, J?.flowId))
                : V.phased && eP && ((0, T.E)(ep, "unavailable", "conflict") || ("access_denied" === ep && eC))
                  ? eq(V)
                  : eR(V)
            }),
            (X[134] = eC),
            (X[135] = J?.flowId),
            (X[136] = V),
            (X[137] = p),
            (X[138] = ep),
            (X[139] = eR),
            (X[140] = eq),
            (X[141] = eP),
            (X[142] = et),
            (X[143] = ea),
            (X[144] = o))
          : (o = X[144]),
          X[145] !== p ? ((c = !p && (0, s.jsx)(u.A, { ...ny.retry })), (X[145] = p), (X[146] = c)) : (c = X[146]),
          X[147] !== m || X[148] !== p
            ? ((l =
                p &&
                (null != m
                  ? (0, s.jsx)(u.A, { id: "businessProfiles.adAccounts.connect.back", defaultMessage: "Back" })
                  : (0, s.jsx)(u.A, {
                      id: "businessProfiles.adAccounts.connect.backToAccounts",
                      defaultMessage: "Back to ad accounts",
                    }))),
              (X[147] = m),
              (X[148] = p),
              (X[149] = l))
            : (l = X[149]),
          X[150] !== eL || X[151] !== _ || X[152] !== o || X[153] !== c || X[154] !== l
            ? ((r = (0, s.jsxs)(q.d, {
                type: "button",
                color: "outlineGhost",
                size: _,
                disabled: eL,
                onClick: o,
                children: [c, l],
              })),
              (X[150] = eL),
              (X[151] = _),
              (X[152] = o),
              (X[153] = c),
              (X[154] = l),
              (X[155] = r))
            : (r = X[155]),
          X[156] !== i || X[157] !== r
            ? ((d = (0, s.jsxs)(s.Fragment, { children: [i, r] })), (X[156] = i), (X[157] = r), (X[158] = d))
            : (d = X[158]),
          (z = d))
      } else {
        let e
        ;(X[159] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("div", { role: "status", children: (0, s.jsx)(nc, {}) })), (X[159] = e))
          : (e = X[159]),
          (z = e))
      }
      return (
        X[160] !== $ || X[161] !== eE
          ? ((H = null != $ ? (0, s.jsx)(nl, { closeButton: eE ? void 0 : $ }) : null),
            (X[160] = $),
            (X[161] = eE),
            (X[162] = H))
          : (H = X[162]),
        X[163] === Symbol.for("react.memo_cache_sentinel")
          ? ((K = (0, s.jsx)(v.L3, {
              className: "text-center text-heading-lg font-semibold",
              children: (0, s.jsx)(u.A, { ...ny.confirmTitle }),
            })),
            (X[163] = K))
          : (K = X[163]),
        X[164] !== $ || X[165] !== eE || X[166] !== ek
          ? ((Q = null != $ && ek && !eE && (0, s.jsx)(nr, {})),
            (X[164] = $),
            (X[165] = eE),
            (X[166] = ek),
            (X[167] = Q))
          : (Q = X[167]),
        X[168] !== z || X[169] !== Q
          ? ((Y = (0, s.jsxs)("div", { className: "flex flex-col gap-6 px-8 pt-6 pb-8", children: [K, z, Q] })),
            (X[168] = z),
            (X[169] = Q),
            (X[170] = Y))
          : (Y = X[170]),
        X[171] !== H || X[172] !== Y
          ? ((W = (0, s.jsxs)(s.Fragment, { children: [H, Y] })), (X[171] = H), (X[172] = Y), (X[173] = W))
          : (W = X[173]),
        W
      )
    }
    function e8(e) {
      let n = e ?? ""
      return nj.get(n) ?? nv.get(n) ?? ny.connectError
    }
    function e9(e) {
      return R.FetchError.hasStatus(e, 403) && "business_profile_tenant_authentication_policy" === e.errorCode
    }
    function ne(e) {
      if (
        R.FetchError.hasStatus(e, 409) &&
        "business_profile_ad_account_already_connected" === e.errorCode &&
        e.diagnosticError instanceof y.rX
      )
        return eO.safeParse(e.diagnosticError.jsonError).data
    }
    function nn(e) {
      return (e?.state ?? "connected") === "connected"
    }
    function nt(e, n, t) {
      return !0 === e.addAdAccountAdmins && (0, eS.MQ)(n, t, e.adAccountId)
    }
    function ns(e, n, t, s) {
      for (let a of n)
        (0, ex.Kk)(a.authority, s) && "submitted" === a.submission && nt(a, t, s) && (0, ex.pW)(e, s, a.adAccountId, a)
    }
    function na(e, n, t = []) {
      let s = new Map(e.map((e) => [e.id, e]))
      for (let e of t) {
        let n = s.get(e.id)
        s.set(e.id, {
          ...e,
          name: e.name ?? n?.name ?? null,
          icon_url: e.icon_url ?? n?.icon_url ?? null,
          connection_pending: !0 === e.connection_pending,
        })
      }
      for (let e of n) {
        let n = s.get(e)
        n?.admin_enrollment_pending !== !0 &&
          s.set(e, { ...(n ?? { id: e, name: null, icon_url: null }), connection_pending: !0 })
      }
      return Array.from(s.values())
    }
    function ni(e) {
      let n,
        t = (0, a.c)(2),
        { account: i } = e
      return (
        t[0] !== i.icon_url
          ? ((n = i.icon_url
              ? (0, s.jsx)("img", {
                  src: i.icon_url,
                  alt: "",
                  className: "size-9 shrink-0 rounded-full object-contain",
                })
              : (0, s.jsx)("div", {
                  className:
                    "flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-secondary",
                  children: (0, s.jsx)(M.TGw, {}),
                })),
            (t[0] = i.icon_url),
            (t[1] = n))
          : (n = t[1]),
        n
      )
    }
    function no(e) {
      let n,
        t,
        i,
        o,
        c,
        l,
        r,
        d,
        f,
        m = (0, a.c)(24),
        { account: g, adsManagerHref: p, showPendingStatus: h } = e,
        _ = void 0 !== h && h
      ;(m[0] !== g ? ((n = (0, s.jsx)(ni, { account: g })), (m[0] = g), (m[1] = n)) : (n = m[1]),
        m[2] !== g.name
          ? ((t = g.name ?? (0, s.jsx)(u.A, { ...ny.accountFallback })), (m[2] = g.name), (m[3] = t))
          : (t = m[3]),
        m[4] !== t
          ? ((i = (0, s.jsx)("p", { className: "truncate text-sm leading-5 text-default", children: t })),
            (m[4] = t),
            (m[5] = i))
          : (i = m[5]),
        m[6] !== g.id
          ? ((o = (0, s.jsx)("p", {
              className: "truncate text-xs leading-4 text-tertiary select-text",
              title: g.id,
              children: g.id,
            })),
            (m[6] = g.id),
            (m[7] = o))
          : (o = m[7]),
        m[8] !== g || m[9] !== _
          ? ((c =
              _ && (0, eS.kT)(g)
                ? (0, s.jsx)("p", {
                    className: "text-xs leading-4 text-secondary",
                    children: (0, s.jsx)(u.A, { ...ny.connectionPending }),
                  })
                : null),
            (m[8] = g),
            (m[9] = _),
            (m[10] = c))
          : (c = m[10]),
        m[11] !== i || m[12] !== o || m[13] !== c
          ? ((l = (0, s.jsxs)("div", { className: "min-w-0", children: [i, o, c] })),
            (m[11] = i),
            (m[12] = o),
            (m[13] = c),
            (m[14] = l))
          : (l = m[14]),
        m[15] !== n || m[16] !== l
          ? ((r = (0, s.jsxs)("div", { className: "flex min-w-0 items-center gap-3", children: [n, l] })),
            (m[15] = n),
            (m[16] = l),
            (m[17] = r))
          : (r = m[17]))
      let b = r
      return null == p
        ? b
        : (m[18] !== p
            ? ((d = (0, s.jsx)(S.g, {
                href: p,
                openTarget: "external-browser",
                size: 16,
                className: "shrink-0 text-secondary",
              })),
              (m[18] = p),
              (m[19] = d))
            : (d = m[19]),
          m[20] !== p || m[21] !== b || m[22] !== d
            ? ((f = (0, s.jsxs)(w.G, {
                href: p,
                initiator: "external_link",
                openAsWebsite: !0,
                openTarget: "external-browser",
                appearance: "inherit",
                underline: "none",
                className: "flex min-w-0 flex-1 items-center gap-2 rounded-lg hover:bg-secondary-ghost-hover",
                children: [b, d],
              })),
              (m[20] = p),
              (m[21] = b),
              (m[22] = d),
              (m[23] = f))
            : (f = m[23]),
          f)
    }
    function nc() {
      let e,
        n = (0, a.c)(1)
      return (
        n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsxs)("div", {
              className: "flex min-h-10.5 items-center justify-center gap-2 text-sm text-secondary",
              children: [
                (0, s.jsx)("span", {
                  "aria-hidden": !0,
                  className: "inline-flex shrink-0",
                  children: (0, s.jsx)(C.y, { as: "span", className: "icon-sm" }),
                }),
                (0, s.jsx)(u.A, {
                  id: "businessProfiles.adAccounts.connectingStatus",
                  defaultMessage: "Connecting\u2026 This may take a few minutes.",
                }),
              ],
            })),
            (n[0] = e))
          : (e = n[0]),
        e
      )
    }
    function nl(e) {
      let n,
        t,
        i,
        o = (0, a.c)(5),
        { closeButton: c } = e
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel") ? ((n = (0, s.jsx)(eb, {})), (o[0] = n)) : (n = o[0]),
        o[1] !== c
          ? ((t = null != c && (0, s.jsx)("div", { className: "absolute end-6 top-6", children: c })),
            (o[1] = c),
            (o[2] = t))
          : (t = o[2]),
        o[3] !== t
          ? ((i = (0, s.jsxs)("div", { className: "relative", children: [n, t] })), (o[3] = t), (o[4] = i))
          : (i = o[4]),
        i
      )
    }
    function nr() {
      let e,
        n = (0, a.c)(1)
      return (
        n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("p", {
              className: "text-center text-sm text-secondary",
              children: (0, s.jsx)(u.A, {
                id: "businessProfiles.adAccounts.connect.checkLater",
                defaultMessage: "You can close this window and check the connection status later.",
              }),
            })),
            (n[0] = e))
          : (e = n[0]),
        e
      )
    }
    function nd(e) {
      let n,
        t,
        i = (0, a.c)(2),
        { dismissalBlockedRef: o } = e
      return (
        i[0] === Symbol.for("react.memo_cache_sentinel") ? ((n = []), (i[0] = n)) : (n = i[0]),
        (0, r.useImperativeHandle)(o, nu, n),
        i[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsxs)("div", {
              role: "status",
              className: "flex items-center justify-center gap-2 py-6 text-sm text-secondary",
              children: [(0, s.jsx)(C.y, {}), (0, s.jsx)(u.A, { ...ny.loading })],
            })),
            (i[1] = t))
          : (t = i[1]),
        t
      )
    }
    function nu() {
      return !0
    }
    function nf(e) {
      let n,
        t,
        i,
        o,
        l,
        d,
        f,
        g,
        p = (0, a.c)(29),
        { authority: h, reason: b } = e,
        y = (0, c.gh)(E.u),
        A = (0, _.As)(),
        x = (0, c.Ul)(ex.cX),
        j = (0, m.$P)("/auth/login"),
        v = (0, r.useRef)(null),
        P = x?.status === "signing-in",
        w = x?.status === "error",
        I = w ? "sign_in_failed" : b
      return (
        p[0] !== h || p[1] !== I || p[2] !== y
          ? ((n = (e) => {
              null != e &&
                v.current !== I &&
                ((v.current = I),
                (0, G.s)(y, h, {
                  operation: "auth_notice",
                  outcome: "shown",
                  surface: "connected_accounts",
                  reason: I,
                }))
            }),
            (p[0] = h),
            (p[1] = I),
            (p[2] = y),
            (p[3] = n))
          : (n = p[3]),
        p[4] !== b || p[5] !== w || p[6] !== n
          ? ((t = (0, s.jsx)(eN.d, { ref: n, reason: b, signInFailed: w, reading: !0 })),
            (p[4] = b),
            (p[5] = w),
            (p[6] = n),
            (p[7] = t))
          : (t = p[7]),
        p[8] !== h || p[9] !== x || p[10] !== P
          ? ((i = P && null == x.owner && (0, ex.Kk)(x.authority, h)), (p[8] = h), (p[9] = x), (p[10] = P), (p[11] = i))
          : (i = p[11]),
        p[12] !== A || p[13] !== h || p[14] !== P
          ? ((o = P || !nP(A, h)), (p[12] = A), (p[13] = h), (p[14] = P), (p[15] = o))
          : (o = p[15]),
        p[16] !== h || p[17] !== j || p[18] !== b || p[19] !== y
          ? ((l = () => void (0, ex.F0)(y, h, b, j)), (p[16] = h), (p[17] = j), (p[18] = b), (p[19] = y), (p[20] = l))
          : (l = p[20]),
        p[21] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsx)(u.A, { ...ny.signInAgain })), (p[21] = d))
          : (d = p[21]),
        p[22] !== i || p[23] !== o || p[24] !== l
          ? ((f = (0, s.jsx)(q.d, {
              type: "button",
              color: "primary",
              size: "dialogAction",
              loading: i,
              disabled: o,
              onClick: l,
              children: d,
            })),
            (p[22] = i),
            (p[23] = o),
            (p[24] = l),
            (p[25] = f))
          : (f = p[25]),
        p[26] !== t || p[27] !== f
          ? ((g = (0, s.jsxs)(s.Fragment, { children: [t, f] })), (p[26] = t), (p[27] = f), (p[28] = g))
          : (g = p[28]),
        g
      )
    }
    function nm(e) {
      let n,
        t = (0, a.c)(4),
        { error: i, onRetry: o, disabled: c } = e,
        l = void 0 !== c && c
      return (
        t[0] !== l || t[1] !== i || t[2] !== o
          ? ((n = (0, s.jsx)(nb, { error: i, onRetry: o, disabled: l })),
            (t[0] = l),
            (t[1] = i),
            (t[2] = o),
            (t[3] = n))
          : (n = t[3]),
        n
      )
    }
    let ng = new Set([
      eF,
      eR,
      eD,
      "business_profile_media_publication_pending",
      "business_profile_ad_account_already_connected",
      "business_profile_ad_account_admin_enrollment_unavailable",
    ])
    function np(e) {
      return R.FetchError.hasStatus(e, 401, 422) || null != ep(e)
    }
    function nh(e) {
      return (0, T.E)(
        e.errorCode,
        "business_profile_agent_migration_required",
        "business_profile_agent_selection_required",
        "business_profile_published_agent_disable_required",
      )
    }
    function n_(e) {
      let n,
        t = (0, a.c)(2),
        { message: i } = e
      return (
        t[0] !== i
          ? ((n = (0, s.jsx)(A.l, {
              type: "warning",
              role: "alert",
              variant: "callout",
              layout: "verticalIcon",
              Icon: M.zOs,
              content: (0, s.jsx)("span", { className: "text-warning", children: (0, s.jsx)(u.A, { ...i }) }),
            })),
            (t[0] = i),
            (t[1] = n))
          : (n = t[1]),
        n
      )
    }
    function nb(e) {
      let n,
        t,
        i,
        o,
        c,
        l,
        r,
        d,
        f,
        m,
        g,
        p,
        h = (0, a.c)(26)
      if (h[0] !== e) {
        m = Symbol.for("react.early_return_sentinel")
        e: {
          let { error: a, onRetry: g, disabled: p, ..._ } = e
          ;((i = g), (t = void 0 !== p && p))
          let { connecting: b } = _,
            y = b ? ne(a) : void 0
          if (null != y) {
            let e
            ;(h[11] !== y ? ((e = (0, s.jsx)(n_, { message: y })), (h[11] = y), (h[12] = e)) : (e = h[12]), (m = e))
            break e
          }
          let x = b ? eg(a) : void 0
          ;((n = A.l),
            (o = "error"),
            (c = "alert"),
            (l = "callout"),
            (r = "verticalIcon"),
            (d = M.zOs),
            (f =
              null != x
                ? (0, s.jsx)(eo, { ...x })
                : (0, s.jsx)(u.A, {
                    ...(function (e, n) {
                      let { connecting: t } = n
                      if (e instanceof eA.u8) return ny.connectStorageError
                      let s = t ? ny.connectError : ny.readError
                      if (!(e instanceof R.FetchError)) return s
                      if ("business_profile_ad_account_admin_enrollment_limit" === e.errorCode)
                        return ny.adminEnrollmentLimit
                      switch (e.status) {
                        case 401:
                          return ny.signedOut
                        case 403:
                          return ny.permissionError
                        case 404:
                          return ny.notFound
                        case 422:
                          return t ? ny.invalidConnection : s
                        case 503:
                          return t ? s : ny.unavailable
                        case 409:
                          return (function (e, { connecting: n, secondaryConnection: t, persistedEnrollment: s }) {
                            if (t && nh(e)) return ny.clearSecondaryAgent
                            let a = e.errorCode ?? ""
                            return "business_profile_ad_account_admin_enrollment_unavailable" === a
                              ? s
                                ? ny.pendingAdminEnrollmentUnavailable
                                : ny.adminEnrollmentUnavailable
                              : ((n ? nx.get(a) : void 0) ?? nA.get(a) ?? ny.conflict)
                          })(e, n)
                        default:
                          return s
                      }
                    })(a, _),
                  })))
        }
        ;((h[0] = e),
          (h[1] = n),
          (h[2] = t),
          (h[3] = i),
          (h[4] = o),
          (h[5] = c),
          (h[6] = l),
          (h[7] = r),
          (h[8] = d),
          (h[9] = f),
          (h[10] = m))
      } else
        ((n = h[1]),
          (t = h[2]),
          (i = h[3]),
          (o = h[4]),
          (c = h[5]),
          (l = h[6]),
          (r = h[7]),
          (d = h[8]),
          (f = h[9]),
          (m = h[10]))
      return m !== Symbol.for("react.early_return_sentinel")
        ? m
        : (h[13] !== i
            ? ((g = null == i ? void 0 : (0, s.jsx)(u.A, { ...ny.retry })), (h[13] = i), (h[14] = g))
            : (g = h[14]),
          h[15] !== n ||
          h[16] !== t ||
          h[17] !== i ||
          h[18] !== o ||
          h[19] !== c ||
          h[20] !== l ||
          h[21] !== r ||
          h[22] !== d ||
          h[23] !== f ||
          h[24] !== g
            ? ((p = (0, s.jsx)(n, {
                type: o,
                role: c,
                variant: l,
                layout: r,
                Icon: d,
                content: f,
                primaryCtaText: g,
                primaryCtaColor: "outlineGhost",
                onPrimaryCtaClick: i,
                isPrimaryCtaDisabled: t,
              })),
              (h[15] = n),
              (h[16] = t),
              (h[17] = i),
              (h[18] = o),
              (h[19] = c),
              (h[20] = l),
              (h[21] = r),
              (h[22] = d),
              (h[23] = f),
              (h[24] = g),
              (h[25] = p))
            : (p = h[25]),
          p)
    }
    let ny = (0, f.YK)({
        reviewReconnect: { id: "businessProfiles.adAccounts.reviewReconnect", defaultMessage: "Review reconnection" },
        adminEnrollmentGroupInventoryUnsupported: {
          id: "businessProfiles.adAccounts.adminEnrollmentGroupInventoryUnsupported",
          defaultMessage:
            "This ad account is connected, but its group-based admin roster can\u2019t be shared automatically. Use Invite to add business admins individually.",
        },
        adminEnrollmentCandidateLimit: {
          id: "businessProfiles.adAccounts.adminEnrollmentCandidateLimit",
          defaultMessage:
            "This ad account is connected, but its admin roster is too large to share automatically. Use Invite to add business admins individually.",
        },
        adminEnrollmentUnavailable: {
          id: "businessProfiles.adAccounts.adminEnrollmentUnavailable",
          defaultMessage:
            "Automatic admin sharing isn\u2019t available. Invite business admins individually, or uncheck the option to connect without sharing admins.",
        },
        pendingAdminEnrollmentUnavailable: {
          id: "businessProfiles.adAccounts.pendingAdminEnrollmentUnavailable",
          defaultMessage:
            "This ad account is connected. Adding its admins is temporarily unavailable. Try again later.",
        },
        adminEnrollmentLimit: {
          id: "businessProfiles.adAccounts.adminEnrollmentLimit",
          defaultMessage:
            "This ad account is connected, but adding its admins exceeds the limit of 100. Invite business profile admins individually or contact your administrator.",
        },
        resumedFromSignIn: {
          id: "businessProfiles.adAccounts.resumedFromSignIn",
          defaultMessage: "You\u2019re back. Select Connect to try linking this ad account again.",
        },
        chooseAccount: { id: "businessProfiles.adAccounts.chooseAccount", defaultMessage: "Choose an ad account" },
        selectedAccount: {
          id: "businessProfiles.adAccounts.selectedAccountWithId",
          defaultMessage: "Ad account: {name} ({id})",
        },
        accountFallback: { id: "businessProfiles.adAccounts.accountFallback", defaultMessage: "Ad account" },
        workspaceOwnership: {
          id: "businessProfiles.adAccounts.workspaceOwnership",
          defaultMessage:
            "Your workspace keeps ownership of this Business Profile. Any ad account you connect can use its shared Business Agent.",
        },
        workspaceAccountsEmpty: {
          id: "businessProfiles.adAccounts.workspaceAccountsEmpty",
          defaultMessage: "No ad accounts connected",
        },
        manageTitle: { id: "businessProfiles.adAccounts.manageTitle", defaultMessage: "Manage ad accounts" },
        confirmTitle: { id: "businessProfiles.adAccounts.confirmTitle", defaultMessage: "Connect your ad account" },
        empty: {
          id: "businessProfiles.adAccounts.empty",
          defaultMessage:
            "Reach more potential customers by promoting your business agent across ChatGPT. Connect or create an ad account to get started.",
        },
        description: {
          id: "businessProfiles.adAccounts.organizationAssignmentDescription",
          defaultMessage:
            "Connecting an ad account lets you promote your business agent across ChatGPT. If this business is not already part of an organization, connecting will permanently assign it to the selected ad account\u2019s organization.",
        },
        secondaryDescription: {
          id: "businessProfiles.adAccounts.secondaryDescription",
          defaultMessage:
            "This ad account will use this business profile\u2019s shared agent. Both stay in their current organizations.",
        },
        connectAnotherAccount: {
          id: "businessProfiles.adAccounts.connectAnotherAccount",
          defaultMessage: "Connect another ad account",
        },
        connectAccount: { id: "businessProfiles.adAccounts.connectAccount", defaultMessage: "Connect ad account" },
        connect: { id: "businessProfiles.adAccounts.connect", defaultMessage: "Connect" },
        close: { id: "businessProfiles.adAccounts.close", defaultMessage: "Close dialog" },
        loading: { id: "businessProfiles.adAccounts.loading", defaultMessage: "Loading ad accounts\u2026" },
        retry: { id: "businessProfiles.adAccounts.retry", defaultMessage: "Try again" },
        finishConnection: { id: "businessProfiles.adAccounts.finishConnection", defaultMessage: "Finish connection" },
        connectionPending: {
          id: "businessProfiles.adAccounts.connectionPending",
          defaultMessage: "Connection needs confirmation",
        },
        finishConnectionForAccount: {
          id: "businessProfiles.adAccounts.finishConnectionForAccount",
          defaultMessage: "Finish connection for ad account {id}",
        },
        readError: {
          id: "businessProfiles.adAccounts.readError",
          defaultMessage: "Couldn\u2019t load ad accounts. Try again.",
        },
        connectStorageError: {
          id: "businessProfiles.adAccounts.connectStorageError",
          defaultMessage: "Couldn\u2019t save the connection request on this device. Try connecting again",
        },
        connectError: {
          id: "businessProfiles.adAccounts.connectError",
          defaultMessage:
            "We couldn\u2019t confirm the connection. Try again, or close this dialog and check your connected accounts.",
        },
        invalidConnection: {
          id: "businessProfiles.adAccounts.invalidConnection",
          defaultMessage: "We couldn\u2019t validate this connection. Choose an ad account and try again.",
        },
        signInAgain: { id: "businessProfiles.adAccounts.signInAgain", defaultMessage: "Sign in again" },
        noCompatibleMethod: {
          id: "businessProfiles.adAccounts.noCompatibleMethod",
          defaultMessage:
            "This ad account can\u2019t be connected from your current ChatGPT workspace because the sign-in requirements don\u2019t match. Check your SSO settings, try a different ChatGPT workspace, or contact your administrator.",
        },
        compatibilityUnavailable: {
          id: "businessProfiles.adAccounts.compatibilityUnavailable",
          defaultMessage: "We couldn\u2019t check the sign-in requirements for this connection. Try again.",
        },
        checkingSignIn: {
          id: "businessProfiles.adAccounts.checkingConnectionSignIn",
          defaultMessage: "This connection requires another sign-in. Checking your current access\u2026",
        },
        checkingSignInButton: {
          id: "businessProfiles.adAccounts.checkingConnectionSignInButton",
          defaultMessage: "Checking access\u2026",
        },
        signedOut: {
          id: "businessProfiles.adAccounts.signedOut",
          defaultMessage: "Your session changed. Close this dialog and sign in again.",
        },
        permissionError: {
          id: "businessProfiles.adAccounts.permissionError",
          defaultMessage: "You need admin access to this business and ad account to connect them",
        },
        notFound: {
          id: "businessProfiles.adAccounts.notFound",
          defaultMessage: "This business or ad account is no longer available",
        },
        conflict: {
          id: "businessProfiles.adAccounts.conflict",
          defaultMessage:
            "This ad account can\u2019t be connected to this business. It may already be linked to another business or belong to a different business account.",
        },
        alreadyConnected: {
          id: "businessProfiles.adAccounts.alreadyConnected",
          defaultMessage:
            "This ad account is already connected to another business profile. Choose a different ad account.",
        },
        clearSecondaryAgent: {
          id: "businessProfiles.adAccounts.clearSecondaryAgent",
          defaultMessage: "Clear this ad account\u2019s existing agent in Ads Manager before connecting it.",
        },
        recoveryConsentMismatch: {
          id: "businessProfiles.adAccounts.recoveryConsentMismatch",
          defaultMessage:
            "We restored the admin-sharing choice from your previous request. Review it and connect again.",
        },
        originalAdminRequired: {
          id: "businessProfiles.adAccounts.originalAdminRequired",
          defaultMessage:
            "Another admin started this connection. Check its status later. If it needs to be resumed, ask that admin to finish it.",
        },
        localAgentUnavailable: {
          id: "businessProfiles.adAccounts.localAgentUnavailable",
          defaultMessage:
            "This ad account can\u2019t be connected to this business profile yet. Local business profiles don\u2019t support ad accounts with agents.",
        },
        formPolicyConflict: {
          id: "businessProfiles.adAccounts.copyAgent.formPolicyConflict",
          defaultMessage: "Match the privacy policy URLs on the Ads agent and its lead form before connecting.",
        },
        agentMigrationRequired: {
          id: "businessProfiles.adAccounts.agentMigrationRequired",
          defaultMessage:
            "This ad account can\u2019t be connected automatically. Choose another ad account or contact your administrator.",
        },
        emptyAdsProfileLinkingUnavailable: {
          id: "businessProfiles.adAccounts.emptyAdsProfileLinkingUnavailable",
          defaultMessage:
            "We notice that this ad account already has a Business Agent. Support for linking this account is coming soon. Try again later.",
        },
        existingAdsAgentLinkingUnavailable: {
          id: "businessProfiles.adAccounts.existingAdsAgentLinkingUnavailable",
          defaultMessage: "This ad account has a business agent. Support for linking this account is coming soon.",
        },
        unavailable: {
          id: "businessProfiles.adAccounts.unavailable",
          defaultMessage: "Ad account connections are temporarily unavailable. Try again later.",
        },
      }),
      nA = new Map([
        ["business_profile_agent_migration_required", ny.agentMigrationRequired],
        ["business_profile_ad_account_already_connected", ny.alreadyConnected],
        ["business_profile_ad_account_admin_enrollment_candidate_limit", ny.adminEnrollmentCandidateLimit],
        [
          "business_profile_ad_account_admin_enrollment_group_inventory_unsupported",
          ny.adminEnrollmentGroupInventoryUnsupported,
        ],
      ]),
      nx = new Map([
        [eT, ny.recoveryConsentMismatch],
        [eF, ny.originalAdminRequired],
        [eR, ny.localAgentUnavailable],
        [eD, ny.formPolicyConflict],
        ["business_profile_placeholder_form_policy_conflict", ny.formPolicyConflict],
      ]),
      nj = new Map([
        ["already_connected", ny.alreadyConnected],
        ["admin_enrollment_limit", ny.adminEnrollmentLimit],
        ["admin_enrollment_candidate_limit", ny.adminEnrollmentCandidateLimit],
        ["admin_enrollment_group_inventory_unsupported", ny.adminEnrollmentGroupInventoryUnsupported],
      ]),
      nv = new Map([
        ["admin_enrollment_unavailable", ny.adminEnrollmentUnavailable],
        ["agent_migration_required", ny.agentMigrationRequired],
        ["access_denied", ny.permissionError],
        ["not_found", ny.notFound],
        ["conflict", ny.conflict],
      ])
    function nP(e, n) {
      return (0, h.s)(e, n)
    }
  },
}
//# sourceMappingURL=727146.fa6a22791a.js.map
