export const __rspack_esm_ids = [610328]
export const __webpack_modules__ = {
  X0zP(e, t, a) {
    var s = a("alUj")
    ;(a("AApV"),
      (t.A = (e) =>
        (0, s.jsx)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, s.jsx)("path", {
            d: "M9.33496 16.5V10.665H3.5C3.13273 10.665 2.83496 10.3673 2.83496 10C2.83496 9.63273 3.13273 9.33496 3.5 9.33496H9.33496V3.5C9.33496 3.13273 9.63273 2.83496 10 2.83496C10.3673 2.83496 10.665 3.13273 10.665 3.5V9.33496H16.5L16.6338 9.34863C16.9369 9.41057 17.165 9.67857 17.165 10C17.165 10.3214 16.9369 10.5894 16.6338 10.6514L16.5 10.665H10.665V16.5C10.665 16.8673 10.3673 17.165 10 17.165C9.63273 17.165 9.33496 16.8673 9.33496 16.5Z",
            fill: "currentColor",
          }),
        })))
  },
  GKsW(e, t, a) {
    let s
    var n = a("aPIw"),
      i = a("WSqI"),
      l = a("niyd"),
      o = a("AApV"),
      r = a("GaA7")
    let c = new Map()
    function d() {
      return Symbol()
    }
    function u() {
      let e = { stack: [], error: void 0, hasError: !1 }
      try {
        let t = Array.from(c.values()).findLast((e) => null != e)
        if (t === s?.entry) return
        if (((0, n._)(e, r.appServices?.windowTitle?.setTitle(t?.nativeTitle ?? null), !1), null == t)) {
          ;(s && document.title === s.value && g(s.fallback), (s = void 0))
          return
        }
        let a = s?.fallback ?? document.title
        ;(g(t.title), (s = { entry: t, value: document.title, fallback: a }))
      } catch (t) {
        ;((e.error = t), (e.hasError = !0))
      } finally {
        ;(0, i._)(e)
      }
    }
    function g(e) {
      let t = document.head.querySelector("title")?.firstChild
      t instanceof Text && null == t.nextSibling ? (t.data = e) : (document.title = e)
    }
    a.d(
      t,
      {},
      {
        Q: function (e) {
          let t,
            a,
            s,
            n,
            i = (0, l.c)(8),
            { title: r, nativeTitle: g } = e,
            m = void 0 === g ? r : g,
            [p] = (0, o.useState)(d)
          return (
            i[0] !== m || i[1] !== p || i[2] !== r
              ? ((t = () => {
                  ;(c.set(p, null == r ? null : { title: r, nativeTitle: m ?? null }), u())
                }),
                (a = [p, r, m]),
                (i[0] = m),
                (i[1] = p),
                (i[2] = r),
                (i[3] = t),
                (i[4] = a))
              : ((t = i[3]), (a = i[4])),
            (0, o.useEffect)(t, a),
            i[5] !== p
              ? ((s = () => () => {
                  ;(c.delete(p), u())
                }),
                (n = [p]),
                (i[5] = p),
                (i[6] = s),
                (i[7] = n))
              : ((s = i[6]), (n = i[7])),
            (0, o.useEffect)(s, n),
            null
          )
        },
      },
    )
  },
  XrEu(e, t, a) {
    let s = (0, a("H5Qk").zR)({ id: "chatgpt.giftCards.purchase.label", defaultMessage: "Buy a gift card" })
    a.d(t, {}, { w: s })
  },
  ncJQ(e, t, a) {
    var s = a("zoXj"),
      n = a("fo2r"),
      i = a("SPnB"),
      l = a("tvcH"),
      o = a("Kwur"),
      r = a("g2p6"),
      c = a("OWtl"),
      d = a("jBHQ"),
      u = a("FBm3")
    let g = (0, n.vU)(c.u, ({ accountId: e, userId: t, refreshOnExpiry: a }) => ({
        ...(function (e, t, a = !0) {
          return (0, s.j)({
            queryKey: ["change-email-eligibility", e, t],
            queryFn: ({ signal: a }) =>
              o.Request.safeGet("/accounts/change_email/eligibility", { ...(0, u.cQ)(t ?? "", e), signal: a }),
            enabled: a && null != e && null != t,
            staleTime: 3e5,
          })
        })(t, e),
        refetchOnMount: !0,
        refetchInterval:
          !!a &&
          (({ state: e }) => {
            let t = e.dataUpdatedAt + 3e5 - Date.now()
            return t > 0 ? t : 3e5
          }),
      })),
      m = (0, n.un)(c.u, ({ get: e }) => {
        let t = e(r.Sk),
          a = e(i.PO)
        return null == t || null == a.userId || a.authLoading || a.authenticatedAccountId !== t
          ? null
          : { accountId: t, userId: a.userId, requestUserId: a.authenticatedUserId ?? null, authEmail: a.email ?? null }
      }),
      p = (0, n.un)(c.u, ({ get: e }) => {
        let t = e(m)
        null != t && !t.authEmail && e(d.P, "3325635058") && e(l.km, { accountId: t.accountId, userId: t.userId })
      }),
      h = (0, n.i1)(
        c.u,
        (
          { accountId: e, userId: t, requestUserId: a, authEmail: s, search: n = !1, refreshOnExpiry: i = n },
          { get: o },
        ) => {
          let r = { accountId: e, userId: t },
            c = n ? o(l.km, r, { enabled: !1 }) : o(l.km, r),
            d = c.data,
            u = d?.email ?? s,
            m = c.isSuccess && !u,
            p =
              !n || (m && null != a)
                ? o(
                    g,
                    { accountId: e, userId: a, refreshOnExpiry: i && m },
                    { enabled: null != d && null != a && null != e },
                  )
                : void 0
          return {
            user: d,
            email: u,
            eligibility: p?.data,
            canAdd: m && p?.isSuccess === !0 && !p.isStale && !p.isFetching && !0 === p.data.eligible,
          }
        },
      )
    a.d(t, {}, { DM: h, o6: p, wJ: m })
  },
  FBm3(e, t, a) {
    a("QdUF")
    var s = a("Kwur"),
      n = a("rvFo")
    let i = new (a("kK7d").lw)({ getAdditionalHeaders: s.Zj })
    function l(e, t) {
      return e.trim() && t?.trim() ? { accountId: e, userId: t } : void 0
    }
    function o(e, t) {
      let a = l(e, t)
      if (null == a) throw Error("Security settings requests require an authenticated account and user.")
      return { additionalHeaders: { "ChatGPT-Account-ID": e }, expectedIdentity: a }
    }
    function r(e, t) {
      return ["chatgpt-security", e, "sessions", t]
    }
    a.d(
      t,
      {},
      {
        IN: i,
        Ii: function (e) {
          return "codex_generated_site" !== e.client_app_type
        },
        Xh: r,
        cQ: o,
        dI: function (e, { includeTrustedDevices: t = !1, requestUserId: a } = {}) {
          let s = { "ChatGPT-Account-ID": e },
            c = l(e, a)
          return {
            addPassword: {
              queryKey: ["chatgpt-security", e, "add-password-eligibility"],
              queryFn: ({ signal: e }) =>
                i.safeGet("/accounts/add_password/eligibility", { additionalHeaders: s, signal: e }),
              staleTime: n.D.ONE_MINUTE,
              retry: !1,
            },
            changePassword: {
              queryKey: ["chatgpt-security", e, "change-password-eligibility"],
              queryFn: ({ signal: e }) =>
                i.safeGet("/accounts/change_password/eligibility", { additionalHeaders: s, signal: e }),
              staleTime: n.D.ONE_MINUTE,
              retry: !1,
            },
            mfa: {
              queryKey: ["chatgpt-security", e, "mfa"],
              queryFn: ({ signal: e }) => i.safeGet("/accounts/mfa_info", { additionalHeaders: s, signal: e }),
              staleTime: n.D.ONE_MINUTE,
              retry: !1,
            },
            sessions: {
              queryKey: [...r(e, c?.userId ?? null), { includeTrustedDevices: t }],
              enabled: null != c,
              queryFn: ({ signal: s }) =>
                i.safeGet("/accounts/sessions", {
                  ...o(e, a),
                  parameters: { query: { include_trusted_devices: t || void 0 } },
                  signal: s,
                }),
              staleTime: n.D.ONE_MINUTE,
              retry: !1,
            },
            linkedApps: {
              queryKey: ["chatgpt-security", e, "linked-apps", c?.userId ?? null],
              enabled: null != c,
              queryFn: ({ signal: t }) => i.safeGet("/client_applications", { ...o(e, a), signal: t }),
              staleTime: n.D.ONE_MINUTE,
              retry: !1,
            },
            cyber: {
              queryKey: ["chatgpt-security", e, "cyber"],
              queryFn: ({ signal: e }) => i.safeGet("/cyber_verification/status", { additionalHeaders: s, signal: e }),
              staleTime: n.D.ONE_MINUTE,
              retry: !1,
            },
            protection: {
              queryKey: ["chatgpt-security", e, "protection"],
              queryFn: ({ signal: e }) =>
                i.safeGet("/accounts/security_settings/info", { additionalHeaders: s, signal: e }),
              staleTime: n.D.ONE_MINUTE,
              refetchOnWindowFocus: "always",
              retry: !1,
            },
          }
        },
        om: function (e, t, a) {
          return ["chatgpt-security", e, "linked-app-permissions", t, a]
        },
      },
    )
  },
  ZL1D(e, t, a) {
    var s = a("mBJV"),
      n = a("ASxG"),
      i = a("yGJW")
    s.crf.CHATGPT_SECURITY_RECOMMENDATION_SURFACE_SECURITY_SETTINGS
    let l = n.Ikc({
        recommendationId: n.k5n(["add_passkey", "add_sms_backup", "add_email", "review_sessions"]),
        decisionId: n.YjP().optional(),
        policyVersion: n.YjP().optional(),
        presentationId: n.uRe(),
        actionAttemptId: n.uRe(),
        position: n.aig().int().positive(),
        surface: n.k5n(s.crf),
      }),
      o = {
        add_passkey: "CHATGPT_SECURITY_RECOMMENDATION_TYPE_ADD_PASSKEY",
        add_sms_backup: "CHATGPT_SECURITY_RECOMMENDATION_TYPE_ADD_SMS_BACKUP",
        add_email: "CHATGPT_SECURITY_RECOMMENDATION_TYPE_ADD_EMAIL",
        review_sessions: "CHATGPT_SECURITY_RECOMMENDATION_TYPE_REVIEW_SESSIONS",
      }
    a.d(
      t,
      {},
      {
        Ce: l,
        fY: function (e, t, a) {
          if (t && a)
            try {
              ;(0, i.yy)(e, s.vKV, {
                stage: "CHATGPT_SECURITY_RECOMMENDATION_STAGE_ACTION_STARTED",
                actionAttemptId: t,
                mfaRequestId: a,
              })
            } catch {}
        },
        gM: function (e, t) {
          if (t) {
            var a = t.actionAttemptId
            try {
              ;(0, i.yy)(e, s.vKV, {
                decisionId: t.decisionId,
                policyVersion: t.policyVersion,
                presentationId: t.presentationId,
                actionAttemptId: a,
                recommendationType: o[t.recommendationId],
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
  IXY8(e, t, a) {
    var s = a("alUj"),
      n = a("niyd"),
      i = a("JyQW"),
      l = a("TDVu"),
      o = a("AApV"),
      r = a("VsZQ"),
      c = a("Uokk"),
      d = a("ygO2"),
      u = a("MrQ5"),
      g = a("bVeK"),
      m = a("XLec"),
      p = a("KxVC"),
      h = a("kfGJ"),
      f = a("QyE3")
    function y() {
      let e,
        t = (0, n.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("span", {
              "aria-hidden": !0,
              className: "block size-2 shrink-0 rounded-full bg-green-500",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    a.d(
      t,
      {},
      {
        r: function (e) {
          let t,
            a,
            _,
            b,
            v,
            w,
            k,
            x,
            C,
            I = (0, n.c)(36),
            {
              connectedRemoteConnections: M,
              disabled: j,
              includeLocalHost: A,
              onSelectHost: R,
              selectedHostId: z,
              align: S,
              contentWidth: T,
              localIcon: L,
              localLabel: E,
              showConnectedIndicator: N,
              triggerVariant: P,
            } = e,
            O = void 0 !== j && j,
            D = void 0 === A || A,
            H = void 0 === L ? m.A : L,
            U = void 0 !== N && N,
            G = void 0 === P ? "selected-host" : P,
            F = (0, r.A)(),
            [V, Q] = (0, o.useState)(!1)
          I[0] !== M || I[1] !== z
            ? ((t = M.find((e) => e.hostId === z) ?? null), (I[0] = M), (I[1] = z), (I[2] = t))
            : (t = I[2])
          let B = t
          I[3] !== F || I[4] !== E
            ? ((a = E ?? F.formatMessage({ id: "settings.hostDropdown.local", defaultMessage: "Local" })),
              (I[3] = F),
              (I[4] = E),
              (I[5] = a))
            : (a = I[5])
          let Y = a,
            q = B?.displayName ?? Y
          ;(I[6] !== D || I[7] !== Y
            ? ((_ = D ? [{ hostId: h.fI, displayName: Y }] : []), (I[6] = D), (I[7] = Y), (I[8] = _))
            : (_ = I[8]),
            I[9] !== M || I[10] !== _ ? ((b = [..._, ...M]), (I[9] = M), (I[10] = _), (I[11] = b)) : (b = I[11]))
          let K = b
          I[12] !== F
            ? ((v = F.formatMessage({ id: "settings.hostDropdown.filter", defaultMessage: "Filter settings by host" })),
              (I[12] = F),
              (I[13] = v))
            : (v = I[13])
          let Z = v
          I[14] !== H ||
          I[15] !== O ||
          I[16] !== Z ||
          I[17] !== V ||
          I[18] !== q ||
          I[19] !== B ||
          I[20] !== U ||
          I[21] !== G
            ? ((w =
                "filter" === G
                  ? (0, s.jsx)(i.m, {
                      content: Z,
                      disabled: O || V,
                      children: (0, s.jsx)(d.$, {
                        className: "sidebar-icon-button sidebar-hover-icon-button-tint",
                        "aria-label": Z,
                        color: "ghostMuted",
                        disabled: O,
                        size: "compact",
                        uniform: !0,
                        children: (0, s.jsx)(g.uG0, {}),
                      }),
                    })
                  : (0, s.jsxs)(f.vg, {
                      disabled: O,
                      chevronClassName: O ? "hidden" : void 0,
                      children: [
                        null != B
                          ? (0, s.jsx)(p.z, { className: "icon-xs shrink-0", hostId: B.hostId })
                          : (0, s.jsx)(H, { className: "icon-xs shrink-0 text-default" }),
                        (0, s.jsx)("span", { className: "truncate text-start text-default", children: q }),
                        null != B && U ? (0, s.jsx)(y, {}) : null,
                      ],
                    })),
              (I[14] = H),
              (I[15] = O),
              (I[16] = Z),
              (I[17] = V),
              (I[18] = q),
              (I[19] = B),
              (I[20] = U),
              (I[21] = G),
              (I[22] = w))
            : (w = I[22])
          let W = w
          if (O) return W
          let $ = S ?? "end",
            J = T ?? "menuWide"
          return (
            I[23] === Symbol.for("react.memo_cache_sentinel")
              ? ((k = (0, s.jsx)(u.ms.Title, {
                  children: (0, s.jsx)(c.A, { id: "settings.hostDropdown.title", defaultMessage: "Host" }),
                })),
                (I[23] = k))
              : (k = I[23]),
            I[24] !== H || I[25] !== K || I[26] !== R || I[27] !== z || I[28] !== U
              ? ((x = (0, s.jsx)(u.ms.Section, {
                  className: "max-h-40 overflow-y-auto",
                  children: K.map((e) =>
                    (0, s.jsx)(
                      u.ms.Item,
                      {
                        rightIconAsset: e.hostId === z ? l.G : void 0,
                        onSelect: () => {
                          R(e.hostId)
                        },
                        children: (0, s.jsxs)("span", {
                          className: "flex min-w-0 items-center gap-2",
                          children: [
                            e.hostId === h.fI
                              ? (0, s.jsx)(H, { className: "icon-xs shrink-0" })
                              : (0, s.jsx)(p.z, { className: "icon-xs shrink-0", hostId: e.hostId }),
                            (0, s.jsx)("span", { className: "truncate", children: e.displayName }),
                            e.hostId !== h.fI && U ? (0, s.jsx)(y, {}) : null,
                          ],
                        }),
                      },
                      e.hostId,
                    ),
                  ),
                })),
                (I[24] = H),
                (I[25] = K),
                (I[26] = R),
                (I[27] = z),
                (I[28] = U),
                (I[29] = x))
              : (x = I[29]),
            I[30] !== V || I[31] !== $ || I[32] !== J || I[33] !== x || I[34] !== W
              ? ((C = (0, s.jsxs)(u.Ab, {
                  open: V,
                  onOpenChange: Q,
                  align: $,
                  contentWidth: J,
                  triggerButton: W,
                  children: [k, x],
                })),
                (I[30] = V),
                (I[31] = $),
                (I[32] = J),
                (I[33] = x),
                (I[34] = W),
                (I[35] = C))
              : (C = I[35]),
            C
          )
        },
      },
    )
  },
  E0CP(e, t, a) {
    a.d(t, { SettingsLayout: () => tm })
    var s = a("alUj"),
      n = a("niyd"),
      i = a("iRMi"),
      l = a("fo2r"),
      o = a("meUz"),
      r = a("AApV"),
      c = a("VsZQ"),
      d = a("To5n"),
      u = a("gbrq"),
      g = a("h6fL"),
      m = a("CyfE"),
      p = a("q3HK"),
      h = a("Ot7V"),
      f = a("GKsW"),
      y = a("rw8f"),
      _ = a("zQeP"),
      b = a("QIEU"),
      v = (e) =>
        (0, s.jsxs)("svg", {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, s.jsx)("path", {
              d: "M10.0008 11.2038C10.2946 11.2038 10.5328 11.442 10.5328 11.7358C10.5328 12.0297 10.2946 12.2679 10.0008 12.2679H6.00078C5.70697 12.2679 5.46875 12.0297 5.46875 11.7358C5.46875 11.442 5.70697 11.2038 6.00078 11.2038H10.0008Z",
              fill: "currentColor",
            }),
            (0, s.jsx)("path", {
              d: "M12.0008 7.46787C12.2946 7.46787 12.5328 7.70609 12.5328 7.9999C12.5328 8.29372 12.2946 8.53193 12.0008 8.53193H4.00078C3.70697 8.53193 3.46875 8.29372 3.46875 7.9999C3.46875 7.70609 3.70697 7.46787 4.00078 7.46787H12.0008Z",
              fill: "currentColor",
            }),
            (0, s.jsx)("path", {
              d: "M14.0008 3.73193C14.2946 3.73193 14.5328 3.97015 14.5328 4.26396C14.5328 4.55778 14.2946 4.796 14.0008 4.796H2.00078C1.70697 4.796 1.46875 4.55778 1.46875 4.26396C1.46875 3.97015 1.70697 3.73193 2.00078 3.73193H14.0008Z",
              fill: "currentColor",
            }),
          ],
        }),
      w = a("nlNF"),
      k = a("yGJW"),
      x = a("OWtl"),
      C = a("kfGJ"),
      I = a("d1ji"),
      M = a("v2mk"),
      j = a("GPpd"),
      A = a("rZ3C"),
      R = a("fnPc"),
      z = a("IXY8"),
      S = a("Puxv"),
      T = a("TL68"),
      L = a("JyQW"),
      E = a("ZF9s"),
      N = a("iAmw")
    let P = (0, a("xvF4").a)({
      name: "gift-card-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.834961, y: 1.441406, width: 16.330078, height: 16.720703 },
        visualBounds: { x: 1.834961, y: 1.441406, width: 16.330078, height: 16.720703 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.834961, y: 1.441406, width: 16.330078, height: 16.720703 },
        center: { x: 10, y: 9.801758 },
        insets: { top: 1.441406, right: 1.834961, bottom: 1.837891, left: 1.834961 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 9.801758 }, foreground: { x: 10, y: 9.801758 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.9375 1.4375c1.51563 0 2.53125 1.15625 2.53125 2.53125 0 0.40625-0.07812 0.82813-0.26562 1.20313 0.82812 0.04687 1.54687 0.32812 2.09375 0.875 0.57812 0.57812 0.875 1.375 0.875 2.28125v6.67187c0 0.90625-0.29688 1.70313-0.875 2.28125-0.59375 0.57813-1.39063 0.875-2.29688 0.875h-10c-0.90625 0-1.70312-0.29687-2.29687-0.875-0.57813-0.57812-0.875-1.375-0.875-2.28125v-6.67187c0-0.90625 0.29687-1.70313 0.875-2.28125 0.54687-0.54688 1.28125-0.84375 2.125-0.875-0.1875-0.375-0.26563-0.79688-0.26563-1.20313 0-1.375 1.03125-2.53125 2.53125-2.53125 1.10938 0 1.84375 0.73438 2.21875 1.375l0.70313 1.20313 0.70312-1.20313c0.375-0.64062 1.10938-1.375 2.21875-1.375zM3.17188 15c0 0.60938 0.1875 1.0625 0.48437 1.34375 0.28125 0.29688 0.73438 0.48438 1.34375 0.48438h10c0.60938 0 1.0625-0.1875 1.34375-0.48438 0.29688-0.28125 0.48438-0.73437 0.48438-1.34375v-0.875h-13.65625v0.875zM5 6.5c-0.60937 0-1.0625 0.1875-1.34375 0.48438-0.29687 0.28125-0.48437 0.73437-0.48437 1.34375v4.46875h13.65625v-4.46875c0-0.60938-0.1875-1.0625-0.48438-1.34375-0.28125-0.29688-0.73437-0.48438-1.34375-0.48438h-2.01562c-0.01563 0-0.03125 0-0.04688 0 0 0 0 0-0.01562 0h-1.46875l0.89062 1.53125c0.1875 0.3125 0.07813 0.71875-0.23437 0.90625-0.32813 0.1875-0.73438 0.07813-0.92188-0.23437l-1.17187-2.03125-1.17188 2.03125c-0.1875 0.3125-0.59375 0.42187-0.90625 0.23437-0.32812-0.1875-0.4375-0.59375-0.25-0.90625l0.89063-1.53125h-1.46875c0 0-0.01563 0-0.01563 0-0.01562 0-0.03125 0-0.04687 0h-2.04688zM12.9375 2.76563c-0.46875 0-0.82812 0.3125-1.0625 0.70312l0 0-0.98437 1.70313h2.10937c0.4375-0.01563 0.70313-0.17188 0.85938-0.32813 0.17187-0.1875 0.28125-0.48437 0.28125-0.875 0-0.6875-0.46875-1.20312-1.20313-1.20312zM7.09375 2.76563c-0.73437 0-1.20312 0.51562-1.20312 1.20312 0 0.39063 0.10937 0.6875 0.28125 0.875 0.15625 0.15625 0.42187 0.3125 0.875 0.32813h2.09375l-0.98438-1.70313 0 0c-0.21875-0.39062-0.59375-0.70312-1.0625-0.70312z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var O = a("Qj3r"),
      D = a("on57"),
      H = a("pkoC"),
      U = a.n(H),
      G = a("K4DG"),
      F = a.n(G),
      V = a("i5ac"),
      Q = a.n(V),
      B = a("H5Qk"),
      Y = a("Uokk"),
      q = a("JIuM"),
      K = a("tvcH"),
      Z = a("OAko"),
      W = a("RRpo"),
      $ = a("iiZm"),
      J = a("LhhH"),
      X = a("ygO2"),
      ee = a("aQvR"),
      et = a("HOLv"),
      ea = a("bVeK"),
      es = a("okCa"),
      en = a("zWqe"),
      ei = a("UxN3"),
      el = a("XrEu"),
      eo = a("wwME"),
      er = (e) =>
        (0, s.jsxs)("svg", {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, s.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M8.23047 10.3784C8.63379 9.96115 9.29028 9.91144 9.75195 10.2632L9.84766 10.3442L12.0068 12.3892L14.2158 10.3403C14.6895 9.90076 15.4237 9.94155 15.8477 10.4077L15.9287 10.5063L17.0166 12.0034L18.2148 10.7671C18.8427 10.1184 19.9888 10.4082 20.1631 11.3511C20.316 12.1792 20.4004 13.0335 20.4004 13.8999C20.4003 18.4853 17.1234 22.3999 12 22.3999C6.87665 22.3999 3.59966 18.4853 3.59961 13.8999C3.59961 13.0365 3.68311 12.1853 3.83496 11.3599L3.87891 11.189C4.13495 10.4302 5.07307 10.1966 5.67188 10.6743L5.79492 10.7876L6.94922 12.0161L8.14844 10.4741L8.23047 10.3784ZM7.90527 13.7212C7.472 14.2789 6.64295 14.3177 6.15918 13.8032L5.43457 13.0327C5.41347 13.3205 5.40039 13.6097 5.40039 13.8999C5.40044 17.5933 7.9699 20.6001 12 20.6001C16.0301 20.6001 18.5996 17.5933 18.5996 13.8999C18.5996 13.5975 18.5844 13.2963 18.5615 12.9966L17.7734 13.812C17.2768 14.3252 16.4368 14.2664 16.0166 13.689L14.9033 12.1577L12.7842 14.1245C12.3397 14.537 11.6511 14.5328 11.2109 14.1157L9.12891 12.1431L7.90527 13.7212Z",
              fill: "currentColor",
            }),
            (0, s.jsx)("path", {
              d: "M4.62012 4.01807C4.96189 3.65742 5.53174 3.64225 5.89258 3.98389L8.63574 6.58154C8.99662 6.92326 9.01252 7.49307 8.6709 7.854C8.32913 8.21481 7.75932 8.2299 7.39844 7.88818L4.6543 5.29053C4.29371 4.94878 4.27858 4.3789 4.62012 4.01807Z",
              fill: "currentColor",
            }),
            (0, s.jsx)("path", {
              d: "M18.1895 3.98389C18.5503 3.64221 19.1201 3.6574 19.4619 4.01807C19.8035 4.3789 19.7884 4.94876 19.4277 5.29053L16.6836 7.88818C16.3227 8.22977 15.7528 8.21481 15.4111 7.854C15.0696 7.49313 15.0856 6.92327 15.4463 6.58154L18.1895 3.98389Z",
              fill: "currentColor",
            }),
            (0, s.jsx)("path", {
              d: "M12.041 1.21045C12.5381 1.21045 12.9414 1.61378 12.9414 2.11084V5.53076C12.9412 6.02768 12.538 6.43018 12.041 6.43018C11.5441 6.43011 11.1408 6.02764 11.1406 5.53076V2.11084C11.1406 1.61382 11.544 1.21052 12.041 1.21045Z",
              fill: "currentColor",
            }),
          ],
        }),
      ec = a("tO3J"),
      ed = a("Wv1R"),
      eu = a("IPsH"),
      eg = a("khOd"),
      em = a("jc85"),
      ep = a("sGhZ"),
      eh = a("hZax"),
      ef = a("tiZJ"),
      ey = a("MxaY"),
      e_ = a("X6Vn"),
      eb = a("RNul"),
      ev = a("X0zP"),
      ew = a("qaaZ"),
      ek = a("nmAb"),
      ex = a("oyQi"),
      eC = a("rYAI"),
      eI = a("hTIG"),
      eM = a("nvO1")
    function ej(e) {
      let t,
        a,
        i,
        o,
        u,
        m,
        p,
        h,
        f,
        y,
        _,
        b,
        v,
        w,
        k,
        C = (0, n.c)(57),
        { activeItemRef: I, hideTitle: M, onSelectTeam: j } = e,
        A = void 0 !== M && M,
        R = (0, l.gh)(x.u),
        z = (0, d.Zp)(),
        S = null != (0, d.RQ)("/settings/teams"),
        [T, E] = (0, r.useState)(null),
        N = (0, c.A)(),
        { accountId: P } = (0, g.As)(),
        O = (0, d.RQ)("/settings/teams/:teamId")?.params.teamId ?? null,
        { data: D, error: H, isFetching: U, refetch: G } = (0, l._U)(eM.IB, P ?? ""),
        F = (0, l._U)(eC.j, P ?? "")
      if (null == P || (0, eM.JD)(H)) return null
      C[0] !== P || C[1] !== T || C[2] !== O || C[3] !== D
        ? ((t = T === P ? D : D?.filter((e, t) => t < 3 || e.id === O)),
          (C[0] = P),
          (C[1] = T),
          (C[2] = O),
          (C[3] = D),
          (C[4] = t))
        : (t = C[4])
      let V = t
      ;(D && V && D.length - V.length == 1 && (V = D),
        C[5] !== P || C[6] !== j || C[7] !== R
          ? ((a = () => {
              null == R.get(eC.j, P) &&
                (0, e_.qf)(R, eI.c6, {
                  accountId: P,
                  team: null,
                  onSaved: (e) => j(e.id, "shared", () => (0, ek.j)(R, e)),
                })
            }),
            (C[5] = P),
            (C[6] = j),
            (C[7] = R),
            (C[8] = a))
          : (a = C[8]))
      let Q = a
      C[9] !== F ? ((i = null == F ? void 0 : (0, s.jsx)(Y.A, { ...ew.x[F] })), (C[9] = F), (C[10] = i)) : (i = C[10])
      let B = i
      ;(C[11] !== A ? ((o = A ? null : (0, s.jsx)(Y.A, { ...ew.T.title })), (C[11] = A), (C[12] = o)) : (o = C[12]),
        C[13] !== Q || C[14] !== B || C[15] !== N || C[16] !== F || C[17] !== D
          ? ((u =
              null != D && D.length > 0
                ? (0, s.jsx)(L.m, {
                    content: B,
                    children: (0, s.jsx)(X.$, {
                      "aria-disabled": null != F,
                      "aria-label": N.formatMessage({
                        id: "settings.teams.nav.createLabel",
                        defaultMessage: "Create team",
                      }),
                      color: "ghostSecondary",
                      onClick: Q,
                      size: "icon",
                      children: (0, s.jsx)(ev.A, {}),
                    }),
                  })
                : void 0),
            (C[13] = Q),
            (C[14] = B),
            (C[15] = N),
            (C[16] = F),
            (C[17] = D),
            (C[18] = u))
          : (u = C[18]))
      let q = S ? I : void 0
      return (
        C[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = { assets: { 16: ef.r, 20: ey.w } }), (C[19] = m))
          : (m = C[19]),
        C[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, s.jsx)(Y.A, { ...ew.T.home })), (C[20] = p))
          : (p = C[20]),
        C[21] !== z ? ((h = () => void z("/settings/teams")), (C[21] = z), (C[22] = h)) : (h = C[22]),
        C[23] !== S || C[24] !== h || C[25] !== q
          ? ((f = (0, s.jsx)(ep.jl, {
              ref: q,
              "data-settings-panel-slug": "teams",
              iconAssetSource: m,
              isActive: S,
              label: p,
              onClick: h,
              weightClassName: "font-normal",
            })),
            (C[23] = S),
            (C[24] = h),
            (C[25] = q),
            (C[26] = f))
          : (f = C[26]),
        C[27] !== H || C[28] !== U || C[29] !== G || C[30] !== D
          ? ((y =
              null != D || U || null == H
                ? null
                : (0, s.jsxs)("div", {
                    className: "flex items-center gap-2 p-2 text-sm text-secondary select-none",
                    role: "alert",
                    children: [
                      (0, s.jsx)(Y.A, {
                        id: "settings.teams.nav.loadError",
                        defaultMessage: "Couldn\u2019t load teams",
                      }),
                      (0, s.jsx)(X.$, {
                        className: "shrink-0",
                        color: "ghost",
                        onClick: () => void G(),
                        size: "toolbar",
                        children: (0, s.jsx)(Y.A, { ...ew.T.retry }),
                      }),
                    ],
                  })),
            (C[27] = H),
            (C[28] = U),
            (C[29] = G),
            (C[30] = D),
            (C[31] = y))
          : (y = C[31]),
        C[32] !== I || C[33] !== j || C[34] !== O || C[35] !== V
          ? ((_ = V?.map((e) =>
              (0, s.jsx)(
                ep.jl,
                {
                  ref: e.id === O ? I : void 0,
                  "data-settings-panel-slug": "teams",
                  icon: (0, s.jsx)(ex.n, { avatar: e.avatar, size: "sidebar" }),
                  isActive: O === e.id,
                  label: e.name,
                  onClick: () => j(e.id, "activity"),
                  weightClassName: "font-normal",
                },
                e.id,
              ),
            )),
            (C[32] = I),
            (C[33] = j),
            (C[34] = O),
            (C[35] = V),
            (C[36] = _))
          : (_ = C[36]),
        C[37] !== U
          ? ((b = U
              ? (0, s.jsx)("div", {
                  role: "status",
                  children: (0, s.jsx)(ep.jl, {
                    interactive: !1,
                    icon: (0, s.jsx)(eb.y, { as: "span", className: "icon-leading text-secondary" }),
                    label: (0, s.jsx)("span", {
                      className: "text-secondary select-none",
                      children: (0, s.jsx)(Y.A, { ...ew.T.finding }),
                    }),
                    weightClassName: "font-normal",
                  }),
                })
              : null),
            (C[37] = U),
            (C[38] = b))
          : (b = C[38]),
        C[39] !== P || C[40] !== D?.length || C[41] !== V?.length
          ? ((v =
              V?.length !== D?.length
                ? (0, s.jsx)(ep.jl, {
                    "aria-expanded": !1,
                    excludeFromNavigation: !0,
                    label: (0, s.jsx)(Y.A, { ...ew.T.showMore }),
                    onClick: () => E(P),
                    weightClassName: "font-normal",
                  })
                : null),
            (C[39] = P),
            (C[40] = D?.length),
            (C[41] = V?.length),
            (C[42] = v))
          : (v = C[42]),
        C[43] !== Q || C[44] !== B || C[45] !== F || C[46] !== D?.length
          ? ((w =
              D?.length === 0
                ? (0, s.jsx)(L.m, {
                    content: B,
                    children: (0, s.jsx)(ep.jl, {
                      excludeFromNavigation: !0,
                      "aria-haspopup": "dialog",
                      "aria-disabled": null != F,
                      icon: ev.A,
                      label: (0, s.jsx)(Y.A, {
                        id: "settings.teams.nav.empty",
                        defaultMessage: "Create your first team",
                      }),
                      onClick: Q,
                      weightClassName: "font-normal",
                    }),
                  })
                : null),
            (C[43] = Q),
            (C[44] = B),
            (C[45] = F),
            (C[46] = D?.length),
            (C[47] = w))
          : (w = C[47]),
        C[48] !== f ||
        C[49] !== y ||
        C[50] !== _ ||
        C[51] !== b ||
        C[52] !== v ||
        C[53] !== w ||
        C[54] !== o ||
        C[55] !== u
          ? ((k = (0, s.jsxs)(ep.RQ, { title: o, titleActions: u, children: [f, y, _, b, v, w] })),
            (C[48] = f),
            (C[49] = y),
            (C[50] = _),
            (C[51] = b),
            (C[52] = v),
            (C[53] = w),
            (C[54] = o),
            (C[55] = u),
            (C[56] = k))
          : (k = C[56]),
        k
      )
    }
    var eA = a("v7NL"),
      eR = a("jZDY"),
      ez = a("ncJQ"),
      eS = a("rR9w"),
      eT = a("n74t"),
      eL = a("pIWF"),
      eE = a("Y6nA"),
      eN = a("KJ1J"),
      eP = a("HUHI"),
      eO = (a("OiCI"), a("mZlb")),
      eD = a("C3Kr"),
      eH = a("oszP"),
      eU = a("k7G6"),
      eG = a("jEyg"),
      eF = a("EEop"),
      eV = a("Epxj"),
      eQ = a("ueue"),
      eB = a("ndjw"),
      eY = a("CV1W")
    let eq = (0, l.i1)(x.u, (e, { get: t }) => {
      let a = new Map()
      for (let s of e) {
        let e = (function (e, t) {
          let a
          if ("readTool" in e && "hosted" === e.transport.type && null != e.pluginId)
            return (0, eY.i4)(e.pluginId, ...(null == e.connectorId ? [] : ["apps", e.connectorId]))
          if (void 0 !== e.pluginId && !(0, eN.fI)(e.server))
            return null == e.pluginId
              ? null
              : (0, eU.Ct)({ hostId: e.hostId, pluginId: e.pluginId, breadcrumb: "settings" })
          let s = (0, eO.fO)(e),
            { hostId: n, connectorId: i } = s,
            l = t(eB.FM, { hostId: n }, { enabled: !1 }).data?.roots
          if (null == l) return null
          let o = t(eV.qF, { accountId: null, cacheOnly: !0, hostId: n, roots: l }).data
          if (null == o) return null
          if (null != i) {
            let e = t(eP.lb, n, { enabled: !1 }).data?.find(({ id: e }) => e === i)
            null != e && (a = o.find(({ plugin: t }) => (0, eD.Y)(e, t)))
          } else {
            let e = (0, eH.LF)(s.server),
              i = (a) =>
                t(
                  eF.Pc,
                  {
                    hostId: n,
                    marketplacePath: a.marketplacePath,
                    pluginName: (0, eQ.R9)(a).pluginName,
                    remoteMarketplaceName: a.remoteMarketplaceName ?? null,
                  },
                  { enabled: !1 },
                ).data?.mcpServers.some((t) => (0, eH.LF)(t) === e) === !0,
              l = o.find(({ plugin: t }) => (0, eH.LF)(t.name) === e)
            a = null != l && i(l) ? l : o.find(i)
          }
          return null == a ? null : (0, eG.CL)(a, { hostId: n, breadcrumb: "settings" })
        })(s, t)
        null == e || a.has(e) || a.set(e, { view: s, path: e })
      }
      return [...a.values()]
    })
    var eK = a("DDOY")
    function eZ(e, t) {
      if (!t.some((t) => t.slug === e)) {
        if ("local-environments" === e)
          return { sectionSlug: "worktrees", path: (0, b.Qm)("worktrees", "?tab=environments") }
        if ("mcp-settings" === e && t.some((e) => "plugins-settings" === e.slug))
          return { sectionSlug: "plugins-settings", path: (0, b.Qm)("plugins-settings", "?tab=mcps") }
      }
      return { sectionSlug: e, path: (0, b.Qm)(e) }
    }
    function eW(e) {
      return "codex-cloud" === e ? 0 : "local-environments" === e || "worktrees" === e ? 1 : 2
    }
    let e$ = (0, B.YK)({
        back: { id: "settings.nav.back", defaultMessage: "Back to app" },
        collapseSidebar: { id: "settings.nav.collapseSidebar", defaultMessage: "Collapse settings navigation" },
        expandSidebar: { id: "settings.nav.expandSidebar", defaultMessage: "Expand settings navigation" },
        manageAccount: { id: "settings.nav.manageAccount", defaultMessage: "Manage account" },
      }),
      eJ = (0, B.zR)({ id: "settings.nav.heading.integrations", defaultMessage: "Integrations" }),
      eX = [
        "general-settings",
        "notifications",
        "import",
        "profile",
        "security",
        "account",
        "parental-controls",
        "trusted-contact",
        "safety",
        "appearance",
        "accessibility",
        "voice",
        "storage",
        "chronicle",
        "appshots",
        "agent",
        "personalization",
        "pets",
        "usage",
        "billing",
        "analytics",
        "consumer-view",
        "usage-code-review",
        "debug",
        "keyboard-shortcuts",
        "codex-micro",
        "mcp-settings",
        "gateways",
        "rosalind",
        "hooks-settings",
        "connections",
        "codex-cloud",
        "code-review",
        "git-settings",
        "local-environments",
        "worktrees",
        "browser-use",
        "cloud-computer",
        "passwords",
        "extension",
        "computer-use",
        "native-companion",
        "data-controls",
        "archived-chats",
        "agreements",
        "ads-controls",
      ],
      e0 = [
        {
          key: "profile",
          heading: (0, B.zR)({ id: "settings.nav.heading.profile", defaultMessage: "Profile" }),
          slugs: ["profile"],
        },
        {
          key: "account",
          heading: (0, B.zR)({ id: "settings.nav.heading.account", defaultMessage: "Account" }),
          slugs: [
            "security",
            "account",
            "parental-controls",
            "trusted-contact",
            "safety",
            "usage",
            "billing",
            "analytics",
            "consumer-view",
            "usage-code-review",
          ],
        },
        {
          key: "app",
          heading: (0, B.zR)({ id: "settings.nav.heading.app", defaultMessage: "App" }),
          slugs: [
            "general-settings",
            "appearance",
            "accessibility",
            "notifications",
            "voice",
            "agent",
            "personalization",
            "pets",
            "keyboard-shortcuts",
            "debug",
          ],
        },
        {
          key: "data-privacy",
          heading: (0, B.zR)({ id: "settings.nav.heading.dataPrivacy", defaultMessage: "Data & Privacy" }),
          slugs: ["import", "data-controls", "archived-chats", "ads-controls", "storage", "agreements"],
        },
        { key: "teams", heading: null, slugs: ["teams"] },
        {
          key: "integrations",
          heading: eJ,
          slugs: [
            "plugins-settings",
            "file-type-handlers",
            "rosalind",
            "passwords",
            "computer-use",
            "native-companion",
            "chronicle",
            "appshots",
            "codex-micro",
            "mcp-settings",
            "skills-settings",
            "browser-use",
            "cloud-computer",
            "extension",
          ],
        },
        {
          key: "coding",
          heading: (0, B.zR)({ id: "settings.nav.heading.coding", defaultMessage: "Coding" }),
          slugs: [
            "hooks-settings",
            "gateways",
            "connections",
            "codex-cloud",
            "code-review",
            "git-settings",
            "local-environments",
            "worktrees",
          ],
        },
      ],
      e1 = {
        collapsed: {
          icon: (e) =>
            (0, s.jsx)("svg", {
              width: 20,
              height: 20,
              viewBox: "0 0 20 20",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              ...e,
              children: (0, s.jsx)("path", {
                d: "M6.83496 3.99992C6.38353 4.00411 6.01421 4.0122 5.69824 4.03801C5.31232 4.06954 5.03904 4.12266 4.82227 4.20012L4.62207 4.28606C4.18264 4.50996 3.81498 4.85035 3.55859 5.26848L3.45605 5.45207C3.33013 5.69922 3.25006 6.01354 3.20801 6.52824C3.16533 7.05065 3.16504 7.71885 3.16504 8.66301V11.3271C3.16504 12.2712 3.16533 12.9394 3.20801 13.4618C3.25006 13.9766 3.33013 14.2909 3.45605 14.538L3.55859 14.7216C3.81498 15.1397 4.18266 15.4801 4.62207 15.704L4.82227 15.79C5.03904 15.8674 5.31234 15.9205 5.69824 15.9521C6.01398 15.9779 6.383 15.986 6.83398 15.9902L6.83496 3.99992ZM18.165 11.3271C18.165 12.2493 18.1653 12.9811 18.1172 13.5702C18.0745 14.0924 17.9916 14.5472 17.8125 14.9648L17.7295 15.1415C17.394 15.8 16.8834 16.3511 16.2568 16.7353L15.9814 16.8896C15.5157 17.1268 15.0069 17.2285 14.4102 17.2773C13.821 17.3254 13.0893 17.3251 12.167 17.3251H7.83301C6.91071 17.3251 6.17898 17.3254 5.58984 17.2773C5.06757 17.2346 4.61294 17.1508 4.19531 16.9716L4.01855 16.8896C3.36014 16.5541 2.80898 16.0434 2.4248 15.4169L2.27051 15.1415C2.03328 14.6758 1.93158 14.167 1.88281 13.5702C1.83468 12.9811 1.83496 12.2493 1.83496 11.3271V8.66301C1.83496 7.74072 1.83468 7.00898 1.88281 6.41985C1.93157 5.82309 2.03329 5.31432 2.27051 4.84856L2.4248 4.57317C2.80898 3.94666 3.36012 3.436 4.01855 3.10051L4.19531 3.0175C4.61285 2.83843 5.06771 2.75548 5.58984 2.71281C6.17898 2.66468 6.91071 2.66496 7.83301 2.66496H12.167C13.0893 2.66496 13.821 2.66468 14.4102 2.71281C15.0069 2.76157 15.5157 2.86329 15.9814 3.10051L16.2568 3.25481C16.8833 3.63898 17.394 4.19012 17.7295 4.84856L17.8125 5.02531C17.9916 5.44285 18.0745 5.89771 18.1172 6.41985C18.1653 7.00898 18.165 7.74072 18.165 8.66301V11.3271ZM8.16406 15.995H12.167C13.1112 15.995 13.7794 15.9947 14.3018 15.9521C14.8164 15.91 15.1308 15.8299 15.3779 15.704L15.5615 15.6015C15.9797 15.3451 16.32 14.9774 16.5439 14.538L16.6299 14.3378C16.7074 14.121 16.7605 13.8478 16.792 13.4618C16.8347 12.9394 16.835 12.2712 16.835 11.3271V8.66301C16.835 7.71885 16.8347 7.05065 16.792 6.52824C16.7605 6.14232 16.7073 5.86904 16.6299 5.65227L16.5439 5.45207C16.32 5.01264 15.9796 4.64498 15.5615 4.3886L15.3779 4.28606C15.1308 4.16013 14.8165 4.08006 14.3018 4.03801C13.7794 3.99533 13.1112 3.99504 12.167 3.99504H8.16406C8.16407 3.99667 8.16504 3.99829 8.16504 3.99992L8.16406 15.995Z",
                fill: "currentColor",
              }),
            }),
          message: e$.expandSidebar,
        },
        expanded: {
          icon: (e) =>
            (0, s.jsx)("svg", {
              width: 20,
              height: 20,
              viewBox: "0 0 20 20",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              ...e,
              children: (0, s.jsx)("path", {
                d: "M16.835 8.66301C16.835 7.71885 16.8347 7.05065 16.792 6.52824C16.7605 6.14232 16.7073 5.86904 16.6299 5.65227L16.5439 5.45207C16.32 5.01264 15.9796 4.64498 15.5615 4.3886L15.3779 4.28606C15.1308 4.16013 14.8165 4.08006 14.3018 4.03801C13.7794 3.99533 13.1112 3.99504 12.167 3.99504H7.83301C6.88885 3.99504 6.22065 3.99533 5.69824 4.03801C5.31232 4.06954 5.03904 4.12266 4.82227 4.20012L4.62207 4.28606C4.18264 4.50996 3.81498 4.85035 3.55859 5.26848L3.45605 5.45207C3.33013 5.69922 3.25006 6.01354 3.20801 6.52824C3.16533 7.05065 3.16504 7.71885 3.16504 8.66301V11.3271C3.16504 12.2712 3.16533 12.9394 3.20801 13.4618C3.25006 13.9766 3.33013 14.2909 3.45605 14.538L3.55859 14.7216C3.81498 15.1397 4.18266 15.4801 4.62207 15.704L4.82227 15.79C5.03904 15.8674 5.31234 15.9205 5.69824 15.9521C6.22065 15.9947 6.88885 15.995 7.83301 15.995H12.167C13.1112 15.995 13.7794 15.9947 14.3018 15.9521C14.8164 15.91 15.1308 15.8299 15.3779 15.704L15.5615 15.6015C15.9797 15.3451 16.32 14.9774 16.5439 14.538L16.6299 14.3378C16.7074 14.121 16.7605 13.8478 16.792 13.4618C16.8347 12.9394 16.835 12.2712 16.835 11.3271V8.66301ZM5.00195 13.3329V6.66692C5.00195 6.29965 5.29972 6.00188 5.66699 6.00188C6.03412 6.00204 6.33203 6.29975 6.33203 6.66692V13.3329C6.33203 13.7001 6.03412 13.9978 5.66699 13.998C5.29972 13.998 5.00195 13.7002 5.00195 13.3329ZM18.165 11.3271C18.165 12.2493 18.1653 12.9811 18.1172 13.5702C18.0745 14.0924 17.9916 14.5472 17.8125 14.9648L17.7295 15.1415C17.394 15.8 16.8834 16.3511 16.2568 16.7353L15.9814 16.8896C15.5157 17.1268 15.0069 17.2285 14.4102 17.2773C13.821 17.3254 13.0893 17.3251 12.167 17.3251H7.83301C6.91071 17.3251 6.17898 17.3254 5.58984 17.2773C5.06757 17.2346 4.61294 17.1508 4.19531 16.9716L4.01855 16.8896C3.36014 16.5541 2.80898 16.0434 2.4248 15.4169L2.27051 15.1415C2.03328 14.6758 1.93158 14.167 1.88281 13.5702C1.83468 12.9811 1.83496 12.2493 1.83496 11.3271V8.66301C1.83496 7.74072 1.83468 7.00898 1.88281 6.41985C1.93157 5.82309 2.03329 5.31432 2.27051 4.84856L2.4248 4.57317C2.80898 3.94666 3.36012 3.436 4.01855 3.10051L4.19531 3.0175C4.61285 2.83843 5.06771 2.75548 5.58984 2.71281C6.17898 2.66468 6.91071 2.66496 7.83301 2.66496H12.167C13.0893 2.66496 13.821 2.66468 14.4102 2.71281C15.0069 2.76157 15.5157 2.86329 15.9814 3.10051L16.2568 3.25481C16.8833 3.63898 17.394 4.19012 17.7295 4.84856L17.8125 5.02531C17.9916 5.44285 18.0745 5.89771 18.1172 6.41985C18.1653 7.00898 18.165 7.74072 18.165 8.66301V11.3271Z",
                fill: "currentColor",
              }),
            }),
          message: e$.collapseSidebar,
        },
      },
      e5 = (0, s.jsx)("span", {
        className: "flex icon-leading items-center justify-center",
        children: (0, s.jsx)(et.I, { asset: P, className: "shrink-0" }),
      }),
      e2 = (0, s.jsx)(et.I, { asset: E.J, className: "shrink-0 text-secondary opacity-50" })
    function e3(e) {
      let t = (0, n.c)(4)
      {
        let a
        return (t[0] !== e ? ((a = (0, s.jsx)(e8, { ...e })), (t[0] = e), (t[1] = a)) : (a = t[1]), a)
      }
    }
    function e8(e) {
      let t,
        a = (0, n.c)(3),
        i = (0, eh.Zj)(eS.F)
      return (
        a[0] !== e || a[1] !== i
          ? ((t = (0, s.jsx)(e6, { ...e, securitySettingsEnabled: i })), (a[0] = e), (a[1] = i), (a[2] = t))
          : (t = a[2]),
        t
      )
    }
    function e6({
      desktopBillingHref: e,
      onBuyGiftCard: t,
      onSelectPlugin: a,
      settingsSections: n,
      searchableSections: i = n,
      activeSection: o,
      onSelect: d,
      className: u,
      onBack: m,
      canCollapse: p = !1,
      groupSettingsSections: f = !1,
      onClearHostFilter: y,
      onSelectTeam: _,
      searchAvailability: b,
      searchHostId: v = C.fI,
      sidebarHostSelector: w,
      codexMicroDeviceModel: k = null,
      showUsageOnlyLabel: x = !1,
      securitySettingsEnabled: I,
    }) {
      var M, j, R, z, S
      let T,
        N,
        P,
        H,
        G,
        V = (0, c.A)(),
        B = (0, eR.I)(),
        q = (0, l.Ul)(eg.GB),
        K = null != (0, r.useContext)(A.x),
        [Z, J] = (0, r.useState)(!1),
        { platform: ee } = (0, eo.V)(),
        [es, ec] = (0, r.useState)(""),
        eu = p && Z,
        eh = f && !eu,
        ef = "" !== es,
        ey = eh && es.trim().length > 0,
        e_ = (0, l._U)(ed.v7, v).filter((e) => {
          let t = [
            e.title,
            ...("settings" === e.entrypoint.type
              ? (e.entrypoint.searchTerms?.slice(0, 10).filter((e) => e.length <= 50) ?? [])
              : []),
          ]
          return ey && t.some((e) => (0, $.gr)(e, es) > 0)
        }),
        eb = (0, l._U)(ey && null != a ? eq : null, e_),
        { authMethod: ev, openAIAuth: ew, isLoading: ek } = (0, g.As)(),
        ex = "chatgpt" === ev || "chatgptAuthTokens" === ev,
        eC = (0, O.I)({
          queryKey: ["settings-search-catalog"],
          enabled: eh && B,
          queryFn: ts,
          staleTime: 1 / 0,
          gcTime: 1 / 0,
        }),
        eI = eC.data,
        eM = ey && eC.isPending,
        eN = i.flatMap((e) => (e.disabled || null != e.appRoute ? [] : [e.slug]))
      ;(0, l.Ul)(ey && eN.includes("security") ? ez.o6 : null)
      let eP =
          (0, l._U)(ey ? (eI?.settingsSearchCatalog$ ?? null) : null, {
            sections: eN.filter((t) => "billing" !== t || null == e),
            locale: V.locale,
            availability: b,
            selectedHostId: v,
          }) ?? [],
        eO = (0, eK.s9)(
          eP.filter(({ section: e }) => eN.includes(e)),
          V,
          es,
        ),
        eD = (e) => {
          if ("codex-micro" === e && "creator-micro-v2" === k) return V.formatMessage(W.b.creatorMicro)
          let t = (0, eE.G)(e, x, "data-controls" === e && ex)
          return V.formatMessage(t, t.values)
        },
        [eH, eU] = U()(
          Q()(
            (function ({ getLabel: e, intl: t, query: a, visibleSectionSlugs: s }) {
              let n = a.trim().toLocaleLowerCase(t.locale)
              if (0 === n.length) return []
              let i = a.trim().split(/\s+/u),
                l = (0, $.WE)(a),
                o = i.length > 1 ? i.map((e) => (0, $.WE)(e)) : null,
                r = e("local-environments").toLocaleLowerCase(t.locale).startsWith(n)
              return s
                .flatMap((a) => {
                  let s = e(a),
                    i = "keyboard-shortcuts" === a ? [s, t.formatMessage((0, eE.G)(a))] : [s],
                    r = Math.max(...i.map(l))
                  if (r > 0)
                    return [
                      {
                        label: s,
                        sectionSlug: a,
                        score: r,
                        exact: i.some((e) => e.toLocaleLowerCase(t.locale) === n),
                        matchesWholeQuery: !0,
                      },
                    ]
                  if (null == o) return []
                  let c = o.map((e) => Math.max(...i.map(e)))
                  return c.some((e) => e <= 0)
                    ? []
                    : [
                        {
                          label: s,
                          sectionSlug: a,
                          score: c.reduce((e, t) => e + t, 0),
                          matchesWholeQuery: !1,
                          exact: !1,
                        },
                      ]
                })
                .sort((e, t) => {
                  if (r) {
                    let a = eW(e.sectionSlug) - eW(t.sectionSlug)
                    if (0 !== a) return a
                  }
                  return e.exact !== t.exact
                    ? e.exact
                      ? -1
                      : 1
                    : e.matchesWholeQuery !== t.matchesWholeQuery
                      ? e.matchesWholeQuery
                        ? -1
                        : 1
                      : t.score - e.score
                })
                .map(({ label: e, sectionSlug: t, exact: a }) => ({ label: e, sectionSlug: t, exact: a }))
            })({ getLabel: eD, intl: V, query: es, visibleSectionSlugs: eN })
              .filter(
                ({ sectionSlug: e, label: t, exact: a }) =>
                  (a && F()(n, { slug: e })) || !F()(eO, { sectionSlug: e, label: t }),
              )
              .map((e) => {
                let { sectionSlug: t, path: a } = eZ(e.sectionSlug, n)
                return {
                  ...e,
                  id: `section:${t}`,
                  kind: "section",
                  panelSlug: t,
                  panelLabel: eD(t),
                  path: "worktrees" === e.sectionSlug ? a : void 0,
                }
              }),
            "panelSlug",
          ),
          (e) => e.exact,
        ),
        eG = eO.filter(({ sectionSlug: e, label: t }) => !F()(eH, { sectionSlug: e, label: t })),
        eF = e ? { href: e, icon: ea.Y5G, message: (0, eE.G)("billing") } : null,
        eV = [...(null == eF ? [] : [eF]), ...(I ? [eS.N.securitySettings] : [])],
        eQ = V.formatMessage(el.w),
        eB = [
          ...eH,
          ...(null != t && (0, $.gr)(eQ, es) > 0
            ? [{ id: "section:gift-card", kind: "action", label: eQ, onSelect: () => t("settings_search") }]
            : []),
          ...eG.map((e) => {
            let { id: t, label: a, sectionSlug: s, path: i, searchParams: l } = e,
              o = eZ(s, n)
            return {
              id: `entry:${s}:${t}`,
              kind: "section",
              label: a,
              panelLabel: eD(o.sectionSlug),
              panelSlug: o.sectionSlug,
              sectionSlug: s,
              path: (0, eK.Xl)(i ?? o.path, t, l),
            }
          }),
          ...eU,
          ...((null == a ? void 0 : eb)?.map(({ view: e, path: t }) => ({
            id: `plugin:${t}`,
            kind: "plugin",
            label: e.title,
            panelLabel: e.title,
            path: t,
            sectionSlug: "plugins-settings",
          })) ?? []),
          ...eV.flatMap(({ href: e, icon: t, message: a }) => {
            let s = V.formatMessage(a)
            return (0, $.gr)(s, es) > 0
              ? [{ href: e, icon: t, id: `external:${a.id}`, kind: "external", label: s }]
              : []
          }),
        ],
        eY = (e) => {
          "action" === e.kind ? e.onSelect() : "plugin" === e.kind ? a?.(e.path) : d(e.sectionSlug, e.path)
        },
        eJ = (0, eA.C)({
          items: eM ? [] : eB,
          getItemKey: (e) => e.id,
          preserveHighlightOnItemsChange: "user",
          isActive: ef,
          autoHighlightFirst: !1,
          onSelect: (e) => {
            "external" === e.kind
              ? (0, h.E0)({ href: e.href, initiator: "open_in_browser_bridge", openTarget: "external-browser" })
              : eY(e)
          },
          onHighlight: (e) => {
            e?.kind === "section" && (0, eT.OU)(e.panelSlug).catch(() => void 0)
          },
          onEscape: () => ec(""),
        }),
        e3 = (0, s.jsx)(Y.A, { id: "settings.nav.notImplemented", defaultMessage: "[alpha] Not available in Alpha" }),
        e8 = (0, s.jsx)(Y.A, { id: "settings.nav.externalTooltip", defaultMessage: "[alpha] Opens in browser" }),
        ta = eu ? e1.collapsed : e1.expanded,
        tn = V.formatMessage(ta.message),
        ti = ta.icon,
        tl = n.some(({ slug: e }) => "usage" === e)
          ? n.filter(
              ({ slug: e }) =>
                "age" !== e &&
                "work-settings" !== e &&
                "analytics" !== e &&
                "consumer-view" !== e &&
                "usage-code-review" !== e,
            )
          : n.filter(({ slug: e }) => "age" !== e && "work-settings" !== e),
        to = [
          {
            key: "settings",
            heading: null,
            sections:
              ((M = tl),
              (j = eX),
              (T = new Map(M.map((e) => [e.slug, e]))),
              [
                ...j.flatMap((e) => {
                  let t = T.get(e)
                  return null == t ? [] : (T.delete(e), [t])
                }),
                ...T.values(),
              ]),
          },
        ]
      f &&
        ((R = tl),
        (z = e0.map(
          (e) => (
            e.key,
            "data-privacy" === e.key && ex
              ? {
                  ...e,
                  slugs: [
                    ...e.slugs.filter((e) => "agreements" !== e && "data-controls" !== e),
                    "data-controls",
                    "agreements",
                  ],
                }
              : e
          ),
        )),
        (S = null != eF || null != t ? "account" : void 0),
        (N = new Map(R.map((e) => [e.slug, e]))),
        (P = new Set()),
        (H = z.map((e) => ({
          ...e,
          sections: e.slugs.flatMap((e) => {
            let t = N.get(e)
            return null == t ? [] : (P.add(e), [t])
          }),
        }))),
        (G = R.filter(({ slug: e }) => !P.has(e))).length > 0 && H[H.length - 1]?.sections.push(...G),
        (to = H.filter((e) => e.sections.length > 0 || e.key === S)))
      let tr = f ? "account" : "settings"
      if (null != eF) {
        let e = to.find(({ key: e }) => e === tr)
        if (null != e) {
          let t = e.sections.findIndex(({ slug: e }) => "usage" === e)
          e.sections.splice(t < 0 ? e.sections.length : t, 0, { slug: "billing" })
        }
      }
      let tc =
        !q && m
          ? (0, s.jsx)(ep.jl, {
              className: "mb-2",
              excludeFromNavigation: !0,
              role: "link",
              tabIndex: 0,
              icon: (0, s.jsx)(ei.b5, { icon: { 16: ea.tOb, 20: ea.mSV } }),
              hideLabel: p ? eu : void 0,
              onClick: m,
              label: (0, s.jsx)(Y.A, { ...e$.back }),
            })
          : null
      return (0, s.jsx)("nav", {
        className: (0, D.A)("sidebar-navigation flex min-h-0 flex-1 flex-col select-none", !eh && "px-row-x", u),
        "aria-label": V.formatMessage({ id: "settings.nav.ariaLabel", defaultMessage: "Settings" }),
        onKeyDown: (e) => {
          if (!f || ("ArrowDown" !== e.key && "ArrowUp" !== e.key)) return
          let t = e.target instanceof Element ? e.target.closest("[data-settings-panel-slug]") : null
          if (null == t) return
          e.preventDefault()
          let a = Array.from(e.currentTarget.querySelectorAll("[data-settings-panel-slug]")),
            s = a[a.indexOf(t) + ("ArrowDown" === e.key ? 1 : -1)]
          ;(s?.focus(), s?.click())
        },
        children: (0, s.jsxs)("div", {
          className: "flex min-h-0 flex-1 flex-col",
          children: [
            p
              ? (0, s.jsx)("div", {
                  className: "mb-2 shrink-0",
                  children: (0, s.jsx)(L.m, {
                    content: (0, s.jsx)(Y.A, { ...ta.message }),
                    children: (0, s.jsx)(ep.jl, {
                      excludeFromNavigation: !0,
                      "aria-label": tn,
                      fullWidth: !1,
                      icon: ti,
                      hideLabel: !0,
                      label: (0, s.jsx)(Y.A, { ...ta.message }),
                      title: tn,
                      onClick: () => {
                        J((e) => !e)
                      },
                    }),
                  }),
                })
              : null,
            eh
              ? (0, s.jsxs)(em.ic, {
                  className: K ? "settings-dialog-nav-header" : void 0,
                  children: [
                    q || K
                      ? (0, s.jsxs)(em.SQ, {
                          children: [
                            (0, s.jsx)(em.Pr, {
                              children: (0, s.jsx)(Y.A, { id: "settings.nav.title", defaultMessage: "Settings" }),
                            }),
                            w,
                            !K && null,
                          ],
                        })
                      : tc,
                    (0, s.jsxs)("div", {
                      className: "flex items-center gap-2",
                      "data-sidebar-header-search": !0,
                      "data-escape-clears-search": ef,
                      children: [
                        (0, s.jsx)(te, {
                          inDialog: K,
                          onKeyDown: eJ.getInputProps().onKeyDown,
                          searchQuery: es,
                          onQueryChange: (e) => {
                            ;(eJ.setHighlightedIndex(-1),
                              e.trim().length > 0 && eJ.listRef.current?.scrollTo({ top: 0 }),
                              ec(e))
                          },
                        }),
                        q || K ? null : w,
                      ],
                    }),
                  ],
                })
              : tc,
            (0, s.jsxs)("div", {
              ref: eJ.listRef,
              "data-settings-nav-scroll-container": !0,
              className: (0, D.A)(
                "min-h-0 flex-1 overflow-y-auto pb-2",
                "windows:scrollbar-on-hover",
                K && "settings-dialog-nav-list",
                eh && "px-row-x pt-(--sidebar-scroll-content-top-padding)",
                eu ? "flex flex-col gap-2" : "flex flex-col gap-4",
              ),
              children: [
                !B || eM
                  ? (0, s.jsx)(en.W, {
                      density: "sidebar",
                      loadingLabel: (0, s.jsx)(Y.A, {
                        id: "sidebar.feature.loading",
                        defaultMessage: "Loading sidebar\u2026",
                      }),
                    })
                  : null,
                B && ey && !eM
                  ? (0, s.jsx)(tt, {
                      activeSection: o,
                      intl: V,
                      highlightedIndex: eJ.highlightedIndex,
                      onSelectResult: eY,
                      onSelectTeam: _,
                      searchResults: eB,
                    })
                  : null,
                B &&
                  !ey &&
                  to.map((e) =>
                    (0, s.jsxs)(
                      ep.RQ,
                      {
                        title: eu || null == e.heading ? null : (0, s.jsx)(Y.A, { ...e.heading }),
                        children: [
                          e.sections.map((e) => {
                            if ("billing" === e.slug && null != eF)
                              return (0, s.jsx)(e9, { link: eF, canCollapse: p, hideLabels: eu }, e.slug)
                            if ("teams" === e.slug && null != _)
                              return (0, s.jsx)(ej, { activeItemRef: e7, onSelectTeam: _ }, e.slug)
                            if ("profile" === e.slug)
                              return (0, s.jsx)(
                                e4,
                                {
                                  canCollapse: p,
                                  disabled: !!e.disabled,
                                  disabledTooltip: e3,
                                  hideLabels: eu,
                                  isActive: o === e.slug,
                                  onSelect: () => d("profile"),
                                },
                                e.slug,
                              )
                            let t = e.slug === o,
                              a = !!e.disabled,
                              n = (0, eL.y)(e.slug, ee),
                              i = t && "pets" === e.slug,
                              l = i ? er : n.component,
                              r = eD(e.slug),
                              c = () => {
                                a || null != e.appRoute || (0, eT.OU)(e.slug).catch(() => void 0)
                              }
                            return (0, s.jsx)(
                              L.m,
                              {
                                content: eu ? r : e3,
                                side: "right",
                                sideOffset: 12,
                                disabled: !eu && !a,
                                children: (0, s.jsx)(ep.jl, {
                                  ref: t ? e7 : void 0,
                                  "aria-label": r,
                                  icon:
                                    16 in l
                                      ? (0, s.jsx)(ei.b5, { className: t ? "text-codex-icon-active" : void 0, icon: l })
                                      : l,
                                  iconAssetSource: i ? void 0 : n.navigation,
                                  isActive: t,
                                  disabled: a,
                                  "data-settings-panel-slug": f && !a && null == e.appRoute ? e.slug : void 0,
                                  hideLabel: p ? eu : void 0,
                                  onClick: () => {
                                    a || d(e.slug)
                                  },
                                  onFocus: c,
                                  onPointerEnter: c,
                                  weightClassName: "font-normal",
                                  label: r,
                                  trailing:
                                    eu || null == e.appRoute
                                      ? void 0
                                      : (0, s.jsx)(et.I, {
                                          className: "text-secondary opacity-50",
                                          "aria-hidden": !1,
                                          asset: E.J,
                                        }),
                                }),
                              },
                              e.slug,
                            )
                          }),
                          null != t && e.key === tr
                            ? (0, s.jsx)(ep.jl, {
                                "aria-haspopup": "dialog",
                                icon: e5,
                                trailing: eu ? void 0 : e2,
                                label: eQ,
                                onClick: () => t("settings_sidebar"),
                              })
                            : null,
                          null,
                        ],
                      },
                      e.key,
                    ),
                  ),
                B && !ey && I
                  ? (0, s.jsx)(e9, { link: eS.N.securitySettings, canCollapse: p, externalTooltip: e8, hideLabels: eu })
                  : null,
                B && null != y
                  ? (0, s.jsxs)("div", {
                      className: "shrink-0 px-row-x pb-2 text-sm text-secondary",
                      children: [
                        (0, s.jsx)(X.$, {
                          className: "me-1 inline-flex underline underline-offset-2",
                          color: "ghostMuted",
                          onClick: y,
                          size: "inline",
                          children: (0, s.jsx)(Y.A, {
                            id: "settings.nav.clearHostFilter",
                            defaultMessage: "Clear filter",
                          }),
                        }),
                        (0, s.jsx)(Y.A, {
                          id: "settings.nav.clearHostFilterDescription",
                          defaultMessage: "to view all settings",
                        }),
                      ],
                    })
                  : null,
              ],
            }),
          ],
        }),
      })
    }
    function e7(e) {
      let t = e?.closest("[data-settings-nav-scroll-container]"),
        a = t?.closest("nav")
      if (null == e || null == t || null == a) return
      let s = () => {
        let a = t.getBoundingClientRect()
        if (0 === t.offsetHeight || 0 === a.height) return
        let s = a.height / t.offsetHeight,
          n = e.getBoundingClientRect(),
          i = (n.top - a.top) / s - t.clientTop,
          l = (n.bottom - a.top) / s - t.clientTop - t.clientHeight
        i < 0 && l < 0
          ? (t.scrollTop += Math.floor(Math.max(i, l)))
          : i > 0 && l > 0 && (t.scrollTop += Math.ceil(Math.min(i, l)))
      }
      s()
      let n = new AbortController(),
        i = new IntersectionObserver(
          ([e]) => {
            !n.signal.aborted && e.intersectionRatio < 1 && e.rootBounds?.height !== 0 && s()
          },
          { root: t, threshold: 1 },
        ),
        l = () => {
          ;(i.disconnect(), n.abort())
        }
      for (let t of (i.observe(e), ["wheel", "pointerdown", "keydown"]))
        a.addEventListener(t, l, { passive: !0, signal: n.signal })
      return l
    }
    function e4(e) {
      let t,
        a,
        i,
        o,
        r,
        d,
        u,
        m,
        p,
        h = (0, n.c)(36),
        { canCollapse: f, disabled: y, disabledTooltip: _, hideLabels: b, isActive: v, onSelect: w } = e,
        k = (0, c.A)(),
        { accountId: x, authMethod: C, nameAtLogin: I, profilePictureUrlAtLogin: M, userId: j } = (0, g.As)(),
        A = "chatgpt" === C
      h[0] !== x || h[1] !== A || h[2] !== j
        ? ((t = (0, eu.m)({ accountId: x, enabled: A, userId: j })), (h[0] = x), (h[1] = A), (h[2] = j), (h[3] = t))
        : (t = h[3])
      let { data: R } = (0, O.I)(t)
      h[4] !== x || h[5] !== j ? ((a = { accountId: x, userId: j }), (h[4] = x), (h[5] = j), (h[6] = a)) : (a = h[6])
      let { data: z } = (0, l._U)(K.km, a)
      h[7] === Symbol.for("react.memo_cache_sentinel") ? ((i = { preview: !1 }), (h[7] = i)) : (i = h[7])
      let { data: S } = (0, Z.YL)(void 0, i),
        T = S?.id === x && S?.structure === "personal" ? S : null,
        P = R?.profile_details.display_name?.trim() || z?.name?.trim() || I?.trim() || null
      h[8] !== T?.profile_picture_url || h[9] !== R?.profile_details.profile_picture_url || h[10] !== M || h[11] !== z
        ? ((o =
            R?.profile_details.profile_picture_url?.trim() ||
            z?.picture?.trim() ||
            T?.profile_picture_url?.trim() ||
            (null == z ? M?.trim() : null) ||
            null),
          (h[8] = T?.profile_picture_url),
          (h[9] = R?.profile_details.profile_picture_url),
          (h[10] = M),
          (h[11] = z),
          (h[12] = o))
        : (o = h[12])
      let D = (0, q.Dv)(o),
        H = P ?? k.formatMessage((0, eE.G)("profile")),
        U =
          null == P
            ? H
            : k.formatMessage(
                { id: "settings.nav.profile.forUser", defaultMessage: "Profile for {name}" },
                { name: P },
              ),
        G = b ? U : _,
        F = !b && !y,
        V = v ? e7 : void 0,
        Q = j ?? void 0
      ;(h[13] !== P
        ? ((r = null == P ? (0, s.jsx)(et.I, { asset: N.$ }) : void 0), (h[13] = P), (h[14] = r))
        : (r = h[14]),
        h[15] !== P || h[16] !== D || h[17] !== r || h[18] !== Q
          ? ((d = (0, s.jsx)(J.e, { alt: "", colorKey: Q, fallbackIcon: r, name: P, size: "response", src: D })),
            (h[15] = P),
            (h[16] = D),
            (h[17] = r),
            (h[18] = Q),
            (h[19] = d))
          : (d = h[19]))
      let B = f ? b : void 0
      return (
        h[20] !== b
          ? ((u = b
              ? void 0
              : (0, s.jsx)(et.I, { className: "text-secondary opacity-50", "aria-hidden": !1, asset: E.J })),
            (h[20] = b),
            (h[21] = u))
          : (u = h[21]),
        h[22] !== U ||
        h[23] !== y ||
        h[24] !== v ||
        h[25] !== H ||
        h[26] !== w ||
        h[27] !== d ||
        h[28] !== B ||
        h[29] !== u ||
        h[30] !== V
          ? ((m = (0, s.jsx)(ep.jl, {
              ref: V,
              "aria-label": U,
              icon: d,
              isActive: v,
              disabled: y,
              hideLabel: B,
              onClick: w,
              label: H,
              trailing: u,
              weightClassName: "font-normal",
            })),
            (h[22] = U),
            (h[23] = y),
            (h[24] = v),
            (h[25] = H),
            (h[26] = w),
            (h[27] = d),
            (h[28] = B),
            (h[29] = u),
            (h[30] = V),
            (h[31] = m))
          : (m = h[31]),
        h[32] !== m || h[33] !== G || h[34] !== F
          ? ((p = (0, s.jsx)(L.m, { content: G, side: "right", sideOffset: 12, disabled: F, children: m })),
            (h[32] = m),
            (h[33] = G),
            (h[34] = F),
            (h[35] = p))
          : (p = h[35]),
        p
      )
    }
    function e9(e) {
      let t,
        a,
        i,
        l,
        o,
        r,
        d,
        u = (0, n.c)(24),
        { link: g, canCollapse: m, externalTooltip: p, hideLabels: f } = e,
        y = (0, c.A)()
      ;(u[0] !== p || u[1] !== f || u[2] !== g.message
        ? ((t = f ? (0, s.jsx)(Y.A, { ...g.message }) : p), (u[0] = p), (u[1] = f), (u[2] = g.message), (u[3] = t))
        : (t = u[3]),
        u[4] !== y || u[5] !== g.message
          ? ((a = y.formatMessage(g.message)), (u[4] = y), (u[5] = g.message), (u[6] = a))
          : (a = u[6]))
      let _ = m ? f : void 0
      return (
        u[7] !== g.message ? ((i = (0, s.jsx)(Y.A, { ...g.message })), (u[7] = g.message), (u[8] = i)) : (i = u[8]),
        u[9] !== g.href
          ? ((l = (e) => {
              ;(0, h.PQ)({
                event: e,
                href: g.href,
                initiator: "open_in_browser_bridge",
                openTarget: "external-browser",
              })
            }),
            (u[9] = g.href),
            (u[10] = l))
          : (l = u[10]),
        u[11] !== f || u[12] !== g.href
          ? ((o = f
              ? void 0
              : (0, s.jsx)(ee.g, {
                  size: "secondary",
                  className: "text-secondary opacity-50",
                  href: g.href,
                  openTarget: "external-browser",
                })),
            (u[11] = f),
            (u[12] = g.href),
            (u[13] = o))
          : (o = u[13]),
        u[14] !== g.icon || u[15] !== a || u[16] !== _ || u[17] !== i || u[18] !== l || u[19] !== o
          ? ((r = (0, s.jsx)(ep.jl, {
              excludeFromNavigation: !0,
              "aria-label": a,
              icon: g.icon,
              hideLabel: _,
              label: i,
              onClick: l,
              trailing: o,
              weightClassName: "font-normal",
            })),
            (u[14] = g.icon),
            (u[15] = a),
            (u[16] = _),
            (u[17] = i),
            (u[18] = l),
            (u[19] = o),
            (u[20] = r))
          : (r = u[20]),
        u[21] !== t || u[22] !== r
          ? ((d = (0, s.jsx)(L.m, { content: t, side: "right", sideOffset: 12, children: r })),
            (u[21] = t),
            (u[22] = r),
            (u[23] = d))
          : (d = u[23]),
        d
      )
    }
    function te(e) {
      let t,
        a,
        i,
        l,
        o,
        d = (0, n.c)(15),
        { inDialog: u, onKeyDown: g, searchQuery: m, onQueryChange: p } = e,
        h = (0, c.A)(),
        f = (0, r.useRef)(null)
      ;(d[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = {
            accelerator: "CmdOrCtrl+F",
            onKeyDown: (e) => {
              ;(e.preventDefault(), f.current?.focus(), f.current?.select())
            },
          }),
          (d[0] = t))
        : (t = d[0]),
        (0, ec.EE)(t),
        d[1] !== h
          ? ((a = h.formatMessage({ id: "settings.search.clear", defaultMessage: "Clear settings search" })),
            (d[1] = h),
            (d[2] = a))
          : (a = d[2]),
        d[3] !== h
          ? ((i = h.formatMessage({ id: "settings.search.label", defaultMessage: "Search settings" })),
            (d[3] = h),
            (d[4] = i))
          : (i = d[4]),
        d[5] !== h
          ? ((l = h.formatMessage({ id: "settings.search.placeholder", defaultMessage: "Search" })),
            (d[5] = h),
            (d[6] = l))
          : (l = d[6]))
      let y = u ? "settings-dialog" : "toolbar-compact"
      return (
        d[7] !== g || d[8] !== p || d[9] !== m || d[10] !== a || d[11] !== i || d[12] !== l || d[13] !== y
          ? ((o = (0, s.jsx)(es.s, {
              id: "settings-search",
              className: "min-w-0 flex-1",
              inputRef: f,
              autoFocus: !0,
              clearLabel: a,
              label: i,
              onKeyDown: g,
              onSearchQueryChange: p,
              placeholder: l,
              inputRole: "searchbox",
              searchQuery: m,
              variant: y,
            })),
            (d[7] = g),
            (d[8] = p),
            (d[9] = m),
            (d[10] = a),
            (d[11] = i),
            (d[12] = l),
            (d[13] = y),
            (d[14] = o))
          : (o = d[14]),
        o
      )
    }
    function tt(e) {
      let t,
        a,
        i,
        l = (0, n.c)(25),
        { activeSection: o, highlightedIndex: c, intl: u, onSelectResult: g, onSelectTeam: m, searchResults: p } = e,
        f = (0, d.zy)(),
        { platform: y } = (0, eo.V)()
      if (l[0] !== f || l[1] !== p) {
        let e
        ;(l[3] !== f
          ? ((e = (e) => "plugin" === e.kind && e.path === `${f.pathname}${f.search}`), (l[3] = f), (l[4] = e))
          : (e = l[4]),
          (t = p.find(e)),
          (l[0] = f),
          (l[1] = p),
          (l[2] = t))
      } else t = l[2]
      let _ = t
      if (0 === p.length) {
        let e
        return (
          l[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("div", {
                className: "px-row-x pt-2 text-sm text-secondary",
                children: (0, s.jsx)(Y.A, { id: "settings.search.noResults", defaultMessage: "No results found" }),
              })),
              (l[5] = e))
            : (e = l[5]),
          e
        )
      }
      if (
        l[6] !== _ ||
        l[7] !== o ||
        l[8] !== c ||
        l[9] !== u ||
        l[10] !== g ||
        l[11] !== m ||
        l[12] !== y ||
        l[13] !== p
      ) {
        let e
        ;(l[15] !== _ || l[16] !== o || l[17] !== c || l[18] !== u || l[19] !== g || l[20] !== m || l[21] !== y
          ? ((e = (e, t) => {
              if ("action" === e.kind)
                return (0, s.jsx)(
                  ep.jl,
                  {
                    "aria-haspopup": "dialog",
                    "data-list-navigation-item": "true",
                    icon: e5,
                    trailing: e2,
                    isActive: t === c,
                    label: e.label,
                    onClick: () => g(e),
                  },
                  e.id,
                )
              if ("external" === e.kind)
                return (0, s.jsx)(
                  ep.jl,
                  {
                    excludeFromNavigation: !0,
                    "aria-current": !1,
                    "aria-label": e.label,
                    "data-list-navigation-item": "true",
                    icon: e.icon,
                    isActive: t === c,
                    label: e.label,
                    onClick: (t) => {
                      ;(0, h.PQ)({
                        event: t,
                        href: e.href,
                        initiator: "open_in_browser_bridge",
                        openTarget: "external-browser",
                      })
                    },
                    trailing: (0, s.jsx)(ee.g, {
                      size: "secondary",
                      className: "text-secondary opacity-50",
                      href: e.href,
                      openTarget: "external-browser",
                    }),
                  },
                  e.id,
                )
              let a = (0, eL.y)("section" === e.kind ? e.panelSlug : e.sectionSlug, y),
                n = () => {
                  "section" === e.kind && (0, eT.OU)(e.panelSlug).catch(ta)
                },
                i = e.label === e.panelLabel,
                l =
                  "plugin" === e.kind
                    ? e === _
                    : null == _ && e.panelSlug === o && ("teams" !== e.sectionSlug || null == m)
              return (0, s.jsxs)(
                r.Fragment,
                {
                  children: [
                    (0, s.jsx)(ep.jl, {
                      "aria-current": !!l && "page",
                      "aria-label": i
                        ? e.label
                        : u.formatMessage(
                            { id: "settings.search.result.ariaLabel", defaultMessage: "{destination}, {panel}" },
                            { destination: e.label, panel: e.panelLabel },
                          ),
                      "data-list-navigation-item": "true",
                      description: i ? void 0 : e.panelLabel,
                      icon: 16 in a.component ? (0, s.jsx)(ei.b5, { icon: a.component }) : a.component,
                      iconAssetSource: a.navigation,
                      isActive: t === c,
                      label: e.label,
                      onClick: () => g(e),
                      onFocus: n,
                      onPointerEnter: n,
                    }),
                    "section" === e.kind && "teams" === e.sectionSlug && null != m
                      ? (0, s.jsx)(ej, { hideTitle: !0, onSelectTeam: m })
                      : null,
                  ],
                },
                e.id,
              )
            }),
            (l[15] = _),
            (l[16] = o),
            (l[17] = c),
            (l[18] = u),
            (l[19] = g),
            (l[20] = m),
            (l[21] = y),
            (l[22] = e))
          : (e = l[22]),
          (a = p.map(e)),
          (l[6] = _),
          (l[7] = o),
          (l[8] = c),
          (l[9] = u),
          (l[10] = g),
          (l[11] = m),
          (l[12] = y),
          (l[13] = p),
          (l[14] = a))
      } else a = l[14]
      return (
        l[23] !== a
          ? ((i = (0, s.jsx)("div", { children: (0, s.jsx)(ep.c0, { itemSpacing: "default", children: a }) })),
            (l[23] = a),
            (l[24] = i))
          : (i = l[24]),
        i
      )
    }
    function ta() {}
    function ts() {
      return Promise.all([a.e(284258), a.e(905476)]).then(() => a("IgyW"))
    }
    var tn = a("b8kl"),
      ti = a("qUPv"),
      tl = a("SOLA"),
      to = a("jwbD"),
      tr = a("laUo"),
      tc = a("ReGc"),
      td = a("QIlL"),
      tu = a("Rwkw")
    let tg = {
      settings_sidebar: i.CodexGiftCardPurchaseEntryPoint.CODEX_GIFT_CARD_PURCHASE_ENTRY_POINT_SETTINGS_SIDEBAR,
      settings_search: i.CodexGiftCardPurchaseEntryPoint.CODEX_GIFT_CARD_PURCHASE_ENTRY_POINT_SETTINGS_SEARCH,
    }
    function tm(e) {
      let t,
        a,
        i = (0, n.c)(8),
        l = (0, g.As)()
      return (
        i[0] !== l.accountId || i[1] !== l.authMethod || i[2] !== l.computeResidency || i[3] !== l.userId
          ? ((t = JSON.stringify([l.authMethod, l.accountId, l.userId, l.computeResidency])),
            (i[0] = l.accountId),
            (i[1] = l.authMethod),
            (i[2] = l.computeResidency),
            (i[3] = l.userId),
            (i[4] = t))
          : (t = i[4]),
        i[5] !== e || i[6] !== t ? ((a = (0, s.jsx)(tp, { ...e }, t)), (i[5] = e), (i[6] = t), (i[7] = a)) : (a = i[7]),
        a
      )
    }
    function tp(e) {
      let t,
        a,
        L,
        E,
        N,
        P,
        O,
        D,
        H,
        U,
        G,
        F,
        V,
        Q,
        B,
        Y,
        q,
        K,
        W,
        $,
        J,
        X,
        ee,
        et,
        ea,
        es,
        en,
        ei,
        el,
        eo,
        er = (0, n.c)(121),
        { children: ec } = e,
        ed = (0, l.gh)(x.u),
        eu = (0, r.useRef)(!1)
      er[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (e) => {
            if (!eu.current) return
            let t = e?.querySelector('button[aria-pressed="true"]')
            null != t && ((eu.current = !1), t.focus())
          }),
          (er[0] = t))
        : (t = er[0])
      let eg = t,
        em = (0, l.Ul)(m.dP),
        ep = (0, c.A)(),
        ef = (0, d.Zp)(),
        ey = (0, d.zy)(),
        e_ = (0, r.useContext)(A.x),
        { connectedRemoteConnections: eb, selectedHostId: ev, setSelectedHostId: ew } = (0, R.D8)(),
        ek = (0, d.RQ)("/settings/:section/*"),
        ex = (0, d.RQ)(o.jvT),
        eC = ek?.params.section ?? null,
        eI = (0, l._U)(y.H, ev),
        eM =
          null != eI &&
          eI.server === ex?.params.server &&
          ("readTool" in eI ? eI.readTool : eI.tool.name) === ex.params.toolName
      er[1] !== ey.search || er[2] !== eC
        ? ((a = "usage" === eC ? (0, b.yx)(new URLSearchParams(ey.search).get("tab")) : eC),
          (er[1] = ey.search),
          (er[2] = eC),
          (er[3] = a))
        : (a = er[3])
      let ej = a,
        eA = "local" === (0, C.Qz)(ev).kind,
        eR = (0, td.X)("time-management" === ej ? "safety" : ej, eA, ev, ey.search),
        {
          activeSettingsSection: ez,
          canBuyGiftCard: eS,
          settingsNavigationSections: eT,
          visibleSettingsSections: eL,
        } = eR,
        eE = (function (e) {
          let t,
            a,
            s,
            i = (0, n.c)(8),
            o = (0, eh.Ou)("284175684"),
            { accountId: r, authMethod: c, isLoading: d } = (0, g.As)()
          i[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { preview: !1 }), (i[0] = t)) : (t = i[0])
          let { data: u } = (0, Z.YL)(void 0, t),
            m = (0, l.Ul)(tc.a)?.data
          if (null == m || d || !(0, to.TE)(c) || e !== C.fI) return null
          i[1] !== u || i[2] !== r || i[3] !== m.chatGptDesktopAuthOrigin
            ? ((a = (0, tr.VD)(u, r, m.chatGptDesktopAuthOrigin)),
              (i[1] = u),
              (i[2] = r),
              (i[3] = m.chatGptDesktopAuthOrigin),
              (i[4] = a))
            : (a = i[4])
          let p = a
          return (
            i[5] !== o || i[6] !== p
              ? ((s = null != p && o.get("show_billing_settings_link", !1) ? p : null),
                (i[5] = o),
                (i[6] = p),
                (i[7] = s))
              : (s = i[7]),
            s
          )
        })(ev),
        eN = eR.showUsageOnlyLabel || null != eE,
        eP = (0, l.Ul)(I.uH),
        eO = null != e_ || eP,
        eD = (0, l.Ul)(tl.g_).size > 0,
        eH = (0, r.useRef)(!1),
        [eU, eG] = (0, r.useState)(null)
      er[4] !== ep ? ((L = ep.formatMessage(tl.Km)), (er[4] = ep), (er[5] = L)) : (L = er[5])
      let eF = L
      er[6] !== e_ || er[7] !== eD || er[8] !== ed || er[9] !== ev
        ? ((E = (e) => {
            ;((0, R.aY)(ed, ev), !eD || (null != e_ && ed.get(tl.nJ)))
              ? e()
              : eG(() => () => {
                  ;(0, tl.qm)(ed, e)
                })
          }),
          (er[6] = e_),
          (er[7] = eD),
          (er[8] = ed),
          (er[9] = ev),
          (er[10] = E))
        : (E = er[10])
      let eV = E
      ;(er[11] !== eV ? ((N = () => eV), (er[11] = eV), (er[12] = N)) : (N = er[12]),
        (0, r.useImperativeHandle)(e_?.navigationGuard ?? null, N),
        er[13] !== eD
          ? ((P = () => {}), (O = [eD]), (er[13] = eD), (er[14] = P), (er[15] = O))
          : ((P = er[14]), (O = er[15])),
        (0, r.useEffect)(P, O),
        er[16] !== e_ || er[17] !== eD || er[18] !== eF
          ? ((D = () => {}), (er[16] = e_), (er[17] = eD), (er[18] = eF), (er[19] = D))
          : (D = er[19]),
        er[20] !== e_ || er[21] !== eD || er[22] !== ey || er[23] !== eF
          ? ((H = [e_, eD, ey, eF]), (er[20] = e_), (er[21] = eD), (er[22] = ey), (er[23] = eF), (er[24] = H))
          : (H = er[24]),
        (0, r.useEffect)(D, H),
        er[25] !== e_ || er[26] !== ey.key || er[27] !== ey.state || er[28] !== ef || er[29] !== eV || er[30] !== ed
          ? ((U = () => {
              eV(() => {
                if (null != e_) return void e_.onClose()
                let e = ed.get(j._Q),
                  t = ed.get(w.lj),
                  a = t?.entries[t.index]
                if (
                  (0, tn.VX)(ey.state) ||
                  (null != e && a?.key === ey.key && !a.hasUnknownPredecessor && t?.entries[t.index - 1]?.key === e)
                ) {
                  ;((eH.current = !0), ef(-1))
                  return
                }
                ef(ed.get(j.IB) ?? "/", { replace: !0 })
              })
            }),
            (er[25] = e_),
            (er[26] = ey.key),
            (er[27] = ey.state),
            (er[28] = ef),
            (er[29] = eV),
            (er[30] = ed),
            (er[31] = U))
          : (U = er[31]))
      let eQ = U
      er[32] !== eb || er[33] !== ep || er[34] !== eV || er[35] !== ev || er[36] !== ew
        ? ((G =
            null != eb && eb.length > 0
              ? (0, s.jsx)(z.r, {
                  align: "end",
                  connectedRemoteConnections: eb,
                  contentWidth: "sidebar",
                  localIcon: v,
                  localLabel: ep.formatMessage({
                    id: "settings.hostDropdown.allSettings",
                    defaultMessage: "All settings",
                  }),
                  onSelectHost: (e) => {
                    e !== ev &&
                      eV(() => {
                        ew(e)
                      })
                  },
                  selectedHostId: ev,
                  showConnectedIndicator: !0,
                  triggerVariant: "filter",
                })
              : null),
          (er[32] = eb),
          (er[33] = ep),
          (er[34] = eV),
          (er[35] = ev),
          (er[36] = ew),
          (er[37] = G))
        : (G = er[37])
      let eB = G
      er[38] !== eA || er[39] !== eV || er[40] !== ew
        ? ((F = eA
            ? void 0
            : () => {
                eV(() => {
                  ew(C.fI)
                })
              }),
          (er[38] = eA),
          (er[39] = eV),
          (er[40] = ew),
          (er[41] = F))
        : (F = er[41])
      let eY = F
      er[42] !== ez ||
      er[43] !== e_ ||
      er[44] !== ex ||
      er[45] !== ey.pathname ||
      er[46] !== ey.search ||
      er[47] !== ey.state ||
      er[48] !== ef ||
      er[49] !== eV ||
      er[50] !== ed ||
      er[51] !== eT
        ? ((V = (e, t, a, s) => {
            let n = void 0 !== t && t,
              l = void 0 !== s && s,
              o = eT.find((t) => t.slug === e)?.appRoute,
              r = null != o,
              c = r ? o : (a ?? eZ(e, eT).path)
            if (
              e === ez &&
              !r &&
              null == ex &&
              (null == a || `${ey.pathname}${ey.search}` === a) &&
              ("teams" !== e || "/settings/teams" === ey.pathname)
            ) {
              ;(null == e_ && l && (0, tu.S)(ed), null == e_ && ed.set(u.Nb, !1))
              return
            }
            let d = r && !1,
              g = () => {
                ;("profile" === e && (0, k.yy)(ed, i.CodexProfilePageEntrypointClicked, { source: "settings_page" }),
                  r
                    ? d
                      ? (0, h.E0)({
                          href: new URL(c, window.location.href).href,
                          disposition: "new-tab",
                          initiator: "open_in_browser_bridge",
                        })
                      : ef(c, { state: l ? { sidebarPrimaryContent: !0 } : void 0 })
                    : ((eu.current = n),
                      ef(c, { replace: null == e_, state: { ...ey.state, sidebarPrimaryContent: !!l || void 0 } })))
              }
            d ? g() : eV(g)
          }),
          (er[42] = ez),
          (er[43] = e_),
          (er[44] = ex),
          (er[45] = ey.pathname),
          (er[46] = ey.search),
          (er[47] = ey.state),
          (er[48] = ef),
          (er[49] = eV),
          (er[50] = ed),
          (er[51] = eT),
          (er[52] = V))
        : (V = er[52])
      let eq = V
      er[53] !== ey || er[54] !== ef || er[55] !== eV || er[56] !== ej || er[57] !== ek
        ? ((Q = (e, t, a) => {
            if ("teams" === ej && ek?.params["*"] === e) {
              ;(ef(ey, { replace: !0, state: { ...ey.state, sidebarPrimaryContent: !0 } }), a?.())
              return
            }
            eV(() => {
              ;(ef(
                { pathname: `/settings/teams/${encodeURIComponent(e)}`, search: "activity" === t ? "" : `?tab=${t}` },
                { replace: !0, state: { ...ey.state, sidebarPrimaryContent: !0 } },
              ),
                a?.())
            })
          }),
          (er[53] = ey),
          (er[54] = ef),
          (er[55] = eV),
          (er[56] = ej),
          (er[57] = ek),
          (er[58] = Q))
        : (Q = er[58])
      let eK = Q,
        eW = (0, r.useEffectEvent)(eQ)
      ;(er[59] !== eW
        ? ((B = () =>
            (0, p.zf)(
              "settings",
              (e) => {
                if ("keyboard_shortcut" !== e) return !1
                eW()
              },
              { isActive: tf },
            )),
          (er[59] = eW),
          (er[60] = B))
        : (B = er[60]),
        er[61] === Symbol.for("react.memo_cache_sentinel") ? ((Y = []), (er[61] = Y)) : (Y = er[61]),
        (0, r.useEffect)(B, Y),
        er[62] !== ez || er[63] !== eT || er[64] !== eL
          ? ((q =
              eL.some(th) && (0, M.E)(ez, "analytics", "consumer-view", "usage-code-review")
                ? "usage"
                : eZ(ez, eT).sectionSlug),
            (er[62] = ez),
            (er[63] = eT),
            (er[64] = eL),
            (er[65] = q))
          : (q = er[65]))
      let e$ = q
      ;("age" === e$ && (e$ = "account"),
        null != ex && (e$ = eM ? "rosalind" : "plugins-settings"),
        er[66] !== eT || er[67] !== eL
          ? ((K = (function ({ visibleSections: e, navigationSections: t }) {
              return e.filter(
                (e) =>
                  "local-environments" === e.slug ||
                  ("mcp-settings" === e.slug && t.some(({ slug: e }) => "plugins-settings" === e)) ||
                  t.includes(e),
              )
            })({ visibleSections: eL, navigationSections: eT })),
            (er[66] = eT),
            (er[67] = eL),
            (er[68] = K))
          : (K = er[68]),
        er[69] !== eS || er[70] !== ed
          ? ((W = eS
              ? (e) => {
                  let t = ed.get(w.Jw)
                  ;((0, k.yy)(ed, i.CodexGiftCardPurchaseEntrypointClicked, { entryPoint: tg[e] }),
                    (0, _.JH)(ed, e, () => ed.get(w.Jw) === t))
                }
              : void 0),
            (er[69] = eS),
            (er[70] = ed),
            (er[71] = W))
          : (W = er[71]),
        er[72] !== eq ? (($ = (e, t) => eq(e, !1, t, !0)), (er[72] = eq), (er[73] = $)) : ($ = er[73]),
        er[74] !== ef || er[75] !== eV
          ? ((J = (e) => {
              eV(() => {
                ef(e, { state: { sidebarPrimaryContent: !0 } })
              })
            }),
            (er[74] = ef),
            (er[75] = eV),
            (er[76] = J))
          : (J = er[76]))
      let eJ = eP ? void 0 : eQ
      er[77] !== eY ||
      er[78] !== em ||
      er[79] !== eE ||
      er[80] !== eK ||
      er[81] !== e$ ||
      er[82] !== ev ||
      er[83] !== eT ||
      er[84] !== eN ||
      er[85] !== eB ||
      er[86] !== K ||
      er[87] !== W ||
      er[88] !== $ ||
      er[89] !== J ||
      er[90] !== eJ ||
      er[91] !== eR.searchAvailability
        ? ((X = (0, s.jsx)(s.Fragment, {
            children: (0, s.jsx)(e3, {
              canCollapse: !1,
              codexMicroDeviceModel: em,
              desktopBillingHref: eE,
              showUsageOnlyLabel: eN,
              settingsSections: eT,
              searchableSections: K,
              activeSection: e$,
              onClearHostFilter: eY,
              searchAvailability: eR.searchAvailability,
              searchHostId: ev,
              sidebarHostSelector: eB,
              onBuyGiftCard: W,
              onSelect: $,
              onSelectPlugin: J,
              onSelectTeam: eK,
              onBack: eJ,
              groupSettingsSections: !0,
            }),
          })),
          (er[77] = eY),
          (er[78] = em),
          (er[79] = eE),
          (er[80] = eK),
          (er[81] = e$),
          (er[82] = ev),
          (er[83] = eT),
          (er[84] = eN),
          (er[85] = eB),
          (er[86] = K),
          (er[87] = W),
          (er[88] = $),
          (er[89] = J),
          (er[90] = eJ),
          (er[91] = eR.searchAvailability),
          (er[92] = X))
        : (X = er[92])
      let eX = X
      return (
        er[93] !== e_ || er[94] !== ep
          ? ((ee =
              null == e_ &&
              (0, s.jsx)(f.Q, {
                title: ep.formatMessage({ id: "settings.documentTitle", defaultMessage: "Settings" }),
              })),
            (er[93] = e_),
            (er[94] = ep),
            (er[95] = ee))
          : (ee = er[95]),
        er[96] !== eQ || er[97] !== eq || er[98] !== eN || er[99] !== eL
          ? ((et = {
              visibleSettingsSections: eL,
              showUsageOnlyLabel: eN,
              onClose: eQ,
              onSelectSection: eq,
              restoreUsageTabFocus: eg,
            }),
            (er[96] = eQ),
            (er[97] = eq),
            (er[98] = eN),
            (er[99] = eL),
            (er[100] = et))
          : (et = er[100]),
        er[101] !== ev || er[102] !== eX || er[103] !== eO || er[104] !== et || er[105] !== eR
          ? ((ea = {
              contextualNavigation: eX,
              selectedHostId: ev,
              slateLayout: eO,
              visibility: eR,
              outletContext: et,
            }),
            (er[101] = ev),
            (er[102] = eX),
            (er[103] = eO),
            (er[104] = et),
            (er[105] = eR),
            (er[106] = ea))
          : (ea = er[106]),
        er[107] !== ec || er[108] !== ea
          ? ((es = (0, s.jsx)(S.v, { value: ea, children: ec })), (er[107] = ec), (er[108] = ea), (er[109] = es))
          : (es = er[109]),
        er[110] !== eV || er[111] !== eX || er[112] !== es
          ? ((en = (0, s.jsx)(T.L, { sidebar: eX, requestNavigation: eV, children: es })),
            (er[110] = eV),
            (er[111] = eX),
            (er[112] = es),
            (er[113] = en))
          : (en = er[113]),
        er[114] === Symbol.for("react.memo_cache_sentinel")
          ? ((ei = () => {
              eG(null)
            }),
            (er[114] = ei))
          : (ei = er[114]),
        er[115] !== eU
          ? ((el = (0, s.jsx)(ti.W, { pendingNavigation: eU, onClearPendingNavigation: ei })),
            (er[115] = eU),
            (er[116] = el))
          : (el = er[116]),
        er[117] !== ee || er[118] !== en || er[119] !== el
          ? ((eo = (0, s.jsxs)(s.Fragment, { children: [ee, en, el] })),
            (er[117] = ee),
            (er[118] = en),
            (er[119] = el),
            (er[120] = eo))
          : (eo = er[120]),
        eo
      )
    }
    function th(e) {
      let { slug: t } = e
      return "usage" === t
    }
    function tf() {
      return !0
    }
  },
  b8kl(e, t, a) {
    var s = a("ASxG"),
      n = a("gBBO"),
      i = a("ZL1D")
    let l = s.Ikc({ accountId: s.YjP(), userId: s.YjP() }),
      o = s
        .Ikc({
          passkeyEnrollmentCompleted: s.euz(!0).optional(),
          pepperOnboardingPersonalization: s.euz(!0).optional(),
          pepperOnboardingAccountId: s.YjP().optional(),
          returnToPreviousHistoryEntry: s.euz(!0).optional(),
          securitySubviewHasParent: s.euz(!0).optional(),
          linkedAppDetailFromOverview: s.euz(!0).optional(),
          securityLinkedAppSelectionOwner: l.optional(),
          securitySessionReviewIntent: s
            .Ikc({ accountId: s.YjP(), userId: s.YjP(), recommendationAttempt: i.Ce.optional().catch(void 0) })
            .optional(),
          securityAddEmailIntent: s
            .Ikc({ accountId: s.YjP(), userId: s.YjP(), recommendationAttempt: i.Ce.optional().catch(void 0) })
            .optional(),
          workspaceRoot: s.YjP().min(1).nullable().optional(),
        })
        .loose()
    a.d(
      t,
      {},
      {
        Ei: function (e) {
          let t = o.safeParse(e)
          return t.success && Object.hasOwn(t.data, "workspaceRoot")
            ? { hasValue: !0, workspaceRoot: t.data.workspaceRoot ?? null }
            : { hasValue: !1, workspaceRoot: null }
        },
        Kn: function (e, t, a) {
          let s = o.safeParse(e)
          return s.success && (0, n.s)(s.data.securityAddEmailIntent, { accountId: t, userId: a })
        },
        Qt: function (e) {
          let t = o.safeParse(e)
          return t.success && !0 === t.data.securitySubviewHasParent
        },
        TK: function (e) {
          let t = o.safeParse(e)
          return t.success && !0 === t.data.passkeyEnrollmentCompleted
        },
        VX: function (e) {
          let t = o.safeParse(e)
          return t.success && !0 === t.data.returnToPreviousHistoryEntry
        },
        jC: function (e) {
          let t = o.safeParse(e)
          return t.success && !0 === t.data.linkedAppDetailFromOverview
        },
        lX: function (e) {
          let t = o.safeParse(e)
          if (!t.success || !t.data.securityAddEmailIntent) return e
          let a = { ...t.data }
          return (delete a.securityAddEmailIntent, a)
        },
        o3: function (e, t) {
          let a = o.safeParse(e)
          return {
            ...(a.success ? a.data : {}),
            securityLinkedAppSelectionOwner: t,
            linkedAppDetailFromOverview: void 0,
          }
        },
        qV: function (e) {
          let t = o.safeParse(e)
          return t.success ? t.data.securityLinkedAppSelectionOwner : void 0
        },
        tt: function (e) {
          let t = o.safeParse(e)
          return t.success && !0 === t.data.pepperOnboardingPersonalization
            ? (t.data.pepperOnboardingAccountId ?? null)
            : null
        },
        x9: function (e, t, a, s) {
          let i = o.safeParse(e),
            l = i.success ? i.data[t] : void 0
          return null != l && (0, n.s)(l, { accountId: a, userId: s }) ? l.recommendationAttempt : void 0
        },
        z7: function (e, t, a) {
          let s = o.safeParse(e)
          return s.success && (0, n.s)(s.data.securitySessionReviewIntent, { accountId: t, userId: a })
        },
      },
    )
  },
  qUPv(e, t, a) {
    var s = a("alUj"),
      n = a("niyd"),
      i = a("Uokk"),
      l = a("ygO2"),
      o = a("fUne"),
      r = a("mUDD")
    function c(e) {
      let t,
        a,
        c,
        d,
        u,
        g,
        m,
        p,
        h,
        f,
        y,
        _ = (0, n.c)(22),
        { open: b, onKeepEditing: v, onDiscard: w, onCloseAutoFocus: k } = e
      return (
        _[0] !== k ? ((t = { onCloseAutoFocus: k }), (_[0] = k), (_[1] = t)) : (t = _[1]),
        _[2] !== v
          ? ((a = (e) => {
              e || v()
            }),
            (_[2] = v),
            (_[3] = a))
          : (a = _[3]),
        _[4] !== w
          ? ((c = (e) => {
              ;(e.preventDefault(), w())
            }),
            (_[4] = w),
            (_[5] = c))
          : (c = _[5]),
        _[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsx)(o.L3, {
              children: (0, s.jsx)(i.A, {
                id: "settings.unsavedChanges.discardTitle",
                defaultMessage: "Discard changes?",
              }),
            })),
            (_[6] = d))
          : (d = _[6]),
        _[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)(r.OO, {
              children: (0, s.jsx)(r.c7, {
                title: d,
                subtitle: (0, s.jsx)(o.rr, {
                  children: (0, s.jsx)(i.A, {
                    id: "settings.unsavedChanges.discardDescription",
                    defaultMessage: "You have unsaved changes. If you leave now, your changes will be lost.",
                  }),
                }),
              }),
            })),
            (_[7] = u))
          : (u = _[7]),
        _[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, s.jsx)(i.A, { id: "settings.unsavedChanges.keepEditing", defaultMessage: "Keep editing" })),
            (_[8] = g))
          : (g = _[8]),
        _[9] !== v
          ? ((m = (0, s.jsx)(l.$, { color: "secondary", type: "button", onClick: v, children: g })),
            (_[9] = v),
            (_[10] = m))
          : (m = _[10]),
        _[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, s.jsx)(l.$, {
              color: "danger",
              type: "submit",
              children: (0, s.jsx)(i.A, { id: "settings.unsavedChanges.discard", defaultMessage: "Discard changes" }),
            })),
            (_[11] = p))
          : (p = _[11]),
        _[12] !== m
          ? ((h = (0, s.jsx)(r.OO, { children: (0, s.jsxs)(r.Es, { children: [m, p] }) })), (_[12] = m), (_[13] = h))
          : (h = _[13]),
        _[14] !== c || _[15] !== h
          ? ((f = (0, s.jsxs)(r.R4, { as: "form", onSubmit: c, children: [u, h] })),
            (_[14] = c),
            (_[15] = h),
            (_[16] = f))
          : (f = _[16]),
        _[17] !== b || _[18] !== t || _[19] !== f || _[20] !== a
          ? ((y = (0, s.jsx)(o.lG, {
              open: b,
              contentProps: t,
              showDialogClose: !1,
              size: "compact",
              onOpenChange: a,
              children: f,
            })),
            (_[17] = b),
            (_[18] = t),
            (_[19] = f),
            (_[20] = a),
            (_[21] = y))
          : (y = _[21]),
        y
      )
    }
    a.d(
      t,
      {},
      {
        W: function (e) {
          let t,
            a,
            i = (0, n.c)(7),
            { pendingNavigation: l, onClearPendingNavigation: o } = e,
            r = null != l
          return (
            i[0] !== o || i[1] !== l
              ? ((t = () => {
                  ;(o(), l?.())
                }),
                (i[0] = o),
                (i[1] = l),
                (i[2] = t))
              : (t = i[2]),
            i[3] !== o || i[4] !== r || i[5] !== t
              ? ((a = (0, s.jsx)(c, { open: r, onKeepEditing: o, onDiscard: t })),
                (i[3] = o),
                (i[4] = r),
                (i[5] = t),
                (i[6] = a))
              : (a = i[6]),
            a
          )
        },
        u: c,
      },
    )
  },
  nmAb(e, t, a) {
    var s = a("SPnB"),
      n = a("Bbed"),
      i = a("X6Vn")
    let l = (0, n._)(() =>
      a
        .e(8915)
        .then(() => a("gsXV"))
        .then((e) => e.TeamSetupDialog),
    )
    a.d(
      t,
      {},
      {
        j: function (e, t) {
          e.get(s.chatGptAuthenticatedAccountId$) === t.workspace_id &&
            (0, i.qf)(e, l, { accountId: t.workspace_id, team: t })
        },
      },
    )
  },
  YufQ(e, t, a) {
    a.d(t, { $: () => v })
    var s = a("alUj"),
      n = a("niyd"),
      i = a("fo2r"),
      l = a("AApV"),
      o = a("VsZQ"),
      r = a("Uokk"),
      c = a("ygO2"),
      d = a("bVeK"),
      u = a("nzx4"),
      g = a("RNul"),
      m = a("VAbi"),
      p = a("v0Bz"),
      h = a("qaaZ"),
      f = a("oyQi"),
      y = a("H5Qk")
    let _ = {
      teams_human_robot_high_five: {
        categoryId: "people",
        label: (0, y.zR)({
          id: "teams.icons.teams_human_robot_high_five",
          defaultMessage: "Human and robot high five",
        }),
        keywords: ["teamwork", "collaboration", "robot", "ai", "high five"],
      },
      teams_round_meeting_table: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.teams_round_meeting_table", defaultMessage: "Meeting table" }),
        keywords: ["teamwork", "meeting", "table", "discussion", "collaboration"],
      },
      teams_relay_baton_handoff: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.teams_relay_baton_handoff", defaultMessage: "Relay baton" }),
        keywords: ["teamwork", "relay", "baton", "handoff", "coordination"],
      },
      teams_penguin_huddle: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.teams_penguin_huddle", defaultMessage: "Penguin huddle" }),
        keywords: ["teamwork", "penguin", "huddle", "community", "animal"],
      },
      teams_geese_formation: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.teams_geese_formation", defaultMessage: "Flying geese" }),
        keywords: ["teamwork", "geese", "birds", "flight", "formation"],
      },
      teams_honeycomb_cluster: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.teams_honeycomb_cluster", defaultMessage: "Honeycomb" }),
        keywords: ["teamwork", "honeycomb", "bees", "community", "network"],
      },
      teams_shared_knowledge_bookends: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.teams_shared_knowledge_bookends", defaultMessage: "Bookends" }),
        keywords: ["teamwork", "knowledge", "books", "library", "learning"],
      },
      teams_sticky_notes: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.teams_sticky_notes", defaultMessage: "Sticky notes" }),
        keywords: ["teamwork", "notes", "brainstorm", "ideas", "planning"],
      },
      productivity_calendar_page: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_calendar_page", defaultMessage: "Calendar" }),
        keywords: ["calendar", "schedule", "planning", "date"],
      },
      productivity_chat_message: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_chat_message", defaultMessage: "Chat message" }),
        keywords: ["chat", "message", "communication", "conversation"],
      },
      productivity_completed_task: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_completed_task", defaultMessage: "Completed task" }),
        keywords: ["task", "check", "done", "complete", "checklist"],
      },
      productivity_email_message: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_email_message", defaultMessage: "Email" }),
        keywords: ["email", "mail", "inbox", "message"],
      },
      productivity_focus_timer: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_focus_timer", defaultMessage: "Focus timer" }),
        keywords: ["focus", "timer", "time", "productivity"],
      },
      productivity_meeting_clock: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_meeting_clock", defaultMessage: "Meeting clock" }),
        keywords: ["meeting", "clock", "time", "schedule"],
      },
      productivity_notification_bell: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_notification_bell", defaultMessage: "Notification bell" }),
        keywords: ["notification", "bell", "alert", "reminder"],
      },
      productivity_presentation_board: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_presentation_board", defaultMessage: "Presentation board" }),
        keywords: ["presentation", "slides", "board", "teaching"],
      },
      productivity_project_kanban: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_project_kanban", defaultMessage: "Project board" }),
        keywords: ["project", "kanban", "board", "tasks", "planning"],
      },
      productivity_video_call_camera: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.productivity_video_call_camera", defaultMessage: "Video call" }),
        keywords: ["video", "call", "camera", "meeting"],
      },
      software_api_connector: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.software_api_connector", defaultMessage: "API connector" }),
        keywords: ["api", "connector", "integration", "software", "developer"],
      },
      software_bug: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.software_bug", defaultMessage: "Software bug" }),
        keywords: ["bug", "software", "debug", "testing", "quality"],
      },
      software_code_brackets: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.software_code_brackets", defaultMessage: "Code brackets" }),
        keywords: ["code", "brackets", "software", "developer", "engineering"],
      },
      software_release_package: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.software_release_package", defaultMessage: "Release package" }),
        keywords: ["release", "package", "shipping", "software", "delivery"],
      },
      software_server_rack: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.software_server_rack", defaultMessage: "Server rack" }),
        keywords: ["server", "infrastructure", "hosting", "backend", "software"],
      },
      software_system_gear: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.software_system_gear", defaultMessage: "System gear" }),
        keywords: ["system", "gear", "settings", "operations", "software"],
      },
      software_terminal_window: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.software_terminal_window", defaultMessage: "Terminal" }),
        keywords: ["terminal", "command", "shell", "developer", "software"],
      },
      software_version_branch: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.software_version_branch", defaultMessage: "Version branch" }),
        keywords: ["version", "branch", "git", "code", "software"],
      },
      ai_audio_transcriber: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.ai_audio_transcriber", defaultMessage: "Audio transcription" }),
        keywords: ["ai", "audio", "transcription", "speech", "recording"],
      },
      ai_automation_gear: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.ai_automation_gear", defaultMessage: "Automation gear" }),
        keywords: ["ai", "automation", "gear", "workflow", "operations"],
      },
      ai_chatbot_orb: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.ai_chatbot_orb", defaultMessage: "Chatbot" }),
        keywords: ["ai", "chatbot", "assistant", "conversation"],
      },
      ai_generated_image: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.ai_generated_image", defaultMessage: "Generated image" }),
        keywords: ["ai", "image", "generation", "picture", "art"],
      },
      ai_model_cube: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.ai_model_cube", defaultMessage: "Model cube" }),
        keywords: ["ai", "model", "cube", "machine learning"],
      },
      ai_neural_network: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.ai_neural_network", defaultMessage: "Neural network" }),
        keywords: ["ai", "neural", "network", "machine learning", "research"],
      },
      data_analytics_dashboard: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.data_analytics_dashboard", defaultMessage: "Analytics dashboard" }),
        keywords: ["analytics", "dashboard", "data", "metrics", "reporting"],
      },
      data_analytics_database: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.data_analytics_database", defaultMessage: "Database" }),
        keywords: ["database", "data", "storage", "analytics"],
      },
      data_analytics_spreadsheet: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.data_analytics_spreadsheet", defaultMessage: "Spreadsheet" }),
        keywords: ["spreadsheet", "data", "table", "analysis"],
      },
      data_analytics_pie_chart: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.data_analytics_pie_chart", defaultMessage: "Pie chart" }),
        keywords: ["pie", "chart", "data", "analytics", "proportion"],
      },
      data_analytics_scatter_plot: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.data_analytics_scatter_plot", defaultMessage: "Scatter plot" }),
        keywords: ["scatter", "plot", "data", "analytics", "research"],
      },
      data_analytics_forecast_trend: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.data_analytics_forecast_trend", defaultMessage: "Forecast trend" }),
        keywords: ["forecast", "trend", "data", "analytics", "prediction"],
      },
      data_analytics_data_magnifier: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.data_analytics_data_magnifier", defaultMessage: "Data magnifier" }),
        keywords: ["data", "magnifier", "search", "analysis", "research"],
      },
      data_analytics_business_report: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.data_analytics_business_report", defaultMessage: "Business report" }),
        keywords: ["business", "report", "data", "analytics", "results"],
      },
      design_color_wheel: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.design_color_wheel", defaultMessage: "Color wheel" }),
        keywords: ["design", "color", "wheel", "palette", "art"],
      },
      design_color_swatches: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.design_color_swatches", defaultMessage: "Color swatches" }),
        keywords: ["design", "color", "swatches", "palette", "branding"],
      },
      design_typography_block: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.design_typography_block", defaultMessage: "Typography" }),
        keywords: ["design", "typography", "font", "letter", "text"],
      },
      design_vector_pen_tool: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.design_vector_pen_tool", defaultMessage: "Vector pen" }),
        keywords: ["design", "vector", "pen", "drawing", "illustration"],
      },
      design_layer_stack: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.design_layer_stack", defaultMessage: "Design layers" }),
        keywords: ["design", "layers", "stack", "composition"],
      },
      design_image_editing_photo_pencil: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.design_image_editing_photo_pencil", defaultMessage: "Photo editing" }),
        keywords: ["design", "image", "photo", "editing", "pencil"],
      },
      art_craft_artist_palette: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.art_craft_artist_palette", defaultMessage: "Artist palette" }),
        keywords: ["art", "craft", "palette", "painting", "creative"],
      },
      art_craft_colored_pencils: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.art_craft_colored_pencils", defaultMessage: "Colored pencils" }),
        keywords: ["art", "craft", "pencils", "drawing", "creative"],
      },
      career_handshake: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.career_handshake", defaultMessage: "Handshake" }),
        keywords: ["career", "handshake", "partnership", "agreement", "teamwork"],
      },
      career_target: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.career_target", defaultMessage: "Target" }),
        keywords: ["career", "target", "goal", "objective", "focus"],
      },
      career_project_roadmap: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.career_project_roadmap", defaultMessage: "Project roadmap" }),
        keywords: ["career", "project", "roadmap", "strategy", "planning"],
      },
      career_team_avatars: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.career_team_avatars", defaultMessage: "Team members" }),
        keywords: ["career", "team", "members", "people", "community"],
      },
      work_office_laptop: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.work_office_laptop", defaultMessage: "Laptop" }),
        keywords: ["work", "office", "laptop", "computer", "technology"],
      },
      work_office_employee_badge: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.work_office_employee_badge", defaultMessage: "Employee badge" }),
        keywords: ["work", "office", "employee", "badge", "identity"],
      },
      work_office_desk_notebook: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.work_office_desk_notebook", defaultMessage: "Desk notebook" }),
        keywords: ["work", "office", "notebook", "notes", "writing"],
      },
      work_office_work_briefcase: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.work_office_work_briefcase", defaultMessage: "Briefcase" }),
        keywords: ["work", "office", "briefcase", "business", "career"],
      },
      finance_growth_chart: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.finance_growth_chart", defaultMessage: "Growth chart" }),
        keywords: ["finance", "growth", "chart", "business", "revenue"],
      },
      security_shield: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.security_shield", defaultMessage: "Security shield" }),
        keywords: ["security", "shield", "protection", "trust", "safety"],
      },
      security_passkey: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.security_passkey", defaultMessage: "Passkey" }),
        keywords: ["security", "passkey", "key", "login", "authentication"],
      },
      security_fingerprint: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.security_fingerprint", defaultMessage: "Fingerprint" }),
        keywords: ["security", "fingerprint", "identity", "authentication"],
      },
      finance_piggy_bank: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.finance_piggy_bank", defaultMessage: "Piggy bank" }),
        keywords: ["finance", "piggy bank", "savings", "budget", "money"],
      },
      finance_stack_of_coins: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.finance_stack_of_coins", defaultMessage: "Coins" }),
        keywords: ["finance", "coins", "money", "budget", "savings"],
      },
      finance_invoice: {
        categoryId: "people",
        label: (0, y.zR)({ id: "teams.icons.finance_invoice", defaultMessage: "Invoice" }),
        keywords: ["finance", "invoice", "billing", "payment", "business"],
      },
      science_astronomy_telescope: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.science_astronomy_telescope", defaultMessage: "Telescope" }),
        keywords: ["science", "astronomy", "telescope", "space", "exploration"],
      },
      science_atom_model: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.science_atom_model", defaultMessage: "Atom" }),
        keywords: ["science", "atom", "physics", "research"],
      },
      science_dna_helix: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.science_dna_helix", defaultMessage: "DNA helix" }),
        keywords: ["science", "dna", "biology", "genetics", "research"],
      },
      science_lab_flask: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.science_lab_flask", defaultMessage: "Lab flask" }),
        keywords: ["science", "lab", "flask", "chemistry", "experiment"],
      },
      science_rocket_ship: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.science_rocket_ship", defaultMessage: "Rocket" }),
        keywords: ["science", "rocket", "space", "launch", "exploration"],
      },
      science_ringed_planet: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.science_ringed_planet", defaultMessage: "Ringed planet" }),
        keywords: ["science", "planet", "space", "saturn", "astronomy"],
      },
      science_space_satellite: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.science_space_satellite", defaultMessage: "Satellite" }),
        keywords: ["science", "satellite", "space", "orbit", "communication"],
      },
      education_microscope: {
        categoryId: "technology",
        label: (0, y.zR)({ id: "teams.icons.education_microscope", defaultMessage: "Microscope" }),
        keywords: ["education", "science", "microscope", "research", "biology"],
      },
      animal_butterfly: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.animal_butterfly", defaultMessage: "Butterfly" }),
        keywords: ["animal", "butterfly", "nature", "wings", "transformation"],
      },
      animal_dolphin: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.animal_dolphin", defaultMessage: "Dolphin" }),
        keywords: ["animal", "dolphin", "ocean", "sea", "nature"],
      },
      animal_elephant: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.animal_elephant", defaultMessage: "Elephant" }),
        keywords: ["animal", "elephant", "wildlife", "nature"],
      },
      animal_honey_bee: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.animal_honey_bee", defaultMessage: "Honeybee" }),
        keywords: ["animal", "bee", "honey", "nature", "teamwork"],
      },
      animal_ladybug: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.animal_ladybug", defaultMessage: "Ladybug" }),
        keywords: ["animal", "ladybug", "insect", "nature", "garden"],
      },
      animal_owl: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.animal_owl", defaultMessage: "Owl" }),
        keywords: ["animal", "owl", "bird", "nature", "wisdom"],
      },
      animal_sea_turtle: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.animal_sea_turtle", defaultMessage: "Sea turtle" }),
        keywords: ["animal", "turtle", "ocean", "sea", "nature"],
      },
      animal_tiger: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.animal_tiger", defaultMessage: "Tiger" }),
        keywords: ["animal", "tiger", "cat", "wildlife", "nature"],
      },
      pet_cat_face: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.pet_cat_face", defaultMessage: "Cat" }),
        keywords: ["pet", "cat", "animal", "kitten"],
      },
      pet_dog_face: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.pet_dog_face", defaultMessage: "Dog" }),
        keywords: ["pet", "dog", "animal", "puppy"],
      },
      environment_science_recycling_loop: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.environment_science_recycling_loop", defaultMessage: "Recycling" }),
        keywords: ["environment", "recycling", "sustainability", "reuse", "nature"],
      },
      weather_rainbow: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.weather_rainbow", defaultMessage: "Rainbow" }),
        keywords: ["weather", "rainbow", "color", "nature"],
      },
      weather_sunny_forecast: {
        categoryId: "nature",
        label: (0, y.zR)({ id: "teams.icons.weather_sunny_forecast", defaultMessage: "Sunshine" }),
        keywords: ["weather", "sun", "sunny", "forecast", "nature"],
      },
      drink_coffee_cup: {
        categoryId: "food",
        label: (0, y.zR)({ id: "teams.icons.drink_coffee_cup", defaultMessage: "Coffee cup" }),
        keywords: ["drink", "coffee", "cup", "cafe", "break"],
      },
      entertainment_game_controller: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.entertainment_game_controller", defaultMessage: "Game controller" }),
        keywords: ["entertainment", "game", "controller", "gaming", "play"],
      },
      entertainment_puzzle_piece: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.entertainment_puzzle_piece", defaultMessage: "Puzzle piece" }),
        keywords: ["entertainment", "puzzle", "piece", "problem solving", "play"],
      },
      music_headphones: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.music_headphones", defaultMessage: "Headphones" }),
        keywords: ["music", "headphones", "audio", "listening", "sound"],
      },
      music_note: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.music_note", defaultMessage: "Music note" }),
        keywords: ["music", "note", "sound", "song"],
      },
      celebration_winner_trophy: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.celebration_winner_trophy", defaultMessage: "Trophy" }),
        keywords: ["celebration", "trophy", "winner", "award", "success"],
      },
      celebration_confetti_popper: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.celebration_confetti_popper", defaultMessage: "Confetti popper" }),
        keywords: ["celebration", "confetti", "party", "success", "launch"],
      },
      sport_soccer_ball: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.sport_soccer_ball", defaultMessage: "Soccer ball" }),
        keywords: ["sport", "soccer", "football", "ball", "team"],
      },
      sport_basketball: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.sport_basketball", defaultMessage: "Basketball" }),
        keywords: ["sport", "basketball", "ball", "team", "game"],
      },
      fitness_dumbbell: {
        categoryId: "activities",
        label: (0, y.zR)({ id: "teams.icons.fitness_dumbbell", defaultMessage: "Dumbbell" }),
        keywords: ["fitness", "dumbbell", "exercise", "strength", "health"],
      },
      place_mountain: {
        categoryId: "travel",
        label: (0, y.zR)({ id: "teams.icons.place_mountain", defaultMessage: "Mountain" }),
        keywords: ["place", "mountain", "nature", "adventure", "summit"],
      },
      travel_navigation_compass: {
        categoryId: "travel",
        label: (0, y.zR)({ id: "teams.icons.travel_navigation_compass", defaultMessage: "Compass" }),
        keywords: ["travel", "navigation", "compass", "direction", "exploration"],
      },
      travel_airplane: {
        categoryId: "travel",
        label: (0, y.zR)({ id: "teams.icons.travel_airplane", defaultMessage: "Airplane" }),
        keywords: ["travel", "airplane", "plane", "flight", "journey"],
      },
      travel_camera: {
        categoryId: "travel",
        label: (0, y.zR)({ id: "teams.icons.travel_camera", defaultMessage: "Camera" }),
        keywords: ["travel", "camera", "photography", "photo", "creative"],
      },
      education_classroom_globe: {
        categoryId: "travel",
        label: (0, y.zR)({ id: "teams.icons.education_classroom_globe", defaultMessage: "Globe" }),
        keywords: ["education", "globe", "world", "earth", "global"],
      },
      food_meal_pizza_slice: {
        categoryId: "food",
        label: (0, y.zR)({ id: "teams.icons.food_meal_pizza_slice", defaultMessage: "Pizza slice" }),
        keywords: ["food", "meal", "pizza", "lunch", "party"],
      },
    }
    var b = a("nvO1")
    function v(e) {
      let t,
        a,
        i,
        r,
        g,
        m,
        p,
        h,
        y = (0, n.c)(30),
        {
          accountId: _,
          avatar: b,
          defaultOpen: v,
          disabled: k,
          modal: x,
          onSelect: C,
          placeholder: I,
          showEditIcon: M,
          size: j,
        } = e,
        A = void 0 !== k && k,
        R = void 0 !== x && x,
        z = void 0 !== M && M,
        S = void 0 === j ? "inline" : j,
        T = (0, o.A)(),
        [L, E] = (0, l.useState)(void 0 !== v && v)
      y[0] !== T
        ? ((t = T.formatMessage({ id: "settings.teams.avatar.choose", defaultMessage: "Choose team avatar" })),
          (y[0] = T),
          (y[1] = t))
        : (t = y[1])
      let N = t,
        P = L && !A,
        O = null == I ? "ghost" : "secondary",
        D = null == I ? "large" : "extraLarge"
      ;(y[2] !== b || y[3] !== I
        ? ((a = null == b && null != I ? I : (0, s.jsx)(f.n, { avatar: b, size: "large" })),
          (y[2] = b),
          (y[3] = I),
          (y[4] = a))
        : (a = y[4]),
        y[5] !== z ? ((i = z ? (0, s.jsx)(d.Npl, {}) : null), (y[5] = z), (y[6] = i)) : (i = y[6]),
        y[7] !== A || y[8] !== N || y[9] !== S || y[10] !== a || y[11] !== i || y[12] !== O || y[13] !== D
          ? ((r = (0, s.jsx)(u.Wv, {
              asChild: !0,
              children: (0, s.jsxs)(c.$, {
                className: "self-start",
                "aria-label": N,
                color: O,
                disabled: A,
                radius: D,
                size: S,
                children: [a, i],
              }),
            })),
            (y[7] = A),
            (y[8] = N),
            (y[9] = S),
            (y[10] = a),
            (y[11] = i),
            (y[12] = O),
            (y[13] = D),
            (y[14] = r))
          : (r = y[14]))
      let H = b?.avatar_id
      return (
        y[15] !== b?.avatar_id || y[16] !== C
          ? ((g = (e) => {
              ;(e.avatar_id !== b?.avatar_id && C(e), E(!1))
            }),
            (y[15] = b?.avatar_id),
            (y[16] = C),
            (y[17] = g))
          : (g = y[17]),
        y[18] !== _ || y[19] !== H || y[20] !== g
          ? ((m = (0, s.jsx)(w, { accountId: _, selectedId: H, onSelect: g })),
            (y[18] = _),
            (y[19] = H),
            (y[20] = g),
            (y[21] = m))
          : (m = y[21]),
        y[22] !== N || y[23] !== m
          ? ((p = (0, s.jsx)(u.hl, { className: "z-50 outline-hidden", "aria-label": N, unstyled: !0, children: m })),
            (y[22] = N),
            (y[23] = m),
            (y[24] = p))
          : (p = y[24]),
        y[25] !== R || y[26] !== r || y[27] !== p || y[28] !== P
          ? ((h = (0, s.jsxs)(u.AM, { modal: R, open: P, onOpenChange: E, children: [r, p] })),
            (y[25] = R),
            (y[26] = r),
            (y[27] = p),
            (y[28] = P),
            (y[29] = h))
          : (h = y[29]),
        h
      )
    }
    function w(e) {
      let t,
        a,
        l,
        d,
        u = (0, n.c)(15),
        { accountId: f, selectedId: y, onSelect: v } = e,
        w = (0, o.A)(),
        { data: k, error: x, refetch: C } = (0, i._U)(b.Vx, f)
      if (null == k) {
        let e
        return (
          u[0] !== x || u[1] !== C
            ? ((e = (0, s.jsx)(p.Q, {
                children: (0, s.jsx)("div", {
                  className: "flex items-center gap-2 p-2 text-sm text-secondary select-none",
                  role: "status",
                  children:
                    null == x
                      ? (0, s.jsxs)(s.Fragment, {
                          children: [
                            (0, s.jsx)(g.y, {}),
                            (0, s.jsx)(r.A, {
                              id: "settings.teams.avatar.loading",
                              defaultMessage: "Loading avatars\u2026",
                            }),
                          ],
                        })
                      : (0, s.jsxs)("div", {
                          className: "flex flex-col gap-2",
                          children: [
                            (0, s.jsx)(r.A, {
                              id: "settings.teams.avatar.loadError",
                              defaultMessage: "Couldn't load avatars",
                            }),
                            (0, s.jsx)(c.$, {
                              color: "secondary",
                              onClick: () => void C(),
                              children: (0, s.jsx)(r.A, { ...h.T.retry }),
                            }),
                          ],
                        }),
                }),
              })),
              (u[0] = x),
              (u[1] = C),
              (u[2] = e))
            : (e = u[2]),
          e
        )
      }
      if (u[3] !== k.items || u[4] !== w) {
        var I
        ;((I = k.items),
          (t = I.flatMap((e) => {
            let t = _[e.avatar_id]
            return null == t || null == e.url
              ? []
              : [
                  {
                    kind: "teamIcon",
                    value: e.avatar_id,
                    metadata: {
                      categoryId: t.categoryId,
                      label: w.formatMessage(t.label),
                      keywords: t.keywords,
                      url: e.url,
                    },
                  },
                ]
          })),
          (u[3] = k.items),
          (u[4] = w),
          (u[5] = t))
      } else t = u[5]
      return (
        u[6] !== y || u[7] !== t
          ? ((a = { teamIcons: { selectedIcon: y, choices: t } }), (u[6] = y), (u[7] = t), (u[8] = a))
          : (a = u[8]),
        u[9] !== k.items || u[10] !== v
          ? ((l = (e) => {
              if ("teamIcon" !== e.kind) return
              let t = k.items.find((t) => t.avatar_id === e.value)
              null != t && v(t)
            }),
            (u[9] = k.items),
            (u[10] = v),
            (u[11] = l))
          : (l = u[11]),
        u[12] !== a || u[13] !== l
          ? ((d = (0, s.jsx)(m.T, { capabilities: a, onSelect: l })), (u[12] = a), (u[13] = l), (u[14] = d))
          : (d = u[14]),
        d
      )
    }
  },
  rYAI(e, t, a) {
    var s = a("fo2r"),
      n = a("SPnB"),
      i = a("OFP1"),
      l = a("OWtl"),
      o = a("OMIV")
    let r = (0, s.i1)(l.u, (e, { get: t }) => {
      if (!t(o.JW, "105093358")) return null
      if (t(n.chatGptAuthenticatedAccountId$) !== e) return "unavailable"
      let { data: a, isPending: s, isError: l } = t(i.Jk, e)
      return s
        ? "loading"
        : l || a?.permissions == null
          ? "unavailable"
          : a.permissions.includes("chatgpt.workspace.team.create")
            ? null
            : "denied"
    })
    a.d(t, {}, { j: r })
  },
  hTIG(e, t, a) {
    var s = a("alUj"),
      n = a("niyd"),
      i = a("fo2r"),
      l = a("AApV"),
      o = a("Uokk"),
      r = a("VsZQ"),
      c = a("H5Qk"),
      d = a("SPnB"),
      u = a("ygO2"),
      g = a("fUne"),
      m = a("mUDD"),
      p = a("bVeK"),
      h = a("zLIa"),
      f = a("kjQz"),
      y = a("OWtl"),
      _ = a("qaaZ"),
      b = a("YufQ"),
      v = a("nvO1"),
      w = a("soaw"),
      k = a("VDGE")
    function x(e) {
      let t,
        a,
        i,
        r,
        c,
        d,
        p,
        h,
        f,
        y,
        _,
        b,
        v,
        k = (0, n.c)(55),
        {
          title: x,
          description: C,
          submitLabel: I,
          secondaryLabel: M,
          showCancel: j,
          footerLeading: A,
          danger: R,
          onSubmit: z,
          onSuccess: S,
          onClose: T,
          onSkip: L,
          secondaryAction: E,
          getErrorMessage: N,
          validationError: P,
          children: O,
          contentProps: D,
          contentOverflow: H,
          size: U,
        } = e,
        G = void 0 === j || j,
        F = void 0 === U ? "compact" : U,
        V = (0, w.a)(),
        [Q, B] = (0, l.useState)(null),
        Y = "pending" === Q,
        q = Y ? null : (P ?? Q),
        K = !Y
      ;(k[0] !== Y || k[1] !== T
        ? ((t = (e) => {
            e || Y || T()
          }),
          (k[0] = Y),
          (k[1] = T),
          (k[2] = t))
        : (t = k[2]),
        k[3] !== N || k[4] !== V || k[5] !== Y || k[6] !== z || k[7] !== S
          ? ((a = (e) => {
              ;(e.preventDefault(),
                e.stopPropagation(),
                Y ||
                  null == z ||
                  (B("pending"),
                  z()
                    .then((e) => {
                      V() && (B(null), S(e))
                    })
                    .catch((e) => {
                      V() && B(N(e))
                    })))
            }),
            (k[3] = N),
            (k[4] = V),
            (k[5] = Y),
            (k[6] = z),
            (k[7] = S),
            (k[8] = a))
          : (a = k[8]),
        k[9] !== x ? ((i = (0, s.jsx)(g.L3, { children: x })), (k[9] = x), (k[10] = i)) : (i = k[10]),
        k[11] !== C
          ? ((r = null == C ? void 0 : (0, s.jsx)(g.rr, { children: C })), (k[11] = C), (k[12] = r))
          : (r = k[12]),
        k[13] !== i || k[14] !== r
          ? ((c = (0, s.jsx)(m.OO, { children: (0, s.jsx)(m.c7, { title: i, subtitle: r }) })),
            (k[13] = i),
            (k[14] = r),
            (k[15] = c))
          : (c = k[15]),
        k[16] !== O || k[17] !== Y ? ((d = O?.(Y)), (k[16] = O), (k[17] = Y), (k[18] = d)) : (d = k[18]),
        k[19] !== q
          ? ((p =
              null != q
                ? (0, s.jsx)(m.OO, {
                    children: (0, s.jsx)("div", {
                      className: "text-sm text-danger",
                      role: "alert",
                      children: (0, s.jsx)(o.A, { ...q }),
                    }),
                  })
                : null),
            (k[19] = q),
            (k[20] = p))
          : (p = k[20]),
        k[21] !== Y || k[22] !== E ? ((h = E?.(Y)), (k[21] = Y), (k[22] = E), (k[23] = h)) : (h = k[23]),
        k[24] !== Y || k[25] !== T || k[26] !== L || k[27] !== E || k[28] !== M || k[29] !== G
          ? ((f =
              (G && null == E) || null != L
                ? (0, s.jsx)(u.$, {
                    color: "secondary",
                    disabled: Y,
                    onClick: L ?? T,
                    type: "button",
                    children:
                      M ??
                      (null != L
                        ? (0, s.jsx)(o.A, { id: "settings.teams.setup.members.button.skip", defaultMessage: "Skip" })
                        : (0, s.jsx)(o.A, { id: "settings.teams.dialog.cancel", defaultMessage: "Cancel" })),
                  })
                : null),
            (k[24] = Y),
            (k[25] = T),
            (k[26] = L),
            (k[27] = E),
            (k[28] = M),
            (k[29] = G),
            (k[30] = f))
          : (f = k[30]))
      let Z = void 0 !== R && R ? "danger" : "primary",
        W = null == z
      return (
        k[31] !== Y || k[32] !== I || k[33] !== Z || k[34] !== W
          ? ((y = (0, s.jsx)(u.$, { color: Z, disabled: W, loading: Y, type: "submit", children: I })),
            (k[31] = Y),
            (k[32] = I),
            (k[33] = Z),
            (k[34] = W),
            (k[35] = y))
          : (y = k[35]),
        k[36] !== A || k[37] !== h || k[38] !== f || k[39] !== y
          ? ((_ = (0, s.jsx)(m.OO, { children: (0, s.jsxs)(m.Es, { children: [A, h, f, y] }) })),
            (k[36] = A),
            (k[37] = h),
            (k[38] = f),
            (k[39] = y),
            (k[40] = _))
          : (_ = k[40]),
        k[41] !== d || k[42] !== p || k[43] !== _ || k[44] !== a || k[45] !== c
          ? ((b = (0, s.jsxs)(m.R4, { as: "form", onSubmit: a, children: [c, d, p, _] })),
            (k[41] = d),
            (k[42] = p),
            (k[43] = _),
            (k[44] = a),
            (k[45] = c),
            (k[46] = b))
          : (b = k[46]),
        k[47] !== H || k[48] !== D || k[49] !== Y || k[50] !== F || k[51] !== b || k[52] !== K || k[53] !== t
          ? ((v = (0, s.jsx)(g.lG, {
              open: !0,
              contentOverflow: H,
              contentProps: D,
              shouldIgnoreClickOutside: Y,
              showDialogClose: K,
              size: F,
              onOpenChange: t,
              children: b,
            })),
            (k[47] = H),
            (k[48] = D),
            (k[49] = Y),
            (k[50] = F),
            (k[51] = b),
            (k[52] = K),
            (k[53] = t),
            (k[54] = v))
          : (v = k[54]),
        v
      )
    }
    function C(e) {
      return k.fk.hasStatus(e, 403) ? _.T.deleteForbidden : _.T.deleteError
    }
    a.d(
      t,
      {},
      {
        HU: function (e) {
          let t,
            a,
            l,
            r,
            c,
            d = (0, n.c)(15),
            { accountId: u, canDelete: g, team: m, onClose: p, onDeleted: h } = e,
            f = (0, i.gh)(y.u)
          ;(d[0] !== m.name
            ? ((t = (0, s.jsx)(o.A, {
                id: "settings.teams.delete.title",
                defaultMessage: "Delete {teamName}?",
                values: { teamName: m.name },
              })),
              (d[0] = m.name),
              (d[1] = t))
            : (t = d[1]),
            d[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, s.jsx)(o.A, {
                  id: "settings.teams.delete.description",
                  defaultMessage: "This team will be permanently deleted",
                })),
                (l = (0, s.jsx)(o.A, { ..._.T.delete })),
                (d[2] = a),
                (d[3] = l))
              : ((a = d[2]), (l = d[3])),
            d[4] !== u || d[5] !== g || d[6] !== h || d[7] !== f || d[8] !== m.id
              ? ((r = g
                  ? async () => {
                      ;(await f.get(v.jo).mutateAsync({ accountId: u, teamId: m.id }), h())
                    }
                  : void 0),
                (d[4] = u),
                (d[5] = g),
                (d[6] = h),
                (d[7] = f),
                (d[8] = m.id),
                (d[9] = r))
              : (r = d[9]))
          let b = g ? void 0 : _.T.deleteForbidden
          return (
            d[10] !== p || d[11] !== t || d[12] !== r || d[13] !== b
              ? ((c = (0, s.jsx)(x, {
                  danger: !0,
                  title: t,
                  description: a,
                  submitLabel: l,
                  getErrorMessage: C,
                  onClose: p,
                  onSuccess: p,
                  onSubmit: r,
                  validationError: b,
                })),
                (d[10] = p),
                (d[11] = t),
                (d[12] = r),
                (d[13] = b),
                (d[14] = c))
              : (c = d[14]),
            c
          )
        },
        Ik: x,
        c6: function (e) {
          let t,
            a,
            u,
            g,
            w,
            C,
            I,
            M,
            j = (0, n.c)(38),
            { accountId: A, team: R, onClose: z, onSaved: S } = e,
            T = (0, i.gh)(y.u),
            L = (0, r.A)(),
            [E, N] = (0, l.useState)(R?.name ?? ""),
            [P, O] = (0, l.useState)(R?.description ?? ""),
            [D, H] = (0, l.useState)()
          j[0] !== R
            ? ((t =
                null == R
                  ? { size: "iconLarge", label: "sr-only", rows: 3, variant: "compact" }
                  : { size: "medium", variant: "default" }),
              (j[0] = R),
              (j[1] = t))
            : (t = j[1])
          let U = t,
            G = null != R
          return (
            j[2] !== R
              ? ((a =
                  null == R
                    ? (0, s.jsx)(o.A, { id: "settings.teams.create.title", defaultMessage: "Create a team" })
                    : (0, s.jsx)(o.A, { ..._.T.edit })),
                (u =
                  null == R
                    ? (0, s.jsx)(o.A, { id: "settings.teams.create.submit", defaultMessage: "Create" })
                    : (0, s.jsx)(o.A, { id: "settings.teams.edit.submit", defaultMessage: "Save changes" })),
                (g = (e) =>
                  null == R && k.fk.hasStatus(e, 403)
                    ? (0, c.zR)({
                        id: "settings.teams.create.forbidden",
                        defaultMessage: "You don't have permission to create teams in this workspace",
                      })
                    : k.fk.hasStatus(e, 409)
                      ? _.T.nameConflict
                      : k.fk.hasStatus(e, 403)
                        ? _.T.saveForbidden
                        : _.T.saveError),
                (j[2] = R),
                (j[3] = a),
                (j[4] = u),
                (j[5] = g))
              : ((a = j[3]), (u = j[4]), (g = j[5])),
            j[6] !== A || j[7] !== z || j[8] !== S || j[9] !== T
              ? ((w = (e) => {
                  T.get(d.chatGptAuthenticatedAccountId$) !== A ? z() : (z(), S?.(e))
                }),
                (j[6] = A),
                (j[7] = z),
                (j[8] = S),
                (j[9] = T),
                (j[10] = w))
              : (w = j[10]),
            j[11] !== A || j[12] !== D || j[13] !== P || j[14] !== E || j[15] !== T || j[16] !== R
              ? ((C =
                  "" === E.trim()
                    ? void 0
                    : async () => {
                        let e =
                          null == R
                            ? f.y.start(
                                "team_create",
                                {},
                                {
                                  restricted: !0,
                                  timeoutMs: 3e4,
                                  shouldEmitAnalytics: () => T.get(d.chatGptAuthenticatedAccountId$) === A,
                                },
                              )
                            : null
                        try {
                          let t = await T.get(v.jr).mutateAsync({
                            accountId: A,
                            teamId: R?.id ?? null,
                            fields: {
                              name: E.trim(),
                              description: P.trim(),
                              avatar: null == D ? void 0 : { type: D.type, avatar_id: D.avatar_id },
                            },
                          })
                          return (e?.end(), t)
                        } catch (t) {
                          throw (e?.fail("create_failed"), t)
                        }
                      }),
                (j[11] = A),
                (j[12] = D),
                (j[13] = P),
                (j[14] = E),
                (j[15] = T),
                (j[16] = R),
                (j[17] = C))
              : (C = j[17]),
            j[18] !== A ||
            j[19] !== D ||
            j[20] !== P ||
            j[21] !== U.label ||
            j[22] !== U.rows ||
            j[23] !== U.size ||
            j[24] !== U.variant ||
            j[25] !== L ||
            j[26] !== E ||
            j[27] !== R
              ? ((I = (e) =>
                  (0, s.jsxs)(s.Fragment, {
                    children: [
                      (0, s.jsx)(m.OO, {
                        spacing: "large",
                        children: (0, s.jsx)(b.$, {
                          accountId: A,
                          avatar: D ?? R?.avatar,
                          disabled: e,
                          modal: !0,
                          onSelect: H,
                          placeholder: null == R ? (0, s.jsx)(p.pYT, {}) : void 0,
                          showEditIcon: null != R,
                          size: U.size,
                        }),
                      }),
                      (0, s.jsx)(m.OO, {
                        spacing: "large",
                        children: (0, s.jsxs)("label", {
                          className: "flex flex-col gap-2 text-sm font-medium text-default",
                          children: [
                            (0, s.jsx)("span", {
                              className: U.label,
                              children: (0, s.jsx)(o.A, {
                                id: "settings.teams.create.nameLabel",
                                defaultMessage: "Name",
                              }),
                            }),
                            (0, s.jsx)(h.pd, {
                              autoFocus: !0,
                              disabled: e,
                              maxLength: 200,
                              placeholder:
                                null == R
                                  ? L.formatMessage({
                                      id: "settings.teams.create.namePlaceholder",
                                      defaultMessage: "Team name",
                                    })
                                  : void 0,
                              onChange: (e) => N(e.target.value),
                              required: !0,
                              value: E,
                            }),
                          ],
                        }),
                      }),
                      (0, s.jsx)(m.OO, {
                        spacing: "large",
                        children: (0, s.jsxs)("label", {
                          className: "flex flex-col gap-2 text-sm font-medium text-default",
                          children: [
                            (0, s.jsx)("span", {
                              className: U.label,
                              children: (0, s.jsx)(o.A, {
                                id: "settings.teams.create.descriptionLabel",
                                defaultMessage: "Description",
                              }),
                            }),
                            (0, s.jsx)(h.TM, {
                              disabled: e,
                              focusIndicator: "border",
                              maxLength: 2e3,
                              placeholder:
                                null == R
                                  ? L.formatMessage({
                                      id: "settings.teams.create.descriptionPlaceholder",
                                      defaultMessage: "Description\u2014what does your team work on?",
                                    })
                                  : void 0,
                              onChange: (e) => O(e.target.value),
                              rows: U.rows,
                              value: P,
                              variant: U.variant,
                            }),
                          ],
                        }),
                      }),
                    ],
                  })),
                (j[18] = A),
                (j[19] = D),
                (j[20] = P),
                (j[21] = U.label),
                (j[22] = U.rows),
                (j[23] = U.size),
                (j[24] = U.variant),
                (j[25] = L),
                (j[26] = E),
                (j[27] = R),
                (j[28] = I))
              : (I = j[28]),
            j[29] !== z ||
            j[30] !== G ||
            j[31] !== a ||
            j[32] !== u ||
            j[33] !== g ||
            j[34] !== w ||
            j[35] !== C ||
            j[36] !== I
              ? ((M = (0, s.jsx)(x, {
                  size: "feature",
                  showCancel: G,
                  title: a,
                  submitLabel: u,
                  getErrorMessage: g,
                  onClose: z,
                  onSuccess: w,
                  onSubmit: C,
                  children: I,
                })),
                (j[29] = z),
                (j[30] = G),
                (j[31] = a),
                (j[32] = u),
                (j[33] = g),
                (j[34] = w),
                (j[35] = C),
                (j[36] = I),
                (j[37] = M))
              : (M = j[37]),
            M
          )
        },
      },
    )
  },
  iAmw(e, t, a) {
    let s = (0, a("xvF4").a)({
      name: "circle-person-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
        visualBounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
        center: { x: 8, y: 8 },
        insets: { top: 1.474609, right: 1.47461, bottom: 1.47461, left: 1.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8 4.1375c1.4 0 2.525 1.1375 2.525 2.525 0 1.4-1.125 2.525-2.525 2.525-1.4 0-2.525-1.125-2.525-2.525 0-1.3875 1.125-2.525 2.525-2.525zM8 5.1875c-0.8125 0-1.475 0.6625-1.475 1.475 0 0.825 0.6625 1.475 1.475 1.475 0.8125 0 1.475-0.65 1.475-1.475 0-0.8125-0.6625-1.475-1.475-1.475z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M8 1.475c3.6 0 6.525 2.925 6.525 6.525 0 3.6-2.925 6.525-6.525 6.525-3.6 0-6.525-2.925-6.525-6.525 0-3.6 2.925-6.525 6.525-6.525zM8 11.1875c-1.175 0-2.2125 0.5875-2.85 1.4875 0.8375 0.5125 1.8125 0.8 2.85 0.8 1.0375 0 2.0125-0.2875 2.85-0.8-0.6375-0.9-1.675-1.4875-2.85-1.4875zM8 2.525c-3.025 0-5.475 2.45-5.475 5.475 0 1.6 0.6875 3.05 1.7875 4.05 0.825-1.15 2.1625-1.9125 3.6875-1.9125 1.525 0 2.8625 0.7625 3.6875 1.9125 1.1-1 1.7875-2.45 1.7875-4.05 0-3.025-2.45-5.475-5.475-5.475z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { $: s })
  },
  tiZJ(e, t, a) {
    let s = (0, a("xvF4").a)({
      name: "home-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.808594, y: 2.001953, width: 12.38385, height: 11.855469 },
        visualBounds: { x: 1.808594, y: 2.001953, width: 12.38385, height: 11.855469 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.808594, y: 2.001953, width: 12.38385, height: 11.855469 },
        center: { x: 8.000519, y: 7.929688 },
        insets: { top: 2.001953, right: 1.807556, bottom: 2.142578, left: 1.808594 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.000519, y: 7.929688 }, foreground: { x: 8.000519, y: 7.929688 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8 3.05c-0.125 0-0.2625 0.0125-0.3875 0.05-0.25 0.075-0.5125 0.25-1.25 0.825l-2.4625 1.9c-0.475 0.375-0.6375 0.5-0.75 0.65-0.1125 0.15-0.1875 0.3125-0.2375 0.4875-0.05 0.175-0.05 0.375-0.05 0.9875v3.25c0 0.0125 0 0.0375 0 0.05 0 0.35 0 0.6 0.0125 0.7875 0.0125 0.1875 0.0375 0.275 0.075 0.325 0.075 0.1625 0.2 0.275 0.35 0.3625 0.0625 0.025 0.15 0.05 0.3375 0.0625 0.1875 0.025 0.45 0.025 0.825 0.025h1.35v-1.65c0-1.2 0.975-2.1875 2.1875-2.1875 1.2125 0 2.1875 0.9875 2.1875 2.1875v1.65h1.35c0 0 0 0 0 0 0 0 0 0 0 0 0.375 0 0.6375 0 0.825-0.025 0.2-0.0125 0.2875-0.0375 0.3375-0.0625 0.15-0.0875 0.275-0.2 0.35-0.3625 0.0375-0.05 0.0625-0.1375 0.075-0.325 0.0125-0.2 0.0125-0.45 0.0125-0.8375v-3.25c0-0.6125 0-0.8125-0.05-0.9875-0.05-0.175-0.125-0.3375-0.2375-0.4875-0.1125-0.15-0.2625-0.275-0.75-0.65l-2.4625-1.9c-0.7375-0.575-1-0.75-1.25-0.825-0.125-0.0375-0.2625-0.05-0.3875-0.05zM11.6125 13.8625l-1.95 0c-0.2875 0-0.525-0.2375-0.525-0.525v-2.175c0-0.625-0.5-1.1375-1.1375-1.1375-0.625 0-1.1375 0.5125-1.1375 1.1375v2.175c0 0.2875-0.2375 0.525-0.525 0.525l-1.95 0c-0.325 0-0.6125 0-0.8375-0.025-0.25-0.025-0.5-0.0625-0.725-0.1875-0.35-0.175-0.6375-0.4625-0.8125-0.8125-0.1125-0.225-0.1625-0.4625-0.1875-0.725-0.0125-0.2375-0.0125-0.55-0.0125-0.9125l0-3.375c0-0.475 0-0.825 0.0875-1.15 0.0875-0.3 0.225-0.575 0.4125-0.825 0.2125-0.2875 0.5125-0.5125 0.95-0.85l2.4625-1.9c0.6625-0.5125 1.1125-0.875 1.625-1.0125 0.2125-0.0625 0.425-0.0875 0.65-0.0875 0.225 0 0.4375 0.025 0.6625 0.0875 0.5125 0.1375 0.95 0.5 1.6125 1.0125l2.475 1.9c0.425 0.3375 0.725 0.5625 0.9375 0.85 0.1875 0.25 0.325 0.525 0.4125 0.825 0.0875 0.325 0.0875 0.675 0.0875 1.15l0 3.45c0 0.3375 0 0.6125-0.0125 0.8375-0.025 0.2625-0.0625 0.5-0.1875 0.725-0.175 0.35-0.4625 0.6375-0.8125 0.8125-0.225 0.125-0.4625 0.1625-0.725 0.1875-0.225 0.025-0.5125 0.025-0.8375 0.025z" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { r: s })
  },
}
//# sourceMappingURL=610328.76ea21ce4f.js.map
