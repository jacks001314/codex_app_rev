export const __rspack_esm_ids = [135858]
export const __webpack_modules__ = {
  OuPJ(e, l, a) {
    let t = {
      document: ["document", "google-docs"],
      presentation: ["presentation", "google-slides"],
      spreadsheet: ["spreadsheet", "google-sheets"],
      site: ["site"],
    }
    function s(e) {
      return t[e]
    }
    a.d(
      l,
      {},
      {
        AH: function (e) {
          switch (e) {
            case "documents":
            case "documents-router":
            case "documents-router@openai-curated-remote":
            case "documents@openai-primary-runtime":
            case "connector_openai_documents":
            case "google-docs":
              return "document"
            case "presentations":
            case "presentations-router":
            case "presentations-router@openai-curated-remote":
            case "presentations@openai-primary-runtime":
            case "connector_openai_presentations":
            case "google-slides":
              return "presentation"
            case "spreadsheets":
            case "spreadsheets-router":
            case "spreadsheets-router@openai-curated-remote":
            case "spreadsheets@openai-primary-runtime":
            case "connector_openai_spreadsheets":
            case "google-sheets":
              return "spreadsheet"
            default:
              return null
          }
        },
        C$: function (e, l) {
          return e.filter((e) => l.includes(e.type))
        },
        IP: function (e, l) {
          let a = s(l),
            t = new Set()
          return e
            .filter(({ template: e, enabled: l }) => !(!l || !a.includes(e.type) || t.has(e.id)) && (t.add(e.id), !0))
            .toSorted((e, l) =>
              e.personal !== l.personal
                ? e.personal
                  ? -1
                  : 1
                : (e.personal && (l.template.createdAt ?? -1 / 0) - (e.template.createdAt ?? -1 / 0)) || 0,
            )
            .map(({ template: e }) => e)
        },
        K$: function e(l) {
          return "string" == typeof l ? "document" === l || "google-docs" === l : l.length > 0 && l.every(e)
        },
        Zk: function (e) {
          return Object.entries(t).find((l) => l[1].some((l) => l === e))?.[0] ?? null
        },
        qt: s,
      },
    )
  },
  Ong0(e, l, a) {
    a.d(
      l,
      {},
      {
        V: function (e, l, a) {
          if (null != e && e.id === l) return "personal" === e.structure ? (a ?? void 0) : (e.account_user_id ?? void 0)
        },
      },
    )
  },
  N55g(e, l, a) {
    var t = a("alUj"),
      s = a("niyd"),
      n = a("AApV"),
      i = a("Uokk"),
      o = a("TUMj"),
      r = a("Fl60")
    a.d(
      l,
      {},
      {
        D: function (e) {
          let l,
            a,
            d = (0, s.c)(6),
            { stage: c, errorClass: u } = e,
            p = (0, o.Rn)(),
            g = (0, n.useContext)(r.b),
            m = g ? "true" : void 0,
            f = g ? (c ?? "") : void 0,
            h = g ? u : void 0
          d[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((l = (0, t.jsx)(i.A, {
                id: "dil.modelWrittenV2.responseFailure",
                defaultMessage: "This response couldn\u2019t load",
              })),
              (d[0] = l))
            : (l = d[0])
          let b = p?.dilFailureAction
          return (
            d[1] !== m || d[2] !== f || d[3] !== h || d[4] !== b
              ? ((a = (0, t.jsxs)("div", {
                  role: "status",
                  "data-dil-render-failed": "",
                  "data-internal-render-dil-render-failure": m,
                  "data-internal-render-dil-v2-failure-stage": f,
                  "data-internal-render-dil-v2-error-class": h,
                  children: [l, b],
                })),
                (d[1] = m),
                (d[2] = f),
                (d[3] = h),
                (d[4] = b),
                (d[5] = a))
              : (a = d[5]),
            a
          )
        },
      },
    )
  },
  K5PF(e, l, a) {
    var t = a("aPIw"),
      s = a("WSqI"),
      n = a("fo2r"),
      i = a("K4Yp"),
      o = a("G4E3"),
      r = a("SPnB"),
      d = a("svjy"),
      c = a("GaA7"),
      u = a("OWtl"),
      p = a("hlkZ"),
      g = a("Ky0Z")
    async function m(e, l) {
      let a = c.appServices?.artifactSessions
      if (null == a) return null
      let n = (0, p.hI)(e, l.accountId, l.userId)
      try {
        let i = { stack: [], error: void 0, hasError: !1 }
        try {
          n.signal.throwIfAborted()
          let s = (0, t._)(i, await a.readHandoff({ artifactRef: l.artifactRef, threadId: l.threadId }), !1)
          n.signal.throwIfAborted()
          let r = s.handoff
          if (r?.target == null) return null
          let c = (0, o.I0)(r.target.uri)
          if (c?.kind !== "page" || new URL(r.target.uri).searchParams.get("account_id") !== l.accountId)
            throw Error("artifact_handoff_account_changed")
          return {
            source: l,
            attemptId: r.attemptId,
            pageId: c.id,
            title:
              s.title ||
              e
                .get(d.g)
                .formatMessage({
                  id: "artifactHandoff.untitledDocument",
                  defaultMessage: "Untitled document",
                  description: "Fallback name for a shared local document without a title",
                }),
            documentType: "presentation" === s.kind ? "granola_presentation" : "granola_workbook",
            targetArtifactRef: r.target.artifactRef,
          }
        } catch (e) {
          ;((i.error = e), (i.hasError = !0))
        } finally {
          ;(0, s._)(i)
        }
      } finally {
        n.stop()
      }
    }
    let f = (0, n.vU)(u.u, (e, { get: l, scope: a }) => ({
        queryKey: [
          "artifact-shared-page",
          e,
          l(g.h, null == e ? null : i.Qi.parse(e))?.find((l) => null != e && (0, i.Nh)(l.source, e)),
        ],
        enabled:
          null != e &&
          c.appServices?.artifactSessions != null &&
          e.accountId === l(p.DO) &&
          e.userId === l(r.chatGptAuthenticatedUserId$),
        staleTime: 0,
        retry: !1,
        queryFn: () => (null == e ? Promise.resolve(null) : m(a, e)),
      })),
      h = (0, n.vU)(u.u, (e, { get: l, scope: a }) => {
        let n = l(p.DO),
          i = l(r.chatGptAuthenticatedUserId$),
          o = null == n || null == i ? null : { accountId: n, userId: i, hostId: e.hostId, threadId: e.conversationId }
        return {
          queryKey: ["artifact-shared-pages", e, n, i, l(g.h, o)],
          enabled: null != o && c.appServices?.artifactSessions != null && c.appServices?.artifactPageHandoffs != null,
          staleTime: 0,
          queryFn: async () => {
            let e = { stack: [], error: void 0, hasError: !1 }
            try {
              if (null == o || c.appServices?.artifactPageHandoffs == null) return []
              let l = (0, t._)(e, await c.appServices.artifactPageHandoffs.list(o), !1)
              return (await Promise.all(l.map((e) => m(a, e.source).catch(() => null)))).filter((e) => null != e)
            } catch (l) {
              ;((e.error = l), (e.hasError = !0))
            } finally {
              ;(0, s._)(e)
            }
          },
        }
      })
    a.d(l, { BK: () => h, V: () => m, Zj: () => f, h2: () => g.h })
  },
  Ky0Z(e, l, a) {
    var t = a("fo2r"),
      s = a("SPnB"),
      n = a("GaA7"),
      i = a("OWtl")
    let o = (0, t.A4)(
      i.u,
      (e) => null,
      (e, { set: l }) => {
        if (null == e) return void l([])
        let a = n.appServices?.artifactPageHandoffs
        if (null == a) return void l([])
        let t = !0,
          s = a.subscribe(e, (e) => {
            t && l(e)
          })
        return (
          Promise.resolve(s).catch(() => {
            t && l(null)
          }),
          () => {
            ;((t = !1), s[Symbol.dispose]())
          }
        )
      },
      { autoDispose: !0 },
    )
    a.d(
      l,
      {},
      {
        h: o,
        v: function (e, l, a) {
          let t = e.get(s.chatGptAuthenticatedAccountId$),
            i = e.get(s.chatGptAuthenticatedUserId$)
          if (null == t || null == i || n.appServices?.artifactPageHandoffs == null) return !1
          let r = e.get(o, { accountId: t, userId: i, hostId: l, threadId: a })
          return null == r || r.length > 0
        },
      },
    )
  },
  poBj(e, l, a) {
    var t = a("alUj"),
      s = a("niyd"),
      n = a("YhWD"),
      i = a("s3Uq"),
      o = a("AApV"),
      r = a("ygO2"),
      d = a("MrQ5"),
      c = a("f38C"),
      u = a("QVSm"),
      p = a("ABMA")
    a.d(
      l,
      {},
      {
        I: function (e) {
          let l,
            a,
            g,
            m = (0, s.c)(21),
            {
              disableMenuLabel: f,
              enableButtonLabel: h,
              enabledStatusAriaLabel: b,
              isEnabled: x,
              isUninstalling: y,
              isUpdating: k,
              menuLabel: v,
              onDisable: j,
              onEnable: A,
              onUninstall: M,
              uninstallMenuLabel: P,
            } = e,
            [S, I] = (0, o.useState)(!1),
            C = (0, o.useRef)(!1),
            D = null != M || (x && null != j)
          return (
            m[0] !== f ||
            m[1] !== b ||
            m[2] !== D ||
            m[3] !== x ||
            m[4] !== S ||
            m[5] !== y ||
            m[6] !== v ||
            m[7] !== j ||
            m[8] !== M ||
            m[9] !== P
              ? ((l = D
                  ? (0, t.jsx)("div", {
                      className: S
                        ? "visible opacity-100"
                        : "opacity-0 group-focus-within:opacity-100 group-hover:opacity-100",
                      children: (0, t.jsxs)(d.Ab, {
                        align: "end",
                        contentWidth: "icon",
                        open: S,
                        onOpenChange: I,
                        triggerButton: (0, t.jsx)(c.p, {
                          label: v ?? b,
                          className: S ? "opacity-100" : "opacity-50 hover:opacity-100 focus-visible:opacity-100",
                          iconSize: "lg",
                          size: "xs",
                        }),
                        children: [
                          x && j
                            ? (0, t.jsx)(d.ms.Item, {
                                leftIconAsset: i.Q,
                                onPointerUp: () => {
                                  ;((C.current = !0),
                                    queueMicrotask(() => {
                                      C.current = !1
                                    }))
                                },
                                onClick: (e) => {
                                  j(e, 0 === e.detail && !C.current)
                                },
                                children: f,
                              })
                            : null,
                          null != M
                            ? (0, t.jsx)(d.ms.Item, {
                                leftIconAsset: n.g,
                                disabled: y,
                                onSelect: M,
                                tone: "danger",
                                children: P,
                              })
                            : null,
                        ],
                      }),
                    })
                  : null),
                (m[0] = f),
                (m[1] = b),
                (m[2] = D),
                (m[3] = x),
                (m[4] = S),
                (m[5] = y),
                (m[6] = v),
                (m[7] = j),
                (m[8] = M),
                (m[9] = P),
                (m[10] = l))
              : (l = m[10]),
            m[11] !== h || m[12] !== b || m[13] !== x || m[14] !== y || m[15] !== k || m[16] !== A
              ? ((a =
                  !x && A
                    ? (0, t.jsx)(r.$, {
                        color: "outline",
                        size: "toolbar",
                        disabled: k || y,
                        onClick: (e) => {
                          ;(e.stopPropagation(), A())
                        },
                        children: h,
                      })
                    : x
                      ? (0, t.jsx)(p.y, { ariaLabel: b, icon: (0, t.jsx)(u.A, { className: "icon-sm opacity-60" }) })
                      : (0, t.jsx)("span", { "aria-hidden": !0, className: "h-7 w-7 shrink-0" })),
                (m[11] = h),
                (m[12] = b),
                (m[13] = x),
                (m[14] = y),
                (m[15] = k),
                (m[16] = A),
                (m[17] = a))
              : (a = m[17]),
            m[18] !== l || m[19] !== a
              ? ((g = (0, t.jsxs)("div", { className: "flex items-center gap-2", children: [l, a] })),
                (m[18] = l),
                (m[19] = a),
                (m[20] = g))
              : (g = m[20]),
            g
          )
        },
      },
    )
  },
  WT8y(e, l, a) {
    var t = a("oo2L")
    a.d(
      l,
      {},
      {
        Q: function (e, l) {
          let a = new URL(`/plugins/${encodeURIComponent(e)}`, "https://chatgpt.com")
          return (
            a.searchParams.set("no_universal_links", "1"),
            1 === l && (a.hash = `settings/Plugins/${encodeURIComponent(e)}?product-sku=CODEX`),
            a.toString()
          )
        },
        x: function ({ appId: e, installUrl: l, remotePluginId: a }) {
          let s = new URL(
            null == a ? "/plugins" : `/plugins/${encodeURIComponent(a)}`,
            l?.trim() || "https://chatgpt.com",
          )
          return (
            s.searchParams.set("no_universal_links", "1"),
            (s.hash =
              null == a
                ? `settings/Connectors?${new URLSearchParams({ connector: e, "product-sku": (0, t.MR)(), referrer: "codex" })}`
                : `settings/Plugins/${encodeURIComponent(a)}?product-sku=CODEX`),
            s.toString()
          )
        },
      },
    )
  },
  mYWF(e, l, a) {
    var t = a("meUz"),
      s = a("oo2L"),
      n = a("hOO0"),
      i = a("ReGc"),
      o = a("WT8y")
    async function r(e, { appId: l, appName: a }) {
      let o = await e.query.getOrFetch(i.a)
      return new URL(
        (0, s.Cj)({ id: (0, n.$)(l), name: a, installUrl: new URL(o.chatGptDesktopAuthOrigin ?? t.WaA).origin }),
      )
    }
    a.d(l, { Hd: () => r, Y2: () => o.x, x1: () => o.Q })
  },
  bb3f(e, l, a) {
    a.d(l, { S: () => K })
    var t = a("alUj"),
      s = a("niyd"),
      n = a("bTvG"),
      i = a("JyQW"),
      o = a("on57"),
      r = a("fo2r"),
      d = a("AApV"),
      c = a("H5Qk"),
      u = a("VsZQ"),
      p = a("Uokk"),
      g = a("Xjxo"),
      m = a("FvYa"),
      f = a("ygO2"),
      h = a("aEel"),
      b = a("RNul"),
      x = a("F0xz"),
      y = a("QVSm"),
      k = a("A2O5"),
      v = (e) =>
        (0, t.jsx)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, t.jsx)("path", {
            d: "M13.3333 4.16663L6.66663 15.8333",
            stroke: "currentColor",
            strokeWidth: 1.33,
            strokeLinecap: "round",
          }),
        }),
      j = a("yGJW"),
      A = a("OWtl"),
      M = a("FpCZ"),
      P = a("ABMA"),
      S = a("qqNZ"),
      I = a("PQcP"),
      C = a("KoXI"),
      D = a("s3Uq"),
      w = a("Qj3r"),
      T = a("wBBm"),
      _ = a("jwbD"),
      N = a("To5n"),
      U = a("oo2L"),
      F = a("hOO0"),
      E = a("uc7r"),
      R = a("h6fL"),
      O = a("YitN"),
      B = a("MrQ5"),
      L = a("UxN3"),
      W = a("PTWq"),
      z = a("MX3C"),
      Q = a("tlx5"),
      q = a("mYWF"),
      V = a("rvFo"),
      $ = a("soaw")
    function H(e) {
      let l,
        a,
        i,
        o,
        d,
        c,
        u,
        g,
        m,
        h,
        x,
        y,
        k,
        v,
        M,
        P,
        S,
        H,
        G,
        K = (0, s.c)(78),
        {
          app: Z,
          children: Y,
          canReconnect: J,
          disabled: X,
          hideAppConnectionDropdown: ee,
          requiresReauth: el,
          remotePluginId: ea,
          onInstallApp: et,
          onDisconnectApp: es,
          onOpenPluginSettingsUrl: en,
        } = e,
        ei = (0, r.gh)(A.u),
        eo = (0, $.a)(),
        { accountId: er, authMethod: ed, isLoading: ec, userId: eu } = (0, R.As)()
      K[0] !== ed ? ((l = (0, _.TE)(ed)), (K[0] = ed), (K[1] = l)) : (l = K[1])
      let ep = l
      K[2] !== Z.id ? ((a = (0, U.rJ)(Z.id)), (K[2] = Z.id), (K[3] = a)) : (a = K[3])
      let eg = !!er && !!eu && Z.isAccessible && (ee || null != es || null != en)
      K[4] !== a || K[5] !== eg
        ? ((i = { ...a, enabled: eg, retry: !1, staleTime: V.D.FIVE_MINUTES }), (K[4] = a), (K[5] = eg), (K[6] = i))
        : (i = K[6])
      let { data: em, isError: ef, isFetching: eh, refetch: eb } = (0, w.I)(i),
        ex = (ec || ep) && (null == em || ef)
      K[7] !== Z.id || K[8] !== em || K[9] !== ex
        ? ((o = !ex && (0, F.aW)(Z.id, em)), (K[7] = Z.id), (K[8] = em), (K[9] = ex), (K[10] = o))
        : (o = K[10])
      let ey = o
      K[11] !== er || K[12] !== eu
        ? ((d = (0, E.dZ)({ accountId: er, userId: eu })), (K[11] = er), (K[12] = eu), (K[13] = d))
        : (d = K[13])
      let ek = d,
        ev = null != es && Z.isAccessible && !ey && !!er && !!eu
      K[14] !== ek || K[15] !== ev
        ? ((c = { ...ek, staleTime: ek.staleTime, enabled: ev }), (K[14] = ek), (K[15] = ev), (K[16] = c))
        : (c = K[16])
      let { data: ej, isError: eA, isFetching: eM, refetch: eP } = (0, w.I)(c)
      K[17] !== Z.id || K[18] !== ej
        ? ((u = null != ej && (0, z.Tm)(ej, Z.id).length > 1), (K[17] = Z.id), (K[18] = ej), (K[19] = u))
        : (u = K[19])
      let eS = u,
        eI = ec || ex || eh || (!ey && (eS || (ep && (null == ej || eA || eM))))
      K[20] === Symbol.for("react.memo_cache_sentinel") ? ((g = { enabled: !1 }), (K[20] = g)) : (g = K[20])
      let { isError: eC, isFetching: eD, refetch: ew } = (0, O.rT)(g),
        eT = (!er || !eu) && eC
      K[21] !== Z.id || K[22] !== Z.installUrl || K[23] !== ea
        ? ((m = (0, q.Y2)({ appId: Z.id, installUrl: Z.installUrl, remotePluginId: ea })),
          (K[21] = Z.id),
          (K[22] = Z.installUrl),
          (K[23] = ea),
          (K[24] = m))
        : (m = K[24])
      let e_ = m
      K[25] !== Z || K[26] !== eI || K[27] !== eo || K[28] !== ek || K[29] !== es || K[30] !== ei || K[31] !== ep
        ? ((h = {
            mutationFn: async () => {
              if (!eI) {
                if (((0, j.yy)(ei, n.nt, { name: "CHATGPT_APP_CLICK_TARGET_DISCONNECT", connectorId: Z.id }), ep))
                  try {
                    let e = await ei.queryClient.fetchQuery({ ...ek, staleTime: 0 })
                    if ((0, z.Tm)(e, Z.id).length > 1) return
                  } catch {
                    return
                  }
                eo() && (await es?.(Z))
              }
            },
          }),
          (K[25] = Z),
          (K[26] = eI),
          (K[27] = eo),
          (K[28] = ek),
          (K[29] = es),
          (K[30] = ei),
          (K[31] = ep),
          (K[32] = h))
        : (h = K[32])
      let { isPending: eN, mutate: eU } = (0, T.n)(h)
      if (ee && (ex || ey)) return null
      if (null != Y) return Y
      if (eN) {
        let e
        ;(K[33] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(p.A, { id: "skills.appsPage.apps.disconnecting", defaultMessage: "Disconnecting\u2026" })),
            (K[33] = e))
          : (e = K[33]),
          (x = e))
      } else if (el) {
        let e
        ;(K[34] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsx)(p.A, { id: "plugins.detail.app.reauthRequired", defaultMessage: "Reconnect required" })),
            (K[34] = e))
          : (e = K[34]),
          (x = e))
      } else {
        let e
        ;(K[35] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, t.jsxs)(t.Fragment, {
              children: [
                (0, t.jsx)("span", { className: "size-1.5 shrink-0 rounded-full bg-chart-green" }),
                (0, t.jsx)(p.A, { id: "skills.appsPage.apps.connected", defaultMessage: "Connected" }),
              ],
            })),
            (K[35] = e))
          : (e = K[35]),
          (x = e))
      }
      let eF = X || eN,
        eE = X && !eN,
        eR = eN || void 0
      return (
        K[36] !== eN
          ? ((y = eN && (0, t.jsx)(b.y, { className: "icon-xxs" })), (K[36] = eN), (K[37] = y))
          : (y = K[37]),
        K[38] !== x
          ? ((k = (0, t.jsx)("span", { className: "flex items-center gap-1.5", children: x })),
            (K[38] = x),
            (K[39] = k))
          : (k = K[39]),
        K[40] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, t.jsx)(L.bF, {
              className: "shrink-0 text-codex-description",
              "aria-hidden": !1,
              asset16: C.K,
              legacyIcon: W.A,
              legacyClassName: "icon-2xs",
            })),
            (K[40] = v))
          : (v = K[40]),
        K[41] !== eE || K[42] !== eR || K[43] !== y || K[44] !== k
          ? ((M = (0, t.jsxs)(f.$, {
              className: "gap-1.5 text-sm",
              color: "outline",
              size: "toolbar",
              disabled: eE,
              "aria-busy": eR,
              children: [y, k, v],
            })),
            (K[41] = eE),
            (K[42] = eR),
            (K[43] = y),
            (K[44] = k),
            (K[45] = M))
          : (M = K[45]),
        K[46] !== er ||
        K[47] !== eT ||
        K[48] !== eD ||
        K[49] !== ef ||
        K[50] !== eh ||
        K[51] !== eA ||
        K[52] !== eM ||
        K[53] !== ey ||
        K[54] !== es ||
        K[55] !== ew ||
        K[56] !== eb ||
        K[57] !== eP ||
        K[58] !== eu ||
        K[59] !== ep
          ? ((P =
              ep && (eT || ef || (!ey && null != es && eA))
                ? (0, t.jsx)(B.ms.Item, {
                    leftIconAsset: I.S,
                    disabled: eD || eh || eM,
                    onSelect: (e) => {
                      ;(e.preventDefault(), er && eu ? Promise.all([eb(), ey || null == es ? void 0 : eP()]) : ew())
                    },
                    children: (0, t.jsx)(p.A, {
                      id: "skills.appsPage.apps.retryConnectionOptions",
                      defaultMessage: "Retry loading connection options",
                    }),
                  })
                : null),
            (K[46] = er),
            (K[47] = eT),
            (K[48] = eD),
            (K[49] = ef),
            (K[50] = eh),
            (K[51] = eA),
            (K[52] = eM),
            (K[53] = ey),
            (K[54] = es),
            (K[55] = ew),
            (K[56] = eb),
            (K[57] = eP),
            (K[58] = eu),
            (K[59] = ep),
            (K[60] = P))
          : (P = K[60]),
        K[61] !== Z || K[62] !== J || K[63] !== et
          ? ((S = J
              ? (0, t.jsx)(B.ms.Item, {
                  leftIconAsset: I.S,
                  onSelect: () => {
                    et(Z)
                  },
                  children: (0, t.jsx)(p.A, { id: "skills.appsPage.apps.reconnect", defaultMessage: "Reconnect" }),
                })
              : null),
            (K[61] = Z),
            (K[62] = J),
            (K[63] = et),
            (K[64] = S))
          : (S = K[64]),
        K[65] !== eU || K[66] !== eI || K[67] !== ey || K[68] !== es || K[69] !== en || K[70] !== e_
          ? ((H =
              null == es
                ? null
                : (0, t.jsx)(B.ms.Item, {
                    leftIconAsset: D.Q,
                    disabled: eI,
                    tone: "danger",
                    asChild: ey,
                    href: ey ? e_ : void 0,
                    onSelect: ey ? void 0 : () => eU(),
                    children: ey
                      ? (0, t.jsx)(N.N_, {
                          to: e_,
                          onClick: (e) => (0, Q.y)(e, () => en?.(e_)),
                          children: (0, t.jsx)(p.A, {
                            id: "skills.appsPage.apps.disconnect",
                            defaultMessage: "Disconnect",
                          }),
                        })
                      : (0, t.jsx)(p.A, { id: "skills.appsPage.apps.disconnect", defaultMessage: "Disconnect" }),
                  })),
            (K[65] = eU),
            (K[66] = eI),
            (K[67] = ey),
            (K[68] = es),
            (K[69] = en),
            (K[70] = e_),
            (K[71] = H))
          : (H = K[71]),
        K[72] !== eF || K[73] !== M || K[74] !== P || K[75] !== S || K[76] !== H
          ? ((G = (0, t.jsxs)(B.Ab, {
              align: "end",
              contentWidth: "xs",
              disabled: eF,
              triggerButton: M,
              children: [P, S, H],
            })),
            (K[72] = eF),
            (K[73] = M),
            (K[74] = P),
            (K[75] = S),
            (K[76] = H),
            (K[77] = G))
          : (G = K[77]),
        G
      )
    }
    let G = (0, c.YK)({
      noDescription: { id: "skills.appsPage.apps.noDescription", defaultMessage: "No description" },
      disableToggleTooltip: { id: "skills.appsPage.apps.disableToggle", defaultMessage: "Disable app" },
      enableToggleTooltip: { id: "skills.appsPage.apps.enableToggleTooltip", defaultMessage: "Enable app" },
      unattributedDisablement: {
        id: "skills.appsPage.apps.unattributedDisablement",
        defaultMessage: "This app is disabled",
      },
      loadingProjectSettings: {
        id: "skills.appsPage.apps.loadingProjectSettings",
        defaultMessage: "Loading project settings\u2026",
      },
      enableToggleAria: { id: "skills.appsPage.apps.enableToggle", defaultMessage: "Enable app" },
      connectingApp: { id: "skills.appsPage.apps.connecting", defaultMessage: "Continue connecting app" },
      connectApp: { id: "skills.appsPage.apps.connect", defaultMessage: "Connect" },
      enabledStatus: { id: "skills.appsPage.apps.enabledStatus", defaultMessage: "App enabled" },
      disabledStatus: { id: "skills.appsPage.apps.disabledStatus", defaultMessage: "App disabled" },
    })
    function K(e) {
      let l,
        a,
        c,
        I,
        C,
        D,
        w,
        T,
        _,
        N = (0, s.c)(92),
        {
          app: U,
          appRestriction: F,
          cardIcon: E,
          cardIconContainer: R,
          cardIconContainerVariant: O,
          cardIconFillsContainer: B,
          cardIconPlacement: L,
          cardDescriptionPlacement: W,
          blockedStatusLabel: z,
          connectButtonImpressionSurface: Q,
          connectionAction: q,
          disabledTooltip: V,
          className: $,
          canReconnect: K,
          hideAppConnectionDropdown: X,
          installBlockedReason: ee,
          installedStateAction: el,
          installActionDisabled: ea,
          installActionType: et,
          installActionLabel: es,
          isConfigPending: en,
          isConnectionUnavailable: ei,
          requiresReauth: eo,
          manageAction: er,
          remotePluginId: ed,
          presentation: ec,
          isConnectingApp: eu,
          showInstallAction: ep,
          updatingAppId: eg,
          onInstallApp: em,
          onOpenAppTools: ef,
          onDisconnectApp: eh,
          onOpenPluginSettingsUrl: eb,
          onSetAppEnabled: ex,
        } = e,
        ey = void 0 === F ? null : F,
        ek = void 0 === R || R,
        ev = void 0 === K || K,
        ej = void 0 === el ? "check" : el,
        eA = void 0 === et ? "connect" : et,
        eM = void 0 !== en && en,
        eP = void 0 !== ei && ei,
        eS = void 0 !== eo && eo,
        eI = void 0 === ep || ep,
        eC = (0, r.gh)(A.u),
        eD = (0, d.useRef)(null),
        ew = (0, u.A)()
      N[0] !== es || N[1] !== ew
        ? ((l = es ?? ew.formatMessage(G.connectApp)), (N[0] = es), (N[1] = ew), (N[2] = l))
        : (l = N[2])
      let eT = l,
        e_ = U.isEnabled && null == ey,
        eN = U.appMetadata?.firstPartyRequiresInstall === !1,
        eU = ey?.isUserEditable === !1,
        eF = "disabled-by-admin" === (void 0 === ee ? null : ee) && !U.isAccessible
      N[3] !== U.id || N[4] !== U.isAccessible || N[5] !== ey || N[6] !== ej || N[7] !== eF || N[8] !== ec
        ? ((a = "toggle" === ej && (U.isAccessible || ("settings" === ec && !eF && (0, g.yB)(U.id, ey)))),
          (N[3] = U.id),
          (N[4] = U.isAccessible),
          (N[5] = ey),
          (N[6] = ej),
          (N[7] = eF),
          (N[8] = ec),
          (N[9] = a))
        : (a = N[9])
      let eE = a,
        eR = eg === U.id,
        eO = eR || eM,
        eB = eO || eU,
        eL = "menu" === (void 0 === er ? "button" : er) && !eN,
        eW = eF || eP || (void 0 !== ea && ea) || eB || (null != ey && null == ex),
        ez = eu || eO || eP,
        eQ = eL && void 0 !== X && X && e_
      N[10] !== U ||
      N[11] !== ev ||
      N[12] !== ez ||
      N[13] !== eh ||
      N[14] !== em ||
      N[15] !== eb ||
      N[16] !== ed ||
      N[17] !== eS ||
      N[18] !== eQ
        ? ((c = {
            app: U,
            canReconnect: ev,
            disabled: ez,
            hideAppConnectionDropdown: eQ,
            requiresReauth: eS,
            remotePluginId: ed,
            onInstallApp: em,
            onDisconnectApp: eh,
            onOpenPluginSettingsUrl: eb,
          }),
          (N[10] = U),
          (N[11] = ev),
          (N[12] = ez),
          (N[13] = eh),
          (N[14] = em),
          (N[15] = eb),
          (N[16] = ed),
          (N[17] = eS),
          (N[18] = eQ),
          (N[19] = c))
        : (c = N[19])
      let eq = c
      if (
        N[20] !== U ||
        N[21] !== ey ||
        N[22] !== z ||
        N[23] !== eT ||
        N[24] !== Q ||
        N[25] !== q ||
        N[26] !== eq ||
        N[27] !== eA ||
        N[28] !== ew ||
        N[29] !== eM ||
        N[30] !== eU ||
        N[31] !== eu ||
        N[32] !== eP ||
        N[33] !== e_ ||
        N[34] !== eN ||
        N[35] !== eW ||
        N[36] !== eF ||
        N[37] !== eB ||
        N[38] !== eR ||
        N[39] !== em ||
        N[40] !== ex ||
        N[41] !== ed ||
        N[42] !== eC ||
        N[43] !== eL ||
        N[44] !== eE ||
        N[45] !== eI
      ) {
        let e = null
        ;(eP
          ? (e = (0, t.jsx)(p.A, { id: "plugins.detail.app.unavailable", defaultMessage: "This app is unavailable" }))
          : eM
            ? (e = (0, t.jsx)(p.A, { ...G.loadingProjectSettings }))
            : eU
              ? (e = (0, t.jsx)(S.ns, { restriction: ey, surface: "card" }))
              : null == ey && U.isAccessible && !U.isEnabled && (e = (0, t.jsx)(p.A, { ...G.unattributedDisablement })),
          (I =
            null != q && (!U.isAccessible || e_)
              ? q
              : eF && null != z
                ? (0, t.jsx)("span", {
                    className: "flex h-7 w-7 shrink-0 items-center justify-center text-secondary",
                    children: z,
                  })
                : eE
                  ? (0, t.jsx)("div", {
                      className: "flex items-center gap-2",
                      children: (0, t.jsx)("div", {
                        role: "presentation",
                        onClick: J,
                        onKeyDown: Y,
                        children: eL
                          ? e_
                            ? (0, t.jsx)(H, { ...eq })
                            : (0, t.jsx)(S._O, {
                                disabled: !eB,
                                isControlDisabled: eB,
                                isExplanationFocusable: null != e,
                                content: e,
                                children: (0, t.jsx)(f.$, {
                                  "aria-label": eT,
                                  className: "shrink-0",
                                  color: "outline",
                                  size: "toolbar",
                                  disabled: eU || eM,
                                  loading: eR,
                                  onClick: () => {
                                    ex?.({ appId: U.id, enabled: !0 })
                                  },
                                  children: eT,
                                }),
                              })
                          : (0, t.jsx)(S._O, {
                              "data-state": e_ ? "checked" : "unchecked",
                              isControlDisabled: eB,
                              isExplanationFocusable: null != e,
                              content:
                                e ??
                                (e_
                                  ? (0, t.jsx)(p.A, { ...G.disableToggleTooltip })
                                  : (0, t.jsx)(p.A, { ...G.enableToggleTooltip })),
                              children: (0, t.jsx)(x.l, {
                                checked: e_,
                                disabled: eB,
                                onChange: (e) => {
                                  ex?.({ appId: U.id, enabled: e })
                                },
                                ariaLabel: ew.formatMessage(G.enableToggleAria),
                              }),
                            }),
                      }),
                    })
                  : eI && (!eN || U.isAccessible)
                    ? (0, t.jsx)(H, {
                        ...eq,
                        children: U.isAccessible
                          ? (0, t.jsx)(P.y, {
                              ariaLabel: ew.formatMessage(e_ ? G.enabledStatus : G.disabledStatus),
                              icon: e_
                                ? (0, t.jsx)(y.A, { className: "icon-sm" })
                                : (0, t.jsx)(v, { className: "icon-sm" }),
                            })
                          : (0, t.jsx)(S._O, {
                              disabled: !eF && !eu && (null == e || !eW),
                              isControlDisabled: eW,
                              isExplanationFocusable: null != e,
                              content: eF
                                ? (0, t.jsx)(p.A, {
                                    id: "plugins.install.disabledByAdmin",
                                    defaultMessage: "Disabled by admin",
                                  })
                                : eu
                                  ? (0, t.jsx)(p.A, { ...G.connectingApp })
                                  : (e ?? eT),
                              children: (0, t.jsx)(f.$, {
                                ref: (e) => {
                                  if (null == e || null == ed || null == Q || eW || eu) return
                                  let l = `${ed}:${U.id}`
                                  eD.current !== l &&
                                    ((eD.current = l),
                                    (0, j.yy)(eC, n.Wn, { pluginId: ed, connectorId: U.id, surface: Q }))
                                },
                                className: "shrink-0",
                                color: "outline",
                                size: "toolbar",
                                disabled: eW,
                                "aria-label": eu ? ew.formatMessage(G.connectingApp) : eT,
                                onClick: (e) => {
                                  if ((e.stopPropagation(), !eW)) {
                                    if (
                                      ("connect" === eA &&
                                        (0, j.yy)(eC, n.nt, {
                                          name: "CHATGPT_APP_CLICK_TARGET_CONNECT",
                                          connectorId: U.id,
                                        }),
                                      null == ey)
                                    )
                                      return void em(U)
                                    ex?.({ appId: U.id, enabled: !0 }).then(() => em(U), Z)
                                  }
                                },
                                children: eu ? (0, t.jsx)(b.y, { className: "icon-xxs" }) : eT,
                              }),
                            }),
                      })
                    : null),
          (N[20] = U),
          (N[21] = ey),
          (N[22] = z),
          (N[23] = eT),
          (N[24] = Q),
          (N[25] = q),
          (N[26] = eq),
          (N[27] = eA),
          (N[28] = ew),
          (N[29] = eM),
          (N[30] = eU),
          (N[31] = eu),
          (N[32] = eP),
          (N[33] = e_),
          (N[34] = eN),
          (N[35] = eW),
          (N[36] = eF),
          (N[37] = eB),
          (N[38] = eR),
          (N[39] = em),
          (N[40] = ex),
          (N[41] = ed),
          (N[42] = eC),
          (N[43] = eL),
          (N[44] = eE),
          (N[45] = eI),
          (N[46] = I))
      } else I = N[46]
      let eV = I,
        e$ = null != V
      N[47] !== U.description
        ? ((C = U.description ?? (0, t.jsx)(p.A, { ...G.noDescription })), (N[47] = U.description), (N[48] = C))
        : (C = N[48])
      let eH = C
      if ("settings" === ec) {
        let e, l, a, s
        N[49] !== eH
          ? ((e = (0, t.jsx)("div", { className: "line-clamp-1", children: eH })), (N[49] = eH), (N[50] = e))
          : (e = N[50])
        let n = e$ || null == ef
        return (
          N[51] !== U || N[52] !== ef ? ((l = () => ef?.(U)), (N[51] = U), (N[52] = ef), (N[53] = l)) : (l = N[53]),
          N[54] !== eV ||
          N[55] !== U.id ||
          N[56] !== U.logoUrl ||
          N[57] !== U.logoUrlDark ||
          N[58] !== U.name ||
          N[59] !== e ||
          N[60] !== n ||
          N[61] !== l
            ? ((a = (0, t.jsx)(M.R, {
                label: U.name,
                description: e,
                logoUrl: U.logoUrl,
                logoDarkUrl: U.logoUrlDark,
                knownAppId: U.id,
                actions: eV,
                disabled: n,
                onClick: l,
              })),
              (N[54] = eV),
              (N[55] = U.id),
              (N[56] = U.logoUrl),
              (N[57] = U.logoUrlDark),
              (N[58] = U.name),
              (N[59] = e),
              (N[60] = n),
              (N[61] = l),
              (N[62] = a))
            : (a = N[62]),
          N[63] !== V || N[64] !== a
            ? ((s = (0, t.jsx)(i.m, { content: V, children: a })), (N[63] = V), (N[64] = a), (N[65] = s))
            : (s = N[65]),
          s
        )
      }
      let eG = !e$ && "group justify-center border-none"
      N[66] !== $ || N[67] !== eG ? ((D = (0, o.A)(eG, $)), (N[66] = $), (N[67] = eG), (N[68] = D)) : (D = N[68])
      let eK = e$ ? "opacity-60" : void 0
      ;(N[69] !== U || N[70] !== E || N[71] !== B
        ? ((w =
            E ??
            (0, t.jsx)(m.R, {
              alt: U.name,
              appInfo: U,
              className: (0, o.A)("icon-md", B && "[&:is(img)]:size-full [&:is(img)]:rounded-[inherit]"),
              fallback: (0, t.jsx)(k.A, { className: "icon-sm text-secondary" }),
            })),
          (N[69] = U),
          (N[70] = E),
          (N[71] = B),
          (N[72] = w))
        : (w = N[72]),
        N[73] !== U || N[74] !== e$ || N[75] !== ef
          ? ((T = e$ || null == ef ? void 0 : () => ef(U)), (N[73] = U), (N[74] = e$), (N[75] = ef), (N[76] = T))
          : (T = N[76]))
      let eZ = e$ ? z : eV
      return (
        N[77] !== U.name ||
        N[78] !== W ||
        N[79] !== ek ||
        N[80] !== O ||
        N[81] !== L ||
        N[82] !== eH ||
        N[83] !== e$ ||
        N[84] !== V ||
        N[85] !== ec ||
        N[86] !== D ||
        N[87] !== eK ||
        N[88] !== w ||
        N[89] !== T ||
        N[90] !== eZ
          ? ((_ = (0, t.jsx)(h.D, {
              className: D,
              contentClassName: eK,
              disabled: e$,
              tooltip: V,
              actionsPlacement: "center",
              iconContainer: ek,
              iconContainerVariant: O,
              iconPlacement: L,
              icon: w,
              title: U.name,
              description: eH,
              descriptionClassName: "line-clamp-1",
              descriptionPlacement: W,
              presentation: ec,
              onClick: T,
              actions: eZ,
            })),
            (N[77] = U.name),
            (N[78] = W),
            (N[79] = ek),
            (N[80] = O),
            (N[81] = L),
            (N[82] = eH),
            (N[83] = e$),
            (N[84] = V),
            (N[85] = ec),
            (N[86] = D),
            (N[87] = eK),
            (N[88] = w),
            (N[89] = T),
            (N[90] = eZ),
            (N[91] = _))
          : (_ = N[91]),
        _
      )
    }
    function Z() {}
    function Y(e) {
      e.stopPropagation()
    }
    function J(e) {
      e.stopPropagation()
    }
  },
  qqNZ(e, l, a) {
    a.d(l, { ns: () => g, _O: () => p, QW: () => m })
    var t = a("alUj"),
      s = a("niyd"),
      n = a("JyQW")
    let i = (0, a("xvF4").a)({
      name: "person-badge-lock-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 2.037598, y: 1.346436, width: 12.633667, height: 13.767578 },
        visualBounds: { x: 2.037598, y: 1.346436, width: 12.633667, height: 13.767578 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.037598, y: 1.346436, width: 12.633667, height: 13.767578 },
        center: { x: 8.354432, y: 8.230225 },
        insets: { top: 1.346436, right: 1.328735, bottom: 0.885986, left: 2.037598 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.354432, y: 8.230225 }, foreground: { x: 8.354432, y: 8.230225 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M11.6625 8.2125c1.1375 0 2.05 0.9125 2.05 2.05v0.225c0.5625 0.225 0.9625 0.775 0.9625 1.4125v1.6875c0 0.85-0.6875 1.525-1.525 1.525h-2.9625c-0.85 0-1.525-0.675-1.525-1.525v-1.6875c0-0.6375 0.4-1.1875 0.95-1.4125v-0.225c0-1.1375 0.925-2.05 2.05-2.05zM10.1875 11.2875c-0.3375 0-0.6125 0.275-0.6125 0.6125v1.6875c0 0.3375 0.275 0.6125 0.6125 0.6125h2.9625c0.3375 0 0.6125-0.275 0.6125-0.6125v-1.6875c0-0.3375-0.275-0.6125-0.6125-0.6125h-2.9625zM11.6625 9.125c-0.625 0-1.1375 0.5125-1.1375 1.1375v0.1125h2.275v-0.1125c0-0.625-0.5-1.1375-1.1375-1.1375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M7.6625 8.8375c0.2625 0 0.4875 0.2125 0.4875 0.4875 0 0.2625-0.225 0.4875-0.4875 0.4875-2.4375 0-4.4375 1.875-4.65 4.25-0.025 0.275-0.2625 0.475-0.525 0.45-0.275-0.025-0.475-0.2625-0.45-0.5375 0.25-2.875 2.675-5.1375 5.625-5.1375z" fill="currentColor"/> <path d="M7.6625 1.35c1.7375 0 3.1375 1.4 3.1375 3.1375 0 1.7375-1.4 3.15-3.1375 3.15-1.7375 0-3.15-1.4125-3.15-3.15 0-1.7375 1.4125-3.1375 3.15-3.1375zM7.6625 2.325c-1.2 0-2.175 0.975-2.175 2.1625 0 1.2 0.975 2.175 2.175 2.175 1.1875 0 2.1625-0.975 2.1625-2.175 0-1.1875-0.975-2.1625-2.1625-2.1625z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var o = a("AApV"),
      r = a("Uokk"),
      d = a("VsZQ"),
      c = a("H5Qk"),
      u = a("HOLv")
    function p(e) {
      let l,
        a,
        i,
        r,
        d,
        c = (0, s.c)(16)
      c[0] !== e
        ? (({ children: l, isControlDisabled: a, isExplanationFocusable: i, ...r } = e),
          (c[0] = e),
          (c[1] = l),
          (c[2] = a),
          (c[3] = i),
          (c[4] = r))
        : ((l = c[1]), (a = c[2]), (i = c[3]), (r = c[4]))
      let u = l
      if (a && null != r.content && !0 !== r.disabled)
        if (i) {
          let e,
            a,
            s =
              l.props.ariaLabel ??
              l.props["aria-label"] ??
              ("string" == typeof l.props.children ? l.props.children : void 0)
          c[7] !== l ? ((e = (0, o.cloneElement)(l, { "aria-hidden": !0 })), (c[7] = l), (c[8] = e)) : (e = c[8])
          let n = e
          ;(c[9] !== l.props.checked || c[10] !== n || c[11] !== s
            ? ((a =
                "boolean" == typeof l.props.checked
                  ? (0, t.jsx)("div", {
                      "aria-checked": l.props.checked,
                      "aria-disabled": "true",
                      "aria-label": s,
                      role: "switch",
                      tabIndex: 0,
                      children: n,
                    })
                  : (0, t.jsx)("div", {
                      "aria-disabled": "true",
                      "aria-label": s,
                      role: "button",
                      tabIndex: 0,
                      children: n,
                    })),
              (c[9] = l.props.checked),
              (c[10] = n),
              (c[11] = s),
              (c[12] = a))
            : (a = c[12]),
            (u = a))
        } else {
          let e
          ;(c[5] !== l ? ((e = (0, t.jsx)("div", { children: l })), (c[5] = l), (c[6] = e)) : (e = c[6]), (u = e))
        }
      return (
        c[13] !== r || c[14] !== u
          ? ((d = (0, t.jsx)(n.m, { ...r, children: u })), (c[13] = r), (c[14] = u), (c[15] = d))
          : (d = c[15]),
        d
      )
    }
    function g(e) {
      let l,
        a = (0, s.c)(7),
        { restriction: n, surface: i } = e,
        o = n.origin?.name
      if (o?.type === "project") {
        let e
        if ("dialog" === i) {
          let e
          return (
            a[0] !== n.keyPath
              ? ((e = (0, t.jsx)(r.A, {
                  id: "skills.appsPage.appDisablement.projectSettingsDialog",
                  defaultMessage: "Set {keyPath} to true in this project\u2019s config.toml to enable this app",
                  values: { keyPath: n.keyPath },
                })),
                (a[0] = n.keyPath),
                (a[1] = e))
              : (e = a[1]),
            e
          )
        }
        return (
          a[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(r.A, {
                id: "skills.appsPage.appDisablement.projectSettingsCard",
                defaultMessage:
                  "Disabled by project settings. Update this project\u2019s config.toml to enable this app",
              })),
              (a[2] = e))
            : (e = a[2]),
          e
        )
      }
      if (o?.type === "legacyManagedConfigTomlFromMdm") {
        let e
        return (
          a[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(r.A, {
                id: "skills.appsPage.appDisablement.legacyDeviceManagement",
                defaultMessage: "Disabled by device management",
              })),
              (a[3] = e))
            : (e = a[3]),
          e
        )
      }
      if (o?.type === "legacyManagedConfigTomlFromFile") {
        let e
        return (
          a[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(r.A, {
                id: "skills.appsPage.appDisablement.administratorPolicy",
                defaultMessage: "Disabled by your administrator",
              })),
              (a[4] = e))
            : (e = a[4]),
          e
        )
      }
      if (o?.type === "sessionFlags") {
        let e
        return (
          a[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsx)(r.A, {
                id: "skills.appsPage.appDisablement.sessionSettings",
                defaultMessage: "Disabled by session configuration",
              })),
              (a[5] = e))
            : (e = a[5]),
          e
        )
      }
      return (
        a[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, t.jsx)(r.A, {
              id: "skills.appsPage.appDisablement.otherConfiguration",
              defaultMessage: "Disabled by configuration",
            })),
            (a[6] = l))
          : (l = a[6]),
        l
      )
    }
    function m(e) {
      let l,
        a,
        o,
        c,
        p,
        g = (0, s.c)(22),
        { appId: m, isAppDisabledWithoutRestriction: h, tool: b } = e,
        x = (0, d.A)()
      if ("disabled_by_admin" === b.disabledReason) {
        let e
        return (
          g[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, t.jsxs)("div", {
                className: "mt-1 flex items-center gap-1 text-xs text-secondary",
                children: [
                  (0, t.jsx)(u.I, { className: "shrink-0", "aria-hidden": !1, asset: i }),
                  (0, t.jsx)(r.A, { ...f.disabledByAdminTool }),
                ],
              })),
              (g[0] = e))
            : (e = g[0]),
          e
        )
      }
      let y = b.configRestriction
      if (null == y || h) {
        let e
        return (
          g[1] !== h || g[2] !== b.isEnabled
            ? ((e =
                !1 === b.isEnabled || h
                  ? (0, t.jsx)("div", {
                      className: "mt-1 text-xs text-secondary",
                      children: (0, t.jsx)(r.A, { ...f.unavailableTool }),
                    })
                  : null),
              (g[1] = h),
              (g[2] = b.isEnabled),
              (g[3] = e))
            : (e = g[3]),
          e
        )
      }
      let k = y.origin?.name
      g[4] !== x || g[5] !== k?.type
        ? ((l = x.formatMessage(f.configuredDisablementToolSource, { source: k?.type ?? "unknown" })),
          (g[4] = x),
          (g[5] = k?.type),
          (g[6] = l))
        : (l = g[6])
      let v = l,
        j = y.keyPath
      ;(null != m && (j = "app" === y.kind ? `apps.${m}.enabled` : `apps.${m}.tools.${b.name}.enabled`),
        g[7] !== y.keyPath || g[8] !== y.kind
          ? ((a = { keyPath: y.keyPath, kind: y.kind }), (g[7] = y.keyPath), (g[8] = y.kind), (g[9] = a))
          : (a = g[9]))
      let A = a
      if (y.isUserEditable && null != k) {
        let e
        ;(g[10] !== j || g[11] !== A
          ? ((e = (0, t.jsx)(r.A, { ...f.configuredDisablementToolRecoveryUserConfig, values: { ...A, keyPath: j } })),
            (g[10] = j),
            (g[11] = A),
            (g[12] = e))
          : (e = g[12]),
          (o = e))
      } else if (k?.type === "project") {
        let e
        ;(g[13] !== A
          ? ((e = (0, t.jsx)(r.A, { ...f.configuredDisablementToolRecoveryProjectConfig, values: A })),
            (g[13] = A),
            (g[14] = e))
          : (e = g[14]),
          (o = e))
      } else {
        let e
        return (
          g[15] !== v
            ? ((e = (0, t.jsx)("div", { className: "mt-1 text-xs text-secondary", children: v })),
              (g[15] = v),
              (g[16] = e))
            : (e = g[16]),
          e
        )
      }
      return (
        g[17] !== v
          ? ((c = (0, t.jsx)(n.m.TriggerDecorator, {
              className: "mt-1 block w-fit text-start text-xs text-secondary",
              unstyled: !0,
              children: v,
            })),
            (g[17] = v),
            (g[18] = c))
          : (c = g[18]),
        g[19] !== o || g[20] !== c
          ? ((p = (0, t.jsx)(n.m, { openDelay: 0, content: o, children: c })), (g[19] = o), (g[20] = c), (g[21] = p))
          : (p = g[21]),
        p
      )
    }
    let f = (0, c.YK)({
      disabledByAdminTool: {
        id: "skills.appsPage.toolsDialog.disabledByAdminTool",
        defaultMessage: "Disabled by admin",
      },
      configuredDisablementToolSource: {
        id: "skills.appsPage.toolsDialog.configuredDisablementToolSource",
        defaultMessage: `{source, select,
      project {Disabled by project settings}
      user {Disabled by your settings}
      enterpriseManaged {Disabled by your organization}
      mdm {Disabled by device management}
      system {Disabled by system configuration}
      sessionFlags {Disabled by session configuration}
      legacyManagedConfigTomlFromFile {Disabled by your administrator}
      legacyManagedConfigTomlFromMdm {Disabled by device management}
      other {Disabled by configuration}
    }`,
      },
      configuredDisablementToolRecoveryUserConfig: {
        id: "skills.appsPage.toolsDialog.configuredDisablementToolRecoveryUserConfig",
        defaultMessage:
          "Set {keyPath} to true in your user config.toml to enable this {kind, select, app {app} other {tool}}",
      },
      configuredDisablementToolRecoveryProjectConfig: {
        id: "skills.appsPage.toolsDialog.configuredDisablementToolRecoveryProjectConfig",
        defaultMessage:
          "Set {keyPath} to true in this project\u2019s config.toml to enable this {kind, select, app {app} other {tool}}",
      },
      unavailableTool: { id: "skills.appsPage.toolsDialog.unavailableTool", defaultMessage: "Unavailable" },
    })
  },
  ABMA(e, l, a) {
    var t = a("alUj"),
      s = a("niyd")
    a.d(
      l,
      {},
      {
        y: function (e) {
          let l,
            a = (0, s.c)(3),
            { ariaLabel: n, icon: i } = e
          return (
            a[0] !== n || a[1] !== i
              ? ((l = (0, t.jsx)("span", {
                  role: "img",
                  "aria-label": n,
                  className: "flex h-7 w-7 items-center justify-center rounded-md text-codex-description",
                  children: i,
                })),
                (a[0] = n),
                (a[1] = i),
                (a[2] = l))
              : (l = a[2]),
            l
          )
        },
      },
    )
  },
  mIfQ(e, l, a) {
    var t = a("alUj"),
      s = a("niyd"),
      n = a("on57"),
      i = a("AApV"),
      o = a("Uokk")
    a.d(
      l,
      {},
      {
        Q: function (e) {
          let l,
            a,
            n,
            o = (0, s.c)(13),
            { children: r, items: d, renderExpandRow: c, visibleItemLimit: u } = e,
            [p, g] = (0, i.useState)(!1),
            m = p ? d.length : u
          return (
            o[0] !== r || o[1] !== d || o[2] !== m
              ? ((l = r(d.slice(0, m))), (o[0] = r), (o[1] = d), (o[2] = m), (o[3] = l))
              : (l = o[3]),
            o[4] !== p || o[5] !== d || o[6] !== c || o[7] !== m || o[8] !== u
              ? ((a = d.length > u ? c({ hiddenItems: d.slice(m), isExpanded: p, onToggle: () => g(!p) }) : null),
                (o[4] = p),
                (o[5] = d),
                (o[6] = c),
                (o[7] = m),
                (o[8] = u),
                (o[9] = a))
              : (a = o[9]),
            o[10] !== l || o[11] !== a
              ? ((n = (0, t.jsxs)(t.Fragment, { children: [l, a] })), (o[10] = l), (o[11] = a), (o[12] = n))
              : (n = o[12]),
            n
          )
        },
        s: function (e) {
          let l,
            a,
            i,
            r = (0, s.c)(10),
            { children: d, className: c, isExpanded: u, onClick: p } = e
          return (
            r[0] !== c
              ? ((l = (0, n.A)(
                  "flex min-h-[var(--height-token-row)] w-full cursor-interaction items-center rounded-[var(--radius-token-row)] px-[var(--padding-row-x)] py-[var(--padding-row-y)] text-start text-sm leading-relaxed font-normal text-codex-description outline-hidden hover:text-default focus-visible:text-default",
                  c,
                )),
                (r[0] = c),
                (r[1] = l))
              : (l = r[1]),
            r[2] !== d || r[3] !== u
              ? ((a = u ? (0, t.jsx)(o.A, { id: "skills.appsPage.section.showLess", defaultMessage: "Show less" }) : d),
                (r[2] = d),
                (r[3] = u),
                (r[4] = a))
              : (a = r[4]),
            r[5] !== u || r[6] !== p || r[7] !== l || r[8] !== a
              ? ((i = (0, t.jsx)("button", {
                  className: l,
                  type: "button",
                  "aria-expanded": u,
                  onClick: p,
                  children: a,
                })),
                (r[5] = u),
                (r[6] = p),
                (r[7] = l),
                (r[8] = a),
                (r[9] = i))
              : (i = r[9]),
            i
          )
        },
      },
    )
  },
  rJVD(e, l, a) {
    a.d(l, { A: () => $ })
    var t = a("alUj"),
      s = a("niyd"),
      n = a("iRMi"),
      i = a("JyQW"),
      o = a("FpYB"),
      r = a("fo2r"),
      d = a("H5Qk"),
      c = a("VsZQ"),
      u = a("Uokk"),
      p = a("YWcr"),
      g = a("TjgH"),
      m = a("ygO2"),
      f = a("MrQ5"),
      h = a("HOLv"),
      b = a("f38C"),
      x = a("SGsN"),
      y = a("F0xz"),
      k = a("B09n"),
      v = a("wwME"),
      j = a("Q8aV"),
      A = a("poBj"),
      M = a("yGJW"),
      P = a("gBBC"),
      S = a("OWtl"),
      I = a("tSEg"),
      C = a("ndjw"),
      D = a("kfGJ"),
      w = a("MQKw"),
      T = a("axh8"),
      _ = a("n4fT"),
      N = a("hobO"),
      U = a("hbRe"),
      F = a("Umiv"),
      E = a("sMz9"),
      R = a("vOoA"),
      O = a("wBBm"),
      B = a("AApV"),
      L = a("Dgwo"),
      W = a("ugfi"),
      z = a("PmQd"),
      Q = a("WFY2"),
      q = a("t4SC")
    let V = (0, d.YK)({
      disableSkill: { id: "skills.card.disableSkill", defaultMessage: "Disable skill" },
      enableSkill: { id: "skills.card.enableSkill", defaultMessage: "Enable skill" },
      enabledStatus: { id: "skills.card.enabledStatus", defaultMessage: "Skill enabled" },
      enableButton: { id: "skills.card.enableButton", defaultMessage: "Enable" },
    })
    function $(e) {
      let l,
        a,
        d,
        T,
        F,
        E,
        R,
        $,
        Y,
        J,
        X,
        ee,
        el,
        ea,
        et = (0, s.c)(95),
        {
          cardRef: es,
          actionLabel: en,
          cardIcon: ei,
          cardIconContainer: eo,
          cardIconContainerVariant: er,
          cardDescriptionPlacement: ed,
          cardTitle: ec,
          hostId: eu,
          hideCardActions: ep,
          canPreview: eg,
          isHighlighted: em,
          presentation: ef,
          skill: eh,
          displayName: eb,
          installedStateAction: ex,
          modalIconShape: ey,
          showModalUninstall: ek,
          toggleOnly: ev,
          scopeBadges: ej,
          onSkillsUpdated: eA,
        } = e,
        eM = void 0 === eo || eo,
        eP = void 0 !== ep && ep,
        eS = void 0 === eg || eg,
        eI = void 0 !== em && em,
        eC = void 0 === ex ? "check" : ex,
        eD = void 0 === ek || ek,
        ew = void 0 !== ev && ev,
        eT = (0, r.gh)(S.u),
        e_ = (0, r.gh)(I.GD),
        { platform: eN } = (0, v.V)(),
        eU = (0, c.A)(),
        eF = (0, j.p8)(),
        eE = "local" !== (0, D.Qz)(eu).kind,
        eR = eb ?? eh.name
      et[0] !== eR || et[1] !== eu || et[2] !== eA || et[3] !== eh
        ? ((l = { hostId: eu, skill: eh, displayLabel: eR, onSkillsUpdated: eA }),
          (et[0] = eR),
          (et[1] = eu),
          (et[2] = eA),
          (et[3] = eh),
          (et[4] = l))
        : (l = et[4])
      let {
        enabled: eO,
        isUpdating: eB,
        isRemoving: eL,
        setEnabled: eW,
        uninstall: ez,
      } = (function (e) {
        let l,
          a,
          n,
          i,
          o,
          d,
          p,
          g,
          m,
          f,
          h,
          b = (0, s.c)(42),
          { hostId: y, skill: k, displayLabel: v, onSkillsUpdated: j } = e,
          A = (0, r.gh)(S.u),
          M = (0, c.A)(),
          [P, I] = (0, B.useState)(null)
        ;(b[0] !== j || b[1] !== A
          ? ((l = (e) => {
              ;(j?.(e?.success === !0), A.queryClient.invalidateQueries({ queryKey: q.w5 }))
            }),
            (b[0] = j),
            (b[1] = A),
            (b[2] = l))
          : (l = b[2]),
          b[3] !== v || b[4] !== M || b[5] !== A
            ? ((a = (e) => {
                let { success: l } = e
                l
                  ? A.get(x.Id).success(
                      (0, t.jsx)(u.A, {
                        id: "skills.card.removeSuccess",
                        defaultMessage: "{skillName} skill uninstalled",
                        values: { skillName: (0, t.jsx)("span", { className: "font-medium", children: v }) },
                      }),
                    )
                  : A.get(x.Id).danger(
                      M.formatMessage({ id: "skills.card.removeFailed", defaultMessage: "Failed to uninstall skill" }),
                      { errorAnalytics: { toastId: "skills.card.removeFailed" } },
                    )
              }),
              (b[3] = v),
              (b[4] = M),
              (b[5] = A),
              (b[6] = a))
            : (a = b[6]),
          b[7] !== M || b[8] !== A
            ? ((n = () => {
                A.get(x.Id).danger(
                  M.formatMessage({ id: "skills.card.removeFailed", defaultMessage: "Failed to uninstall skill" }),
                  { errorAnalytics: { toastId: "skills.card.removeFailed" } },
                )
              }),
              (b[7] = M),
              (b[8] = A),
              (b[9] = n))
            : (n = b[9]),
          b[10] !== l || b[11] !== a || b[12] !== n
            ? ((i = { mutationFn: q._R, networkMode: "always", onSettled: l, onSuccess: a, onError: n }),
              (b[10] = l),
              (b[11] = a),
              (b[12] = n),
              (b[13] = i))
            : (i = b[13]))
        let C = (0, O.n)(i)
        ;(b[14] !== y || b[15] !== M || b[16] !== A || b[17] !== k
          ? ((o = async (e) => {
              let { enabled: l } = e,
                a = (0, U.HS)(k) ? k.pluginId : null
              ;((null == a || l) &&
                (await (0, L.V)(A, y).sendRequest(
                  "skills/config/write",
                  k.name.includes(":") ? { name: k.name, enabled: l } : { path: k.path, enabled: l },
                )),
                null != a && (await (0, W.og)(A, M, y, a, l), await (0, z.A)(A.queryClient, { hostId: y })))
            }),
            (b[14] = y),
            (b[15] = M),
            (b[16] = A),
            (b[17] = k),
            (b[18] = o))
          : (o = b[18]),
          b[19] !== v || b[20] !== j || b[21] !== A
            ? ((d = (e, l) => {
                let { enabled: a, restoreKeyboardFocus: s } = l
                j?.(!0, s)
                let n = a
                  ? (0, t.jsx)(u.A, {
                      id: "skills.card.enableSuccess",
                      defaultMessage: "{skillName} skill enabled",
                      values: { skillName: (0, t.jsx)("span", { className: "font-medium", children: v }) },
                    })
                  : (0, t.jsx)(u.A, {
                      id: "skills.card.disableSuccess",
                      defaultMessage: "{skillName} skill disabled",
                      values: { skillName: (0, t.jsx)("span", { className: "font-medium", children: v }) },
                    })
                A.get(x.Id).success(n)
              }),
              (b[19] = v),
              (b[20] = j),
              (b[21] = A),
              (b[22] = d))
            : (d = b[22]),
          b[23] !== M || b[24] !== A
            ? ((p = (e) => {
                ;(I(null),
                  Q.v.error("Failed to update skill enabled state", { safe: {}, sensitive: { error: e } }),
                  A.get(x.Id).danger(
                    M.formatMessage({ id: "skills.card.toggleEnabledError", defaultMessage: "Failed to update skill" }),
                    { errorAnalytics: { toastId: "skills.card.toggleEnabledError" } },
                  ))
              }),
              (b[23] = M),
              (b[24] = A),
              (b[25] = p))
            : (p = b[25]),
          b[26] !== o || b[27] !== d || b[28] !== p
            ? ((g = { mutationFn: o, onSuccess: d, onError: p }), (b[26] = o), (b[27] = d), (b[28] = p), (b[29] = g))
            : (g = b[29]))
        let D = (0, O.n)(g),
          w = null != P && (D.isPending || k.enabled !== P) ? P : k.enabled,
          T = C.isPending && C.variables?.skillPath === k.path
        return (
          b[30] !== D
            ? ((m = (e, l) => {
                ;(I(e), D.mutate({ enabled: e, restoreKeyboardFocus: l }))
              }),
              (b[30] = D),
              (b[31] = m))
            : (m = b[31]),
          b[32] !== y || b[33] !== C || b[34] !== k
            ? ((f = () => {
                C.mutate({ hostId: y, skillPath: k.path })
              }),
              (b[32] = y),
              (b[33] = C),
              (b[34] = k),
              (b[35] = f))
            : (f = b[35]),
          b[36] !== w || b[37] !== m || b[38] !== f || b[39] !== T || b[40] !== D.isPending
            ? ((h = { enabled: w, isUpdating: D.isPending, isRemoving: T, setEnabled: m, uninstall: f }),
              (b[36] = w),
              (b[37] = m),
              (b[38] = f),
              (b[39] = T),
              (b[40] = D.isPending),
              (b[41] = h))
            : (h = b[41]),
          h
        )
      })(l)
      et[5] !== eh ? ((a = (0, w.a)(eh)), (et[5] = eh), (et[6] = a)) : (a = et[6])
      let eQ = a
      ;(et[7] !== eO
        ? ((d = eO
            ? null
            : (0, t.jsx)(g.E, {
                variant: "outline",
                children: (0, t.jsx)(u.A, { id: "skills.card.disabledBadge", defaultMessage: "Disabled" }),
              })),
          (et[7] = eO),
          (et[8] = d))
        : (d = et[8]),
        et[9] !== eR || et[10] !== d
          ? ((T = (0, t.jsx)(N.Rv, { kind: "Skill", title: eR, badge: d })), (et[9] = eR), (et[10] = d), (et[11] = T))
          : (T = et[11]))
      let eq = T
      et[12] !== ei || et[13] !== eh
        ? ((F = void 0 === ei ? (0, t.jsx)(Z, { skill: eh, size: eh.interface?.iconLarge ? "large" : "small" }) : ei),
          (et[12] = ei),
          (et[13] = eh),
          (et[14] = F))
        : (F = et[14])
      let eV = F,
        e$ = !eE && "admin" !== eh.scope && null == eh.pluginId,
        eH = !eO
      et[15] !== eu || et[16] !== e_ || et[17] !== eh.path
        ? ((E = () => {
            ;(0, k.openWorkspaceFile)({ scope: e_, path: eh.path, cwd: null, hostId: eu, openInSidePanel: !0 })
          }),
          (et[15] = eu),
          (et[16] = e_),
          (et[17] = eh.path),
          (et[18] = E))
        : (E = et[18])
      let eG = E
      et[19] !== eT || et[20] !== eh || et[21] !== eF
        ? ((R = () => {
            ;((0, M.yy)(eT, n.CodexSkillTryClicked, {}),
              eF({
                activeProject: (0, P.QO)(eT.get(C.Gt)),
                prefillPrompt: (0, U.Od)(eh),
                prefillPromptOnlyIfEmpty: !0,
                skillMentionForExistingDraft: (0, p.qP)(eh),
                startInSidebar: !0,
              }))
          }),
          (et[19] = eT),
          (et[20] = eh),
          (et[21] = eF),
          (et[22] = R))
        : (R = et[22])
      let eK = R,
        eZ = eO ? V.disableSkill : V.enableSkill
      et[23] !== eO ||
      et[24] !== eG ||
      et[25] !== eP ||
      et[26] !== eu ||
      et[27] !== eU ||
      et[28] !== eE ||
      et[29] !== eB ||
      et[30] !== eZ ||
      et[31] !== eN ||
      et[32] !== e_ ||
      et[33] !== eW ||
      et[34] !== eh.path
        ? (($ = (e) => {
            let { closePreview: l } = e
            return (0, t.jsxs)("div", {
              className: "flex items-center gap-2",
              children: [
                !eP &&
                  (0, t.jsx)(i.m, {
                    content: (0, t.jsx)(u.A, { ...eZ }),
                    children: (0, t.jsx)("div", {
                      className: "flex items-center",
                      children: (0, t.jsx)(y.l, {
                        className: "h-token-button-composer",
                        checked: eO,
                        disabled: eB,
                        ariaLabel: eU.formatMessage(eZ),
                        onChange: eW,
                      }),
                    }),
                  }),
                (0, t.jsxs)(f.Ab, {
                  align: "end",
                  contentWidth: "icon",
                  triggerButton: (0, t.jsx)(b.p, {
                    pill: !0,
                    label: eU.formatMessage({ id: "skills.card.moreActions", defaultMessage: "More actions" }),
                  }),
                  children: [
                    (0, t.jsx)(f.ms.Item, {
                      disabled: eE,
                      onSelect: () => {
                        ;(eG(), l())
                      },
                      children: (0, t.jsx)(u.A, { id: "skills.card.open", defaultMessage: "Open" }),
                    }),
                    (0, t.jsxs)(f.ms.Item, {
                      disabled: eE,
                      onSelect: () => {
                        ;(0, k.openWorkspaceFile)({
                          scope: e_,
                          path: eh.path,
                          cwd: null,
                          hostId: eu,
                          target: "fileManager",
                        })
                      },
                      children: [
                        "macOS" === eN &&
                          (0, t.jsx)(u.A, { id: "skills.card.revealInFinder", defaultMessage: "Reveal in Finder" }),
                        "windows" === eN &&
                          (0, t.jsx)(u.A, {
                            id: "skills.card.revealInFileExplorer",
                            defaultMessage: "Reveal in File Explorer",
                          }),
                        "linux" === eN &&
                          (0, t.jsx)(u.A, {
                            id: "skills.card.revealInFileManager",
                            defaultMessage: "Reveal in File Manager",
                          }),
                      ],
                    }),
                    (0, t.jsx)(K, { hostId: eu, path: eh.path }),
                  ],
                }),
              ],
            })
          }),
          (et[23] = eO),
          (et[24] = eG),
          (et[25] = eP),
          (et[26] = eu),
          (et[27] = eU),
          (et[28] = eE),
          (et[29] = eB),
          (et[30] = eZ),
          (et[31] = eN),
          (et[32] = e_),
          (et[33] = eW),
          (et[34] = eh.path),
          (et[35] = $))
        : ($ = et[35])
      let eY = $,
        eJ = eO ? V.disableSkill : V.enableSkill
      et[36] !== eO || et[37] !== eW
        ? ((Y = eO
            ? (e, l) => {
                ;(e.stopPropagation(), eW(!1, l))
              }
            : void 0),
          (et[36] = eO),
          (et[37] = eW),
          (et[38] = Y))
        : (Y = et[38])
      let eX = Y
      et[39] !== eH || et[40] !== eW
        ? ((J = eH ? () => eW(!0) : void 0), (et[39] = eH), (et[40] = eW), (et[41] = J))
        : (J = et[41])
      let e0 = J,
        e1 = e$ ? ez : void 0
      et[42] !== en ||
      et[43] !== eS ||
      et[44] !== eO ||
      et[45] !== eX ||
      et[46] !== e0 ||
      et[47] !== eG ||
      et[48] !== e1 ||
      et[49] !== eP ||
      et[50] !== eC ||
      et[51] !== eU ||
      et[52] !== eE ||
      et[53] !== eL ||
      et[54] !== eB ||
      et[55] !== ef ||
      et[56] !== eW ||
      et[57] !== eJ ||
      et[58] !== ew
        ? ((X = eP
            ? void 0
            : "toggle" === eC
              ? (e) =>
                  (0, t.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [
                      en ? (0, t.jsx)("div", { className: "text-sm text-secondary", children: en }) : null,
                      ew || !eS
                        ? null
                        : (0, t.jsx)("div", {
                            className: "invisible opacity-0 group-hover:visible group-hover:opacity-100",
                            children: (0, t.jsxs)(f.Ab, {
                              align: "end",
                              contentWidth: "icon",
                              triggerButton: (0, t.jsx)(b.p, {
                                pill: !0,
                                label: eU.formatMessage({
                                  id: "skills.card.moreActions",
                                  defaultMessage: "More actions",
                                }),
                              }),
                              children: [
                                (0, t.jsx)(f.ms.Item, {
                                  disabled: eE,
                                  onClick: G,
                                  onSelect: eG,
                                  children: (0, t.jsx)(u.A, { id: "skills.card.open", defaultMessage: "Open" }),
                                }),
                                (0, t.jsx)(f.ms.Item, {
                                  onSelect: e,
                                  children: (0, t.jsx)(u.A, { id: "skills.card.details", defaultMessage: "Details" }),
                                }),
                              ],
                            }),
                          }),
                      (0, t.jsx)(i.m, {
                        content: (0, t.jsx)(u.A, { ...eJ }),
                        children: (0, t.jsx)(y.l, {
                          checked: eO,
                          disabled: eB,
                          size: ew && "settings" !== ef ? "sm" : "default",
                          ariaLabel: eU.formatMessage(eJ),
                          onClick: H,
                          onChange: eW,
                        }),
                      }),
                    ],
                  })
              : "menu" === eC
                ? (0, t.jsx)(A.I, {
                    disableMenuLabel: (0, t.jsx)(u.A, { id: "skills.card.disableMenuItem", defaultMessage: "Disable" }),
                    enableButtonLabel: (0, t.jsx)(u.A, { ...V.enableButton }),
                    enabledStatusAriaLabel: eU.formatMessage(V.enabledStatus),
                    isEnabled: eO,
                    isUninstalling: eL,
                    isUpdating: eB,
                    menuLabel: eU.formatMessage({ id: "skills.card.actionsMenu", defaultMessage: "Skill actions" }),
                    onDisable: eX,
                    onEnable: e0,
                    onUninstall: e1,
                    uninstallMenuLabel: (0, t.jsx)(u.A, {
                      id: "skills.card.uninstallMenuItem",
                      defaultMessage: "Uninstall",
                    }),
                  })
                : (0, t.jsx)(A.I, {
                    enabledStatusAriaLabel: eU.formatMessage(V.enabledStatus),
                    isEnabled: eO,
                    isUninstalling: eL,
                    isUpdating: eB,
                  })),
          (et[42] = en),
          (et[43] = eS),
          (et[44] = eO),
          (et[45] = eX),
          (et[46] = e0),
          (et[47] = eG),
          (et[48] = e1),
          (et[49] = eP),
          (et[50] = eC),
          (et[51] = eU),
          (et[52] = eE),
          (et[53] = eL),
          (et[54] = eB),
          (et[55] = ef),
          (et[56] = eW),
          (et[57] = eJ),
          (et[58] = ew),
          (et[59] = X))
        : (X = et[59])
      let e2 = X,
        e5 = ec ?? eR,
        e3 = "settings" === ef ? eh.description : eQ
      return (
        et[60] !== eR || et[61] !== eu || et[62] !== ef || et[63] !== eh.path
          ? ((ee = (e) => {
              let { isOpen: l } = e
              return (0, t.jsx)(N.FG, {
                hostId: eu,
                isOpen: l,
                skillPath: eh.path,
                titleText: eR,
                presentation: "settings" === ef ? "contents" : "preview",
              })
            }),
            (et[60] = eR),
            (et[61] = eu),
            (et[62] = ef),
            (et[63] = eh.path),
            (et[64] = ee))
          : (ee = et[64]),
        et[65] !== e$ ||
        et[66] !== eO ||
        et[67] !== eK ||
        et[68] !== eL ||
        et[69] !== eB ||
        et[70] !== eD ||
        et[71] !== ez
          ? ((el = (e) => {
              let { closePreview: l } = e
              return (0, t.jsxs)(t.Fragment, {
                children: [
                  e$ && eD
                    ? (0, t.jsx)(m.$, {
                        className: "me-auto",
                        radius: "full",
                        color: "danger",
                        size: "toolbar",
                        disabled: eL,
                        onClick: () => {
                          ;(ez(), l())
                        },
                        children: (0, t.jsx)(u.A, { id: "skills.card.uninstall", defaultMessage: "Uninstall" }),
                      })
                    : null,
                  (0, t.jsxs)(m.$, {
                    radius: "full",
                    color: "primary",
                    size: "toolbar",
                    disabled: !eO || eB,
                    onClick: eK,
                    children: [
                      (0, t.jsx)(h.I, { "aria-hidden": !1, asset: o.Z }),
                      (0, t.jsx)(u.A, { id: "skills.card.try", defaultMessage: "Try now" }),
                    ],
                  }),
                ],
              })
            }),
            (et[65] = e$),
            (et[66] = eO),
            (et[67] = eK),
            (et[68] = eL),
            (et[69] = eB),
            (et[70] = eD),
            (et[71] = ez),
            (et[72] = el))
          : (el = et[72]),
        et[73] !== e2 ||
        et[74] !== eS ||
        et[75] !== ed ||
        et[76] !== eM ||
        et[77] !== er ||
        et[78] !== es ||
        et[79] !== eQ ||
        et[80] !== eR ||
        et[81] !== eH ||
        et[82] !== eI ||
        et[83] !== eY ||
        et[84] !== ey ||
        et[85] !== ef ||
        et[86] !== ej ||
        et[87] !== eh.name ||
        et[88] !== eV ||
        et[89] !== e5 ||
        et[90] !== e3 ||
        et[91] !== ee ||
        et[92] !== el ||
        et[93] !== eq
          ? ((ea = (0, t.jsx)(_.C, {
              cardRef: es,
              canPreview: eS,
              cardIcon: eV,
              cardIconContainer: eM,
              cardIconContainerVariant: er,
              cardTitle: e5,
              cardDescription: eQ,
              cardDescriptionPlacement: ed,
              cardBadges: ej,
              cardActions: e2,
              isHighlighted: eI,
              isContentDimmed: eH,
              presentation: ef,
              modalIconShape: ey,
              modalTitle: eq,
              modalTitleText: eR,
              modalName: eh.name,
              modalHeaderActions: eY,
              modalDescription: e3,
              modalBody: ee,
              modalFooter: el,
            })),
            (et[73] = e2),
            (et[74] = eS),
            (et[75] = ed),
            (et[76] = eM),
            (et[77] = er),
            (et[78] = es),
            (et[79] = eQ),
            (et[80] = eR),
            (et[81] = eH),
            (et[82] = eI),
            (et[83] = eY),
            (et[84] = ey),
            (et[85] = ef),
            (et[86] = ej),
            (et[87] = eh.name),
            (et[88] = eV),
            (et[89] = e5),
            (et[90] = e3),
            (et[91] = ee),
            (et[92] = el),
            (et[93] = eq),
            (et[94] = ea))
          : (ea = et[94]),
        ea
      )
    }
    function H(e) {
      e.stopPropagation()
    }
    function G(e) {
      return e.stopPropagation()
    }
    function K(e) {
      let l,
        a,
        n,
        i,
        o = (0, s.c)(10),
        { hostId: d, path: c } = e,
        p = (0, r.gh)(S.u)
      o[0] !== d || o[1] !== c ? ((l = { hostId: d, path: c }), (o[0] = d), (o[1] = c), (o[2] = l)) : (l = o[2])
      let { contents: g, error: m } = (0, F.q)(l),
        h = void 0 === g || null != m
      return (
        o[3] !== g || o[4] !== p
          ? ((a = () => {
              void 0 !== g &&
                (0, E.lW)(g).then((e) => {
                  e &&
                    p
                      .get(x.Id)
                      .success(
                        (0, t.jsx)(u.A, { id: "skills.card.copiedSkillMarkdown", defaultMessage: "Copied SKILL.md" }),
                      )
                })
            }),
            (o[3] = g),
            (o[4] = p),
            (o[5] = a))
          : (a = o[5]),
        o[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, t.jsx)(u.A, { id: "skills.card.copySkillMarkdown", defaultMessage: "Copy Markdown" })),
            (o[6] = n))
          : (n = o[6]),
        o[7] !== h || o[8] !== a
          ? ((i = (0, t.jsx)(f.ms.Item, { disabled: h, onSelect: a, children: n })), (o[7] = h), (o[8] = a), (o[9] = i))
          : (i = o[9]),
        i
      )
    }
    function Z(e) {
      let l,
        a,
        n,
        i,
        o = (0, s.c)(12),
        { skill: r, size: d } = e,
        c = void 0 === d ? "small" : d,
        u = !!r.interface?.iconLarge
      if (("small" === c ? (l = 24) : u || (l = 20), o[0] !== l || o[1] !== u || o[2] !== c || o[3] !== r)) {
        let e,
          t = (0, T.h)(r, { size: c, fallbackSize: l, fallbackClassName: "text-secondary" })
        o[6] !== u || o[7] !== c
          ? ((e = (0, R.a)({ size: c, hasLargeIcon: u, largeFallbackClassName: "h-5 w-5" })),
            (o[6] = u),
            (o[7] = c),
            (o[8] = e))
          : (e = o[8])
        let s = `${e} text-secondary`
        ;((a = t),
          (n = (0, T.d8)(t, s, "text-secondary")),
          (o[0] = l),
          (o[1] = u),
          (o[2] = c),
          (o[3] = r),
          (o[4] = a),
          (o[5] = n))
      } else ((a = o[4]), (n = o[5]))
      return (
        o[9] !== a || o[10] !== n ? ((i = (0, t.jsx)(a, { ...n })), (o[9] = a), (o[10] = n), (o[11] = i)) : (i = o[11]),
        i
      )
    }
  },
  n4fT(e, l, a) {
    var t = a("alUj"),
      s = a("niyd"),
      n = a("on57"),
      i = a("AApV"),
      o = a("To5n"),
      r = a("aEel"),
      d = a("bVeK"),
      c = a("AWNZ"),
      u = a("NDgp"),
      p = a("TZ2Y"),
      g = a("hobO")
    a.d(
      l,
      {},
      {
        C: function (e) {
          let l,
            a,
            m,
            f,
            h,
            b,
            x,
            y,
            k,
            v,
            j,
            A = (0, s.c)(55),
            {
              cardRef: M,
              cardIcon: P,
              cardIconContainer: S,
              cardIconContainerVariant: I,
              cardTitle: C,
              cardDescription: D,
              cardDescriptionPlacement: w,
              cardBadges: T,
              cardActions: _,
              canPreview: N,
              isHighlighted: U,
              isContentDimmed: F,
              presentation: E,
              modalIconShape: R,
              modalTitle: O,
              modalTitleText: B,
              modalName: L,
              modalHeaderActions: W,
              modalDescription: z,
              modalBody: Q,
              modalFooter: q,
            } = e,
            V = void 0 === N || N,
            { pluginId: $ } = (0, o.g)(),
            [H, G] = (0, i.useState)(!1)
          A[0] !== V ? ((l = () => G(V)), (A[0] = V), (A[1] = l)) : (l = A[1])
          let K = l
          A[2] === Symbol.for("react.memo_cache_sentinel") ? ((a = () => G(!1)), (A[2] = a)) : (a = A[2])
          let Z = a
          A[3] !== _ || A[4] !== K
            ? ((m = "function" == typeof _ ? _(K) : _), (A[3] = _), (A[4] = K), (A[5] = m))
            : (m = A[5])
          let Y = m
          A[6] !== D || A[7] !== C
            ? ((f = { label: C, description: D }), (A[6] = D), (A[7] = C), (A[8] = f))
            : (f = A[8])
          let J = f
          if ("settings" === E && !V) {
            let e
            return (
              A[9] !== Y || A[10] !== J
                ? ((e = (0, t.jsx)(c.ic, { ...J, control: Y })), (A[9] = Y), (A[10] = J), (A[11] = e))
                : (e = A[11]),
              e
            )
          }
          let X = V && H,
            ee = P ?? null
          ;(A[12] !== W ? ((h = W?.({ closePreview: Z })), (A[12] = W), (A[13] = h)) : (h = A[13]),
            A[14] !== q
              ? ((b = "function" == typeof q ? q({ closePreview: Z }) : q), (A[14] = q), (A[15] = b))
              : (b = A[15]),
            A[16] !== X || A[17] !== Q
              ? ((x = "function" == typeof Q ? Q({ isOpen: X }) : Q), (A[16] = X), (A[17] = Q), (A[18] = x))
              : (x = A[18]),
            A[19] !== X || A[20] !== z || A[21] !== O || A[22] !== ee || A[23] !== h || A[24] !== b || A[25] !== x
              ? ((y = {
                  icon: ee,
                  title: O,
                  description: z,
                  isOpen: X,
                  onOpenChange: G,
                  headerActions: h,
                  footer: b,
                  children: x,
                }),
                (A[19] = X),
                (A[20] = z),
                (A[21] = O),
                (A[22] = ee),
                (A[23] = h),
                (A[24] = b),
                (A[25] = x),
                (A[26] = y))
              : (y = A[26]))
          let el = y
          return (
            A[27] !== Y ||
            A[28] !== V ||
            A[29] !== _ ||
            A[30] !== T ||
            A[31] !== D ||
            A[32] !== w ||
            A[33] !== P ||
            A[34] !== S ||
            A[35] !== I ||
            A[36] !== M ||
            A[37] !== C ||
            A[38] !== F ||
            A[39] !== U ||
            A[40] !== K ||
            A[41] !== E ||
            A[42] !== J
              ? ((k =
                  "settings" === E
                    ? (0, t.jsx)(c.kG, {
                        edgeRounding: "surface",
                        ...J,
                        trailing: (0, t.jsx)(d.uM3, {}),
                        actionsPlacement: "before-trailing",
                        actions: Y,
                        onClick: K,
                      })
                    : (0, t.jsx)(r.D, {
                        ref: M,
                        className: (0, n.A)(
                          "justify-center text-base select-none",
                          "card" === E ? "p-4" : "border-none",
                          null != _ && "group",
                        ),
                        contentClassName: (0, n.A)(F && "opacity-60"),
                        icon: P,
                        iconContainer: S,
                        iconContainerVariant: I,
                        title: C,
                        description: D,
                        descriptionClassName: "line-clamp-1 text-codex-description",
                        descriptionPlacement: w,
                        badges: T,
                        isHighlighted: U,
                        presentation: E,
                        actions: Y,
                        actionsPlacement: "center",
                        onClick: V ? K : void 0,
                      })),
                (A[27] = Y),
                (A[28] = V),
                (A[29] = _),
                (A[30] = T),
                (A[31] = D),
                (A[32] = w),
                (A[33] = P),
                (A[34] = S),
                (A[35] = I),
                (A[36] = M),
                (A[37] = C),
                (A[38] = F),
                (A[39] = U),
                (A[40] = K),
                (A[41] = E),
                (A[42] = J),
                (A[43] = k))
              : (k = A[43]),
            A[44] !== R || A[45] !== L || A[46] !== el || A[47] !== O || A[48] !== B || A[49] !== $ || A[50] !== E
              ? ((v =
                  "settings" === E
                    ? (0, t.jsx)(p.P, { ...el, name: L, title: B ?? O })
                    : (0, t.jsx)(g.d5, {
                        ...el,
                        onFocus: (e) => {
                          let { currentTarget: l } = e
                          null != $ && null != L && u.I.set(l, Z)
                        },
                        iconShape: R,
                        titleText: B,
                      })),
                (A[44] = R),
                (A[45] = L),
                (A[46] = el),
                (A[47] = O),
                (A[48] = B),
                (A[49] = $),
                (A[50] = E),
                (A[51] = v))
              : (v = A[51]),
            A[52] !== k || A[53] !== v
              ? ((j = (0, t.jsxs)(t.Fragment, { children: [k, v] })), (A[52] = k), (A[53] = v), (A[54] = j))
              : (j = A[54]),
            j
          )
        },
      },
    )
  },
  vOoA(e, l, a) {
    a.d(
      l,
      {},
      {
        a: function ({
          size: e,
          hasLargeIcon: l,
          smallClassName: a = "icon-md",
          largeFallbackClassName: t = "h-5 w-5",
        }) {
          return "large" === e ? (l ? "h-full w-full" : t) : a
        },
      },
    )
  },
  jvxw(e, l, a) {
    var t = a("alUj"),
      s = a("niyd"),
      n = a("on57"),
      i = a("VsZQ"),
      o = a("DcH0"),
      r = a("sDfK")
    function d(e) {
      let l,
        a,
        n = (0, s.c)(8),
        { animate: r, children: d, className: c, style: u } = e,
        p = (0, i.A)()
      return (
        n[0] !== p
          ? ((l = p.formatMessage({ id: "codex.visualization.loading", defaultMessage: "Loading visualization" })),
            (n[0] = p),
            (n[1] = l))
          : (l = n[1]),
        n[2] !== r || n[3] !== d || n[4] !== c || n[5] !== u || n[6] !== l
          ? ((a = (0, t.jsx)(o._, {
              role: "status",
              "aria-label": l,
              className: c,
              animate: r,
              style: u,
              children: d,
            })),
            (n[2] = r),
            (n[3] = d),
            (n[4] = c),
            (n[5] = u),
            (n[6] = l),
            (n[7] = a))
          : (a = n[7]),
        a
      )
    }
    a.d(
      l,
      {},
      {
        EM: function (e) {
          let l,
            a,
            i,
            o,
            c,
            u = (0, s.c)(15),
            { height: p, isWide: g, variant: m } = e,
            f = void 0 === p ? 240 : p,
            h = void 0 !== g && g,
            b = void 0 === m ? "inline" : m,
            x = h && r.A.VisualizationWideBlock
          u[0] !== x ? ((l = (0, n.A)(r.A.VisualizationBlock, x)), (u[0] = x), (u[1] = l)) : (l = u[1])
          let y = h ? "true" : void 0,
            k = h ? "visualization" : void 0,
            v = "inline" === b,
            j = "inline" === b && "rounded-lg border border-subtle"
          return (
            u[2] !== j ? ((a = (0, n.A)("w-full", j)), (u[2] = j), (u[3] = a)) : (a = u[3]),
            u[4] !== f ? ((i = { height: f }), (u[4] = f), (u[5] = i)) : (i = u[5]),
            u[6] !== a || u[7] !== i || u[8] !== v
              ? ((o = (0, t.jsx)(d, { animate: v, className: a, style: i })),
                (u[6] = a),
                (u[7] = i),
                (u[8] = v),
                (u[9] = o))
              : (o = u[9]),
            u[10] !== o || u[11] !== l || u[12] !== y || u[13] !== k
              ? ((c = (0, t.jsx)("div", {
                  className: l,
                  "data-wide-markdown-block": y,
                  "data-wide-markdown-block-kind": k,
                  children: o,
                })),
                (u[10] = o),
                (u[11] = l),
                (u[12] = y),
                (u[13] = k),
                (u[14] = c))
              : (c = u[14]),
            c
          )
        },
        iJ: d,
        ql: function (e) {
          let l,
            a,
            i = (0, s.c)(7),
            { fallback: o, variant: r } = e
          if (null != o) {
            let e
            return (
              i[0] !== o
                ? ((e = (0, t.jsx)("div", { className: "absolute inset-0 z-10", children: o })), (i[0] = o), (i[1] = e))
                : (e = i[1]),
              e
            )
          }
          let c = "inline" === r,
            u = "live" === r ? "inset-0" : "inset-[var(--visualize-paint-gutter)] rounded-lg border border-subtle"
          return (
            i[2] !== u ? ((l = (0, n.A)("absolute z-10", u)), (i[2] = u), (i[3] = l)) : (l = i[3]),
            i[4] !== c || i[5] !== l
              ? ((a = (0, t.jsx)(d, { animate: c, className: l })), (i[4] = c), (i[5] = l), (i[6] = a))
              : (a = i[6]),
            a
          )
        },
      },
    )
  },
}
//# sourceMappingURL=135858.fa185c103d.js.map
