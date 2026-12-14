export const __rspack_esm_ids = [216699]
export const __webpack_modules__ = {
  IdNp(e, t, a) {
    var r,
      n =
        (((r = {}).CHATGPT_PERSONAL_MIGRATION_ACTION_UNSPECIFIED = "CHATGPT_PERSONAL_MIGRATION_ACTION_UNSPECIFIED"),
        (r.CHATGPT_PERSONAL_MIGRATION_ACTION_SELECT_KEEP_SEPARATE =
          "CHATGPT_PERSONAL_MIGRATION_ACTION_SELECT_KEEP_SEPARATE"),
        (r.CHATGPT_PERSONAL_MIGRATION_ACTION_SELECT_TRANSFER = "CHATGPT_PERSONAL_MIGRATION_ACTION_SELECT_TRANSFER"),
        (r.CHATGPT_PERSONAL_MIGRATION_ACTION_CONTINUE_KEEP_SEPARATE =
          "CHATGPT_PERSONAL_MIGRATION_ACTION_CONTINUE_KEEP_SEPARATE"),
        (r.CHATGPT_PERSONAL_MIGRATION_ACTION_CONTINUE_TRANSFER = "CHATGPT_PERSONAL_MIGRATION_ACTION_CONTINUE_TRANSFER"),
        (r.CHATGPT_PERSONAL_MIGRATION_ACTION_CONFIRM_TRANSFER = "CHATGPT_PERSONAL_MIGRATION_ACTION_CONFIRM_TRANSFER"),
        (r.CHATGPT_PERSONAL_MIGRATION_ACTION_BACK = "CHATGPT_PERSONAL_MIGRATION_ACTION_BACK"),
        (r.CHATGPT_PERSONAL_MIGRATION_ACTION_CANCEL = "CHATGPT_PERSONAL_MIGRATION_ACTION_CANCEL"),
        (r.CHATGPT_PERSONAL_MIGRATION_ACTION_DISMISS = "CHATGPT_PERSONAL_MIGRATION_ACTION_DISMISS"),
        (r.CHATGPT_PERSONAL_MIGRATION_ACTION_LEARN_MORE_CLICKED =
          "CHATGPT_PERSONAL_MIGRATION_ACTION_LEARN_MORE_CLICKED"),
        (r.CHATGPT_PERSONAL_MIGRATION_ACTION_REFRESH = "CHATGPT_PERSONAL_MIGRATION_ACTION_REFRESH"),
        (r.CHATGPT_PERSONAL_MIGRATION_ACTION_WALLET_RETRY = "CHATGPT_PERSONAL_MIGRATION_ACTION_WALLET_RETRY"),
        (r.UNRECOGNIZED = "UNRECOGNIZED"),
        r)
    a.d(t, {}, { gE: n, m0: { $type: "protobuf_analytics_events.v1.ChatgptPersonalMigrationInteraction" } })
  },
  N6B2(e, t, a) {
    var r = a("alUj"),
      n = a("niyd"),
      s = a("VsZQ"),
      o = a("Uokk"),
      i = a("ygO2")
    a.d(
      t,
      {},
      {
        z: function (e) {
          let t = (0, n.c)(15),
            { billing: a, onRetry: l } = e,
            c = (0, s.A)()
          if (null == a) {
            let e, a, n
            return (
              t[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, r.jsx)(o.A, {
                    id: "transferBilling.loading",
                    defaultMessage: "Review your billing details before starting the transfer",
                  })),
                  (t[0] = e))
                : (e = t[0]),
              t[1] !== l
                ? ((a =
                    null != l &&
                    (0, r.jsx)(i.$, {
                      type: "button",
                      color: "outlineGhost",
                      onClick: l,
                      children: (0, r.jsx)(o.A, { id: "transferBilling.retry", defaultMessage: "Try again" }),
                    })),
                  (t[1] = l),
                  (t[2] = a))
                : (a = t[2]),
              t[3] !== a
                ? ((n = (0, r.jsxs)("span", { role: "status", children: [e, a] })), (t[3] = a), (t[4] = n))
                : (n = t[4]),
              n
            )
          }
          switch (a.outcome) {
            case "retained": {
              let e, n
              return (
                t[5] !== a.period_end || t[6] !== c
                  ? ((e = c.formatDate(a.period_end, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      timeZone: "UTC",
                    })),
                    (t[5] = a.period_end),
                    (t[6] = c),
                    (t[7] = e))
                  : (e = t[7]),
                t[8] !== e
                  ? ((n = (0, r.jsx)(o.A, {
                      id: "transferBilling.retained",
                      defaultMessage:
                        "Your personal subscription will remain active until {date} and won\u2019t renew. You won\u2019t receive a refund. You can continue using your personal workspace and remaining Wallet balance during that time. Your Wallet balance won\u2019t transfer to this workspace.",
                      values: { date: e },
                    })),
                    (t[8] = e),
                    (t[9] = n))
                  : (n = t[9]),
                n
              )
            }
            case "cancel_with_refund": {
              let e
              return (
                t[10] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, r.jsx)(o.A, {
                      id: "transferBilling.cancel_with_refund",
                      defaultMessage:
                        "Your personal subscription will end when the transfer starts. You\u2019re eligible for a prorated refund for unused paid time, returned to your payment method or Wallet according to how you paid. You\u2019ll lose access to your personal workspace and remaining Wallet balance. Your Wallet balance won\u2019t transfer to this workspace.",
                    })),
                    (t[10] = e))
                  : (e = t[10]),
                e
              )
            }
            case "cancel_without_refund": {
              let e
              return (
                t[11] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, r.jsx)(o.A, {
                      id: "transferBilling.cancel_without_refund",
                      defaultMessage:
                        "Your personal subscription will end when the transfer starts. You won\u2019t receive a refund. You\u2019ll lose access to your personal workspace and remaining Wallet balance. Your Wallet balance won\u2019t transfer to this workspace.",
                    })),
                    (t[11] = e))
                  : (e = t[11]),
                e
              )
            }
            case "no_subscription": {
              let e
              return (
                t[12] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, r.jsx)(o.A, {
                      id: "transferBilling.no_subscription",
                      defaultMessage:
                        "You don\u2019t have an active personal subscription to cancel or refund. When the transfer starts, you\u2019ll lose access to your personal workspace and remaining Wallet balance. Your Wallet balance won\u2019t transfer to this workspace.",
                    })),
                    (t[12] = e))
                  : (e = t[12]),
                e
              )
            }
            case "apple_subscription": {
              let e
              return (
                t[13] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, r.jsx)(o.A, {
                      id: "transferBilling.apple_subscription",
                      defaultMessage:
                        "Your App Store subscription won\u2019t be canceled or refunded by this transfer. Cancel it in your Apple subscription settings to stop future charges. When the transfer starts, you\u2019ll lose access to your personal workspace and remaining Wallet balance. Your Wallet balance won\u2019t transfer to this workspace.",
                    })),
                    (t[13] = e))
                  : (e = t[13]),
                e
              )
            }
            case "google_subscription": {
              let e
              return (
                t[14] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, r.jsx)(o.A, {
                      id: "transferBilling.google_subscription",
                      defaultMessage:
                        "Your Google Play subscription won\u2019t renew, and this transfer won\u2019t issue a refund. When the transfer starts, you\u2019ll lose access to your personal workspace and remaining Wallet balance. Your Wallet balance won\u2019t transfer to this workspace.",
                    })),
                    (t[14] = e))
                  : (e = t[14]),
                e
              )
            }
          }
        },
      },
    )
  },
  hyDa(e, t, a) {
    a.d(t, { CopyOnboarding: () => G })
    var r = a("alUj"),
      n = a("niyd"),
      s = a("mBJV"),
      o = a("IdNp"),
      i = a("Qj3r"),
      l = a("fo2r"),
      c = a("AApV"),
      d = a("VsZQ"),
      u = a("Uokk"),
      h = a("SPnB"),
      f = a("AOHi"),
      p = a("Kwur"),
      g = a("g2p6"),
      m = a("MM0V"),
      y = a("yGJW"),
      x = a("OWtl"),
      _ = a("hZax"),
      b = a("v2mk"),
      A = a("Ziug"),
      v = a("ygO2"),
      w = a("fUne"),
      j = a("mUDD"),
      M = a("uUhl"),
      N = a("OdxQ"),
      T = a("vhaX")
    function S(e) {
      let t,
        a,
        s,
        o,
        i,
        l,
        d,
        h,
        f,
        p,
        g,
        m = (0, n.c)(41),
        y = null != e.pendingAction
      m[0] !== e.workspaceName ? ((t = e.workspaceName?.trim()), (m[0] = e.workspaceName), (m[1] = t)) : (t = m[1])
      let x = t,
        _ = (0, c.useId)(),
        A = "page" === e.surface
      m[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, r.jsx)(u.A, { id: "personalMigration.copy.title", defaultMessage: "Transfer account history" })),
          (m[2] = a))
        : (a = m[2])
      let T = a,
        S = e.status
      m[3] !== x
        ? ((s = x
            ? (0, r.jsx)(u.A, {
                id: "personalMigration.copy.description",
                defaultMessage:
                  "Bring your personal account data to your new <strong>{workspace}</strong> workspace to preserve your memory and context. You\u2019ll get your:",
                values: { workspace: x, strong: k },
              })
            : (0, r.jsx)(u.A, {
                id: "personalMigration.copy.descriptionUnnamed",
                defaultMessage:
                  "Bring your personal account data to your new workspace to preserve your memory and context. You\u2019ll get your:",
              })),
          (m[3] = x),
          (m[4] = s))
        : (s = m[4])
      let I = s
      m[5] !== I || m[6] !== S
        ? ((o = null == S ? I : (0, r.jsx)(C, { status: S })), (m[5] = I), (m[6] = S), (m[7] = o))
        : (o = m[7])
      let R = o,
        E = A ? _ : void 0
      ;(m[8] !== y || m[9] !== e
        ? ((i = (t) => {
            ;(t.preventDefault(), y || e.onCopy())
          }),
          (m[8] = y),
          (m[9] = e),
          (m[10] = i))
        : (i = m[10]),
        m[11] !== _ || m[12] !== A
          ? ((l = A
              ? (0, r.jsx)("h1", { id: _, className: "text-heading-lg leading-7 font-semibold", children: T })
              : (0, r.jsx)(w.L3, {
                  asChild: !0,
                  children: (0, r.jsx)("h2", { className: "text-heading-lg leading-7 font-semibold", children: T }),
                })),
            (m[11] = _),
            (m[12] = A),
            (m[13] = l))
          : (l = m[13]),
        m[14] !== R || m[15] !== A
          ? ((d = A
              ? (0, r.jsx)("p", { className: "text-onboarding-label text-secondary", children: R })
              : (0, r.jsx)(w.rr, { className: "text-onboarding-label text-secondary", children: R })),
            (m[14] = R),
            (m[15] = A),
            (m[16] = d))
          : (d = m[16]),
        m[17] !== l || m[18] !== d
          ? ((h = (0, r.jsxs)("div", {
              className: "flex flex-col gap-1.5 text-center wrap-anywhere",
              children: [l, d],
            })),
            (m[17] = l),
            (m[18] = d),
            (m[19] = h))
          : (h = m[19]),
        m[20] !== y ||
        m[21] !== e.disableSkip ||
        m[22] !== e.error ||
        m[23] !== e.onRetry ||
        m[24] !== e.onSkip ||
        m[25] !== e.pendingAction ||
        m[26] !== e.reviewingRetry ||
        m[27] !== e.status ||
        m[28] !== e.surface ||
        m[29] !== S
          ? ((f =
              null != e.status
                ? (0, r.jsxs)(r.Fragment, {
                    children: [
                      "object" == typeof S && (0, r.jsx)(N.I, { copy: !0, progress: S, initiallyExpanded: !0 }),
                      e.error,
                      (0, r.jsxs)("div", {
                        className: "flex justify-end gap-2",
                        children: [
                          (0, r.jsx)(v.$, {
                            type: "button",
                            color: "secondary",
                            onClick: e.onSkip,
                            disabled: y || e.disableSkip,
                            children: (0, r.jsx)(u.A, { id: "common.close", defaultMessage: "Close" }),
                          }),
                          ((0, b.E)(S, "recovery-unavailable", "error", "pending") ||
                            ("object" == typeof S && "failed" === S.status)) &&
                            (0, r.jsx)(v.$, {
                              type: "button",
                              onClick: e.onRetry,
                              disabled: y,
                              children: (0, r.jsx)(u.A, {
                                id: "personalMigration.settings.retry",
                                defaultMessage: "Try again",
                              }),
                            }),
                        ],
                      }),
                    ],
                  })
                : (0, r.jsxs)(r.Fragment, {
                    children: [
                      (0, r.jsx)("div", { className: "py-3", children: (0, r.jsx)(M.rA, { copy: !0 }) }),
                      e.error,
                      (0, r.jsxs)("div", {
                        className: "grid grid-cols-2 gap-2",
                        children: [
                          (0, r.jsx)(v.$, {
                            allowShrink: !0,
                            type: "button",
                            color: "outlineGhost",
                            size: "onboardingAction",
                            disabled: y || e.disableSkip,
                            loading: "skip" === e.pendingAction,
                            onClick: e.onSkip,
                            children:
                              "settings" === e.surface || e.reviewingRetry
                                ? (0, r.jsx)(u.A, { id: "common.cancel", defaultMessage: "Cancel" })
                                : (0, r.jsx)(u.A, {
                                    id: "personalMigration.copy.startFresh",
                                    defaultMessage: "Start fresh",
                                  }),
                          }),
                          (0, r.jsx)(
                            v.$,
                            {
                              allowShrink: !0,
                              type: "submit",
                              color: "solidNeutral",
                              size: "onboardingAction",
                              disabled: y,
                              loading: "copy" === e.pendingAction,
                              children: (0, r.jsx)(u.A, {
                                id: "personalMigration.copy.submit",
                                defaultMessage: "Transfer history",
                              }),
                            },
                            "confirm-copy",
                          ),
                        ],
                      }),
                      (0, r.jsxs)("div", {
                        className: "text-center text-control-label font-normal text-secondary",
                        children: [
                          (0, r.jsx)("p", {
                            children: (0, r.jsx)(u.A, {
                              id: "personalMigration.copy.disclaimer",
                              defaultMessage:
                                "Copied data will be available in both Personal and Business. You can keep using Personal on your current plan. New messages stay in the workspace where you send them.",
                            }),
                          }),
                          (0, r.jsx)("p", {
                            children: (0, r.jsx)(u.A, {
                              id: "personalMigration.copy.sitesStayInPersonal",
                              defaultMessage: "Sites stay in Personal and will not be copied to Business",
                            }),
                          }),
                        ],
                      }),
                    ],
                  })),
            (m[20] = y),
            (m[21] = e.disableSkip),
            (m[22] = e.error),
            (m[23] = e.onRetry),
            (m[24] = e.onSkip),
            (m[25] = e.pendingAction),
            (m[26] = e.reviewingRetry),
            (m[27] = e.status),
            (m[28] = e.surface),
            (m[29] = S),
            (m[30] = f))
          : (f = m[30]),
        m[31] !== E || m[32] !== i || m[33] !== h || m[34] !== f
          ? ((p = (0, r.jsxs)("form", {
              className: "mx-auto flex w-full max-w-105 flex-col gap-6 select-none",
              "aria-labelledby": E,
              onSubmit: i,
              children: [h, f],
            })),
            (m[31] = E),
            (m[32] = i),
            (m[33] = h),
            (m[34] = f),
            (m[35] = p))
          : (p = m[35]))
      let O = p
      return (
        m[36] !== O || m[37] !== A || m[38] !== y || m[39] !== e
          ? ((g = A
              ? (0, r.jsx)("main", {
                  className:
                    "flex min-h-dvh w-full flex-col items-center justify-center bg-surface px-6 py-10 text-default light:bg-surface-card",
                  children: O,
                })
              : (0, r.jsx)(w.lG, {
                  open: !0,
                  backdrop: "modal",
                  size: "beacon",
                  variant: "onboarding",
                  showDialogClose: !1,
                  onOpenChange: (t) => {
                    t || y || e.disableSkip || e.onSkip()
                  },
                  children: (0, r.jsx)(j.R4, {
                    size: "viewport",
                    variant: "chatgpt",
                    children: (0, r.jsx)("div", { className: "p-6", children: O }),
                  }),
                })),
            (m[36] = O),
            (m[37] = A),
            (m[38] = y),
            (m[39] = e),
            (m[40] = g))
          : (g = m[40]),
        g
      )
    }
    function k(e) {
      return (0, r.jsx)("strong", { className: "font-semibold", children: e }, "workspace")
    }
    function C(e) {
      let t,
        a = (0, n.c)(8),
        { status: s } = e
      if ("loading" === s) {
        let e
        return (
          a[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)("span", {
                role: "status",
                children: (0, r.jsx)(u.A, {
                  id: "personalMigration.copy.checking",
                  defaultMessage: "Checking transfer status\u2026",
                }),
              })),
              (a[0] = e))
            : (e = a[0]),
          e
        )
      }
      if ("pending" === s) {
        let e
        return (
          a[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)("span", {
                role: "status",
                children: (0, r.jsx)(u.A, {
                  id: "personalMigration.copy.pending",
                  defaultMessage: "Pending. We\u2019re checking your transfer status\u2026",
                }),
              })),
              (a[1] = e))
            : (e = a[1]),
          e
        )
      }
      if ("conflict" === s) {
        let e
        return (
          a[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(u.A, {
                id: "personalMigration.copy.conflict",
                defaultMessage: "This copy request wasn\u2019t started. Another transfer may already be in progress.",
              })),
              (a[2] = e))
            : (e = a[2]),
          e
        )
      }
      if ((0, b.E)(s, "unavailable", "recovery-unavailable")) {
        let e
        return (
          a[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(u.A, {
                id: "personalMigration.copy.unavailable",
                defaultMessage:
                  "Copying isn\u2019t available right now. Your Personal workspace and subscription are unchanged.",
              })),
              (a[3] = e))
            : (e = a[3]),
          e
        )
      }
      if ("error" === s) {
        let e
        return (
          a[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)("span", {
                role: "alert",
                children: (0, r.jsx)(u.A, {
                  id: "personalMigration.copy.checkFailed",
                  defaultMessage: "Couldn\u2019t check transfer status. Try again.",
                }),
              })),
              (a[4] = e))
            : (e = a[4]),
          e
        )
      }
      if ((0, T.jH)(s.status)) {
        let e
        return (
          a[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(u.A, {
                id: "personalMigration.copy.inProgress",
                defaultMessage: "Your data is copying in the background. You can keep using both workspaces.",
              })),
              (a[5] = e))
            : (e = a[5]),
          e
        )
      }
      if ("unknown" === s.status) {
        let e
        return (
          a[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(u.A, {
                id: "personalMigration.copy.unknown",
                defaultMessage: "Your transfer was submitted, but its result isn\u2019t available.",
              })),
              (a[6] = e))
            : (e = a[6]),
          e
        )
      }
      return (
        a[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, r.jsx)(u.A, {
              id: "personalMigration.copy.result",
              defaultMessage: "Your original data and current plan are still available in Personal.",
            })),
            (a[7] = t))
          : (t = a[7]),
        t
      )
    }
    var I = a("wGWA"),
      R = a("XRn3"),
      E = a("PRar"),
      O = a("YRKa"),
      P = a("HUJu")
    function G(e) {
      let t,
        a,
        v,
        w,
        j,
        N,
        k,
        C,
        G,
        F,
        z,
        U,
        W,
        D,
        $,
        q,
        K,
        V,
        Q,
        Z,
        X,
        J,
        ee,
        et,
        ea = (0, n.c)(116),
        er = (0, l.gh)(x.u),
        { accountId: en, userId: es, surface: eo, onTransferActiveChange: ei, onContinue: el } = e,
        ec = (0, d.A)(),
        ed = (0, _.AS)(),
        [eu, eh] = (0, c.useState)(null),
        ef = null != eu,
        [ep, eg] = (0, c.useState)(null),
        [em, ey] = (0, c.useState)(!1),
        [ex, e_] = (0, c.useState)(!1)
      ea[0] !== en || ea[1] !== es
        ? ((t = () => (0, A.vF)() === `copy-pending:${es}:${en}`), (ea[0] = en), (ea[1] = es), (ea[2] = t))
        : (t = ea[2])
      let [eb, eA] = (0, c.useState)(t),
        [ev, ew] = (0, c.useState)(null),
        ej = (0, c.useRef)(!1),
        eM = (0, c.useRef)(!1),
        eN = (0, c.useRef)(!1),
        eT = (0, c.useRef)(!1)
      ;(ea[3] !== en || ea[4] !== er.query || ea[5] !== es
        ? ((a = er.query.getOptions(I.q, { accountId: en, userId: es })),
          (ea[3] = en),
          (ea[4] = er.query),
          (ea[5] = es),
          (ea[6] = a))
        : (a = ea[6]),
        ea[7] !== a ? ((v = { ...a, staleTime: 5e3, refetchInterval: Y }), (ea[7] = a), (ea[8] = v)) : (v = ea[8]))
      let { data: eS, isPending: ek, isError: eC, refetch: eI } = (0, i.I)(v)
      ea[9] !== eS ? ((w = eS ?? {}), (ea[9] = eS), (ea[10] = w)) : (w = ea[10])
      let { mode: eR, progress: eE, recoveryRefused: eO } = w
      ea[11] !== eR ? ((j = (0, b.E)(eR, "pending", "checking")), (ea[11] = eR), (ea[12] = j)) : (j = ea[12])
      let eP = j,
        eG = "copy" === eR,
        eL = eG && null == eE
      ea[13] !== eP ||
      ea[14] !== eC ||
      ea[15] !== ek ||
      ea[16] !== eL ||
      ea[17] !== eR ||
      ea[18] !== eE ||
      ea[19] !== eO ||
      ea[20] !== ev ||
      ea[21] !== ex ||
      ea[22] !== eb
        ? ((N = function () {
            return null != ev
              ? ev
              : "unavailable" === eR
                ? "conflict"
                : eO && !eb
                  ? ex
                    ? void 0
                    : "recovery-unavailable"
                  : eP || eL
                    ? "pending"
                    : eC
                      ? "error"
                      : ek
                        ? "loading"
                        : null == eE || ("failed" === eE.status && ex)
                          ? void 0
                          : eE
          }),
          (ea[13] = eP),
          (ea[14] = eC),
          (ea[15] = ek),
          (ea[16] = eL),
          (ea[17] = eR),
          (ea[18] = eE),
          (ea[19] = eO),
          (ea[20] = ev),
          (ea[21] = ex),
          (ea[22] = eb),
          (ea[23] = N))
        : (N = ea[23])
      let eB = N
      ea[24] !== eG ||
      ea[25] !== eB ||
      ea[26] !== eC ||
      ea[27] !== eR ||
      ea[28] !== ef ||
      ea[29] !== ex ||
      ea[30] !== em ||
      ea[31] !== eo ||
      ea[32] !== eb
        ? ((k = (C = null == (G = eB())) && ex),
          (F =
            ef ||
            "loading" === G ||
            ("page" === eo && eC) ||
            "checking" === eR ||
            (em && "pending" === eR) ||
            (eG && ("pending" === G || (C && !k))) ||
            (eb && (C || (0, b.E)(G, "error", "pending")))),
          (ea[24] = eG),
          (ea[25] = eB),
          (ea[26] = eC),
          (ea[27] = eR),
          (ea[28] = ef),
          (ea[29] = ex),
          (ea[30] = em),
          (ea[31] = eo),
          (ea[32] = eb),
          (ea[33] = k),
          (ea[34] = C),
          (ea[35] = G),
          (ea[36] = F))
        : ((k = ea[33]), (C = ea[34]), (G = ea[35]), (F = ea[36]))
      let eH = F
      ea[37] !== en || ea[38] !== ec || ea[39] !== er || ea[40] !== ed || ea[41] !== es
        ? ((z = (e) => {
            let t = void 0 === e || e
            if (
              (t || eT.current || ((0, O.d)(er, es, en), (eT.current = !0)),
              (!t && (0, A.vF)() === `copy-dismissed:${es}:${en}`) || eN.current)
            )
              return
            eN.current = !0
            let a = `copy:${es}:${en}`
            ;((0, A.uq)(a), er.set(E.x, a))
            let r = er.query.getData(E.migrationProgress$, { accountId: en, userId: es })
            ;(t &&
              null != r &&
              !(0, T.jH)(r.status) &&
              er.query.invalidate(E.migrationProgress$, { accountId: en, userId: es }, { exact: !0 }),
              t && !(0, _.Ks)(ed, "279671486") && (0, P._)(er, ec))
          }),
          (ea[37] = en),
          (ea[38] = ec),
          (ea[39] = er),
          (ea[40] = ed),
          (ea[41] = es),
          (ea[42] = z))
        : (z = ea[42])
      let eY = z
      ;(ea[43] !== eS || ea[44] !== eY || ea[45] !== ef
        ? ((U = () => {
            ef || eS?.mode !== "copy" || null == eS.progress || eY((0, T.jH)(eS.progress.status))
          }),
          (W = [eS, eY, ef]),
          (ea[43] = eS),
          (ea[44] = eY),
          (ea[45] = ef),
          (ea[46] = U),
          (ea[47] = W))
        : ((U = ea[46]), (W = ea[47])),
        (0, c.useEffect)(U, W),
        ea[48] !== er || ea[49] !== C || ea[50] !== eo
          ? ((D = () => {
              "settings" !== eo &&
                C &&
                !eM.current &&
                ((eM.current = !0),
                (0, y.yy)(er, s.kKj, {
                  eventId: "team_account_transfer_modal",
                  type: "UPSELL_OR_MODAL_TYPE_BLOCKING_INITIAL_MODAL",
                }))
            }),
            ($ = [er, eo, C]),
            (ea[48] = er),
            (ea[49] = C),
            (ea[50] = eo),
            (ea[51] = D),
            (ea[52] = $))
          : ((D = ea[51]), ($ = ea[52])),
        (0, c.useEffect)(D, $),
        ea[53] !== en || ea[54] !== er || ea[55] !== es
          ? ((q = function () {
              return er.get(g.Sk) === en && er.get(h.o8) === es
            }),
            (ea[53] = en),
            (ea[54] = er),
            (ea[55] = es),
            (ea[56] = q))
          : (q = ea[56]))
      let eF = q
      ea[57] !== er || ea[58] !== eo
        ? ((K = function (e) {
            ;(0, y.yy)(er, o.m0, {
              action: e,
              uiVariant: "redesigned",
              entryPoint: "settings" === eo ? "settings" : "onboarding",
              step: "choice",
            })
          }),
          (ea[57] = er),
          (ea[58] = eo),
          (ea[59] = K))
        : (K = ea[59])
      let ez = K
      ea[60] !== en || ea[61] !== er
        ? ((V = function () {
            ;(0, g.hs)(er, en, R.P).catch(H)
          }),
          (ea[60] = en),
          (ea[61] = er),
          (ea[62] = V))
        : (V = ea[62])
      let eU = V
      if (
        ea[63] !== en ||
        ea[64] !== eU ||
        ea[65] !== eF ||
        ea[66] !== eH ||
        ea[67] !== ez ||
        ea[68] !== el ||
        ea[69] !== ei ||
        ea[70] !== e ||
        ea[71] !== eI ||
        ea[72] !== k ||
        ea[73] !== er ||
        ea[74] !== C ||
        ea[75] !== G ||
        ea[76] !== eo ||
        ea[77] !== es
      ) {
        let t, a
        ;((Z = function () {
          if (!ej.current && !eH && eF()) {
            if (k && "settings" !== eo) return void e_(!1)
            if (C && "settings" !== eo) {
              ;((ej.current = !0),
                eh("skip"),
                eg(null),
                ei(!0),
                (async function () {
                  let e = await eI()
                  if (!eF() || !n(e)) return !1
                  if ("announcement" !== eo) return (eU(), eW())
                  let t = await (0, g.hs)(er, en, R.P, { userId: es }).catch(L)
                  if (!eF()) return !1
                  let a = await eI({ cancelRefetch: !1 })
                  return !!eF() && (n(a) ? (t ? eW() : (eg((0, r.jsx)(M.vV, {})), !1)) : (t && ey(!0), !0))
                })()
                  .catch(B)
                  .then((e) => {
                    ;((ej.current = !1), eh(null), e || ei(!1))
                  }))
              return
            }
            if ((C && ez("CHATGPT_PERSONAL_MIGRATION_ACTION_CANCEL"), "settings" === e.surface))
              return void e.onCancel()
            ;("object" == typeof G && eU(), el())
          }
        }),
          ea[80] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = function (e) {
                return e.isSuccess && "idle" === e.fetchStatus && "none" === e.data.mode && null == e.data.progress
              }),
              (ea[80] = t))
            : (t = ea[80]))
        let n = t
        function eW() {
          return (ez("CHATGPT_PERSONAL_MIGRATION_ACTION_CONTINUE_KEEP_SEPARATE"), el(), !1)
        }
        ;(ea[81] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = function (e) {
              let { data: t, isError: a } = e,
                r = t?.mode
              return (
                a ||
                (0, b.E)(r, "pending", "checking", "unavailable") ||
                (t?.progress != null && "failed" !== t.progress.status)
              )
            }),
            (ea[81] = a))
          : (a = ea[81]),
          (Q = a),
          (ea[63] = en),
          (ea[64] = eU),
          (ea[65] = eF),
          (ea[66] = eH),
          (ea[67] = ez),
          (ea[68] = el),
          (ea[69] = ei),
          (ea[70] = e),
          (ea[71] = eI),
          (ea[72] = k),
          (ea[73] = er),
          (ea[74] = C),
          (ea[75] = G),
          (ea[76] = eo),
          (ea[77] = es),
          (ea[78] = Q),
          (ea[79] = Z))
      } else ((Q = ea[78]), (Z = ea[79]))
      if (
        ea[82] !== en ||
        ea[83] !== eU ||
        ea[84] !== eP ||
        ea[85] !== Q ||
        ea[86] !== eF ||
        ea[87] !== eY ||
        ea[88] !== eC ||
        ea[89] !== ez ||
        ea[90] !== eL ||
        ea[91] !== el ||
        ea[92] !== ei ||
        ea[93] !== eE?.status ||
        ea[94] !== eI ||
        ea[95] !== er ||
        ea[96] !== C ||
        ea[97] !== G ||
        ea[98] !== eo ||
        ea[99] !== eb ||
        ea[100] !== es
      ) {
        async function eD(e) {
          if (!eF()) return
          let t = e instanceof Error ? (0, f.vr)(e) : null
          if (
            (0, b.E)(t, "copy_transfer_recovery_unavailable", "transfer_mode_conflict", "copy_transfer_not_offered")
          ) {
            if ("copy_transfer_not_offered" !== t) {
              let e = `copy-refused:${es}:${en}`
              ;((0, A.uq)(e),
                er.set(E.x, e),
                er.query.setData(
                  I.q,
                  { accountId: en, userId: es },
                  { mode: "copy", progress: null, recoveryRefused: !0 },
                ))
            } else
              ((0, A.uq)(null),
                er.set(E.x, null),
                er.query.setData(I.q, { accountId: en, userId: es }, { mode: "none", progress: null }))
            ;(ew("transfer_mode_conflict" === t ? "conflict" : "unavailable"), eA(!1), ei(!1))
            return
          }
          let a = await eI()
          !eF() ||
            Q(a) ||
            eg(
              (0, r.jsx)(u.A, {
                id: "personalMigration.copy.error",
                defaultMessage: "We couldn\u2019t confirm the copy. Try again.",
              }),
            )
        }
        function e$() {
          ;(eA(!1), e_(!0))
        }
        ;((J = function () {
          !ej.current &&
            (C || eL) &&
            eF() &&
            ((ej.current = !0),
            eh("copy"),
            eg(null),
            ei(!0),
            (async function () {
              let e = await eI()
              if (eF()) {
                if (e.data?.mode === "legacy" || Q(e))
                  return void ei(eb || ("announcement" === eo && e.data?.otherWorkspaceConflict === !0))
                if (!C && e.data?.progress?.status === "failed") {
                  ;(e$(), ei(!1))
                  return
                }
                ;(ez("CHATGPT_PERSONAL_MIGRATION_ACTION_CONFIRM_TRANSFER"),
                  (eN.current = !1),
                  (eT.current = !1),
                  eA(!0),
                  (0, A.uq)(`copy-pending:${es}:${en}`))
                try {
                  if (
                    !(
                      await p.Request.safePost("/accounts/transfer/copy", {
                        expectedIdentity: { accountId: en, userId: es },
                        additionalHeaders: { "ChatGPT-Account-ID": en },
                        requestBody: {
                          workspace_id: en,
                          migration_trigger: "settings" === eo ? "settings" : "modal-optional",
                        },
                        expectedErrorStatuses: [401, 403, 404, 409, 500, 503],
                      })
                    ).success
                  )
                    return void (await eD())
                  if (!eF()) return
                  ;(er.query.setData(I.q, { accountId: en, userId: es }, { mode: "copy", progress: null }),
                    er.query.invalidate(I.q, { accountId: en, userId: es }, { refetchType: "none" }),
                    eY(),
                    eU(),
                    el())
                } catch (e) {
                  await eD(e)
                }
              }
            })().finally(() => {
              ;((ej.current = !1), eh(null))
            }))
        }),
          (X = function () {
            ;(eg(null),
              "recovery-unavailable" === G ? e_(!0) : eL ? J() : eC || eP ? eI() : eE?.status === "failed" && e$())
          }),
          (ea[82] = en),
          (ea[83] = eU),
          (ea[84] = eP),
          (ea[85] = Q),
          (ea[86] = eF),
          (ea[87] = eY),
          (ea[88] = eC),
          (ea[89] = ez),
          (ea[90] = eL),
          (ea[91] = el),
          (ea[92] = ei),
          (ea[93] = eE?.status),
          (ea[94] = eI),
          (ea[95] = er),
          (ea[96] = C),
          (ea[97] = G),
          (ea[98] = eo),
          (ea[99] = eb),
          (ea[100] = es),
          (ea[101] = X),
          (ea[102] = J))
      } else ((X = ea[101]), (J = ea[102]))
      return (
        ea[103] !== ep
          ? ((ee =
              null == ep ? null : (0, r.jsx)(m.l, { type: "error", variant: "callout", role: "alert", content: ep })),
            (ea[103] = ep),
            (ea[104] = ee))
          : (ee = ea[104]),
        ea[105] !== eH ||
        ea[106] !== Z ||
        ea[107] !== eu ||
        ea[108] !== e.workspaceName ||
        ea[109] !== X ||
        ea[110] !== k ||
        ea[111] !== G ||
        ea[112] !== J ||
        ea[113] !== eo ||
        ea[114] !== ee
          ? ((et = (0, r.jsx)(S, {
              workspaceName: e.workspaceName,
              surface: eo,
              pendingAction: eu,
              disableSkip: eH,
              reviewingRetry: k,
              error: ee,
              status: G,
              onRetry: X,
              onSkip: Z,
              onCopy: J,
            })),
            (ea[105] = eH),
            (ea[106] = Z),
            (ea[107] = eu),
            (ea[108] = e.workspaceName),
            (ea[109] = X),
            (ea[110] = k),
            (ea[111] = G),
            (ea[112] = J),
            (ea[113] = eo),
            (ea[114] = ee),
            (ea[115] = et))
          : (et = ea[115]),
        et
      )
    }
    function L() {
      return !1
    }
    function B() {
      return !1
    }
    function H() {}
    function Y(e) {
      return !!(!e.state.error && e.state.data?.progress && (0, T.jH)(e.state.data.progress.status)) && 5e3
    }
  },
  uUhl(e, t, a) {
    a.d(t, { rA: () => k, Ly: () => w, vV: () => j, e7: () => M, Kf: () => N, jz: () => S })
    var r = a("alUj"),
      n = a("niyd"),
      s = a("xvF4")
    let o = (0, s.a)({
      name: "brain-high-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 2.25, y: 2.25, width: 19.518555, height: 19.5 },
        visualBounds: { x: 2.25, y: 2.25, width: 19.518555, height: 19.5 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.25, y: 2.25, width: 19.518555, height: 19.5 },
        center: { x: 12.009278, y: 12 },
        insets: { top: 2.25, right: 2.231445, bottom: 2.25, left: 2.25 },
        anchors: { frame: { x: 12, y: 12 }, ink: { x: 12.009278, y: 12 }, foreground: { x: 12.009278, y: 12 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M15 2.25c0.9 0 1.8375 0.28125 2.56875 0.88125 0.6 0.525 1.03125 1.275 1.1625 2.19375 2.79375 0.80625 3.88125 4.29375 2.23125 6.6 0.50625 0.7125 0.76875 1.55625 0.7875 2.38125 0 0.05625 0.01875 0.1125 0.01875 0.16875 0 0.46875-0.09375 0.91875-0.24375 1.33125-0.3375 1.03125-1.06875 1.95-2.11875 2.475-0.5625 1.9875-2.19375 3.3-3.91875 3.45-0.9 0.09375-1.81875-0.15-2.60625-0.75-0.3375-0.2625-0.6375-0.6-0.88125-0.99375-0.24375 0.39375-0.54375 0.73125-0.88125 0.99375-0.7875 0.6-1.70625 0.84375-2.60625 0.75-1.725-0.15-3.35625-1.4625-3.91875-3.45-1.4625-0.73125-2.30625-2.2125-2.34375-3.73125 0-0.01875 0-0.0375 0-0.05625 0-0.0375 0-0.05625 0-0.09375 0-0.8625 0.2625-1.725 0.7875-2.475-1.65-2.30625-0.5625-5.79375 2.23125-6.6 0.13125-0.91875 0.5625-1.66875 1.1625-2.19375 0.73125-0.6 1.66875-0.88125 2.56875-0.88125 0.9 0.01875 1.8375 0.31875 2.55 0.9375 0.16875 0.15 0.31875 0.3 0.45 0.46875 0.13125-0.16875 0.28125-0.31875 0.45-0.46875 0.7125-0.61875 1.65-0.91875 2.55-0.9375zM8.98125 3.75c-0.6 0-1.1625 0.1875-1.575 0.525-0.39375 0.3375-0.675 0.8625-0.675 1.6125 0 0.4125-0.3 0.73125-0.675 0.7875-1.96875 0.3-2.90625 2.6625-1.875 4.25625 0.65625-0.45 1.4625-0.69375 2.325-0.69375 0.4125 0 0.75 0.3375 0.75 0.75 0 0.4125-0.3375 0.75-0.75 0.75-1.51875 0-2.7375 1.21875-2.75625 2.71875 0.01875 1.06875 0.6 2.1 1.65 2.55 0.2625 0.1125 0.46875 0.31875 0.5625 0.6l0.0375 0.1125 0.075 0.28125c0.4125 1.35 1.51875 2.1375 2.56875 2.23125 0.5625 0.05625 1.0875-0.075 1.5375-0.43125 0.45-0.35625 0.84375-0.9375 1.06875-1.875v-2.1c-0.4875 0.31875-1.0875 0.50625-1.70625 0.50625-1.06875 0-2.00625-0.525-2.5875-1.33125-0.24375-0.31875-0.16875-0.7875 0.15-1.03125 0.3375-0.2625 0.80625-0.1875 1.05 0.15 0.31875 0.43125 0.825 0.7125 1.3875 0.7125 0.9375 0 1.70625-0.76875 1.70625-1.725v-2.68125c0-0.9375-0.76875-1.70625-1.70625-1.70625-0.4125 0-0.75-0.3375-0.75-0.75 0-0.4125 0.3375-0.75 0.75-0.75 0.61875 0 1.21875 0.1875 1.70625 0.4875v-1.74375c0-0.76875-0.28125-1.29375-0.69375-1.65-0.4125-0.35625-0.975-0.5625-1.575-0.5625zM15.01875 3.75c-0.6 0-1.1625 0.20625-1.575 0.5625-0.35625 0.31875-0.61875 0.75-0.675 1.3875l-0.01875 0.2625v4.44375c0.4875-0.31875 1.0875-0.50625 1.70625-0.50625 1.06875 0 2.00625 0.525 2.5875 1.33125 0.24375 0.31875 0.16875 0.7875-0.15 1.03125-0.3375 0.24375-0.80625 0.1875-1.05-0.15-0.31875-0.43125-0.825-0.7125-1.3875-0.7125-0.9375 0-1.70625 0.76875-1.70625 1.70625 0 0.01875 0 0.01875 0 0.01875v4.8c0.225 0.9375 0.61875 1.51875 1.06875 1.875 0.45 0.35625 0.975 0.4875 1.5375 0.43125 0.99375-0.075 2.025-0.80625 2.49375-2.00625-0.88125-0.05625-1.6875-0.39375-2.30625-0.9375-0.31875-0.28125-0.3375-0.75-0.075-1.06875 0.28125-0.3 0.75-0.3375 1.06875-0.05625 0.39375 0.35625 0.91875 0.5625 1.48125 0.5625 0.975 0 1.8-0.61875 2.1-1.48125 0.28125-0.88125 0.1125-1.89375-0.54375-2.625-0.3375-0.39375-0.3375-0.975 0-1.36875l0.13125-0.15c1.06875-1.40625 0.46875-3.54375-1.10625-4.2375-0.3 0.95625-0.975 1.74375-1.85625 2.19375-0.375 0.16875-0.825 0.0375-1.0125-0.3375-0.1875-0.375-0.0375-0.825 0.3375-1.0125 0.675-0.3375 1.1625-1.03125 1.2-1.81875 0-0.76875-0.28125-1.275-0.675-1.6125-0.4125-0.3375-0.975-0.525-1.575-0.525z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var i = a("yrDo"),
      l = a("nVQy")
    let c = (0, s.a)({
      name: "clock-arrow-rotate-counterclockwise-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 2.5, y: 2.5, width: 19, height: 19 },
        visualBounds: { x: 2.5, y: 2.5, width: 19, height: 19 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.5, y: 2.5, width: 19, height: 19 },
        center: { x: 12, y: 12 },
        insets: { top: 2.5, right: 2.5, bottom: 2.5, left: 2.5 },
        anchors: { frame: { x: 12, y: 12 }, ink: { x: 12, y: 12 }, foreground: { x: 12, y: 12 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12 2.49375c5.25 0 9.50625 4.25625 9.50625 9.50625 0 5.25-4.25625 9.50625-9.50625 9.50625-4.51875 0-8.30625-3.16875-9.2625-7.3875-0.09375-0.4125 0.16875-0.80625 0.5625-0.9 0.4125-0.09375 0.80625 0.15 0.9 0.5625 0.80625 3.5625 3.99375 6.225 7.8 6.225 4.425 0 8.00625-3.58125 8.00625-8.00625 0-4.425-3.58125-8.00625-8.00625-8.00625-3.09375 0-5.775 1.7625-7.10625 4.33125h2.25c0.4125 0 0.75 0.3375 0.75 0.75 0 0.43125-0.3375 0.75-0.75 0.75h-3.9c-0.4125 0-0.75-0.31875-0.75-0.75v-4.36875c0-0.4125 0.3375-0.75 0.75-0.75 0.4125 0 0.75 0.3375 0.75 0.75v2.175c1.6875-2.64375 4.65-4.3875 8.00625-4.3875z" fill="currentColor"/> <path d="M12 6.39375c0.4125 0 0.75 0.3375 0.75 0.75v4.85625c0 0.20625-0.075 0.39375-0.225 0.525l-2.41875 2.4375c-0.3 0.3-0.76875 0.3-1.06875 0-0.3-0.3-0.3-0.76875 0-1.06875l2.2125-2.2125v-4.5375c0-0.4125 0.3375-0.75 0.75-0.75z" fill="currentColor"/>',
      ],
    })
    var d = a("BQAK"),
      u = a("KUCQ"),
      h = a("FAPe"),
      f = a("AApV"),
      p = a("Uokk"),
      g = a("ygO2"),
      m = a("fUne"),
      y = a("mUDD"),
      x = a("ZtSy"),
      _ = a("HOLv")
    function b(e) {
      let t,
        a,
        s = (0, n.c)(5),
        { icon: o, children: i } = e
      return (
        s[0] !== i
          ? ((t = (0, r.jsx)("span", { className: "max-w-full text-onboarding-label wrap-break-word", children: i })),
            (s[0] = i),
            (s[1] = t))
          : (t = s[1]),
        s[2] !== o || s[3] !== t
          ? ((a = (0, r.jsxs)("li", {
              className:
                "flex min-w-0 flex-col items-center rounded-2xl bg-(--color-background-primary-soft-alpha)/50 px-3 py-4 text-center",
              children: [o, t],
            })),
            (s[2] = o),
            (s[3] = t),
            (s[4] = a))
          : (a = s[4]),
        a
      )
    }
    var A = a("N6B2")
    function v(e) {
      let t = (0, n.c)(5),
        { status: a } = e
      switch (a) {
        case "loading": {
          let e
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, r.jsx)(p.A, {
                  id: "personalMigration.linkStatus.loading",
                  defaultMessage: "Checking whether your personal data can be merged\u2026",
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        }
        case "error": {
          let e
          return (
            t[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, r.jsx)(p.A, {
                  id: "personalMigration.linkStatus.error",
                  defaultMessage: "We couldn\u2019t check whether you can merge your personal data. Please try again.",
                })),
                (t[1] = e))
              : (e = t[1]),
            e
          )
        }
        case "select-workspace": {
          let e
          return (
            t[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, r.jsx)(p.A, {
                  id: "personalMigration.linkStatus.selectWorkspace",
                  defaultMessage: "Switch to the Business workspace you want to merge into, then open this link again",
                })),
                (t[2] = e))
              : (e = t[2]),
            e
          )
        }
        case "no-personal-workspace": {
          let e
          return (
            t[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, r.jsx)(p.A, {
                  id: "personalMigration.linkStatus.noPersonalWorkspace",
                  defaultMessage: "You don\u2019t have an active personal workspace to merge from",
                })),
                (t[3] = e))
              : (e = t[3]),
            e
          )
        }
        case "data-residency":
        case "unavailable": {
          let e
          return (
            t[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, r.jsx)(p.A, {
                  id: "personalMigration.linkStatus.unavailable",
                  defaultMessage: "Merging personal data isn\u2019t available in this workspace",
                })),
                (t[4] = e))
              : (e = t[4]),
            e
          )
        }
      }
    }
    function w(e) {
      let t,
        a,
        s,
        o,
        i,
        l,
        c,
        d,
        u,
        h,
        x,
        _,
        b,
        w,
        j,
        T,
        C,
        I,
        R = (0, n.c)(86),
        {
          step: E,
          billing: O,
          fromSettings: P,
          linkStatus: G,
          formattedPersonalWalletBalance: L,
          pending: B,
          loadingBalance: H,
          error: Y,
          transferAccepted: F,
          transferUnconfirmed: z,
          allowCloseAfterTransfer: U,
          description: W,
          primaryLabel: D,
          secondaryLabel: $,
          onTransfer: q,
          onBack: K,
          onClose: V,
          onConfirm: Q,
          onLearnMore: Z,
        } = e,
        X = void 0 !== P && P,
        J = void 0 !== z && z,
        ee = void 0 !== U && U,
        et = (0, f.useRef)(null),
        ea = G?.status,
        er = null == ea && "transfer" === E,
        en = "loading" === ea || B || (er && H)
      if (
        (R[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = () => {
              et.current?.focus()
            }),
            (R[0] = t))
          : (t = R[0]),
        R[1] !== ea || R[2] !== E ? ((a = [E, ea]), (R[1] = ea), (R[2] = E), (R[3] = a)) : (a = R[3]),
        (0, f.useEffect)(t, a),
        "error" === ea)
      ) {
        let e
        ;(R[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(p.A, { id: "personalMigration.linkStatus.retry", defaultMessage: "Try again" })),
            (R[4] = e))
          : (e = R[4]),
          (s = e))
      } else if (J) {
        let e
        ;(R[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(p.A, { id: "personalMigration.retryTransfer", defaultMessage: "Retry transfer" })),
            (R[5] = e))
          : (e = R[5]),
          (s = e))
      } else if (F) {
        let e
        ;(R[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(p.A, { id: "personalMigration.refresh.button", defaultMessage: "Refresh workspace" })),
            (R[6] = e))
          : (e = R[6]),
          (s = e))
      } else if (er && B) {
        let e
        ;(R[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(p.A, {
              id: "personalMigration.startingTransfer",
              defaultMessage: "Starting transfer\u2026",
            })),
            (R[7] = e))
          : (e = R[7]),
          (s = e))
      } else if (er) {
        let e
        ;(R[8] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, r.jsx)(M, {})), (R[8] = e)) : (e = R[8]),
          (s = e))
      } else {
        let e
        ;(R[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(p.A, { id: "personalMigration.history.transferData", defaultMessage: "Transfer data" })),
            (R[9] = e))
          : (e = R[9]),
          (s = e))
      }
      if (null != ea) {
        let e
        ;(R[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(p.A, { id: "personalMigration.linkStatus.close", defaultMessage: "Close" })), (R[10] = e))
          : (e = R[10]),
          (o = e))
      } else if (F) {
        let e
        ;(R[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(p.A, { id: "common.close", defaultMessage: "Close" })), (R[11] = e))
          : (e = R[11]),
          (o = e))
      } else if (X && !er) {
        let e
        ;(R[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(p.A, { id: "common.cancel", defaultMessage: "Cancel" })), (R[12] = e))
          : (e = R[12]),
          (o = e))
      } else if (er) {
        let e
        ;(R[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(p.A, { id: "selectedModal.back", defaultMessage: "Back" })), (R[13] = e))
          : (e = R[13]),
          (o = e))
      } else {
        let e
        ;(R[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(p.A, { id: "personalMigration.history.startFresh", defaultMessage: "Start fresh" })),
            (R[14] = e))
          : (e = R[14]),
          (o = e))
      }
      let es = W
      if (null != ea) {
        let e
        ;(R[15] !== ea ? ((e = (0, r.jsx)(v, { status: ea })), (R[15] = ea), (R[16] = e)) : (e = R[16]), (es = e))
      } else if (null == es)
        if (er) {
          let e
          ;(R[17] !== Z ? ((e = (0, r.jsx)(N, { onLearnMore: Z })), (R[17] = Z), (R[18] = e)) : (e = R[18]), (es = e))
        } else if (X) {
          let e
          ;(R[19] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(p.A, {
                id: "personalMigration.settings.overview.description",
                defaultMessage:
                  "Bring your personal ChatGPT data into this workspace to preserve your memory and context. You can transfer:",
              })),
              (R[19] = e))
            : (e = R[19]),
            (es = e))
        } else {
          let e
          ;(R[20] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(p.A, {
                id: "personalMigration.history.description",
                defaultMessage:
                  "You can bring your personal account data to your new workspace to preserve your memory and context. If you transfer, this data will be copied into your workspace:",
              })),
              (R[20] = e))
            : (e = R[20]),
            (es = e))
        }
      ;(R[21] !== ee || R[22] !== V || R[23] !== B || R[24] !== F || R[25] !== J
        ? ((i = (e) => {
            e || B || J || (F && !ee) || V("dismiss")
          }),
          (R[21] = ee),
          (R[22] = V),
          (R[23] = B),
          (R[24] = F),
          (R[25] = J),
          (R[26] = i))
        : (i = R[26]),
        R[27] !== en || R[28] !== er || R[29] !== G || R[30] !== Q || R[31] !== q
          ? ((l = (e) => {
              ;(e.preventDefault(), en || (null != G ? "error" === G.status && G.onRetry() : er ? Q() : q()))
            }),
            (R[27] = en),
            (R[28] = er),
            (R[29] = G),
            (R[30] = Q),
            (R[31] = q),
            (R[32] = l))
          : (l = R[32]))
      let eo = er ? "flex flex-col gap-6 px-8 pt-6 pb-8" : "flex flex-col gap-6 px-8 pt-8 pb-4"
      ;(R[33] !== er
        ? ((c = (0, r.jsx)(m.L3, {
            asChild: !0,
            children: (0, r.jsx)("h2", {
              ref: et,
              className: "text-onboarding-title font-medium",
              tabIndex: -1,
              children: er
                ? (0, r.jsx)(p.A, { id: "teamTransferModal.confirmation.title", defaultMessage: "Are you sure?" })
                : (0, r.jsx)(p.A, {
                    id: "personalMigration.history.title",
                    defaultMessage: "Transfer your account history?",
                  }),
            }),
          })),
          (R[33] = er),
          (R[34] = c))
        : (c = R[34]),
        R[35] !== es
          ? ((d = (0, r.jsx)(m.rr, { className: "text-onboarding-body text-secondary", children: es })),
            (R[35] = es),
            (R[36] = d))
          : (d = R[36]),
        R[37] !== d || R[38] !== c
          ? ((u = (0, r.jsxs)("div", { className: "flex flex-col gap-2", children: [c, d] })),
            (R[37] = d),
            (R[38] = c),
            (R[39] = u))
          : (u = R[39]),
        R[40] !== er || R[41] !== ea
          ? ((h = null == ea && !er && (0, r.jsx)(k, {})), (R[40] = er), (R[41] = ea), (R[42] = h))
          : (h = R[42]),
        R[43] !== O || R[44] !== er
          ? ((x =
              er &&
              null != O &&
              (0, r.jsx)("p", { children: (0, r.jsx)(A.z, { billing: O.preview, onRetry: O.onRetry }) })),
            (R[43] = O),
            (R[44] = er),
            (R[45] = x))
          : (x = R[45]),
        R[46] !== er || R[47] !== L
          ? ((_ =
              er &&
              null != L &&
              (0, r.jsx)("p", {
                className: "text-onboarding-body text-secondary",
                children: (0, r.jsx)(S, { balance: L }),
              })),
            (R[46] = er),
            (R[47] = L),
            (R[48] = _))
          : (_ = R[48]))
      let ei = null == ea && Y
      return (
        R[49] !== ee ||
        R[50] !== o ||
        R[51] !== er ||
        R[52] !== X ||
        R[53] !== K ||
        R[54] !== V ||
        R[55] !== B ||
        R[56] !== $ ||
        R[57] !== ea ||
        R[58] !== F ||
        R[59] !== J
          ? ((b =
              !J &&
              (!F || ee) &&
              (0, r.jsx)(g.$, {
                className: "flex-1",
                allowShrink: !0,
                type: "button",
                color: "outlineGhost",
                size: "onboardingAction",
                disabled: B,
                onClick: () => {
                  null != ea ? V("dismiss") : er && !F ? K() : F ? V("dismiss") : V(X ? "cancel" : "start-fresh")
                },
                children: $ ?? o,
              })),
            (R[49] = ee),
            (R[50] = o),
            (R[51] = er),
            (R[52] = X),
            (R[53] = K),
            (R[54] = V),
            (R[55] = B),
            (R[56] = $),
            (R[57] = ea),
            (R[58] = F),
            (R[59] = J),
            (R[60] = b))
          : (b = R[60]),
        R[61] !== O || R[62] !== en || R[63] !== s || R[64] !== D || R[65] !== ea || R[66] !== E || R[67] !== F
          ? ((w =
              (null == ea || "loading" === ea || "error" === ea) &&
              (0, r.jsx)(g.$, {
                className: "flex-1",
                allowShrink: !0,
                type: "submit",
                color: "primary",
                size: "onboardingAction",
                loading: en,
                disabled: en || ("transfer" === E && !F && null != O && null == O.preview),
                children: D ?? s,
              })),
            (R[61] = O),
            (R[62] = en),
            (R[63] = s),
            (R[64] = D),
            (R[65] = ea),
            (R[66] = E),
            (R[67] = F),
            (R[68] = w))
          : (w = R[68]),
        R[69] !== b || R[70] !== w
          ? ((j = (0, r.jsxs)(y.Es, { children: [b, w] })), (R[69] = b), (R[70] = w), (R[71] = j))
          : (j = R[71]),
        R[72] !== u || R[73] !== h || R[74] !== x || R[75] !== _ || R[76] !== ei || R[77] !== j || R[78] !== eo
          ? ((T = (0, r.jsxs)("div", { className: eo, children: [u, h, x, _, ei, j] })),
            (R[72] = u),
            (R[73] = h),
            (R[74] = x),
            (R[75] = _),
            (R[76] = ei),
            (R[77] = j),
            (R[78] = eo),
            (R[79] = T))
          : (T = R[79]),
        R[80] !== T || R[81] !== l
          ? ((C = (0, r.jsx)(y.R4, {
              as: "form",
              className: "select-none",
              size: "viewport",
              variant: "chatgpt",
              onSubmit: l,
              children: T,
            })),
            (R[80] = T),
            (R[81] = l),
            (R[82] = C))
          : (C = R[82]),
        R[83] !== C || R[84] !== i
          ? ((I = (0, r.jsx)(m.lG, {
              open: !0,
              backdrop: "modal",
              size: "beacon",
              variant: "onboarding",
              showDialogClose: !1,
              onOpenChange: i,
              children: C,
            })),
            (R[83] = C),
            (R[84] = i),
            (R[85] = I))
          : (I = R[85]),
        I
      )
    }
    function j() {
      let e,
        t = (0, n.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(p.A, {
              id: "personalMigration.dismiss.error",
              defaultMessage: "Couldn\u2019t save your choice. Please try again.",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function M() {
      let e,
        t = (0, n.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(p.A, { id: "personalMigration.history.startTransfer", defaultMessage: "Start transfer" })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function N(e) {
      let t,
        a = (0, n.c)(2)
      return (
        a[0] !== e
          ? ((t = (0, r.jsx)(p.A, {
              id: "personalMigration.settings.confirmation.accessWarning.dataTransfer",
              defaultMessage:
                "Your personal ChatGPT data will be transferred to this workspace. <strong>Your sites won\u2019t transfer.</strong> If you leave this workspace, or if the workspace is deactivated, you will lose access to the transferred data there. This can\u2019t be undone. <link>Learn more</link>",
              values: {
                strong: T,
                link: (t) =>
                  (0, r.jsx)(
                    x.G,
                    {
                      appearance: "secondary",
                      href: "https://help.openai.com/articles/8801890",
                      openTarget: "external-browser",
                      initiator: "open_in_browser_bridge",
                      onClick: e.onLearnMore,
                      onAuxClick: (t) => {
                        1 === t.button && e.onLearnMore?.()
                      },
                      children: t,
                    },
                    "link",
                  ),
              },
            })),
            (a[0] = e),
            (a[1] = t))
          : (t = a[1]),
        t
      )
    }
    function T(e) {
      return (0, r.jsx)("strong", { className: "font-medium text-default", children: e }, "strong")
    }
    function S(e) {
      let t,
        a = (0, n.c)(2)
      return (
        a[0] !== e.balance
          ? ((t = (0, r.jsx)(p.A, {
              id: "teamAccountTransferModal.member.confirmation.walletBalance.currentAmount",
              defaultMessage: "Your remaining personal Wallet balance is {currentBalance}",
              values: { currentBalance: e.balance },
            })),
            (a[0] = e.balance),
            (a[1] = t))
          : (t = a[1]),
        t
      )
    }
    function k(e) {
      let t,
        a,
        s,
        f,
        g,
        m,
        y,
        x,
        A,
        v = (0, n.c)(12),
        { copy: w } = e
      ;(v[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, r.jsx)(b, {
            icon: (0, r.jsx)(_.I, { asset: l.B }),
            children: (0, r.jsx)(p.A, { id: "personalMigration.history.chats", defaultMessage: "Chats" }),
          })),
          (v[0] = t))
        : (t = v[0]),
        v[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, r.jsx)(b, {
              icon: (0, r.jsx)(_.I, { asset: d.H }),
              children: (0, r.jsx)(p.A, { id: "personalMigration.history.files", defaultMessage: "Files" }),
            })),
            (v[1] = a))
          : (a = v[1]))
      let j = void 0 !== w && w ? o : i.x
      return (
        v[2] !== j ? ((s = (0, r.jsx)(_.I, { asset: j })), (v[2] = j), (v[3] = s)) : (s = v[3]),
        v[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, r.jsx)(p.A, { id: "personalMigration.history.memories", defaultMessage: "Memories" })),
            (v[4] = f))
          : (f = v[4]),
        v[5] !== s ? ((g = (0, r.jsx)(b, { icon: s, children: f })), (v[5] = s), (v[6] = g)) : (g = v[6]),
        v[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, r.jsx)(b, {
              icon: (0, r.jsx)(_.I, { asset: c }),
              children: (0, r.jsx)(p.A, { id: "personalMigration.history.automations", defaultMessage: "Automations" }),
            })),
            (v[7] = m))
          : (m = v[7]),
        v[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, r.jsx)(b, {
              icon: (0, r.jsx)(_.I, { asset: h.k }),
              children: (0, r.jsx)(p.A, { id: "personalMigration.history.plugins", defaultMessage: "Plugins" }),
            })),
            (v[8] = y))
          : (y = v[8]),
        v[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, r.jsx)(b, {
              icon: (0, r.jsx)(_.I, { asset: u.J }),
              children: (0, r.jsx)(p.A, { id: "personalMigration.history.projects", defaultMessage: "Projects" }),
            })),
            (v[9] = x))
          : (x = v[9]),
        v[10] !== g
          ? ((A = (0, r.jsxs)("ul", {
              className: "grid grid-cols-2 gap-4 sm:grid-cols-3",
              children: [t, a, g, m, y, x],
            })),
            (v[10] = g),
            (v[11] = A))
          : (A = v[11]),
        A
      )
    }
  },
  OdxQ(e, t, a) {
    a.d(t, { I: () => M })
    var r = a("alUj"),
      n = a("niyd"),
      s = a("JyQW"),
      o = a("yg1y"),
      i = a("xvF4")
    let l = (0, i.a)({
        name: "chat-bubbles-on-bubble-light-16",
        canvas: {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          frame: { x: 0, y: 0, width: 16, height: 16 },
          inkBounds: { x: 0.678467, y: 1.306152, width: 14.643555, height: 13.387695 },
          visualBounds: { x: 0.678467, y: 1.306152, width: 14.643555, height: 13.387695 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 0.678467, y: 1.306152, width: 14.643555, height: 13.387695 },
          center: { x: 8.000244, y: 8 },
          insets: { top: 1.306152, right: 0.677978, bottom: 1.306153, left: 0.678467 },
          anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.000244, y: 8 }, foreground: { x: 8.000244, y: 8 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M10.375 1.3c2.7 0.0125 4.95 2.0875 4.95 4.7 0 0.925-0.2875 1.7875-0.775 2.5125l0.3875 1.2375 0.0125 0.025 0 0.025c0.1 0.4625-0.325 0.875-0.7875 0.7625l-0.0125 0-0.025-0.0125-1.35-0.4375c-0.675 0.35-1.45 0.5625-2.275 0.5875-0.35 2.275-2.425 4-4.875 4-0.875 0-1.6875-0.225-2.4-0.6l-1.35 0.45-0.025 0.0125-0.0125 0c-0.4625 0.1125-0.8875-0.3-0.7875-0.7625l0.0125-0.025 0-0.025 0.3875-1.2375c-0.4875-0.725-0.775-1.5875-0.775-2.5125 0-2.5875 2.175-4.6375 4.825-4.7 0.35-2.275 2.425-4 4.875-4zM5.625 6.35c-2.1875 0-3.9 1.6625-3.9 3.65 0 0.75 0.2375 1.4375 0.6625 2.0125 0.1125 0.175 0.175 0.4 0.125 0.625l-0.0125 0.025 0 0.0125-0.2 0.625 0.7375-0.2375 0.0125 0 0.025-0.0125c0.15-0.025 0.3-0.025 0.425 0.025l0.1375 0.0625 0.2125 0.1125c0.5375 0.25 1.1375 0.4 1.775 0.4 2.175 0 3.8875-1.6625 3.8875-3.65 0-1.9875-1.7125-3.65-3.8875-3.65zM10.375 2.3625c-1.9375 0-3.525 1.325-3.825 3.025 2.15 0.3875 3.825 2.1 4 4.25 0.575-0.0125 1.1125-0.15 1.6-0.3875l0.2125-0.1125 0.1375-0.0625c0.125-0.0375 0.275-0.05 0.425-0.0125l0.025 0 0.0125 0.0125 0.7375 0.2375-0.2-0.625 0-0.025-0.0125-0.025c-0.05-0.225 0.0125-0.4375 0.1375-0.6125 0.4125-0.5875 0.65-1.275 0.65-2.025 0-1.9875-1.7125-3.6375-3.9-3.6375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      }),
      c = (0, i.a)({
        name: "circle-checkmark-fill-regular-16",
        canvas: {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          frame: { x: 0, y: 0, width: 16, height: 16 },
          inkBounds: { x: 1.25, y: 1.25, width: 13.5, height: 13.5 },
          visualBounds: { x: 1.25, y: 1.25, width: 13.5, height: 13.5 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "circular",
          bounds: { x: 1.25, y: 1.25, width: 13.5, height: 13.5 },
          center: { x: 8, y: 8 },
          insets: { top: 1.25, right: 1.25, bottom: 1.25, left: 1.25 },
          anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M8 1.25c3.725 0 6.75 3.025 6.75 6.75 0 3.725-3.025 6.75-6.75 6.75-3.725 0-6.75-3.025-6.75-6.75 0-3.725 3.025-6.75 6.75-6.75zM10.675 5.475c-0.3375-0.2375-0.8-0.1375-1.0375 0.2l-2.3625 3.525-0.9875-1.0625c-0.2875-0.3-0.7625-0.325-1.0625-0.0375-0.3 0.2875-0.325 0.7625-0.0375 1.0625l1.425 1.525c0.4375 0.4625 1.2 0.4125 1.5625-0.125l2.7125-4.05c0.225-0.3375 0.1375-0.8125-0.2125-1.0375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      })
    var d = a("l3ys")
    let u = (0, i.a)({
      name: "circle-xmark-fill-regular-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.25, y: 1.25, width: 13.5, height: 13.5 },
        visualBounds: { x: 1.25, y: 1.25, width: 13.5, height: 13.5 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.25, y: 1.25, width: 13.5, height: 13.5 },
        center: { x: 8, y: 8 },
        insets: { top: 1.25, right: 1.25, bottom: 1.25, left: 1.25 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8 1.25c3.725 0 6.75 3.025 6.75 6.75 0 3.725-3.025 6.75-6.75 6.75-3.725 0-6.75-3.025-6.75-6.75 0-3.725 3.025-6.75 6.75-6.75zM10.5375 5.4625c-0.3-0.2875-0.775-0.2875-1.0625 0l-1.475 1.475-1.475-1.475c-0.2875-0.2875-0.7625-0.2875-1.0625 0-0.2875 0.3-0.2875 0.775 0 1.0625l1.475 1.475-1.475 1.475c-0.2875 0.2875-0.2875 0.7625 0 1.0625 0.3 0.2875 0.775 0.2875 1.0625 0l1.475-1.475 1.475 1.475c0.2875 0.2875 0.7625 0.2875 1.0625 0 0.2875-0.3 0.2875-0.775 0-1.0625l-1.475-1.475 1.475-1.475c0.2875-0.2875 0.2875-0.7625 0-1.0625z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var h = a("AWFT"),
      f = a("tijx"),
      p = a("kKJi")
    let g = (0, i.a)({
      name: "spinner-quarter-graded-regular-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.418945, y: 1.419067, width: 13.18103, height: 13.180664 },
        visualBounds: { x: 1.418945, y: 1.419067, width: 13.18103, height: 13.180664 },
      },
      paint: {
        kind: "multicolor",
        layers: [
          {
            role: "fixed",
            color: "#8F8F8F",
            bounds: { x: 1.418945, y: 1.419067, width: 13.180664, height: 13.180664 },
            wideGamut: "color(display-p3 0.5608 0.5608 0.5608)",
          },
          {
            role: "foreground",
            color: "currentColor",
            bounds: { x: 7.092163, y: 1.419067, width: 7.507813, height: 7.507813 },
          },
        ],
      },
      optical: {
        shape: "circular",
        bounds: { x: 1.418945, y: 1.419067, width: 13.18103, height: 13.180664 },
        center: { x: 8.00946, y: 8.009399 },
        insets: { top: 1.419067, right: 1.400025, bottom: 1.400269, left: 1.418945 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.00946, y: 8.009399 }, foreground: { x: 10.84607, y: 5.172973 } },
      },
      capabilities: ["icon"],
      body: [
        '<path opacity="0.2" d="M12.7625 8.0125c0-2.625-2.125-4.7625-4.75-4.7625-2.625 0-4.7625 2.1375-4.7625 4.7625 0 2.625 2.1375 4.75 4.7625 4.75 2.625 0 4.75-2.125 4.75-4.75zM14.6 8.0125c0 3.6375-2.95 6.5875-6.5875 6.5875-3.6375 0-6.5875-2.95-6.5875-6.5875 0-3.6375 2.95-6.5875 6.5875-6.5875 3.6375 0 6.5875 2.95 6.5875 6.5875z" fill="#8F8F8F"/> <path d="M12.7625 8.0125c0-2.625-2.125-4.7625-4.75-4.7625-0.5125 0-0.925-0.4125-0.925-0.9125 0-0.5125 0.4125-0.9125 0.925-0.9125 3.6375 0 6.5875 2.95 6.5875 6.5875 0 0.5-0.4125 0.9125-0.9125 0.9125-0.5125 0-0.925-0.4125-0.925-0.9125z" fill="currentColor"/>',
      ],
    })
    var m = a("s3Uq"),
      y = a("AApV"),
      x = a("VsZQ"),
      _ = a("Uokk"),
      b = a("HOLv"),
      A = a("EAsc"),
      v = a("vhaX")
    let w = ["chats", "files", "memory", "automations", "plugins"],
      j = { chats: l, files: f.a, memory: o.o, automations: h.Y, plugins: p.t }
    function M(e) {
      let t,
        a,
        s,
        o,
        i,
        l,
        h,
        f,
        p,
        M,
        C,
        I,
        R,
        E,
        O,
        P,
        G,
        L,
        B = (0, n.c)(61),
        { copy: H, progress: Y, statusUnavailable: F, initiallyExpanded: z, onDismiss: U, visualProgress: W } = e,
        D = void 0 !== H && H,
        $ = void 0 !== F && F,
        q = void 0 !== z && z,
        K = void 0 === W ? 3 : W,
        V = (0, x.A)()
      B[0] !== q ? ((t = { active: q, terminal: !0 }), (B[0] = q), (B[1] = t)) : (t = B[1])
      let [Q, Z] = (0, y.useState)(t),
        X = null == Y || (0, v.jH)(Y.status) ? "active" : "terminal",
        J = Q[X],
        ee = (0, y.useId)(),
        et = (0, y.useId)(),
        ea = $ ? "unknown" : (Y?.status ?? "pending")
      B[2] !== ea || B[3] !== $ ? ((a = !$ && (0, v.jH)(ea)), (B[2] = ea), (B[3] = $), (B[4] = a)) : (a = B[4])
      let er = a,
        en = !J
      ;(B[5] !== J || B[6] !== Q || B[7] !== X
        ? ((s = () => Z({ ...Q, [X]: !J })), (B[5] = J), (B[6] = Q), (B[7] = X), (B[8] = s))
        : (s = B[8]),
        B[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, r.jsx)(_.A, { id: "personalMigration.progress.title", defaultMessage: "Data transfer" })),
            (B[9] = o))
          : (o = B[9]),
        B[10] !== et ? ((i = (0, r.jsx)("span", { id: et, children: o })), (B[10] = et), (B[11] = i)) : (i = B[11]),
        B[12] !== ee || B[13] !== J || B[14] !== i || B[15] !== s
          ? ((l = (0, r.jsx)("button", {
              className: "min-w-0 flex-1 cursor-interaction text-start text-sm",
              type: "button",
              "aria-expanded": J,
              "aria-controls": ee,
              onClick: s,
              children: i,
            })),
            (B[12] = ee),
            (B[13] = J),
            (B[14] = i),
            (B[15] = s),
            (B[16] = l))
          : (l = B[16]),
        B[17] !== ea
          ? ((h =
              "succeeded" === ea &&
              (0, r.jsx)("span", {
                className: "text-xs text-secondary",
                children: (0, r.jsx)(_.A, {
                  id: "personalMigration.progress.complete.label",
                  defaultMessage: "Transfer complete",
                }),
              })),
            (B[17] = ea),
            (B[18] = h))
          : (h = B[18]),
        B[19] !== V || B[20] !== U
          ? ((f =
              null != U &&
              (0, r.jsx)(A.a$, {
                onDismiss: U,
                ariaLabel: V.formatMessage({
                  id: "personalMigration.progress.dismiss",
                  defaultMessage: "Dismiss transfer status",
                }),
                children: (0, r.jsx)(b.I, { asset: m.Q, "data-no-autosize": !0 }),
              })),
            (B[19] = V),
            (B[20] = U),
            (B[21] = f))
          : (f = B[21]),
        B[22] !== h || B[23] !== f
          ? ((p = (0, r.jsxs)("div", { className: "flex min-h-5 items-center gap-2", children: [h, f] })),
            (B[22] = h),
            (B[23] = f),
            (B[24] = p))
          : (p = B[24]),
        B[25] !== l || B[26] !== p
          ? ((M = (0, r.jsxs)(A.Hm, { children: [l, p] })), (B[25] = l), (B[26] = p), (B[27] = M))
          : (M = B[27]),
        B[28] !== er || B[29] !== ea || B[30] !== et || B[31] !== K
          ? ((C =
              (er || "succeeded" === ea) &&
              (0, r.jsx)(A.Pz, { complete: "succeeded" === ea, value: K, labelledBy: et })),
            (B[28] = er),
            (B[29] = ea),
            (B[30] = et),
            (B[31] = K),
            (B[32] = C))
          : (C = B[32]),
        B[33] !== M || B[34] !== C
          ? ((I = (0, r.jsxs)("div", { className: "flex flex-col gap-2", children: [M, C] })),
            (B[33] = M),
            (B[34] = C),
            (B[35] = I))
          : (I = B[35]))
      let es = er || "succeeded" === ea ? "sr-only" : void 0
      ;(B[36] !== D || B[37] !== ea || B[38] !== $
        ? ((R = (0, r.jsx)(A.uy, {
            children: $
              ? (0, r.jsx)(_.A, {
                  id: "personalMigration.progress.unavailable",
                  defaultMessage: "Couldn\u2019t load transfer status",
                })
              : (0, r.jsx)(S, { copy: D, status: ea }),
          })),
          (B[36] = D),
          (B[37] = ea),
          (B[38] = $),
          (B[39] = R))
        : (R = B[39]),
        B[40] !== es || B[41] !== R
          ? ((E = (0, r.jsx)("div", { className: es, role: "status", children: R })),
            (B[40] = es),
            (B[41] = R),
            (B[42] = E))
          : (E = B[42]))
      let eo = !J
      return (
        B[43] !== er || B[44] !== D || B[45] !== ee || B[46] !== Y || B[47] !== $
          ? ((O =
              null != Y &&
              (0, r.jsx)("ul", {
                className: "flex flex-col gap-2",
                children: w.map((e) => {
                  let t = (0, v.VA)(Y.resources, e)
                  if (null == t) return null
                  let a = !er && (0, v.jH)(t) ? "unknown" : t,
                    n = $ ? void 0 : (0, v.ow)(Y, e),
                    s = (0, r.jsx)("span", {
                      id: `${ee}-${e}-label`,
                      children:
                        null == n
                          ? (0, r.jsx)(_.A, {
                              id: "personalMigration.progress.category",
                              defaultMessage:
                                "{category, select, chats {Chats} files {Files} memory {Memory} automations {Automations} plugins {Plugins} other {Data}}",
                              values: { category: e },
                            })
                          : (0, r.jsx)(_.A, {
                              id: "personalMigration.progress.categoryWithCount",
                              defaultMessage:
                                "{category, select, chats {Chats} files {Files} memory {Memory} automations {Automations} plugins {Plugins} other {Data}} <total>{count, number}</total>",
                              values: { category: e, count: n, total: N },
                            }),
                    })
                  return (0, r.jsxs)(
                    "li",
                    {
                      className: "flex items-center gap-2 text-sm",
                      children: [
                        (0, r.jsx)(b.I, { asset: j[e] }),
                        (0, r.jsx)("span", {
                          className: "flex-1",
                          children:
                            "files" === e && null != n
                              ? (0, r.jsx)(T, {
                                  content: (0, r.jsx)(_.A, {
                                    id: "personalMigration.progress.filesCountScope",
                                    defaultMessage:
                                      "Count includes Library files only. Files attached to chats and custom GPTs aren\u2019t included.",
                                  }),
                                  children: s,
                                })
                              : s,
                        }),
                        (0, r.jsx)("span", {
                          id: `${ee}-${e}`,
                          className: "sr-only",
                          children: (0, r.jsx)(S, { copy: D, status: a }),
                        }),
                        "succeeded" === a && (0, r.jsx)(b.I, { asset: c }),
                        (0, v.jH)(a) && (0, r.jsx)(b.I, { asset: g, className: "motion-safe:animate-spin" }),
                        "succeeded" !== a &&
                          !(0, v.jH)(a) &&
                          ("failed" === a || "succeeded_with_errors" === a
                            ? (0, r.jsx)(T, {
                                disabled: $,
                                labelledBy: `${ee}-${e}-label ${ee}-${e}`,
                                content: (0, r.jsx)(k, { copy: D, partial: "succeeded_with_errors" === a }),
                                children:
                                  "succeeded_with_errors" === a
                                    ? (0, r.jsx)(b.I, { asset: d.m })
                                    : (0, r.jsx)(b.I, { asset: u, className: "text-danger" }),
                              })
                            : (0, r.jsx)(b.I, { asset: d.m })),
                      ],
                    },
                    e,
                  )
                }),
              })),
            (B[43] = er),
            (B[44] = D),
            (B[45] = ee),
            (B[46] = Y),
            (B[47] = $),
            (B[48] = O))
          : (O = B[48]),
        B[49] !== ee || B[50] !== eo || B[51] !== O
          ? ((P = (0, r.jsx)("div", { id: ee, hidden: eo, children: O })),
            (B[49] = ee),
            (B[50] = eo),
            (B[51] = O),
            (B[52] = P))
          : (P = B[52]),
        B[53] !== I || B[54] !== E || B[55] !== P || B[56] !== en
          ? ((G = (0, r.jsxs)(A.RT, {
              className: "flex flex-col gap-3 select-none",
              relaxedBottom: en,
              children: [I, E, P],
            })),
            (B[53] = I),
            (B[54] = E),
            (B[55] = P),
            (B[56] = en),
            (B[57] = G))
          : (G = B[57]),
        B[58] !== G || B[59] !== et
          ? ((L = (0, r.jsx)(A.an, { "aria-labelledby": et, tone: "subtle", children: G })),
            (B[58] = G),
            (B[59] = et),
            (B[60] = L))
          : (L = B[60]),
        L
      )
    }
    function N(e) {
      return (0, r.jsx)("span", { className: "text-secondary", children: e }, "total")
    }
    function T(e) {
      let t,
        a,
        o,
        i = (0, n.c)(9),
        { children: l, content: c, disabled: d, labelledBy: u } = e,
        h = void 0 !== d && d,
        [f, p] = (0, y.useState)(!1),
        g = !h && f
      return (
        i[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (e) => {
              ;(e.preventDefault(), p(!0))
            }),
            (i[0] = t))
          : (t = i[0]),
        i[1] !== l || i[2] !== h || i[3] !== u
          ? ((a = (0, r.jsx)("button", {
              className: "cursor-interaction text-start",
              type: "button",
              disabled: h,
              "aria-labelledby": u,
              onClick: t,
              children: l,
            })),
            (i[1] = l),
            (i[2] = h),
            (i[3] = u),
            (i[4] = a))
          : (a = i[4]),
        i[5] !== c || i[6] !== g || i[7] !== a
          ? ((o = (0, r.jsx)(s.m, { open: g, onOpenChange: p, content: c, children: a })),
            (i[5] = c),
            (i[6] = g),
            (i[7] = a),
            (i[8] = o))
          : (o = i[8]),
        o
      )
    }
    function S(e) {
      let t,
        a = (0, n.c)(4),
        { copy: s, status: o } = e
      if (s) {
        let e
        return (
          a[0] !== o
            ? ((e = (0, r.jsx)(_.A, {
                id: "personalMigration.copy.progress.status",
                defaultMessage:
                  "{status, select, pending {Waiting to copy} running {Copying} succeeded {Copy complete} succeeded_with_errors {Some data couldn\u2019t be copied} failed {Copy failed} skipped {Copy skipped} other {Copy status unavailable}}",
                values: { status: o },
              })),
              (a[0] = o),
              (a[1] = e))
            : (e = a[1]),
          e
        )
      }
      return (
        a[2] !== o
          ? ((t = (0, r.jsx)(_.A, {
              id: "personalMigration.progress.status",
              defaultMessage:
                "{status, select, pending {Waiting to transfer} running {Transferring} succeeded {Transfer complete} succeeded_with_errors {Some data couldn\u2019t transfer} failed {Transfer failed} skipped {Transfer skipped} other {Transfer status unavailable}}",
              values: { status: o },
            })),
            (a[2] = o),
            (a[3] = t))
          : (t = a[3]),
        t
      )
    }
    function k(e) {
      let t,
        a = (0, n.c)(3),
        { copy: s, partial: o } = e
      if (s) {
        let e
        return (
          a[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(_.A, {
                id: "personalMigration.copy.progress.categoryError",
                defaultMessage:
                  "Some data couldn\u2019t be copied. Your originals are still available in Personal, and you can keep using both workspaces.",
              })),
              (a[0] = e))
            : (e = a[0]),
          e
        )
      }
      return (
        a[1] !== o
          ? ((t = o
              ? (0, r.jsx)(_.A, {
                  id: "personalMigration.progress.categoryError.partial",
                  defaultMessage:
                    "Some data couldn\u2019t transfer. We\u2019re investigating and will transfer the remaining data automatically. You can keep using your workspace.",
                })
              : (0, r.jsx)(_.A, {
                  id: "personalMigration.progress.categoryError.failed",
                  defaultMessage:
                    "We couldn\u2019t complete this transfer. We\u2019re investigating and will transfer the remaining data automatically. You can keep using your workspace.",
                })),
            (a[1] = o),
            (a[2] = t))
          : (t = a[2]),
        t
      )
    }
  },
  vhaX(e, t, a) {
    var r = a("v2mk")
    let n = {
        chats: ["CONVERSATIONS"],
        files: ["LIBRARY", "GIZMOS", "CONVERSATIONS"],
        memory: ["MEMORIES"],
        automations: ["AUTOMATIONS"],
        plugins: ["CONNECTOR_AUTH", "SKILLS", "PLUGIN_INSTALLS", "CUSTOM_PLUGINS"],
      },
      s = {
        chats: "CONVERSATIONS",
        files: "LIBRARY",
        memory: "MEMORIES",
        automations: "AUTOMATIONS",
        plugins: "PLUGIN_INSTALLS",
      }
    function o(e) {
      return (0, r.E)(e, "pending", "running")
    }
    a.d(
      t,
      {},
      {
        VA: function (e, t) {
          let a = n[t].flatMap((t) => (null == e[t] ? [] : [e[t]]))
          if (0 === a.length) return null
          if (a.some(o)) return "running"
          for (let e of ["unknown", "failed", "succeeded_with_errors", "skipped"]) if (a.includes(e)) return e
          return "succeeded"
        },
        jH: o,
        ow: function (e, t) {
          let a = s[t],
            n = e.resources[a]
          if (!o(e.status) && (0, r.E)(n, "succeeded", "succeeded_with_errors")) return e.copied_counts?.[a]
        },
      },
    )
  },
  PRar(e, t, a) {
    var r = a("fo2r"),
      n = a("YqF0"),
      s = a("SPnB"),
      o = a("AOHi"),
      i = a("Kwur"),
      l = a("g2p6"),
      c = a("QmkR"),
      d = a("OWtl"),
      u = a("eShZ"),
      h = a("XRn3"),
      f = a("Ziug"),
      p = a("vhaX"),
      g = a("YRKa")
    let m = Error("Accepted Copy progress is not visible yet"),
      y = (0, r.vU)(d.u, ({ userId: e, accountId: t, includeAccepted: a = !1 }, { scope: r }) => ({
        queryKey: a ? ["personal-migration-progress", e, t, "accepted"] : ["personal-migration-progress", e, t],
        queryFn: async ({ signal: d }) => {
          let u = !a && "copy" === (0, f.KR)(r.get(n.x), e, t),
            y = a || u
          function x() {
            if (y && (r.get(s.o8) !== e || r.get(l.Sk) !== t)) throw Error("Migration status identity changed")
          }
          x()
          let _ = await i.Request.safeGet("/accounts/transfer/status", {
            expectedIdentity: y ? { accountId: t, userId: e } : void 0,
            additionalHeaders: { "ChatGPT-Account-ID": t },
            parameters: { query: { workspace_id: t, include_accepted: y || void 0 } },
            signal: d,
            expectedErrorStatuses: [401, 403, 404, 409, 503],
          }).catch((e) => {
            if (u && e instanceof Error && (0, o.vr)(e) === h.d) throw m
            throw e
          })
          if ((d.throwIfAborted(), x(), u && null == _)) throw m
          return (
            r.get(s.chatGptAuthenticatedUserId$) !== e ||
              r.get(l.Sk) !== t ||
              null == (0, f.KR)(r.get(n.x), e, t) ||
              (null != _ && ((0, p.jH)(_.status) ? (0, c.g6)(r, { cancelRefetch: !1 }) : (0, g.d)(r, e, t)),
              null == _ && "transfer" === (0, f.KR)((0, f.vF)(), e, t) && (0, f.uq)(null)),
            _
          )
        },
        staleTime: 5e3,
        gcTime: 0,
        retry: (e, t) => t === m && e < 3,
        retryDelay: 5e3,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
        refetchInterval: (e) =>
          !a &&
          ("error" === e.state.status
            ? (!(e.state.error instanceof u.FetchError) ||
                !(e.state.error.status >= 400) ||
                !(e.state.error.status < 500)) &&
              3e4
            : !!(null != e.state.data && (0, p.jH)(e.state.data.status)) && 5e3),
      }))
    a.d(t, { migrationProgress$: () => y, x: () => n.x })
  },
  YRKa(e, t, a) {
    var r = a("uEtp")
    a.d(t, { d: () => r.d })
  },
  EAsc(e, t, a) {
    var r = a("alUj"),
      n = a("niyd"),
      s = a("fkqc"),
      o = a("on57")
    a("ygO2")
    var i = a("L8Yo")
    a.d(
      t,
      {},
      {
        Eb: function (e) {
          let t,
            a,
            s,
            i,
            l,
            c = (0, n.c)(10)
          c[0] !== e
            ? (({ as: s, className: t, ...a } = e), (c[0] = e), (c[1] = t), (c[2] = a), (c[3] = s))
            : ((t = c[1]), (a = c[2]), (s = c[3]))
          let d = void 0 === s ? "span" : s
          return (
            c[4] !== t
              ? ((i = (0, o.A)("min-w-0 flex-1 text-sm leading-5 font-medium text-default", t)), (c[4] = t), (c[5] = i))
              : (i = c[5]),
            c[6] !== d || c[7] !== a || c[8] !== i
              ? ((l = (0, r.jsx)(d, { className: i, ...a })), (c[6] = d), (c[7] = a), (c[8] = i), (c[9] = l))
              : (l = c[9]),
            l
          )
        },
        Hm: function (e) {
          let t,
            a,
            s,
            i,
            l,
            c,
            d,
            u = (0, n.c)(14)
          return (
            u[0] !== e
              ? (({ children: t, className: a, icon: s, ...i } = e),
                (u[0] = e),
                (u[1] = t),
                (u[2] = a),
                (u[3] = s),
                (u[4] = i))
              : ((t = u[1]), (a = u[2]), (s = u[3]), (i = u[4])),
            u[5] !== a ? ((l = (0, o.A)("flex items-center gap-2", a)), (u[5] = a), (u[6] = l)) : (l = u[6]),
            u[7] !== s
              ? ((c =
                  null != s
                    ? (0, r.jsx)("span", {
                        className:
                          "flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-secondary/92 text-default",
                        children: s,
                      })
                    : null),
                (u[7] = s),
                (u[8] = c))
              : (c = u[8]),
            u[9] !== t || u[10] !== i || u[11] !== l || u[12] !== c
              ? ((d = (0, r.jsxs)("div", { className: l, ...i, children: [c, t] })),
                (u[9] = t),
                (u[10] = i),
                (u[11] = l),
                (u[12] = c),
                (u[13] = d))
              : (d = u[13]),
            d
          )
        },
        Pz: function (e) {
          let t,
            a,
            s = (0, n.c)(6),
            { complete: o, value: i, labelledBy: l } = e,
            c = o ? 100 : void 0,
            d = `translateX(${o ? 0 : i - 100}%)`
          return (
            s[0] !== d
              ? ((t = (0, r.jsx)("div", {
                  className:
                    "h-full w-full rounded-full bg-text transition-[transform,background-color] duration-1000 motion-reduce:transition-none",
                  style: { transform: d },
                })),
                (s[0] = d),
                (s[1] = t))
              : (t = s[1]),
            s[2] !== l || s[3] !== c || s[4] !== t
              ? ((a = (0, r.jsx)("div", {
                  role: "progressbar",
                  "aria-labelledby": l,
                  "aria-valuenow": c,
                  className: "h-1 overflow-hidden rounded-full bg-border-subtle rtl:rotate-180",
                  children: t,
                })),
                (s[2] = l),
                (s[3] = c),
                (s[4] = t),
                (s[5] = a))
              : (a = s[5]),
            a
          )
        },
        RT: function (e) {
          let t,
            a,
            s,
            i,
            l,
            c,
            d = (0, n.c)(12)
          d[0] !== e
            ? (({ className: t, compact: s, relaxedBottom: i, ...a } = e),
              (d[0] = e),
              (d[1] = t),
              (d[2] = a),
              (d[3] = s),
              (d[4] = i))
            : ((t = d[1]), (a = d[2]), (s = d[3]), (i = d[4]))
          let u = void 0 !== s && s,
            h = void 0 !== i && i,
            f = u && "py-1.5",
            p = !u && (h ? "pt-3 pb-4" : "py-3")
          return (
            d[5] !== t || d[6] !== f || d[7] !== p
              ? ((l = (0, o.A)("px-3", f, p, t)), (d[5] = t), (d[6] = f), (d[7] = p), (d[8] = l))
              : (l = d[8]),
            d[9] !== a || d[10] !== l
              ? ((c = (0, r.jsx)("div", { className: l, ...a })), (d[9] = a), (d[10] = l), (d[11] = c))
              : (c = d[11]),
            c
          )
        },
        a$: function (e) {
          let t,
            a,
            o = (0, n.c)(6),
            { children: l, ariaLabel: c, onDismiss: d } = e
          return (
            o[0] !== l ? ((t = l ?? (0, r.jsx)(i.A, { "aria-hidden": !0 })), (o[0] = l), (o[1] = t)) : (t = o[1]),
            o[2] !== c || o[3] !== d || o[4] !== t
              ? ((a = (0, r.jsx)(s.$, {
                  "aria-label": c,
                  className: "pointer-events-auto",
                  color: "secondary",
                  variant: "transparent",
                  pill: !1,
                  onClick: d,
                  size: "3xs",
                  uniform: !0,
                  children: t,
                })),
                (o[2] = c),
                (o[3] = d),
                (o[4] = t),
                (o[5] = a))
              : (a = o[5]),
            a
          )
        },
        an: function (e) {
          let t,
            a,
            s,
            i,
            l,
            c,
            d = (0, n.c)(13)
          d[0] !== e
            ? (({ as: s, className: t, tone: i, ...a } = e), (d[0] = e), (d[1] = t), (d[2] = a), (d[3] = s), (d[4] = i))
            : ((t = d[1]), (a = d[2]), (s = d[3]), (i = d[4]))
          let u = void 0 === s ? "section" : s,
            h = void 0 === i ? "normal" : i,
            f =
              "subtle" === h
                ? "border border-border-subtle bg-surface shadow-sidebar-footer"
                : "shadow-lg ring-[0.5px] ring-border",
            p = "subtle" !== h && ("warning" === h ? "bg-warning-surface" : "bg-surface/80")
          return (
            d[5] !== t || d[6] !== f || d[7] !== p
              ? ((l = (0, o.A)("group relative isolate z-10 w-full overflow-hidden rounded-2xl text-default", f, p, t)),
                (d[5] = t),
                (d[6] = f),
                (d[7] = p),
                (d[8] = l))
              : (l = d[8]),
            d[9] !== u || d[10] !== a || d[11] !== l
              ? ((c = (0, r.jsx)(u, { className: l, ...a })), (d[9] = u), (d[10] = a), (d[11] = l), (d[12] = c))
              : (c = d[12]),
            c
          )
        },
        uy: function (e) {
          let t,
            a,
            s,
            i,
            l = (0, n.c)(8)
          return (
            l[0] !== e ? (({ className: t, ...a } = e), (l[0] = e), (l[1] = t), (l[2] = a)) : ((t = l[1]), (a = l[2])),
            l[3] !== t
              ? ((s = (0, o.A)("text-xs leading-4 text-pretty text-secondary", t)), (l[3] = t), (l[4] = s))
              : (s = l[4]),
            l[5] !== a || l[6] !== s
              ? ((i = (0, r.jsx)("div", { className: s, ...a })), (l[5] = a), (l[6] = s), (l[7] = i))
              : (i = l[7]),
            i
          )
        },
      },
    )
  },
  yrDo(e, t, a) {
    let r = (0, a("xvF4").a)({
      name: "brain-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 2.250977, y: 2.25, width: 19.497559, height: 19.5 },
        visualBounds: { x: 2.250977, y: 2.25, width: 19.497559, height: 19.5 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.250977, y: 2.25, width: 19.497559, height: 19.5 },
        center: { x: 11.999757, y: 12 },
        insets: { top: 2.25, right: 2.251464, bottom: 2.25, left: 2.250977 },
        anchors: { frame: { x: 12, y: 12 }, ink: { x: 11.999757, y: 12 }, foreground: { x: 11.999757, y: 12 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M15 2.25c0.9 0 1.8375 0.28125 2.56875 0.88125 0.6 0.525 1.03125 1.275 1.1625 2.19375 2.79375 0.80625 3.88125 4.29375 2.23125 6.6 1.5 2.08125 0.80625 5.19375-1.55625 6.35625-0.5625 1.9875-2.19375 3.3-3.91875 3.45-0.9 0.09375-1.81875-0.15-2.60625-0.75-0.3375-0.2625-0.6375-0.6-0.88125-0.99375-0.24375 0.39375-0.54375 0.73125-0.88125 0.99375-0.7875 0.6-1.70625 0.84375-2.60625 0.75-1.725-0.15-3.35625-1.4625-3.91875-3.45-2.3625-1.1625-3.05625-4.275-1.55625-6.35625-1.65-2.30625-0.5625-5.79375 2.23125-6.6 0.13125-0.91875 0.5625-1.66875 1.1625-2.19375 0.73125-0.6 1.66875-0.88125 2.56875-0.88125 0.9 0.01875 1.8375 0.31875 2.55 0.9375 0.16875 0.15 0.31875 0.3 0.45 0.46875 0.13125-0.16875 0.28125-0.31875 0.45-0.46875 0.7125-0.61875 1.65-0.91875 2.55-0.9375zM11.25 5.9625c0-0.76875-0.28125-1.29375-0.69375-1.65-0.4125-0.35625-0.975-0.5625-1.575-0.5625-0.6 0-1.1625 0.1875-1.575 0.525-0.39375 0.3375-0.675 0.8625-0.675 1.6125 0 0.4125-0.3 0.73125-0.675 0.7875-2.11875 0.31875-3.01875 3-1.63125 4.575 0.3375 0.39375 0.3375 0.975 0 1.36875-1.21875 1.36875-0.7125 3.65625 0.975 4.3875 0.2625 0.1125 0.46875 0.31875 0.5625 0.6l0.0375 0.1125 0.075 0.28125c0.4125 1.35 1.51875 2.1375 2.56875 2.23125 0.5625 0.05625 1.0875-0.075 1.5375-0.43125 0.45-0.35625 0.84375-0.9375 1.06875-1.875v-11.9625zM12.75 17.925c0.225 0.9375 0.61875 1.51875 1.06875 1.875 0.45 0.35625 0.975 0.4875 1.5375 0.43125 1.10625-0.09375 2.2875-0.99375 2.64375-2.5125l0.0375-0.1125c0.09375-0.28125 0.3-0.4875 0.5625-0.6l0.15-0.075c1.575-0.7875 2.00625-2.98125 0.825-4.3125-0.3375-0.39375-0.3375-0.975 0-1.36875l0.13125-0.15c1.2-1.59375 0.28125-4.10625-1.7625-4.425-0.375-0.05625-0.675-0.375-0.675-0.7875 0-0.76875-0.28125-1.275-0.675-1.6125-0.4125-0.3375-0.975-0.525-1.575-0.525-0.6 0-1.1625 0.20625-1.575 0.5625-0.35625 0.31875-0.61875 0.75-0.675 1.3875l-0.01875 0.2625v11.9625z" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { x: r })
  },
  AWFT(e, t, a) {
    let r = (0, a("xvF4").a)({
      name: "clock-arrow-rotate-counterclockwise-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.641235, y: 1.640625, width: 12.716797, height: 12.716797 },
        visualBounds: { x: 1.641235, y: 1.640625, width: 12.716797, height: 12.716797 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.641235, y: 1.640625, width: 12.716797, height: 12.716797 },
        center: { x: 7.999634, y: 7.999024 },
        insets: { top: 1.640625, right: 1.641968, bottom: 1.642578, left: 1.641235 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999634, y: 7.999024 }, foreground: { x: 7.999634, y: 7.999024 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8 1.6375c3.5125 0 6.3625 2.85 6.3625 6.3625 0 3.5125-2.85 6.3625-6.3625 6.3625-3.025 0-5.5625-2.125-6.2-4.95-0.0625-0.2875 0.1125-0.5625 0.4-0.625 0.275-0.0625 0.5625 0.1125 0.625 0.3875 0.5375 2.3625 2.65 4.1375 5.175 4.1375 2.925 0 5.3125-2.3875 5.3125-5.3125 0-2.9375-2.3875-5.3125-5.3125-5.3125-2.0375 0-3.8125 1.15-4.7 2.8375h1.4625c0.2875 0 0.525 0.2375 0.525 0.525 0 0.3-0.2375 0.525-0.525 0.525h-2.6c-0.2875 0-0.525-0.225-0.525-0.525v-2.9125c0-0.2875 0.2375-0.525 0.525-0.525 0.3 0 0.525 0.2375 0.525 0.525v1.3625c1.1375-1.725 3.0875-2.8625 5.3125-2.8625z" fill="currentColor"/> <path d="M8 4.2375c0.2875 0 0.525 0.2375 0.525 0.525v3.2375c0 0.1375-0.05 0.275-0.15 0.375l-1.625 1.6125c-0.2 0.2125-0.5375 0.2125-0.7375 0-0.2125-0.2-0.2125-0.5375 0-0.7375l1.4625-1.4625v-3.025c0-0.2875 0.2375-0.525 0.525-0.525z" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { Y: r })
  },
  tijx(e, t, a) {
    let r = (0, a("xvF4").a)({
      name: "document-text-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 2.474609, y: 1.807617, width: 11.050781, height: 12.383789 },
        visualBounds: { x: 2.474609, y: 1.807617, width: 11.050781, height: 12.383789 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.474609, y: 1.807617, width: 11.050781, height: 12.383789 },
        center: { x: 8, y: 7.999512 },
        insets: { top: 1.807617, right: 2.47461, bottom: 1.808594, left: 2.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 7.999512 }, foreground: { x: 8, y: 7.999512 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10 10.1375c0.2875 0 0.525 0.2375 0.525 0.525 0 0.2875-0.2375 0.525-0.525 0.525h-4c-0.2875 0-0.525-0.2375-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525h4z" fill="currentColor"/> <path d="M8.6625 7.475c0.3 0 0.525 0.2375 0.525 0.525 0 0.2875-0.225 0.525-0.525 0.525h-2.6625c-0.2875 0-0.525-0.2375-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525h2.6625z" fill="currentColor"/> <path d="M9.5 1.8125c0.675 0 1.3125 0.2625 1.7875 0.7375l1.5 1.4875c0.475 0.475 0.7375 1.125 0.7375 1.7875v5.8375c0 1.4-1.125 2.525-2.525 2.525h-6c-1.4 0-2.525-1.125-2.525-2.525v-7.325c0-1.4 1.125-2.525 2.525-2.525h4.5zM5 2.8625c-0.8125 0-1.475 0.65-1.475 1.475v7.325c0 0.8125 0.6625 1.475 1.475 1.475h6c0.8125 0 1.475-0.6625 1.475-1.475v-4.8h-1.8125c-1.025 0-1.85-0.8375-1.85-1.8625v-2.1375h-3.8125zM9.8625 5c0 0.45 0.3625 0.8125 0.8 0.8125h1.8125c-0.0125-0.3875-0.1625-0.75-0.4375-1.025l-1.4875-1.5c-0.1875-0.1875-0.4375-0.325-0.6875-0.3875v2.1z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { a: r })
  },
  FAPe(e, t, a) {
    let r = (0, a("xvF4").a)({
      name: "plugin-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 2.574219, y: 2.304688, width: 19.347351, height: 19.389648 },
        visualBounds: { x: 2.574219, y: 2.304688, width: 19.347351, height: 19.389648 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.574219, y: 2.304688, width: 19.347351, height: 19.389648 },
        center: { x: 12.247895, y: 11.999512 },
        insets: { top: 2.304688, right: 2.07843, bottom: 2.305664, left: 2.574219 },
        anchors: {
          frame: { x: 12, y: 12 },
          ink: { x: 12.247895, y: 11.999512 },
          foreground: { x: 12.247895, y: 11.999512 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.61875 2.30625c6.225 0 9.3 4.575 9.3 8.71875 0 1.7625-0.73125 3.54375-2.025 4.575-0.69375 0.54375-1.51875 0.8625-2.4 0.8625-0.7875 0-1.6125-0.24375-2.4375-0.75-0.80625 0.6375-1.78125 1.0875-2.83125 1.0875-0.975 0-1.9125-0.39375-2.7-1.2l-0.01875-0.01875-0.525-0.5625c-0.31875-0.31875-0.69375-0.73125-1.0125-1.06875-0.1875-0.1875-0.28125-0.43125-0.28125-0.69375 0-0.2625 0.09375-0.525 0.3-0.7125l0.3-0.28125-1.18125-1.2c-0.13125-0.15-0.20625-0.3375-0.20625-0.525 0-0.4125 0.3375-0.75 0.75-0.75 0.1875 0 0.39375 0.075 0.54375 0.225l1.1625 1.2 2.23125-2.1375-1.18125-1.2c-0.13125-0.15-0.20625-0.3375-0.20625-0.525 0-0.4125 0.3375-0.75 0.75-0.75 0.1875 0 0.39375 0.075 0.54375 0.225l1.1625 1.21875c0.31875-0.3 0.525-0.5625 0.99375-0.5625 0.2625 0 0.525 0.09375 0.73125 0.3l1.55625 1.65c0.76875 0.76875 1.125 1.66875 1.125 2.60625 0 0.9375-0.375 1.81875-0.91875 2.55 0.50625 0.2625 0.95625 0.375 1.35 0.375 0.54375 0 1.05-0.20625 1.4625-0.54375 0.88125-0.69375 1.4625-2.00625 1.4625-3.39375 0-3.4125-2.5125-7.21875-7.8-7.21875-4.40625 0-8.23125 3.375-8.53125 7.63125 0 0.20625-0.01875 0.4125-0.01875 0.6375 0 4.4625 3.3 8.11875 8.175 8.11875 1.95 0 3.8625-0.4875 5.2125-1.51875 0.13125-0.1125 0.3-0.15 0.45-0.15 0.4125 0 0.75 0.31875 0.75 0.73125 0 0.225-0.09375 0.45-0.28125 0.6-1.6875 1.3125-3.975 1.8375-6.13125 1.8375-5.775 0-9.675-4.3875-9.675-9.61875 0-0.24375 0.01875-0.50625 0.0375-0.75 0.35625-5.1 4.875-9.01875 10.0125-9.01875zM9.39375 13.275l1.18125 1.2375 0.0375 0.05625c0.50625 0.525 1.05 0.73125 1.6125 0.73125 0.075 0 0.13125 0 0.1875 0 0.6375-0.05625 1.35-0.39375 2.00625-1.03125 0.6-0.58125 1.14375-1.36875 1.14375-2.23125 0-0.525-0.20625-1.05-0.69375-1.575l-0.01875 0-1.21875-1.275-4.2375 4.0875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { k: r })
  },
}
//# sourceMappingURL=216699.c33fab2b47.js.map
